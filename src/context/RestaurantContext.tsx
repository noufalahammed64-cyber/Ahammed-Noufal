import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_MENU_ITEMS,
  DEFAULT_RESTAURANT_SETTINGS,
} from '../data/defaultCatalog';
import {
  ADMIN_BOOTSTRAP_EMAIL,
  BLUEPRINT_LIMITS,
  OperationType,
  auth,
  clampString,
  db,
  googleProvider,
  handleFirestoreError,
  sanitizeDocumentId,
} from '../lib/firebase';
import type {
  GuestReview,
  MenuCategory,
  MenuItem,
  Reservation,
  ReservationStatus,
  RestaurantSettings,
  ReviewStatus,
} from '../types/restaurant';

interface ReservationInput {
  customerName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  specialRequests: string;
}

interface ReviewInput {
  guestName: string;
  visitContext: string;
  rating: number;
  comment: string;
}

interface RestaurantContextValue {
  categories: MenuCategory[];
  menuItems: MenuItem[];
  settings: RestaurantSettings;
  approvedReviews: GuestReview[];
  isLoadingCatalog: boolean;
  isCatalogSyncedWithCloud: boolean;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  authError: string | null;
  signInAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  refreshPublicCatalog: () => Promise<void>;
  createReservation: (input: ReservationInput) => Promise<string>;
  submitGuestReview: (input: ReviewInput) => Promise<void>;
  // Admin capabilities
  seedDefaultCatalogToFirestore: () => Promise<void>;
  saveCategory: (category: MenuCategory) => Promise<void>;
  deleteCategory: (categoryId: string) => Promise<void>;
  saveMenuItem: (item: MenuItem) => Promise<void>;
  deleteMenuItem: (itemId: string) => Promise<void>;
  saveRestaurantSettings: (nextSettings: RestaurantSettings) => Promise<void>;
  loadAdminReservations: () => Promise<Reservation[]>;
  updateReservationStatus: (id: string, status: ReservationStatus) => Promise<void>;
  loadAdminReviews: () => Promise<GuestReview[]>;
  moderateReview: (id: string, status: ReviewStatus) => Promise<void>;
}

const RestaurantContext = createContext<RestaurantContextValue | null>(null);

