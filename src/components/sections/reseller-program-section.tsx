import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteRoutes } from "@/lib/routes";
import { cn } from "@/lib/utils";

const RESELLER_CREDIT_ROWS = [
  { duration: "1 Month", credits: "1 Credit" },
  { duration: "3 Months", credits: "3 Credits" },
  { duration: "6 Months", credits: "6 Credits" },
  { duration: "12 Months", credits: "12 Credits" },
] as const;

export function ResellerProgramSection() {
  return (
    <section className="relative border-t border-[#0B0E2C]/10 bg-transparent">
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Become a Sky Glass IPTV Reseller and{" "}
            <span className="text-gradient-brand">Grow Your IPTV Business</span>
          </h2>
          <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:space-y-4 sm:text-base sm:leading-[1.75]">
            <p>
              Want to offer IPTV subscriptions to your own customers? Join our
              Sky Glass IPTV reseller programme and manage eligible customer
              accounts through a dedicated reseller panel.
            </p>
            <p>
              Our Sky Glass IPTV reseller panel uses a credit-based system,
              allowing you to create customer subscriptions, monitor available
              credits, and organise account renewals.
            </p>
            <p>
              Whether you already run an IPTV business or want to explore a new
              reseller opportunity, the panel provides tools to manage your
              customer activations.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-3xl sm:mt-12">
          <h3 className="text-center text-[20px] font-bold tracking-tight text-[#0B0E2C] sm:text-[26px]">
            How Does the Sky Glass IPTV Reseller Credit System Work?
          </h3>
          <div className="mt-3 space-y-1.5 text-center text-[14px] leading-[1.6] text-[#5C607A] sm:text-base">
            <p>
              The credit system makes it easier to manage customer subscription
              durations.
            </p>
            <p className="font-semibold text-[#0B0E2C]">
              One credit provides one month of subscription time.
            </p>
          </div>

          <div className="mt-5 overflow-hidden glass-card sm:mt-7">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[320px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                      Customer Subscription
                    </th>
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                      Credits Required
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {RESELLER_CREDIT_ROWS.map((row, idx) => (
                    <tr
                      key={row.duration}
                      className={cn(
                        "border-b border-[#0B0E2C]/8 last:border-b-0",
                        idx % 2 === 1 && "bg-[rgba(11,14,44,0.01)]"
                      )}
                    >
                      <td className="px-4 py-3 text-[14px] font-bold text-[#0B0E2C] sm:px-6 sm:py-3.5 sm:text-[15px]">
                        {row.duration}
                      </td>
                      <td className="px-4 py-3 text-[14px] font-semibold text-gradient-brand sm:px-6 sm:py-3.5 sm:text-[15px]">
                        {row.credits}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-5 text-center text-[14px] font-medium leading-[1.6] text-[#0B0E2C] sm:text-base">
            The minimum purchase to open a Sky Glass IPTV reseller panel is 120
            credits.
          </p>

          <div className="mt-5 flex justify-center sm:mt-7">
            <Link
              href={siteRoutes.reseller}
              className="border-gradient-brand inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] px-6 py-2.5 text-[13px] font-semibold sm:min-h-[48px] sm:text-[14px]"
            >
              <span className="text-gradient-brand">
                Explore Reseller Panel Details
              </span>
              <ArrowRight
                className="h-4 w-4 text-[#7B2FFF]"
                strokeWidth={2}
                aria-hidden
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
