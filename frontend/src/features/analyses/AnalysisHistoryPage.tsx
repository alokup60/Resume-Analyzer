import { Clock } from "lucide-react";
import { WorkspaceSectionPlaceholder } from "../../components/layout/WorkspaceSectionPlaceholder.tsx";

export interface AnalysisHistoryPageProps {
  onBackToDashboard: () => void;
  onNewAnalysis: () => void;
}

/**
 * Workspace route (`/analyses`) scaffold for browsing full past resume analyses.
 */
export function AnalysisHistoryPage({
  onBackToDashboard,
  onNewAnalysis,
}: AnalysisHistoryPageProps) {
  return (
    <WorkspaceSectionPlaceholder
      headingId="analysis-history-heading"
      badgeLabel="History"
      badgeIcon={Clock}
      title="Analysis History"
      description="Full assessment history, filters, and side-by-side snapshots will live here."
      onBackToDashboard={onBackToDashboard}
      extraActions={
        <button
          type="button"
          onClick={onNewAnalysis}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-95 dark:bg-brand-accent dark:text-ink"
        >
          <span>New analysis</span>
        </button>
      }
    />
  );
}
