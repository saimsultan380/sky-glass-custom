import { Container } from "@/components/layout/container";
import { CheckCircle2 } from "lucide-react";

const reasons = [
  {
    text: "A defined starting requirement",
    detail: "Begin with a minimum purchase of 120 credits.",
  },
  {
    text: "Simple credit calculation",
    detail: "One credit provides one month of subscription time.",
  },
  {
    text: "Flexible unused balance",
    detail: "Remaining credits do not expire.",
  },
  {
    text: "Account-management tools",
    detail: "Create eligible accounts and review account information.",
  },
  {
    text: "Expiry tracking",
    detail: "Check subscription dates and organise renewals.",
  },
  {
    text: "Reseller enquiries",
    detail: "Contact the team to discuss current pricing and panel terms.",
  },
];

export function ResellerWhyChoose() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Why Choose the Sky Glass IPTV{" "}
            <span className="text-gradient-brand">Reseller Programme?</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            When comparing an IPTV reseller panel, you should understand the credit rules, account-management tools and starting requirements before making a decision.
          </p>

          <div className="mt-6 glass-card p-5 sm:mt-8 sm:p-6">
            <h3 className="text-[17px] font-bold text-[#0B0E2C] sm:text-[19px]">
              Our reseller arrangement offers:
            </h3>
            <ul className="mt-4 space-y-3">
              {reasons.map((reason) => (
                <li key={reason.text} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#7B2FFF]"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <div>
                    <span className="text-[14px] font-semibold text-[#0B0E2C] sm:text-[15px]">
                      {reason.text}:
                    </span>{" "}
                    <span className="text-[14px] text-[#5C607A] sm:text-[15px]">
                      {reason.detail}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            We encourage every potential reseller to review the credit structure and confirm all commercial details before purchasing.
          </p>
        </div>
      </Container>
    </section>
  );
}
