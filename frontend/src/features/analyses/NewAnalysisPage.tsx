import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Info,
  Loader2,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  PRESET_TARGET_ROLES,
  SAVED_RESUME_OPTIONS,
  submitAnalysisDraft,
  type AnalysisDraftInput,
  type AnalysisWorkflowPhase,
  type SavedResumeOption,
} from "./analysisWorkflow.ts";
import { AnalysisOverviewPage, type AnalysisOverviewRecord } from "./AnalysisOverviewPage.tsx";
import { resumesApi } from "../resumes/resumesApi.ts";
import { validateResumeFile, type SelectedResumeFile } from "../resumes/resumeValidation.ts";
import { targetRolesApi } from "../targetRoles/targetRolesApi.ts";

interface NewAnalysisPageProps {
  onBackToDashboard?: () => void;
  onViewHistory?: () => void;
  onAnalysisCreated?: (record: AnalysisOverviewRecord) => void;
  onSubmitAnalysis?: (draft: AnalysisDraftInput) => Promise<AnalysisOverviewRecord>;
}

/**
 * Guided three-step new resume analysis workflow:
 * 1) Resume upload/selection + client validation,
 * 2) Target role & optional job description,
 * 3) Explicit Review & Confirm before processing -> recoverable retry or AnalysisOverviewPage results.
 */
