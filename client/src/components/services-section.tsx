import { Shield, Building, Users2, BarChart3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-background dark:bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="services-title">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="services-subtitle">
              Comprehensive security and facility management solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Security Services */}
            <Card className="p-8 hover:shadow-xl transition-all duration-300 group" data-testid="service-security">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Security Services</h3>
                <p className="text-muted-foreground mb-6">
                  Armed and unarmed security personnel, VIP protection, surveillance, and comprehensive security audits.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>24/7 Security Coverage</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>Ex-Military Personnel</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    <span>VIP Protection</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Housekeeping */}
            <Card className="p-8 hover:shadow-xl transition-all duration-300 group" data-testid="service-housekeeping">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-chart-2/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-chart-2/20 transition-colors">
                  <Building className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Housekeeping</h3>
                <p className="text-muted-foreground mb-6">
                  Professional facility management and cleaning services for offices, institutions, and residential complexes.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-chart-2 rounded-full"></div>
                    <span>Office Cleaning</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-chart-2 rounded-full"></div>
                    <span>Facility Management</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-chart-2 rounded-full"></div>
                    <span>Maintenance Services</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            {/* Manpower Solutions */}
            <Card className="p-8 hover:shadow-xl transition-all duration-300 group" data-testid="service-manpower">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-chart-3/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-chart-3/20 transition-colors">
                  <Users2 className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Manpower Solutions</h3>
                <p className="text-muted-foreground mb-6">
                  Skilled and unskilled workforce deployment across various industries with proper training and management.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-chart-3 rounded-full"></div>
                    <span>Skilled Workers</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-chart-3 rounded-full"></div>
                    <span>Training Programs</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-chart-3 rounded-full"></div>
                    <span>HR Solutions</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
          
          {/* Industry Coverage */}
          <div className="mt-16 text-center" data-testid="industry-coverage">
            <h3 className="text-2xl font-bold mb-8">Industry Coverage</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">40%</div>
                <div className="text-sm text-muted-foreground">Power Sector</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">30%</div>
                <div className="text-sm text-muted-foreground">Government</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">20%</div>
                <div className="text-sm text-muted-foreground">Banking & Other</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">20%</div>
                <div className="text-sm text-muted-foreground">Infrastructure</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
