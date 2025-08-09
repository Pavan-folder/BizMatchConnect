import { useState } from "react";
import { Store, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocation } from "wouter";

interface SellerFlowProps {
  onComplete: () => void;
}

export default function SellerFlow({ onComplete }: SellerFlowProps) {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;
  const [formData, setFormData] = useState({
    businessName: "",
    industry: "",
    yearsInBusiness: "",
    revenue: "",
  });

  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      setLocation("/buyer-profiles");
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const revenueRanges = [
    { value: "under-500k", label: "Under $500K" },
    { value: "500k-2m", label: "$500K - $2M" },
    { value: "2m-10m", label: "$2M - $10M" },
    { value: "over-10m", label: "$10M+" }
  ];

  return (
    <section className="min-h-screen py-12 px-4" data-testid="seller-onboarding-flow">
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
            {/* Step 1: Business Information */}
            {currentStep === 1 && (
              <div data-testid="step-business-info">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Store className="text-success text-xl" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2" data-testid="text-step-title">
                    Tell us about your business
                  </h2>
                  <p className="text-gray-600" data-testid="text-step-description">
                    Help buyers understand your opportunity
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">
                      Business Name
                    </Label>
                    <Input
                      id="businessName"
                      type="text"
                      placeholder="Your business name"
                      value={formData.businessName}
                      onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                      data-testid="input-business-name"
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-2">
                        Industry
                      </Label>
                      <Select value={formData.industry} onValueChange={(value) => setFormData(prev => ({ ...prev, industry: value }))}>
                        <SelectTrigger data-testid="select-industry">
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technology">Technology</SelectItem>
                          <SelectItem value="healthcare">Healthcare</SelectItem>
                          <SelectItem value="manufacturing">Manufacturing</SelectItem>
                          <SelectItem value="retail">Retail</SelectItem>
                          <SelectItem value="food-beverage">Food & Beverage</SelectItem>
                          <SelectItem value="services">Services</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="years" className="block text-sm font-medium text-gray-700 mb-2">
                        Years in Business
                      </Label>
                      <Select value={formData.yearsInBusiness} onValueChange={(value) => setFormData(prev => ({ ...prev, yearsInBusiness: value }))}>
                        <SelectTrigger data-testid="select-years">
                          <SelectValue placeholder="Select years" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-2">Less than 2 years</SelectItem>
                          <SelectItem value="2-5">2-5 years</SelectItem>
                          <SelectItem value="5-10">5-10 years</SelectItem>
                          <SelectItem value="10-plus">10+ years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-2">
                      Annual Revenue Range
                    </Label>
                    <RadioGroup value={formData.revenue} onValueChange={(value) => setFormData(prev => ({ ...prev, revenue: value }))}>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {revenueRanges.map((range) => (
                          <div key={range.value} className="relative">
                            <RadioGroupItem value={range.value} id={range.value} className="sr-only" />
                            <Label
                              htmlFor={range.value}
                              className={`p-4 border-2 rounded-xl cursor-pointer text-center block font-semibold text-sm transition-colors ${
                                formData.revenue === range.value
                                  ? "border-success bg-green-50"
                                  : "border-gray-200 hover:border-gray-300"
                              }`}
                              data-testid={`radio-revenue-${range.value}`}
                            >
                              {range.label}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>
            )}

            {/* Additional steps would go here */}
            {currentStep > 1 && (
              <div className="text-center py-12" data-testid="step-placeholder">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Step {currentStep} - Additional Information
                </h2>
                <p className="text-gray-600">
                  Additional seller onboarding steps would be implemented here...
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
                className="bg-success text-white font-semibold hover:bg-green-700 flex items-center space-x-2"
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
