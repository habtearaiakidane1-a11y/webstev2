import { Sparkles, Home, Sofa, Bed, Leaf, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Home,
    title: "Regular Home Cleaning",
    description: "Weekly, bi-weekly, or monthly cleaning to keep your home consistently fresh and tidy.",
  },
  {
    icon: Sparkles,
    title: "Deep Cleaning",
    description: "Thorough top-to-bottom cleaning including baseboards, windows, and hard-to-reach areas.",
  },
  {
    icon: Sofa,
    title: "Living Spaces",
    description: "Comprehensive cleaning of living rooms, dining areas, and common spaces your family enjoys.",
  },
  {
    icon: Bed,
    title: "Bedrooms & Bathrooms",
    description: "Detailed cleaning and sanitization for your most personal spaces.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Options",
    description: "Green cleaning solutions that are safe for your family, pets, and the environment.",
  },
  {
    icon: Shield,
    title: "Move In/Out Cleaning",
    description: "Complete deep cleaning for moving transitions—leave it spotless or start fresh.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Our <span className="text-gradient">Services</span>
        </h2>
        <p className="text-muted-foreground text-center text-lg mb-16 max-w-2xl mx-auto">
          Tailored cleaning solutions for every room in your home
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="bg-secondary/30 border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/5"
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;