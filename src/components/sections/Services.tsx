import { Wallet, LineChart, Layers, Lock } from "lucide-react";

const services = [
  {
    icon: Wallet,
    title: "Managed Portfolios",
    desc: "Diversified crypto baskets rebalanced monthly by our research team. From conservative to aggressive risk profiles.",
  },
  {
    icon: LineChart,
    title: "Quant Strategies",
    desc: "Algorithmic long/short and arbitrage strategies with live performance transparency and daily liquidity.",
  },
  {
    icon: Layers,
    title: "Staking & Yield",
    desc: "Earn up to 9.2% APY on ETH, SOL, ADA and stablecoins with slashing insurance included.",
  },
  {
    icon: Lock,
    title: "OTC & Custody",
    desc: "Multi-sig cold storage and dedicated OTC desks for trades above $250,000 with white-glove settlement.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold uppercase tracking-widest text-primary">Services</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Every way to grow your <span className="text-gradient-gold">digital wealth</span>.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Whether you're allocating your first $1,000 or managing a treasury, we have a strategy
            built for you.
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
