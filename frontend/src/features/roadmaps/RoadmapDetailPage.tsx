import { Compass } from "lucide-react";
import { WorkspaceSectionPlaceholder } from "../../components/layout/WorkspaceSectionPlaceholder.tsx";

export interface RoadmapDetailPageProps {
  onBackToDashboard: () => void;
}

/**
 * Nested workspace route (`/roadmaps/react-developer`) scaffold for learning roadmap tracking.
 */
export function RoadmapDetailPage({ onBackToDashboard }: RoadmapDetailPageProps) {
  return (
    <WorkspaceSectionPlaceholder
      headingId="roadmap-detail-heading"
      badgeLabel="Learning Roadmap"
      badgeIcon={Compass}
      badgeTone="mint"
      title="React Developer Roadmap"
      description="Track topic completion, next milestones, and recommended practice resources."
      onBackToDashboard={onBackToDashboard}
    />
  );
}
