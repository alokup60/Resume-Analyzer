import { Settings } from "lucide-react";
import { WorkspaceSectionPlaceholder } from "../../components/layout/WorkspaceSectionPlaceholder.tsx";

export interface SettingsPageProps {
  onBackToDashboard: () => void;
}

/**
 * Nested workspace route (`/settings`) scaffold for workspace and notification preferences.
 */
export function SettingsPage({ onBackToDashboard }: SettingsPageProps) {
  return (
    <WorkspaceSectionPlaceholder
      headingId="settings-heading"
      badgeLabel="Preferences"
      badgeIcon={Settings}
      title="Settings"
      description="Configure workspace preferences, appearance, and account security."
      onBackToDashboard={onBackToDashboard}
    />
  );
}