export function NewAnalysisPage({
  onBackToDashboard,
  onViewHistory,
  onAnalysisCreated,
  onSubmitAnalysis = submitAnalysisDraft,
}: NewAnalysisPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<AnalysisWorkflowPhase>("setup");
  const [resumeMode, setResumeMode] = useState<"upload" | "saved">("upload");
  const [savedResumes, setSavedResumes] =
    useState<readonly SavedResumeOption[]>(SAVED_RESUME_OPTIONS);
  const [roleOptions, setRoleOptions] = useState<readonly string[]>(PRESET_TARGET_ROLES);
  const [selectedFile, setSelectedFile] = useState<SelectedResumeFile | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [targetRole, setTargetRole] = useState(PRESET_TARGET_ROLES[0] ?? "Frontend Developer");
  const [customRole, setCustomRole] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [resultRecord, setResultRecord] = useState<AnalysisOverviewRecord | null>(null);

  useEffect(() => {
    let cancelled = false;
    void targetRolesApi
      .listRoles()
      .then(({ roles }) => {
        if (!cancelled && roles.length > 0) {
          setRoleOptions(roles.map((r) => r.title));
        }
      })
      .catch(() => {
        // Keep built-in fallback roles when offline or during isolated unit tests.
      });

    void resumesApi
      .listResumes()
      .then(({ resumes }) => {
        if (!cancelled && resumes.length > 0) {
          setSavedResumes(
            resumes.map((item) => ({
              id: item.id,
              name: item.fileName,
              sizeLabel: item.sizeLabel,
              meta: `Uploaded ${new Date(item.createdAt).toLocaleDateString()}`,
              extensionLabel: item.extensionLabel,
              fileType: item.fileType,
            })),
          );
        }
      })
      .catch(() => {
        // Keep fallback options when unauthenticated/offline.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const effectiveRole = customRole.trim() || targetRole;
  const hasResume = selectedFile !== null;
  const hasRole = effectiveRole.length > 0;
  const isReviewOrLater = phase !== "setup";

  const handleFileSelect = (file: File | undefined) => {
    if (!file) return;
    const validation = validateResumeFile(file);
    if (!validation.valid) {
      setFileError(validation.error);
      return;
    }
    setFileError(null);
    setSelectedFile(validation.resume);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files?.[0]);
    e.target.value = "";
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files?.[0]);
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleStartAnalysis = async () => {
    if (!selectedFile || !hasRole) return;
    setSubmissionError(null);
    setPhase("processing");
    try {
      const record = await onSubmitAnalysis({
        resume: selectedFile,
        targetRole: effectiveRole,
        jobDescription: jobDescription.trim(),
      });
      setResultRecord(record);
      onAnalysisCreated?.(record);
      setPhase("result");
    } catch (err) {
      setSubmissionError(
        err instanceof Error ? err.message : "Analysis could not be completed. Please try again.",
      );
      setPhase("error");
    }
  };

  if (phase === "result" && resultRecord) {
    return (
      <AnalysisOverviewPage
        record={resultRecord}
        onBack={() => {
          if (onViewHistory) {
            onViewHistory();
            return;
          }
          setPhase("setup");
          setResultRecord(null);
        }}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            New resume analysis
          </h1>
          <p className="mt-1 text-sm text-secondary">
            Add your resume and target role to get a personalized career assessment.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {onBackToDashboard && (
            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-secondary transition-colors hover:bg-surface-raised hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dashboard</span>
            </button>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-(--status-success-border)/30 bg-(--status-success-bg) px-3 py-1 text-xs font-semibold tracking-wide text-(--status-success-text)">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            PRIVATE &amp; SECURE
          </span>
        </div>
      </div>

      {/* Dynamic 3-Step Progress Stepper */}
      <nav
        aria-label="Analysis steps"
        className="rounded-2xl border border-border-subtle bg-surface px-6 py-4"
      >
        <ol className="flex items-center justify-between gap-3">
          {/* Step 1: Resume */}
          <li className="flex flex-col items-center gap-1.5">
            {hasResume ? (
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-(--status-success) text-white">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
            ) : (
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white">
                1
              </span>
            )}
            <span
              className={`text-xs font-semibold ${
                hasResume ? "text-(--status-success-text)" : "text-primary"
              }`}
            >
              Resume
            </span>
          </li>

          <li
            className={`h-0.5 flex-1 ${hasResume ? "bg-(--status-success)" : "bg-border-subtle"}`}
            aria-hidden="true"
          />

          {/* Step 2: Target role */}
          <li className="flex flex-col items-center gap-1.5">
            {isReviewOrLater && hasRole ? (
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-(--status-success) text-white">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
            ) : (
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                  hasResume
                    ? "bg-brand-primary text-white"
                    : "border border-border-subtle bg-surface-raised text-muted"
                }`}
              >
                2
              </span>
            )}
            <span
              className={`text-xs ${
                isReviewOrLater && hasRole
                  ? "font-semibold text-(--status-success-text)"
                  : hasResume
                    ? "font-semibold text-primary"
                    : "font-medium text-muted"
              }`}
            >
              Target role
            </span>
          </li>

          <li
            className={`h-0.5 flex-1 ${isReviewOrLater ? "bg-(--status-success)" : "bg-border-subtle"}`}
            aria-hidden="true"
          />

          {/* Step 3: Review & start */}
          <li className="flex flex-col items-center gap-1.5">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                isReviewOrLater
                  ? "bg-brand-primary text-white"
                  : "border border-border-subtle bg-surface-raised text-muted"
              }`}
            >
              3
            </span>
            <span
              className={`text-xs ${
                isReviewOrLater ? "font-semibold text-primary" : "font-medium text-muted"
              }`}
            >
              Review &amp; start
            </span>
          </li>
        </ol>
      </nav>

      {/* Step 3: Review & Confirm, Processing, or Recoverable Error */}
      {phase === "review" && selectedFile && (
        <section
          aria-labelledby="review-heading"
          className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-5">
            <div>
              <span className="rounded-full border border-(--status-info-border)/30 bg-(--status-info-bg) px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-(--status-info-text) uppercase">
                Step 3 · Explicit confirmation
              </span>
              <h2 id="review-heading" className="mt-2 font-display text-xl font-bold text-primary">
                Review your analysis settings
              </h2>
              <p className="mt-1 text-sm text-secondary">
                Confirm your resume and target role below before analysis begins.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPhase("setup")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit inputs</span>
            </button>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border-subtle bg-canvas p-4">
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                Selected resume
              </dt>
              <dd className="mt-1.5 flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-[10px] font-bold text-brand-primary">
                  {selectedFile.extensionLabel}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-primary">{selectedFile.name}</p>
                  <p className="text-xs text-muted">
                    {selectedFile.sizeLabel} · {selectedFile.meta}
                  </p>
                </div>
              </dd>
            </div>

            <div className="rounded-xl border border-border-subtle bg-canvas p-4">
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                Target role
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-primary">{effectiveRole}</dd>
              <p className="mt-0.5 text-xs text-secondary">
                {customRole.trim() ? "Custom role title" : "Preset role benchmark"}
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-canvas p-4 sm:col-span-2">
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                Job description
              </dt>
              <dd className="mt-1.5 text-sm text-secondary">
                {jobDescription.trim()
                  ? jobDescription.trim()
                  : "None provided — analysis will compare against general role expectations."}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-(--status-warning-border)/30 bg-(--status-warning-bg) p-3.5 text-xs text-(--status-warning-text)">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              Generated match scores are estimates for career planning only and are not an official
              ATS ranking.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setPhase("setup")}
              className="rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-raised"
            >
              Back to edit
            </button>
            <button
              type="button"
              onClick={() => {
                void handleStartAnalysis();
              }}
              className="rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-deep"
            >
              Start analysis
            </button>
          </div>
        </section>
      )}

      {phase === "processing" && selectedFile && (
        <section
          role="status"
          aria-live="polite"
          className="flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-surface px-6 py-16 text-center"
        >
          <Loader2 className="h-10 w-10 animate-spin text-brand-primary" aria-hidden="true" />
          <h2 className="mt-4 font-display text-xl font-bold text-primary">
            Analyzing your resume...
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-secondary">
            Comparing <span className="font-semibold text-primary">{selectedFile.name}</span>{" "}
            against <span className="font-semibold text-primary">{effectiveRole}</span>{" "}
            expectations.
          </p>
        </section>
      )}

      {phase === "error" && (
        <section
          role="alert"
          className="rounded-2xl border border-(--status-error-border)/40 bg-surface p-6 text-center sm:p-10"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-(--status-error-bg) text-(--status-error)">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-primary">
            Analysis could not finish
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-secondary">
            {submissionError ??
              "Something interrupted the assessment. Your selections are preserved."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPhase("review")}
              className="rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-raised"
            >
              Back to review
            </button>
            <button
              type="button"
              onClick={() => {
                void handleStartAnalysis();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Retry analysis</span>
            </button>
          </div>
        </section>
      )}

      {/* Main 2-Column Setup Grid */}
      {phase === "setup" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Card 1: Choose a resume */}
            <section className="rounded-2xl border border-border-subtle bg-surface p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-primary">
                    1. Choose a resume
                  </h2>
                  <p className="mt-0.5 text-xs text-secondary">
                    Select a new file or reuse a resume you have already uploaded.
                  </p>
                </div>
                <span className="rounded-full border border-border-subtle bg-surface-raised px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-secondary">
                  REQUIRED
                </span>
              </div>

              {/* Segmented Toggle */}
              <div className="mt-4 inline-flex rounded-xl border border-border-subtle bg-canvas p-1">
                <button
                  type="button"
                  onClick={() => {
                    setResumeMode("upload");
                    setFileError(null);
                  }}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    resumeMode === "upload"
                      ? "bg-surface text-primary shadow-xs"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  Upload new
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setResumeMode("saved");
                    setFileError(null);
                  }}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    resumeMode === "saved"
                      ? "bg-surface text-primary shadow-xs"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  Use saved resume
                </button>
              </div>

              {resumeMode === "upload" ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`mt-4 flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-7 text-center transition-colors ${
                    isDragging
                      ? "border-brand-primary bg-brand-primary/5"
                      : "border-border-control bg-canvas/60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                      <Upload className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-primary">
                        Drop your resume here, or{" "}
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="text-(--text-link) underline-offset-2 hover:underline"
                        >
                          browse files
                        </button>
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        PDF, DOC or DOCX · One resume per analysis · Max 10 MB
                      </p>
                    </div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    aria-label="Upload resume file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="mt-4 space-y-2">
                  {savedResumes.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setFileError(null);
                        setSelectedFile({
                          id: item.id,
                          name: item.name,
                          sizeLabel: item.sizeLabel,
                          meta: item.meta,
                          extensionLabel: item.extensionLabel,
                          fileType: item.fileType,
                          source: "saved",
                        });
                      }}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                        selectedFile?.name === item.name
                          ? "border-brand-primary bg-brand-primary/5"
                          : "border-border-subtle bg-canvas hover:bg-surface-raised"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold text-primary">{item.name}</p>
                          <p className="text-xs text-muted">
                            {item.sizeLabel} · {item.meta}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!item.id.startsWith("saved-") && (
                          <button
                            type="button"
                            aria-label={`Preview or download ${item.name}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              void resumesApi
                                .getDownloadUrl(item.id)
                                .then(({ url }) => {
                                  window.open(url, "_blank", "noopener,noreferrer");
                                })
                                .catch((err: unknown) => {
                                  setFileError(
                                    err instanceof Error
                                      ? err.message
                                      : "Could not open resume download link.",
                                  );
                                });
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-surface-raised"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Preview</span>
                          </button>
                        )}
                        {!item.id.startsWith("saved-") && (
                          <button
                            type="button"
                            aria-label={`Delete ${item.name}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              void resumesApi
                                .deleteResume(item.id)
                                .then(() => {
                                  setSavedResumes((prev) =>
                                    prev.filter((r) => r.id !== item.id),
                                  );
                                  if (selectedFile?.id === item.id) {
                                    setSelectedFile(null);
                                  }
                                })
                                .catch((err: unknown) => {
                                  setFileError(
                                    err instanceof Error
                                      ? err.message
                                      : "Could not delete resume.",
                                  );
                                });
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-(--status-error-border)/40 bg-(--status-error-bg) px-2.5 py-1 text-xs font-semibold text-(--status-error-text) transition-opacity hover:opacity-90"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        )}
                        {selectedFile?.name === item.name && (
                          <CheckCircle2
                            className="h-4 w-4 text-(--status-success)"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {fileError && (
                <div
                  role="alert"
                  className="mt-3 flex items-center gap-2 rounded-xl border border-(--status-error-border)/30 bg-(--status-error-bg) px-3.5 py-2.5 text-xs font-medium text-(--status-error-text)"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{fileError}</span>
                </div>
              )}

              {/* Selected File Preview */}
              {selectedFile && (
                <div className="mt-4 flex items-center justify-between rounded-xl border border-border-subtle bg-canvas px-4 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-[10px] font-bold text-brand-primary">
                      {selectedFile.extensionLabel}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-primary">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-muted">
                        {selectedFile.sizeLabel} · {selectedFile.meta}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--status-success-text)">
                      Verified
                      <CheckCircle2
                        className="h-4 w-4 text-(--status-success)"
                        aria-hidden="true"
                      />
                    </span>
                    <button
                      type="button"
                      onClick={handleClearFile}
                      aria-label={`Remove ${selectedFile.name}`}
                      className="rounded-lg p-1 text-muted transition-colors hover:bg-surface-raised hover:text-primary"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Card 2: Choose your target role */}
            <section className="rounded-2xl border border-border-subtle bg-surface p-6">
              <div>
                <h2 className="font-display text-lg font-bold text-primary">
                  2. Choose your target role
                </h2>
                <p className="mt-0.5 text-xs text-secondary">
                  Choose a role to compare against the skills in your resume.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="target-role-select"
                    className="block text-[11px] font-semibold tracking-wide text-secondary uppercase"
                  >
                    Target role
                  </label>
                  <div className="relative">
                    <select
                      id="target-role-select"
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-border-subtle bg-surface py-2.5 pr-9 pl-3.5 text-sm font-medium text-primary focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                    >
                      {roleOptions.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="custom-role-input"
                    className="block text-[11px] font-semibold tracking-wide text-secondary uppercase"
                  >
                    Or add a custom role
                  </label>
                  <input
                    id="custom-role-input"
                    type="text"
                    placeholder="Enter a custom job title"
                    value={customRole}
                    onChange={(e) => setCustomRole(e.target.value)}
                    className="w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>
              </div>

              <div className="mt-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="job-description"
                    className="block text-[11px] font-semibold tracking-wide text-secondary uppercase"
                  >
                    Job description
                  </label>
                  <span className="text-[11px] font-medium text-muted">OPTIONAL</span>
                </div>
                <textarea
                  id="job-description"
                  rows={4}
                  placeholder="Paste the job description to get a more relevant skill comparison..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-(--focus-indicator) focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>
            </section>
          </div>

          {/* Right Column: Analysis Summary */}
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-primary">Analysis summary</h2>
                <span className="rounded-full border border-border-subtle bg-surface-raised px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-secondary">
                  DRAFT
                </span>
              </div>
              <p className="mt-0.5 text-xs text-secondary">Your selections so far</p>

              <div className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
                <div className="flex items-start gap-3 py-3.5">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      selectedFile
                        ? "bg-(--status-success-bg) text-(--status-success)"
                        : "bg-surface-raised text-muted"
                    }`}
                  >
                    {selectedFile ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : "1"}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted">Resume</p>
                    <p className="truncate text-sm font-semibold text-primary">
                      {selectedFile ? selectedFile.name : "Not selected"}
                    </p>
                    {selectedFile && (
                      <p className="text-xs text-(--status-success-text)">Verified and ready</p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3 py-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-xs font-bold text-brand-primary">
                    2
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted">Target role</p>
                    <p className="truncate text-sm font-semibold text-primary">{effectiveRole}</p>
                    <p className="text-xs text-secondary">Selected role</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 py-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-raised text-muted">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted">Job description</p>
                    <p className="text-sm font-medium text-secondary">
                      {jobDescription.trim() ? "Added" : "Not added"}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[11px] font-semibold tracking-wide text-muted uppercase">
                Before you continue
              </p>
              <div className="mt-2 flex items-start gap-2.5 rounded-xl border border-(--status-info-border)/25 bg-(--status-info-bg) p-3 text-xs text-(--status-info-text)">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Your analysis will not start yet.</p>
                  <p className="mt-0.5 opacity-90">
                    You can review all details and confirm before processing begins.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={!selectedFile || !hasRole}
                onClick={() => setPhase("review")}
                className="mt-5 flex w-full items-center justify-center rounded-xl bg-brand-primary px-4 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue to review
              </button>

              <p className="mt-2.5 text-center text-[11px] text-muted">
                You will confirm before analysis starts.
              </p>

              <div className="mt-4 border-t border-border-subtle pt-3 text-[11px] leading-relaxed text-muted">
                Your resume is private and securely processed. You can delete it from your account
                later.
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Footer Note */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4 text-xs text-muted">
        <span>Your resume is used only to generate this analysis.</span>
        <span>Secure analysis · v1.0</span>
      </div>
    </div>
  );
}
