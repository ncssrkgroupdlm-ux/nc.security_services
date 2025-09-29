import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import ThreeScene from "@/components/three-scene";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background dark:bg-background"
      data-testid="hero-section"
    >
      <ThreeScene />
      <div className="gradient-overlay absolute inset-0"></div>
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="float-animation">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
              THE TOTAL<br />PROTECTION SOLUTION
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Navjawan Commando Security Services Pvt. Ltd. - Your trusted partner for comprehensive security, 
            housekeeping, and manpower solutions across India.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={scrollToContact}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors shadow-lg"
              data-testid="btn-get-quote"
            >
              Get Security Quote
            </Button>
            <Button 
              variant="outline"
              onClick={scrollToServices}
              className="border border-border hover:bg-accent text-foreground px-8 py-4 rounded-lg font-semibold transition-colors"
              data-testid="btn-view-services"
            >
              View Services
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div className="text-center" data-testid="stat-experience">
              <div className="text-3xl font-bold text-primary">10+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center" data-testid="stat-clients">
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Clients Served</div>
            </div>
            <div className="text-center" data-testid="stat-locations">
              <div className="text-3xl font-bold text-primary">9</div>
              <div className="text-sm text-muted-foreground">Locations</div>
            </div>
            <div className="text-center" data-testid="stat-certification">
              <div className="text-3xl font-bold text-primary">ISO</div>
              <div className="text-sm text-muted-foreground">Certified</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-primary" />
      </div>
    </section>
  );
}
