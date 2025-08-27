import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    company: "TechStart Inc.",
    role: "CEO",
    content: "Splash Tech Studios transformed our digital presence completely. Their design work increased our conversion rate by 40% and the website they built is absolutely stunning.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108755-2616b9c7b8ae?w=100&h=100&fit=crop&crop=face&auto=format"
  },
  {
    id: 2,
    name: "Michael Chen",
    company: "Growth Labs",
    role: "Founder",
    content: "The SaaS solution they developed for us scaled our business operations seamlessly. Professional, efficient, and delivered exactly what we needed.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face&auto=format"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    company: "Brand Boost",
    role: "Marketing Director",
    content: "Their content strategy and social media designs drove our engagement through the roof. Creative, strategic, and results-driven. Highly recommended!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face&auto=format"
  },
  {
    id: 4,
    name: "David Park",
    company: "InnovateCorp",
    role: "CTO",
    content: "Exceptional technical expertise and attention to detail. They delivered a complex web application on time and exceeded all our expectations.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face&auto=format"
  }
];

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Hear what our{" "}
              <span className="bg-gradient-hero bg-clip-text text-transparent">
                clients are saying
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Don't just take our word for it. See how we've helped businesses 
              like yours achieve remarkable growth and success.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="text-muted-foreground">
                4.9/5 from 50+ reviews
              </span>
            </div>
          </div>

          {/* Right Content - Sliding Testimonials */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="w-full flex-shrink-0">
                    <Card className="bg-card/80 backdrop-blur-sm border-border/50 shadow-soft mx-2">
                      <CardContent className="p-8">
                        <div className="space-y-6">
                          <div className="flex text-yellow-500">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-current" />
                            ))}
                          </div>
                          
                          <blockquote className="text-lg text-card-foreground leading-relaxed">
                            "{testimonial.content}"
                          </blockquote>
                          
                          <div className="flex items-center space-x-4">
                            <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                              <p className="font-semibold text-card-foreground">
                                {testimonial.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {testimonial.role}, {testimonial.company}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-center space-x-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevSlide}
                className="rounded-full hover:bg-primary hover:text-primary-foreground"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={nextSlide}
                className="rounded-full hover:bg-primary hover:text-primary-foreground"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-2 mt-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-primary' : 'bg-muted-foreground/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;