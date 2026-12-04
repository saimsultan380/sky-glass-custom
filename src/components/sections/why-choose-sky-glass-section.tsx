import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const REASONS_ROWS = [
  {
    matters: "Subscription choice",
    provided: "Four plans from £12 to £45",
  },
  {
    matters: "Trial access",
    provided: "Option to request a 24-hour free trial",
  },
  {
    matters: "Entertainment",
    provided: "Available live TV, sports, movies, and series",
  },
  {
    matters: "Streaming quality",
    provided: "Supported HD, Full HD, and 4K options",
  },
  {
    matters: "Device support",
    provided: "Multiple compatible streaming platforms",
  },
  {
    matters: "Setup assistance",
    provided: "Installation instructions for supported devices",
  },
  {
    matters: "Account help",
    provided: "Assistance with login and configuration",
  },
  {
    matters: "Reseller opportunity",
    provided: "Credit-based reseller panel with a 120-credit minimum",
  },
] as const;

export function WhyChooseSkyGlassSection() {
  return (
    <section className="relative border-t border-[#0B0E2C]/10 bg-transparent">
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Why Millions of Viewers Choose{" "}
            <span className="text-gradient-brand">Sky Glass IPTV?</span>
          </h2>
          <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            <p>
              Choosing the best IPTV provider is about finding a service that
              fits your viewing needs, devices, and budget. We focus on making
              the process easier through clear subscription options and
              practical assistance.
            </p>
            <p className="font-semibold text-[#0B0E2C]">
              Here are some reasons to explore our Skyglass IPTV service:
            </p>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-4xl overflow-hidden glass-card sm:mt-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                  <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                    What Matters
                  </th>
                  <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                    What We Provide
                  </th>
                </tr>
              </thead>
              <tbody>
                {REASONS_ROWS.map((row, idx) => (
                  <tr
                    key={row.matters}
                    className={cn(
                      "border-b border-[#0B0E2C]/8 last:border-b-0",
                      idx % 2 === 1 && "bg-[rgba(11,14,44,0.01)]"
                    )}
                  >
                    <td className="px-4 py-3 text-[14px] font-bold text-[#0B0E2C] sm:px-6 sm:py-3.5 sm:text-[15px]">
                      {row.matters}
                    </td>
                    <td className="px-4 py-3 text-[14px] text-[#5C607A] sm:px-6 sm:py-3.5 sm:text-[15px]">
                      {row.provided}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-[14px] leading-[1.6] text-[#5C607A] sm:mt-8 sm:text-base sm:leading-[1.75]">
          Our aim is to give viewers clear information before they subscribe.
          Check your preferred content, confirm your device compatibility, and
          select a subscription that matches your requirements.
        </p>
      </Container>
    </section>
  );
}
