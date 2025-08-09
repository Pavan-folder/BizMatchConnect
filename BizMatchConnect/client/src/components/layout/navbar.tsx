import { Bell, ChevronDown, Handshake } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/buyer-profiles", label: "Matches" },
    { href: "/deal-flow", label: "Deals" },
    { href: "#", label: "Messages" },
  ];

  return (
    <nav className="surface-elevated sticky top-0 z-50 backdrop-blur-lg bg-white/80" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Navigation */}
          <div className="flex items-center space-x-8">
            <Link href="/dashboard" data-testid="link-logo">
              <div className="flex items-center space-x-3 cursor-pointer interactive-scale group">
                <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Handshake className="text-white text-lg" />
                </div>
                <span className="text-xl font-bold text-gradient">DealMatch</span>
              </div>
            </Link>
            
            <div className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  data-testid={`link-nav-${item.label.toLowerCase()}`}
                >
                  <span
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      location === item.href
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-3">
            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative hover:bg-muted/50 rounded-xl" data-testid="button-notifications">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-warning to-orange-500 rounded-full text-xs text-white flex items-center justify-center font-bold shadow-lg">
                3
              </span>
            </Button>

            {/* Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-3 hover:bg-muted/50 rounded-xl px-3 py-2" data-testid="button-profile-menu">
                  <Avatar className="w-9 h-9 ring-2 ring-primary/10">
                    <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" />
                    <AvatarFallback className="bg-gradient-to-br from-primary to-info text-white font-semibold">MC</AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block text-left">
                    <div className="text-sm font-semibold text-foreground">Michael Chen</div>
                    <div className="text-xs text-muted-foreground">Seller</div>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 p-2 shadow-xl border-0 bg-white/95 backdrop-blur-lg">
                <div className="px-3 py-2 border-b border-border/50 mb-2">
                  <div className="font-semibold text-foreground">Michael Chen</div>
                  <div className="text-sm text-muted-foreground">michael@techflow.com</div>
                </div>
                <DropdownMenuItem className="rounded-lg hover:bg-muted/50" data-testid="menu-item-profile">
                  Profile Settings
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-lg hover:bg-muted/50" data-testid="menu-item-preferences">
                  Preferences
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-lg hover:bg-muted/50" data-testid="menu-item-billing">
                  Billing
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-2" />
                <DropdownMenuItem className="rounded-lg hover:bg-muted/50" data-testid="menu-item-support">
                  Support
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-lg hover:bg-destructive/10 text-destructive" data-testid="menu-item-logout">
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
