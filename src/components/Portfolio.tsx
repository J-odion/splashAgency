import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Calendar, Code, ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Modern e-commerce solution with advanced analytics and payment integration.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop&auto=format",
    stack: ["React", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
    timeline: "3 months",
    link: "#",
    category: "Web Development"
  },
  {
    id: 2,
    title: "SaaS Dashboard",
    description: "Comprehensive analytics dashboard with real-time data visualization and reporting.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&auto=format",
    stack: ["Vue.js", "Express", "MongoDB", "Chart.js", "AWS"],
    timeline: "4 months",
    link: "#",
    category: "SaaS Development"
  },
  {
    id: 3,
    title: "Brand Identity & Website",
    description: "Complete brand overhaul with custom website design and social media strategy.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop&auto=format",
    stack: ["Figma", "React", "Framer Motion", "Sanity CMS"],
    timeline: "2 months",
    link: "#",
    category: "Design & Branding"
  },
  {
    id: 4,
    title: "Mobile-First Web App",
    description: "Progressive web application optimized for mobile-first user experience.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&auto=format",
    stack: ["React Native", "Firebase", "Redux", "PWA"],
    timeline: "5 months",
    link: "#",
    category: "Mobile Development"
  },
  {
    id: 5,
    title: "Content Management System",
    description: "Custom CMS solution with advanced content workflows and multi-user collaboration.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop&auto=format",
    stack: ["Next.js", "GraphQL", "Prisma", "Vercel"],
    timeline: "6 months",
    link: "#",
    category: "Content Management"
  }
];

const Portfolio = () => {
  const [currentProject, setCurrentProject] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      if (e.deltaY > 0 && currentProject < projects.length - 1) {
        setCurrentProject(prev => prev + 1);
      } else if (e.deltaY < 0 && currentProject > 0) {
        setCurrentProject(prev => prev - 1);
      } else if (e.deltaY > 0 && currentProject === projects.length - 1) {
        // Allow scrolling to next section
        setIsInView(false);
        window.scrollBy(0, 100);
      } else if (e.deltaY < 0 && currentProject === 0) {
        // Allow scrolling to previous section
        setIsInView(false);
        window.scrollBy(0, -100);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentProject < projects.length - 1) {
        setCurrentProject(prev => prev + 1);
      } else if (e.key === 'ArrowLeft' && currentProject > 0) {
        setCurrentProject(prev => prev - 1);
      }
    };

    if (isInView) {
      document.addEventListener('wheel', handleWheel, { passive: false });
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('wheel', handleWheel);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isInView, currentProject]);

  const nextProject = () => {
    if (currentProject < projects.length - 1) {
      setCurrentProject(prev => prev + 1);
    }
  };

  const prevProject = () => {
    if (currentProject > 0) {
      setCurrentProject(prev => prev - 1);
    }
  };

  const project = projects[currentProject];

  return (
    <section ref={sectionRef} className="h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="container mx-auto px-6 pt-20 pb-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="bg-gradient-hero bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our recent work and see how we've helped businesses achieve their digital goals.
          </p>
        </div>
      </div>

      {/* Project Display */}
      <div className="flex-1 container mx-auto px-6 flex items-center">
        <div className="w-full max-w-7xl mx-auto">
          <Card className="bg-card/80 backdrop-blur-sm border-border/50 shadow-strong overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative overflow-hidden h-96 lg:h-auto">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="space-y-6">
                  <div>
                    <Badge variant="secondary" className="mb-3">
                      {project.category}
                    </Badge>
                    <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm font-medium text-muted-foreground">
                      <Code className="w-4 h-4" />
                      <span>Tech Stack</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Timeline: {project.timeline}</span>
                  </div>

                  {/* CTA */}
                  <div className="pt-4">
                    <Button 
                      variant="cta" 
                      className="group"
                      onClick={() => window.open(project.link, '_blank')}
                    >
                      Visit Project
                      <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </div>

      {/* Navigation */}
      <div className="container mx-auto px-6 pb-8">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Button
            variant="outline"
            onClick={prevProject}
            disabled={currentProject === 0}
            className="rounded-full hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          {/* Project Indicators */}
          <div className="flex space-x-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentProject(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentProject 
                    ? 'w-8 bg-primary' 
                    : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            onClick={nextProject}
            disabled={currentProject === projects.length - 1}
            className="rounded-full hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;