import { useState } from "react";
import { User, TrendingUp, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { useLocation } from "wouter";

interface BuyerFlowProps {
  onComplete: () => void;
}

export default function BuyerFlow({ onComplete }: BuyerFlowProps) {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    title: "",
    company: "",
    budget: "",
    industries: [] as string[],
  });

  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      setLocation("/dashboard");
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleIndustryChange = (industry: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        industries: [...prev.industries, industry]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        industries: prev.industries.filter(i => i !== industry)
      }));
    }
  };

  const industries = [
    "Technology", "Healthcare", "Manufacturing", 
    "Retail", "Food & Beverage", "Services"
  ];

  const budgetRanges = [
    { value: "under-1m", label: "Under $1M" },
    { value: "1m-5m", label: "$1M - $5M" },
    { value: "5m-25m", label: "$5M - $25M" },
    { value: "over-25m", label: "$25M+" }
  ];

  return (
    <section className="min-h-screen py-12 px-4" data-testid="buyer-onboarding-flow">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span data-testid="text-current-step">Step {currentStep} of {totalSteps}</span>
            <span data-testid="text-progress-percent">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="w-full h-2" data-testid="progress-bar" />
        </div>

        <Card className="shadow-xl">
          <CardContent className="p-8">
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div data-testid="step-basic-info">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <User className="text-primary text-xl" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2" data-testid="text-step-title">
                    Tell us about yourself
                  </h2>
                  <p className="text-gray-600" data-testid="text-step-description">
                    Help sellers understand who they're connecting with
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="John"
                        value={formData.firstName}
                        onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                        data-testid="input-first-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Smith"
                        value={formData.lastName}
                        onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                        data-testid="input-last-name"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                      Professional Title
                    </Label>
                    <Input
                      id="title"
                      type="text"
                      placeholder="CEO, Private Equity Partner, etc."
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      data-testid="input-title"
                    />
                  </div>
                  <div>
                    <Label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Company/Organization
                    </Label>
                    <Input
                      id="company"
                      type="text"
                      placeholder="Your current company"
                      value={formData.company}
                      onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                      data-testid="input-company"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Investment Profile */}
            {currentStep === 2 && (
              <div data-testid="step-investment-profile">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="text-success text-xl" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2" data-testid="text-step-title">
                    Investment Profile
                  </h2>
                  <p className="text-gray-600" data-testid="text-step-description">
                    Define your acquisition criteria
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-3">
                      Budget Range
                    </Label>
                    <RadioGroup value={formData.budget} onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {budgetRanges.map((range) => (
                          <div key={range.value} className="relative">
                            <RadioGroupItem value={range.value} id={range.value} className="sr-only" />
                            <Label
                              htmlFor={range.value}
                              className={`p-4 border-2 rounded-xl cursor-pointer text-center block font-semibold text-sm transition-colors ${
                                formData.budget === range.value
                                  ? "border-primary bg-blue-50"
                                  : "border-gray-200 hover:border-gray-300"
                              }`}
                              data-testid={`radio-budget-${range.value}`}
                            >
                              {range.label}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                  
                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-3">
                      Industries of Interest
                    </Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {industries.map((industry) => (
                        <div key={industry} className="flex items-center space-x-2">
                          <Checkbox
                            id={industry}
                            checked={formData.industries.includes(industry)}
                            onCheckedChange={(checked) => handleIndustryChange(industry, checked as boolean)}
                            data-testid={`checkbox-industry-${industry.toLowerCase()}`}
                          />
                          <Label htmlFor={industry} className="text-sm cursor-pointer">
                            {industry}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Additional steps would go here */}
            {currentStep > 2 && (
              <div className="text-center py-12" data-testid="step-placeholder">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Step {currentStep} - Additional Information
                </h2>
                <p className="text-gray-600">
                  Additional onboarding steps would be implemented here...
                </p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <Button
                variant="ghost"
                onClick={handlePrev}
                disabled={currentStep === 1}
                className="flex items-center space-x-2"
                data-testid="button-previous"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </Button>
              <Button
                onClick={handleNext}
                className="gradient-primary text-white font-semibold flex items-center space-x-2"
                data-testid="button-next"
              >
                <span>{currentStep === totalSteps ? "Complete Setup" : "Next"}</span>
                {currentStep !== totalSteps && <ArrowRight className="w-4 h-4" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
