import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, TrendingUp } from "lucide-react";
import heroImg from "@/assets/hero-crypto.jpg";

const ticker = [
  { s: "BTC", p: "$71,284", c: "+2.4%", up: true },
  { s: "ETH", p: "$3,842", c: "+1.8%", up: true },
  { s: "SOL", p: "$184.20", c: "+4.1%", up: true },
  { s: "XRP", p: "$0.58", c: "-0.6%", up: false },
  { s: "ADA", p: "$0.47", c: "+0.9%", up: true },
  { s: "AVAX", p: "$38.90", c: "+3.2%", up: true },
  { s: "DOT", p: "$7.14", c: "-1.1%", up: false },
  { s: "LINK", p: "$16.72", c: "+2.0%", up: true },
];

export function Hero({ onSignup }: { onSignup: () => void }) {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground mb-6">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            Regolamentato · Custodia assicurata · $2B+ AUM
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
            Investimenti in <span className="text-gradient-gold">crypto</span> di livello istituzionale.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-lg">
            Everstone Finance ti offre portafogli gestiti, staking e strategie quantitative
            su oltre 40 asset digitali — con la sicurezza di una banca svizzera.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onClick={onSignup} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold glow-gold">
              Apri un conto <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#services">Esplora le strategie</a>
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <Stat value="$2.1B" label="Asset gestiti" />
            <Stat value="180k+" label="Investitori" />
            <Stat value="18.4%" label="Rendimento annuo medio" />
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-8 bg-primary/10 blur-3xl rounded-full" />
          <img
            src={heroImg}
            alt="Bitcoin with rising market chart"
            width={1600}
            height={1000}
            className="relative rounded-2xl border border-border shadow-2xl animate-float"
          />
          <div className="glass absolute -bottom-6 -left-6 rounded-xl p-4 flex items-center gap-3 shadow-xl">
            <div className="rounded-lg bg-accent/20 p-2">
              <TrendingUp className="h-5 w-5 text-accent" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Portafoglio 30g</div>
              <div className="font-display font-bold text-lg text-accent">+12.84%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="mt-20 border-y border-border/50 py-4 overflow-hidden">
        <div className="flex animate-ticker whitespace-nowrap">
          {[...ticker, ...ticker].map((t, i) => (
            <div key={i} className="flex items-center gap-3 px-8 text-sm">
              <span className="font-display font-bold">{t.s}</span>
              <span className="text-muted-foreground">{t.p}</span>
              <span className={t.up ? "text-accent" : "text-destructive"}>{t.c}</span>
              <span className="text-border">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display font-bold text-2xl">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
