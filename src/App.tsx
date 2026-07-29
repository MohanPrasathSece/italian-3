import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Company from "./pages/Company";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/Navbar";
import { AuthModal } from "@/components/AuthModal";

function App() {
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
    navigate("/company");
  };

  return (
    <>
      <Navbar onLogin={openLogin} onSignup={openSignup} />
      <Routes>
        <Route path="/" element={<Home onSignup={openSignup} />} />
        <Route path="/company" element={<Company />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsConditions />} />
      </Routes>
      <AuthModal
        open={authOpen}
        onOpenChange={setAuthOpen}
        mode={mode}
        onModeChange={setMode}
        onSuccess={handleAuthSuccess}
      />
      <Toaster />
    </>
  );
}

export default App;
