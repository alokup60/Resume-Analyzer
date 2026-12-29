import { useCallback, useEffect, useState } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { WorkspaceLayout, type WorkspaceRoute } from "./app/layouts/WorkspaceLayout.tsx";
import type { BreadcrumbItem } from "./components/layout/Breadcrumb.tsx";
import { Footer } from "./components/layout/Footer.tsx";
import { Navbar } from "./components/layout/Navbar.tsx";
import { CommandPalette, type CommandItem } from "./components/ui/index.ts";
import { ScrollToTopButton } from "./components/layout/ScrollToTopButton.tsx";
import {
  AnalysisHistoryPage,
  type AnalysisHistoryRecord,
} from "./features/analyses/AnalysisHistoryPage.tsx";
import { analysesApi, type AnalysisSnapshotDTO } from "./features/analyses/analysesApi.ts";
import { NewAnalysisPage } from "./features/analyses/NewAnalysisPage.tsx";
import { authApi, type AuthUser } from "./features/auth/authApi.ts";
import { AuthPage, ProtectedRoute } from "./features/auth/index.ts";
import { ResetPasswordPage } from "./features/auth/ResetPasswordPage.tsx";
import { DashboardPage } from "./features/dashboard/DashboardPage.tsx";
import type { RecentAnalysisItem, RoadmapSummary, SummaryMetric } from "./features/dashboard/dashboardData.ts";
import { LandingPage } from "./features/landing/LandingPage.tsx";
import { AboutPage } from "./features/pages/AboutPage.tsx";
import { ContactPage } from "./features/pages/ContactPage.tsx";
import { NotFoundPage } from "./features/pages/NotFoundPage.tsx";
import { PrivacyPolicyPage } from "./features/pages/PrivacyPolicyPage.tsx";
import { SupportPage } from "./features/pages/SupportPage.tsx";
import { TermsOfUsePage } from "./features/pages/TermsOfUsePage.tsx";
import { RoadmapDetailPage } from "./features/roadmaps/RoadmapDetailPage.tsx";
import { roadmapsApi, type RoadmapDTO, type TopicStatus } from "./features/roadmaps/roadmapsApi.ts";
import { ProfilePage } from "./features/users/ProfilePage.tsx";
import { SettingsPage } from "./features/users/SettingsPage.tsx";

type AppView =
  | "landing"
  | "about"
  | "contact"
  | "support"
  | "privacy"
  | "terms"
  | "not-found"
  | "signin"
  | "signup"
  | "reset-password"
  | WorkspaceRoute;

// Temporary dev bypass while designing Dashboard without backend auth/.env.
// Set this to `false` once your backend .env and auth session are configured.
const BYPASS_PROTECTED_ROUTE =
  import.meta.env.VITE_BYPASS_AUTH === "true" ||
  (import.meta.env.VITE_BYPASS_AUTH !== "false" &&
    import.meta.env.DEV &&
    import.meta.env.MODE !== "test");

