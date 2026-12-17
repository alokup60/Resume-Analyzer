export type AnalysisStatus = "Completed" | "Processing" | "Pending";

export interface SummaryMetric {
  id: "total" | "completed" | "in-progress";
  label: string;
  value: number;
  caption: string;
}

export interface RecentAnalysisItem {
  id: string;
  targetRole: string;
  subtitle: string;
  resumeFile: string;
  date: string;
  status: AnalysisStatus;
}

export interface RoadmapSummary {
  roleCode: string;
  roleTitle: string;
  subtitle: string;
  completedTopics: number;
  totalTopics: number;
  progressPercent: number;
  nextTopic: string;
}

export interface DashboardNotice {
  id: string;
  title: string;
  description: string;
  tone: "success" | "info" | "warning";
}

export const SUMMARY_METRICS: readonly SummaryMetric[] = [
  {
    id: "total",
    label: "Total analyses",
    value: 12,
    caption: "Across all roles",
  },
  {
    id: "completed",
    label: "Completed",
    value: 9,
    caption: "Ready to review",
  },
  {
    id: "in-progress",
    label: "In progress",
    value: 2,
    caption: "Pending or processing",
  },
];

export const RECENT_ANALYSES: readonly RecentAnalysisItem[] = [
  {
    id: "a-1",
    targetRole: "Frontend Developer",
    subtitle: "Resume assessment",
    resumeFile: "Alok_Resume_2026.pdf",
    date: "11 Dec 2026",
    status: "Completed",
  },
  {
    id: "a-2",
    targetRole: "React Developer",
    subtitle: "Resume assessment",
    resumeFile: "Frontend_Profile.pdf",
    date: "09 Dec 2026",
    status: "Completed",
  },
  {
    id: "a-3",
    targetRole: "UI Engineer",
    subtitle: "Resume assessment",
    resumeFile: "Resume_Final.pdf",
    date: "07 Dec 2026",
    status: "Processing",
  },
  {
    id: "a-4",
    targetRole: "Full Stack Developer",
    subtitle: "Resume assessment",
    resumeFile: "Alok_Resume_v4.pdf",
    date: "04 Dec 2026",
    status: "Completed",
  },
  {
    id: "a-5",
    targetRole: "Product Engineer",
    subtitle: "Resume assessment",
    resumeFile: "Resume_Product.pdf",
    date: "02 Dec 2026",
    status: "Pending",
  },
];

export const ROADMAP_SUMMARY: RoadmapSummary = {
  roleCode: "R",
  roleTitle: "React Developer",
  subtitle: "Learning roadmap",
  completedTopics: 4,
  totalTopics: 12,
  progressPercent: 33,
  nextTopic: "State management with Redux Toolkit",
};

export const DASHBOARD_NOTICES: readonly DashboardNotice[] = [
  {
    id: "n-1",
    title: "Analysis complete",
    description: "Your React Developer review is ready.",
    tone: "success",
  },
  {
    id: "n-2",
    title: "Roadmap updated",
    description: "Your learning plan has 12 topics.",
    tone: "info",
  },
  {
    id: "n-3",
    title: "Resume tip",
    description: "Add measurable impact to project bullets.",
    tone: "warning",
  },
];
