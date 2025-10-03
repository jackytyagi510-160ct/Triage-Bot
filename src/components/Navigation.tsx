import { Link, useLocation } from "react-router-dom";
import { Heart, Home, ClipboardList, BarChart3 } from "lucide-react";
import EmergencyButton from "./EmergencyButton";

const Navigation = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="p-2 bg-gradient-primary rounded-lg">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              HealthAI Triage
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                isActive("/")
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted"
              }`}
            >
              <Home className="mr-2 h-4 w-4" />
              Home
            </Link>
            <Link
              to="/assessment"
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                isActive("/assessment")
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted"
              }`}
            >
              <ClipboardList className="mr-2 h-4 w-4" />
              Assessment
            </Link>
            <Link
              to="/dashboard"
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                isActive("/dashboard")
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-foreground/70 hover:text-foreground hover:bg-muted"
              }`}
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              Dashboard
            </Link>
          </div>

          {/* Emergency Button */}
          <EmergencyButton />
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
