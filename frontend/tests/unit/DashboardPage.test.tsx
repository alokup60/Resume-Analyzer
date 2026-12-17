import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DashboardPage } from "../../src/features/dashboard/DashboardPage.tsx";

describe("DashboardPage", () => {
  it("renders summary metrics, five recent analyses, roadmap progress, and updates", () => {
    render(<DashboardPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Dashboard" })).toBeInTheDocument();
    expect(screen.getByText("Total analyses")).toBeInTheDocument();
    expect(screen.getByText("Ready to review")).toBeInTheDocument();
    expect(screen.getAllByText("Completed").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("In progress")).toBeInTheDocument();

    expect(screen.getByText("Frontend Developer")).toBeInTheDocument();
    expect(screen.getByText("Showing 5 of 12 analyses")).toBeInTheDocument();

    expect(
      screen.getByRole("progressbar", { name: /react developer roadmap progress/i }),
    ).toHaveAttribute("aria-valuenow", "33");

    expect(screen.getByText("Analysis complete")).toBeInTheDocument();
    expect(screen.getByText("Roadmap updated")).toBeInTheDocument();
    expect(screen.getByText("Resume tip")).toBeInTheDocument();
  });

  it("filters recent analyses via search query and invokes action callbacks", async () => {
    const user = userEvent.setup();
    const onNewAnalysis = vi.fn();
    const onViewHistory = vi.fn();
    const onContinueRoadmap = vi.fn();

    const { rerender } = render(
      <DashboardPage
        searchQuery="UI Engineer"
        onNewAnalysis={onNewAnalysis}
        onViewHistory={onViewHistory}
        onContinueRoadmap={onContinueRoadmap}
      />,
    );

    expect(screen.getByText("UI Engineer")).toBeInTheDocument();
    expect(screen.queryByText("Product Engineer")).not.toBeInTheDocument();
    expect(screen.getByText("Showing 1 of 12 analyses")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /new resume analysis/i }));
    await user.click(screen.getByRole("button", { name: /view history/i }));
    await user.click(screen.getByRole("button", { name: /continue roadmap/i }));

    expect(onNewAnalysis).toHaveBeenCalledTimes(1);
    expect(onViewHistory).toHaveBeenCalledTimes(1);
    expect(onContinueRoadmap).toHaveBeenCalledTimes(1);

    rerender(<DashboardPage searchQuery="nonexistent-role" />);
    expect(screen.getByText(/no analyses match/i)).toBeInTheDocument();
  });
});
