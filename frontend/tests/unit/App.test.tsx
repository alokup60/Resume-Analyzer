import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../../src/App.tsx";
import { authApi } from "../../src/features/auth/authApi.ts";

describe("App", () => {
  afterEach(() => {
    vi.restoreAllMocks();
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

  it("displays the authenticated user's name on /dashboard when authApi.me succeeds", async () => {
    vi.spyOn(authApi, "me").mockResolvedValue({
      user: {
        id: "u-1",
        name: "Rishabh Singh",
        email: "rishabh@example.com",
        providers: ["email"],
      },
    });
    window.history.replaceState({}, "", "/dashboard");

    render(<App />);

    expect(await screen.findByText("Rishabh Singh")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Dashboard" })).toBeInTheDocument();
  });

  it("redirects unauthenticated /dashboard visits to Sign In when bypass is disabled", async () => {
    vi.spyOn(authApi, "me").mockRejectedValue(new Error("Not authenticated."));
    window.history.replaceState({}, "", "/dashboard");

    render(<App />);

    expect(
      await screen.findByRole("heading", { level: 1, name: /log in|welcome back/i }),
    ).toBeInTheDocument();
  });
});
