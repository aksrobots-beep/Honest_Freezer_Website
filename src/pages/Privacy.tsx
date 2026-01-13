import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Eye, Lock, FileText, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Privacy = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-background to-ice/30">
        <div className="container-section">
          <div className="max-w-3xl mx-auto">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <Shield className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
                <p className="text-muted-foreground">& CCTV Notice</p>
              </div>
            </div>
            <p className="text-muted-foreground">
              Last updated: January 2026
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-section">
          <div className="max-w-3xl mx-auto space-y-12">
            
            {/* Introduction */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                Introduction
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                AK Success Sdn Bhd (Company No. 843800-T), operating under the brand "Honest Freezer" 
                ("we", "us", "our"), is committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, disclose, and protect your personal data when you use 
                our Honest Freezer smart vending solutions and website.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By using our services, you agree to the collection and use of information in 
                accordance with this policy.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                Information We Collect
              </h2>
              <p className="text-muted-foreground">We may collect the following types of information:</p>
              
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-card rounded-xl p-5 border border-border">
                  <h3 className="font-semibold mb-2">Transaction Data</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Items purchased</li>
                    <li>• Payment amounts</li>
                    <li>• Transaction timestamps</li>
                    <li>• Payment method used</li>
                  </ul>
                </div>
                <div className="bg-card rounded-xl p-5 border border-border">
                  <h3 className="font-semibold mb-2">Contact Information</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Name and email</li>
                    <li>• Phone number</li>
                    <li>• Company details</li>
                    <li>• Inquiry messages</li>
                  </ul>
                </div>
                <div className="bg-card rounded-xl p-5 border border-border">
                  <h3 className="font-semibold mb-2">Visual Data</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• CCTV footage</li>
                    <li>• Transaction recordings</li>
                    <li>• Security monitoring</li>
                  </ul>
                </div>
                <div className="bg-card rounded-xl p-5 border border-border">
                  <h3 className="font-semibold mb-2">Technical Data</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Device information</li>
                    <li>• IP address</li>
                    <li>• Browser type</li>
                    <li>• Usage analytics</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* CCTV Notice */}
            <div className="space-y-4" id="cctv">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                CCTV Monitoring Notice
              </h2>
              
              <div className="bg-accent/10 border-l-4 border-accent rounded-r-xl p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-lg mb-2">Important Notice</p>
                    <p className="text-muted-foreground">
                      All Honest Freezer units are equipped with CCTV cameras that record 
                      transactions for security purposes. <strong className="text-foreground">By using our freezers, 
                      you acknowledge and consent to being recorded.</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-6 h-6 text-primary" />
                  <h3 className="font-semibold text-lg">Purpose of CCTV Monitoring</h3>
                </div>
                <ul className="grid md:grid-cols-2 gap-3 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Security and theft prevention
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Transaction verification
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Dispute resolution
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Equipment monitoring
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Quality assurance
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Inventory management
                  </li>
                </ul>
              </div>

              <p className="text-muted-foreground">
                CCTV footage is retained for a maximum period of <strong className="text-foreground">30 days</strong> unless 
                required for investigation purposes. Footage is stored securely and accessed only 
                by authorized personnel when necessary.
              </p>
            </div>

            {/* How We Use Information */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</span>
                How We Use Your Information
              </h2>
              <p className="text-muted-foreground">Your information is used for the following purposes:</p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>To process and complete your transactions securely</span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>To provide customer support and respond to inquiries</span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>To improve our products, services, and user experience</span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>To comply with legal and regulatory obligations</span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>To protect against fraud and unauthorized transactions</span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>To send promotional communications (with your consent)</span>
                </li>
              </ul>
            </div>

            {/* Data Security */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</span>
                Data Security
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We implement appropriate technical and organizational security measures to protect 
                your personal data against unauthorized access, alteration, disclosure, or destruction. 
                These measures include:
              </p>
              <ul className="grid md:grid-cols-2 gap-3 text-muted-foreground">
                <li className="flex items-center gap-2 bg-card p-3 rounded-lg border border-border">
                  <Shield className="w-5 h-5 text-success" />
                  Encrypted data transmission (SSL/TLS)
                </li>
                <li className="flex items-center gap-2 bg-card p-3 rounded-lg border border-border">
                  <Shield className="w-5 h-5 text-success" />
                  Secure payment gateway processing
                </li>
                <li className="flex items-center gap-2 bg-card p-3 rounded-lg border border-border">
                  <Shield className="w-5 h-5 text-success" />
                  Access controls and authentication
                </li>
                <li className="flex items-center gap-2 bg-card p-3 rounded-lg border border-border">
                  <Shield className="w-5 h-5 text-success" />
                  Regular security audits
                </li>
              </ul>
            </div>

            {/* Your Rights */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</span>
                Your Rights (PDPA Malaysia)
              </h2>
              <p className="text-muted-foreground">
                Under the Personal Data Protection Act 2010 (PDPA) of Malaysia, you have the following rights:
              </p>
              <div className="grid gap-3">
                {[
                  { title: "Right of Access", desc: "Request access to your personal data we hold" },
                  { title: "Right of Correction", desc: "Request correction of inaccurate or incomplete data" },
                  { title: "Right to Withdraw Consent", desc: "Withdraw your consent for data processing at any time" },
                  { title: "Right to Limit Processing", desc: "Request limitation of how we process your data" },
                  { title: "Right to Prevent Marketing", desc: "Opt out of receiving marketing communications" }
                ].map((right) => (
                  <div key={right.title} className="flex items-start gap-3 bg-muted p-4 rounded-lg">
                    <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">{right.title}</p>
                      <p className="text-sm text-muted-foreground">{right.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</span>
                Contact Us
              </h2>
              <p className="text-muted-foreground">
                If you have questions about this Privacy Policy or wish to exercise your data 
                protection rights, please contact us:
              </p>
              <div className="bg-card rounded-xl p-6 border border-border">
                <p className="font-bold text-lg mb-3">AK Success Sdn Bhd</p>
                <div className="space-y-2 text-muted-foreground">
                  <p>16, Latitude, Jalan Subang 7,</p>
                  <p>Taman Industri Subang, 47500 Subang Jaya, Selangor</p>
                  <p className="pt-2">
                    <strong className="text-foreground">Email:</strong> andy@aksuccess.com.my
                  </p>
                  <p>
                    <strong className="text-foreground">Phone:</strong> +603 8011 4848
                  </p>
                </div>
              </div>
            </div>

            {/* Updates */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">8</span>
                Updates to This Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time. Any changes will be posted 
                on this page with an updated revision date. We encourage you to review this policy 
                periodically. Continued use of our services after any changes constitutes acceptance 
                of the updated policy.
              </p>
            </div>

            {/* Footer Links */}
            <div className="pt-8 border-t border-border flex flex-wrap gap-4">
              <Link to="/terms">
                <Button variant="outline">
                  View Terms & Conditions
                </Button>
              </Link>
              <Link to="/contact">
                <Button>
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
