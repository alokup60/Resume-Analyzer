import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProtectedRoute } from "../../src/features/auth/ProtectedRoute.tsx";

describe("ProtectedRoute", () => {
  it("shows loading indicator while checking session", () => {
    const onUnauthenticated = vi.fn();
    render(
      <ProtectedRoute isAuthenticated={false} isLoading onUnauthenticated={onUnauthenticated}>
        <p>Dashboard Content</p>
      </ProtectedRoute>,
    );

    expect(screen.getByText("Checking session...")).toBeInTheDocument();
    expect(screen.queryByText("Dashboard Content")).not.toBeInTheDocument();
    expect(onUnauthenticated).not.toHaveBeenCalled();
  });

  it("redirects when unauthenticated and bypass is disabled", () => {
    const onUnauthenticated = vi.fn();
    render(
      <ProtectedRoute isAuthenticated={false} onUnauthenticated={onUnauthenticated}>
        <p>Dashboard Content</p>
      </ProtectedRoute>,
    );

    expect(onUnauthenticated).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Dashboard Content")).not.toBeInTheDocument();
  });

  it("renders protected children when bypass is enabled even if unauthenticated", () => {
    const onUnauthenticated = vi.fn();
    render(
      <ProtectedRoute
        isAuthenticated={false}
        isLoading
        bypass
        onUnauthenticated={onUnauthenticated}
      >
        <p>Dashboard Content</p>
      </ProtectedRoute>,
    );

    expect(screen.getByText("Dashboard Content")).toBeInTheDocument();
    expect(onUnauthenticated).not.toHaveBeenCalled();
  });
});