export function RestaurantProvider({children}: {children: React.ReactNode}) {
  const [categories, setCategories] = useState<MenuCategory[]>(DEFAULT_CATEGORIES);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(DEFAULT_MENU_ITEMS);
  const [settings, setSettings] = useState<RestaurantSettings>(DEFAULT_RESTAURANT_SETTINGS);
  const [approvedReviews, setApprovedReviews] = useState<GuestReview[]>([]);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(true);
  const [isCatalogSyncedWithCloud, setIsCatalogSyncedWithCloud] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Track Auth & Admin Status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      if (
        currentUser.emailVerified &&
        currentUser.email?.toLowerCase() === ADMIN_BOOTSTRAP_EMAIL.toLowerCase()
      ) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
        setIsAdmin(adminSnap.exists());
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  const refreshPublicCatalog = useCallback(async () => {
    setIsLoadingCatalog(true);
    try {
      const [catSnap, itemSnap, settingsSnap, reviewSnap] = await Promise.all([
        getDocs(query(collection(db, 'menu_categories'), orderBy('sortOrder', 'asc'), limit(40))),
        getDocs(query(collection(db, 'menu_items'), orderBy('sortOrder', 'asc'), limit(150))),
        getDoc(doc(db, 'restaurant_settings', 'primary')),
        getDocs(
          query(
            collection(db, 'reviews'),
            where('status', '==', 'approved'),
            limit(24),
          ),
        ),
      ]);

      let synced = false;

      if (!catSnap.empty) {
        setCategories(
          catSnap.docs.map((d) => ({id: d.id, ...(d.data() as Omit<MenuCategory, 'id'>)})),
        );
        synced = true;
      } else {
        setCategories(DEFAULT_CATEGORIES);
      }

      if (!itemSnap.empty) {
        setMenuItems(
          itemSnap.docs.map((d) => ({id: d.id, ...(d.data() as Omit<MenuItem, 'id'>)})),
        );
        synced = true;
      } else {
        setMenuItems(DEFAULT_MENU_ITEMS);
      }

      if (settingsSnap.exists()) {
        setSettings(settingsSnap.data() as RestaurantSettings);
        synced = true;
      } else {
        setSettings(DEFAULT_RESTAURANT_SETTINGS);
      }

      setApprovedReviews(
        reviewSnap.docs.map((d) => ({id: d.id, ...(d.data() as Omit<GuestReview, 'id'>)})),
      );
      setIsCatalogSyncedWithCloud(synced);
    } catch (error) {
      console.error('Public catalog load fallback:', error);
    } finally {
      setIsLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    void refreshPublicCatalog();
  }, [refreshPublicCatalog]);

  const signInAdmin = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Unable to complete Google sign-in.',
      );
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
  }, []);

  const createReservation = useCallback(async (input: ReservationInput): Promise<string> => {
    const cleanName = clampString(input.customerName, BLUEPRINT_LIMITS.maxName);
    const cleanPhone = clampString(input.phone, 30);
    const cleanDate = input.date.trim();
    const cleanTime = clampString(input.timeSlot, 20);
    const cleanRequests = clampString(
      input.specialRequests,
      BLUEPRINT_LIMITS.maxSpecialRequests,
    );
    const guestCount = Math.max(1, Math.min(30, Math.round(input.guests)));

    if (cleanName.length < 2) {
      throw new Error('Please enter your full name.');
    }
    if (!BLUEPRINT_LIMITS.phoneRegex.test(cleanPhone)) {
      throw new Error('Please enter a valid contact phone number.');
    }
    if (!BLUEPRINT_LIMITS.dateRegex.test(cleanDate)) {
      throw new Error('Please select a valid reservation date.');
    }

    const randomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
    const referenceCode = `LAY-${randomCode}`;
    const docId = sanitizeDocumentId(`res_${Date.now()}_${randomCode}`);

    try {
      await setDoc(doc(db, 'reservations', docId), {
        customerName: cleanName,
        phone: cleanPhone,
        date: cleanDate,
        timeSlot: cleanTime,
        guests: guestCount,
        specialRequests: cleanRequests,
        status: 'pending',
        referenceCode,
        createdAt: serverTimestamp(),
      });
      return referenceCode;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `reservations/${docId}`);
    }
  }, []);

  const submitGuestReview = useCallback(async (input: ReviewInput): Promise<void> => {
    const cleanGuest = clampString(input.guestName, 80);
    const cleanContext = clampString(input.visitContext, 80);
    const cleanComment = clampString(input.comment, BLUEPRINT_LIMITS.maxReviewComment);
    const cleanRating = Math.max(1, Math.min(5, Math.round(input.rating)));

    if (cleanGuest.length < 2) {
      throw new Error('Please enter your name.');
    }
    if (cleanComment.length < 10) {
      throw new Error('Please share a brief reflection (at least 10 characters).');
    }

    const docId = sanitizeDocumentId(`rev_${Date.now()}`);
    try {
      await setDoc(doc(db, 'reviews', docId), {
        guestName: cleanGuest,
        visitContext: cleanContext,
        rating: cleanRating,
        comment: cleanComment,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `reviews/${docId}`);
    }
  }, []);

  const seedDefaultCatalogToFirestore = useCallback(async () => {
    const batch = writeBatch(db);
    DEFAULT_CATEGORIES.forEach((cat) => {
      const {id, ...payload} = cat;
      batch.set(doc(db, 'menu_categories', id), payload);
    });
    DEFAULT_MENU_ITEMS.forEach((item) => {
      const {id, ...payload} = item;
      batch.set(doc(db, 'menu_items', id), payload);
    });
    batch.set(doc(db, 'restaurant_settings', 'primary'), DEFAULT_RESTAURANT_SETTINGS);

    try {
      await batch.commit();
      await refreshPublicCatalog();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'catalog_seed_batch');
    }
  }, [refreshPublicCatalog]);

  const saveCategory = useCallback(
    async (category: MenuCategory) => {
      const id = sanitizeDocumentId(category.id);
      const slug = category.slug
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, '-')
        .replace(/-+/g, '-')
        .slice(0, 80);

      try {
        await setDoc(doc(db, 'menu_categories', id), {
          name: clampString(category.name, BLUEPRINT_LIMITS.maxCategoryName),
          arabicName: clampString(category.arabicName, 100),
          slug: slug || 'category',
          description: clampString(category.description, 300),
          sortOrder: Number(category.sortOrder) || 0,
        });
        await refreshPublicCatalog();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `menu_categories/${id}`);
      }
    },
    [refreshPublicCatalog],
  );

  const deleteCategory = useCallback(
    async (categoryId: string) => {
      try {
        await deleteDoc(doc(db, 'menu_categories', categoryId));
        await refreshPublicCatalog();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `menu_categories/${categoryId}`);
      }
    },
    [refreshPublicCatalog],
  );

  const saveMenuItem = useCallback(
    async (item: MenuItem) => {
      const id = sanitizeDocumentId(item.id);
      const numPrice = Math.max(0, Number(item.numericPrice) || 0);
      const resolvedLabel = clampString(
        item.priceLabel || (numPrice > 0 ? `${item.currency || settings.currencyCode} ${numPrice}` : 'Price editable in Admin'),
        BLUEPRINT_LIMITS.maxPriceLabel,
      );

      try {
        await setDoc(doc(db, 'menu_items', id), {
          categoryId: sanitizeDocumentId(item.categoryId),
          name: clampString(item.name, BLUEPRINT_LIMITS.maxDishName),
          arabicName: clampString(item.arabicName, 120),
          description: clampString(item.description, BLUEPRINT_LIMITS.maxDishDesc),
          priceLabel: resolvedLabel,
          numericPrice: numPrice,
          currency: clampString(item.currency || settings.currencyCode, 12),
          isVegetarian: Boolean(item.isVegetarian),
          isChefSpecial: Boolean(item.isChefSpecial),
          isPopular: Boolean(item.isPopular),
          isSignature: Boolean(item.isSignature),
          allergens: clampString(item.allergens || 'None', BLUEPRINT_LIMITS.maxAllergens),
          imageKey: clampString(item.imageKey, 200),
          available: Boolean(item.available),
          sortOrder: Number(item.sortOrder) || 0,
        });
        await refreshPublicCatalog();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `menu_items/${id}`);
      }
    },
    [refreshPublicCatalog, settings.currencyCode],
  );

  const deleteMenuItem = useCallback(
    async (itemId: string) => {
      try {
        await deleteDoc(doc(db, 'menu_items', itemId));
        await refreshPublicCatalog();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `menu_items/${itemId}`);
      }
    },
    [refreshPublicCatalog],
  );

  const saveRestaurantSettings = useCallback(
    async (nextSettings: RestaurantSettings) => {
      try {
        await setDoc(doc(db, 'restaurant_settings', 'primary'), {
          brandName: clampString(nextSettings.brandName || 'LAYALI', 80),
          tagline: clampString(nextSettings.tagline || 'The Art of Arabian Hospitality.', 160),
          addressPlaceholder: clampString(nextSettings.addressPlaceholder, 200),
          cityCountry: clampString(nextSettings.cityCountry, 100),
          phonePlaceholder: clampString(nextSettings.phonePlaceholder, 40),
          whatsappNumber: clampString(nextSettings.whatsappNumber, 40),
          instagramUrl: clampString(nextSettings.instagramUrl, 200),
          openingHours: clampString(nextSettings.openingHours, 200),
          currencyCode: clampString(nextSettings.currencyCode || 'AED', 10),
          latitude: Math.max(-90, Math.min(90, Number(nextSettings.latitude) || 25.1972)),
          longitude: Math.max(-180, Math.min(180, Number(nextSettings.longitude) || 55.2744)),
          chefSpecialItemId: clampString(nextSettings.chefSpecialItemId, 128),
        });
        await refreshPublicCatalog();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'restaurant_settings/primary');
      }
    },
    [refreshPublicCatalog],
  );

  const loadAdminReservations = useCallback(async (): Promise<Reservation[]> => {
    try {
      const snap = await getDocs(
        query(collection(db, 'reservations'), orderBy('createdAt', 'desc'), limit(100)),
      );
      return snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Reservation, 'id'>),
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'reservations');
    }
  }, []);

  const updateReservationStatus = useCallback(
    async (id: string, status: ReservationStatus) => {
      try {
        await updateDoc(doc(db, 'reservations', id), {status});
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `reservations/${id}`);
      }
    },
    [],
  );

  const loadAdminReviews = useCallback(async (): Promise<GuestReview[]> => {
    try {
      const snap = await getDocs(
        query(collection(db, 'reviews'), orderBy('createdAt', 'desc'), limit(60)),
      );
      return snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<GuestReview, 'id'>),
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'reviews');
    }
  }, []);

  const moderateReview = useCallback(
    async (id: string, status: ReviewStatus) => {
      try {
        await updateDoc(doc(db, 'reviews', id), {status});
        await refreshPublicCatalog();
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `reviews/${id}`);
      }
    },
    [refreshPublicCatalog],
  );

  return (
    <RestaurantContext.Provider
      value={{
        categories,
        menuItems,
        settings,
        approvedReviews,
        isLoadingCatalog,
        isCatalogSyncedWithCloud,
        user,
        authReady,
        isAdmin,
        authError,
        signInAdmin,
        signOutAdmin,
        refreshPublicCatalog,
        createReservation,
        submitGuestReview,
        seedDefaultCatalogToFirestore,
        saveCategory,
        deleteCategory,
        saveMenuItem,
        deleteMenuItem,
        saveRestaurantSettings,
        loadAdminReservations,
        updateReservationStatus,
        loadAdminReviews,
        moderateReview,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const ctx = useContext(RestaurantContext);
  if (!ctx) {
    throw new Error('useRestaurant must be used within RestaurantProvider');
  }
  return ctx;
}
