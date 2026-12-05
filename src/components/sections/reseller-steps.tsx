import { Container } from "@/components/layout/container";

const steps = [
  {
    title: "Contact the Reseller Team",
    description:
      "Send us a WhatsApp message to express your interest in becoming a Sky Glass IPTV reseller. Tell us whether you are a beginner or already manage a customer base. You can also mention your expected monthly activations.",
  },
  {
    title: "Discuss the Credit Requirements",
    description:
      "The minimum purchase to create a reseller panel is 120 credits. Ask the team about the current credit price, available account types, top-up arrangements and any applicable conditions.",
  },
  {
    title: "Confirm the Reseller Terms",
    description:
      "Before making a purchase, review the complete arrangement. Confirm the total price of your selected credit balance, how credits are deducted, which subscription types are available, any connection or account restrictions, how additional credits can be purchased, and available reseller support arrangements.",
  },
  {
    title: "Receive Your Sky Reseller Portal Access",
    description:
      "Once your reseller arrangement has been confirmed, you will receive the required panel access details. Keep your login credentials private and do not share them with unauthorised users.",
  },
  {
    title: "Learn the Panel Workflow",
    description:
      "Before accepting customer orders, become familiar with the main panel functions. Practise checking your credit balance, reviewing the required credits for a subscription and finding account expiry information.",
  },
  {
    title: "Start Managing Customer Subscriptions",
    description:
      "When you receive a customer order, confirm the requested subscription duration and applicable account requirements. Use the panel to create the eligible account, then share the customer login information privately.",
  },
  {
    title: "Track Renewals and Grow Your Customer Base",
    description:
      "Keep records of customer subscriptions and expiry dates. When a customer wants to renew, check your available balance and apply the required credits. As your customer base grows, discuss additional credit purchases with the reseller team.",
  },
];

export function ResellerSteps() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              How to Become a Skyglass IPTV{" "}
              <span className="text-gradient-brand">Reseller</span>
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
              Getting started involves a few straightforward steps. Before purchasing credits, discuss your expected customer volume and confirm the current reseller terms.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.title}
                className="group relative flex flex-col overflow-hidden glass-card card-hover-lift p-5 hover:-translate-y-1 sm:p-6"
              >
                <div className="relative z-10 flex h-full flex-1 flex-col">
                  <h3 className="text-[17px] font-bold text-[#0B0E2C] sm:text-[18px]">
                    {step.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px] sm:leading-[1.7]">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
