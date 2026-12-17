import { Upload } from "lucide-react";
import { WorkspaceSectionPlaceholder } from "../../components/layout/WorkspaceSectionPlaceholder.tsx";

export interface NewAnalysisPageProps {
  onBackToDashboard: () => void;
}

/**
 * Nested workspace route (`/analyses/new`) scaffold for starting a resume analysis.
 */
export function NewAnalysisPage({ onBackToDashboard }: NewAnalysisPageProps) {
  return (
    <WorkspaceSectionPlaceholder
      headingId="new-analysis-heading"
      badgeLabel="New Analysis"
      badgeIcon={Upload}
      title="Start a Resume Analysis"
      description="Upload a resume and select your target role to compare skills and evidence."
      onBackToDashboard={onBackToDashboard}
    />
  );
}
