import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { CountrySelect, getCountryByCode, validatePhone, formatPhoneForCRM } from "@/components/ui/CountrySelect";

type Mode = "login" | "signup";

export function AuthModal({
  open,
  onOpenChange,
  mode,
  onModeChange,
  onSuccess,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  mode: Mode;
  onModeChange?: (m: Mode) => void;
  onSuccess?: () => void;
}) {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("CH");
  
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "invalid" | "exists">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const setMode = (m: Mode) => {
    setStatus("idle");
    setErrorMsg("");
    onModeChange?.(m);
  };

  const resetFields = () => {
    setEmail("");
    setFullName("");
    setPhone("");
    setStatus("idle");
    setErrorMsg("");
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("idle");
    setErrorMsg("");

    try {
      if (mode === "login") {
        if (!email.trim()) {
          setStatus("invalid");
          setErrorMsg("Email is required.");
          setIsLoading(false);
          return;
        }

        const response = await fetch("/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim() }),
        });
        const data = await response.json();

        if (response.ok) {
          // In a real app we'd save data.sessionToken to cookies or localStorage here.
          localStorage.setItem("sessionToken", data.sessionToken);
          resetFields();
          onOpenChange(false);
          onSuccess?.();
        } else {
          setStatus("error");
          setErrorMsg(data.error || "Login failed.");
        }
      } else {
        // Signup
        if (!fullName.trim() || !email.trim() || !phone.trim()) {
          setStatus("invalid");
          setErrorMsg("Please fill in all required fields.");
          setIsLoading(false);
          return;
        }

        if (!validatePhone(phone, countryCode)) {
          setStatus("invalid");
          const country = getCountryByCode(countryCode);
          setErrorMsg(`Invalid phone format. Example: ${country.example}`);
          setIsLoading(false);
          return;
        }

        const response = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: fullName.trim(),
            email: email.trim(),
            phone: formatPhoneForCRM(phone, countryCode),
            country_name: countryCode.toLowerCase(),
          }),
        });

        const data = await response.json();

        if (response.ok) {
          if (data.status === "already_exists") {
             setStatus("exists");
          } else {
             localStorage.setItem("sessionToken", data.sessionToken);
             resetFields();
             onOpenChange(false);
             onSuccess?.();
          }
        } else {
          if (data.reason === "invalid_lead") {
             setStatus("invalid");
             setErrorMsg("We couldn't process your enquiry with the information provided. Please review your details and try again.");
          } else {
             setStatus("error");
             setErrorMsg("An unexpected error occurred. Please try again later.");
          }
        }
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMsg("A network error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const currentCountry = getCountryByCode(countryCode);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass border-border/60 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </DialogTitle>
          <DialogDescription>
            {mode === "login"
              ? "Sign in to access the Aureon members area."
              : "Start investing in minutes. No fees on your first trade."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleEmailSubmit} className="space-y-4 mt-4">
          {mode === "signup" && (
            <div className="space-y-2">
              <Label htmlFor="auth-name">Full name <span className="text-red-500">*</span></Label>
              <Input
                id="auth-name"
                required
                placeholder="Jane Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={isLoading}
              />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="auth-email">Email <span className="text-red-500">*</span></Label>
            <Input
              id="auth-email"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>
          
          {mode === "signup" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Country <span className="text-red-500">*</span></Label>
                <CountrySelect value={countryCode} onChange={setCountryCode} disabled={isLoading} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="auth-phone">Phone Number <span className="text-red-500">*</span></Label>
                <div className="flex">
                  <div className="flex items-center px-3 border border-r-0 border-border/50 bg-background/50 rounded-l-md text-muted-foreground text-sm">
                      +{currentCountry.dialCode}
                  </div>
                  <Input
                    id="auth-phone"
                    required
                    placeholder={currentCountry.example.replace(`+${currentCountry.dialCode}`, '')}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={isLoading}
                    className="rounded-l-none"
                  />
                </div>
              </div>
            </div>
          )}

          {status === 'exists' && (
            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-xs font-medium">It looks like you've already registered. We've recognized your details and will log you in shortly. (Please switch to Login)</p>
            </div>
          )}

          {(status === 'invalid' || status === 'error') && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-xs font-medium">{errorMsg}</p>
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-11 transition-all mt-4"
            disabled={isLoading}
          >
            {isLoading ? (
               <span className="flex items-center gap-2">
                 <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                 Please wait...
               </span>
            ) : mode === "login" ? "Sign in" : "Create account"}
          </Button>
        </form>

        <div className="text-center text-sm text-muted-foreground mt-4">
          {mode === "login" ? (
            <>
              New here?{" "}
              <button type="button" className="text-primary hover:underline" onClick={() => setMode("signup")}>
                Create an account
              </button>
            </>
          ) : (
            <>
              Have an account?{" "}
              <button type="button" className="text-primary hover:underline" onClick={() => setMode("login")}>
                Sign in
              </button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
