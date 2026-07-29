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
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    if (!validatePhone(phone, countryCode)) {
      setStatus("invalid");
      const country = getCountryByCode(countryCode);
      setErrorMsg(`Invalid phone format. Example: ${country.example}`);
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
             setErrorMsg("We couldn't process your enquiry with the information provided. Please review your details and try again.");
         } else {
             setStatus("error");
             setErrorMsg("An unexpected error occurred. Please try again later.");
         }
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMsg("A network error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const currentCountry = getCountryByCode(countryCode);

  const formContent = (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5 w-full">
      <div className="space-y-2">
        <Label htmlFor="name">Full name <span className="text-red-500">*</span></Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" required disabled={loading} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
        <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required disabled={loading} />
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-1 space-y-2">
           <Label>Country <span className="text-red-500">*</span></Label>
           <CountrySelect value={countryCode} onChange={setCountryCode} disabled={loading} />
        </div>
        <div className="col-span-2 space-y-2">
           <Label htmlFor="phone">Phone <span className="text-red-500">*</span></Label>
           <div className="flex">
             <div className="flex items-center px-3 border border-r-0 border-border/50 bg-background/50 rounded-l-md text-muted-foreground text-sm">
                +{currentCountry.dialCode}
             </div>
             <Input 
                id="phone" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                placeholder={currentCountry.example.replace(`+${currentCountry.dialCode}`, '')} 
                className="rounded-l-none"
                required 
                disabled={loading} 
             />
           </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">How can we help? (Optional)</Label>
        <Textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={4} placeholder="Tell us about your goals..." disabled={loading} />
      </div>

      {status === 'success' && (
        <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 flex items-start gap-3">
           <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
           <p className="text-sm font-medium">Message sent successfully! Our team will reach out within 24 hours.</p>
        </div>
      )}

      {status === 'exists' && (
        <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-start gap-3">
           <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
           <p className="text-sm font-medium">It looks like you've already contacted us. We've recognized your details and will continue with your request.</p>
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
             Sending...
           </span>
        ) : "Send message"}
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
          <div className="text-sm font-semibold uppercase tracking-widest text-primary">Contact</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Talk to an <span className="text-gradient-gold">advisor</span>.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-md">
            Whether you're exploring your first allocation or moving a treasury, our team responds
            within a business day.
          </p>
          <div className="mt-10 space-y-5">
            <ContactRow icon={Mail} label="Email" value="advisors@aureoncapital.com" />
            <ContactRow icon={Phone} label="Phone" value="+41 44 555 0198" />
            <ContactRow icon={MapPin} label="Headquarters" value="Bahnhofstrasse 21, Zurich" />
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
