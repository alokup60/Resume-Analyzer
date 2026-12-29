import { useEffect, useState, type FormEvent } from "react";
import {
  Calendar,
  Info,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";

import { usersApi, type UserProfileDTO } from "./usersApi.ts";

interface ProfilePageProps {
  userName?: string;
  userEmail?: string;
  onProfileUpdated?: (name: string) => void;
  onBackToDashboard?: () => void;
}

export function ProfilePage({
  userName = "",
  userEmail = "",
  onProfileUpdated,
}: ProfilePageProps = {}) {
  const [profile, setProfile] = useState<UserProfileDTO | null>(null);
  const [fullName, setFullName] = useState(userName);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    usersApi
      .getMe()
      .then(({ user }) => {
        if (cancelled) return;
        setProfile(user);
        setFullName(user.name);
      })
      .catch(() => {
        // Fallback to props when offline or in isolated tests
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const email = profile?.email ?? userEmail;
  const displayName = profile?.name ?? userName;
  const createdAtLabel = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    : isLoading
      ? "Loading..."
      : "—";
  const providersLabel = profile?.providers?.length
    ? profile.providers.map((p) => (p === "google" ? "Google" : "Email")).join(" + ")
    : "Email";

  const initials = fullName
    .trim()
    .split(/\s+/)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = fullName.trim();
    if (trimmed.length < 2) {
      setErrorMessage("Name must be at least 2 characters.");
      setSavedMessage(null);
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);
    setSavedMessage(null);
    try {
      const { user } = await usersApi.updateProfile(trimmed);
      setFullName(user.name);
      onProfileUpdated?.(user.name);
      setSavedMessage("Profile changes saved.");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Could not save profile changes.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
          Your profile
        </h1>
        <p className="mt-1 text-sm text-secondary">
          Manage the personal information associated with your account.
        </p>
      </div>

      {/* Top Profile Summary Card */}
      <section className="grid grid-cols-1 gap-6 rounded-2xl border border-border-subtle bg-surface p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 font-display text-lg font-bold text-brand-primary">
            {initials || "TM"}
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-primary">
              {fullName || displayName || "Your account"}
            </h2>
            <p className="text-xs text-secondary">Account profile</p>
            <span className="mt-1.5 inline-flex rounded-full border border-(--status-success-border)/30 bg-(--status-success-bg) px-2.5 py-0.5 text-[10px] font-semibold text-(--status-success-text)">
              ACTIVE
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3 border-t border-border-subtle pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--status-warning-bg) text-(--status-warning)">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="text-xs">
            <p className="font-semibold text-primary">Account security</p>
            <p className="mt-0.5 text-secondary">
              Your email address is verified.
            </p>
            <p className="text-muted">Security settings are managed separately.</p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
        {/* Left: Personal information */}
        <section className="rounded-2xl border border-border-subtle bg-surface p-6">
          <div className="flex items-start gap-3 border-b border-border-subtle pb-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
              <User className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-primary">
                Personal information
              </h2>
              <p className="text-xs text-secondary">
                You can update your name. Other account details are read-only.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {savedMessage && (
              <div
                role="status"
                className="rounded-xl border border-(--status-success-border)/30 bg-(--status-success-bg) px-4 py-2.5 text-xs font-medium text-(--status-success-text)"
              >
                {savedMessage}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="profile-full-name"
                className="block text-[11px] font-semibold tracking-wide text-secondary uppercase"
              >
                Full name
              </label>
              <input
                id="profile-full-name"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setSavedMessage(null);
                }}
                className="w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-primary focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
              <p className="text-[11px] text-muted">
                This name is shown in your account and workspace.
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-email"
                className="block text-[11px] font-semibold tracking-wide text-secondary uppercase"
              >
                Email address
              </label>
              <div className="relative flex items-center">
                <input
                  id="profile-email"
                  type="email"
                  value={email}
                  readOnly
                  disabled
                  className="w-full rounded-xl border border-border-subtle bg-canvas px-3.5 py-2.5 pr-10 text-sm text-secondary"
                />
                <Lock
                  className="pointer-events-none absolute right-3.5 h-4 w-4 text-muted"
                  aria-hidden="true"
                />
              </div>
              <p className="text-[11px] text-muted">
                Email changes are not available from this profile page.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-(--status-info-border)/25 bg-(--status-info-bg) p-3.5 text-xs text-(--status-info-text)">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">
                  Only your full name can be edited here.
                </p>
                <p className="mt-0.5 opacity-90">
                  Use Settings for password and session controls.
                </p>
              </div>
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="rounded-xl border border-(--status-error-border)/30 bg-(--status-error-bg) px-3.5 py-2.5 text-xs font-medium text-(--status-error-text)"
              >
                {errorMessage}
              </p>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => {
                  setFullName(userName);
                  setSavedMessage(null);
                  setErrorMessage(null);
                }}
                className="rounded-xl border border-border-control bg-surface px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="rounded-xl bg-brand-primary px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-deep disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        </section>

        {/* Right: Account information */}
        <aside className="rounded-2xl border border-border-subtle bg-surface p-6">
          <div className="flex items-start gap-3 border-b border-border-subtle pb-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--status-info-bg) text-(--status-info)">
              <Info className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-primary">
                Account information
              </h2>
              <p className="text-xs text-secondary">
                These details are managed by your account.
              </p>
            </div>
          </div>

          <div className="mt-3 divide-y divide-border-subtle text-xs">
            <div className="flex items-start gap-3 py-3.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                  Email address
                </p>
                <p className="mt-0.5 font-semibold text-primary">{email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-3.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                  Account status
                </p>
                <p className="mt-0.5 font-semibold text-primary">Active</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-3.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                  Account created
                </p>
                <p className="mt-0.5 font-semibold text-primary">
                  {createdAtLabel}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-3.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                  Sign-in method
                </p>
                <p className="mt-0.5 font-semibold text-primary">
                  {providersLabel}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-3.5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">
                  Password &amp; sessions
                </p>
                <p className="mt-0.5 font-medium text-secondary">
                  Managed in Settings
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface-raised p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--status-info-bg) text-(--status-info)">
            <Info className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="text-xs">
            <p className="font-semibold text-primary">
              Need to update your password or sign out other devices?
            </p>
            <p className="text-secondary">
              Go to Settings → Security to manage password and session controls.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="rounded-xl border border-border-control bg-surface px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised"
        >
          Open Settings
        </button>
      </div>
    </div>
  );
}
