import { useState } from "react";
import WelcomeScreen from "@/components/onboarding/welcome-screen";
import BuyerFlow from "@/components/onboarding/buyer-flow";
import SellerFlow from "@/components/onboarding/seller-flow";

export default function Onboarding() {
  const [currentFlow, setCurrentFlow] = useState<'welcome' | 'buyer' | 'seller'>('welcome');

  const handleStartOnboarding = (type: 'buyer' | 'seller') => {
    setCurrentFlow(type);
  };

  const handleComplete = () => {
    // Handle completion
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50" data-testid="onboarding-page">
      {currentFlow === 'welcome' && (
        <WelcomeScreen onStartOnboarding={handleStartOnboarding} />
      )}
      
      {currentFlow === 'buyer' && (
        <BuyerFlow onComplete={handleComplete} />
      )}
      
      {currentFlow === 'seller' && (
        <SellerFlow onComplete={handleComplete} />
      )}
    </div>
  );
}
