# LAYALI Firestore Security Specification

## 1. Data Invariants
1. **Menu Integrity**: Only verified administrators may create, edit, or remove `menu_categories`, `menu_items`, or `restaurant_settings`. Public visitors have read-only access.
2. **Reservation PII Isolation**: `reservations` contain guest `customerName` and `phone`. Any visitor may create a reservation (`status == 'pending'` and `createdAt == request.time`), but ONLY verified administrators may `get`, `list`, `update`, or `delete` reservation records.
3. **Moderated Authentic Reviews**: Any visitor may submit a review (`status == 'pending'` and `createdAt == request.time`), preventing self-approval. Public `get`/`list` queries on `reviews` are strictly constrained by `resource.data.status == 'approved'`.
4. **Admin Privilege Boundary**: Admin access is gated by `request.auth.token.email_verified == true` and either the `/admins/{uid}` registry or the bootstrapped verified owner email. Users cannot self-register as admins.
5. **Strict Schema & Volumetric Bounds**: All writes validate `keys().hasAll(...)` + `keys().hasOnly(...)`, type safety, `.size()` bounds on every string, valid document IDs (`^[a-zA-Z0-9_-]+$`), and server-enforced timestamps (`request.time`).

## 2. Dirty Dozen Adversarial Payloads
1. Unauthenticated `list` on `/reservations` (PII scraping) -> DENIED.
2. Authenticated non-admin `get` on `/reservations/{id}` -> DENIED.
3. Guest reservation `create` attempting `status: "confirmed"` -> DENIED.
4. Guest reservation `create` with spoofed `createdAt` timestamp -> DENIED.
5. Guest reservation `create` with shadow field `isVip: true` -> DENIED.
6. Guest reservation `create` with oversized 5KB `customerName` or invalid `phone` -> DENIED.
7. Guest review `create` attempting `status: "approved"` -> DENIED.
8. Unauthenticated `list` on `/reviews` without `status == 'approved'` constraint -> DENIED for pending/rejected docs.
9. Non-admin `create` or `update` on `/menu_items/{id}` (price tampering) -> DENIED.
10. Unverified email spoofing admin email (`email_verified: false`) -> DENIED.
11. Self-escalation write to `/admins/{uid}` -> DENIED.
12. Poisoned document ID `../../etc/passwd` or 500-char ID on `create` -> DENIED.
