import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../../src/App.tsx";

describe("App", () => {
  it("renders the landing heading, summary, and primary CTA", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "Resume Analyzer" })).toBeInTheDocument();
    expect(screen.getByText("Understand your resume and identify skill gaps.")).toBeInTheDocument();

    const ctaButton = screen.getByRole("button", { name: "Start Analysis" });
    expect(ctaButton).toBeEnabled();
    expect(ctaButton).toHaveClass("bg-brand-primary", "text-white");
  });
});
