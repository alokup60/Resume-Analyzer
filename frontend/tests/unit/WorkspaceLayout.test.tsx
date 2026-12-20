import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { WorkspaceLayout } from "../../src/app/layouts/WorkspaceLayout.tsx";

describe("WorkspaceLayout", () => {
  it("renders sidebar links, top bar breadcrumb, and skips above-page breadcrumb for shallow routes", () => {
    render(
      <WorkspaceLayout
        activeRoute="dashboard"
        breadcrumbs={[{ label: "Workspace" }, { label: "Dashboard" }]}
        onNavigate={vi.fn()}
        onSignOut={vi.fn()}
      >
        <p>Main Body</p>
      </WorkspaceLayout>,
    );

    expect(screen.getAllByRole("navigation", { name: "Breadcrumb" })).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Dashboard" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByText("Main Body")).toBeInTheDocument();
  });

  it("shows an additional breadcrumb above the page for nested routes and navigates on click", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();

    render(
      <WorkspaceLayout
        activeRoute="new-analysis"
        breadcrumbs={[
          { label: "Workspace", onClick: () => onNavigate("dashboard") },
          { label: "Analysis History", onClick: () => onNavigate("history") },
          { label: "New Analysis" },
        ]}
        onNavigate={onNavigate}
        onSignOut={vi.fn()}
      >
        <h1>Start a Resume Analysis</h1>
      </WorkspaceLayout>,
    );

    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(breadcrumb).toBeInTheDocument();

    await user.click(within(breadcrumb).getByRole("button", { name: "Analysis History" }));
    expect(onNavigate).toHaveBeenCalledWith("history");
  });

  it("collapses and expands the desktop sidebar from the edge toggle", async () => {
    const user = userEvent.setup();
    render(
      <WorkspaceLayout
        activeRoute="dashboard"
        breadcrumbs={[{ label: "Workspace" }, { label: "Dashboard" }]}
        onNavigate={vi.fn()}
        onSignOut={vi.fn()}
      >
        <p>Main Body</p>
      </WorkspaceLayout>,
    );

    const collapseBtn = screen.getByRole("button", { name: "Collapse sidebar" });
    expect(collapseBtn).toHaveAttribute("aria-expanded", "true");

    await user.click(collapseBtn);
    const expandBtn = screen.getByRole("button", { name: "Expand sidebar" });
    expect(expandBtn).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: "Dashboard" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await user.click(expandBtn);
    expect(screen.getByRole("button", { name: "Collapse sidebar" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("links the top sidebar logo to the home route and invokes onHomeClick", async () => {
    const user = userEvent.setup();
    const onHomeClick = vi.fn();

    render(
      <WorkspaceLayout
        activeRoute="dashboard"
        breadcrumbs={[{ label: "Workspace" }, { label: "Dashboard" }]}
        onNavigate={vi.fn()}
        onHomeClick={onHomeClick}
        onSignOut={vi.fn()}
      >
        <p>Main Body</p>
      </WorkspaceLayout>,
    );

    const homeLink = screen.getByRole("link", { name: /resume analyzer/i });
    expect(homeLink).toHaveAttribute("href", "/");

    await user.click(homeLink);
    expect(onHomeClick).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    const collapsedHomeLink = screen.getByRole("link", { name: "Resume Analyzer home" });
    expect(collapsedHomeLink).toHaveAttribute("href", "/");

    await user.click(collapsedHomeLink);
    expect(onHomeClick).toHaveBeenCalledTimes(2);
  });
});
