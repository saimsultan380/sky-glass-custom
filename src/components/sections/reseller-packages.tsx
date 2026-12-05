import { Container } from "@/components/layout/container";
import { whatsappUrl } from "@/lib/site";
import { CheckCircle2 } from "lucide-react";

const packages = [
  {
    credits: "120 Credits",
    title: "Starting Reseller Balance",
    bestFor: "Beginners and small customer bases.",
    features: [
      "Access to the reseller panel after the arrangement is confirmed.",
      "A starting balance for eligible customer activations.",
      "Credits that can be used over time.",
      "The ability to manage customer account creation.",
      "Account status and expiry information.",
      "A starting point for organising renewals.",
    ],
  },
  {
    credits: "240 Credits",
    title: "Growing Customer Base",
    bestFor: "Resellers who expect regular customer orders.",
    description:
      "A larger credit balance can give you more room to manage new activations and renewals without needing to arrange another purchase as frequently. You can use this as a planning target when discussing a larger credit order with our team. Confirm the available purchase terms and total price before proceeding.",
  },
  {
    credits: "360 Credits or More",
    title: "Higher-Volume Reselling",
    bestFor: "Established resellers with a larger customer pipeline.",
    description:
      "If you already manage a regular customer base, you may want to discuss a higher credit balance. A larger balance can help you plan more activations and future renewals. Contact us to confirm the available credit options, current pricing and any applicable terms.",
  },
];

export function ResellerPackages() {
  return (
    <section
      id="packages"
      className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Choose Your Sky Glass IPTV Reseller{" "}
            <span className="text-gradient-brand">Starting Level</span>
          </h2>
          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            The current reseller programme requires a minimum purchase of 120 credits. The available credit price and any larger-volume arrangements should be confirmed with our reseller team.
          </p>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-3 sm:text-base sm:leading-[1.75]">
            Rather than choosing a package based only on its size, consider how many customers you realistically expect to manage.
          </p>

          <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
            {packages.map((pkg) => (
              <div key={pkg.credits} className="glass-card p-5 sm:p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-[20px] font-bold text-[#0B0E2C] sm:text-[22px]">
                    {pkg.credits}: {pkg.title}
                  </h3>
                </div>
                <p className="mt-2 text-[14px] font-semibold text-[#7B2FFF] sm:text-[15px]">
                  Best for: {pkg.bestFor}
                </p>
                {pkg.features && (
                  <div className="mt-4">
                    <p className="text-[14px] font-semibold text-[#0B0E2C] sm:text-[15px]">
                      What it provides:
                    </p>
                    <ul className="mt-2 space-y-2">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#7B2FFF]"
                            strokeWidth={2}
                            aria-hidden
                          />
                          <span className="text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {pkg.description && (
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px] sm:leading-[1.7]">
                    {pkg.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 glass-card p-4 ring-1 ring-[#FF6B2C]/20 sm:mt-6 sm:p-5">
            <p className="text-[13px] font-semibold text-[#FF6B2C] sm:text-[14px]">
              Important:
            </p>
            <p className="mt-1 text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]">
              The 240-credit and 360-credit figures are suggested planning levels, not published fixed-price packages. The confirmed minimum starting requirement is 120 credits. Contact the reseller team for current availability and pricing.
            </p>
          </div>

          <div className="mt-6 text-center">
            <a
              href={whatsappUrl("I want to discuss Sky Glass IPTV reseller panel options")}
              target="_blank"
              rel="noopener noreferrer"
              className="border-gradient-brand inline-flex min-h-[44px] items-center justify-center rounded-[20px] px-6 py-2.5 text-[13px] font-bold sm:min-h-[48px] sm:py-3 sm:text-[14px]"
            >
              <span className="text-gradient-brand">Contact Reseller Team</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
