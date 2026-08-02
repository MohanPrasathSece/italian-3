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
          setErrorMsg("L'email è obbligatoria.");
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
          setErrorMsg(data.error || "Accesso fallito.");
        }
      } else {
        // Signup
        if (!fullName.trim() || !email.trim() || !phone.trim()) {
          setStatus("invalid");
          setErrorMsg("Si prega di compilare tutti i campi obbligatori.");
          setIsLoading(false);
          return;
        }

        if (!validatePhone(phone, countryCode)) {
          setStatus("invalid");
          const country = getCountryByCode(countryCode);
          setErrorMsg(`Formato numero non valido. Esempio: ${country.example}`);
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
             setErrorMsg("Non è stato possibile elaborare la tua richiesta con le informazioni fornite. Rivedi i dettagli e riprova.");
          } else {
             setStatus("error");
             setErrorMsg("Si è verificato un errore imprevisto. Riprova più tardi.");
          }
        }
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMsg("Si è verificato un errore di rete. Riprova più tardi.");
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
            {mode === "login" ? "Bentornato" : "Crea il tuo account"}
          </DialogTitle>
          <DialogDescription>
            {mode === "login"
              ? "Accedi all'area riservata ai membri di Everstone Finance."
              : "Inizia a investire in pochi minuti. Nessuna commissione sul tuo primo trade."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleEmailSubmit} className="space-y-4 mt-4">
          {mode === "signup" && (
            <div className="space-y-2">
              <Label htmlFor="auth-name">Nome e cognome <span className="text-red-500">*</span></Label>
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
                <Label>Paese <span className="text-red-500">*</span></Label>
                <CountrySelect value={countryCode} onChange={setCountryCode} disabled={isLoading} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="auth-phone">Numero di telefono <span className="text-red-500">*</span></Label>
                <Input
                  id="auth-phone"
                  required
                  placeholder={currentCountry.example}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>
          )}

          {status === 'exists' && (
            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-xs font-medium">Sembra che tu sia già registrato. Abbiamo riconosciuto i tuoi dettagli. (Passa al Login)</p>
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
                 Attendere prego...
               </span>
            ) : mode === "login" ? "Accedi" : "Crea account"}
          </Button>
        </form>

        <div className="text-center text-sm text-muted-foreground mt-4">
          {mode === "login" ? (
            <>
              Nuovo qui?{" "}
              <button type="button" className="text-primary hover:underline" onClick={() => setMode("signup")}>
                Crea un account
              </button>
            </>
          ) : (
            <>
              Hai già un account?{" "}
              <button type="button" className="text-primary hover:underline" onClick={() => setMode("login")}>
                Accedi
              </button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
