import { useEffect, type ReactNode } from "react";

interface ProtectedRouteProps {
  isAuthenticated: boolean;
  isLoading?: boolean;
  onUnauthenticated: () => void;
  children: ReactNode;
}

export function ProtectedRoute({
  isAuthenticated,
  isLoading = false,
  onUnauthenticated,
  children,
}: ProtectedRouteProps) {
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      onUnauthenticated();
    }
  }, [isAuthenticated, isLoading, onUnauthenticated]);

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
