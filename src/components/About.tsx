import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Lightbulb, Zap, TrendingUp } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Creativity with Purpose",
    description: "Every design decision drives business results"
  },
  {
    icon: Lightbulb,
    title: "Simplicity in Design", 
    description: "Clean, intuitive interfaces that users love"
  },
  {
    icon: Zap,
    title: "Innovation at Scale",
    description: "Future-proof solutions built to grow with you"
  },
  {
    icon: TrendingUp,
    title: "Results that Matter",
    description: "Measurable impact on your business metrics"
  }
];

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              We are more than an agency — we are your <span className="bg-gradient-hero bg-clip-text text-transparent">growth partner</span>
            </h2>
            <div className="prose prose-lg mx-auto text-muted-foreground">
              <p className="text-xl leading-relaxed">
                Founded by <strong className="text-foreground">Jafaru Emmanuel</strong>, our agency was built with one mission: to help businesses unlock their full digital potential. We don't just design; we craft experiences. We don't just build websites; we engineer growth.
              </p>
              <p className="text-lg mt-6">
                We combine creativity, technology, and strategy to deliver results that don't just look good — but work.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {values.map((value, index) => (
              <Card key={index} className="group hover:shadow-soft transition-smooth bg-card/50 backdrop-blur-sm border-border/30">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-bounce">
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-8">
              Want to know how we can transform your idea into impact?
            </p>
            <Button variant="cta" size="lg" className="glow-primary">
              Let's Talk
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;