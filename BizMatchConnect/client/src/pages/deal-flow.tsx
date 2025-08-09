import { useState } from "react";
import { 
  Handshake, 
  Clock, 
  CheckCircle, 
  Search, 
  DollarSign, 
  FileSignature, 
  Trophy,
  Calendar,
  Video,
  Send,
  File,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AIAnalyzer from "@/components/ai-analyzer";
import { mockDealData } from "@/lib/mock-data";

export default function DealFlow() {
  const [newMessage, setNewMessage] = useState("");

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return "Just now";
    } else if (diffInHours === 1) {
      return "1 hour ago";
    } else {
      return `${diffInHours} hours ago`;
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      console.log("Sending message:", newMessage);
      setNewMessage("");
    }
  };

  const getStageIcon = (stage: string, completed: boolean, current?: boolean) => {
    const iconClass = completed ? "text-white" : current ? "text-white" : "text-white";
    
    switch (stage) {
      case "introduction":
        return <CheckCircle className={`w-4 h-4 ${iconClass}`} />;
      case "nda":
        return <CheckCircle className={`w-4 h-4 ${iconClass}`} />;
      case "due_diligence":
        return <Search className={`w-4 h-4 ${iconClass}`} />;
      case "valuation":
        return <DollarSign className={`w-4 h-4 ${iconClass}`} />;
      case "negotiation":
        return <FileSignature className={`w-4 h-4 ${iconClass}`} />;
      case "closing":
        return <Trophy className={`w-4 h-4 ${iconClass}`} />;
      default:
        return <CheckCircle className={`w-4 h-4 ${iconClass}`} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral" data-testid="deal-flow-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Deal Header */}
        <Card className="bg-white shadow-sm mb-8" data-testid="deal-header">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                <div className="w-12 h-12 gradient-premium rounded-xl flex items-center justify-center">
                  <Handshake className="text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900" data-testid="text-deal-title">
                    {mockDealData.businessName} Acquisition
                  </h1>
                  <p className="text-gray-600" data-testid="text-deal-subtitle">
                    Matched with {mockDealData.buyerName} • Started {mockDealData.startDate}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className="bg-green-100 text-green-800" data-testid="badge-deal-status">
                  <Clock className="w-3 h-3 mr-1" />
                  Due Diligence
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Timeline */}
        <Card className="bg-white shadow-sm mb-8" data-testid="progress-timeline">
          <CardContent className="p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6" data-testid="text-timeline-heading">
              Deal Progress
            </h2>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
              <div 
                className="absolute left-4 top-0 w-0.5 bg-success transition-all duration-1000" 
                style={{ height: "40%" }}
              ></div>
              
              {/* Timeline Steps */}
              <div className="space-y-8">
                {mockDealData.timeline.map((step, index) => (
                  <div key={index} className="flex items-start space-x-4" data-testid={`timeline-step-${index}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center relative z-10 ${
                      step.completed 
                        ? 'bg-success' 
                        : step.current 
                          ? 'bg-warning animate-pulse' 
                          : 'bg-gray-300'
                    }`}>
                      {getStageIcon(step.stage, step.completed, step.current)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className={`font-semibold ${step.completed || step.current ? 'text-gray-900' : 'text-gray-400'}`}>
                          {step.title}
                        </h3>
                        <span className={`text-sm ${
                          step.completed 
                            ? 'text-gray-500' 
                            : step.current 
                              ? 'text-warning font-medium' 
                              : 'text-gray-400'
                        }`}>
                          {step.completed ? 'Completed' : step.current ? 'In Progress' : 'Pending'}
                        </span>
                      </div>
                      <p className={`text-sm mt-1 ${step.completed || step.current ? 'text-gray-600' : 'text-gray-400'}`}>
                        {step.description}
                      </p>
                      {step.current && (
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium">{mockDealData.progress}%</span>
                          </div>
                          <Progress value={mockDealData.progress} className="h-2" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* AI Document Analyzer */}
          <AIAnalyzer
            documents={mockDealData.documents as any}
            insights={mockDealData.aiInsights as any}
            onDocumentUpload={() => console.log("Upload document")}
            onViewReport={() => console.log("View full report")}
          />

          {/* Communication Center */}
          <Card className="h-fit" data-testid="communication-center">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900" data-testid="text-communication-heading">
                  Communication
                </h3>
                <Button className="gradient-primary text-white text-sm" data-testid="button-schedule-call">
                  <Video className="w-4 h-4 mr-2" />
                  Schedule Call
                </Button>
              </div>

              {/* Messages */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto" data-testid="messages-container">
                {mockDealData.messages.map((message) => (
                  <div 
                    key={message.id} 
                    className={`flex space-x-3 ${message.sender === 'seller' ? 'flex-row-reverse space-x-reverse' : ''}`}
                    data-testid={`message-${message.id}`}
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={message.profileImage || undefined} />
                      <AvatarFallback>
                        {message.sender === 'buyer' ? 'DR' : 'You'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className={`rounded-xl p-3 ${
                        message.sender === 'seller' 
                          ? 'bg-primary text-white' 
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        <p className="text-sm" data-testid={`message-content-${message.id}`}>
                          {message.message}
                        </p>
                      </div>
                      <div className={`text-xs text-gray-500 mt-1 ${message.sender === 'seller' ? 'text-right' : ''}`}>
                        {message.senderName} • {formatTimeAgo(message.timestamp)}
                      </div>
                    </div>
                  </div>
                ))}

                {/* System Message */}
                <div className="text-center">
                  <Badge className="bg-green-50 text-success border border-green-200" data-testid="system-message">
                    <Sparkles className="w-3 h-3 mr-1" />
                    AI suggested meeting agenda created and shared
                  </Badge>
                </div>
              </div>

              {/* Message Input */}
              <div className="flex space-x-2 mb-4">
                <Input
                  type="text"
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  data-testid="input-message"
                />
                <Button 
                  onClick={handleSendMessage}
                  className="gradient-primary text-white"
                  data-testid="button-send-message"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  className="flex items-center justify-center space-x-2 text-sm"
                  data-testid="button-schedule-meeting"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Meeting</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="flex items-center justify-center space-x-2 text-sm"
                  data-testid="button-draft-loi"
                >
                  <File className="w-4 h-4" />
                  <span>Draft LOI</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Recommendations */}
        <Card className="bg-white shadow-sm mt-8" data-testid="ai-recommendations">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 gradient-premium rounded-lg flex items-center justify-center">
                <Sparkles className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900" data-testid="text-recommendations-heading">
                AI-Powered Recommendations
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900" data-testid="text-next-steps-heading">
                  Suggested Next Steps
                </h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg" data-testid="next-step-1">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">1</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Address Customer Concentration</div>
                      <div className="text-sm text-gray-600">Schedule call to discuss client diversification strategy</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg" data-testid="next-step-2">
                    <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">2</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Request Management Interviews</div>
                      <div className="text-sm text-gray-600">Meet key team members for cultural assessment</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900" data-testid="text-risk-assessment-heading">
                  Risk Assessment
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Overall Risk Level</span>
                    <span className="text-sm font-medium text-green-600" data-testid="text-risk-level">Low-Medium</span>
                  </div>
                  <Progress value={35} className="h-2" data-testid="progress-risk-level" />
                  <div className="text-xs text-gray-500 mt-2">
                    Based on financial stability, market position, and growth trends
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
