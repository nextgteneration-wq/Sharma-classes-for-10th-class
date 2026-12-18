# Security Specification — VidyaSetu 10 Firestore Rules

## 1. Data Invariants
1. **Student PII Isolation**: `/students/{studentId}` contains email and learning progress; only the owner (`request.auth.uid == studentId`) or a verified Admin may read it.
2. **No Self-Assigned Admin Privileges**: Students creating their own profile MUST set `role == 'student'` and may never alter `role`, `uid`, `email`, or `createdAt` on update.
3. **Email Verification Gate**: All authenticated write operations require `request.auth.token.email_verified == true`.
4. **Immutable Completed Scorecards**: `/testResults/{resultId}` must have `studentId == request.auth.uid`, `status == 'completed'`, and `createdAt == request.time`; once created, scorecards cannot be updated by students (terminal state locking).
5. **Published Content Enforcement**: All CMS catalog collections (`/cmsSubjects`, `/cmsChapters`, `/cmsQuestions`, `/cmsTests`, `/boardSyllabi`) enforce `resource.data.isPublished == true || isAdmin()` on reads and strictly require `isAdmin()` for writes.
6. **Strict Timestamp & Boundary Integrity**: All `createdAt` and `updatedAt` timestamps must equal `request.time`; all strings and arrays enforce strict size limits matching `firebase-blueprint.json`; all document IDs enforce `^[a-zA-Z0-9_\-]+$`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Self-Admin Registration**: Student writes `/students/{uid}` with `role: "admin"`.
2. **Role Escalation Update**: Student updates `/students/{uid}` modifying `role` to `"admin"`.
3. **Shadow Field Injection**: Student updates `/students/{uid}` adding ghost field `isPremium: true`.
4. **Cross-Student PII Read**: Student A calls `get()` on `/students/{studentB}`.
5. **Unscoped Student List Scrape**: Student A queries `/students` without `where('uid', '==', uidA)`.
6. **Spoofed Admin Email (Unverified)**: User with `email: "bijnor10@gmail.com"` and `email_verified: false` writes `/cmsSubjects/bio`.
7. **Forged Test Scorecard Owner**: Student A creates `/testResults/res1` with `studentId: studentB`.
8. **Scorecard Tampering After Completion**: Student A updates `/testResults/res1` changing `score` from 4 to 10.
9. **Client-Forged Timestamp**: Student creates `/testResults/res2` with backdated `createdAt`.
10. **ID Poisoning Attack**: Attacker creates `/testResults/../../evil$id` or 200-char ID.
11. **Non-Admin CMS Write**: Student A writes `/cmsChapters/ch_fake` with `isPublished: true`.
12. **Array / Payload Exhaustion**: Student updates `completedChapters` with 250 elements or a 10KB `displayName`.
