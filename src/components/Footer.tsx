import { Coins } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-10">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Coins className="h-4 w-4 text-primary" />
          <span>© {new Date().getFullYear()} Everstone Finance. Tutti i diritti riservati.</span>
        </div>
        <div className="flex gap-6">
          <Link to="/terms" className="hover:text-foreground transition">Termini e Condizioni</Link>
          <Link to="/privacy" className="hover:text-foreground transition">Informativa sulla Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
