import { TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react";

const assets = [
  { symbol: "BTC", name: "Bitcoin", price: "$71,284", change: "+2.4%", up: true, cap: "$1.4T" },
  { symbol: "ETH", name: "Ethereum", price: "$3,842", change: "+1.8%", up: true, cap: "$462B" },
  { symbol: "SOL", name: "Solana", price: "$184.20", change: "+4.1%", up: true, cap: "$84B" },
  { symbol: "XRP", name: "XRP", price: "$0.58", change: "-0.6%", up: false, cap: "$32B" },
  { symbol: "ADA", name: "Cardano", price: "$0.47", change: "+0.9%", up: true, cap: "$16B" },
  { symbol: "AVAX", name: "Avalanche", price: "$38.90", change: "+3.2%", up: true, cap: "$15B" },
];

export function Markets() {
  return (
    <section id="markets" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-sm font-semibold uppercase tracking-widest text-primary">Mercati</div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold">
          Istantanea del mercato in tempo reale.
        </h2>
        <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
          Prezzi, capitalizzazione di mercato e variazioni nelle 24h per gli asset disponibili nei portafogli Everstone Finance.
        </p>

        <div className="mt-12 glass rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border/60 text-sm text-muted-foreground">
                  <th className="px-6 py-4 font-medium">Asset</th>
                  <th className="px-6 py-4 font-medium">Prezzo</th>
                  <th className="px-6 py-4 font-medium">Variazione 24h</th>
                  <th className="px-6 py-4 font-medium">Capitalizzazione</th>
                  <th className="px-6 py-4 font-medium hidden sm:table-cell">Azioni</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {assets.map((a) => (
                  <tr key={a.symbol} className="border-b border-border/40 last:border-0 hover:bg-white/5 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-xs">
                          {a.symbol.slice(0, 2)}
                        </div>
                        <div>
                          <div className="font-semibold">{a.name}</div>
                          <div className="text-xs text-muted-foreground">{a.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-display font-medium">{a.price}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 font-medium ${a.up ? "text-accent" : "text-destructive"}`}>
                        {a.up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                        {a.change}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{a.cap}</td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <button className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition text-sm font-medium">
                        Vedi <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
