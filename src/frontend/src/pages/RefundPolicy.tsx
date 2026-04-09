import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, RefreshCcw, XCircle } from "lucide-react";
import { SectionHeader } from "../components/SectionHeader";

const returnSteps = [
  {
    step: "01",
    title: "Initiate Your Return",
    description:
      "Contact our support team at hello@pureessence.com within 30 days of receiving your order. Include your order number and reason for return.",
  },
  {
    step: "02",
    title: "Receive Return Authorization",
    description:
      "We'll review your request and email you a Return Merchandise Authorization (RMA) number along with return shipping instructions within 1–2 business days.",
  },
  {
    step: "03",
    title: "Ship the Item Back",
    description:
      "Pack the item securely and include the RMA number on the outside of the package. Ship to our returns address. We recommend using a trackable shipping service.",
  },
  {
    step: "04",
    title: "Receive Your Refund",
    description:
      "Once we receive and inspect the returned item, we'll process your refund within 5–7 business days. You'll receive an email confirmation.",
  },
];

const eligibleReturns = [
  "Items in original, unopened packaging",
  "Items returned within 30 days of delivery",
  "Products that arrived damaged or defective",
  "Items that differ from the product description",
];

const nonReturnableItems = [
  "Opened or partially used products (for hygiene and safety reasons)",
  "Items returned after the 30-day window",
  "Products that show signs of misuse or damage not caused by us",
  "Customized or personalized orders",
  "Gift cards or promotional items",
];

export default function RefundPolicy() {
  return (
    <div className="bg-background">
      {/* Header */}
      <section className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <SectionHeader
            title="Return & Refund Policy"
            subtitle="We want you to love every PureEssence product. If you're not fully satisfied, here's how we make it right."
            accent
          />
        </div>
      </section>

      {/* 30-Day Guarantee Callout */}
      <section className="bg-primary/5 border-b border-border py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-primary rounded-2xl p-8 text-center shadow-elevated relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80 rounded-2xl" />
              <div className="relative z-10 space-y-3">
                <div className="w-14 h-14 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto">
                  <RefreshCcw className="h-7 w-7 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground">
                  30-Day Money Back Guarantee
                </h2>
                <p className="text-primary-foreground/85 text-base max-w-md mx-auto leading-relaxed">
                  Not satisfied? Return any eligible item within{" "}
                  <span className="font-semibold">30 days</span> of delivery for
                  a full refund — no questions asked.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Our Return Policy */}
          <div id="our-policy" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4 pb-3 border-b border-border">
              Our Return Policy
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              We stand behind the quality of every PureEssence product. If you
              are not completely satisfied with your purchase, you may return
              eligible items within{" "}
              <strong className="text-foreground">30 days</strong> of the
              delivery date for a full refund of the purchase price.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Return shipping costs are the responsibility of the customer
              unless the item arrived damaged, defective, or was incorrectly
              sent. In those cases, we will provide a prepaid return label.
            </p>
          </div>

          {/* Eligibility */}
          <div id="eligibility" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4 pb-3 border-b border-border">
              Eligibility
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              To be eligible for a return, your item must meet the following
              criteria:
            </p>
            <ul className="space-y-3">
              {eligibleReturns.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Return Process */}
          <div id="return-process" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6 pb-3 border-b border-border">
              Return Process
            </h2>
            <div className="space-y-0">
              {returnSteps.map((step, index) => (
                <div key={step.step} className="flex gap-5">
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
                      <span className="font-display text-sm font-bold text-primary">
                        {step.step}
                      </span>
                    </div>
                    {index < returnSteps.length - 1 && (
                      <div className="w-0.5 h-10 bg-border my-1" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-display text-base font-semibold text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Refund Timeline */}
          <div id="refund-timeline" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4 pb-3 border-b border-border">
              Refund Timeline
            </h2>
            <div className="bg-muted/30 border border-border rounded-xl divide-y divide-border overflow-hidden">
              <div className="flex justify-between px-6 py-4 text-sm">
                <span className="font-medium text-foreground">
                  Return received & inspected
                </span>
                <span className="text-muted-foreground">1–2 business days</span>
              </div>
              <div className="flex justify-between px-6 py-4 text-sm">
                <span className="font-medium text-foreground">
                  Refund processed
                </span>
                <span className="text-muted-foreground">3–5 business days</span>
              </div>
              <div className="flex justify-between px-6 py-4 text-sm">
                <span className="font-medium text-foreground">
                  Credit appears on statement
                </span>
                <span className="text-muted-foreground">
                  5–10 business days
                </span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Refunds are issued to the original payment method. Processing
              times may vary by bank or card issuer.
            </p>
          </div>

          {/* Exchanges */}
          <div id="exchanges" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4 pb-3 border-b border-border">
              Exchanges
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We currently do not process direct exchanges. If you would like a
              different product or size, please return the original item for a
              refund and place a new order for the desired item. This ensures
              you receive your replacement as quickly as possible.
            </p>
          </div>

          {/* Non-Returnable */}
          <div id="non-returnable" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4 pb-3 border-b border-border">
              Non-Returnable Items
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              The following items cannot be returned:
            </p>
            <ul className="space-y-3">
              {nonReturnableItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Help CTA */}
          <div className="bg-muted/30 border border-border rounded-2xl p-8 text-center space-y-4">
            <h3 className="font-display text-lg font-semibold text-foreground">
              Have Questions About a Return?
            </h3>
            <p className="text-sm text-muted-foreground">
              Our customer support team is happy to help you through the
              process.
            </p>
            <Link to="/contact" data-ocid="refund-contact-cta">
              <Button variant="default" className="mt-1">
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
