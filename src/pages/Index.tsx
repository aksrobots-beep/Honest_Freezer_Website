import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Layout from "@/components/Layout";
import { 
  CreditCard,
  Package,
  Smile,
  LayoutDashboard,
  Code2,
  Smartphone,
  Wallet,
  Building2,
  Store,
  UtensilsCrossed,
  Hotel,
  Download,
  ArrowRight,
  CheckCircle2,
  Gift,
  CalendarIcon,
  Cake,
  FileText
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { sendEmail, isEmailConfigured, generateMailtoLink } from "@/lib/emailConfig";
import freezerProduct from "@/assets/freezer-product.jpg";
import birthdayCake from "@/assets/birthday-cake.png";

const Index = () => {
  const { toast } = useToast();
  const [birthdayDialogOpen, setBirthdayDialogOpen] = useState(false);
  const [specsheetDialogOpen, setSpecsheetDialogOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [birthday, setBirthday] = useState<Date>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBirthdaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthday) {
      toast({
        title: "Birthday Required",
        description: "Please select your birthday to register for the promotion.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    
    const formattedBirthday = format(birthday, "MMMM d, yyyy");
    const savedEmail = email;

    if (isEmailConfigured()) {
      const result = await sendEmail({
        subject: `Birthday Registration: ${name}`,
        name: name,
        email: email,
        message: `New Birthday Cake Registration\n\nName: ${name}\nEmail: ${email}\nBirthday: ${formattedBirthday}`,
        birthday: formattedBirthday,
      });

      setIsSubmitting(false);
      setBirthdayDialogOpen(false);
      setName("");
      setEmail("");
      setBirthday(undefined);

      if (result.success) {
        toast({
          title: "🎂 You're Registered!",
          description: `We'll send your free birthday cake voucher to ${savedEmail} when the promotion launches!`,
        });
      } else {
        toast({
          title: "Registration Failed",
          description: result.message,
          variant: "destructive",
        });
      }
    } else {
      // Fallback to mailto
      setIsSubmitting(false);
      const mailtoLink = generateMailtoLink(
        `Birthday Registration: ${name}`,
        `New Birthday Cake Registration\n\nName: ${name}\nEmail: ${email}\nBirthday: ${formattedBirthday}`
      );
      window.location.href = mailtoLink;
      setBirthdayDialogOpen(false);
      setName("");
      setEmail("");
      setBirthday(undefined);
      toast({
        title: "Email Client Opened",
        description: "Please send the email to complete registration.",
      });
    }
  };

  const handleSpecsheetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (isEmailConfigured()) {
      const result = await sendEmail({
        subject: `Specsheet Request: ${name}`,
        name: name,
        email: email,
        message: `Specsheet Download Request\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}`,
        phone: phone || "Not provided",
      });

      setIsSubmitting(false);
      setSpecsheetDialogOpen(false);
      setName("");
      setEmail("");
      setPhone("");

      if (result.success) {
        toast({
          title: "Specsheet Request Sent!",
          description: "We'll send the Honest Freezer specsheet to your email shortly.",
        });
      } else {
        toast({
          title: "Request Failed",
          description: result.message,
          variant: "destructive",
        });
      }
    } else {
      // Fallback to mailto
      setIsSubmitting(false);
      const mailtoLink = generateMailtoLink(
        `Specsheet Request: ${name}`,
        `Specsheet Download Request\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}`
      );
      window.location.href = mailtoLink;
      setSpecsheetDialogOpen(false);
      setName("");
      setEmail("");
      setPhone("");
      toast({
        title: "Email Client Opened",
        description: "Please send the email to receive the specsheet.",
      });
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-ice/30">
        <div className="container-section py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8 animate-fade-up">
              <p className="section-label">Sell frozen goods with</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                The <span className="text-primary">Honest</span> Freezer
              </h1>
              <p className="text-2xl md:text-3xl font-medium text-muted-foreground">
                Anytime – Anywhere – Unmanned
              </p>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  <strong className="text-foreground">Sell your high margin frozen products</strong> 24 hours a day 
                  using our smart vending technology and optimized freezer body.
                </p>
                <p>
                  <strong className="text-foreground">Serve your customers</strong> through QR code payments 
                  and real-time CCTV monitoring.
                </p>
                <p>
                  <strong className="text-foreground">Track everything</strong> in real-time with our 
                  proprietary dashboard and inventory management.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Dialog open={specsheetDialogOpen} onOpenChange={setSpecsheetDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="xl" className="gap-2">
                      <Download className="w-5 h-5" />
                      Download Specsheet
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        Honest Freezer Specsheet
                      </DialogTitle>
                      <DialogDescription>
                        Enter your details to receive the full product specifications.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSpecsheetSubmit} className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="spec-name">Name *</Label>
                        <Input
                          id="spec-name"
                          placeholder="Your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="spec-email">E-mail *</Label>
                        <Input
                          id="spec-email"
                          type="email"
                          placeholder="your@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="spec-phone">Phone</Label>
                        <Input
                          id="spec-phone"
                          type="tel"
                          placeholder="+60 12-345 6789"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                      <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Sending..." : "Download"}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
                <Link to="/contact">
                  <Button variant="outline" size="xl">
                    Request Demo
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/5 to-ice/20 p-4">
                <img 
                  src={freezerProduct} 
                  alt="Honest Freezer - Smart Vending Solution" 
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Label */}
      <section className="py-8 bg-primary text-primary-foreground">
        <div className="container-section">
          <p className="text-center text-sm font-medium uppercase tracking-widest">PRODUCTS</p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 lg:py-28 bg-muted/50">
        <div className="container-section">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="section-title">
              How it works for your consumer
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { 
                step: "1",
                icon: CreditCard, 
                title: "Pay", 
                description: "Use the app or payment terminal to start the process. After successful pre-authorization, the door will unlock." 
              },
              { 
                step: "2",
                icon: Package, 
                title: "Grab", 
                description: "Choose the product(s) that you want and as many as you need." 
              },
              { 
                step: "3",
                icon: Smile, 
                title: "Enjoy!", 
                description: "Enjoy your fresh food while your payment is automatically charged." 
              },
            ].map((item, index) => (
              <div 
                key={item.step} 
                className="text-center animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="step-badge mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Software Section */}
      <section className="py-20 lg:py-28">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-up">
              <p className="section-label">SOFTWARE</p>
              <h2 className="section-title">
                Your own<br />dashboard, app & API
              </h2>
              <p className="section-subtitle">
                We built a user-friendly and customizable backoffice platform with all 
                the data & analytics necessary to effectively manage your users, 
                transactions, products and freezers.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: LayoutDashboard,
                  title: "Dashboard",
                  description: "Manage your freezer fleet, track inventory, and check real-time purchases with our comprehensive backoffice platform."
                },
                {
                  icon: Code2,
                  title: "API",
                  description: "Connect your platform backend, ERP or any other system using our simple and modern APIs for seamless integration."
                },
                {
                  icon: Smartphone,
                  title: "App",
                  description: "White-labeled app with your own branding, from pictures to color schemes. Quick setup with onboarding support."
                },
                {
                  icon: Wallet,
                  title: "Payments",
                  description: "Deep payment integration for both in-app and QR payments with sophisticated transaction management."
                },
              ].map((feature, index) => (
                <div 
                  key={feature.title}
                  className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow animate-fade-up border border-border/50"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 lg:py-28 bg-foreground text-primary-foreground">
        <div className="container-section">
          <div className="text-center mb-16 animate-fade-up">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">USE CASES</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Sell Your Products<br />Anywhere – Unmanned
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                icon: UtensilsCrossed, 
                title: "Catering", 
                description: "Customize our solution for specific events. Flexible product ranges for any location." 
              },
              { 
                icon: Store, 
                title: "Shop", 
                description: "Extend opening hours with unmanned operation. Less personnel for peak hours." 
              },
              { 
                icon: Building2, 
                title: "Vending", 
                description: "Add frozen food to your snacks offering. Increase margins with more choices." 
              },
              { 
                icon: Hotel, 
                title: "Hospitality", 
                description: "Handle large customer volumes quickly. Queue busting made easy." 
              },
            ].map((useCase, index) => (
              <div 
                key={useCase.title}
                className="bg-white/5 backdrop-blur rounded-xl p-6 hover:bg-white/10 transition-colors animate-fade-up border border-white/10"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                  <useCase.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{useCase.title}</h3>
                <p className="text-sm text-primary-foreground/70">{useCase.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/use-cases">
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                View All Use Cases
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Specsheet Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/5 to-ice/30">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center animate-fade-up">
            <p className="section-label">SPECSHEET</p>
            <h2 className="section-title">Get more information here</h2>
            <p className="section-subtitle mx-auto mb-8">
              See all the specifications and further information in our specsheet.
            </p>
            <Dialog open={specsheetDialogOpen} onOpenChange={setSpecsheetDialogOpen}>
              <DialogTrigger asChild>
                <Button size="xl" className="gap-2">
                  <Download className="w-5 h-5" />
                  Download
                </Button>
              </DialogTrigger>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Birthday Promo Section */}
      <section className="py-16 bg-accent/10">
        <div className="container-section">
          <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-lg border border-accent/20">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent text-sm font-bold">
                  <Gift className="w-4 h-4" />
                  COMING SOON
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">
                  FREE 7-Inch <span className="text-accent">Birthday Cake!</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Celebrate your special day with a complimentary birthday cake. 
                  Register now to be notified when this promotion launches!
                </p>
                <Dialog open={birthdayDialogOpen} onOpenChange={setBirthdayDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="default" size="lg" className="bg-accent hover:bg-accent/90">
                      Get Notified
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Cake className="w-5 h-5 text-accent" />
                        Register for Free Birthday Cake
                      </DialogTitle>
                      <DialogDescription>
                        Enter your details and we'll send you a voucher for a free 7-inch birthday cake!
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleBirthdaySubmit} className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="bd-name">Your Name *</Label>
                        <Input
                          id="bd-name"
                          placeholder="Enter your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bd-email">Email Address *</Label>
                        <Input
                          id="bd-email"
                          type="email"
                          placeholder="your@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Your Birthday *</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !birthday && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {birthday ? format(birthday, "MMMM d, yyyy") : "Select your birthday"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={birthday}
                              onSelect={setBirthday}
                              disabled={(date) =>
                                date > new Date() || date < new Date("1900-01-01")
                              }
                              initialFocus
                              captionLayout="dropdown-buttons"
                              fromYear={1940}
                              toYear={new Date().getFullYear()}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <Button
                        type="submit"
                        className="w-full bg-accent hover:bg-accent/90"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Registering..." : (
                          <>
                            <Gift className="w-4 h-4" />
                            Register for Free Cake
                          </>
                        )}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="flex justify-center">
                <img 
                  src={birthdayCake} 
                  alt="Free Birthday Cake Promotion" 
                  className="w-56 h-56 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/50">
        <div className="container-section">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {[
              { value: "99.9%", label: "Uptime Guarantee" },
              { value: "99.5%", label: "Transaction Success" },
              { value: "4.8/5", label: "Customer Rating" },
            ].map((stat) => (
              <div key={stat.label} className="animate-fade-up">
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="container-section text-center">
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-up">
            <h2 className="section-title">Ready to Get Started?</h2>
            <p className="section-subtitle mx-auto">
              Join the growing number of businesses using Honest Freezer for 
              unmanned frozen food retail. Request a demo today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/contact">
                <Button size="xl">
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
