import { Card, CardContent } from "@/components/ui/card";
import { Rocket, Edit, Globe, Settings } from "lucide-react";

const services = [
  {
    icon: Rocket,
    title: "Design & Social Media",
    description: "Eye-catching visuals and scroll-stopping content.",
    features: ["Brand Identity", "Social Media Graphics", "Marketing Materials"]
  },
  {
    icon: Edit,
    title: "Content & Copy",
    description: "Words that sell, stories that connect.",
    features: ["Copywriting", "Brand Messaging", "Content Strategy"]
  },
  {
    icon: Globe,
    title: "Website Design & Development", 
    description: "Stunning, responsive websites built to convert.",
    features: ["Custom Design", "Responsive Development", "E-commerce"]
  },
  {
    icon: Settings,
    title: "SaaS Development",
    description: "Scalable solutions that power your business.",
    features: ["Custom Development", "API Integration", "Cloud Deployment"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything you need to <span className="bg-gradient-hero bg-clip-text text-transparent">win online</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We combine creativity, technology, and strategy to deliver results that don't just look good — but work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-strong transition-smooth hover:-translate-y-2 bg-card/80 backdrop-blur-sm border-border/50">
              <CardContent className="p-8">
                <div className="mb-6">
                  <div className="w-14 h-14 bg-gradient-hero rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                </div>
                
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;