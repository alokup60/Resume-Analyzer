import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Info,
  Plus,
  ShieldCheck,
  Upload,
} from "lucide-react";

const PRESET_ROLES = [
  "Frontend Developer",
  "Full Stack Developer",
  "Backend Developer",
  "Data Analyst",
  "Product Manager",
];

const SAVED_RESUMES = [
  { id: "1", name: "Alex_Morgan_Resume.pdf", size: "1.8 MB", uploaded: "Uploaded 2 days ago" },
  { id: "2", name: "Alex_Morgan_Frontend_CV.pdf", size: "1.4 MB", uploaded: "Uploaded last week" },
];

interface NewAnalysisPageProps {
  onBackToDashboard?: () => void;
}

export function NewAnalysisPage(_props: NewAnalysisPageProps = {}) {
  void _props;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [resumeMode, setResumeMode] = useState<"upload" | "saved">("upload");
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    size: string;
    meta: string;
  } | null>({
    name: "Alex_Morgan_Resume.pdf",
    size: "1.8 MB",
    meta: "Uploaded just now",
  });
  const [targetRole, setTargetRole] = useState("Frontend Developer");
  const [customRole, setCustomRole] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const effectiveRole = customRole.trim() || targetRole;

  const handleFileSelect = (file: File | undefined) => {
    if (!file) return;
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    setSelectedFile({
      name: file.name,
      size: `${sizeMb} MB`,
      meta: "Uploaded just now",
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files?.[0]);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files?.[0]);
  };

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

        <span className="inline-flex items-center gap-1.5 rounded-full border border-(--status-success-border)/30 bg-(--status-success-bg) px-3 py-1 text-xs font-semibold tracking-wide text-(--status-success-text)">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          PRIVATE &amp; SECURE
        </span>
      </div>

      {/* 3-Step Progress Stepper */}
      <div className="rounded-2xl border border-border-subtle bg-surface px-6 py-4">
        <div className="flex items-center justify-between gap-3">
          {/* Step 1: Completed */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-(--status-success) text-white">
              <Check className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold text-(--status-success-text)">
              Resume
            </span>
          </div>

          <div className="h-0.5 flex-1 bg-(--status-success)" aria-hidden="true" />

          {/* Step 2: Active */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white">
              2
            </span>
            <span className="text-xs font-semibold text-primary">
              Target role
            </span>
          </div>

          <div className="h-0.5 flex-1 bg-border-subtle" aria-hidden="true" />

          {/* Step 3: Upcoming */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface-raised text-xs font-semibold text-muted">
              3
            </span>
            <span className="text-xs font-medium text-muted">
              Review &amp; start
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid */}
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
                onClick={() => setResumeMode("upload")}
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
                onClick={() => setResumeMode("saved")}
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
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="mt-4 space-y-2">
                {SAVED_RESUMES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setSelectedFile({
                        name: item.name,
                        size: item.size,
                        meta: item.uploaded,
                      })
                    }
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
                          {item.size} · {item.uploaded}
                        </p>
                      </div>
                    </div>
                    {selectedFile?.name === item.name && (
                      <CheckCircle2 className="h-4 w-4 text-(--status-success)" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Selected File Preview */}
            {selectedFile && (
              <div className="mt-4 flex items-center justify-between rounded-xl border border-border-subtle bg-canvas px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary/10 text-[10px] font-bold text-brand-primary">
                    PDF
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-primary">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-muted">
                      {selectedFile.size} · {selectedFile.meta}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--status-success-text)">
                  Verified
                  <CheckCircle2 className="h-4 w-4 text-(--status-success)" aria-hidden="true" />
                </span>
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
                    {PRESET_ROLES.map((role) => (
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
              <h2 className="font-display text-lg font-bold text-primary">
                Analysis summary
              </h2>
              <span className="rounded-full border border-border-subtle bg-surface-raised px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-secondary">
                DRAFT
              </span>
            </div>
            <p className="mt-0.5 text-xs text-secondary">
              Your selections so far
            </p>

            <div className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
              <div className="flex items-start gap-3 py-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-(--status-success-bg) text-(--status-success)">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted">Resume</p>
                  <p className="truncate text-sm font-semibold text-primary">
                    {selectedFile ? selectedFile.name : "Not selected"}
                  </p>
                  {selectedFile && (
                    <p className="text-xs text-(--status-success-text)">
                      Verified and ready
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-xs font-bold text-brand-primary">
                  2
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted">Target role</p>
                  <p className="truncate text-sm font-semibold text-primary">
                    {effectiveRole}
                  </p>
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
              disabled={!selectedFile}
              className="mt-5 flex w-full items-center justify-center rounded-xl bg-brand-primary px-4 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-deep disabled:opacity-50"
            >
              Continue to review
            </button>

            <p className="mt-2.5 text-center text-[11px] text-muted">
              You will confirm before analysis starts.
            </p>

            <div className="mt-4 border-t border-border-subtle pt-3 text-[11px] leading-relaxed text-muted">
              Your resume is private and securely processed. You can delete it
              from your account later.
            </div>
          </div>
        </aside>
      </div>

      {/* Footer Note */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4 text-xs text-muted">
        <span>Your resume is used only to generate this analysis.</span>
        <span>Secure analysis · v1.0</span>
      </div>
    </div>
  );
}
