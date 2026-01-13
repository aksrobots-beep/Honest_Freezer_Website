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
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import akLogo from "@/assets/ak-logo.png";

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
      ],
      image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=600&h=400&fit=crop"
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
      ],
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop"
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
      ],
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop"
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
      ],
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop"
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
      ],
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop"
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
      ],
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop"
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
      ],
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop"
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
      ],
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop"
    }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-background to-ice/30">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-up">
            <p className="section-label">USE CASES</p>
            <h1 className="text-4xl md:text-5xl font-bold">
              Sell Your Products<br />
              <span className="text-primary">Anywhere – Unmanned</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              From busy shopping malls to quiet office lobbies, Honest Freezer adapts 
              to any environment where people want convenient, honest service.
            </p>
          </div>
        </div>
      </section>

      {/* Use Cases Grid */}
      <section className="py-16">
        <div className="container-section">
          <div className="space-y-16">
            {useCases.map((useCase, index) => (
              <div 
                key={useCase.title}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center animate-fade-up`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                      <useCase.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold">{useCase.title}</h2>
                  </div>
                  <p className="text-lg text-muted-foreground">{useCase.description}</p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {useCase.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-lg group">
                    <img 
                      src={useCase.image} 
                      alt={useCase.title}
                      className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 text-white">
                        <useCase.icon className="w-5 h-5" />
                        <span className="font-semibold">{useCase.title}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AK Success Section */}
      <section className="py-20 bg-muted">
        <div className="container-section">
          <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-lg border border-border">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <img src={akLogo} alt="AK Success" className="h-16 w-auto" />
                </div>
                <p className="text-muted-foreground">
                  AK Success is a trusted supplier of commercial solutions for Manufacturing, 
                  Industrial, Food & Beverages, and Hospitality sectors in Malaysia. We drive 
                  efficiency and automation through innovative technology.
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold">Our Business Divisions:</h4>
                  <ul className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      Kitchen Equipment
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      Commercial Robots
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      Packaging Machinery
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      Frozen Foods
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      Cleaning Robots
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      Air Purifiers
                    </li>
                  </ul>
                </div>
                <a 
                  href="https://www.aksuccess.com.my/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="gap-2">
                    Visit AK Success Website
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-ice rounded-2xl p-8 text-center">
                <p className="text-sm uppercase tracking-widest text-primary font-bold mb-4">
                  Innovate & Elevate with
                </p>
                <img src={akLogo} alt="AK Success" className="h-24 w-auto mx-auto mb-4" />
                <p className="text-2xl font-bold mb-2">AK Success</p>
                <p className="text-muted-foreground text-sm">
                  Your Partner in Kitchen, Robotics and Machineries Supply
                </p>
                <div className="border-t border-border mt-6 pt-6">
                  <p className="text-xs text-muted-foreground">
                    16, Latitude, Jalan Subang 7,<br />
                    Taman Industri Subang,<br />
                    47500 Subang Jaya, Selangor
                  </p>
                </div>
              </div>
            </div>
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
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/contact">
                <Button size="xl" className="bg-white text-foreground hover:bg-white/90">
                  Discuss Your Location
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a 
                href="https://wa.me/60122060159" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="xl" className="border-white/20 text-white hover:bg-white/10">
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default UseCases;
