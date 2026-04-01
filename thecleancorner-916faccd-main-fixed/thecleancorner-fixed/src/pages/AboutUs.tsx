import logo from "@/assets/logo.png";
import { Link } from "react-router-dom";
import { Sparkles, Heart, Leaf, ShieldCheck, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";

const values = [
  {
    icon: Heart,
    title: "Care in Every Detail",
    desc: "We treat your home like our own. Every corner, every surface — cleaned with genuine care and attention.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Products",
    desc: "We use green, non-toxic cleaning products that are safe for your kids, your pets, and the planet.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted & Insured",
    desc: "Fully insured and background-checked. You can feel completely at ease having us in your home.",
  },
  {
    icon: Star,
    title: "Consistent Quality",
    desc: "We don't cut corners. Our checklists and standards mean you get the same great clean every single visit.",
  },
  {
    icon: Users,
    title: "Local Ottawa Team",
    desc: "We're your neighbours — a small, local Ottawa business that genuinely cares about this community.",
  },
  {
    icon: Sparkles,
    title: "Satisfaction Guaranteed",
    desc: "Not happy with something? We'll come back and make it right. No questions asked.",
  },
];

const AboutUs = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* Nav */}
      <div className="w-full bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-20">
        <div className="container mx-auto px-6 flex items-center justify-between h-16">
          <Link to="/" aria-label="Go to homepage" className="flex items-center gap-3">
            <img src={logo} alt="The Clean Corner Logo" className="w-12 h-12 object-contain" />
            <span
              className="font-bold text-lg text-foreground hidden sm:block"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The Clean Corner
            </span>
          </Link>
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-16 md:py-24">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Ottawa's Cleaning Crew</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-gradient">The Clean Corner</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            We're a locally-owned residential cleaning company based in Ottawa, built on the belief that a clean home is a happy home.
          </p>
        </div>
      </div>

      {/* Story */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Our <span className="text-gradient">Story</span>
            </h2>
            <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
              <p>
                The Clean Corner was born right here in Ottawa with one simple goal: to give homeowners back their time. We know life gets busy — between work, family, and everything in between, cleaning often falls to the bottom of the list. That's where we come in.
              </p>
              <p>
                We started as a small, passionate team that believed professional cleaning didn't have to be impersonal. We built our business on showing up on time, communicating clearly, and — most importantly — actually doing a great job every single visit.
              </p>
              <p>
                Today, we proudly serve families, professionals, and homeowners all across Ottawa. Whether it's a routine weekly clean or a full deep clean before guests arrive, we bring the same energy, products, and standards every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            What We <span className="text-gradient">Stand For</span>
          </h2>
          <p className="text-muted-foreground text-center text-lg mb-14 max-w-xl mx-auto">
            These aren't just words on a page — they're how we operate every single day.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-secondary/30 border border-border rounded-2xl p-6 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First-time offer CTA */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/30 rounded-3xl p-10">
            <div className="text-5xl font-extrabold text-primary mb-2">15% OFF</div>
            <h3 className="text-2xl font-bold mb-3">Your First Clean</h3>
            <p className="text-muted-foreground mb-8">
              New to The Clean Corner? We'd love to earn your trust. Book your first cleaning and get 15% off — no catch, no fine print.
            </p>
            <Button size="lg" asChild className="text-lg px-8 py-6 glow-primary hover:scale-105 transition-transform">
              <Link to="/booknow">Claim Your Discount</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AboutUs;
