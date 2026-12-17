import { useCallback, useEffect, useState } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import "./App.css";
import { WorkspaceLayout, type WorkspaceRoute } from "./app/layouts/WorkspaceLayout.tsx";
import type { BreadcrumbItem } from "./components/layout/Breadcrumb.tsx";
import { Footer } from "./components/layout/Footer.tsx";
import { Navbar } from "./components/layout/Navbar.tsx";
import { ScrollToTopButton } from "./components/layout/ScrollToTopButton.tsx";
import { AnalysisHistoryPage } from "./features/analyses/AnalysisHistoryPage.tsx";
import { NewAnalysisPage } from "./features/analyses/NewAnalysisPage.tsx";
import { authApi } from "./features/auth/authApi.ts";
import { AuthPage, ProtectedRoute } from "./features/auth/index.ts";
import { ResetPasswordPage } from "./features/auth/ResetPasswordPage.tsx";
import { DashboardPage } from "./features/dashboard/DashboardPage.tsx";
import { LandingPage } from "./features/landing/LandingPage.tsx";
import { RoadmapDetailPage } from "./features/roadmaps/RoadmapDetailPage.tsx";
import { ProfilePage } from "./features/users/ProfilePage.tsx";
import { SettingsPage } from "./features/users/SettingsPage.tsx";

type AppView = "landing" | "signin" | "signup" | "reset-password" | WorkspaceRoute;

// Temporary dev bypass while designing Dashboard without backend auth/.env.
// Set this to `false` once your backend .env and auth session are configured.
const BYPASS_PROTECTED_ROUTE =
  import.meta.env.VITE_BYPASS_AUTH === "true" ||
  (import.meta.env.DEV && import.meta.env.MODE !== "test");

const VIEW_TO_PATH: Record<AppView, string> = {
  landing: "/",
  signin: "/login",
  signup: "/signup",
  "reset-password": "/reset-password",
  dashboard: "/dashboard",
  "new-analysis": "/analyses/new",
  history: "/analyses",
  roadmap: "/roadmaps/react-developer",
  profile: "/profile",
  settings: "/settings",
};

const WORKSPACE_ROUTES = new Set<AppView>([
  "dashboard",
  "new-analysis",
  "history",
  "roadmap",
  "profile",
  "settings",
]);

function isWorkspaceView(view: AppView): view is WorkspaceRoute {
  return WORKSPACE_ROUTES.has(view);
}

function getViewFromPath(pathname: string): AppView {
  if (pathname === "/login") return "signin";
  if (pathname === "/signup") return "signup";
  if (pathname === "/reset-password") return "reset-password";
  if (pathname === "/dashboard") return "dashboard";
  if (pathname === "/analyses/new") return "new-analysis";
  if (pathname === "/analyses") return "history";
  if (pathname === "/roadmaps/react-developer") return "roadmap";
  if (pathname === "/profile") return "profile";
  if (pathname === "/settings") return "settings";
  return "landing";
}

function getWorkspaceBreadcrumbs(
  route: WorkspaceRoute,
  navigate: (nextView: AppView) => void,
): BreadcrumbItem[] {
  const workspaceRoot: BreadcrumbItem = {
    label: "Workspace",
    onClick: () => navigate("dashboard"),
  };

  switch (route) {
    case "dashboard":
      return [{ label: "Workspace" }, { label: "Dashboard" }];
    case "history":
      return [workspaceRoot, { label: "Analysis History" }];
    case "new-analysis":
      return [
        workspaceRoot,
        { label: "Analysis History", onClick: () => navigate("history") },
        { label: "New Analysis" },
      ];
    case "roadmap":
      return [
        workspaceRoot,
        { label: "Roadmaps", onClick: () => navigate("dashboard") },
        { label: "React Developer" },
      ];
    case "profile":
      return [workspaceRoot, { label: "Account" }, { label: "Profile" }];
    case "settings":
      return [workspaceRoot, { label: "Account" }, { label: "Settings" }];
  }
}

