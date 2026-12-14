import "./App.css";
import { Footer } from "./components/layout/Footer.tsx";
import { Navbar } from "./components/layout/Navbar.tsx";
import { ScrollToTopButton } from "./components/layout/ScrollToTopButton.tsx";
import { LandingPage } from "./features/landing/LandingPage.tsx";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <Navbar />
      <main className="w-full flex-1">
        <LandingPage />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default App;
