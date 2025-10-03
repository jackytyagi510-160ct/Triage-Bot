import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Shield, Clock, Users, CheckCircle, Star, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

const Home = () => {
  const navigate = useNavigate();
  const [symptomInput, setSymptomInput] = useState("");

  const handleStartAssessment = () => {
    navigate("/assessment");
  };

  const trustIndicators = [
    { icon: Shield, label: "HIPAA Compliant", description: "Your data is secure" },
    { icon: Clock, label: "24/7 Available", description: "Always here for you" },
    { icon: Users, label: "500K+ Users", description: "Trusted worldwide" },
    { icon: CheckCircle, label: "95% Accuracy", description: "AI-powered precision" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Patient",
      text: "Got quick guidance at 2 AM when I wasn't sure if I needed ER. Saved me a trip!",
      rating: 5,
    },
    {
      name: "Dr. Michael Chen",
      role: "Healthcare Professional",
      text: "Excellent tool for initial assessment. Helps patients make informed decisions.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Parent",
      text: "As a mom, this gives me peace of mind when my kids have symptoms.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6 animate-fade-in">
              <Activity className="h-4 w-4 text-white mr-2" />
              <span className="text-white text-sm font-medium">AI-Powered Healthcare Triage</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
              Get Instant AI-Powered
              <br />
              Health Triage
            </h1>
            
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto animate-fade-in">
              Understand your symptoms and get personalized guidance on the best care level
              in minutes. Available 24/7, completely confidential.
            </p>

            {/* Search Input */}
            <div className="max-w-2xl mx-auto mb-8 animate-fade-in">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Describe your symptoms... (e.g., headache, fever, chest pain)"
                  value={symptomInput}
                  onChange={(e) => setSymptomInput(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg bg-white/95 backdrop-blur-sm border-0 shadow-lg"
                  onKeyDown={(e) => e.key === "Enter" && handleStartAssessment()}
                />
              </div>
              <Button
                onClick={handleStartAssessment}
                size="lg"
                className="mt-4 w-full sm:w-auto bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg hover:shadow-xl transition-all"
              >
                Start Free Assessment
              </Button>
            </div>

            {/* Stats Counter */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">500K+</div>
                <div className="text-white/80 text-sm">Users Helped</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">95%</div>
                <div className="text-white/80 text-sm">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">24/7</div>
                <div className="text-white/80 text-sm">Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustIndicators.map((indicator, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                  <indicator.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{indicator.label}</h3>
                <p className="text-sm text-muted-foreground">{indicator.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get personalized health guidance in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full mb-6 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Describe Symptoms</h3>
              <p className="text-muted-foreground">
                Answer a few questions about your symptoms, their severity, and duration
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary text-secondary-foreground rounded-full mb-6 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Analysis</h3>
              <p className="text-muted-foreground">
                Our AI analyzes your symptoms using medical knowledge and guidelines
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-warning text-warning-foreground rounded-full mb-6 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Guidance</h3>
              <p className="text-muted-foreground">
                Receive clear recommendations on the appropriate level of care needed
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See what our users are saying about HealthAI Triage
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-foreground mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of users who trust HealthAI Triage for quick, accurate health guidance
          </p>
          <Button
            onClick={handleStartAssessment}
            size="lg"
            className="bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-xl transition-all"
          >
            Start Your Free Assessment Now
          </Button>
          <p className="text-white/80 text-sm mt-4">
            No registration required • 100% confidential • Takes 3-5 minutes
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
