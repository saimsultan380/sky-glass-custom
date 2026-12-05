import { Container } from "@/components/layout/container";
import Link from "next/link";
import { siteRoutes } from "@/lib/routes";

const comparisonRows = [
  {
    feature: "Main purpose",
    direct: "Personal viewing",
    reseller: "Customer account management",
  },
  {
    feature: "Subscription access",
    direct: "Personal account",
    reseller: "Creates eligible customer accounts",
  },
  {
    feature: "Credit balance",
    direct: "Not required",
    reseller: "Prepaid reseller credits",
  },
  {
    feature: "Customer management",
    direct: "Not required",
    reseller: "Managed by reseller",
  },
  {
    feature: "Renewal workflow",
    direct: "Renew own subscription",
    reseller: "Organise customer renewals",
  },
  {
    feature: "Retail pricing",
    direct: "Not applicable",
    reseller: "Managed by reseller",
  },
  {
    feature: "Minimum reseller credits",
    direct: "Not applicable",
    reseller: "120 credits",
  },
];

export function ResellerComparison() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Sky Glass IPTV Reseller Panel vs{" "}
            <span className="text-gradient-brand">Direct Subscription</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            A direct subscription is designed for someone who wants to watch the service. A reseller panel is intended for approved users who want to manage eligible customer subscriptions.
          </p>

          <div className="mt-6 glass-card overflow-hidden sm:mt-8">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:py-4 sm:text-[13px]">
                      Feature
                    </th>
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:py-4 sm:text-[13px]">
                      Direct customer
                    </th>
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:py-4 sm:text-[13px]">
                      Reseller
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, idx) => (
                    <tr
                      key={row.feature}
                      className={`border-b border-[#0B0E2C]/8 last:border-b-0 ${
                        idx % 2 === 1 ? "bg-[rgba(11,14,44,0.01)]" : ""
                      }`}
                    >
                      <td className="px-4 py-3 text-[13px] font-semibold text-[#0B0E2C] sm:px-5 sm:py-4 sm:text-[14px]">
                        {row.feature}
                      </td>
                      <td className="px-4 py-3 text-[13px] text-[#5C607A] sm:px-5 sm:py-4 sm:text-[14px]">
                        {row.direct}
                      </td>
                      <td className="px-4 py-3 text-[13px] text-[#5C607A] sm:px-5 sm:py-4 sm:text-[14px]">
                        {row.reseller}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            If you only want a subscription for personal use, visit our{" "}
            <Link
              href={siteRoutes.plans}
              className="font-semibold text-[#0B0E2C] underline-offset-2 hover:underline"
            >
              subscription page
            </Link>
            . If you want to manage subscriptions for your own customers, contact us about the Sky Glass IPTV reseller panel.
          </p>
        </div>
      </Container>
    </section>
  );
}
