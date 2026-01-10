import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { QrCode, CreditCard, ThumbsUp, Smartphone, ArrowRight, CheckCircle2 } from "lucide-react";
import scanQrIllustration from "@/assets/scan-qr-illustration.png";
import iceCreamMascot from "@/assets/ice-cream-mascot.png";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: QrCode,
      title: "Scan the QR Code",
      description: "Approach any Honest Freezer and look for the QR code on the display screen. Use your smartphone camera or any QR scanner app to scan it.",
      details: [
        "Works with any smartphone",
        "No app download required",
        "Instant recognition"
      ]
    },
    {
      number: "02",
      icon: CreditCard,
      title: "Complete Payment",
      description: "You'll be directed to our secure payment page. Choose your preferred payment method and complete the transaction in seconds.",
      details: [
        "Multiple payment options",
        "Bank-grade encryption",
        "Instant confirmation"
      ]
    },
    {
      number: "03",
      icon: ThumbsUp,
      title: "Grab Your Ice Cream",
      description: "Once payment is confirmed, the freezer unlocks automatically. Open the door, pick your favorite ice cream, and close it when done.",
      details: [
        "Automatic unlock",
        "Wide selection available",
        "Take your time choosing"
      ]
    }
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ice text-ice-foreground text-sm font-medium">
              <Smartphone className="w-4 h-4" />
              Simple 3-Step Process
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">
              Ice Cream in <span className="gradient-text">Three Easy Steps</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              No queues, no waiting, no complications. Just scan, pay, and enjoy your favorite 
              frozen treat anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16">
        <div className="container-section">
          <div className="space-y-24">
            {steps.map((step, index) => (
              <div 
                key={step.number}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="inline-flex items-center gap-3">
                    <span className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                      {step.number}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-ice flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold">{step.title}</h2>
                  <p className="text-lg text-muted-foreground">{step.description}</p>
                  <ul className="space-y-3">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-success" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="bg-gradient-to-br from-primary/10 to-ice rounded-3xl p-8 lg:p-12">
                    <div className="bg-card rounded-2xl p-6 shadow-xl aspect-square flex items-center justify-center">
                      <step.icon className="w-32 h-32 text-primary/20" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Image Section */}
      <section className="py-20 bg-muted">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img src={scanQrIllustration} alt="Scanning QR code for payment" className="w-full h-auto" />
            </div>
            <div className="space-y-6 relative">
              <h2 className="text-3xl font-bold">Seamless Payment Experience</h2>
              <p className="text-lg text-muted-foreground">
                Our payment system is designed with simplicity in mind. Whether you're tech-savvy 
                or not, completing a purchase takes just seconds. We support all major payment 
                methods for your convenience.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "E-wallets",
                  "Online Banking",
                  "Credit Cards",
                  "Debit Cards"
                ].map((method) => (
                  <div key={method} className="flex items-center gap-2 p-3 bg-card rounded-lg">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    <span className="text-sm font-medium">{method}</span>
                  </div>
                ))}
              </div>
              {/* Floating mascot */}
              <div className="absolute -bottom-16 -right-8 w-24 h-24 hidden lg:block">
                <img src={iceCreamMascot} alt="" className="w-full h-full object-contain animate-float" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-section text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Ready to See It in Action?</h2>
            <p className="text-muted-foreground">
              Schedule a demo and experience how easy it is to use Honest Freezer.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Request a Demo
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HowItWorks;