import { Button } from "@/components/ui/button";
import { Coins, LogOut, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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
                className="hover:text-foreground transition text-primary"
              >
                Company
              </Link>
            )}
          </nav>
          <div className="flex items-center gap-2">
            {isLoading ? null : isAuthenticated ? (
              <div className="flex items-center gap-3">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span className="hidden sm:inline text-sm text-muted-foreground">
                        {user?.email}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Profile Settings</DropdownMenuItem>
                    <DropdownMenuItem>Security</DropdownMenuItem>
                    <DropdownMenuItem>Billing</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={signOut} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">Account</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Welcome to Aureon</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogin} className="cursor-pointer">
                    Log in
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={onSignup} className="cursor-pointer font-semibold text-primary">
                    Sign up
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer">Help Center</DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">Contact Support</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
