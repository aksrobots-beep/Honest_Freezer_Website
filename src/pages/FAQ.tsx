import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      category: "Payment & Usage",
      questions: [
        {
          q: "How do customers pay?",
          a: "Customers scan a QR code displayed on the freezer, which takes them to a secure payment page. They can pay using e-wallets, online banking, or credit/debit cards. Once payment is confirmed, the freezer unlocks automatically."
        },
        {
          q: "What happens if my phone battery dies during payment?",
          a: "The payment session times out after 5 minutes. If this happens, simply restart the process with your charged phone. No charges are made until the payment is fully completed."
        },
        {
          q: "Can I get a receipt?",
          a: "Yes, a digital receipt is sent to your email or phone after every successful transaction. You can also view your transaction history through our customer portal."
        }
      ]
    },
    {
      category: "Security & Privacy",
      questions: [
        {
          q: "Why is there CCTV monitoring?",
          a: "CCTV monitoring ensures fair and honest transactions. It protects both customers and business owners by providing visual evidence of all transactions. All footage is handled according to PDPA guidelines."
        },
        {
          q: "Is my payment information safe?",
          a: "Absolutely. We use bank-grade encryption for all transactions. We never store your full payment details — the payment is processed through certified payment gateways."
        },
        {
          q: "Who can access the CCTV footage?",
          a: "Only authorized business owners and our support team (when resolving disputes) can access the footage. Footage is retained for a limited period as per legal requirements."
        }
      ]
    },
    {
      category: "For Business Owners",
      questions: [
        {
          q: "Do I need staff to operate Honest Freezer?",
          a: "No! That's the beauty of it. Honest Freezer is designed for fully autonomous operation. You only need someone to restock products periodically."
        },
        {
          q: "How do I monitor sales and inventory?",
          a: "You'll have access to a cloud dashboard that shows real-time sales data, inventory levels, and alerts. You can check it from anywhere using your phone or computer."
        },
        {
          q: "What if there's a technical problem?",
          a: "Our support team monitors all units remotely. Many issues can be resolved without an on-site visit. For hardware issues, we provide responsive technical support as part of your service plan."
        },
        {
          q: "How often does the freezer need maintenance?",
          a: "Regular maintenance is included in your service plan. We typically perform preventive maintenance quarterly, though this can vary based on usage and location."
        }
      ]
    },
    {
      category: "Installation & Setup",
      questions: [
        {
          q: "What do I need to provide for installation?",
          a: "You'll need to provide a suitable location with a standard power outlet and adequate space. We handle everything else, including connectivity (units have built-in 4G/WiFi)."
        },
        {
          q: "How long does installation take?",
          a: "Standard installation takes about 2-4 hours. This includes setup, testing, and a brief training session for your team."
        },
        {
          q: "Can the freezer be moved after installation?",
          a: "Yes, the freezer can be relocated. However, we recommend consulting with our team first to ensure the new location meets all requirements."
        }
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
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Got questions? We've got answers. If you can't find what you're looking 
              for, don't hesitate to reach out.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16">
        <div className="container-section">
          <div className="max-w-3xl mx-auto space-y-12">
            {faqs.map((category) => (
              <div key={category.category}>
                <h2 className="text-xl font-semibold mb-6 text-primary">
                  {category.category}
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.questions.map((faq, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`${category.category}-${index}`}
                      className="bg-card rounded-xl px-6 border border-border"
                    >
                      <AccordionTrigger className="text-left font-medium hover:no-underline">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted">
        <div className="container-section text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Still Have Questions?</h2>
            <p className="text-muted-foreground">
              Our team is ready to help. Reach out and we'll get back to you promptly.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
