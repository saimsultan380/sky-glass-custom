import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const CREDIT_ROWS = [
  { duration: "1 Month", credits: "1 credit" },
  { duration: "3 Months", credits: "3 credits" },
  { duration: "6 Months", credits: "6 credits" },
  { duration: "12 Months", credits: "12 credits" },
];

export function ResellerCredits() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            How Does the Sky Glass IPTV Reseller{" "}
            <span className="text-gradient-brand">Credit System Work?</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            The Sky Glass IPTV credit system is used to create eligible customer subscriptions and extend their duration.
          </p>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-3 sm:text-base sm:leading-[1.75]">
            One credit provides one month of subscription time. When you activate a customer account, the required credits are deducted from your available balance.
          </p>

          <div className="mt-5 sm:mt-10">
            <div className="overflow-hidden glass-card">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[320px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                      <th className="px-3 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:py-4 sm:text-[13px]">
                        Subscription duration
                      </th>
                      <th className="px-3 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:py-4 sm:text-[13px]">
                        Credits required
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {CREDIT_ROWS.map((row, idx) => (
                      <tr
                        key={row.duration}
                        className={cn(
                          "border-b border-[#0B0E2C]/8 last:border-b-0",
                          idx % 2 === 1 && "bg-[rgba(11,14,44,0.01)]"
                        )}
                      >
                        <td className="px-3 py-2.5 text-[14px] font-semibold text-[#0B0E2C] sm:px-5 sm:py-4 sm:text-[14px]">
                          {row.duration}
                        </td>
                        <td className="px-3 py-2.5 text-[14px] text-[#5C607A] sm:px-5 sm:py-4 sm:text-[14px]">
                          {row.credits}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            For example, if a customer chooses a 6-month subscription, you use 6 credits for that eligible account. A 12-month subscription uses 12 credits.
          </p>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-4 sm:text-base sm:leading-[1.75]">
            The exact account type and any connection requirements should always be checked in the panel before activation.
          </p>
          
          <div className="mt-5 glass-card p-5 sm:mt-8 sm:p-6">
            <h3 className="text-[17px] font-bold text-[#0B0E2C] sm:text-[19px]">
              Do Unused Reseller Credits Expire?
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-3 sm:text-base sm:leading-[1.75]">
              No. Unused reseller credits have no time limit under the current credit terms.
            </p>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-base sm:leading-[1.75]">
              You can keep your remaining balance and use it for eligible future activations or renewals. However, remember that once credits are used to activate a customer subscription, that customer's subscription has its own duration and expiry date.
            </p>
          </div>

          <div className="mt-4 glass-card p-5 sm:p-6">
            <h3 className="text-[17px] font-bold text-[#0B0E2C] sm:text-[19px]">
              Can I Purchase More Credits Later?
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-3 sm:text-base sm:leading-[1.75]">
              Contact our reseller team to ask about additional credit purchases and the current top-up process. We can confirm the available options and pricing before you place another order.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
