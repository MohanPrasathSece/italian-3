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
            Client Experience
          </div>
          <h1 className="text-4xl md:text-5xl font-bold max-w-4xl mb-6 text-foreground">
            Growing and securing your <span className="text-gradient-gold">Digital Wealth.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-16">
            Understanding cryptocurrency basics and how we leverage institutional-grade technology to improve your investment amount safely.
          </p>
        </motion.div>

        {/* Section 1: How we improve investment amount */}
        <motion.section className="mb-24" {...fadeInUp}>
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-10">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="text-primary w-8 h-8" />
                <h2 className="text-3xl font-bold">Growing Your Investment</h2>
              </div>
              <p className="text-muted-foreground max-w-xl">
                We employ advanced AI market analysis and portfolio diversification strategies to maximize your returns while navigating market trends in crypto investing.
              </p>
            </div>
            <div className="flex-1 w-full max-w-lg">
              <TradingChartAnimation />
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div whileHover={{ y: -10 }} className="glass rounded-2xl p-6">
              <Cpu className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-3">AI Market Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Our proprietary AI models analyze trading basics and complex market trends in real-time, executing trades with precision.
              </p>
            </motion.div>
            <motion.div whileHover={{ y: -10 }} className="glass rounded-2xl p-6">
              <BarChart3 className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-3">Portfolio Diversification</h3>
              <p className="text-sm text-muted-foreground">
                We spread investments across various digital assets and blockchain protocols to optimize risk-adjusted returns.
              </p>
            </motion.div>
            <motion.div whileHover={{ y: -10 }} className="glass rounded-2xl p-6 bg-gradient-to-br from-primary/10 to-transparent">
              <TrendingUp className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-3">Crypto Investing</h3>
              <p className="text-sm text-muted-foreground">
                Access institutional-grade cryptocurrency investment strategies previously unavailable to everyday investors.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Section 2: How safe and secure */}
        <motion.section className="mb-24" {...fadeInUp}>
          <div className="flex items-center gap-3 mb-8">
            <Shield className="text-primary w-8 h-8" />
            <h2 className="text-3xl font-bold">Safe and Secure</h2>
          </div>
          <p className="text-muted-foreground mb-10 max-w-3xl">
            Security and Risk Management are at the core of our operations. We use state-of-the-art cryptography to ensure your assets are protected.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Lock className="w-32 h-32 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 relative z-10">Risk Management</h3>
              <ul className="space-y-4 relative z-10">
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Continuous monitoring of market volatility and exposure limits.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Strict compliance with regulatory frameworks and capital requirements.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Algorithmic stop-loss execution to protect downside risk.</p>
                </li>
              </ul>
            </div>

            <div className="glass rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Wallet className="w-32 h-32 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 relative z-10">Asset Security</h3>
              <ul className="space-y-4 relative z-10">
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Multi-signature cold storage utilizing the blockchain's native security.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">$500M comprehensive crime insurance via industry-leading providers.</p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">Military-grade encryption for all user data and transaction signatures.</p>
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
                  <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1" className="border-border/50">
                    <AccordionTrigger className="text-left font-semibold">What are the cryptocurrency basics?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Cryptocurrency is digital money that uses cryptography to secure transactions. Unlike traditional fiat money, it operates on decentralized networks based on blockchain technology.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2" className="border-border/50">
                    <AccordionTrigger className="text-left font-semibold">How does the blockchain secure my assets?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      A blockchain is a distributed ledger. Because data is stored across thousands of computers globally, it is nearly impossible for malicious actors to alter the record of your digital assets.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3" className="border-border/50">
                    <AccordionTrigger className="text-left font-semibold">What are digital assets?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Digital assets include cryptocurrencies, stablecoins, and tokenized real-world assets. They are stored digitally and can be transferred globally in seconds.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4" className="border-border/50">
                    <AccordionTrigger className="text-left font-semibold">What are the basics of crypto trading?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Crypto trading involves speculating on price movements. We automate this using AI, focusing on buying undervalued assets and selling when market trends indicate a peak.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              <div>
                 <div className="glass rounded-3xl p-8 relative">
                   <h3 className="text-2xl font-bold mb-6">Need more assistance?</h3>
                   <Contact isEmbedded={true} />
                 </div>
              </div>
           </div>
        </motion.section>
      </div>
    </div>
  );
}
