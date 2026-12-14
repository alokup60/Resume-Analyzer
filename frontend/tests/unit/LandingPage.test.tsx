import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandingPage } from "../../src/features/landing/LandingPage.tsx";

describe("LandingPage", () => {
  it("renders hero, creator, and pricing sections", () => {
    render(<LandingPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /evidence-backed resume analysis that lands you tech jobs/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /analyze resume/i })).toHaveAttribute(
      "href",
      "#get-started",
    );
    expect(screen.getByRole("link", { name: "See How It Works" })).toHaveAttribute(
      "href",
      "#features",
    );

    expect(screen.getByText("Evidence-Backed")).toBeInTheDocument();
    expect(screen.getByText("ATS-Optimized")).toBeInTheDocument();
    expect(screen.getByText("Role-Matched")).toBeInTheDocument();
    expect(screen.getByText("Privacy-First")).toBeInTheDocument();

    expect(screen.getByText("Join our growing community")).toBeInTheDocument();
    expect(screen.getByText("78% Role Match")).toBeInTheDocument();
    expect(screen.getByText("Technical")).toBeInTheDocument();
    expect(screen.getByText("Tailored")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Everything You Need to Bridge Skill Gaps" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Evidence-Backed Scoring")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "From Resume to Roadmap in Three Steps" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Upload Your Resume")).toBeInTheDocument();

    expect(screen.getByRole("heading", { level: 2, name: "Meet the Creator" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Why I Built Resume Analyzer" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Twitter" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/alokup60/Resume-Analyzer",
    );

    expect(screen.getByRole("heading", { level: 2, name: "Choose Your Plan" })).toBeInTheDocument();
    expect(screen.getByText("$0")).toBeInTheDocument();
    expect(screen.getByText("$20")).toBeInTheDocument();
    expect(screen.getByText("Most Popular")).toBeInTheDocument();
    expect(screen.getByText("Use your own API keys")).toBeInTheDocument();
    expect(screen.getByText("Access to all premium AI models")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Questions & Answers" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "How does Resume Analyzer match my resume to a target role?",
      }),
    ).toBeInTheDocument();
  });
});
