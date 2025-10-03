import { Activity, Calendar, FileText, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Dashboard = () => {
  // Mock data - in real app would come from backend
  const recentAssessments = [
    {
      id: 1,
      date: "2024-03-15",
      symptom: "Headache",
      urgency: "self-care",
      result: "Self-Care Appropriate",
    },
    {
      id: 2,
      date: "2024-03-10",
      symptom: "Fever",
      urgency: "routine",
      result: "Routine Care Recommended",
    },
    {
      id: 3,
      date: "2024-03-05",
      symptom: "Cough",
      urgency: "self-care",
      result: "Self-Care Appropriate",
    },
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "urgent":
        return "bg-emergency text-emergency-foreground";
      case "routine":
        return "bg-warning text-warning-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Health Dashboard</h1>
          <p className="text-muted-foreground">
            Track your health assessments and manage your wellness journey
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Assessments</p>
                <p className="text-3xl font-bold text-foreground">3</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-full">
                <Activity className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">This Month</p>
                <p className="text-3xl font-bold text-foreground">2</p>
              </div>
              <div className="p-3 bg-secondary/10 rounded-full">
                <Calendar className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Reports Generated</p>
                <p className="text-3xl font-bold text-foreground">3</p>
              </div>
              <div className="p-3 bg-warning/10 rounded-full">
                <FileText className="h-6 w-6 text-warning" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Health Score</p>
                <p className="text-3xl font-bold text-secondary">Good</p>
              </div>
              <div className="p-3 bg-secondary/10 rounded-full">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Assessments */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-6">Recent Assessments</h2>
          <div className="space-y-4">
            {recentAssessments.map((assessment) => (
              <div
                key={assessment.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Activity className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{assessment.symptom}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(assessment.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <Badge className={getUrgencyColor(assessment.urgency)}>
                  {assessment.result}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Health Tips */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">Health Tips</h2>
          <div className="space-y-4">
            <div className="p-4 bg-secondary/10 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">Stay Hydrated</h3>
              <p className="text-sm text-muted-foreground">
                Drink at least 8 glasses of water daily to maintain optimal health
              </p>
            </div>
            <div className="p-4 bg-primary/10 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">Regular Exercise</h3>
              <p className="text-sm text-muted-foreground">
                Aim for 30 minutes of moderate activity most days of the week
              </p>
            </div>
            <div className="p-4 bg-warning/10 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">Quality Sleep</h3>
              <p className="text-sm text-muted-foreground">
                Get 7-9 hours of sleep each night for better health and well-being
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
