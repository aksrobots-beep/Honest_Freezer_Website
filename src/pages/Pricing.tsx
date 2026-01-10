import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";

const Pricing = () => {
  const pricingFactors = [
    "Number of units",
    "Location type",
    "Branding requirements",
    "Contract duration",
    "Support level needed"
  ];

  const includedFeatures = [
    "Honest Freezer unit",
    "Smart payment system",
    "CCTV monitoring",
    "Cloud dashboard access",
    "Installation service",
    "Regular maintenance",
    "Technical support",
    "Software updates"
  ];

  const plans = [
    {
      name: "Starter",
      description: "Perfect for trying out Honest Freezer",
      features: [
        "1 Honest Freezer unit",
        "Basic branding options",
        "Standard support",
        "Monthly reporting"
      ],
      cta: "Get Started"
    },
    {
      name: "Business",
      description: "For growing businesses",
      features: [
        "2-5 Honest Freezer units",
        "Custom branding",
        "Priority support",
        "Real-time analytics",
        "Dedicated account manager"
      ],
      highlight: true,
      cta: "Most Popular"
    },
    {
      name: "Enterprise",
      description: "For large-scale deployments",
      features: [
        "6+ Honest Freezer units",
        "Full customization",
        "24/7 premium support",
        "API integration",
        "Custom reporting",
        "Volume discounts"
      ],
      cta: "Contact Sales"
    }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-up">
            <h1 className="text-4xl md:text-5xl font-bold">
              Flexible <span className="gradient-text">Pricing</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We believe in transparent, honest pricing that works for your business. 
              Get a customized quote based on your specific needs.
            </p>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16">
        <div className="container-section">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div 
                key={plan.name}
                className={`rounded-3xl p-8 ${
                  plan.highlight 
                    ? 'bg-primary text-primary-foreground shadow-xl scale-105' 
                    : 'bg-card border border-border'
                }`}
              >
                {plan.highlight && (
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-accent text-accent-foreground rounded-full mb-4">
                    Recommended
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`mb-6 ${plan.highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {plan.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className={`w-4 h-4 ${
                        plan.highlight ? 'text-accent' : 'text-success'
                      }`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact">
                  <Button 
                    variant={plan.highlight ? "accent" : "outline"} 
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-muted">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">What's Included in Every Plan</h2>
              <p className="text-muted-foreground">
                Regardless of which plan you choose, every Honest Freezer deployment 
                includes everything you need to start selling.
              </p>
              <ul className="grid grid-cols-2 gap-4">
                {includedFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Pricing Depends On</h2>
              <p className="text-muted-foreground">
                We customize every quote to match your specific situation and needs.
              </p>
              <ul className="space-y-4">
                {pricingFactors.map((factor) => (
                  <li key={factor} className="flex items-center gap-3 p-4 bg-card rounded-xl">
                    <HelpCircle className="w-5 h-5 text-primary" />
                    <span className="font-medium">{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-section text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Get Your Custom Quote</h2>
            <p className="text-muted-foreground">
              Tell us about your needs and we'll prepare a transparent, no-obligation 
              quote tailored to your business.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Request Pricing
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
