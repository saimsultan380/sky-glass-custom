import { Container } from "@/components/layout/container";
import { CheckCircle2 } from "lucide-react";
import { whatsappUrl } from "@/lib/site";

const benefits = [
  {
    title: "Lower Monthly Equivalent",
    description:
      "The Standard annual plan works out at £3.75 per month, based on the full £45 payment for 12 months. This is lower than the monthly equivalent of the shorter Standard plans.",
  },
  {
    title: "Fewer Renewal Interruptions",
    description:
      "With a longer subscription period, you do not need to arrange a renewal every one or three months.",
  },
  {
    title: "Suitable for Regular Viewing",
    description:
      "If you have tested your preferred device, internet connection and content selection, an annual plan can provide a convenient option for ongoing use.",
  },
  {
    title: "Choose Standard or Premium",
    description:
      "You can compare the two package options before choosing your annual subscription. Ask support to confirm the specific Premium differences if you are considering the upgrade.",
  },
];

export function PricingAnnualPlan() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            12-Month Sky Glass IPTV Subscription:{" "}
            <span className="text-gradient-brand">Why Choose an Annual Plan?</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            A 12-month IPTV subscription can be a practical choice for regular viewers who want to plan their entertainment access over a longer period.
          </p>

          <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-3 sm:text-base sm:leading-[1.75]">
            The Standard annual plan costs £45, while the Premium annual plan costs £60 for one account.
          </p>

          <div className="mt-6 space-y-4 sm:mt-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="glass-card p-5 sm:p-6">
                <h3 className="text-[17px] font-bold text-[#0B0E2C] sm:text-[18px]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px] sm:leading-[1.7]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 glass-card p-5 ring-1 ring-[#FF6B2C]/20 sm:p-6">
            <p className="text-[14px] font-semibold text-[#FF6B2C] sm:text-[15px]">
              Important:
            </p>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px]">
              Remember that annual subscriptions require a larger upfront payment. Check the package, connection allowance and content availability before paying.
            </p>
          </div>

          <div className="mt-6 text-center">
            <a
              href={whatsappUrl("I want to ask about the 12-month Sky Glass IPTV subscription")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:min-h-[48px] sm:py-3 sm:text-[14px]"
            >
              Ask About the 12-Month Subscription
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
