import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { 
  ShieldCheck, 
  Eye, 
  Wifi, 
  Lock, 
  Thermometer,
  Bell,
  BarChart3,
  Clock,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import securityCamera from "@/assets/security-camera.jpg";

const Features = () => {
  const features = [
    {
      icon: Eye,
      title: "CCTV Monitoring",
      description: "Built-in camera records all transactions for complete transparency and security.",
      highlight: true
    },
    {
      icon: Lock,
      title: "Secure Access",
      description: "The freezer only unlocks after successful payment, preventing unauthorized access."
    },
    {
      icon: Wifi,
      title: "Always Connected",
      description: "Real-time connectivity allows remote monitoring and instant alerts."
    },
    {
      icon: Thermometer,
      title: "Temperature Control",
      description: "Smart sensors maintain optimal temperature and alert if issues arise."
    },
    {
      icon: Bell,
      title: "Instant Alerts",
      description: "Get notified about low stock, temperature changes, or maintenance needs."
    },
    {
      icon: BarChart3,
      title: "Sales Analytics",
      description: "Track sales, popular products, and peak hours through your dashboard."
    },
    {
      icon: Clock,
      title: "24/7 Operation",
      description: "Designed for continuous operation without staff supervision."
    },
    {
      icon: ShieldCheck,
      title: "Tamper Detection",
      description: "Advanced sensors detect and report any unauthorized tampering attempts."
    }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ice text-ice-foreground text-sm font-medium">
              <ShieldCheck className="w-4 h-4" />
              Security First
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">
              Features That <span className="gradient-text">Build Trust</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Every feature of Honest Freezer is designed with security, reliability, 
              and ease of use in mind. Because trust is our foundation.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16">
        <div className="container-section">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className={`rounded-2xl p-6 transition-all animate-fade-up ${
                  feature.highlight 
                    ? 'bg-primary text-primary-foreground shadow-lg' 
                    : 'bg-card hover:shadow-lg'
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  feature.highlight ? 'bg-primary-foreground/20' : 'bg-ice'
                }`}>
                  <feature.icon className={`w-6 h-6 ${
                    feature.highlight ? 'text-primary-foreground' : 'text-primary'
                  }`} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className={`text-sm ${
                  feature.highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'
                }`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CCTV Section */}
      <section className="py-20 bg-muted">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img src={securityCamera} alt="CCTV Security Monitoring" className="w-full h-auto" />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">
                Transparency Through Technology
              </h2>
              <p className="text-lg text-muted-foreground">
                Our integrated CCTV system isn't just about security — it's about honesty. 
                Every transaction is recorded, creating a transparent environment that 
                protects both customers and business owners.
              </p>
              <div className="space-y-4">
                {[
                  "All transactions visually recorded",
                  "Footage accessible to business owners",
                  "Deterrent against misuse",
                  "Evidence for dispute resolution",
                  "PDPA compliant recording practices"
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-card rounded-xl border-l-4 border-accent">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> CCTV monitoring notices are clearly displayed on 
                  all Honest Freezer units. Customers are informed that their transactions 
                  are being recorded for security purposes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fair Use Principles */}
      <section className="py-20">
        <div className="container-section">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Fair Use Principles</h2>
              <p className="text-muted-foreground text-lg">
                We believe in creating a system that's fair for everyone involved.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "For Customers",
                  points: [
                    "Clear pricing displayed",
                    "Quality products guaranteed",
                    "Secure payment process",
                    "Easy support access"
                  ]
                },
                {
                  title: "For Businesses",
                  points: [
                    "Inventory protection",
                    "Real-time monitoring",
                    "Detailed sales data",
                    "Minimal maintenance"
                  ]
                },
                {
                  title: "For Locations",
                  points: [
                    "Professional appearance",
                    "No staff required",
                    "Quiet operation",
                    "Space efficient"
                  ]
                }
              ].map((section) => (
                <div key={section.title} className="bg-card rounded-2xl p-6">
                  <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
                  <ul className="space-y-3">
                    {section.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-success" />
                        <span className="text-muted-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 frost-bg">
        <div className="container-section text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Experience the Difference</h2>
            <p className="text-muted-foreground">
              See how our features work together to create a seamless, secure vending experience.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Schedule a Demo
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Features;
