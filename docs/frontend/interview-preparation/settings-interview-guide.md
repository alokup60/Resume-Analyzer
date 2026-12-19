# Interview Preparation: Settings (`SettingsPage`)

## 1. 60-Second Elevator Pitch
> "I built `SettingsPage` inside `WorkspaceLayout` using our Blue + Mint + semantic status design system. It groups Security (password update + sign out all devices), Appearance (`System` / `Light` / `Dark` synced with `data-theme` and `localStorage`), Notifications (accessible `role="switch"` toggles with locked Security alerts), and Account management on a single scannable page."

---

## 2. Architectural Decisions, Tradeoffs & Alternatives

| Topic | Our Choice | Alternative Considered | Why We Chose It | When the Alternative Is a Good Match |
|---|---|---|---|---|
| Page Layout | Single-page 4-section layout | Tabbed sub-views | All 4 sections fit cleanly without hiding controls behind extra clicks | Very large settings with 20+ subsections |
| Theme Persistence | `localStorage` (`resume-analyzer-theme`) + `data-theme` | Redux-only state | Persists across page reloads and updates CSS variables immediately | Multi-device profile-synced themes |

---

## 3. Bugs & Resolution

### Part A — Actual Bugs Caught & Fixed in This Build
1. **Appearance buttons not updating theme:** `themeChoice` was initially local state only. Wired `handleThemeChange` to update `data-theme` on `<html>` and `localStorage` (`resume-analyzer-theme`).
2. **Redundant sub-tabs bar:** Removed the `Security / Appearance / Notifications / Account management` tab bar since all sections are visible on the same page.

### Part B — Common Developer Pitfalls & Generic Resolution Checklist
- **Accessible toggles:** Use `role="switch"` and `aria-checked` on custom toggle buttons instead of unlabelled `<div>` elements.

---

## 4. 15 Follow-Up Interview Questions & Answers

1. **Why lock `Security alerts` as always enabled?**
   > Users shouldn't accidentally disable critical account security notifications (like password changes or new logins).
2. **How does `System` theme work?**
   > It removes the `localStorage` override and reads `window.matchMedia("(prefers-color-scheme: dark)").matches`.
3. **Why require `currentPassword` when updating the password?**
   > Prevents an attacker with temporary access to an unlocked session from silently changing the password.
4. **Why revoke other sessions after a password change?**
   > Ensures any compromised device is immediately logged out.
5. **What would you add next?**
   > Wire `Update password`, `Log out all devices`, and `Delete account` to `PATCH /api/v1/users/password`, `POST /api/v1/auth/logout-all`, and `DELETE /api/v1/users/me`.
