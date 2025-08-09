import { Rocket, Bus, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface WelcomeScreenProps {
  onStartOnboarding: (type: 'buyer' | 'seller') => void;
}

export default function WelcomeScreen({ onStartOnboarding }: WelcomeScreenProps) {
  return (
    <section className="min-h-screen flex items-center justify-center px-4" data-testid="welcome-screen">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Rocket className="text-white text-2xl" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" data-testid="text-main-heading">
            Welcome to DealMatch
          </h1>
          <p className="text-xl text-gray-600 mb-8" data-testid="text-subtitle">
            The modern way to connect buyers and sellers for business acquisitions
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card 
            className="cursor-pointer transition-all hover:shadow-xl hover:border-primary group"
            onClick={() => onStartOnboarding('buyer')}
            data-testid="card-buyer-onboarding"
          >
            <CardContent className="pt-8">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Bus className="text-primary text-xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3" data-testid="text-buyer-title">I'm a Buyer</h3>
              <p className="text-gray-600 mb-6" data-testid="text-buyer-description">
                Looking to acquire established businesses and grow my portfolio
              </p>
              <Button 
                className="w-full gradient-primary text-white font-semibold hover:shadow-lg transition-all"
                data-testid="button-start-buyer"
              >
                Get Started as Buyer
              </Button>
            </CardContent>
          </Card>
          
          <Card 
            className="cursor-pointer transition-all hover:shadow-xl hover:border-success group"
            onClick={() => onStartOnboarding('seller')}
            data-testid="card-seller-onboarding"
          >
            <CardContent className="pt-8">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                <Store className="text-success text-xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3" data-testid="text-seller-title">I'm a Seller</h3>
              <p className="text-gray-600 mb-6" data-testid="text-seller-description">
                Ready to sell my business to qualified buyers
              </p>
              <Button 
                className="w-full bg-success text-white font-semibold hover:bg-green-700 transition-colors"
                data-testid="button-start-seller"
              >
                Get Started as Seller
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
