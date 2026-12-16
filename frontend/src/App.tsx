import { useCallback, useEffect, useState } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import "./App.css";
import { Footer } from "./components/layout/Footer.tsx";
import { Navbar } from "./components/layout/Navbar.tsx";
import { ScrollToTopButton } from "./components/layout/ScrollToTopButton.tsx";
import { authApi } from "./features/auth/authApi.ts";
import { AuthPage, ProtectedRoute } from "./features/auth/index.ts";
import { ResetPasswordPage } from "./features/auth/ResetPasswordPage.tsx";
import { DashboardPage } from "./features/dashboard/DashboardPage.tsx";
import { LandingPage } from "./features/landing/LandingPage.tsx";

type AppView = "landing" | "signin" | "signup" | "dashboard" | "reset-password";

const VIEW_TO_PATH: Record<AppView, string> = {
  landing: "/",
  signin: "/login",
  signup: "/signup",
  dashboard: "/dashboard",
  "reset-password": "/reset-password",
};

function getViewFromPath(pathname: string): AppView {
  if (pathname === "/login") return "signin";
  if (pathname === "/signup") return "signup";
  if (pathname === "/dashboard") return "dashboard";
  if (pathname === "/reset-password") return "reset-password";
  return "landing";
}

function App() {
  const [view, setView] = useState<AppView>(() =>
    getViewFromPath(window.location.pathname),
  );
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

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

  if (view === "dashboard") {
    return (
      <ProtectedRoute
        isAuthenticated={isAuthenticated}
        isLoading={isCheckingAuth}
        onUnauthenticated={() => navigate("signin")}
      >
        <DashboardPage
          onSignOut={() => {
            void authApi.logout().finally(() => {
              setIsAuthenticated(false);
              navigate("landing");
            });
          }}
        />
      </ProtectedRoute>
    );
  }

  if (view === "signin" || view === "signup") {
    return (
      <GoogleOAuthProvider
        clientId={(import.meta.env.VITE_GOOGLE_CLIENT_ID as string) ?? ""}
      >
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