const VIEW_TO_PATH: Record<AppView, string> = {
  landing: "/",
  about: "/about",
  contact: "/contact",
  support: "/support",
  privacy: "/privacy",
  terms: "/terms",
  "not-found": "/404",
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
  if (pathname === "/") return "landing";
  if (pathname === "/about") return "about";
  if (pathname === "/contact") return "contact";
  if (pathname === "/support") return "support";
  if (pathname === "/privacy") return "privacy";
  if (pathname === "/terms") return "terms";
  if (pathname === "/login") return "signin";
  if (pathname === "/signup") return "signup";
  if (pathname === "/reset-password") return "reset-password";
  if (pathname === "/dashboard") return "dashboard";
  if (pathname === "/analyses/new") return "new-analysis";
  if (pathname === "/analyses") return "history";
  if (pathname === "/roadmaps/react-developer") return "roadmap";
  if (pathname === "/profile") return "profile";
  if (pathname === "/settings") return "settings";
  return "not-found";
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
      return [workspaceRoot, { label: "New Analysis" }];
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
  const [view, setView] = useState<AppView>(() => getViewFromPath(window.location.pathname));
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(BYPASS_PROTECTED_ROUTE);
  const [isCheckingAuth, setIsCheckingAuth] = useState(!BYPASS_PROTECTED_ROUTE);
  const [searchQuery, setSearchQuery] = useState("");
  const [liveAnalyses, setLiveAnalyses] = useState<AnalysisSnapshotDTO[]>([]);
  const [liveRoadmap, setLiveRoadmap] = useState<RoadmapDTO | null>(null);
  const [isWorkspaceLoading, setIsWorkspaceLoading] = useState(false);
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);

  const loadWorkspaceData = useCallback(async () => {
    setIsWorkspaceLoading(true);
    setWorkspaceError(null);
    try {
      const [analysesRes, roadmapRes] = await Promise.all([
        analysesApi.listAnalyses(),
        roadmapsApi.getActiveRoadmap(),
      ]);
      setLiveAnalyses(analysesRes.analyses);
      setLiveRoadmap(roadmapRes.roadmap);
    } catch (err) {
      setWorkspaceError(
        err instanceof Error ? err.message : "Could not load workspace data.",
      );
    } finally {
      setIsWorkspaceLoading(false);
    }
  }, []);

  const navigate = useCallback((nextView: AppView) => {
    const nextPath = VIEW_TO_PATH[nextView];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setView(nextView);
  }, []);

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
      .then(({ user }) => {
        setCurrentUser(user);
        setIsAuthenticated(true);
      })
      .catch(() => {
        setCurrentUser(null);
        setIsAuthenticated(false);
      })
      .finally(() => {
        setIsCheckingAuth(false);
      });
  }, []);

  const isInWorkspace = isWorkspaceView(view);

  useEffect(() => {
    if (BYPASS_PROTECTED_ROUTE || !isAuthenticated || !isInWorkspace) {
      return;
    }

    let cancelled = false;
    void Promise.all([analysesApi.listAnalyses(), roadmapsApi.getActiveRoadmap()])
      .then(([analysesRes, roadmapRes]) => {
        if (cancelled) return;
        setLiveAnalyses(analysesRes.analyses);
        setLiveRoadmap(roadmapRes.roadmap);
        setWorkspaceError(null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setWorkspaceError(
          err instanceof Error ? err.message : "Could not load workspace data.",
        );
      })
      .finally(() => {
        if (!cancelled) {
          setIsWorkspaceLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, isInWorkspace]);

  if (view === "reset-password") {
    return <ResetPasswordPage onBackToLogin={() => navigate("signin")} />;
  }

  if (isWorkspaceView(view)) {
    const handleSignOut = () => {
      if (BYPASS_PROTECTED_ROUTE) {
        setCurrentUser(null);
        setIsAuthenticated(false);
        navigate("landing");
        return;
      }
      void authApi.logout().finally(() => {
        setCurrentUser(null);
        setIsAuthenticated(false);
        navigate("landing");
      });
    };

    const useLiveData = !BYPASS_PROTECTED_ROUTE && isAuthenticated && currentUser !== null;

    const handleDeleteAnalysis = async (id: string) => {
      await analysesApi.deleteAnalysis(id);
      setLiveAnalyses((prev) => prev.filter((item) => item.id !== id));
    };

    const handleUpdateTopicStatus = async (
      roadmapId: string,
      topicId: number,
      status: TopicStatus,
    ) => {
      const { roadmap } = await roadmapsApi.updateTopicStatus(roadmapId, topicId, status);
      setLiveRoadmap(roadmap);
    };

    const handleUpdateRoadmapSettings = async (
      roadmapId: string,
      input: { duration?: string; weeklyPace?: string; resetToBaseline?: boolean },
    ) => {
      const { roadmap } = await roadmapsApi.updateSettings(roadmapId, input);
      setLiveRoadmap(roadmap);
    };

    const liveMetrics: SummaryMetric[] = [
      {
        id: "total",
        label: "Total analyses",
        value: liveAnalyses.length,
        caption: "Across all roles",
      },
      {
        id: "completed",
        label: "Completed",
        value: liveAnalyses.filter((item) => item.status === "Completed").length,
        caption: "Ready to review",
      },
      {
        id: "in-progress",
        label: "In progress",
        value: liveAnalyses.filter((item) => item.status === "Processing").length,
        caption: "Pending or processing",
      },
    ];

    const liveRecentAnalyses: RecentAnalysisItem[] = liveAnalyses.slice(0, 5).map((item) => ({
      id: item.id,
      targetRole: item.targetRole,
      subtitle: "Resume assessment",
      resumeFile: item.fileName,
      date: item.created,
      status: item.status === "Failed" ? "Pending" : item.status,
    }));

    const liveRoadmapSummary: RoadmapSummary | undefined = liveRoadmap
      ? {
          roleCode: liveRoadmap.targetRole.slice(0, 1).toUpperCase() || "R",
          roleTitle: liveRoadmap.targetRole,
          subtitle: "Learning roadmap",
          completedTopics: liveRoadmap.completedCount,
          totalTopics: liveRoadmap.totalCount,
          progressPercent: liveRoadmap.progressPercent,
          nextTopic: liveRoadmap.nextTopicTitle,
        }
      : undefined;

    const liveHistoryRecords: AnalysisHistoryRecord[] = liveAnalyses.map((item) => ({
      id: item.id,
      resumeId: item.resumeId,
      fileName: item.fileName,
      fileType: item.fileType,
      targetRole: item.targetRole,
      created: item.created,
      timestamp: new Date(item.createdAt).getTime(),
      status: item.status,
      score: item.score,
      summary: item.summary,
      strengths: item.strengths,
      improvements: item.improvements,
      skills: item.skills,
    }));

    const renderWorkspacePage = () => {
      switch (view) {
        case "dashboard":
          return (
            <DashboardPage
              searchQuery={searchQuery}
              isLoading={useLiveData ? isWorkspaceLoading : false}
              error={useLiveData ? workspaceError : null}
              onRetry={() => {
                void loadWorkspaceData();
              }}
              metrics={useLiveData ? liveMetrics : undefined}
              recentAnalyses={useLiveData ? liveRecentAnalyses : undefined}
              roadmap={useLiveData ? liveRoadmapSummary : undefined}
              onNewAnalysis={() => navigate("new-analysis")}
              onViewHistory={() => navigate("history")}
              onContinueRoadmap={() => navigate("roadmap")}
            />
          );
        case "new-analysis":
          return (
            <NewAnalysisPage
              onBackToDashboard={() => navigate("dashboard")}
              onViewHistory={() => navigate("history")}
              onAnalysisCreated={() => {
                void loadWorkspaceData();
              }}
            />
          );
        case "history":
          return (
            <AnalysisHistoryPage
              records={useLiveData ? liveHistoryRecords : undefined}
              isLoading={useLiveData ? isWorkspaceLoading : false}
              error={useLiveData ? workspaceError : null}
              onRetry={() => {
                void loadWorkspaceData();
              }}
              onDeleteRecord={useLiveData ? handleDeleteAnalysis : undefined}
              onBackToDashboard={() => navigate("dashboard")}
              onNewAnalysis={() => navigate("new-analysis")}
            />
          );
        case "roadmap":
          return (
            <RoadmapDetailPage
              roadmap={useLiveData ? liveRoadmap : undefined}
              isLoading={useLiveData ? isWorkspaceLoading : false}
              error={useLiveData ? workspaceError : null}
              onRetry={() => {
                void loadWorkspaceData();
              }}
              onUpdateTopicStatus={useLiveData ? handleUpdateTopicStatus : undefined}
              onUpdateSettings={useLiveData ? handleUpdateRoadmapSettings : undefined}
              onBackToDashboard={() => navigate("dashboard")}
            />
          );
        case "profile":
          return (
            <ProfilePage
              userName={currentUser?.name}
              userEmail={currentUser?.email}
              onProfileUpdated={(name) =>
                setCurrentUser((prev) => (prev ? { ...prev, name } : prev))
              }
              onBackToDashboard={() => navigate("dashboard")}
            />
          );
        case "settings":
          return (
            <SettingsPage
              onBackToDashboard={() => navigate("dashboard")}
              onAccountDeleted={() => {
                setCurrentUser(null);
                setIsAuthenticated(false);
                setLiveAnalyses([]);
                setLiveRoadmap(null);
                navigate("landing");
              }}
            />
          );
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
          userName={currentUser?.name}
          onNavigate={navigate}
          onHomeClick={() => navigate("landing")}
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
          onAuthSuccess={(user) => {
            setCurrentUser(user);
            setIsAuthenticated(true);
            navigate("dashboard");
          }}
        />
      </GoogleOAuthProvider>
    );
  }

  const renderPublicPage = () => {
    switch (view) {
      case "about":
        return <AboutPage />;
      case "contact":
        return <ContactPage />;
      case "support":
        return <SupportPage />;
      case "privacy":
        return <PrivacyPolicyPage />;
      case "terms":
        return <TermsOfUsePage />;
      case "not-found":
        return <NotFoundPage />;
      default:
        return <LandingPage />;
    }
  };

  const commandItems: CommandItem[] = [
    { id: "home", label: "Home", group: "Public", onSelect: () => navigate("landing") },
    { id: "dashboard", label: "Dashboard", group: "Workspace", onSelect: () => navigate("dashboard") },
    { id: "new-analysis", label: "New Analysis", group: "Workspace", onSelect: () => navigate("new-analysis") },
    { id: "history", label: "Analysis History", group: "Workspace", onSelect: () => navigate("history") },
    { id: "roadmap", label: "Learning Roadmap", group: "Workspace", onSelect: () => navigate("roadmap") },
    { id: "profile", label: "Profile", group: "Account", onSelect: () => navigate("profile") },
    { id: "settings", label: "Settings", group: "Account", onSelect: () => navigate("settings") },
    { id: "about", label: "About", group: "Pages", onSelect: () => navigate("about") },
    { id: "contact", label: "Contact", group: "Pages", onSelect: () => navigate("contact") },
    { id: "support", label: "Support", group: "Pages", onSelect: () => navigate("support") },
    { id: "privacy", label: "Privacy Policy", group: "Legal", onSelect: () => navigate("privacy") },
    { id: "terms", label: "Terms of Use", group: "Legal", onSelect: () => navigate("terms") },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar
        isAuthenticated={isAuthenticated}
        onSignInClick={() => navigate("signin")}
        onGetStartedClick={() => navigate("signup")}
        onDashboardClick={() => navigate("dashboard")}
      />
      <main id="main-content" className="w-full flex-1">
        {renderPublicPage()}
      </main>
      <Footer />
      <ScrollToTopButton />
      <CommandPalette items={commandItems} />
    </div>
  );
}

export default App;
