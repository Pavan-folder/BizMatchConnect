import { Eye, Heart, Handshake, CheckCircle, Filter, Plus, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockStats, mockRecentActivity } from "@/lib/mock-data";

export default function Dashboard() {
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

  const stats = [
    {
      icon: Eye,
      value: mockStats.profileViews,
      label: "Profile Views",
      color: "bg-blue-100 text-primary",
    },
    {
      icon: Heart,
      value: mockStats.matches,
      label: "Matches",
      color: "bg-green-100 text-success",
    },
    {
      icon: Handshake,
      value: mockStats.activeDeals,
      label: "Active Deals",
      color: "bg-purple-100 text-premium",
    },
    {
      icon: CheckCircle,
      value: mockStats.completed,
      label: "Completed",
      color: "bg-orange-100 text-warning",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral animate-fade-in" data-testid="dashboard-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Dashboard Header */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="animate-slide-up">
              <h1 className="typography-display mb-2" data-testid="text-welcome-heading">
                Welcome back, Michael
              </h1>
              <p className="typography-subheading" data-testid="text-welcome-subtitle">
                You have 3 new matches waiting for your review
              </p>
            </div>
            <div className="mt-6 md:mt-0 flex space-x-3">
              <Button variant="outline" className="surface-elevated border-border/50 hover:bg-muted/50 interactive-scale" data-testid="button-filter">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button className="gradient-primary text-white shadow-lg hover:shadow-xl interactive-scale" data-testid="button-new-search">
                <Plus className="w-4 h-4 mr-2" />
                New Search
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => (
            <Card key={index} className="surface-elevated hover:shadow-lg transition-all duration-300 interactive-scale" data-testid={`stat-card-${index}`}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className={`p-3 rounded-xl ${stat.color} shadow-sm`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-foreground" data-testid={`stat-value-${index}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground font-medium" data-testid={`stat-label-${index}`}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <Card className="surface-elevated" data-testid="recent-activity">
          <CardContent className="p-6">
            <h3 className="typography-heading mb-6" data-testid="text-activity-heading">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {mockRecentActivity.map((activity) => (
                <div 
                  key={activity.id} 
                  className={`flex items-center space-x-4 p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${
                    activity.type === 'match' 
                      ? 'bg-gradient-to-r from-primary/5 to-info/5 border-primary/20 hover:border-primary/30' 
                      : 'bg-gradient-to-r from-success/5 to-emerald-50 border-success/20 hover:border-success/30'
                  }`}
                  data-testid={`activity-${activity.id}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${
                    activity.type === 'match' 
                      ? 'bg-gradient-to-br from-primary to-info' 
                      : 'bg-gradient-to-br from-success to-emerald-600'
                  }`}>
                    {activity.icon === 'heart' ? (
                      <Heart className="text-white w-5 h-5" />
                    ) : (
                      <MessageSquare className="text-white w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground" data-testid={`activity-title-${activity.id}`}>
                      {activity.title}
                    </div>
                    {activity.description && (
                      <div className="text-sm text-muted-foreground mt-1" data-testid={`activity-description-${activity.id}`}>
                        {activity.description}
                      </div>
                    )}
                    <div className="text-xs text-muted-foreground mt-2 font-medium" data-testid={`activity-time-${activity.id}`}>
                      {formatTimeAgo(activity.timestamp)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
