# Security Specification — Alma & Sal Firestore Rules

## 1. Data Invariants
- Public menu items (`/menuItems/{itemId}`), site settings (`/settings/{settingId}`), and published translation overrides (`/translations/{translationId}`) are publicly readable; only verified admins can mutate them.
- Reservations (`/reservations/{reservationId}`) and takeaway orders (`/orders/{orderId}`) contain guest PII (`guestEmail`, `guestPhone`). Anyone may submit a strictly validated reservation/order with `status == 'pending'`, server `createdAt == request.time`, and `updatedAt == request.time`, but **only the owning signed-in user (`resource.data.userId == request.auth.uid`) or a verified admin** can read or list them.
- Contact messages (`/messages/{messageId}`) contain sender PII and are strictly write-only for guests and read/update/delete-only for verified admins.
- User preferences (`/users/{userId}/preferences/{prefId}`) are strictly isolated to `request.auth.uid == userId`.
- Admin RBAC directory (`/admins/{uid}`) requires a verified admin email (`laurianapedro27@gmail.com` with `email_verified == true`) or existing `/admins/{request.auth.uid}` entry.

## 2. Adversarial Test Vectors ("Dirty Dozen")
1. **Shadow field on reservation create**: Injecting `isAdmin: true` -> rejected by `hasOnly(...)`.
2. **Invalid status shortcut on reservation create**: Submitting `status: "confirmed"` as a guest -> rejected by `status == 'pending'`.
3. **Spoofed timestamp on create**: Supplying client-side past `createdAt` -> rejected by `createdAt == request.time`.
4. **Unverified admin email spoof**: Token email equals admin email with `email_verified: false` -> rejected by `email_verified == true`.
5. **PII scrape on reservations list**: Non-admin signed-in user querying all reservations without `where('userId', '==', uid)` -> rejected.
6. **PII scrape on messages list**: Non-admin user reading `/messages` -> rejected.
7. **Self-assigned admin role**: Regular user writing `/admins/{ownUid}` -> rejected.
8. **ID poisoning**: 1.5KB malformed document ID -> rejected by `isValidId()`.
9. **Oversized message payload**: 50KB message body -> rejected by `size() <= 2000`.
10. **Negative or zero price menu item**: `priceEur: -5` -> rejected by `priceEur >= 0 && priceEur <= 5000`.
11. **Terminal state overwrite by non-admin**: Modifying a `completed` or `cancelled` reservation -> rejected.
12. **Cross-user preference hijack**: User A reading/writing `/users/UserB/preferences/main` -> rejected.
