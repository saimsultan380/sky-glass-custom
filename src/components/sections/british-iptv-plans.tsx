import Link from "next/link";
import { Headphones, Tag } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteRoutes } from "@/lib/routes";
import { cn } from "@/lib/utils";

const PLAN_FIT_ROWS = [
  { duration: "1 Month", suitableFor: "New users who want to try the service" },
  {
    duration: "3 Months",
    suitableFor: "Regular viewers looking for a convenient short-term package",
  },
  { duration: "6 Months", suitableFor: "Users looking for extended access" },
  {
    duration: "12 Months",
    suitableFor: "Long-term viewers who want a full year of IPTV entertainment",
  },
] as const;

export function BritishIptvPlans() {
  return (
    <section
      id="british-plans"
      className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            British IPTV Subscription Plans &amp;{" "}
            <span className="text-gradient-brand">Discounted Packages</span>
          </h2>
          <h3 className="mt-3 text-[18px] font-bold text-[#0B0E2C] sm:text-[22px]">
            Choose Your IPTV UK Subscription
          </h3>
          <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            <p>
              Find a British IPTV subscription that fits your budget and
              preferred subscription period. We offer different package
              durations so you can choose short-term access or a longer
              subscription.
            </p>
            <p>
              Compare the available Standard and Premium options, check their
              features and select the package that works best for your
              household.
            </p>
          </div>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <Link
              href={siteRoutes.plans}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white sm:text-[14px]"
            >
              <Tag className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
              <span>Check IPTV UK Plans</span>
            </Link>
            <Link
              href={siteRoutes.contact}
              className="border-gradient-brand inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] px-6 py-2.5 text-[13px] font-semibold sm:text-[14px]"
            >
              <Headphones
                className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                strokeWidth={2}
                aria-hidden
              />
              <span className="text-gradient-brand">Contact Us</span>
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-3xl sm:mt-14">
          <h3 className="text-center text-[20px] font-bold tracking-tight text-[#0B0E2C] sm:text-[26px]">
            Which UK IPTV Subscription Plan Is Right for You?
          </h3>

          <div className="mt-5 overflow-hidden glass-card sm:mt-7">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[380px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                      Subscription
                    </th>
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                      Suitable For
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PLAN_FIT_ROWS.map((row, idx) => (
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
                      <td className="px-4 py-3 text-[14px] text-[#5C607A] sm:px-6 sm:py-3.5 sm:text-[15px]">
                        {row.suitableFor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
