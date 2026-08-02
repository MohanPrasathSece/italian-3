import { CheckCircle2 } from "lucide-react";

const points = [
  "Certificazione SOC 2 Type II con audit continui di terze parti",
  "Assicurazione contro i crimini informatici di $500M sugli asset in custodia tramite Lloyd's of London",
  "Autorizzati da FINMA (CH), FCA (UK) e MAS (SG)",
  "Supporto umano 24/7 da specialisti crypto — nessun bot, nessuno script",
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div className="glass rounded-3xl p-10 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="grid grid-cols-2 gap-6 relative">
            <Metric big="12yr" small="Storico" />
            <Metric big="40+" small="Asset supportati" />
            <Metric big="99.99%" small="SLA di uptime" />
            <Metric big="0.75%" small="Commissione fissa" />
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold uppercase tracking-widest text-primary">Chi siamo</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Costruito da veterani di Wall Street & Web3.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Everstone Finance è stata fondata a Zurigo nel 2014 da ex trader di Goldman Sachs e 
            collaboratori principali di Ethereum. Uniamo la disciplina del rischio istituzionale 
            con l'esperienza nativa in ambito crypto.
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
