import { useMemo, useState } from "react";
import {
  AlertCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import { AnalysisOverviewPage, type AnalysisOverviewRecord } from "./AnalysisOverviewPage.tsx";

type AnalysisStatus = "Completed" | "Processing" | "Failed";
type FilterTab = "All" | AnalysisStatus;
type SortOption = "newest" | "oldest" | "score";

export interface AnalysisHistoryRecord extends AnalysisOverviewRecord {
  timestamp: number;
}

const INITIAL_RECORDS: AnalysisHistoryRecord[] = [
  {
    id: "1",
    fileName: "Frontend_Resume.pdf",
    fileType: "PDF",
    targetRole: "React Developer",
    created: "08 Dec 2026",
    timestamp: 1796688000000,
    status: "Completed",
    score: 78,
  },
  {
    id: "2",
    fileName: "Software_Engineer.pdf",
    fileType: "PDF",
    targetRole: "Frontend Developer",
    created: "06 Dec 2026",
    timestamp: 1796515200000,
    status: "Completed",
    score: 72,
  },
  {
    id: "3",
    fileName: "Product_Resume.docx",
    fileType: "DOC",
    targetRole: "Product Engineer",
    created: "05 Dec 2026",
    timestamp: 1796428800000,
    status: "Processing",
    score: null,
  },
  {
    id: "4",
    fileName: "Frontend_Profile.pdf",
    fileType: "PDF",
    targetRole: "Senior React Developer",
    created: "03 Dec 2026",
    timestamp: 1796256000000,
    status: "Completed",
    score: 81,
  },
  {
    id: "5",
    fileName: "Resume_2026.pdf",
    fileType: "PDF",
    targetRole: "Full Stack Developer",
    created: "01 Dec 2026",
    timestamp: 1796083200000,
    status: "Failed",
    score: null,
  },
  {
    id: "6",
    fileName: "React_Developer.pdf",
    fileType: "PDF",
    targetRole: "React Developer",
    created: "28 Nov 2026",
    timestamp: 1795824000000,
    status: "Completed",
    score: 75,
  },
  {
    id: "7",
    fileName: "UI_Developer.docx",
    fileType: "DOC",
    targetRole: "UI Developer",
    created: "25 Nov 2026",
    timestamp: 1795564800000,
    status: "Completed",
    score: 69,
  },
  {
    id: "8",
    fileName: "Career_Profile.pdf",
    fileType: "PDF",
    targetRole: "Frontend Developer",
    created: "22 Nov 2026",
    timestamp: 1795305600000,
    status: "Completed",
    score: 74,
  },
  {
    id: "9",
    fileName: "Web_Developer.pdf",
    fileType: "PDF",
    targetRole: "Web Developer",
    created: "19 Nov 2026",
    timestamp: 1795046400000,
    status: "Processing",
    score: null,
  },
  {
    id: "10",
    fileName: "Portfolio_Resume.pdf",
    fileType: "PDF",
    targetRole: "Frontend Developer",
    created: "16 Nov 2026",
    timestamp: 1794787200000,
    status: "Completed",
    score: 71,
  },
  {
    id: "11",
    fileName: "Backend_CV.pdf",
    fileType: "PDF",
    targetRole: "Node.js Developer",
    created: "12 Nov 2026",
    timestamp: 1794441600000,
    status: "Completed",
    score: 76,
  },
  {
    id: "12",
    fileName: "FullStack_2026.pdf",
    fileType: "PDF",
    targetRole: "Full Stack Developer",
    created: "09 Nov 2026",
    timestamp: 1794182400000,
    status: "Completed",
    score: 80,
  },
];

const PAGE_SIZE = 10;

const STATUS_BADGE: Record<AnalysisStatus, string> = {
  Completed:
    "border-(--status-success-border)/30 bg-(--status-success-bg) text-(--status-success-text)",
  Processing: "border-(--status-info-border)/30 bg-(--status-info-bg) text-(--status-info-text)",
  Failed: "border-(--status-error-border)/30 bg-(--status-error-bg) text-(--status-error-text)",
};

interface AnalysisHistoryPageProps {
  records?: readonly AnalysisHistoryRecord[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onDeleteRecord?: (id: string) => Promise<void> | void;
  onBackToDashboard?: () => void;
  onNewAnalysis?: () => void;
}

export function AnalysisHistoryPage({
  records: externalRecords,
  isLoading = false,
  error = null,
  onRetry,
  onDeleteRecord,
  onNewAnalysis,
}: AnalysisHistoryPageProps) {
  const [localRecords, setLocalRecords] = useState<AnalysisHistoryRecord[]>(INITIAL_RECORDS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [page, setPage] = useState(1);
  const [viewingRecord, setViewingRecord] = useState<AnalysisHistoryRecord | null>(null);
  const [pendingDelete, setPendingDelete] = useState<AnalysisHistoryRecord | null>(null);

  const records = externalRecords ?? localRecords;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = records.filter((r) => {
      const matchesTab = activeTab === "All" || r.status === activeTab;
      const matchesQuery =
        !q || r.fileName.toLowerCase().includes(q) || r.targetRole.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "oldest") return a.timestamp - b.timestamp;
      if (sortBy === "score") return (b.score ?? -1) - (a.score ?? -1);
      return b.timestamp - a.timestamp;
    });
  }, [records, searchQuery, activeTab, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleDelete = (id: string) => {
    if (onDeleteRecord) {
      void onDeleteRecord(id);
      return;
    }
    setLocalRecords((prev) => prev.filter((r) => r.id !== id));
  };

  if (viewingRecord) {
    return <AnalysisOverviewPage record={viewingRecord} onBack={() => setViewingRecord(null)} />;
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Analysis history
          </h1>
          <p className="mt-1 text-sm text-secondary">
            Review and revisit your previous resume analyses.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-border-subtle bg-surface-raised px-3 py-1 text-xs font-semibold tracking-wide text-secondary">
            {filtered.length} ANALYSES
          </span>
          {onNewAnalysis && (
            <button
              type="button"
              onClick={onNewAnalysis}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New analysis</span>
            </button>
          )}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-(--status-error-border)/30 bg-(--status-error-bg) px-4 py-3 text-sm text-(--status-error-text)"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-lg border border-(--status-error-border)/40 bg-surface px-3 py-1 text-xs font-semibold text-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
        </div>
      )}

      {isLoading && (
        <div
          role="status"
          className="rounded-2xl border border-border-subtle bg-surface p-6 text-sm text-secondary"
        >
          Loading analysis history...
        </div>
      )}

      {/* Sticky Search, Sort & Filter Controls */}
      <div className="sticky top-0 z-20 -mx-1 space-y-3 bg-canvas/95 px-1 py-2 backdrop-blur-sm">
        {/* Search & Sort */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search by filename or target role"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-border-subtle bg-surface py-2.5 pr-4 pl-10 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>

          <div className="relative">
            <select
              aria-label="Sort analyses"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="appearance-none rounded-xl border border-border-subtle bg-surface py-2.5 pr-9 pl-3.5 text-sm font-medium text-primary focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="score">Highest score</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>

          <span className="text-xs text-muted">Search &amp; filters apply before pagination.</span>
        </div>

        {/* Filter Tabs (desktop) & Select (mobile) */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-surface px-3 py-2">
          {/* Mobile Select */}
          <div className="relative w-full sm:hidden">
            <select
              aria-label="Filter analyses by status"
              value={activeTab}
              onChange={(e) => {
                setActiveTab(e.target.value as FilterTab);
                setPage(1);
              }}
              className="w-full appearance-none rounded-xl border border-border-subtle bg-canvas py-2 pr-9 pl-3 text-xs font-semibold text-primary focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            >
              {(["All", "Completed", "Processing", "Failed"] as FilterTab[]).map((tab) => (
                <option key={tab} value={tab}>
                  Status: {tab}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>

          {/* Desktop Tabs */}
          <div className="hidden flex-wrap items-center gap-1 sm:flex">
            {(["All", "Completed", "Processing", "Failed"] as FilterTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setPage(1);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === tab
                    ? "bg-brand-primary/10 text-brand-primary"
                    : "text-secondary hover:bg-surface-raised hover:text-primary"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-muted">
            <span className="hidden sm:inline">
              Processing includes pending and processing analyses.
            </span>
            <span className="font-semibold text-secondary">{PAGE_SIZE} per page</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-surface">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border-subtle bg-canvas/60 text-[11px] font-semibold tracking-wide text-muted uppercase">
              <th className="px-4 py-3">Resume</th>
              <th className="px-4 py-3">Target role</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Est. score</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle text-sm">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-secondary">
                  No analyses match your current search or filter.
                </td>
              </tr>
            ) : (
              paginated.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-surface-raised/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-7 w-8 shrink-0 items-center justify-center rounded-md bg-brand-primary/10 text-[10px] font-bold text-brand-primary">
                        {row.fileType}
                      </span>
                      <span className="font-semibold text-primary">{row.fileName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-secondary">{row.targetRole}</td>
                  <td className="px-4 py-3 text-secondary">{row.created}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE[row.status]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-primary">
                    {row.score !== null ? `${row.score} / 100` : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setViewingRecord(row)}
                        aria-label={`View ${row.fileName}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-secondary transition-colors hover:bg-surface-raised hover:text-primary"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(row)}
                        aria-label={`Delete ${row.fileName}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-(--status-error) transition-colors hover:bg-(--status-error-bg)"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">
          Showing {filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–
          {Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length} analyses
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-secondary transition-colors hover:bg-surface-raised disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold transition-colors ${
                num === currentPage
                  ? "border-brand-primary bg-brand-primary text-white"
                  : "border-border-subtle bg-surface text-secondary hover:bg-surface-raised"
              }`}
            >
              {num}
            </button>
          ))}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-secondary transition-colors hover:bg-surface-raised disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Footer Note */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4 text-xs text-muted">
        <span>
          Select a row to open its analysis. Delete is a separate action and requires confirmation.
        </span>
        <span>Illustrative records and scores</span>
      </div>

      {/* Delete Confirmation Modal */}
      {pendingDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-analysis-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-sm rounded-2xl border border-border-subtle bg-surface p-6 shadow-xl">
            <h2 id="delete-analysis-title" className="font-display text-lg font-bold text-primary">
              Do you want to delete?
            </h2>
            <p className="mt-1.5 text-sm text-secondary">
              This will remove{" "}
              <span className="font-semibold text-primary">{pendingDelete.fileName}</span> from your
              analysis history.
            </p>

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="rounded-xl border border-border-control bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-surface-raised"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  handleDelete(pendingDelete.id);
                  setPendingDelete(null);
                }}
                className="rounded-xl bg-(--status-error) px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
