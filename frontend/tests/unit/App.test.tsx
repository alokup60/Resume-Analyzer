import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../../src/App.tsx";

describe("App", () => {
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
});
