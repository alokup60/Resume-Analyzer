import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "../../src/components/layout/Footer.tsx";

describe("Footer", () => {
  it("renders brand summary, grouped navigation columns, and copyright row", () => {
    render(<Footer />);

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(
      screen.getByText(
        "A clearer way to understand your skills, show your evidence, and plan your next step.",
      ),
    ).toBeInTheDocument();

    expect(screen.getByRole("heading", { level: 2, name: "Product" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Resources" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Legal" })).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "Features" })).toHaveAttribute("href", "#features");
    expect(screen.getByRole("link", { name: "How it works" })).toHaveAttribute(
      "href",
      "#how-it-works",
    );
    expect(screen.getByRole("link", { name: "Support" })).toHaveAttribute("href", "#support");
    expect(screen.getByRole("link", { name: "Privacy policy" })).toHaveAttribute(
      "href",
      "#privacy",
    );
    expect(screen.getByRole("link", { name: "Terms of use" })).toHaveAttribute("href", "#terms");

    expect(screen.getByText("© 2026 Resume Analyzer. All rights reserved.")).toBeInTheDocument();
    expect(screen.getByText("Built for clarity. Designed for progress.")).toBeInTheDocument();
  });
});
