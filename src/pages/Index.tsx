import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { 
  ShieldCheck, 
  Smartphone, 
  IceCream2, 
  Building2, 
  Factory, 
  GraduationCap, 
  Dumbbell, 
  PartyPopper,
  QrCode,
  CreditCard,
  ThumbsUp,
  ArrowRight,
  CheckCircle2,
  Eye,
  Gift,
  Sparkles
} from "lucide-react";
import freezerProduct from "@/assets/freezer-product.jpg";
import iceCreamMascot from "@/assets/ice-cream-mascot.png";
import birthdayCake from "@/assets/birthday-cake.png";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-5" />
        <div className="container-section py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ice text-ice-foreground text-sm font-medium">
                <IceCream2 className="w-4 h-4" />
                Smart Ice Cream Vending
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                The <span className="gradient-text">Honest</span> Way to Sell Ice Cream
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Scan, pay, enjoy. Our smart freezer makes ice cream vending simple, 
                secure, and completely self-service. No staff needed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button variant="hero" size="xl">
                    Request a Demo
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/how-it-works">
                  <Button variant="outline" size="xl">
                    See How It Works
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-4 flex-wrap">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  No staff required
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  24/7 operation
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  CCTV secured
                </div>
              </div>
            </div>
            <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={freezerProduct} 
                  alt="Honest Freezer - Smart Ice Cream Vending Machine" 
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">100% Secure</p>
                    <p className="text-xs text-muted-foreground">CCTV Monitored</p>
                  </div>
                </div>
              </div>
              {/* Mascot floating */}
              <div className="absolute -top-4 -right-4 w-24 h-24 animate-float" style={{ animationDelay: "0.5s" }}>
                <img src={iceCreamMascot} alt="Ice Cream Mascot" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon - Birthday Cake Promo */}
      <section className="py-12 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
        <div className="container-section">
          <div className="relative bg-card rounded-3xl p-8 lg:p-12 shadow-xl overflow-hidden animate-pulse-glow">
            <div className="absolute top-0 right-0 w-64 h-64 opacity-20">
              <Sparkles className="w-full h-full text-primary" />
            </div>
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-bold">
                  <Gift className="w-4 h-4" />
                  COMING SOON
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">
                  FREE 7-Inch <span className="gradient-text">Birthday Cake!</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Celebrate your special day with a complimentary birthday cake from Honest Freezer. 
                  Stay tuned for our exciting birthday promotion!
                </p>
                <div className="flex items-center gap-4">
                  <Link to="/contact">
                    <Button variant="hero" size="lg">
                      Get Notified
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="relative">
                  <img 
                    src={birthdayCake} 
                    alt="Free Birthday Cake Promotion" 
                    className="w-64 h-64 object-contain animate-float"
                  />
                  <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                    FREE!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="py-20 frost-bg">
        <div className="container-section">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to ice cream happiness. No queues, no waiting, no hassle.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: QrCode, 
                step: "01", 
                title: "Scan QR Code", 
                description: "Use your smartphone to scan the QR code displayed on the freezer." 
              },
              { 
                icon: CreditCard, 
                step: "02", 
                title: "Pay Securely", 
                description: "Complete your payment through our secure mobile payment system." 
              },
              { 
                icon: ThumbsUp, 
                step: "03", 
                title: "Grab & Enjoy", 
                description: "The freezer unlocks. Pick your favorite ice cream and enjoy!" 
              },
            ].map((item, index) => (
              <div 
                key={item.step} 
                className="relative bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  {item.step}
                </div>
                <div className="w-16 h-16 rounded-2xl bg-ice flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/how-it-works">
              <Button variant="outline" size="lg">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                Why Choose Honest Freezer?
              </h2>
              <div className="space-y-6">
                {[
                  { 
                    icon: ShieldCheck, 
                    title: "Secure & Transparent", 
                    description: "Built-in CCTV monitoring ensures fair use and protects your inventory. Complete transparency for peace of mind." 
                  },
                  { 
                    icon: Smartphone, 
                    title: "Cashless Convenience", 
                    description: "Modern QR-code payment system. No cash handling, no coin jams, no maintenance headaches." 
                  },
                  { 
                    icon: Eye, 
                    title: "24/7 Self-Service", 
                    description: "Operates around the clock without staff. Perfect for high-traffic locations where convenience matters." 
                  },
                ].map((benefit, index) => (
                  <div 
                    key={benefit.title} 
                    className="flex gap-4 p-4 rounded-xl hover:bg-muted transition-colors animate-fade-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-ice rounded-3xl p-8 lg:p-12">
                <div className="bg-card rounded-2xl p-6 shadow-xl">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-success" />
                    Our Honesty Promise
                  </h4>
                  <ul className="space-y-3 text-sm">
                    {[
                      "Transparent pricing displayed on screen",
                      "CCTV ensures fair transactions",
                      "Real-time inventory tracking",
                      "Digital receipts for every purchase",
                      "Customer support when you need it"
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-success mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* Floating mascot */}
              <div className="absolute -bottom-8 -right-8 w-32 h-32">
                <img src={iceCreamMascot} alt="" className="w-full h-full object-contain animate-float" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-muted">
        <div className="container-section">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Perfect For Any Location
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From shopping malls to office buildings, Honest Freezer fits seamlessly into any environment.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Building2, title: "Shopping Malls", description: "High foot traffic, impulse purchases" },
              { icon: Factory, title: "Offices & Factories", description: "Staff convenience, no management needed" },
              { icon: GraduationCap, title: "Schools & Campuses", description: "Safe, supervised treats for students" },
              { icon: Dumbbell, title: "Gyms & Sports Centres", description: "Post-workout refreshment" },
              { icon: PartyPopper, title: "Events & Pop-ups", description: "Temporary installations, quick setup" },
              { icon: Building2, title: "Condominiums", description: "Resident amenity, passive income" },
            ].map((useCase, index) => (
              <div 
                key={useCase.title}
                className="bg-card rounded-xl p-6 hover:shadow-lg transition-shadow animate-fade-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-ice flex items-center justify-center mb-4">
                  <useCase.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{useCase.title}</h3>
                <p className="text-sm text-muted-foreground">{useCase.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/use-cases">
              <Button variant="default" size="lg">
                Explore All Use Cases
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20">
        <div className="container-section">
          <div className="bg-foreground rounded-3xl p-8 lg:p-16 text-primary-foreground">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Built on Trust & Transparency
                </h2>
                <p className="text-primary-foreground/80 text-lg">
                  Every Honest Freezer is equipped with CCTV monitoring to ensure fair use 
                  and protect both customers and business owners. We believe in complete 
                  transparency — it's in our name.
                </p>
                <div className="flex items-center gap-4 p-4 bg-primary-foreground/10 rounded-xl">
                  <Eye className="w-8 h-8 text-accent" />
                  <div>
                    <p className="font-semibold">CCTV Notice</p>
                    <p className="text-sm text-primary-foreground/70">
                      All transactions are recorded for security purposes
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Uptime Guarantee", value: "99.9%" },
                  { label: "Transaction Success Rate", value: "99.5%" },
                  { label: "Customer Satisfaction", value: "4.8/5" },
                ].map((stat) => (
                  <div key={stat.label} className="flex justify-between items-center p-4 bg-primary-foreground/5 rounded-xl">
                    <span className="text-primary-foreground/80">{stat.label}</span>
                    <span className="text-2xl font-bold text-accent">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 frost-bg">
        <div className="container-section text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join the growing number of businesses using Honest Freezer to serve 
              customers better. Request a demo today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="hero" size="xl">
                  Request a Demo
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="xl">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;