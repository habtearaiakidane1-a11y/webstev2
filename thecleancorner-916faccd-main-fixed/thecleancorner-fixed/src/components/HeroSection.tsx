import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles, Home, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const refreshPage = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-background/60" />
      
      {/* Logo + Nav in top */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
        <button onClick={refreshPage} aria-label="Go to top">
          <img src={logo} alt="The Clean Corner Logo" className="w-20 h-20 md:w-24 md:h-24 object-contain cursor-pointer" />
        </button>
        <nav className="flex items-center gap-4">
          <Link to="/about" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors bg-background/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border">
            About Us
          </Link>
          <Link to="/booknow" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors bg-primary/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-primary/30">
            Book Now
          </Link>
        </nav>
      </div>
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* 15% off promo badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400/20 border border-yellow-400/40 mb-4 animate-pulse">
          <Tag className="w-4 h-4 text-yellow-400" />
          <span className="text-sm font-semibold text-yellow-300">🎉 15% OFF your first clean — new clients only!</span>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Professional Home Cleaning</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
          The Clean
          <span className="block text-gradient">Corner</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
          Premium cleaning services for homes, apartments, and residential spaces.
        </p>
        <p className="text-xl md:text-2xl font-semibold text-foreground mb-10">
          Spotless homes. Healthy living. Peace of mind.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            asChild
            className="text-lg px-8 py-6 glow-primary hover:scale-105 transition-transform"
          >
            <Link to="/booknow">Book Now</Link>
          </Button>
          <a 
            href="#services" 
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>View Our Services</span>
          </a>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;