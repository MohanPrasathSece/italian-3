import { CheckCircle2 } from "lucide-react";

const points = [
  "SOC 2 Type II certified with continuous third-party audits",
  "$500M crime insurance on custodied assets via Lloyd's of London",
  "Licensed under FINMA (CH), FCA (UK) and MAS (SG)",
  "24/7 human support from crypto specialists — no bots, no scripts",
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div className="glass rounded-3xl p-10 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="grid grid-cols-2 gap-6 relative">
            <Metric big="12yr" small="Track record" />
            <Metric big="40+" small="Assets supported" />
            <Metric big="99.99%" small="Uptime SLA" />
            <Metric big="0.75%" small="Flat annual fee" />
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold uppercase tracking-widest text-primary">About us</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Built by veterans of Wall Street & Web3.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Aureon Capital was founded in Zurich in 2014 by former Goldman Sachs traders and
            Ethereum core contributors. We combine institutional risk discipline with native
            crypto expertise.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground/90">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Metric({ big, small }: { big: string; small: string }) {
  return (
    <div>
      <div className="text-4xl font-display font-bold text-gradient-gold">{big}</div>
      <div className="mt-1 text-sm text-muted-foreground">{small}</div>
    </div>
  );
}
