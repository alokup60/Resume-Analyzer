import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { NewAnalysisPage } from "../../src/features/analyses/NewAnalysisPage.tsx";
import type { AnalysisOverviewRecord } from "../../src/features/analyses/AnalysisOverviewPage.tsx";

describe("NewAnalysisPage", () => {
  it("validates uploaded resumes, allows removing selection, and keeps Continue disabled without a file", async () => {
    const user = userEvent.setup({ applyAccept: false });
    render(<NewAnalysisPage />);

    const continueButton = screen.getByRole("button", { name: "Continue to review" });
    expect(continueButton).toBeDisabled();

    const fileInput = screen.getByLabelText("Upload resume file");
    const badFile = new File(["oops"], "notes.txt", { type: "text/plain" });
    await user.upload(fileInput, badFile);

    expect(screen.getByRole("alert")).toHaveTextContent(/unsupported file format/i);
    expect(continueButton).toBeDisabled();

    const goodFile = new File(["docx-content"], "Rishabh_CV.docx", {
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });
    await user.upload(fileInput, goodFile);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByText("DOCX")).toBeInTheDocument();
    expect(continueButton).toBeEnabled();

    await user.click(screen.getByRole("button", { name: "Remove Rishabh_CV.docx" }));
    expect(continueButton).toBeDisabled();
  });

  it("requires explicit review confirmation before starting and shows results on success", async () => {
    const user = userEvent.setup();
    let resolveSubmission: ((record: AnalysisOverviewRecord) => void) | undefined;
    const onSubmitAnalysis = vi.fn(
      () =>
        new Promise<AnalysisOverviewRecord>((resolve) => {
          resolveSubmission = resolve;
        }),
    );

    render(<NewAnalysisPage onSubmitAnalysis={onSubmitAnalysis} />);

    await user.click(screen.getByRole("button", { name: "Use saved resume" }));
    await user.click(screen.getByRole("button", { name: /Alex_Morgan_Resume\.pdf/i }));
    await user.type(screen.getByLabelText("Or add a custom role"), "Staff React Engineer");
    await user.type(
      screen.getByLabelText(/Job description/i),
      "Build accessible TypeScript web apps.",
    );

    await user.click(screen.getByRole("button", { name: "Continue to review" }));

    expect(
      screen.getByRole("heading", { level: 2, name: "Review your analysis settings" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Staff React Engineer")).toBeInTheDocument();
    expect(onSubmitAnalysis).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Start analysis" }));

    expect(onSubmitAnalysis).toHaveBeenCalledTimes(1);
    expect(onSubmitAnalysis).toHaveBeenCalledWith(
      expect.objectContaining({
        targetRole: "Staff React Engineer",
        jobDescription: "Build accessible TypeScript web apps.",
      }),
    );
    expect(screen.getByRole("status")).toHaveTextContent(/analyzing your resume/i);

    resolveSubmission?.({
      id: "42",
      fileName: "Alex_Morgan_Resume.pdf",
      fileType: "PDF",
      targetRole: "Staff React Engineer",
      created: "20 Dec 2026",
      status: "Completed",
      score: 84,
    });

    expect(
      await screen.findByRole("heading", { level: 1, name: "Analysis overview" }),
    ).toBeInTheDocument();
  });

  it("offers a retry path when analysis submission fails", async () => {
    const user = userEvent.setup();
    const onSubmitAnalysis = vi
      .fn()
      .mockRejectedValueOnce(new Error("Temporary analysis timeout."))
      .mockResolvedValueOnce({
        id: "77",
        fileName: "Alex_Morgan_Resume.pdf",
        fileType: "PDF",
        targetRole: "Frontend Developer",
        created: "20 Dec 2026",
        status: "Completed",
        score: 79,
      });

    render(<NewAnalysisPage onSubmitAnalysis={onSubmitAnalysis} />);

    await user.click(screen.getByRole("button", { name: "Use saved resume" }));
    await user.click(screen.getByRole("button", { name: /Alex_Morgan_Resume\.pdf/i }));
    await user.click(screen.getByRole("button", { name: "Continue to review" }));
    await user.click(screen.getByRole("button", { name: "Start analysis" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Temporary analysis timeout.");

    await user.click(screen.getByRole("button", { name: "Retry analysis" }));

    expect(
      await screen.findByRole("heading", { level: 1, name: "Analysis overview" }),
    ).toBeInTheDocument();
    expect(onSubmitAnalysis).toHaveBeenCalledTimes(2);
  });
});
