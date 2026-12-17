import { useEffect, type ReactNode } from "react";

interface ProtectedRouteProps {
  isAuthenticated: boolean;
  isLoading?: boolean;
  bypass?: boolean;
  onUnauthenticated: () => void;
  children: ReactNode;
}

export function ProtectedRoute({
  isAuthenticated,
  isLoading = false,
  bypass = false,
  onUnauthenticated,
  children,
}: ProtectedRouteProps) {
  useEffect(() => {
    if (!bypass && !isLoading && !isAuthenticated) {
      onUnauthenticated();
    }
  }, [bypass, isAuthenticated, isLoading, onUnauthenticated]);

  if (bypass) {
    return <>{children}</>;
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas text-secondary">
        <span className="text-sm font-medium">Checking session...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
