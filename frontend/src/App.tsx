import { useState } from "react";
import "./App.css";
import { Footer } from "./components/layout/Footer.tsx";
import { Navbar } from "./components/layout/Navbar.tsx";
import { ScrollToTopButton } from "./components/layout/ScrollToTopButton.tsx";
import { AuthPage, ProtectedRoute } from "./features/auth/index.ts";
import { DashboardPage } from "./features/dashboard/DashboardPage.tsx";
import { LandingPage } from "./features/landing/LandingPage.tsx";

type AppView = "landing" | "signin" | "signup" | "dashboard";

function App() {
  const [view, setView] = useState<AppView>("landing");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (view === "dashboard") {
    return (
      <ProtectedRoute
        isAuthenticated={isAuthenticated}
        onUnauthenticated={() => setView("signin")}
      >
        <DashboardPage
          onSignOut={() => {
            setIsAuthenticated(false);
            setView("landing");
          }}
        />
      </ProtectedRoute>
    );
  }

  if (view === "signin" || view === "signup") {
    return (
      <AuthPage
        initialMode={view}
        onBack={() => setView("landing")}
        onAuthSuccess={() => {
          setIsAuthenticated(true);
          setView("dashboard");
        }}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <Navbar
        onSignInClick={() => setView("signin")}
        onGetStartedClick={() => setView("signup")}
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
