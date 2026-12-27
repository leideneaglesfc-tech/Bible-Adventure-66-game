# Security Specification — Bible Adventures 66 Cloud Sync

## Data Invariants
1. **Strict Ownership Isolation**: Every document under `/users/{userId}` and its subcollections (`completedChapters`, `collectedRelics`, `chapterTexts`) belongs strictly to `userId`. Only an authenticated user with `request.auth.uid == userId` and `request.auth.token.email_verified == true` (for writes) may read or mutate their own documents.
2. **No PII Stored in Firestore**: Email addresses are never written into Firestore documents; account identity relies strictly on Firebase Auth UID.
3. **Immutable Ownership & Timestamps**: `ownerId` and `createdAt` cannot change after creation. `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
4. **Master Gate Sync**: Subcollection documents can only be created or updated if the parent `/users/{userId}` document already exists and belongs to `request.auth.uid`.
5. **Bounded Data & Strict Keys**: Every document enforces exact key allowlists (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update), strict type checks, string size caps, integer ranges (e.g., `globalIndex` 1–1189), and bounded `unlockedBadgeIds` list (`size() <= 50`).
6. **Valid Document IDs**: All single-document operations validate ID path variables with `isValidId()` (`^[a-zA-Z0-9_\-]+$`, max 128 chars). Subcollection IDs must match their canonical prefixes (`ch_`, `rel_`, `txt_`).
7. **Default Deny**: Every unmatched path is explicitly denied for both reads and writes.

## "Dirty Dozen" Attack Payloads (All Must Fail with `PERMISSION_DENIED`)
1. **Unauthenticated Write**: `setDoc(/users/alice, { ownerId: "alice", ... })` with `auth == null`.
2. **Cross-Account Read**: Authenticated as `bob`, `getDoc(/users/alice)`.
3. **Cross-Account Subcollection Write**: Authenticated as `bob`, `setDoc(/users/alice/completedChapters/ch_1, { ownerId: "bob", ... })`.
4. **Owner Spoofing**: Authenticated as `alice`, `setDoc(/users/alice, { ownerId: "bob", ... })`.
5. **Unverified Email Write**: Authenticated as `alice` with `email_verified: false`, `setDoc(/users/alice, ...)`.
6. **Shadow Field Injection**: Authenticated as `alice`, `setDoc(/users/alice, { ..., isAdmin: true })`.
7. **Poisoned Document ID**: Authenticated as `alice`, `setDoc(/users/alice/completedChapters/bad$id, ...)`.
8. **Out-of-Range Chapter Index**: Authenticated as `alice`, `setDoc(/users/alice/completedChapters/ch_9999, { globalIndex: 9999, ... })`.
9. **Client-Spoofed Timestamp**: Authenticated as `alice`, `updateDoc(/users/alice, { updatedAt: Timestamp.fromMillis(0) })`.
10. **Immutable Field Tampering**: Authenticated as `alice`, `updateDoc(/users/alice, { createdAt: serverTimestamp() })`.
11. **Oversized Array / Text**: Authenticated as `alice`, `updateDoc(/users/alice, { unlockedBadgeIds: new Array(60).fill("first_steps") })` or `chapterTexts.text` > 15,000 chars.
12. **Blanket List Query**: Authenticated as `bob`, `getDocs(collection(db, "users"))` or `getDocs(collection(db, "users/alice/completedChapters"))`.
