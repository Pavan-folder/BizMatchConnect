import { Heart, X, MapPin, DollarSign, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BuyerProfile {
  id: string;
  firstName: string;
  lastName: string;
  title: string;
  company: string;
  location: string;
  profileImage: string;
  backgroundImage: string;
  budgetMin: number;
  budgetMax: number;
  industries: string[];
  experience: number;
  dealsCompleted: number;
  bio: string;
  averageDealSize: number;
  responseTime: string;
  verified: boolean;
}

interface BuyerCardProps {
  buyer: BuyerProfile;
  onPass: () => void;
  onViewProfile: () => void;
  style?: React.CSSProperties;
}

const formatCurrency = (amount: number) => {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M`;
  }
  return `$${(amount / 1000).toFixed(0)}K`;
};

export default function BuyerCard({ buyer, onPass, onViewProfile, style }: BuyerCardProps) {
  return (
    <Card 
      className="buyer-card surface-elevated rounded-2xl shadow-xl overflow-hidden relative z-30 w-full max-w-md mx-auto border-border/50 backdrop-blur-sm"
      style={style}
      data-testid={`card-buyer-${buyer.id}`}
    >
      <div className="relative">
        <img 
          src={buyer.backgroundImage} 
          alt="Professional background" 
          className="w-full h-32 object-cover" 
          data-testid={`img-buyer-background-${buyer.id}`}
        />
        <div className="absolute top-4 right-4">
          {buyer.verified && (
            <Badge className="card-glass text-foreground border-border/20 shadow-sm" data-testid={`badge-verified-${buyer.id}`}>
              <CheckCircle className="w-3 h-3 text-success mr-1" />
              Verified
            </Badge>
          )}
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-start space-x-4 mb-6">
          <img 
            src={buyer.profileImage} 
            alt={`${buyer.firstName} ${buyer.lastName} profile`} 
            className="w-16 h-16 rounded-xl object-cover" 
            data-testid={`img-buyer-profile-${buyer.id}`}
          />
          <div className="flex-1">
            <h3 className="text-xl font-bold text-foreground" data-testid={`text-buyer-name-${buyer.id}`}>
              {buyer.firstName} {buyer.lastName}
            </h3>
            <p className="text-muted-foreground font-medium" data-testid={`text-buyer-title-${buyer.id}`}>
              {buyer.title}, {buyer.company}
            </p>
            <div className="flex items-center mt-2">
              <MapPin className="w-4 h-4 text-muted-foreground mr-1" />
              <span className="text-sm text-muted-foreground font-medium" data-testid={`text-buyer-location-${buyer.id}`}>
                {buyer.location}
              </span>
            </div>
          </div>
        </div>

        {/* Key Info Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          <Badge variant="secondary" className="px-3 py-1 bg-primary/10 text-primary border border-primary/20" data-testid={`badge-budget-${buyer.id}`}>
            <DollarSign className="w-3 h-3 mr-1" />
            {formatCurrency(buyer.budgetMin)} - {formatCurrency(buyer.budgetMax)}
          </Badge>
          <Badge variant="secondary" className="px-3 py-1 bg-success/10 text-success border border-success/20" data-testid={`badge-industry-${buyer.id}`}>
            {buyer.industries[0]}
          </Badge>
          <Badge variant="secondary" className="px-3 py-1 bg-premium/10 text-premium border border-premium/20" data-testid={`badge-deals-${buyer.id}`}>
            {buyer.dealsCompleted}+ Deals
          </Badge>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6 text-center">
          <div className="p-3 rounded-xl bg-muted/20 border border-border/30">
            <div className="text-lg font-bold text-foreground" data-testid={`text-buyer-experience-${buyer.id}`}>
              {buyer.experience} Years
            </div>
            <div className="text-xs text-muted-foreground font-medium">Experience</div>
          </div>
          <div className="p-3 rounded-xl bg-muted/20 border border-border/30">
            <div className="text-lg font-bold text-foreground" data-testid={`text-buyer-avg-deal-${buyer.id}`}>
              {formatCurrency(buyer.averageDealSize)}
            </div>
            <div className="text-xs text-muted-foreground font-medium">Avg Deal</div>
          </div>
          <div className="p-3 rounded-xl bg-muted/20 border border-border/30">
            <div className="text-lg font-bold text-foreground" data-testid={`text-buyer-response-${buyer.id}`}>
              {buyer.responseTime}
            </div>
            <div className="text-xs text-muted-foreground font-medium">Response</div>
          </div>
        </div>

        {/* Bio Snippet */}
        <p className="text-sm text-muted-foreground mb-6 line-clamp-3 font-medium" data-testid={`text-buyer-bio-${buyer.id}`}>
          {buyer.bio}
        </p>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button 
            variant="outline"
            className="flex-1 bg-muted/50 hover:bg-muted border-border/30 text-muted-foreground hover:text-foreground interactive-scale"
            onClick={onPass}
            data-testid={`button-pass-${buyer.id}`}
          >
            <X className="w-4 h-4 mr-2" />
            Pass
          </Button>
          <Button 
            className="flex-1 gradient-primary text-white border-0 shadow-lg hover:shadow-xl interactive-scale"
            onClick={onViewProfile}
            data-testid={`button-view-profile-${buyer.id}`}
          >
            <Heart className="w-4 h-4 mr-2" />
            View Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
