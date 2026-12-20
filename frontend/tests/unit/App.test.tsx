import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../../src/App.tsx";
import { authApi } from "../../src/features/auth/authApi.ts";
import { analysesApi } from "../../src/features/analyses/analysesApi.ts";
import { roadmapsApi } from "../../src/features/roadmaps/roadmapsApi.ts";

describe("App", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.resetModules();
    window.history.replaceState({}, "", "/");
  });

  it("renders navbar, landing hero CTA, and footer", () => {
    render(<App />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /evidence-backed resume analysis that lands you tech jobs/i,
      }),
    ).toBeInTheDocument();

    const primaryCta = screen.getByRole("link", { name: /analyze resume/i });
    expect(primaryCta).toHaveAttribute("href", "#get-started");
    expect(primaryCta).toHaveClass("bg-brand-primary", "text-white");

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("keeps '/' on the landing page even when auth bypass is active", async () => {
    vi.stubEnv("VITE_BYPASS_AUTH", "true");
    vi.resetModules();
    window.history.replaceState({}, "", "/");

    const { default: BypassApp } = await import("../../src/App.tsx");
    render(<BypassApp />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /evidence-backed resume analysis that lands you tech jobs/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute("href", "/dashboard");
  });

  it("displays the authenticated user's name and live workspace data on /dashboard", async () => {
    vi.spyOn(authApi, "me").mockResolvedValue({
      user: {
        id: "u-1",
        name: "Rishabh Singh",
        email: "rishabh@example.com",
        providers: ["email"],
      },
    });
    vi.spyOn(analysesApi, "listAnalyses").mockResolvedValue({
      analyses: [
        {
          id: "anl-1",
          resumeId: "res-1",
          fileName: "Rishabh_Live_Resume.pdf",
          fileType: "PDF",
          targetRole: "Staff Frontend Engineer",
          jobDescription: "",
          status: "Completed",
          score: 88,
          summary: "Strong React and TypeScript match.",
          strengths: ["React"],
          improvements: [],
          skills: [],
          created: "20 Dec 2026",
          createdAt: "2026-12-20T10:00:00Z",
        },
      ],
      summary: { totalAnalyses: 1, completedCount: 1, inProgressCount: 0, failedCount: 0 },
    });
    vi.spyOn(roadmapsApi, "getActiveRoadmap").mockResolvedValue({
      roadmap: {
        id: "rm-1",
        analysisId: null,
        targetRole: "React Developer",
        duration: "8 weeks",
        weeklyPace: "5 hours / week",
        completedCount: 3,
        totalCount: 6,
        progressPercent: 50,
        nextTopicTitle: "Testing with Playwright",
        topics: [],
      },
    });
    window.history.replaceState({}, "", "/dashboard");

    render(<App />);

    expect(await screen.findByText("Rishabh Singh")).toBeInTheDocument();
    expect(await screen.findByText("Staff Frontend Engineer")).toBeInTheDocument();
    expect(screen.getByText("Rishabh_Live_Resume.pdf")).toBeInTheDocument();
    expect(
      screen.getByRole("progressbar", { name: /react developer roadmap progress/i }),
    ).toHaveAttribute("aria-valuenow", "50");
  });

  it("redirects unauthenticated /dashboard visits to Sign In when bypass is disabled", async () => {
    vi.spyOn(authApi, "me").mockRejectedValue(new Error("Not authenticated."));
    window.history.replaceState({}, "", "/dashboard");

    render(<App />);

    expect(
      await screen.findByRole("heading", { level: 1, name: /log in|welcome back/i }),
    ).toBeInTheDocument();
  });
});
