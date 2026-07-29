import { Wallet, LineChart, Layers, Lock } from "lucide-react";

const services = [
  {
    icon: Wallet,
    title: "Portafogli Gestiti",
    desc: "Panieri crypto diversificati ribilanciati mensilmente dal nostro team di ricerca. Dai profili di rischio conservativi a quelli aggressivi.",
  },
  {
    icon: LineChart,
    title: "Strategie Quantitative",
    desc: "Strategie algoritmiche long/short e di arbitraggio con trasparenza delle performance in tempo reale e liquidità giornaliera.",
  },
  {
    icon: Layers,
    title: "Staking & Rendimento",
    desc: "Guadagna fino al 9.2% APY su ETH, SOL, ADA e stablecoin con assicurazione contro lo slashing inclusa.",
  },
  {
    icon: Lock,
    title: "OTC & Custodia",
    desc: "Cold storage multi-firma e banchi OTC dedicati per operazioni superiori a $250,000 con settlement di altissimo livello.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold uppercase tracking-widest text-primary">Servizi</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Ogni modo per far crescere la tua <span className="text-gradient-gold">ricchezza digitale</span>.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Che tu stia allocando i tuoi primi $1.000 o gestendo una tesoreria, abbiamo una strategia
            pensata per te.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="glass rounded-2xl p-6 hover:border-primary/50 transition group"
            >
              <div className="rounded-xl bg-primary/10 w-12 h-12 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition">
                <s.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
