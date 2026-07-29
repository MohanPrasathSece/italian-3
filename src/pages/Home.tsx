import { useNavigate } from "react-router-dom";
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

export default function Home() {
  const [authOpen, setAuthOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const navigate = useNavigate();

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
