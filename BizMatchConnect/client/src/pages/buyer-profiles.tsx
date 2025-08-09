import { useState } from "react";
import { Crosshair } from "lucide-react";
import BuyerCard from "@/components/buyer-card";
import ExpandedBuyerProfile from "@/components/expanded-buyer-profile";
import MatchCelebration from "@/components/match-celebration";
import { mockBuyerProfiles } from "@/lib/mock-data";
import { useLocation } from "wouter";

export default function BuyerProfiles() {
  const [, setLocation] = useLocation();
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0);
  const [expandedProfile, setExpandedProfile] = useState<typeof mockBuyerProfiles[0] | null>(null);
  const [showMatchCelebration, setShowMatchCelebration] = useState(false);

  const currentProfile = mockBuyerProfiles[currentProfileIndex];
  const nextProfile = mockBuyerProfiles[currentProfileIndex + 1];
  const thirdProfile = mockBuyerProfiles[currentProfileIndex + 2];

  const handlePass = () => {
    if (currentProfileIndex < mockBuyerProfiles.length - 1) {
      setCurrentProfileIndex(currentProfileIndex + 1);
    }
  };

  const handleViewProfile = () => {
    setExpandedProfile(currentProfile);
  };

  const handleCloseExpanded = () => {
    setExpandedProfile(null);
  };

  const handleAcceptMatch = () => {
    setExpandedProfile(null);
    setShowMatchCelebration(true);
  };

  const handleCloseMatch = () => {
    setShowMatchCelebration(false);
  };

  const handleStartConversation = () => {
    setShowMatchCelebration(false);
    setLocation("/deal-flow");
  };

  if (!currentProfile) {
    return (
      <div className="min-h-screen bg-neutral flex items-center justify-center" data-testid="no-more-profiles">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No more buyer profiles</h2>
          <p className="text-gray-600">Check back later for new matches!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral animate-fade-in" data-testid="buyer-profiles-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-10">
          <h2 className="typography-display mb-6" data-testid="text-profiles-heading">
            New Buyer Profiles
          </h2>
          
          {/* Card Stack Container */}
          <div className="relative max-w-md mx-auto">
            {/* Current Card - Top */}
            <BuyerCard
              buyer={currentProfile}
              onPass={handlePass}
              onViewProfile={handleViewProfile}
              style={{ transform: "translateY(0px) scale(1)", zIndex: 30 }}
            />

            {/* Next Card - Behind */}
            {nextProfile && (
              <BuyerCard
                buyer={nextProfile}
                onPass={() => {}}
                onViewProfile={() => {}}
                style={{ 
                  transform: "translateY(8px) scale(0.98)", 
                  zIndex: 20,
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0
                }}
              />
            )}

            {/* Third Card - Further Behind */}
            {thirdProfile && (
              <BuyerCard
                buyer={thirdProfile}
                onPass={() => {}}
                onViewProfile={() => {}}
                style={{ 
                  transform: "translateY(16px) scale(0.96)", 
                  zIndex: 10,
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0
                }}
              />
            )}
          </div>

          {/* Instructions */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500 flex items-center justify-center" data-testid="text-instructions">
              <Crosshair className="w-4 h-4 mr-2" />
              Tap "View Profile" to see more details, or "Pass" to see the next buyer
            </p>
          </div>
        </div>
      </div>

      {/* Expanded Profile Modal */}
      <ExpandedBuyerProfile
        buyer={currentProfile}
        isOpen={expandedProfile !== null}
        onClose={handleCloseExpanded}
        onAccept={handleAcceptMatch}
        onPass={handlePass}
      />

      {/* Match Celebration Modal */}
      <MatchCelebration
        isOpen={showMatchCelebration}
        buyerName={`${currentProfile.firstName} ${currentProfile.lastName}`}
        onClose={handleCloseMatch}
        onStartConversation={handleStartConversation}
      />
    </div>
  );
}
