export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-background dark:bg-background border-t border-border py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2" data-testid="footer-brand">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">N</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">NCSS</h3>
                  <p className="text-xs text-muted-foreground">Security Services</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md">
                Navjawan Commando Security Services Pvt. Ltd. - Your trusted partner for comprehensive 
                security solutions since 2014.
              </p>
              <div className="flex space-x-4">
                <div className="text-sm">
                  <span className="font-semibold">CIN:</span> U93000BR2014OPC022665
                </div>
              </div>
              <div className="flex space-x-4 mt-2">
                <div className="text-sm">
                  <span className="font-semibold">ISO:</span> 45001:2018 Certified
                </div>
              </div>
            </div>
            
            <div data-testid="footer-links">
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button 
                    onClick={() => scrollToSection("home")}
                    className="hover:text-primary transition-colors"
                    data-testid="footer-link-home"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("about")}
                    className="hover:text-primary transition-colors"
                    data-testid="footer-link-about"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("services")}
                    className="hover:text-primary transition-colors"
                    data-testid="footer-link-services"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("team")}
                    className="hover:text-primary transition-colors"
                    data-testid="footer-link-team"
                  >
                    Our Team
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("contact")}
                    className="hover:text-primary transition-colors"
                    data-testid="footer-link-contact"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>
            
            <div data-testid="footer-services">
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Security Services</li>
                <li>Housekeeping</li>
                <li>Manpower Solutions</li>
                <li>VIP Protection</li>
                <li>Facility Management</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Navjawan Commando Security Services Pvt. Ltd. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
