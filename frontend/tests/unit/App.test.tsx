import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../../src/App.tsx";

describe("App", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
    window.history.replaceState({}, "", "/");
  });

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

  it("keeps '/' on the landing page even when auth bypass is active", async () => {
    vi.stubEnv("VITE_BYPASS_AUTH", "true");
    vi.resetModules();
    window.history.replaceState({}, "", "/");

    const { default: BypassApp } = await import("../../src/App.tsx");
    render(<BypassApp />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /evidence-backed resume analysis that lands you tech jobs/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute("href", "/dashboard");
  });
});
