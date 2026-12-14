import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { FaqSection } from "../../src/features/landing/FaqSection.tsx";

describe("FaqSection", () => {
  it("renders Resume Analyzer FAQ items and toggles answers accessibly", async () => {
    const user = userEvent.setup();
    render(<FaqSection />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Questions & Answers" }),
    ).toBeInTheDocument();

    const questionName = "How does Resume Analyzer match my resume to a target role?";
    const firstTrigger = screen.getByRole("button", { name: questionName });
    expect(firstTrigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("region", { name: questionName })).not.toBeInTheDocument();

    await user.click(firstTrigger);
    expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: questionName })).toBeVisible();

    await user.click(firstTrigger);
    expect(firstTrigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("region", { name: questionName })).not.toBeInTheDocument();
  });
});
