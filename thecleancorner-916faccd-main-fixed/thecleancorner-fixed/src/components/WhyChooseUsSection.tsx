import { Shield, Clock, Award, Users, CheckCircle, Leaf } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Trusted & Reliable",
    description: "Background-checked, trained professionals who treat your home with care and respect your privacy.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "We work around your schedule. Mornings, afternoons, or weekends—we're there when it's convenient for you.",
  },
  {
    icon: Award,
    title: "Premium Products",
    description: "High-quality, family-safe cleaning products that are tough on dirt but gentle on your home.",
  },
  {
    icon: Users,
    title: "Same Team Every Visit",
    description: "Consistent cleaning crews who know your home and preferences for a personalized experience.",
  },
  {
    icon: CheckCircle,
    title: "Satisfaction Guarantee",
    description: "100% satisfaction guarantee. If you're not happy with our work, we'll make it right at no extra cost.",
  },
  {
    icon: Leaf,
    title: "Pet & Family Friendly",
    description: "Eco-friendly cleaning options that are safe for kids, pets, and everyone in your household.",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section id="why-us" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Why <span className="text-gradient">Choose Us</span>
        </h2>
        <p className="text-muted-foreground text-center text-lg mb-16 max-w-2xl mx-auto">
          The Clean Corner difference — where care meets a sparkling clean home
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="flex items-start gap-4 p-6 rounded-2xl bg-secondary/30 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;