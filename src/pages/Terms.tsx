import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { ArrowLeft, FileText, AlertTriangle, CheckCircle2, Ban, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

const Terms = () => {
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
                <Scale className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold">Terms & Conditions</h1>
                <p className="text-muted-foreground">Legal Agreement</p>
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

            {/* Agreement Notice */}
            <div className="bg-muted rounded-xl p-6 border border-border">
              <p className="text-muted-foreground">
                By accessing and using Honest Freezer vending machines or this website, you agree 
                to be bound by these Terms and Conditions. If you do not agree to these terms, 
                please do not use our services.
              </p>
            </div>

            {/* Definitions */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                Definitions
              </h2>
              <div className="space-y-3 text-muted-foreground">
                <p><strong className="text-foreground">"Company"</strong> refers to AK Success Sdn Bhd (843800-T), the owner and operator of Honest Freezer.</p>
                <p><strong className="text-foreground">"Service"</strong> refers to the Honest Freezer smart vending machines and related services.</p>
                <p><strong className="text-foreground">"User"</strong> or <strong className="text-foreground">"Customer"</strong> refers to any person who uses or purchases from the Honest Freezer.</p>
                <p><strong className="text-foreground">"Products"</strong> refers to food, beverages, and other items available for purchase from the Honest Freezer.</p>
                <p><strong className="text-foreground">"Location Partner"</strong> refers to businesses or property owners who host Honest Freezer units.</p>
              </div>
            </div>

            {/* Use of Service */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                Use of Service
              </h2>
              <div className="space-y-4">
                <div className="bg-card rounded-xl p-5 border border-border">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    Eligibility
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Our service is available to individuals of all ages. However, minors under 18 years of age 
                    should have parental or guardian consent to make purchases. Payment methods may have 
                    their own age restrictions.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-5 border border-border">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    Proper Use
                  </h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Use the freezer equipment carefully and as intended</li>
                    <li>• Complete payment before taking products</li>
                    <li>• Take only the products you have paid for</li>
                    <li>• Report any issues or malfunctions to the Company</li>
                    <li>• Close the freezer door properly after use</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Prohibited Conduct */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                Prohibited Conduct
              </h2>
              <div className="bg-destructive/10 rounded-xl p-6 border border-destructive/20">
                <div className="flex items-start gap-3 mb-4">
                  <Ban className="w-6 h-6 text-destructive flex-shrink-0" />
                  <p className="font-semibold text-destructive">The following activities are strictly prohibited:</p>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">✗</span>
                    Taking products without completing payment (theft)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">✗</span>
                    Damaging, vandalizing, or tampering with the equipment
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">✗</span>
                    Attempting to bypass payment or security systems
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">✗</span>
                    Placing foreign objects or non-purchased items in the freezer
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">✗</span>
                    Blocking or covering CCTV cameras
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">✗</span>
                    Using fraudulent payment methods
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">✗</span>
                    Any conduct that disrupts the service for other users
                  </li>
                </ul>
              </div>
              <p className="text-muted-foreground">
                Violation of these rules may result in legal action, including police reports and 
                civil claims for damages. All transactions are recorded by CCTV.
              </p>
            </div>

            {/* Payment Terms */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</span>
                Payment Terms
              </h2>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>All prices are displayed in Malaysian Ringgit (MYR) and include applicable taxes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Payment must be completed via approved methods (QR code, e-wallet, etc.) before taking products.</span>
                </li>
                <li className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Prices may vary by location and are subject to change without notice.</span>
                </li>
                <li className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Digital receipts are available upon request or through the payment app.</span>
                </li>
                <li className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Failed transactions will be refunded according to payment provider policies.</span>
                </li>
              </ul>
            </div>

            {/* Products and Availability */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</span>
                Products and Availability
              </h2>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  Products are sold on a first-come, first-served basis. We do not guarantee 
                  availability of specific products at any location.
                </p>
                <p>
                  Product images on displays are for illustration purposes. Actual products may 
                  vary slightly in appearance.
                </p>
                <p>
                  We strive to maintain product quality and freshness. All products are stored 
                  at appropriate temperatures. Check expiry dates before consumption.
                </p>
              </div>
            </div>

            {/* Refunds and Complaints */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</span>
                Refunds and Complaints
              </h2>
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold mb-3">Refund Policy</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Refunds are available for defective products or transaction errors</li>
                  <li>• Contact us within 24 hours of purchase with transaction details</li>
                  <li>• Provide proof of purchase (transaction ID, receipt, or payment confirmation)</li>
                  <li>• CCTV footage may be reviewed to verify claims</li>
                  <li>• Approved refunds will be processed within 7-14 business days</li>
                </ul>
              </div>
              <p className="text-muted-foreground">
                For complaints or issues, contact us at <strong className="text-foreground">andy@aksuccess.com.my</strong> or 
                call <strong className="text-foreground">+603 8011 4848</strong>.
              </p>
            </div>

            {/* CCTV Monitoring */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</span>
                CCTV Monitoring & Security
              </h2>
              <div className="bg-accent/10 border-l-4 border-accent rounded-r-xl p-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold mb-2">Notice: CCTV Recording in Operation</p>
                    <p className="text-muted-foreground">
                      All Honest Freezer units are equipped with CCTV cameras. By using our service, 
                      you consent to being recorded. Footage may be used for security purposes, 
                      dispute resolution, and legal proceedings if necessary.
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground">
                For full details on how we handle CCTV footage and your personal data, please 
                refer to our <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
              </p>
            </div>

            {/* Limitation of Liability */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">8</span>
                Limitation of Liability
              </h2>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  To the maximum extent permitted by law, AK Success Sdn Bhd shall not be liable for:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Any indirect, incidental, or consequential damages</li>
                  <li>Service interruptions or equipment malfunctions</li>
                  <li>Loss or damage to personal property while using the service</li>
                  <li>Issues arising from third-party payment providers</li>
                  <li>Actions of other users at the location</li>
                </ul>
                <p>
                  Our total liability for any claim shall not exceed the value of the transaction in question.
                </p>
              </div>
            </div>

            {/* Governing Law */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">9</span>
                Governing Law
              </h2>
              <p className="text-muted-foreground">
                These Terms and Conditions shall be governed by and construed in accordance with 
                the laws of Malaysia. Any disputes arising from these terms shall be subject to 
                the exclusive jurisdiction of the courts of Malaysia.
              </p>
            </div>

            {/* Changes to Terms */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">10</span>
                Changes to Terms
              </h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these Terms and Conditions at any time. Changes 
                will be effective immediately upon posting on this website. Continued use of our 
                services after changes constitutes acceptance of the modified terms.
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">11</span>
                Contact Information
              </h2>
              <div className="bg-card rounded-xl p-6 border border-border">
                <p className="font-bold text-lg mb-3">AK Success Sdn Bhd</p>
                <div className="space-y-2 text-muted-foreground">
                  <p>Company Registration: 843800-T (200901000876)</p>
                  <p className="pt-2">16, Latitude, Jalan Subang 7,</p>
                  <p>Taman Industri Subang, 47500 Subang Jaya, Selangor</p>
                  <p className="pt-2">
                    <strong className="text-foreground">Email:</strong> andy@aksuccess.com.my
                  </p>
                  <p>
                    <strong className="text-foreground">Office:</strong> +603 8011 4848
                  </p>
                  <p>
                    <strong className="text-foreground">Mobile:</strong> +6012-206 0159
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="pt-8 border-t border-border flex flex-wrap gap-4">
              <Link to="/privacy">
                <Button variant="outline">
                  View Privacy Policy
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

export default Terms;
