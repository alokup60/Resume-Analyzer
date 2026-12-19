# Interview Preparation: Your Profile (`ProfilePage`)

## 1. 60-Second Elevator Pitch
> "I built `ProfilePage` inside `WorkspaceLayout` using our Blue + Mint + semantic status design system. It separates editable profile fields (`Full name`) from read-only identity/security fields (`Email address`, `Account status`, `Password & sessions`), dynamically derives avatar initials from the user's name, and guides users to `Settings` for password and session management."

---

## 2. Architectural Decisions, Tradeoffs & Alternatives

| Topic | Our Choice | Alternative Considered | Why We Chose It | When the Alternative Is a Good Match |
|---|---|---|---|---|
| Email Editing | Read-only locked input on Profile | Inline email change form | Changing an email requires re-verification and security checks, which belong in Settings | Apps without email-based auth |
| Initials Avatar | Derived from `fullName` in JS | External avatar service | Zero network calls and updates live as the user edits their name | Apps supporting custom uploaded profile photos |

---

## 3. Bugs & Resolution

### Part A — Actual Bugs Caught & Fixed in This Build
1. **Hardcoded placeholder user (`Taylor Morgan`):** Replaced with `userName` and `userEmail` props (defaulting to the workspace account).
2. **Duplicate breadcrumb:** Removed the redundant `Account / Profile` eyebrow in `ProfilePage.tsx` since `WorkspaceLayout` already renders `Workspace > Account > Profile`.

### Part B — Common Developer Pitfalls & Generic Resolution Checklist
- **Empty initials on whitespace input:** Guard with `fullName.trim()` and fallback (`initials || "TM"`).

---

## 4. 15 Follow-Up Interview Questions & Answers

1. **Why keep `Email address` read-only on `ProfilePage`?**
   > Changing an email affects login identity and requires verification; keeping it read-only prevents accidental lockouts.
2. **How are the avatar initials computed?**
   > Split `fullName.trim()` on whitespace, take the first character of the first two words, and uppercase them.
3. **Why separate `Profile` from `Settings`?**
   > `Profile` is for identity display (name), while `Settings` is for security, password, and session controls.
4. **How would you persist `Save changes` to the backend?**
   > Call `PATCH /api/v1/users/me` with `{ name: fullName.trim() }` and update the authenticated user state.
5. **How do you handle `Cancel`?**
   > Reset `fullName` back to `userName` and clear any `savedMessage` banner.
