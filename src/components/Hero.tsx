import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 animated-bg opacity-10" />
        <img 
          src={heroImage} 
          alt="Tech background" 
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight fade-in-up">
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Build. Scale. Thrive.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed fade-in-up">
            We help brands and businesses grow with impactful designs, powerful websites, and scalable digital solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 fade-in-up">
            <Button variant="cta" size="lg" className="glow-primary">
              Get Started
            </Button>
            <Button variant="outline" size="lg">
              See Our Work
            </Button>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 fade-in-up">
          <p className="text-sm text-muted-foreground mb-8">
            Trusted by businesses and founders building for the future
          </p>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="w-24 h-8 bg-muted rounded flex items-center justify-center text-xs font-medium">
              Client 1
            </div>
            <div className="w-24 h-8 bg-muted rounded flex items-center justify-center text-xs font-medium">
              Client 2
            </div>
            <div className="w-24 h-8 bg-muted rounded flex items-center justify-center text-xs font-medium">
              Client 3
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground/30 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;