import { User } from "lucide-react";
import { WorkspaceSectionPlaceholder } from "../../components/layout/WorkspaceSectionPlaceholder.tsx";

export interface ProfilePageProps {
  onBackToDashboard: () => void;
}

/**
 * Nested workspace route (`/profile`) scaffold for user profile details.
 */
export function ProfilePage({ onBackToDashboard }: ProfilePageProps) {
  return (
    <WorkspaceSectionPlaceholder
      headingId="profile-heading"
      badgeLabel="Account"
      badgeIcon={User}
      title="Profile"
      description="Manage your personal profile, career goals, and connected sign-in methods."
      onBackToDashboard={onBackToDashboard}
    />
  );
}
