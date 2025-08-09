import { X, MapPin, CheckCircle, Phone, Calendar, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
  dealStructure?: {
    cashComponent: string;
    sellerFinancing: string;
    transitionSupport: string;
  };
  recentTransactions?: Array<{
    name: string;
    type: string;
    amount: number;
    year: number;
  }>;
}

interface ExpandedBuyerProfileProps {
  buyer: BuyerProfile;
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
  onPass: () => void;
}

const formatCurrency = (amount: number) => {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M`;
  }
  return `$${(amount / 1000).toFixed(0)}K`;
};

export default function ExpandedBuyerProfile({ 
  buyer, 
  isOpen, 
  onClose, 
  onAccept, 
  onPass 
}: ExpandedBuyerProfileProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto" data-testid="modal-expanded-profile">
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl max-h-screen overflow-y-auto">
          {/* Header */}
          <div className="relative">
            <img 
              src={buyer.backgroundImage} 
              alt="Professional background" 
              className="w-full h-48 object-cover" 
              data-testid="img-expanded-background"
            />
            <Button 
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 w-10 h-10 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100"
              onClick={onClose}
              data-testid="button-close-profile"
            >
              <X className="h-4 w-4 text-gray-700" />
            </Button>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
              <div className="flex items-end space-x-4">
                <img 
                  src={buyer.profileImage} 
                  alt={`${buyer.firstName} ${buyer.lastName} detailed profile`} 
                  className="w-20 h-20 rounded-xl object-cover border-4 border-white" 
                  data-testid="img-expanded-profile"
                />
                <div className="flex-1 text-white">
                  <h1 className="text-2xl font-bold" data-testid="text-expanded-name">
                    {buyer.firstName} {buyer.lastName}
                  </h1>
                  <p className="text-white text-opacity-90" data-testid="text-expanded-title">
                    {buyer.title}, {buyer.company}
                  </p>
                  <div className="flex items-center mt-1">
                    <MapPin className="w-4 h-4 text-white text-opacity-70 mr-1" />
                    <span className="text-white text-opacity-90" data-testid="text-expanded-location">
                      {buyer.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <CardContent className="p-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="text-center p-4 bg-blue-50 rounded-xl" data-testid="metric-budget">
                <div className="text-2xl font-bold text-primary">
                  {formatCurrency(buyer.budgetMin)} - {formatCurrency(buyer.budgetMax)}
                </div>
                <div className="text-sm text-gray-600">Budget Range</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl" data-testid="metric-deals">
                <div className="text-2xl font-bold text-success">{buyer.dealsCompleted}+</div>
                <div className="text-sm text-gray-600">Deals Closed</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl" data-testid="metric-experience">
                <div className="text-2xl font-bold text-premium">{buyer.experience}</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-xl" data-testid="metric-response">
                <div className="text-2xl font-bold text-warning">{buyer.responseTime}</div>
                <div className="text-sm text-gray-600">Response Time</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                {/* About */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3" data-testid="heading-about">About</h3>
                  <p className="text-gray-600 leading-relaxed" data-testid="text-about-content">
                    {buyer.firstName} is a seasoned investment professional with over {buyer.experience} years of experience in private equity and business acquisitions. {buyer.bio}
                  </p>
                </div>

                {/* Investment Focus */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3" data-testid="heading-investment-focus">
                    Investment Focus
                  </h3>
                  <div className="space-y-3">
                    {buyer.industries.map((industry, index) => (
                      <div key={index} className="flex items-center space-x-2" data-testid={`industry-${index}`}>
                        <CheckCircle className="w-4 h-4 text-success" />
                        <span className="text-gray-600">{industry}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Deal Structure Preferences */}
                {buyer.dealStructure && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3" data-testid="heading-deal-structure">
                      Deal Structure
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between" data-testid="deal-structure-cash">
                        <span className="text-gray-600">Cash Component:</span>
                        <span className="font-medium">{buyer.dealStructure.cashComponent}</span>
                      </div>
                      <div className="flex justify-between" data-testid="deal-structure-financing">
                        <span className="text-gray-600">Seller Financing:</span>
                        <span className="font-medium">{buyer.dealStructure.sellerFinancing}</span>
                      </div>
                      <div className="flex justify-between" data-testid="deal-structure-transition">
                        <span className="text-gray-600">Transition Support:</span>
                        <span className="font-medium">{buyer.dealStructure.transitionSupport}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Recent Transactions */}
                {buyer.recentTransactions && buyer.recentTransactions.length > 0 && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3" data-testid="heading-transactions">
                      Recent Transactions
                    </h3>
                    <div className="space-y-3">
                      {buyer.recentTransactions.map((transaction, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg" data-testid={`transaction-${index}`}>
                          <div className="font-medium text-gray-900">{transaction.name}</div>
                          <div className="text-sm text-gray-600">
                            {transaction.type} • {formatCurrency(transaction.amount)} • {transaction.year}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* References */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3" data-testid="heading-references">
                    References Available
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg" data-testid="reference-1">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40" />
                        <AvatarFallback>SM</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-gray-900">Sarah Mitchell</div>
                        <div className="text-sm text-gray-600">Former CEO, CloudSync</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg" data-testid="reference-2">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40" />
                        <AvatarFallback>JP</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-gray-900">James Park</div>
                        <div className="text-sm text-gray-600">Founder, DataFlow</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Verification Status */}
                {buyer.verified && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-xl" data-testid="verification-status">
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-success" />
                      <span className="font-semibold text-green-800">Fully Verified</span>
                    </div>
                    <div className="text-sm text-green-700 space-y-1">
                      <div data-testid="verification-identity">✓ Identity Verified</div>
                      <div data-testid="verification-financial">✓ Financial Capacity Confirmed</div>
                      <div data-testid="verification-references">✓ References Validated</div>
                      <div data-testid="verification-background">✓ Background Check Complete</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 mt-8 pt-6 border-t border-gray-200">
              <Button 
                variant="outline"
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 border-0"
                onClick={onPass}
                data-testid="button-pass-expanded"
              >
                <X className="w-4 h-4 mr-2" />
                Pass
              </Button>
              <Button 
                className="flex-1 gradient-primary text-white hover:shadow-lg"
                onClick={onAccept}
                data-testid="button-accept-match"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Accept Match
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
