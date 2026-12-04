import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const KEY_FEATURES = [
  {
    feature: "Live TV Channels",
    details: "Explore available British and international television channels.",
  },
  {
    feature: "Sports & Entertainment",
    details: "Watch available sports, movies, series, and entertainment.",
  },
  {
    feature: "Content Library",
    details: "Browse supported live TV and on-demand categories.",
  },
  {
    feature: "Device Compatibility",
    details:
      "Use compatible Smart TVs, Firestick, Android, iPhone, and iPad.",
  },
  {
    feature: "HD & 4K Streaming",
    details:
      "Explore supported picture quality options across compatible devices.",
  },
  {
    feature: "Easy Installation",
    details:
      "Follow simple player installation and account configuration instructions.",
  },
  {
    feature: "EPG Support",
    details: "Browse programme schedules through supported IPTV applications.",
  },
  {
    feature: "Customer Support",
    details:
      "Get assistance with activation, installation, and common setup questions.",
  },
  {
    feature: "Reseller Opportunities",
    details:
      "Explore the Sky Glass IPTV reseller panel and credit-based account management.",
  },
] as const;

export function WhatIsSkyGlassSection() {
  return (
    <section className="relative border-t border-[#0B0E2C]/10 bg-transparent">
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            What Is Sky Glass{" "}
            <span className="text-gradient-brand">IPTV?</span>
          </h2>
          <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:space-y-4 sm:text-base sm:leading-[1.75]">
            <p>
              Sky Glass IPTV is an independent internet-based television service
              that allows viewers to explore live TV and on-demand entertainment
              through compatible devices and IPTV players.
            </p>
            <p>
              Instead of relying on a traditional satellite dish, the service
              uses an internet connection to deliver available television
              content. After choosing a subscription or requesting a trial, you
              receive the relevant account or playlist information for your
              device.
            </p>
            <p>
              Install a compatible IPTV player, enter your login details, and
              browse available channels, sports, movies, and entertainment.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-4xl sm:mt-12">
          <h3 className="text-center text-[20px] font-bold tracking-tight text-[#0B0E2C] sm:text-[26px]">
            Key Features of Sky Glass IPTV
          </h3>

          <div className="mt-5 overflow-hidden glass-card sm:mt-7">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                      Feature
                    </th>
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {KEY_FEATURES.map((row, idx) => (
                    <tr
                      key={row.feature}
                      className={cn(
                        "border-b border-[#0B0E2C]/8 last:border-b-0",
                        idx % 2 === 1 && "bg-[rgba(11,14,44,0.01)]"
                      )}
                    >
                      <td className="px-4 py-3 text-[14px] font-bold text-[#0B0E2C] sm:px-6 sm:py-4 sm:text-[15px]">
                        {row.feature}
                      </td>
                      <td className="px-4 py-3 text-[14px] text-[#5C607A] sm:px-6 sm:py-4 sm:text-[15px]">
                        {row.details}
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
