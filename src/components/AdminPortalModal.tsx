import {
  Check,
  Database,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import React, {useCallback, useEffect, useState} from 'react';
import {useRestaurant} from '../context/RestaurantContext';
import {LAYALI_IMAGES} from '../data/defaultCatalog';
import type {
  GuestReview,
  MenuCategory,
  MenuItem,
  Reservation,
  ReservationStatus,
  RestaurantSettings,
  ReviewStatus,
} from '../types/restaurant';

interface AdminPortalModalProps {
  open: boolean;
  onClose: () => void;
}

type AdminTab = 'menu' | 'categories' | 'reservations' | 'reviews' | 'settings';

const IMAGE_CHOICES = [
  {label: 'Arabic Typographic Plate (No Photo)', value: ''},
  {label: 'Signature Lamb Mandi', value: LAYALI_IMAGES.signatureMandi},
  {label: 'Charcoal Grill & Kebabs', value: LAYALI_IMAGES.charcoalGrill},
  {label: 'Royal Chef Special Platter', value: LAYALI_IMAGES.chefSpecialRoyal},
  {label: 'Hero Dining Feast', value: LAYALI_IMAGES.heroFeast},
  {label: 'Chef Copper Pot Craft', value: LAYALI_IMAGES.storyChef},
];

export function AdminPortalModal({open, onClose}: AdminPortalModalProps) {
  const {
    categories,
    menuItems,
    settings,
    isCatalogSyncedWithCloud,
    user,
    authReady,
    isAdmin,
    authError,
    signInAdmin,
    signOutAdmin,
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
  } = useRestaurant();

  const [activeTab, setActiveTab] = useState<AdminTab>('menu');
  const [busyMessage, setBusyMessage] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Dish Editor State
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  // Category Editor State
  const [editingCategory, setEditingCategory] = useState<MenuCategory | null>(null);
  // Reservations & Reviews state
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [reviews, setReviews] = useState<GuestReview[]>([]);
  const [loadingDesk, setLoadingDesk] = useState(false);

  // Settings form state
  const [draftSettings, setDraftSettings] = useState<RestaurantSettings>(settings);

  useEffect(() => {
    setDraftSettings(settings);
  }, [settings]);

  const fetchDeskData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingDesk(true);
    try {
      const [resList, revList] = await Promise.all([
        loadAdminReservations(),
        loadAdminReviews(),
      ]);
      setReservations(resList);
      setReviews(revList);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Failed to load host records.');
    } finally {
      setLoadingDesk(false);
    }
  }, [isAdmin, loadAdminReservations, loadAdminReviews]);

  useEffect(() => {
    if (open && isAdmin && (activeTab === 'reservations' || activeTab === 'reviews')) {
      void fetchDeskData();
    }
  }, [open, isAdmin, activeTab, fetchDeskData]);

  if (!open) return null;

  const handleSeedCloud = async () => {
    setBusyMessage('Syncing default 10-category menu & venue settings...');
    setStatusNotice(null);
    try {
      await seedDefaultCatalogToFirestore();
      setStatusNotice('Catalog and settings initialized in Firestore.');
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Unable to sync catalog.');
    } finally {
      setBusyMessage(null);
    }
  };

  const handleSaveDish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setBusyMessage('Saving dish...');
    setStatusNotice(null);
    try {
      await saveMenuItem(editingItem);
      setEditingItem(null);
      setStatusNotice('Dish saved successfully.');
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Failed to save dish.');
    } finally {
      setBusyMessage(null);
    }
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    setBusyMessage('Saving category...');
    setStatusNotice(null);
    try {
      await saveCategory(editingCategory);
      setEditingCategory(null);
      setStatusNotice('Category saved successfully.');
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Failed to save category.');
    } finally {
      setBusyMessage(null);
    }
  };

  const handleReservationStatus = async (id: string, nextStatus: ReservationStatus) => {
    setBusyMessage('Updating booking...');
    try {
      await updateReservationStatus(id, nextStatus);
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? {...r, status: nextStatus} : r)),
      );
      setStatusNotice(`Reservation marked as ${nextStatus}.`);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Failed to update booking.');
    } finally {
      setBusyMessage(null);
    }
  };

  const handleModerateReview = async (id: string, nextStatus: ReviewStatus) => {
    setBusyMessage('Updating review status...');
    try {
      await moderateReview(id, nextStatus);
      setReviews((prev) =>
        prev.map((r) => (r.id === id ? {...r, status: nextStatus} : r)),
      );
      setStatusNotice(`Review marked as ${nextStatus}.`);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Failed to update review.');
    } finally {
      setBusyMessage(null);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyMessage('Saving venue settings...');
    setStatusNotice(null);
    try {
      await saveRestaurantSettings(draftSettings);
      setStatusNotice('Venue settings updated.');
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Failed to save settings.');
    } finally {
      setBusyMessage(null);
    }
  };

  const createBlankItem = (): MenuItem => ({
    id: `item_${Date.now()}`,
    categoryId: categories[0]?.id || 'cat_arabian_starters',
    name: '',
    arabicName: '',
    description: '',
    priceLabel: 'Price editable in Admin',
    numericPrice: 0,
    currency: settings.currencyCode || 'AED',
    isVegetarian: false,
    isChefSpecial: false,
    isPopular: false,
    isSignature: false,
    allergens: 'None',
    imageKey: '',
    available: true,
    sortOrder: menuItems.length + 1,
  });

  const createBlankCategory = (): MenuCategory => ({
    id: `cat_${Date.now()}`,
    name: '',
    arabicName: '',
    slug: `category-${categories.length + 1}`,
    description: '',
    sortOrder: categories.length + 1,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-portal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#151614]/85 p-3 sm:p-6 backdrop-blur-sm"
    >
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-[#C6A46B]/40 bg-[#10251F] text-[#F5F0E6] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C6A46B]/25 bg-[#151614] px-6 py-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[#C6A46B]" aria-hidden="true" />
            <div>
              <h2 id="admin-portal-title" className="font-display text-2xl font-medium">
                LAYALI Hospitality Management
              </h2>
              <p className="text-xs text-[#D8C8A9]/75">
                Menu Pricing, Categories, Host Reservations &amp; Venue Settings
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={signOutAdmin}
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#C6A46B]/30 px-3 py-1.5 text-xs text-[#D8C8A9] hover:border-[#C6A46B] hover:text-[#F5F0E6]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Admin Portal"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#C6A46B]/30 text-[#F5F0E6] hover:border-[#C6A46B]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!authReady ? (
            <div className="py-16 text-center text-sm text-[#D8C8A9]">
              Verifying administrator session...
            </div>
          ) : !user ? (
            <div className="mx-auto max-w-md py-12 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46B]">
                Protected Staff Access
              </p>
              <h3 className="font-display mt-2 text-3xl font-medium">
                Administrator Sign-In Required
              </h3>
              <p className="mt-3 text-sm text-[#D8C8A9]">
                Sign in with your verified Google account to edit menu items, adjust pricing,
                manage table reservations, and configure venue details.
              </p>
              {authError && (
                <p className="mt-4 border border-red-400/40 bg-red-950/40 p-3 text-xs text-red-200">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={signInAdmin}
                className="mt-6 inline-flex min-h-[46px] items-center justify-center bg-[#C6A46B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#151614] hover:bg-[#D8C8A9]"
              >
                Continue with Google
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="mx-auto max-w-md py-12 text-center">
              <h3 className="font-display text-3xl font-medium">Access Restricted</h3>
              <p className="mt-3 text-sm text-[#D8C8A9]">
                Signed in as <span className="text-[#F5F0E6]">{user.email}</span>. This account
                does not hold administrator privileges for LAYALI.
              </p>
              <button
                type="button"
                onClick={signOutAdmin}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center border border-[#C6A46B]/50 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F0E6]"
              >
                Switch Account
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Cloud Initialization Banner */}
              {!isCatalogSyncedWithCloud && (
                <div className="flex flex-col items-start justify-between gap-4 border border-[#C6A46B]/40 bg-[#151614]/80 p-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <Database className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A46B]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#F5F0E6]">
                        Initialize Cloud Menu Catalog
                      </p>
                      <p className="text-xs text-[#D8C8A9]/80">
                        Your Firestore database is currently empty. Sync the 10-category menu and
                        default settings to enable live persistent editing.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSeedCloud}
                    disabled={Boolean(busyMessage)}
                    className="inline-flex min-h-[40px] items-center gap-2 bg-[#C6A46B] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#151614] whitespace-nowrap shrink-0 hover:bg-[#D8C8A9]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Sync Default Menu
                  </button>
                </div>
              )}

              {/* Status Feedback */}
              {(busyMessage || statusNotice) && (
                <div className="border border-[#C6A46B]/30 bg-[#151614]/70 px-4 py-2.5 text-xs text-[#D8C8A9]">
                  {busyMessage || statusNotice}
                </div>
              )}

              {/* Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-[#C6A46B]/20 pb-3">
                {(
                  [
                    {id: 'menu', label: `Menu & Prices (${menuItems.length})`},
                    {id: 'categories', label: `Categories (${categories.length})`},
                    {id: 'reservations', label: 'Reservations'},
                    {id: 'reviews', label: 'Guest Reviews'},
                    {id: 'settings', label: 'Venue & Map Settings'},
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[40px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#C6A46B] text-[#151614]'
                        : 'border border-[#C6A46B]/25 text-[#D8C8A9] hover:border-[#C6A46B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* TAB 1: MENU & PRICES */}
              {activeTab === 'menu' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl">Dishes &amp; Editable Pricing</h3>
                    <button
                      type="button"
                      onClick={() => setEditingItem(createBlankItem())}
                      className="inline-flex min-h-[40px] items-center gap-2 bg-[#C6A46B] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#151614]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add Dish
                    </button>
                  </div>

                  {editingItem && (
                    <form
                      onSubmit={handleSaveDish}
                      className="space-y-4 border border-[#C6A46B]/40 bg-[#151614] p-5"
                    >
                      <div className="flex items-center justify-between border-b border-[#C6A46B]/20 pb-3">
                        <h4 className="font-display text-xl text-[#C6A46B]">
                          {menuItems.some((m) => m.id === editingItem.id)
                            ? `Editing: ${editingItem.name}`
                            : 'New Menu Dish'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setEditingItem(null)}
                          className="text-xs text-[#D8C8A9] hover:text-[#F5F0E6]"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                            Dish Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={editingItem.name}
                            onChange={(e) =>
                              setEditingItem({...editingItem, name: e.target.value})
                            }
                            className="mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F]/50 px-3 text-sm text-[#F5F0E6]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                            Arabic Title
                          </label>
                          <input
                            type="text"
                            dir="rtl"
                            value={editingItem.arabicName}
                            onChange={(e) =>
                              setEditingItem({...editingItem, arabicName: e.target.value})
                            }
                            className="font-arabic mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F]/50 px-3 text-sm text-[#F5F0E6]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                            Category *
                          </label>
                          <select
                            value={editingItem.categoryId}
                            onChange={(e) =>
                              setEditingItem({...editingItem, categoryId: e.target.value})
                            }
                            className="mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F] px-3 text-sm text-[#F5F0E6]"
                          >
                            {categories.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                            Numeric Price (0 = use label)
                          </label>
                          <input
                            type="number"
                            min={0}
                            step="0.5"
                            value={editingItem.numericPrice}
                            onChange={(e) =>
                              setEditingItem({
                                ...editingItem,
                                numericPrice: Number(e.target.value) || 0,
                              })
                            }
                            className="mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F]/50 px-3 text-sm text-[#F5F0E6] tabular-nums"
                          />
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                            Price Label / Placeholder
                          </label>
                          <input
                            type="text"
                            required
                            value={editingItem.priceLabel}
                            onChange={(e) =>
                              setEditingItem({...editingItem, priceLabel: e.target.value})
                            }
                            className="mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F]/50 px-3 text-sm text-[#F5F0E6]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                            Photography
                          </label>
                          <select
                            value={editingItem.imageKey}
                            onChange={(e) =>
                              setEditingItem({...editingItem, imageKey: e.target.value})
                            }
                            className="mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F] px-3 text-sm text-[#F5F0E6]"
                          >
                            {IMAGE_CHOICES.map((opt) => (
                              <option key={opt.label} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                          Description
                        </label>
                        <textarea
                          rows={2}
                          value={editingItem.description}
                          onChange={(e) =>
                            setEditingItem({...editingItem, description: e.target.value})
                          }
                          className="mt-1 w-full border border-[#C6A46B]/30 bg-[#10251F]/50 p-3 text-sm text-[#F5F0E6]"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                            Allergens
                          </label>
                          <input
                            type="text"
                            value={editingItem.allergens}
                            onChange={(e) =>
                              setEditingItem({...editingItem, allergens: e.target.value})
                            }
                            className="mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F]/50 px-3 text-sm text-[#F5F0E6]"
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-4 pt-5 text-xs">
                          <label className="inline-flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={editingItem.isVegetarian}
                              onChange={(e) =>
                                setEditingItem({
                                  ...editingItem,
                                  isVegetarian: e.target.checked,
                                })
                              }
                            />
                            Vegetarian
                          </label>
                          <label className="inline-flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={editingItem.isChefSpecial}
                              onChange={(e) =>
                                setEditingItem({
                                  ...editingItem,
                                  isChefSpecial: e.target.checked,
                                })
                              }
                            />
                            Chef&apos;s Special
                          </label>
                          <label className="inline-flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={editingItem.isPopular}
                              onChange={(e) =>
                                setEditingItem({
                                  ...editingItem,
                                  isPopular: e.target.checked,
                                })
                              }
                            />
                            Popular
                          </label>
                          <label className="inline-flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={editingItem.isSignature}
                              onChange={(e) =>
                                setEditingItem({
                                  ...editingItem,
                                  isSignature: e.target.checked,
                                })
                              }
                            />
                            Signature
                          </label>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={Boolean(busyMessage)}
                        className="inline-flex min-h-[42px] items-center justify-center bg-[#C6A46B] px-6 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#151614]"
                      >
                        Save Dish Changes
                      </button>
                    </form>
                  )}

                  <div className="divide-y divide-[#C6A46B]/15 border border-[#C6A46B]/25 bg-[#151614]/60">
                    {menuItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="font-medium text-[#F5F0E6]">
                            {item.name}{' '}
                            <span className="text-xs text-[#C6A46B]">
                              (
                              {item.numericPrice > 0
                                ? `${item.currency} ${item.numericPrice}`
                                : item.priceLabel}
                              )
                            </span>
                          </p>
                          <p className="text-xs text-[#D8C8A9]/70">
                            {categories.find((c) => c.id === item.categoryId)?.name ||
                              item.categoryId}{' '}
                            · {item.isVegetarian ? 'Vegetarian' : 'Non-Vegetarian'}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingItem(item)}
                            className="min-h-[36px] border border-[#C6A46B]/40 px-3 py-1.5 text-xs text-[#F5F0E6] hover:border-[#C6A46B]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteMenuItem(item.id)}
                            aria-label={`Delete ${item.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center border border-red-400/30 text-red-300 hover:bg-red-950/40"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: CATEGORIES */}
              {activeTab === 'categories' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl">Menu Categories</h3>
                    <button
                      type="button"
                      onClick={() => setEditingCategory(createBlankCategory())}
                      className="inline-flex min-h-[40px] items-center gap-2 bg-[#C6A46B] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#151614]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add Category
                    </button>
                  </div>

                  {editingCategory && (
                    <form
                      onSubmit={handleSaveCategory}
                      className="space-y-4 border border-[#C6A46B]/40 bg-[#151614] p-5"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                            Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={editingCategory.name}
                            onChange={(e) =>
                              setEditingCategory({...editingCategory, name: e.target.value})
                            }
                            className="mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F]/50 px-3 text-sm text-[#F5F0E6]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                            Arabic Title
                          </label>
                          <input
                            type="text"
                            dir="rtl"
                            value={editingCategory.arabicName}
                            onChange={(e) =>
                              setEditingCategory({
                                ...editingCategory,
                                arabicName: e.target.value,
                              })
                            }
                            className="font-arabic mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F]/50 px-3 text-sm text-[#F5F0E6]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                            Sort Order
                          </label>
                          <input
                            type="number"
                            value={editingCategory.sortOrder}
                            onChange={(e) =>
                              setEditingCategory({
                                ...editingCategory,
                                sortOrder: Number(e.target.value) || 0,
                              })
                            }
                            className="mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F]/50 px-3 text-sm text-[#F5F0E6] tabular-nums"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                          Editorial Description
                        </label>
                        <input
                          type="text"
                          value={editingCategory.description}
                          onChange={(e) =>
                            setEditingCategory({
                              ...editingCategory,
                              description: e.target.value,
                            })
                          }
                          className="mt-1 min-h-[40px] w-full border border-[#C6A46B]/30 bg-[#10251F]/50 px-3 text-sm text-[#F5F0E6]"
                        />
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="submit"
                          className="min-h-[40px] bg-[#C6A46B] px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#151614]"
                        >
                          Save Category
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCategory(null)}
                          className="min-h-[40px] border border-[#C6A46B]/30 px-4 py-2 text-xs text-[#D8C8A9]"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="divide-y divide-[#C6A46B]/15 border border-[#C6A46B]/25 bg-[#151614]/60">
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="font-medium text-[#F5F0E6]">
                            <span className="text-[#C6A46B] tabular-nums mr-2">
                              {cat.sortOrder}.
                            </span>
                            {cat.name}{' '}
                            <span lang="ar" dir="rtl" className="font-arabic text-sm text-[#D8C8A9]">
                              ({cat.arabicName})
                            </span>
                          </p>
                          <p className="text-xs text-[#D8C8A9]/70">{cat.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingCategory(cat)}
                            className="min-h-[36px] border border-[#C6A46B]/40 px-3 py-1.5 text-xs text-[#F5F0E6]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteCategory(cat.id)}
                            aria-label={`Delete ${cat.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center border border-red-400/30 text-red-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: RESERVATIONS */}
              {activeTab === 'reservations' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl">Incoming Table Reservations</h3>
                    <button
                      type="button"
                      onClick={() => void fetchDeskData()}
                      className="inline-flex min-h-[38px] items-center gap-2 border border-[#C6A46B]/40 px-3.5 py-1.5 text-xs text-[#F5F0E6]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Refresh
                    </button>
                  </div>

                  {loadingDesk ? (
                    <p className="py-8 text-sm text-[#D8C8A9]">Loading reservations...</p>
                  ) : reservations.length === 0 ? (
                    <div className="border border-[#C6A46B]/20 bg-[#151614]/60 p-8 text-center text-sm text-[#D8C8A9]">
                      No reservations recorded yet. Bookings submitted from the website appear here
                      automatically.
                    </div>
                  ) : (
                    <div className="divide-y divide-[#C6A46B]/15 border border-[#C6A46B]/25 bg-[#151614]/60">
                      {reservations.map((res) => (
                        <div
                          key={res.id}
                          className="flex flex-col justify-between gap-4 p-4 lg:flex-row lg:items-center"
                        >
                          <div className="space-y-1">
                            <p className="text-sm font-semibold text-[#F5F0E6]">
                              {res.customerName}{' '}
                              <span className="ml-2 font-mono text-xs text-[#C6A46B]">
                                {res.referenceCode}
                              </span>
                            </p>
                            <p className="text-xs text-[#D8C8A9] tabular-nums">
                              {res.date} · {res.timeSlot} · {res.guests} Guests · {res.phone}
                            </p>
                            {res.specialRequests && (
                              <p className="text-xs text-[#D8C8A9]/75">
                                Note: {res.specialRequests}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              aria-label={`Status for ${res.customerName}`}
                              value={res.status}
                              onChange={(e) =>
                                void handleReservationStatus(
                                  res.id,
                                  e.target.value as ReservationStatus,
                                )
                              }
                              className="min-h-[38px] border border-[#C6A46B]/40 bg-[#10251F] px-3 text-xs uppercase tracking-wider text-[#F5F0E6]"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="seated">Seated</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: REVIEWS */}
              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl">Guest Reflections Moderation</h3>
                    <button
                      type="button"
                      onClick={() => void fetchDeskData()}
                      className="inline-flex min-h-[38px] items-center gap-2 border border-[#C6A46B]/40 px-3.5 py-1.5 text-xs text-[#F5F0E6]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Refresh
                    </button>
                  </div>

                  {loadingDesk ? (
                    <p className="py-8 text-sm text-[#D8C8A9]">Loading reviews...</p>
                  ) : reviews.length === 0 ? (
                    <div className="border border-[#C6A46B]/20 bg-[#151614]/60 p-8 text-center text-sm text-[#D8C8A9]">
                      No guest reflections submitted yet.
                    </div>
                  ) : (
                    <div className="divide-y divide-[#C6A46B]/15 border border-[#C6A46B]/25 bg-[#151614]/60">
                      {reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                        >
                          <div className="space-y-1">
                            <p className="text-sm font-semibold text-[#F5F0E6]">
                              {rev.guestName} ·{' '}
                              <span className="text-[#C6A46B] tabular-nums">
                                {rev.rating}/5
                              </span>{' '}
                              <span className="ml-2 text-xs uppercase text-[#D8C8A9]/75">
                                [{rev.status}]
                              </span>
                            </p>
                            <p className="text-xs text-[#D8C8A9]">{rev.comment}</p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => void handleModerateReview(rev.id, 'approved')}
                              className="inline-flex min-h-[36px] items-center gap-1 bg-[#C6A46B] px-3 py-1.5 text-xs font-semibold text-[#151614]"
                            >
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleModerateReview(rev.id, 'rejected')}
                              className="min-h-[36px] border border-red-400/40 px-3 py-1.5 text-xs text-red-200"
                            >
                              Reject
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: VENUE & MAP SETTINGS */}
              {activeTab === 'settings' && (
                <form onSubmit={handleSaveSettings} className="space-y-4">
                  <h3 className="font-display text-2xl">Venue Contact, Hours &amp; Map Coordinates</h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                        Address
                      </label>
                      <input
                        type="text"
                        required
                        value={draftSettings.addressPlaceholder}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            addressPlaceholder: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[42px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3 text-sm text-[#F5F0E6]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                        District / City
                      </label>
                      <input
                        type="text"
                        required
                        value={draftSettings.cityCountry}
                        onChange={(e) =>
                          setDraftSettings({...draftSettings, cityCountry: e.target.value})
                        }
                        className="mt-1 min-h-[42px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3 text-sm text-[#F5F0E6]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        required
                        value={draftSettings.phonePlaceholder}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            phonePlaceholder: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[42px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3 text-sm text-[#F5F0E6] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                        WhatsApp Number (digits with country code)
                      </label>
                      <input
                        type="text"
                        value={draftSettings.whatsappNumber}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            whatsappNumber: e.target.value,
                          })
                        }
                        placeholder="971500000000"
                        className="mt-1 min-h-[42px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3 text-sm text-[#F5F0E6] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                        Opening Hours
                      </label>
                      <input
                        type="text"
                        required
                        value={draftSettings.openingHours}
                        onChange={(e) =>
                          setDraftSettings({...draftSettings, openingHours: e.target.value})
                        }
                        className="mt-1 min-h-[42px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3 text-sm text-[#F5F0E6]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                        Instagram URL
                      </label>
                      <input
                        type="url"
                        value={draftSettings.instagramUrl}
                        onChange={(e) =>
                          setDraftSettings({...draftSettings, instagramUrl: e.target.value})
                        }
                        className="mt-1 min-h-[42px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3 text-sm text-[#F5F0E6]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                        Latitude
                      </label>
                      <input
                        type="number"
                        step="0.0001"
                        value={draftSettings.latitude}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            latitude: Number(e.target.value),
                          })
                        }
                        className="mt-1 min-h-[42px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3 text-sm text-[#F5F0E6] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                        Longitude
                      </label>
                      <input
                        type="number"
                        step="0.0001"
                        value={draftSettings.longitude}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            longitude: Number(e.target.value),
                          })
                        }
                        className="mt-1 min-h-[42px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3 text-sm text-[#F5F0E6] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                        Currency Code
                      </label>
                      <input
                        type="text"
                        required
                        value={draftSettings.currencyCode}
                        onChange={(e) =>
                          setDraftSettings({...draftSettings, currencyCode: e.target.value})
                        }
                        className="mt-1 min-h-[42px] w-full border border-[#C6A46B]/30 bg-[#151614]/80 px-3 text-sm text-[#F5F0E6]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D8C8A9]">
                        Chef&apos;s Special Spotlight Dish
                      </label>
                      <select
                        value={draftSettings.chefSpecialItemId}
                        onChange={(e) =>
                          setDraftSettings({
                            ...draftSettings,
                            chefSpecialItemId: e.target.value,
                          })
                        }
                        className="mt-1 min-h-[42px] w-full border border-[#C6A46B]/30 bg-[#151614] px-3 text-sm text-[#F5F0E6]"
                      >
                        {menuItems.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={Boolean(busyMessage)}
                    className="inline-flex min-h-[44px] items-center justify-center bg-[#C6A46B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#151614] hover:bg-[#D8C8A9]"
                  >
                    Save Venue Settings
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
