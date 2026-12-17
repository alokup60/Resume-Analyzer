import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Breadcrumb } from "../../src/components/layout/Breadcrumb.tsx";

describe("Breadcrumb", () => {
  it("renders parent clickable buttons and marks the final item as current page", async () => {
    const user = userEvent.setup();
    const onWorkspace = vi.fn();
    const onHistory = vi.fn();

    render(
      <Breadcrumb
        items={[
          { label: "Workspace", onClick: onWorkspace },
          { label: "Analysis History", onClick: onHistory },
          { label: "New Analysis" },
        ]}
      />,
    );

    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Workspace" }));
    expect(onWorkspace).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: "Analysis History" }));
    expect(onHistory).toHaveBeenCalledTimes(1);

    const current = screen.getByText("New Analysis");
    expect(current).toHaveAttribute("aria-current", "page");
  });
});
