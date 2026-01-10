import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  Factory, 
  GraduationCap, 
  Dumbbell, 
  PartyPopper,
  Building,
  Hotel,
  Warehouse,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const UseCases = () => {
  const useCases = [
    {
      icon: Building2,
      title: "Shopping Malls",
      description: "Capture impulse purchases from high foot traffic. Place near food courts, rest areas, or main walkways for maximum visibility.",
      benefits: [
        "High visibility locations",
        "Impulse purchase potential",
        "Extended operating hours",
        "No staffing during quiet periods"
      ]
    },
    {
      icon: Factory,
      title: "Offices & Factories",
      description: "Provide convenient refreshments for staff without the hassle of running a cafeteria or managing vending staff.",
      benefits: [
        "Staff convenience perk",
        "No management overhead",
        "Works 24/7 for shift workers",
        "Boosts workplace satisfaction"
      ]
    },
    {
      icon: GraduationCap,
      title: "Schools & Universities",
      description: "Safe, supervised treat dispensing for students. Perfect for canteens, student centers, and dormitory areas.",
      benefits: [
        "Student-friendly pricing",
        "Safe, monitored transactions",
        "No cash handling by staff",
        "After-hours availability"
      ]
    },
    {
      icon: Dumbbell,
      title: "Gyms & Sports Centres",
      description: "Post-workout refreshment on demand. Great for protein bars, healthy frozen snacks, and recovery treats.",
      benefits: [
        "Perfect for post-workout",
        "Health-focused products",
        "24/7 gym compatibility",
        "No staff supervision needed"
      ]
    },
    {
      icon: PartyPopper,
      title: "Events & Pop-ups",
      description: "Quick setup for temporary installations. Ideal for festivals, corporate events, exhibitions, and seasonal locations.",
      benefits: [
        "Easy deployment",
        "Temporary installation",
        "High-volume capable",
        "Branded experiences"
      ]
    },
    {
      icon: Building,
      title: "Condominiums",
      description: "Add value to residential properties with 24/7 ice cream availability. A unique amenity that residents love.",
      benefits: [
        "Resident amenity",
        "Passive income potential",
        "No management required",
        "Premium property feature"
      ]
    },
    {
      icon: Hotel,
      title: "Hotels & Resorts",
      description: "Extend your F&B offerings without additional staff. Perfect for pool areas, lobbies, and recreational spaces.",
      benefits: [
        "Guest convenience",
        "24-hour service",
        "Pool/beach locations",
        "No room service needed"
      ]
    },
    {
      icon: Warehouse,
      title: "Logistics Hubs",
      description: "Serve workers in distribution centers and warehouses with quick refreshments during breaks.",
      benefits: [
        "Worker convenience",
        "Minimal supervision",
        "Works all shifts",
        "Fast transactions"
      ]
    }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-up">
            <h1 className="text-4xl md:text-5xl font-bold">
              Perfect for <span className="gradient-text">Any Location</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              From busy shopping malls to quiet office lobbies, Honest Freezer adapts 
              to any environment where people want convenient, honest service.
            </p>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16">
        <div className="container-section">
          <div className="space-y-12">
            {useCases.map((useCase, index) => (
              <div 
                key={useCase.title}
                className={`grid lg:grid-cols-2 gap-8 items-center p-8 rounded-3xl ${
                  index % 2 === 0 ? 'bg-muted' : 'bg-card border border-border'
                }`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="w-16 h-16 rounded-2xl bg-ice flex items-center justify-center">
                    <useCase.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">{useCase.title}</h2>
                  <p className="text-muted-foreground">{useCase.description}</p>
                  <ul className="grid grid-cols-2 gap-3">
                    {useCase.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="bg-gradient-to-br from-primary/10 to-ice rounded-2xl aspect-video flex items-center justify-center">
                    <useCase.icon className="w-24 h-24 text-primary/20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-foreground text-primary-foreground">
        <div className="container-section text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Have a Different Location in Mind?</h2>
            <p className="text-primary-foreground/80">
              We're always exploring new possibilities. Tell us about your space and 
              we'll help you determine if Honest Freezer is right for you.
            </p>
            <Link to="/contact">
              <Button variant="accent" size="xl">
                Discuss Your Location
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default UseCases;
