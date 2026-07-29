import { createFileRoute, redirect, Outlet } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AuthModal } from "@/components/AuthModal";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
      throw redirect({
        to: "/",
        search: { login: "1", redirect: location.href },
      });
    }
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const [authOpen, setAuthOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");

  const openLogin = () => {
    setMode("login");
    setAuthOpen(true);
  };

  const openSignup = () => {
    setMode("signup");
    setAuthOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar onLogin={openLogin} onSignup={openSignup} />
      <main>
        <Outlet />
      </main>
      <Footer />
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} mode={mode} onModeChange={setMode} />
      <Toaster />
    </div>
  );
}