function App() {
  const [view, setView] = useState<AppView>(() => {
    const initialView = getViewFromPath(window.location.pathname);
    if (
      BYPASS_PROTECTED_ROUTE &&
      !isWorkspaceView(initialView) &&
      initialView !== "reset-password"
    ) {
      return "dashboard";
    }
    return initialView;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(BYPASS_PROTECTED_ROUTE);
  const [isCheckingAuth, setIsCheckingAuth] = useState(!BYPASS_PROTECTED_ROUTE);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useCallback((nextView: AppView) => {
    const nextPath = VIEW_TO_PATH[nextView];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setView(nextView);
  }, []);

  useEffect(() => {
    if (
      BYPASS_PROTECTED_ROUTE &&
      view === "dashboard" &&
      window.location.pathname !== VIEW_TO_PATH.dashboard
    ) {
      window.history.replaceState({}, "", VIEW_TO_PATH.dashboard);
    }
  }, [view]);

  useEffect(() => {
    const handlePopState = () => {
      setView(getViewFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (BYPASS_PROTECTED_ROUTE) {
      return;
    }

    authApi
      .me()
      .then(() => {
        setIsAuthenticated(true);
      })
      .catch(() => {
        setIsAuthenticated(false);
      })
      .finally(() => {
        setIsCheckingAuth(false);
      });
  }, []);

  if (view === "reset-password") {
    return <ResetPasswordPage onBackToLogin={() => navigate("signin")} />;
  }

  if (isWorkspaceView(view)) {
    const handleSignOut = () => {
      if (BYPASS_PROTECTED_ROUTE) {
        setIsAuthenticated(false);
        navigate("landing");
        return;
      }
      void authApi.logout().finally(() => {
        setIsAuthenticated(false);
        navigate("landing");
      });
    };

    const renderWorkspacePage = () => {
      switch (view) {
        case "dashboard":
          return (
            <DashboardPage
              searchQuery={searchQuery}
              onNewAnalysis={() => navigate("new-analysis")}
              onViewHistory={() => navigate("history")}
              onContinueRoadmap={() => navigate("roadmap")}
            />
          );
        case "new-analysis":
          return <NewAnalysisPage onBackToDashboard={() => navigate("dashboard")} />;
        case "history":
          return (
            <AnalysisHistoryPage
              onBackToDashboard={() => navigate("dashboard")}
              onNewAnalysis={() => navigate("new-analysis")}
            />
          );
        case "roadmap":
          return <RoadmapDetailPage onBackToDashboard={() => navigate("dashboard")} />;
        case "profile":
          return <ProfilePage onBackToDashboard={() => navigate("dashboard")} />;
        case "settings":
          return <SettingsPage onBackToDashboard={() => navigate("dashboard")} />;
      }
    };

    return (
      <ProtectedRoute
        isAuthenticated={isAuthenticated}
        isLoading={isCheckingAuth}
        bypass={BYPASS_PROTECTED_ROUTE}
        onUnauthenticated={() => navigate("signin")}
      >
        <WorkspaceLayout
          activeRoute={view}
          breadcrumbs={getWorkspaceBreadcrumbs(view, navigate)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onNavigate={navigate}
          onSignOut={handleSignOut}
        >
          {renderWorkspacePage()}
        </WorkspaceLayout>
      </ProtectedRoute>
    );
  }

  if (view === "signin" || view === "signup") {
    return (
      <GoogleOAuthProvider clientId={(import.meta.env.VITE_GOOGLE_CLIENT_ID as string) ?? ""}>
        <AuthPage
          initialMode={view}
          onBack={() => navigate("landing")}
          onAuthSuccess={() => {
            setIsAuthenticated(true);
            navigate("dashboard");
          }}
        />
      </GoogleOAuthProvider>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <Navbar
        isAuthenticated={isAuthenticated}
        onSignInClick={() => navigate("signin")}
        onGetStartedClick={() => navigate("signup")}
        onDashboardClick={() => navigate("dashboard")}
      />
      <main className="w-full flex-1">
        <LandingPage />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default App;
