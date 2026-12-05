import { Container } from "@/components/layout/container";
import { CheckCircle2 } from "lucide-react";

export function ResellerProgramSection() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            What Is the Sky Glass IPTV{" "}
            <span className="text-gradient-brand">Reseller Programme?</span>
          </h2>

          <div className="mt-5 space-y-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-8 sm:text-base sm:leading-[1.75]">
            <p>
              The Sky Glass IPTV reseller programme gives approved resellers access to a private management panel. You purchase credits and use them to create eligible customer subscriptions.
            </p>
            <p>
              Instead of handling every activation manually through a support request, you can use the Sky reseller portal to manage routine account tasks, review your credit balance and organise customer renewals.
            </p>
            <p>
              As a reseller, you manage your customer relationships, decide your retail prices and handle customer payments. The reseller panel provides the account-management tools needed for your subscription workflow.
            </p>
          </div>

          <div className="mt-6 glass-card p-5 sm:mt-8 sm:p-6">
            <h3 className="text-[17px] font-bold text-[#0B0E2C] sm:text-[19px]">
              It is suitable for:
            </h3>
            <ul className="mt-3 space-y-2 sm:mt-4">
              {[
                "Beginners who want to start with a manageable customer base.",
                "Existing IPTV businesses looking for another service to offer.",
                "Online sellers who manage subscription-based products.",
                "Small businesses handling customer renewals.",
                "Experienced resellers who need a central account-management panel.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7B2FFF]"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="text-[14px] leading-[1.6] text-[#5C607A] sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
