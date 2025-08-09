import { useState } from "react";
import { Bot, Upload, FileText, Eye, CheckCircle, AlertTriangle, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Document {
  name: string;
  type: string;
  size: string;
  status: 'verified' | 'processing' | 'pending';
  analyzed: boolean;
}

interface AIInsight {
  type: 'positive' | 'warning' | 'info';
  message: string;
}

interface AIAnalyzerProps {
  documents: Document[];
  insights: AIInsight[];
  onDocumentUpload?: () => void;
  onViewReport?: () => void;
}

export default function AIAnalyzer({ documents, insights, onDocumentUpload, onViewReport }: AIAnalyzerProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-green-200 text-green-800 text-xs">✓ Verified</Badge>;
      case 'processing':
        return <Badge className="bg-blue-200 text-blue-800 text-xs">Processing</Badge>;
      default:
        return <Badge className="bg-gray-200 text-gray-800 text-xs">Pending</Badge>;
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'positive':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      default:
        return <Lightbulb className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <Card className="h-fit" data-testid="ai-analyzer">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-premium" />
            </div>
            <h3 className="text-lg font-bold text-gray-900" data-testid="text-analyzer-title">
              AI Document Analyzer
            </h3>
          </div>
          <Badge className="bg-green-100 text-green-800" data-testid="badge-analysis-status">
            <CheckCircle className="w-3 h-3 mr-1" />
            Analysis Complete
          </Badge>
        </div>

        {/* Document Upload Area */}
        <div 
          className="border-2 border-dashed border-gray-300 rounded-xl p-6 mb-6 text-center cursor-pointer hover:border-primary transition-colors"
          onClick={onDocumentUpload}
          data-testid="upload-area"
        >
          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600 mb-2">
            Drag & drop documents or <span className="text-primary hover:underline">browse files</span>
          </p>
          <p className="text-xs text-gray-500">Supports PDF, Excel, Word documents up to 10MB each</p>
        </div>

        {/* Analyzed Documents */}
        <div className="space-y-3 mb-6">
          {documents.map((doc, index) => (
            <div 
              key={index} 
              className={`p-4 border rounded-lg ${
                doc.status === 'verified' ? 'bg-green-50 border-green-200' : 'bg-blue-50 border-blue-200'
              }`}
              data-testid={`document-${index}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FileText className={`w-5 h-5 ${doc.type === 'pdf' ? 'text-red-600' : 'text-green-600'}`} />
                  <div>
                    <div className="font-medium text-gray-900" data-testid={`document-name-${index}`}>
                      {doc.name}
                    </div>
                    <div className="text-sm text-gray-600" data-testid={`document-info-${index}`}>
                      {doc.analyzed ? 'Analyzed' : 'Processing'} • {doc.size}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusBadge(doc.status)}
                  <Button variant="ghost" size="icon" data-testid={`button-view-document-${index}`}>
                    <Eye className="w-4 h-4 text-gray-400" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Insights */}
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4" data-testid="ai-insights">
          <div className="flex items-center space-x-2 mb-3">
            <Lightbulb className="w-4 h-4 text-premium" />
            <span className="font-semibold text-gray-900">AI Insights</span>
          </div>
          <ul className="space-y-2 text-sm">
            {insights.map((insight, index) => (
              <li key={index} className="flex items-start space-x-2" data-testid={`insight-${index}`}>
                {getInsightIcon(insight.type)}
                <span className="text-gray-700">{insight.message}</span>
              </li>
            ))}
          </ul>
          
          <Button 
            variant="link" 
            className="mt-4 p-0 text-sm text-premium hover:underline font-medium"
            onClick={onViewReport}
            data-testid="button-view-report"
          >
            View Full Analysis Report →
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
