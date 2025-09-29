import { Shield, Users, Award } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-card dark:bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="about-title">
              Who We Are
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="about-subtitle">
              Established in 2014, we are a reliable security agency with ISO certification 
              and full statutory compliance under PSARA 2005.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-testid="about-image">
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Professional security team" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
            
            <div className="space-y-6" data-testid="about-content">
              <h3 className="text-2xl font-bold">Our Mission & Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is to provide complete security services to our valued clients with the help of 
                talented security professionals so that clients can enjoy a secure and holistic experience with us.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3" data-testid="feature-network">
                  <Shield className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Complete Security Network</h4>
                    <p className="text-sm text-muted-foreground">Comprehensive protection solutions across multiple sectors</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3" data-testid="feature-personnel">
                  <Users className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Ex-Military Personnel</h4>
                    <p className="text-sm text-muted-foreground">Experienced professionals from Indian Army and Police</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3" data-testid="feature-certification">
                  <Award className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">ISO 45001:2018 Certified</h4>
                    <p className="text-sm text-muted-foreground">Internationally recognized quality standards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
