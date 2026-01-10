import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { 
  Palette, 
  Thermometer, 
  Monitor, 
  Box, 
  ArrowRight,
  CheckCircle2,
  Ruler
} from "lucide-react";
import heroFreezer from "@/assets/hero-freezer.jpg";

const Product = () => {
  const specs = [
    { label: "Dimensions", value: "H: 180cm × W: 70cm × D: 75cm" },
    { label: "Capacity", value: "Up to 200 items" },
    { label: "Temperature", value: "-18°C to -25°C" },
    { label: "Power", value: "220V / 50Hz" },
    { label: "Display", value: '10.1" LCD Touchscreen' },
    { label: "Connectivity", value: "4G / WiFi" },
  ];

  const features = [
    {
      icon: Monitor,
      title: "Smart Display",
      description: "High-visibility LCD screen shows products, prices, and QR code for easy scanning."
    },
    {
      icon: Thermometer,
      title: "Precise Cooling",
      description: "Advanced compressor maintains optimal temperature for perfect ice cream consistency."
    },
    {
      icon: Palette,
      title: "Custom Branding",
      description: "Full wrap customization available. Make it match your brand identity perfectly."
    },
    {
      icon: Box,
      title: "Robust Build",
      description: "Commercial-grade construction designed for high-traffic public spaces."
    }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-up">
              <h1 className="text-4xl md:text-5xl font-bold">
                Meet the <span className="gradient-text">Honest Freezer</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                A premium smart freezer designed for modern retail. Sleek, durable, 
                and built to operate 24/7 in any environment.
              </p>
              <Link to="/contact">
                <Button variant="hero" size="xl">
                  Request Product Info
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <img src={heroFreezer} alt="Honest Freezer Product" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted">
        <div className="container-section">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Designed for Business
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every detail of the Honest Freezer is engineered for reliability, 
              ease of use, and visual appeal.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="bg-card rounded-2xl p-6 hover:shadow-lg transition-shadow animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-ice flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-20">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                <Ruler className="w-4 h-4" />
                Technical Specifications
              </div>
              <h2 className="text-3xl font-bold">Built to Last</h2>
              <p className="text-muted-foreground">
                Commercial-grade components ensure years of reliable operation. 
                The Honest Freezer is designed for busy environments where 
                downtime isn't an option.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {specs.map((spec) => (
                  <div key={spec.label} className="p-4 bg-muted rounded-xl">
                    <p className="text-sm text-muted-foreground mb-1">{spec.label}</p>
                    <p className="font-semibold">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-ice rounded-3xl p-8 lg:p-12">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold">What's Included</h3>
                <ul className="space-y-3">
                  {[
                    "Honest Freezer unit",
                    "Smart payment system",
                    "CCTV monitoring system",
                    "Cloud management access",
                    "Installation service",
                    "1-year warranty",
                    "Technical support"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-success" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customization */}
      <section className="py-20 bg-foreground text-primary-foreground">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Make It Yours
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              Full customization options available. Add your logo, brand colors, 
              and messaging to create a cohesive brand experience for your customers.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              {["Full Wrap Design", "Logo Placement", "Color Matching", "Screen Graphics"].map((option) => (
                <span key={option} className="px-4 py-2 bg-primary-foreground/10 rounded-full text-sm">
                  {option}
                </span>
              ))}
            </div>
            <div className="pt-8">
              <Link to="/contact">
                <Button variant="accent" size="xl">
                  Discuss Customization
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Product;
