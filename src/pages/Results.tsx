import { useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, CheckCircle2, Clock, MapPin, FileText, Share2, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const assessmentData = location.state?.assessmentData;

  if (!assessmentData) {
    navigate("/");
    return null;
  }

  // Mock triage result (in real app, this would come from AI analysis)
  const triageResult = {
    urgencyLevel: assessmentData.severity > 7 ? "urgent" : assessmentData.severity > 4 ? "routine" : "self-care",
    confidence: 92,
    recommendations: [],
    reasoning: "",
    estimatedWaitTime: "",
  };

  // Set data based on urgency level
  if (triageResult.urgencyLevel === "urgent") {
    triageResult.recommendations = [
      "Visit the Emergency Room or call 911 immediately",
      "Do not drive yourself - have someone take you or call an ambulance",
      "Bring a list of current medications and medical history",
      "If symptoms worsen, call 911 without delay",
    ];
    triageResult.reasoning = `Based on your symptom severity (${assessmentData.severity}/10) and description, immediate medical attention is recommended. ${assessmentData.primarySymptom} at this severity level requires professional evaluation.`;
    triageResult.estimatedWaitTime = "Immediate";
  } else if (triageResult.urgencyLevel === "routine") {
    triageResult.recommendations = [
      "Schedule an appointment with your primary care physician within 24-48 hours",
      "Monitor your symptoms and note any changes",
      "Rest and stay hydrated",
      "Keep a symptom diary to share with your doctor",
    ];
    triageResult.reasoning = `Your symptoms suggest a condition that should be evaluated by a healthcare provider, but it's not an emergency. ${assessmentData.primarySymptom} with ${assessmentData.duration} duration warrants professional medical advice.`;
    triageResult.estimatedWaitTime = "24-48 hours";
  } else {
    triageResult.recommendations = [
      "Rest and allow your body to recover",
      "Stay hydrated and maintain a healthy diet",
      "Use over-the-counter medications as directed for symptom relief",
      "Monitor symptoms - if they worsen or persist beyond 7 days, consult a doctor",
    ];
    triageResult.reasoning = `Your symptoms appear mild and may resolve with self-care. ${assessmentData.primarySymptom} at this severity level typically doesn't require immediate medical intervention.`;
    triageResult.estimatedWaitTime = "Self-care";
  }

  const getUrgencyConfig = (level: string) => {
    switch (level) {
      case "urgent":
        return {
          color: "emergency",
          bgClass: "bg-emergency/10",
          textClass: "text-emergency",
          borderClass: "border-emergency",
          icon: AlertCircle,
          label: "Urgent Care Needed",
          description: "Seek immediate medical attention",
        };
      case "routine":
        return {
          color: "warning",
          bgClass: "bg-warning/10",
          textClass: "text-warning",
          borderClass: "border-warning",
          icon: Clock,
          label: "Routine Care Recommended",
          description: "Schedule a doctor's appointment",
        };
      default:
        return {
          color: "secondary",
          bgClass: "bg-secondary/10",
          textClass: "text-secondary",
          borderClass: "border-secondary",
          icon: CheckCircle2,
          label: "Self-Care Appropriate",
          description: "Monitor and manage at home",
        };
    }
  };

  const urgencyConfig = getUrgencyConfig(triageResult.urgencyLevel);
  const UrgencyIcon = urgencyConfig.icon;

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Results Header */}
        <Card className={`p-8 mb-6 border-2 ${urgencyConfig.borderClass} animate-fade-in`}>
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className={`p-4 ${urgencyConfig.bgClass} rounded-full`}>
                <UrgencyIcon className={`h-8 w-8 ${urgencyConfig.textClass}`} />
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${urgencyConfig.textClass}`}>
                  {urgencyConfig.label}
                </h1>
                <p className="text-muted-foreground mt-1">{urgencyConfig.description}</p>
              </div>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {triageResult.confidence}% Confidence
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground mb-1">
              <span>AI Analysis Confidence</span>
              <span>{triageResult.confidence}%</span>
            </div>
            <Progress value={triageResult.confidence} className="h-2" />
          </div>
        </Card>

        {/* Summary */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">Assessment Summary</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-muted-foreground">Primary Symptom</span>
              <span className="font-medium text-foreground">{assessmentData.primarySymptom}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-medium text-foreground">{assessmentData.duration}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-muted-foreground">Severity</span>
              <span className={`font-medium ${urgencyConfig.textClass}`}>
                {assessmentData.severity}/10
              </span>
            </div>
            {assessmentData.additionalSymptoms.length > 0 && (
              <div className="py-2">
                <span className="text-muted-foreground block mb-2">Additional Symptoms</span>
                <div className="flex flex-wrap gap-2">
                  {assessmentData.additionalSymptoms.map((symptom: string) => (
                    <Badge key={symptom} variant="outline">
                      {symptom}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* AI Reasoning */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">AI Analysis</h2>
          <p className="text-foreground leading-relaxed">{triageResult.reasoning}</p>
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Recommended Timeframe:</span>
              <span className="font-medium text-foreground">{triageResult.estimatedWaitTime}</span>
            </div>
          </div>
        </Card>

        {/* Recommendations */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">Recommended Actions</h2>
          <div className="space-y-3">
            {triageResult.recommendations.map((rec: string, index: number) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`mt-1 p-1 ${urgencyConfig.bgClass} rounded-full`}>
                  <CheckCircle2 className={`h-4 w-4 ${urgencyConfig.textClass}`} />
                </div>
                <p className="text-foreground flex-1">{rec}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <Button variant="outline" className="w-full">
            <MapPin className="mr-2 h-4 w-4" />
            Find Nearby Clinics
          </Button>
          <Button variant="outline" className="w-full">
            <FileText className="mr-2 h-4 w-4" />
            Download Report
          </Button>
          <Button variant="outline" className="w-full">
            <Share2 className="mr-2 h-4 w-4" />
            Share Results
          </Button>
        </div>

        {/* Disclaimer */}
        <Card className="p-6 bg-muted/50 mb-6">
          <h3 className="font-semibold text-foreground mb-2">Important Disclaimer</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This assessment is for informational purposes only and is not a substitute for professional
            medical advice, diagnosis, or treatment. Always seek the advice of your physician or other
            qualified health provider with any questions you may have regarding a medical condition. If
            you think you may have a medical emergency, call 911 or your local emergency number immediately.
          </p>
        </Card>

        {/* Navigation */}
        <div className="flex justify-center space-x-4">
          <Button onClick={() => navigate("/")} variant="outline">
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          <Button onClick={() => navigate("/assessment")} className="bg-primary hover:bg-primary/90">
            New Assessment
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Results;
