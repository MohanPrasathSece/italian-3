import { Hero } from "@/components/sections/Hero";
import { Markets } from "@/components/sections/Markets";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export default function Home({ onSignup }: { onSignup: () => void }) {
  return (
    <div className="min-h-screen">
      <main>
        <Hero onSignup={onSignup} />
        <Markets />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
