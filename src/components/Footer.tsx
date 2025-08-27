const Footer = () => {
  return (
    <footer className="bg-white text-foreground py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-4">
              Splash Tech Studios
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              We help brands and businesses grow with impactful designs, powerful websites, and scalable digital solutions.
            </p>
            <p className="text-sm text-muted-foreground">
              © 2024 Splash Tech Studios. All rights reserved.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-foreground transition-smooth">Design & Social</a></li>
              <li><a href="#services" className="hover:text-foreground transition-smooth">Content & Copy</a></li>
              <li><a href="#services" className="hover:text-foreground transition-smooth">Website Development</a></li>
              <li><a href="#services" className="hover:text-foreground transition-smooth">SaaS Development</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-foreground transition-smooth">About</a></li>
              <li><a href="#solutions" className="hover:text-foreground transition-smooth">Solutions</a></li>
              <li><a href="#contact" className="hover:text-foreground transition-smooth">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;