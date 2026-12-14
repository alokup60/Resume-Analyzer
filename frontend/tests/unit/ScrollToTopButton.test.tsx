import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ScrollToTopButton } from "../../src/components/layout/ScrollToTopButton.tsx";

describe("ScrollToTopButton", () => {
  beforeEach(() => {
    Object.defineProperty(window, "scrollY", { value: 0, writable: true, configurable: true });
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  it("stays hidden at top, appears after scrolling, and scrolls to top on click", async () => {
    const user = userEvent.setup();
    render(<ScrollToTopButton threshold={300} />);

    expect(screen.queryByRole("button", { name: "Back to top" })).not.toBeInTheDocument();

    Object.defineProperty(window, "scrollY", { value: 450, writable: true, configurable: true });
    fireEvent.scroll(window);

    const button = screen.getByRole("button", { name: "Back to top" });
    expect(button).toBeVisible();

    await user.click(button);
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth",
    });
  });
});
