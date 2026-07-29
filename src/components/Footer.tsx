import { Coins } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-10">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Coins className="h-4 w-4 text-primary" />
          <span>© {new Date().getFullYear()} Aureon Capital AG. All rights reserved.</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground transition">Terms</a>
          <a href="#" className="hover:text-foreground transition">Privacy</a>
          <a href="#" className="hover:text-foreground transition">Disclosures</a>
        </div>
      </div>
    </footer>
  );
}
