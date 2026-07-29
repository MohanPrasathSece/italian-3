import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, AlertCircle, CheckCircle2 } from "lucide-react";
import { CountrySelect, getCountryByCode, validatePhone, formatPhoneForCRM } from "@/components/ui/CountrySelect";

interface ContactProps {
  isEmbedded?: boolean;
}

export function Contact({ isEmbedded }: ContactProps) {
  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState("CH");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  
  const [status, setStatus] = useState<"idle" | "success" | "exists" | "invalid" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("idle");
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setStatus("invalid");
      setErrorMsg("Si prega di compilare tutti i campi obbligatori.");
      return;
    }

    if (!validatePhone(phone, countryCode)) {
      setStatus("invalid");
      const country = getCountryByCode(countryCode);
      setErrorMsg(`Formato numero non valido. Esempio: ${country.example}`);
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: formatPhoneForCRM(phone, countryCode),
          country_name: countryCode.toLowerCase(),
          message: message.trim(),
          source: isEmbedded ? "Logged-in Page" : "Home Page"
        })
      });

      const data = await response.json();
      
      if (response.ok) {
         if (data.status === "already_exists") {
             setStatus("exists");
         } else {
             setStatus("success");
             // Reset form
             setName("");
             setEmail("");
             setPhone("");
             setMessage("");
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
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMsg("Si è verificato un errore di rete. Riprova più tardi.");
    } finally {
      setLoading(false);
    }
  };

  const currentCountry = getCountryByCode(countryCode);

  const formContent = (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5 w-full">
      <div className="space-y-2">
        <Label htmlFor="name">Nome e cognome <span className="text-red-500">*</span></Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Mario Rossi" required disabled={loading} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
        <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required disabled={loading} />
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 space-y-2">
           <Label>Paese <span className="text-red-500">*</span></Label>
           <CountrySelect value={countryCode} onChange={setCountryCode} disabled={loading} />
        </div>
        <div className="flex-1 space-y-2">
           <Label htmlFor="phone">Telefono <span className="text-red-500">*</span></Label>
           <Input 
             id="phone" 
             placeholder={currentCountry.example} 
             value={phone} 
             onChange={(e) => setPhone(e.target.value)} 
             disabled={loading}
             required 
             className="bg-background/50 border-border/50 text-foreground transition-colors hover:bg-background/80 focus:border-primary h-10"
           />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Come possiamo aiutarti? (Opzionale)</Label>
        <Textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={4} placeholder="Parlaci dei tuoi obiettivi..." disabled={loading} />
      </div>

      {status === 'success' && (
        <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 flex items-start gap-3">
           <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
           <p className="text-sm font-medium">Messaggio inviato con successo! Il nostro team ti contatterà entro 24 ore.</p>
        </div>
      )}

      {status === 'exists' && (
        <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-start gap-3">
           <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
           <p className="text-sm font-medium">Sembra che tu ci abbia già contattato. Abbiamo riconosciuto i tuoi dettagli e procederemo con la tua richiesta.</p>
        </div>
      )}

      {(status === 'invalid' || status === 'error') && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 flex items-start gap-3">
           <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
           <p className="text-sm font-medium">{errorMsg}</p>
        </div>
      )}

      <Button type="submit" disabled={loading} className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-all">
        {loading ? (
           <span className="flex items-center gap-2">
             <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
             Invio in corso...
           </span>
        ) : "Invia messaggio"}
      </Button>
    </form>
  );

  if (isEmbedded) {
    return formContent;
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14">
        <div>
          <div className="text-sm font-semibold uppercase tracking-widest text-primary">Contatti</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Parla con un <span className="text-gradient-gold">consulente</span>.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-md">
            Che tu stia valutando la tua prima allocazione o trasferendo una tesoreria, il nostro team risponde entro un giorno lavorativo.
          </p>
          <div className="mt-10 space-y-5">
            {/* Contact details removed as per request */}
          </div>
        </div>
        {formContent}
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="rounded-lg bg-primary/10 p-3">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-medium mt-0.5">{value}</div>
      </div>
    </div>
  );
}
