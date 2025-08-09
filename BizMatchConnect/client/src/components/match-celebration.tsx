import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface MatchCelebrationProps {
  isOpen: boolean;
  buyerName: string;
  onClose: () => void;
  onStartConversation: () => void;
}

export default function MatchCelebration({ 
  isOpen, 
  buyerName, 
  onClose, 
  onStartConversation 
}: MatchCelebrationProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" data-testid="modal-match-celebration">
      <Card className="max-w-md w-full">
        <CardContent className="p-8 text-center">
          <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-subtle" data-testid="icon-match-heart">
            <Heart className="text-white text-2xl" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4" data-testid="text-match-title">
            It's a Match!
          </h2>
          <p className="text-gray-600 mb-8" data-testid="text-match-description">
            You and {buyerName} have matched. Time to start the conversation and explore this opportunity.
          </p>
          
          <div className="flex space-x-4">
            <Button 
              variant="outline"
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 border-0"
              onClick={onClose}
              data-testid="button-maybe-later"
            >
              Maybe Later
            </Button>
            <Button 
              className="flex-1 gradient-primary text-white hover:shadow-lg"
              onClick={onStartConversation}
              data-testid="button-start-talking"
            >
              Start Talking
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
