import { Button } from "@/components/ui/button";
import { Coins, LogOut, User } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";

export function Navbar({ onLogin, onSignup }: { onLogin: () => void; onSignup: () => void }) {
  const { user, isAuthenticated, signOut, isLoading } = useAuth();

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="mx-auto max-w-7xl px-6 mt-4">
        <div className="glass rounded-2xl flex items-center justify-between px-5 py-3">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
            <Coins className="h-6 w-6 text-primary" />
            <span>Aureon<span className="text-primary">Capital</span></span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="/#markets" className="hover:text-foreground transition">Markets</a>
            <a href="/#services" className="hover:text-foreground transition">Services</a>
            <a href="/#about" className="hover:text-foreground transition">About</a>
            <a href="/#contact" className="hover:text-foreground transition">Contact</a>
            {isAuthenticated && (
              <Link
                to="/company"
                activeProps={{ className: "text-primary" }}
                className="hover:text-foreground transition"
              >
                Company
              </Link>
            )}
          </nav>
          <div className="flex items-center gap-2">
            {isLoading ? null : isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-sm text-muted-foreground">
                  {user?.email}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={signOut}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="sr-only">Sign out</span>
                </Button>
              </div>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={onLogin}>
                  Log in
                </Button>
                <Button
                  size="sm"
                  onClick={onSignup}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                >
                  Sign up
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
