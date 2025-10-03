import { AlertCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const EmergencyButton = () => {
  const handleEmergencyCall = () => {
    window.location.href = "tel:911";
  };

  return (
    <Button
      onClick={handleEmergencyCall}
      className="bg-emergency hover:bg-emergency/90 text-emergency-foreground shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow"
      size="lg"
    >
      <AlertCircle className="mr-2 h-5 w-5" />
      <Phone className="mr-2 h-5 w-5" />
      Emergency: Call 911
    </Button>
  );
};

export default EmergencyButton;
