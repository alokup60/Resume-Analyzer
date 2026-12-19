# Settings (`SettingsPage`)

**Location:** `frontend/src/features/users/SettingsPage.tsx`  
**Route:** `/settings` (rendered inside `WorkspaceLayout`)

## Overview
Workspace-only account settings page covering security, appearance, notifications, and account management.

## Key Sections
- **Security:** Password update form (`Current`, `New`, `Confirm`) with validation, plus `Sign out of all devices`.
- **Appearance:** `System`, `Light`, and `Dark` theme selector synced with `data-theme` on `<html>` and `localStorage` (`resume-analyzer-theme`).
- **Notifications:** Accessible `role="switch"` toggles for `Analysis updates`, `Learning reminders`, `Product announcements`, and `Security alerts` (always enabled).
- **Account Management:** `Before you delete` warning callout and `Delete account` action.
