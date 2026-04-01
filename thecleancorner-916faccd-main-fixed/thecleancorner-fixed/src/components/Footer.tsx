import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">
                The Clean <span className="text-gradient">Corner</span>
              </h3>
              <p className="text-muted-foreground text-sm">
                Professional home cleaning services
              </p>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-muted-foreground">
              Ready to transform your home?
            </p>
            <Link 
              to="/booknow" 
              className="text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              Book a cleaning today →
            </Link>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground space-y-2">
          <div className="flex justify-center gap-6">
            <Link to="/about" className="text-primary hover:text-primary/80 transition-colors">
              About Us
            </Link>
            <Link to="/customer-service-policy" className="text-primary hover:text-primary/80 transition-colors">
              Customer Service Policy
            </Link>
          </div>
          <p>© {new Date().getFullYear()} The Clean Corner. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;