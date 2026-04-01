import BookingSection from "@/components/BookingSection";
import logo from "@/assets/logo.png";
import { Link } from "react-router-dom";
import { Sparkles, Clock, ShieldCheck, Star } from "lucide-react";

const BookNow = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="w-full bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-20">
        <div className="container mx-auto px-6 flex items-center justify-between h-16">
          <Link to="/" aria-label="Go to homepage" className="flex items-center gap-3">
            <img src={logo} alt="The Clean Corner Logo" className="w-12 h-12 object-contain" />
            <span className="font-bold text-lg text-foreground hidden sm:block" style={{ fontFamily: "'Playfair Display', serif" }}>
              The Clean Corner
            </span>
          </Link>
          <Link 
            to="/" 
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-12 md:py-16">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Online Booking</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Book Your <span className="text-gradient">Cleaning</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-4">
            Schedule your professional cleaning service in just a few clicks. Pick your date, choose your service, and we'll handle the rest.
          </p>
          {/* 15% off promo */}
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 rounded-full px-5 py-2 mt-2">
            <span className="text-yellow-300 font-semibold text-sm">🎉 New client? You get 15% OFF your first clean — mention it when booking!</span>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="container mx-auto px-6 -mt-4 mb-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {[
            { icon: Clock, label: "Quick & Easy", desc: "Book in under 2 minutes" },
            { icon: ShieldCheck, label: "100% Secure", desc: "Your info is protected" },
            { icon: Star, label: "Top Rated", desc: "Trusted by locals" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 bg-card border border-border rounded-xl p-4 shadow-sm">
              <div className="bg-primary/10 rounded-lg p-2">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Form */}
      <div className="container mx-auto px-6 pb-16">
        <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden bg-card border border-border shadow-lg">
          <iframe
            src="https://thecleancorner.bookingkoala.com/booknow?embed=true"
            style={{ border: "none", height: "1000px" }}
            width="100%"
            scrolling="yes"
            title="Book a cleaning service"
          />
        </div>
        <p className="text-center text-muted-foreground text-sm mt-6">
          Need help? <Link to="/#contact" className="text-primary hover:underline">Contact us</Link> and we'll assist you with your booking.
        </p>
      </div>
    </main>
  );
};

export default BookNow;
