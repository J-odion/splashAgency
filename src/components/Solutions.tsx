import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { DollarSign, TrendingUp, Phone } from "lucide-react";

const solutions = [
  {
    icon: DollarSign,
    name: "BudgetR",
    description: "A platform for advanced and smooth budgeting",
    features: ["Smart Budget Tracking", "Expense Categories", "Financial Insights", "Goal Setting"],
    color: "from-green-500 to-emerald-600"
  },
  {
    icon: TrendingUp,
    name: "Konlo",
    description: "A solution focused on saving and yet staying above local economic inflation",
    features: ["Inflation-Proof Savings", "Smart Investment", "Economic Analysis", "Growth Tracking"],
    color: "from-blue-500 to-cyan-600"
  },
  {
    icon: Phone,
    name: "CallRoom",
    description: "Scalable, ready-to-use, tailored help sales team track customer interactions seamlessly",
    features: ["Call Management", "Customer Tracking", "Sales Analytics", "Team Collaboration"],
    color: "from-purple-500 to-pink-600"
  }
];

const Solutions = () => {
  return (
    <section id="solutions" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Solutions — <span className="bg-gradient-hero bg-clip-text text-transparent">Built for Growth</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our suite of powerful tools designed to accelerate your business growth and streamline operations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {solutions.map((solution, index) => (
            <Card key={index} className="group hover:shadow-strong transition-smooth hover:-translate-y-2 bg-card/80 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardHeader className="pb-4">
                <div className={`w-16 h-16 bg-gradient-to-r ${solution.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce`}>
                  <solution.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold">{solution.name}</h3>
                <p className="text-muted-foreground">{solution.description}</p>
              </CardHeader>
              
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-6">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cta" size="lg">
              Try Our Solutions
            </Button>
            <Button variant="outline" size="lg">
              Request a Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;