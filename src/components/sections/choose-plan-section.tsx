import { Check } from "lucide-react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const PLAN_COMPARISON_ROWS = [
  {
    plan: "Starter",
    duration: "1 Month",
    totalPrice: "£12",
    monthlyEquivalent: "£12.00",
  },
  {
    plan: "Standard",
    duration: "3 Months",
    totalPrice: "£20",
    monthlyEquivalent: "£6.67",
  },
  {
    plan: "Advanced",
    duration: "6 Months",
    totalPrice: "£30",
    monthlyEquivalent: "£5.00",
  },
  {
    plan: "Premium",
    duration: "12 Months",
    totalPrice: "£45",
    monthlyEquivalent: "£3.75",
  },
] as const;

const TWELVE_MONTH_REASONS = [
  "Lower monthly equivalent: Pay £45 for twelve months, equivalent to £3.75 per month.",
  "Longer Full Year Access",
  "Avoid the inconvenience of repeated Renewals",
  "Better budget planning",
  "Long-term convenience",
] as const;

export function ChoosePlanSection() {
  return (
    <section className="relative border-t border-[#0B0E2C]/10 bg-transparent">
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Choose Your Skyglass IPTV{" "}
            <span className="text-gradient-brand">Subscription Plan</span>
          </h2>
          <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            <p>
              Find a suitable IPTV Sky Glass subscription without committing to
              a longer period than you need. Our plans offer four subscription
              durations, making it easier to compare the total cost and choose
              the right option.
            </p>
            <p>
              Whether you want to test the service with a short subscription or
              enjoy longer access, explore our available Skyglass app iptv
              packages below.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-4xl overflow-hidden glass-card sm:mt-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                  <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                    Subscription Plan
                  </th>
                  <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                    Duration
                  </th>
                  <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                    Total Price
                  </th>
                  <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                    Monthly Equivalent
                  </th>
                </tr>
              </thead>
              <tbody>
                {PLAN_COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.plan}
                    className={cn(
                      "border-b border-[#0B0E2C]/8 last:border-b-0",
                      idx % 2 === 1 && "bg-[rgba(11,14,44,0.01)]"
                    )}
                  >
                    <td className="px-4 py-3 text-[14px] font-bold text-[#0B0E2C] sm:px-6 sm:py-4 sm:text-[15px]">
                      {row.plan}
                    </td>
                    <td className="px-4 py-3 text-[14px] text-[#5C607A] sm:px-6 sm:py-4 sm:text-[15px]">
                      {row.duration}
                    </td>
                    <td className="px-4 py-3 text-[14px] font-semibold text-gradient-brand sm:px-6 sm:py-4 sm:text-[15px]">
                      {row.totalPrice}
                    </td>
                    <td className="px-4 py-3 text-[14px] text-[#5C607A] sm:px-6 sm:py-4 sm:text-[15px]">
                      {row.monthlyEquivalent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-3xl glass-card p-6 sm:mt-12 sm:p-8">
          <h3 className="text-[20px] font-bold leading-snug tracking-tight text-[#0B0E2C] sm:text-[26px]">
            Why Choose the 12-Month Sky Glass IPTV Subscription?
          </h3>
          <p className="mt-3 text-[14px] leading-[1.6] text-[#5C607A] sm:text-base sm:leading-[1.75]">
            If you regularly watch live TV, sports, movies, and series, a yearly
            IPTV subscription can offer better value.
          </p>
          <p className="mt-4 text-[14px] font-semibold text-[#0B0E2C] sm:text-[15px]">
            Here is why the 12-month plan is worth considering:
          </p>
          <ul className="mt-3 space-y-2.5">
            {TWELVE_MONTH_REASONS.map((reason) => (
              <li
                key={reason}
                className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#0B0E2C] sm:text-[15px]"
              >
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]"
                  strokeWidth={3}
                  aria-hidden
                />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-[#0B0E2C]/10 pt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px]">
            For comparison, twelve separate one-month subscriptions at £12 each
            would cost £144. The £45 yearly plan is £99 less than that total,
            based on the listed prices.
          </p>
        </div>
      </Container>
    </section>
  );
}
