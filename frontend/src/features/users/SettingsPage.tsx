import { useState, type FormEvent } from "react";
import {
  AlertTriangle,
  Bell,
  Check,
  Lock,
  Palette,
  ShieldCheck,
} from "lucide-react";

interface SettingsPageProps {
  onBackToDashboard?: () => void;
}

type ThemeChoice = "system" | "light" | "dark";

export function SettingsPage(_props: SettingsPageProps = {}) {
  void _props;
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const [themeChoice, setThemeChoice] = useState<ThemeChoice>(() => {
    const saved = localStorage.getItem("resume-analyzer-theme");
    if (saved === "light" || saved === "dark") return saved;
    return "system";
  });

  const handleThemeChange = (choice: ThemeChoice) => {
    setThemeChoice(choice);
    if (choice === "system") {
      localStorage.removeItem("resume-analyzer-theme");
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      document.documentElement.setAttribute(
        "data-theme",
        prefersDark ? "dark" : "light",
      );
    } else {
      localStorage.setItem("resume-analyzer-theme", choice);
      document.documentElement.setAttribute("data-theme", choice);
    }
  };
  const [analysisUpdates, setAnalysisUpdates] = useState(true);
  const [learningReminders, setLearningReminders] = useState(true);
  const [productAnnouncements, setProductAnnouncements] = useState(false);

  const handlePasswordSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!currentPassword || newPassword.length < 8) {
      setPasswordMsg({
        type: "error",
        text: "Enter your current password and a new password (8+ characters).",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg({
        type: "error",
        text: "New password and confirmation do not match.",
      });
      return;
    }
    setPasswordMsg({
      type: "success",
      text: "Password updated. Other sessions will be signed out.",
    });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-sm text-secondary">
          Manage your security, appearance, notifications and account.
        </p>
      </div>

      {/* Security Card */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6">
        <div className="flex items-start gap-3 border-b border-border-subtle pb-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
            <Lock className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-primary">
              Security
            </h2>
            <p className="text-xs text-secondary">
              Change your password and manage active sessions.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
          {passwordMsg && (
            <div
              role={passwordMsg.type === "error" ? "alert" : "status"}
              className={`rounded-xl border px-4 py-2.5 text-xs font-medium ${
                passwordMsg.type === "error"
                  ? "border-(--status-error-border)/30 bg-(--status-error-bg) text-(--status-error-text)"
                  : "border-(--status-success-border)/30 bg-(--status-success-bg) text-(--status-success-text)"
              }`}
            >
              {passwordMsg.text}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="space-y-1.5">
              <label
                htmlFor="current-password"
                className="block text-[11px] font-semibold tracking-wide text-secondary uppercase"
              >
                Current password
              </label>
              <input
                id="current-password"
                type="password"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="new-password"
                className="block text-[11px] font-semibold tracking-wide text-secondary uppercase"
              >
                New password
              </label>
              <input
                id="new-password"
                type="password"
                placeholder="Enter a new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="confirm-password"
                className="block text-[11px] font-semibold tracking-wide text-secondary uppercase"
              >
                Confirm new password
              </label>
              <input
                id="confirm-password"
                type="password"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              className="rounded-xl bg-brand-primary px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Update password
            </button>
            <span className="text-xs text-muted">
              After the change, all sessions are revoked and you must sign in
              again.
            </span>
          </div>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
          <div className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-raised text-secondary">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-primary">
                Sign out of all devices
              </p>
              <p className="text-xs text-secondary">
                Revoke active sessions on other devices. You will need to sign
                in again on those devices.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="rounded-xl border border-border-control bg-surface px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised"
          >
            Log out all devices
          </button>
        </div>
      </section>

      {/* Bottom 2-Column Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Column: Appearance + Account Management */}
        <div className="space-y-6">
          {/* Appearance */}
          <section className="rounded-2xl border border-border-subtle bg-surface p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                <Palette className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-primary">
                  Appearance
                </h2>
                <p className="text-xs text-secondary">
                  Choose how the app looks on your devices.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {(
                [
                  { id: "system", label: "System" },
                  { id: "light", label: "Light" },
                  { id: "dark", label: "Dark" },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleThemeChange(option.id)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-xs font-semibold transition-colors ${
                    themeChoice === option.id
                      ? "border-brand-primary bg-brand-primary/10 text-brand-primary"
                      : "border-border-subtle bg-canvas text-secondary hover:bg-surface-raised"
                  }`}
                >
                  <span>{option.label}</span>
                  {themeChoice === option.id && (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>

            <p className="mt-3 text-[11px] text-muted">
              System is the default. Your choice is saved across devices.
            </p>
          </section>

          {/* Account Management */}
          <section className="rounded-2xl border border-border-subtle bg-surface p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--status-error-bg) text-(--status-error)">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-primary">
                  Account management
                </h2>
                <p className="text-xs text-secondary">
                  Delete your account and associated access.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-(--status-warning-border)/25 bg-(--status-warning-bg) p-4 text-xs text-(--status-warning-text)">
              <p className="font-semibold">Before you delete</p>
              <p className="mt-1 opacity-90">
                You must re-authenticate and confirm the deletion. Your account
                becomes inaccessible immediately; recovery is available for 30
                days.
              </p>
            </div>

            <button
              type="button"
              className="mt-4 rounded-xl border border-(--status-error-border)/40 bg-surface px-4 py-2 text-xs font-semibold text-(--status-error) transition-colors hover:bg-(--status-error-bg)"
            >
              Delete account
            </button>
            <p className="mt-2 text-[11px] text-muted">
              Legal retention requirements may apply to some records.
            </p>
          </section>
        </div>

        {/* Right Column: Notifications */}
        <section className="rounded-2xl border border-border-subtle bg-surface p-6">
          <div className="flex items-start gap-3 border-b border-border-subtle pb-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--status-warning-bg) text-(--status-warning)">
              <Bell className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-primary">
                Notifications
              </h2>
              <p className="text-xs text-secondary">
                In-app notifications only. Security alerts are always on.
              </p>
            </div>
          </div>

          <div className="mt-2 divide-y divide-border-subtle">
            {[
              {
                label: "Analysis updates",
                desc: "Status and completion updates for your analyses.",
                checked: analysisUpdates,
                onToggle: () => setAnalysisUpdates((v) => !v),
                disabled: false,
              },
              {
                label: "Learning reminders",
                desc: "Reminders related to your roadmap progress.",
                checked: learningReminders,
                onToggle: () => setLearningReminders((v) => !v),
                disabled: false,
              },
              {
                label: "Product announcements",
                desc: "Occasional updates about new features.",
                checked: productAnnouncements,
                onToggle: () => setProductAnnouncements((v) => !v),
                disabled: false,
              },
              {
                label: "Security alerts",
                desc: "Always enabled.",
                checked: true,
                onToggle: () => {},
                disabled: true,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div>
                  <p className="text-sm font-semibold text-primary">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted">{item.desc}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={item.checked}
                  aria-label={item.label}
                  disabled={item.disabled}
                  onClick={item.onToggle}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-60 ${
                    item.checked ? "bg-brand-primary" : "bg-border-control"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      item.checked ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
