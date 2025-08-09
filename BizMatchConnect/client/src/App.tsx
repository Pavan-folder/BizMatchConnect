import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Onboarding from "@/pages/onboarding";
import Dashboard from "@/pages/dashboard";
import BuyerProfiles from "@/pages/buyer-profiles";
import DealFlow from "@/pages/deal-flow";
import Navbar from "@/components/layout/navbar";
import { useLocation } from "wouter";

function Router() {
  const [location] = useLocation();
  const isOnboarding = location === "/" || location === "/onboarding";

  return (
    <div className="min-h-screen bg-neutral">
      {!isOnboarding && <Navbar />}
      <Switch>
        <Route path="/" component={Onboarding} />
        <Route path="/onboarding" component={Onboarding} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/buyer-profiles" component={BuyerProfiles} />
        <Route path="/deal-flow" component={DealFlow} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
