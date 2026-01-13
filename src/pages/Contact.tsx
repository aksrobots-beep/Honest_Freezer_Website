import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { sendEmail, isEmailConfigured, generateMailtoLink } from "@/lib/emailConfig";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    location: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Build message with all form fields
    const fullMessage = `
Name: ${formData.name}
Company: ${formData.company || "Not provided"}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Proposed Location: ${formData.location || "Not provided"}

Message:
${formData.message}
    `.trim();

    if (isEmailConfigured()) {
      // Send email via Web3Forms
      const result = await sendEmail({
        subject: `Honest Freezer Enquiry from ${formData.name}`,
        name: formData.name,
        email: formData.email,
        message: fullMessage,
        company: formData.company || "Not provided",
        phone: formData.phone || "Not provided",
        location: formData.location || "Not provided",
      });

      setIsSubmitting(false);

      if (result.success) {
        setIsSubmitted(true);
        toast({
          title: "Message Sent!",
          description: "Thank you for your inquiry. We'll get back to you soon.",
        });
      } else {
        toast({
          title: "Failed to Send",
          description: result.message,
          variant: "destructive",
        });
      }
    } else {
      // Fallback to mailto
      setIsSubmitting(false);
      const mailtoLink = generateMailtoLink(
        `Honest Freezer Enquiry from ${formData.name}`,
        fullMessage
      );
      window.location.href = mailtoLink;
      
      setTimeout(() => {
        setIsSubmitted(true);
        toast({
          title: "Email Client Opened",
          description: "Please send the email from your email application.",
        });
      }, 1000);
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      location: "",
      message: "",
    });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-background to-ice/30">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-up">
            <p className="section-label">CONTACT</p>
            <h1 className="text-4xl md:text-5xl font-bold">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Ready to bring Honest Freezer to your location? Have questions? 
              We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-lg border border-border">
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10 text-success" />
                  </div>
                  <h3 className="text-2xl font-bold">Thank You!</h3>
                  <p className="text-muted-foreground">
                    Your message has been sent successfully. We'll get back to you 
                    within 1-2 business days.
                  </p>
                  <Button 
                    variant="outline" 
                    onClick={resetForm}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Your Name *</Label>
                        <Input 
                          id="name"
                          name="name"
                          placeholder="John Doe" 
                          value={formData.name}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name</Label>
                        <Input 
                          id="company"
                          name="company"
                          placeholder="ABC Sdn Bhd"
                          value={formData.company}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input 
                          id="email"
                          name="email"
                          type="email" 
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input 
                          id="phone"
                          name="phone"
                          type="tel" 
                          placeholder="+60 12-345 6789"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Proposed Location</Label>
                      <Input 
                        id="location"
                        name="location"
                        placeholder="e.g., Shopping Mall in Kuala Lumpur"
                        value={formData.location}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Your Message *</Label>
                      <Textarea 
                        id="message"
                        name="message"
                        placeholder="Tell us about your needs..." 
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <Button 
                      type="submit" 
                      size="xl" 
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <p className="text-muted-foreground mb-8">
                  Prefer to reach out directly? Here's how you can contact us.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-muted rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-muted-foreground">
                      <a href="mailto:andy@aksuccess.com.my" className="hover:text-primary transition-colors">
                        andy@aksuccess.com.my
                      </a>
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      We respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-muted rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Office Phone</h3>
                    <p className="text-muted-foreground">
                      <a href="tel:+60380114848" className="hover:text-primary transition-colors">
                        +603 8011 4848
                      </a>
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Mon-Fri, 9am-6pm (MYT)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-muted rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Mobile / WhatsApp</h3>
                    <p className="text-muted-foreground">
                      <a href="tel:+60122060159" className="hover:text-primary transition-colors">
                        +6012-206 0159
                      </a>
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      <a 
                        href="https://wa.me/60122060159" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        Chat on WhatsApp →
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-muted rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Office</h3>
                    <p className="text-muted-foreground">
                      AK Success Sdn Bhd<br />
                      16, Latitude, Jalan Subang 7,<br />
                      Taman Industri Subang,<br />
                      47500 Subang Jaya, Selangor
                    </p>
                    <p className="text-sm mt-2">
                      <a 
                        href="https://waze.com/ul?ll=3.0833,101.5833&navigate=yes" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        Open in Waze →
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-foreground text-primary-foreground rounded-2xl p-6">
                <h3 className="font-semibold mb-2">Request a Demo</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Want to see Honest Freezer in action? We offer free demos at our 
                  office or can arrange a site visit to show you how it works.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
