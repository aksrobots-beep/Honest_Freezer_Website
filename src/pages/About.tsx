import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Eye, Heart, Lightbulb } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Honesty",
      description: "We believe in transparent business. Every transaction is fair, every price is clear, every promise is kept."
    },
    {
      icon: Lightbulb,
      title: "Simplicity",
      description: "Technology should make life easier, not harder. Our solutions are designed to be intuitive for everyone."
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "CCTV monitoring isn't just security — it's our commitment to doing business in the open."
    },
    {
      icon: Target,
      title: "Reliability",
      description: "When you choose Honest Freezer, you choose a partner that delivers consistently, every single day."
    }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-up">
            <h1 className="text-4xl md:text-5xl font-bold">
              About <span className="gradient-text">AK Success</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We're on a mission to transform retail with smart, honest solutions 
              that benefit everyone — customers, businesses, and communities.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  AK Success Sdn Bhd was founded with a simple belief: retail can be 
                  better. We saw how traditional vending often disappointed both 
                  customers and operators — unreliable machines, unclear pricing, 
                  and a general lack of trust.
                </p>
                <p>
                  We set out to change that. The result is Honest Freezer — a smart 
                  vending solution that puts transparency first. By combining modern 
                  payment technology with CCTV transparency, we created a system where 
                  everyone wins.
                </p>
                <p>
                  Today, Honest Freezer serves businesses across Malaysia, from 
                  shopping malls to corporate offices. And we're just getting started.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-ice rounded-3xl p-8 lg:p-12">
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-5xl font-bold text-primary mb-2">AK Success</p>
                  <p className="text-muted-foreground">Sdn Bhd</p>
                </div>
                <div className="border-t border-border pt-6">
                  <p className="text-center text-sm text-muted-foreground">
                    Kuala Lumpur, Malaysia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted">
        <div className="container-section">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do, from product design to customer service.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={value.title}
                className="bg-card rounded-2xl p-6 text-center hover:shadow-lg transition-shadow animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-ice flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold">Our Vision</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              To be the most trusted name in smart retail solutions across Southeast Asia, 
              known for our commitment to honesty, innovation, and customer success.
            </p>
            <div className="border-t border-border pt-8 mt-8">
              <p className="text-muted-foreground mb-4">
                Interested in partnering with us?
              </p>
              <Link to="/contact">
                <Button variant="default" size="lg">
                  Get in Touch
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
