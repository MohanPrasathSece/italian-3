import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/company")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Company — Aureon Capital" },
      { name: "description", content: "Inside Aureon Capital: our leadership, investment thesis, compliance, and global footprint." },
      { property: "og:title", content: "Company — Aureon Capital" },
      { property: "og:description", content: "Inside Aureon Capital: our leadership, investment thesis, compliance, and global footprint." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CompanyPage,
});

const milestones = [
  { year: "2014", title: "Founded in Zurich", desc: "Started by ex-Goldman and Ethereum core contributors to bring institutional risk discipline to crypto." },
  { year: "2017", title: "First regulated crypto fund", desc: "Launched a FINMA-registered crypto asset fund with segregated custody." },
  { year: "2019", title: "Staking infrastructure", desc: "Built validator infrastructure across Ethereum, Solana, and Cosmos for clients." },
  { year: "2022", title: "$2B AUM milestone", desc: "Surpassed $2B in assets under management across 180,000+ investors." },
  { year: "2025", title: "Global expansion", desc: "Opened offices in Singapore, London, and Dubai; MAS and FCA licenses obtained." },
];

const team = [
  { name: "Dr. Elena Roth", role: "Chief Executive Officer", bio: "Former Goldman Sachs partner; led European digital assets strategy." },
  { name: "Marcus Chen", role: "Chief Investment Officer", bio: "Quant veteran from Two Sigma; built Aureon’s systematic strategies." },
  { name: "Sarah Okafor", role: "Head of Custody", bio: "Led institutional custody at Coinbase; architect of Aureon’s cold-storage framework." },
  { name: "David Kowalski", role: "Head of Compliance", desc: "Ex-FinCEN advisor; built the firm’s AML and travel-rule programs." },
];

const offices = [
  { city: "Zurich", country: "Switzerland", role: "Global headquarters" },
  { city: "London", country: "UK", role: "Institutional sales" },
  { city: "Singapore", country: "Singapore", role: "APAC operations" },
  { city: "Dubai", country: "UAE", role: "MENA expansion" },
];

function CompanyPage() {
  return (
    <div className="min-h-screen">
      <div className="pt-40 pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-sm font-semibold uppercase tracking-widest text-primary">Members access</div>
          <h1 className="mt-4 text-5xl md:text-6xl font-bold max-w-4xl">
            A complete view of <span className="text-gradient-gold">Aureon Capital.</span>
          </h1>
          <p className="mt-6 text-xl text-muted-foreground max-w-2xl">
            Governance, investment philosophy, and the infrastructure behind our regulated crypto products.
          </p>

          {/* Investment thesis */}
          <section className="mt-20">
            <h2 className="text-3xl font-bold mb-8">Investment thesis</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <ThesisCard
                title="Macro-driven allocation"
                desc="We combine on-chain flows, macro indicators, and derivatives positioning to size risk across cycles."
              />
              <ThesisCard
                title="Security-first custody"
                desc="Assets are held in geographically distributed, multi-signature cold storage with $500M crime insurance."
              />
              <ThesisCard
                title="Yield without gimmicks"
                desc="Staking and basis strategies generate yield from protocol economics, not unsustainable leverage."
              />
            </div>
          </section>

          {/* Milestones */}
          <section className="mt-24">
            <h2 className="text-3xl font-bold mb-10">Our history</h2>
            <div className="relative border-l border-border/60 ml-4 md:ml-6 space-y-10">
              {milestones.map((m) => (
                <div key={m.year} className="pl-8 md:pl-12 relative">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary" />
                  <div className="text-sm font-semibold text-primary">{m.year}</div>
                  <h3 className="text-xl font-bold mt-1">{m.title}</h3>
                  <p className="mt-2 text-muted-foreground">{m.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Leadership */}
          <section className="mt-24">
            <h2 className="text-3xl font-bold mb-10">Leadership</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {team.map((t) => (
                <div key={t.name} className="glass rounded-2xl p-6">
                  <div className="text-lg font-bold">{t.name}</div>
                  <div className="text-sm text-primary font-semibold">{t.role}</div>
                  <p className="mt-3 text-muted-foreground text-sm">{(t as any).bio ?? (t as any).desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Global offices */}
          <section className="mt-24">
            <h2 className="text-3xl font-bold mb-10">Global offices</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {offices.map((o) => (
                <div key={o.city} className="glass rounded-2xl p-6 text-center">
                  <div className="text-2xl font-display font-bold">{o.city}</div>
                  <div className="text-sm text-muted-foreground">{o.country}</div>
                  <div className="mt-2 text-xs uppercase tracking-wider text-primary">{o.role}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Compliance */}
          <section className="mt-24 glass rounded-3xl p-10">
            <h2 className="text-3xl font-bold mb-6">Regulatory & compliance</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-3">Licenses</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>FINMA — Swiss collective assets scheme license</li>
                  <li>FCA — UK cryptoasset registration</li>
                  <li>MAS — Singapore payment services license</li>
                  <li>VARA — Dubai virtual asset service provider</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Standards</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>SOC 2 Type II certified</li>
                  <li>ISO 27001 information security management</li>
                  <li>$500M crime insurance via Lloyd’s of London</li>
                  <li>Annual independent audit by Deloitte</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function ThesisCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-3 text-muted-foreground text-sm">{desc}</p>
    </div>
  );
}
