import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";

interface AssessmentData {
  primarySymptom: string;
  duration: string;
  severity: number;
  additionalSymptoms: string[];
  description: string;
}

const Assessment = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;
  
  const [assessmentData, setAssessmentData] = useState<AssessmentData>({
    primarySymptom: "",
    duration: "",
    severity: 5,
    additionalSymptoms: [],
    description: "",
  });

  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Navigate to results with assessment data
      navigate("/results", { state: { assessmentData } });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const symptoms = [
    "Headache",
    "Fever",
    "Cough",
    "Chest Pain",
    "Abdominal Pain",
    "Shortness of Breath",
    "Nausea",
    "Fatigue",
  ];

  const additionalSymptomsList = [
    "Dizziness",
    "Vomiting",
    "Chills",
    "Body Aches",
    "Sore Throat",
    "Runny Nose",
    "Loss of Appetite",
    "Confusion",
  ];

  const toggleAdditionalSymptom = (symptom: string) => {
    setAssessmentData((prev) => ({
      ...prev,
      additionalSymptoms: prev.additionalSymptoms.includes(symptom)
        ? prev.additionalSymptoms.filter((s) => s !== symptom)
        : [...prev.additionalSymptoms, symptom],
    }));
  };

  const getSeverityColor = (value: number) => {
    if (value <= 3) return "text-secondary";
    if (value <= 6) return "text-warning";
    return "text-emergency";
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Progress Header */}
        <Card className="p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-foreground">Symptom Assessment</h1>
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of {totalSteps}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </Card>

        {/* Assessment Steps */}
        <Card className="p-8 mb-6 min-h-[400px] animate-fade-in">
          {currentStep === 1 && (
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                What is your primary symptom?
              </h2>
              <p className="text-muted-foreground mb-6">
                Select the symptom that concerns you the most
              </p>
              <RadioGroup
                value={assessmentData.primarySymptom}
                onValueChange={(value) =>
                  setAssessmentData((prev) => ({ ...prev, primarySymptom: value }))
                }
                className="space-y-3"
              >
                {symptoms.map((symptom) => (
                  <div
                    key={symptom}
                    className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <RadioGroupItem value={symptom} id={symptom} />
                    <Label htmlFor={symptom} className="flex-1 cursor-pointer">
                      {symptom}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                How long have you had this symptom?
              </h2>
              <p className="text-muted-foreground mb-6">
                Select the duration that best matches your experience
              </p>
              <RadioGroup
                value={assessmentData.duration}
                onValueChange={(value) =>
                  setAssessmentData((prev) => ({ ...prev, duration: value }))
                }
                className="space-y-3"
              >
                {[
                  "Less than 1 hour",
                  "1-6 hours",
                  "6-24 hours",
                  "1-3 days",
                  "3-7 days",
                  "More than 1 week",
                ].map((duration) => (
                  <div
                    key={duration}
                    className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <RadioGroupItem value={duration} id={duration} />
                    <Label htmlFor={duration} className="flex-1 cursor-pointer">
                      {duration}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Rate your symptom severity
              </h2>
              <p className="text-muted-foreground mb-8">
                Use the slider to indicate how severe your symptom is (1 = mild, 10 = severe)
              </p>
              <div className="space-y-8">
                <div className="px-2">
                  <Slider
                    value={[assessmentData.severity]}
                    onValueChange={([value]) =>
                      setAssessmentData((prev) => ({ ...prev, severity: value }))
                    }
                    min={1}
                    max={10}
                    step={1}
                    className="mb-4"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Mild (1)</span>
                    <span className={`text-2xl font-bold ${getSeverityColor(assessmentData.severity)}`}>
                      {assessmentData.severity}
                    </span>
                    <span>Severe (10)</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-secondary/10 rounded-lg">
                    <p className="font-medium text-secondary">1-3</p>
                    <p className="text-sm text-muted-foreground mt-1">Mild discomfort</p>
                  </div>
                  <div className="p-4 bg-warning/10 rounded-lg">
                    <p className="font-medium text-warning">4-6</p>
                    <p className="text-sm text-muted-foreground mt-1">Moderate impact</p>
                  </div>
                  <div className="p-4 bg-emergency/10 rounded-lg">
                    <p className="font-medium text-emergency">7-10</p>
                    <p className="text-sm text-muted-foreground mt-1">Severe symptoms</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Any additional symptoms?
              </h2>
              <p className="text-muted-foreground mb-6">
                Select all that apply (optional)
              </p>
              <div className="grid grid-cols-2 gap-3">
                {additionalSymptomsList.map((symptom) => (
                  <button
                    key={symptom}
                    onClick={() => toggleAdditionalSymptom(symptom)}
                    className={`p-4 border rounded-lg text-left transition-all ${
                      assessmentData.additionalSymptoms.includes(symptom)
                        ? "bg-primary/10 border-primary text-primary"
                        : "hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{symptom}</span>
                      {assessmentData.additionalSymptoms.includes(symptom) && (
                        <Check className="h-5 w-5" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Provide additional details
              </h2>
              <p className="text-muted-foreground mb-6">
                Describe any other relevant information about your symptoms (optional)
              </p>
              <Textarea
                placeholder="Example: The headache started after I woke up this morning. It's focused on my right temple and gets worse with bright lights..."
                value={assessmentData.description}
                onChange={(e) =>
                  setAssessmentData((prev) => ({ ...prev, description: e.target.value }))
                }
                className="min-h-[200px] resize-none"
              />
              <p className="text-sm text-muted-foreground mt-4">
                ℹ️ This information helps our AI provide more accurate guidance
              </p>
            </div>
          )}
        </Card>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <Button
            onClick={handlePrevious}
            variant="outline"
            disabled={currentStep === 1}
            className="min-w-[120px]"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>

          <Button
            onClick={handleNext}
            disabled={
              (currentStep === 1 && !assessmentData.primarySymptom) ||
              (currentStep === 2 && !assessmentData.duration)
            }
            className="min-w-[120px] bg-primary hover:bg-primary/90"
          >
            {currentStep === totalSteps ? "View Results" : "Next"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
