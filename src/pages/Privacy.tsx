import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Privacy = () => {
  return (
    <Layout>
      <section className="py-20">
        <div className="container-section">
          <div className="max-w-3xl mx-auto">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            <h1 className="text-4xl font-bold mb-8">Privacy Policy & CCTV Notice</h1>

            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground">
                Last updated: January 2024
              </p>

              <section className="mt-8 space-y-4">
                <h2 className="text-2xl font-semibold">1. Introduction</h2>
                <p className="text-muted-foreground">
                  AK Success Sdn Bhd ("we", "us", "our") is committed to protecting your 
                  privacy. This Privacy Policy explains how we collect, use, and protect 
                  your personal data when you use our Honest Freezer smart vending 
                  solutions.
                </p>
              </section>

              <section className="mt-8 space-y-4">
                <h2 className="text-2xl font-semibold">2. Information We Collect</h2>
                <p className="text-muted-foreground">We may collect the following information:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Transaction data (items purchased, payment amounts, timestamps)</li>
                  <li>Payment information (processed securely through third-party payment providers)</li>
                  <li>CCTV footage of transactions</li>
                  <li>Contact information (when you reach out to us)</li>
                  <li>Usage data and analytics</li>
                </ul>
              </section>

              <section className="mt-8 space-y-4" id="cctv">
                <h2 className="text-2xl font-semibold">3. CCTV Monitoring Notice</h2>
                <div className="bg-muted rounded-xl p-6 border-l-4 border-accent">
                  <p className="font-semibold mb-2">Important Notice</p>
                  <p className="text-muted-foreground">
                    All Honest Freezer units are equipped with CCTV cameras that 
                    record transactions for security purposes. By using our freezers, 
                    you acknowledge and consent to being recorded.
                  </p>
                </div>
                <p className="text-muted-foreground">
                  CCTV monitoring is conducted for the following purposes:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Security and theft prevention</li>
                  <li>Transaction verification</li>
                  <li>Dispute resolution</li>
                  <li>Equipment monitoring</li>
                </ul>
                <p className="text-muted-foreground">
                  CCTV footage is retained for a limited period in accordance with 
                  applicable laws and is only accessed by authorized personnel when 
                  necessary.
                </p>
              </section>

              <section className="mt-8 space-y-4">
                <h2 className="text-2xl font-semibold">4. How We Use Your Information</h2>
                <p className="text-muted-foreground">Your information is used to:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Process and complete transactions</li>
                  <li>Provide customer support</li>
                  <li>Improve our products and services</li>
                  <li>Comply with legal obligations</li>
                  <li>Protect against fraud and unauthorized transactions</li>
                </ul>
              </section>

              <section className="mt-8 space-y-4">
                <h2 className="text-2xl font-semibold">5. Data Security</h2>
                <p className="text-muted-foreground">
                  We implement appropriate technical and organizational measures to 
                  protect your personal data against unauthorized access, alteration, 
                  disclosure, or destruction. Payment data is processed through 
                  certified, secure payment gateways.
                </p>
              </section>

              <section className="mt-8 space-y-4">
                <h2 className="text-2xl font-semibold">6. Your Rights</h2>
                <p className="text-muted-foreground">
                  Under the Personal Data Protection Act 2010 (PDPA), you have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Access your personal data</li>
                  <li>Request correction of your personal data</li>
                  <li>Withdraw consent for data processing</li>
                  <li>Request limitation of data processing</li>
                </ul>
              </section>

              <section className="mt-8 space-y-4">
                <h2 className="text-2xl font-semibold">7. Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have questions about this Privacy Policy or wish to exercise 
                  your data protection rights, please contact us:
                </p>
                <div className="bg-muted rounded-xl p-6">
                  <p className="font-semibold">AK Success Sdn Bhd</p>
                  <p className="text-muted-foreground">Email: privacy@honestfreezer.com</p>
                  <p className="text-muted-foreground">Phone: +60 3-1234 5678</p>
                </div>
              </section>

              <section className="mt-8 space-y-4">
                <h2 className="text-2xl font-semibold">8. Updates to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this Privacy Policy from time to time. Any changes will 
                  be posted on this page with an updated revision date. We encourage 
                  you to review this policy periodically.
                </p>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <Link to="/contact">
                <Button variant="default">
                  Contact Us With Questions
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
