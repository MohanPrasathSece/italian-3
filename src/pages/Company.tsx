import { Contact } from "@/components/sections/Contact";
import { Shield, TrendingUp, Cpu, Lock, Wallet, BarChart3, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import { TradingChartAnimation } from "@/components/ui/TradingChartAnimation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Company() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div {...fadeInUp}>
          <div className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
            Esperienza Cliente
          </div>
          <h1 className="text-4xl md:text-5xl font-bold max-w-4xl mb-6 text-foreground">
            Fai crescere e proteggi la tua <span className="text-gradient-gold">Ricchezza Digitale.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-16">
            Comprendere le basi delle criptovalute e come sfruttiamo la tecnologia di livello istituzionale per migliorare i tuoi investimenti in modo sicuro.
          </p>
        </motion.div>

        {/* Section 1: How we improve investment amount */}
        <motion.section className="mb-24" {...fadeInUp}>
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-10">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="text-primary w-8 h-8" />
                <h2 className="text-3xl font-bold">Fai crescere il tuo investimento</h2>
              </div>
              <p className="text-muted-foreground max-w-xl">
                Impieghiamo un'avanzata analisi di mercato tramite intelligenza artificiale e strategie di diversificazione del portafoglio per massimizzare i tuoi rendimenti mentre navighiamo nei trend del mercato degli investimenti in crypto.
              </p>
            </div>
            <div className="flex-1 w-full max-w-lg">
              <TradingChartAnimation />
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div whileHover={{ y: -10 }} className="glass rounded-2xl p-6">
              <Cpu className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-3">Analisi di mercato con IA</h3>
              <p className="text-sm text-muted-foreground">
                I nostri modelli IA proprietari analizzano le basi del trading e i complessi trend di mercato in tempo reale, eseguendo operazioni con precisione.
              </p>
            </motion.div>
            <motion.div whileHover={{ y: -10 }} className="glass rounded-2xl p-6">
              <BarChart3 className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-3">Diversificazione del portafoglio</h3>
              <p className="text-sm text-muted-foreground">
                Distribuiamo gli investimenti su vari asset digitali e protocolli blockchain per ottimizzare i rendimenti corretti per il rischio.
              </p>
            </motion.div>
            <motion.div whileHover={{ y: -10 }} className="glass rounded-2xl p-6 bg-gradient-to-br from-primary/10 to-transparent">
              <TrendingUp className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-3">Investimenti Crypto</h3>
              <p className="text-sm text-muted-foreground">
                Accedi a strategie di investimento in criptovalute di livello istituzionale precedentemente inaccessibili agli investitori comuni.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Section 2: How safe and secure */}
        <motion.section className="mb-24" {...fadeInUp}>
          <div className="flex items-center gap-3 mb-8">
            <Shield className="text-primary w-8 h-8" />
            <h2 className="text-3xl font-bold">Sicuro e Protetto</h2>
          </div>
          <p className="text-muted-foreground mb-10 max-w-3xl">
            Sicurezza e Gestione del Rischio sono al centro delle nostre operazioni. Utilizziamo crittografia all'avanguardia per garantire che i tuoi asset siano protetti.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Lock className="w-32 h-32 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 relative z-10">Gestione del Rischio</h3>
              <ul className="space-y-4 relative z-10">
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Monitoraggio continuo della volatilità del mercato e dei limiti di esposizione.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Rigorosa conformità ai quadri normativi e ai requisiti di capitale.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Esecuzione algoritmica degli stop-loss per proteggere dal rischio di ribasso.</p>
                </li>
              </ul>
            </div>

            <div className="glass rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Wallet className="w-32 h-32 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 relative z-10">Sicurezza degli Asset</h3>
              <ul className="space-y-4 relative z-10">
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Cold storage multi-firma che utilizza la sicurezza nativa della blockchain.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Assicurazione completa contro i crimini di 500M$ tramite i principali fornitori del settore.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Crittografia di livello militare per tutti i dati utente e le firme delle transazioni.</p>
                </li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Section 3: FAQ & Contact */}
        <motion.section className="mb-12" {...fadeInUp}>
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <HelpCircle className="text-primary w-8 h-8" />
                  <h2 className="text-3xl font-bold">Domande Frequenti</h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1" className="border-border/50">
                    <AccordionTrigger className="text-left font-semibold">Quali sono le basi delle criptovalute?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Le criptovalute sono denaro digitale che utilizza la crittografia per proteggere le transazioni. A differenza della tradizionale moneta fiat, operano su reti decentralizzate basate sulla tecnologia blockchain.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2" className="border-border/50">
                    <AccordionTrigger className="text-left font-semibold">In che modo la blockchain protegge i miei asset?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Una blockchain è un registro distribuito. Poiché i dati sono archiviati su migliaia di computer a livello globale, è quasi impossibile per attori malintenzionati alterare la registrazione dei tuoi asset digitali.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3" className="border-border/50">
                    <AccordionTrigger className="text-left font-semibold">Cosa sono gli asset digitali?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Gli asset digitali includono criptovalute, stablecoin e asset del mondo reale tokenizzati. Sono archiviati digitalmente e possono essere trasferiti globalmente in pochi secondi.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4" className="border-border/50">
                    <AccordionTrigger className="text-left font-semibold">Quali sono le basi del trading di crypto?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Il trading di crypto comporta la speculazione sui movimenti dei prezzi. Noi lo automatizziamo utilizzando l'IA, concentrandoci sull'acquisto di asset sottovalutati e sulla vendita quando i trend di mercato indicano un picco.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              <div>
                 <div className="glass rounded-3xl p-8 relative">
                   <h3 className="text-2xl font-bold mb-6">Hai bisogno di ulteriore assistenza?</h3>
                   <Contact isEmbedded={true} />
                 </div>
              </div>
           </div>
        </motion.section>
      </div>
    </div>
  );
}
