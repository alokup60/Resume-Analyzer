import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RoadmapDetailPage } from "../../src/features/roadmaps/RoadmapDetailPage.tsx";
import type { RoadmapDTO } from "../../src/features/roadmaps/roadmapsApi.ts";

describe("RoadmapDetailPage", () => {
  it("renders persisted roadmap metrics, updates topic status, and supports baseline reset", async () => {
    const user = userEvent.setup();
    const onUpdateTopicStatus = vi.fn().mockResolvedValue(undefined);
    const onUpdateSettings = vi.fn().mockResolvedValue(undefined);

    const sampleRoadmap: RoadmapDTO = {
      id: "rm-1",
      analysisId: null,
      targetRole: "React Developer",
      duration: "8 weeks",
      weeklyPace: "5 hours / week",
      completedCount: 1,
      totalCount: 2,
      progressPercent: 50,
      nextTopicTitle: "State management with Redux Toolkit",
      topics: [
        {
          id: 1,
          title: "React fundamentals",
          stage: "Stage 1",
          description: "Core component patterns",
          status: "COMPLETED",
          outcomes: [],
          resources: [{ type: "FREE", label: "React Docs" }],
        },
        {
          id: 2,
          title: "State management with Redux Toolkit",
          stage: "Stage 2",
          description: "App state patterns",
          status: "NOT STARTED",
          outcomes: [],
          resources: [],
        },
      ],
    };

    render(
      <RoadmapDetailPage
        roadmap={sampleRoadmap}
        onUpdateTopicStatus={onUpdateTopicStatus}
        onUpdateSettings={onUpdateSettings}
        onBackToDashboard={vi.fn()}
      />,
    );

    expect(screen.getByText(/1 \/ 2 topics \(50%\)/i)).toBeInTheDocument();
    const select = screen.getByLabelText("Status for State management with Redux Toolkit");
    await user.selectOptions(select, "COMPLETED");

    expect(onUpdateTopicStatus).toHaveBeenCalledWith("rm-1", 2, "COMPLETED");

    await user.click(screen.getByRole("button", { name: "Reset baseline" }));
    expect(onUpdateSettings).toHaveBeenCalledWith("rm-1", { resetToBaseline: true });
  });
});
