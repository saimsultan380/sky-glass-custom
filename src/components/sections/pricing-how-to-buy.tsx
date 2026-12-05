import { Container } from "@/components/layout/container";
import { whatsappUrl } from "@/lib/site";

const steps = [
  {
    title: "Choose Your Package",
    description: "Decide whether Standard or Premium is more suitable for your viewing requirements.",
  },
  {
    title: "Select Your Subscription Duration",
    description:
      "Choose from the available one-month, three-month, six-month or 12-month options. Check the full price for your selected period.",
  },
  {
    title: "Confirm Your Device and Connections",
    description:
      "Tell us which device you use and how many screens need to stream at the same time. The listed one-account plans provide one simultaneous stream. Ask support about other connection options.",
  },
  {
    title: "Confirm the Order and Payment",
    description:
      "Contact our team through WhatsApp to confirm your package, total amount, payment options and account requirements before paying.",
  },
  {
    title: "Receive Your Account Information",
    description:
      "Once your order is confirmed, our team provides the account or configuration details needed for your selected setup.",
  },
  {
    title: "Install and Start Watching",
    description:
      "Follow the relevant device installation guide, enter your supplied details and allow the available content to load.",
  },
];

export function PricingHowToBuy() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            How to Buy a{" "}
            <span className="text-gradient-brand">Sky Glass IPTV Subscription</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            Getting started is straightforward. You can request a trial first or contact our team to discuss a paid subscription.
          </p>

          <div className="mt-6 space-y-4 sm:mt-8">
            {steps.map((step, index) => (
              <div key={step.title} className="glass-card p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-[13px] font-bold text-white sm:h-9 sm:w-9 sm:text-[14px]">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[17px]">
                      Step {index + 1}: {step.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px] sm:leading-[1.7]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <a
              href={whatsappUrl("I want to choose my Sky Glass IPTV subscription")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:min-h-[48px] sm:py-3 sm:text-[14px]"
            >
              Contact Us to Choose Your Subscription
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
