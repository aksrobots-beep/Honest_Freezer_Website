import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Target, 
  Eye, 
  Heart, 
  Lightbulb, 
  ExternalLink,
  CheckCircle2,
  Building2,
  Cpu,
  UtensilsCrossed,
  Wind,
  Users,
  Award,
  Clock,
  MapPin,
  Phone,
  Mail,
  Globe,
  Snowflake,
  ShieldCheck,
  Zap
} from "lucide-react";
import akLogo from "@/assets/ak-logo.png";
import freezerProduct from "@/assets/freezer-product.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Honesty",
      description: "Transparent business practices. Every transaction is fair, every price is clear."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Cutting-edge technology that makes vending simple and efficient."
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "CCTV monitoring ensures trust and accountability in every transaction."
    },
    {
      icon: Target,
      title: "Reliability",
      description: "Consistent performance you can count on, 24 hours a day, 7 days a week."
    }
  ];

  const divisions = [
    {
      icon: UtensilsCrossed,
      title: "Kitchen Equipment",
      description: "Professional kitchen tools including Rational Combi Ovens",
      link: "https://www.aksuccess.com.my/"
    },
    {
      icon: Cpu,
      title: "Commercial Robots",
      description: "Delivery and cleaning robots for multiple industries",
      link: "https://www.aksuccess.com.my/"
    },
    {
      icon: Building2,
      title: "Packaging Machinery",
      description: "Industrial packaging systems for production lines",
      link: "https://www.aksuccess.com.my/"
    },
    {
      icon: Wind,
      title: "Air Purifiers",
      description: "AK Natura diffusers and scent systems",
      link: "https://www.aksuccess.com.my/"
    },
    {
      icon: Snowflake,
      title: "Frozen Foods",
      description: "Pak Andi Desserts and ready-to-eat meals",
      link: "https://www.aksuccess.com.my/"
    },
    {
      icon: Zap,
      title: "Smart Vending",
      description: "Honest Freezer - unmanned retail solutions",
      link: "/product"
    }
  ];

  const stats = [
    { value: "2009", label: "Year Established" },
    { value: "15+", label: "Years Experience" },
    { value: "6", label: "Business Divisions" },
    { value: "1000+", label: "Clients Served" }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground to-primary/20" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="container-section relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8 animate-fade-up">
              <div className="flex items-center gap-4">
                <img src={akLogo} alt="AK Success" className="h-16 w-auto brightness-0 invert" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Innovate & Elevate<br />
                <span className="text-primary">with AK Success</span>
              </h1>
              <p className="text-xl text-white/80 max-w-lg">
                Your trusted partner in Kitchen, Robotics and Machineries Supply — 
                driving efficiency and automation across Malaysia since 2009.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://www.aksuccess.com.my/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button size="xl" className="bg-white text-foreground hover:bg-white/90 gap-2">
                    <Globe className="w-5 h-5" />
                    Visit Main Website
                  </Button>
                </a>
                <Link to="/contact">
                  <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden lg:block animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-accent/30 rounded-3xl blur-2xl" />
                <img 
                  src={freezerProduct} 
                  alt="Honest Freezer" 
                  className="relative rounded-2xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container-section">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <p className="text-4xl md:text-5xl font-bold">{stat.value}</p>
                <p className="text-sm text-primary-foreground/80 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 lg:py-28">
        <div className="container-section">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 animate-fade-up">
              <p className="section-label">ABOUT THE COMPANY</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                AK Success Sdn Bhd
              </h2>
              <p className="text-sm text-muted-foreground mb-8">
                Registration No: 843800-T (200901000876)
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-fade-up">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">AK Success Sdn Bhd</strong> is a trusted 
                  supplier of commercial solutions, primarily serving the Manufacturing, Industrial, 
                  Food & Beverages, and Hospitality sectors in Malaysia.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We drive efficiency and automation through innovative technology — from professional 
                  kitchen equipment and commercial robots to smart vending systems and air purification solutions.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Honest Freezer</strong> is our flagship smart vending 
                  product, designed to transform unmanned retail with transparency, security, and convenience.
                </p>
              </div>
              <div className="bg-gradient-to-br from-ice to-primary/10 rounded-3xl p-8 animate-fade-up" style={{ animationDelay: "0.1s" }}>
                <div className="flex items-center gap-4 mb-6">
                  <img src={akLogo} alt="AK Success" className="h-14 w-auto" />
                  </div>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      16, Latitude, Jalan Subang 7,<br />
                      Taman Industri Subang,<br />
                      47500 Subang Jaya, Selangor
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="text-muted-foreground">+603 8011 4848</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="text-muted-foreground">andy@aksuccess.com.my</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Divisions */}
      <section className="py-20 bg-muted">
        <div className="container-section">
          <div className="text-center mb-16 animate-fade-up">
            <p className="section-label">OUR BUSINESS DIVISIONS</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Complete Commercial Solutions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From kitchen equipment to robotics, we provide end-to-end solutions 
              for modern businesses across multiple industries.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((division, index) => (
              <a 
                key={division.title}
                href={division.link}
                target={division.link.startsWith("http") ? "_blank" : undefined}
                rel={division.link.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <division.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {division.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{division.description}</p>
                <span className="text-sm text-primary font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Freezer Section */}
      <section className="py-20 lg:py-28">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-fade-up">
              <div>
                <p className="section-label">OUR FLAGSHIP PRODUCT</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Why We Built <span className="text-primary">Honest Freezer</span>
                </h2>
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p className="text-lg">
                  Traditional vending often disappointed both customers and operators — 
                  unreliable machines, unclear pricing, and a lack of trust.
                </p>
                <p>
                  We set out to change that. <strong className="text-foreground">Honest Freezer</strong> combines 
                  modern QR payment technology with CCTV transparency, creating a system where 
                  everyone wins — customers get convenience, operators get peace of mind.
                </p>
                <p>
                  Today, Honest Freezer serves businesses across Malaysia, and we're just getting started.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link to="/product">
                  <Button size="lg">
                    Explore Honest Freezer
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/how-it-works">
                  <Button variant="outline" size="lg">
                    How It Works
                  </Button>
                </Link>
              </div>
            </div>
            <div className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <div className="bg-card rounded-3xl p-8 shadow-xl border border-border">
                <div className="flex items-center gap-3 mb-6">
                  <ShieldCheck className="w-8 h-8 text-success" />
                  <h3 className="font-bold text-xl">The Honest Promise</h3>
                </div>
                <div className="grid gap-4">
                  {[
                    { icon: Eye, text: "Transparent pricing on every screen" },
                    { icon: ShieldCheck, text: "CCTV ensures fair transactions" },
                    { icon: Zap, text: "Real-time inventory tracking" },
                    { icon: CheckCircle2, text: "Digital receipts instantly" },
                    { icon: Clock, text: "24/7 customer support" }
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-4 p-3 bg-muted rounded-xl">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-foreground to-foreground/95 text-white">
        <div className="container-section">
          <div className="text-center mb-16 animate-fade-up">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">OUR VALUES</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Drives Us</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              These principles guide everything we do, from product design to customer service.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={value.title}
                className="bg-white/5 backdrop-blur rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-colors animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-white/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container-section">
          <div className="text-center mb-16 animate-fade-up">
            <p className="section-label">OUR VISION</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Building the Future of Retail
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
              To be the most trusted name in smart retail solutions across Southeast Asia, 
              known for our commitment to honesty, innovation, and customer success.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Users, title: "Customer First", description: "Every decision starts with our customers' needs" },
              { icon: Award, title: "Excellence", description: "We never compromise on quality or service" },
              { icon: Globe, title: "Growth", description: "Expanding across Southeast Asia and beyond" }
            ].map((item, index) => (
              <div key={item.title} className="text-center animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container-section text-center">
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
              Ready to Partner with Us?
            </h2>
            <p className="text-xl text-primary-foreground/80">
              Whether you're interested in Honest Freezer or any of our commercial solutions, 
              we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/contact">
                <Button size="xl" className="bg-white text-primary hover:bg-white/90">
                  Contact Us
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a 
                href="https://www.aksuccess.com.my/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10 gap-2">
                  <ExternalLink className="w-5 h-5" />
                  AK Success Website
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
