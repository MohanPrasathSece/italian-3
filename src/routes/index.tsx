import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Markets } from "@/components/sections/Markets";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";
import { AuthModal } from "@/components/AuthModal";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aureon Capital — Institutional Crypto Investment" },
      {
        name: "description",
        content:
          "Aureon Capital offers managed crypto portfolios, staking, and quant strategies with Swiss-grade custody. Open your account in minutes.",
      },
      { property: "og:title", content: "Aureon Capital — Institutional Crypto Investment" },
      {
        property: "og:description",
        content:
          "Managed crypto portfolios, staking, and quant strategies with Swiss-grade custody.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [authOpen, setAuthOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const navigate = Route.useNavigate();

  const openLogin = () => {
    setMode("login");
    setAuthOpen(true);
  };
  const openSignup = () => {
    setMode("signup");
    setAuthOpen(true);
  };

  const handleAuthSuccess = () => {
    navigate({ to: "/company", replace: false });
  };

  return (
    <div className="min-h-screen">
      <Navbar onLogin={openLogin} onSignup={openSignup} />
      <main>
        <Hero onSignup={openSignup} />
        <Markets />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <AuthModal
        open={authOpen}
        onOpenChange={setAuthOpen}
        mode={mode}
        onModeChange={setMode}
        onSuccess={handleAuthSuccess}
      />
      <Toaster />
    </div>
  );
}
