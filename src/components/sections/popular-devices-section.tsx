import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteRoutes } from "@/lib/routes";
import { whatsappFreeTrialUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const DEVICE_COMPATIBILITY_ROWS = [
  { device: "Amazon Firestick", compatibility: "Compatible IPTV player applications" },
  { device: "Fire TV Cube", compatibility: "Supported Fire TV applications" },
  { device: "Android TV", compatibility: "Compatible IPTV players" },
  { device: "Google TV", compatibility: "Supported Android-based applications" },
  {
    device: "Samsung Smart TV",
    compatibility: "Compatible TV applications, depending on model",
  },
  { device: "LG Smart TV", compatibility: "Supported webOS applications" },
  {
    device: "Sony Smart TV",
    compatibility: "Compatible Android/Google TV or supported TV apps",
  },
  {
    device: "Hisense & TCL TV",
    compatibility: "Depends on operating system and model",
  },
  {
    device: "Android Phones & Tablets",
    compatibility: "Compatible Android IPTV players",
  },
  { device: "iPhone & iPad", compatibility: "Supported iOS IPTV applications" },
  { device: "Apple TV", compatibility: "Compatible tvOS players" },
  {
    device: "Windows PC & Laptop",
    compatibility: "Supported IPTV software and web players",
  },
  { device: "Mac", compatibility: "Compatible macOS IPTV applications" },
  { device: "MAG Box", compatibility: "Supported portal configuration" },
  {
    device: "Enigma2",
    compatibility: "Compatible supported plugins and configuration",
  },
  { device: "Formuler Box", compatibility: "Supported MYTVOnline setup" },
  {
    device: "Roku",
    compatibility: "Depends on available applications and supported setup",
  },
] as const;

export function PopularDevicesSection() {
  return (
    <section
      id="popular-devices"
      className="relative border-t border-[#0B0E2C]/10 bg-transparent"
    >
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Sky Glass IPTV Installation Help for Every{" "}
            <span className="text-gradient-brand">Compatible Device</span>
          </h2>
          <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            <p>
              Want to watch IPTV on your preferred device? Sky Glass IPTV
              supports different installation routes through compatible
              applications and players.
            </p>
            <p>
              The exact setup depends on your device model, operating system,
              available applications, and IPTV login format.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-4xl overflow-hidden glass-card sm:mt-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                  <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                    Device
                  </th>
                  <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                    Compatibility
                  </th>
                </tr>
              </thead>
              <tbody>
                {DEVICE_COMPATIBILITY_ROWS.map((row, idx) => (
                  <tr
                    key={row.device}
                    className={cn(
                      "border-b border-[#0B0E2C]/8 last:border-b-0",
                      idx % 2 === 1 && "bg-[rgba(11,14,44,0.01)]"
                    )}
                  >
                    <td className="px-4 py-3 text-[14px] font-bold text-[#0B0E2C] sm:px-6 sm:py-3.5 sm:text-[15px]">
                      {row.device}
                    </td>
                    <td className="px-4 py-3 text-[14px] text-[#5C607A] sm:px-6 sm:py-3.5 sm:text-[15px]">
                      {row.compatibility}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
          <Link
            href={siteRoutes.installation}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white sm:min-h-[48px] sm:text-[14px]"
          >
            <span>View Installation Guide</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
          </Link>
          <a
            href={whatsappFreeTrialUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="border-gradient-brand inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] px-6 py-2.5 text-[13px] font-semibold sm:min-h-[48px] sm:text-[14px]"
          >
            <Clock
              className="h-4 w-4 shrink-0 text-[#7B2FFF]"
              strokeWidth={2}
              aria-hidden
            />
            <span className="text-gradient-brand">Get a 24-hour Free Trial</span>
          </a>
        </div>

        <p className="mx-auto mt-6 max-w-3xl glass-card px-5 py-4 text-center text-[13px] leading-[1.65] text-[#5C607A] sm:mt-8 sm:px-6 sm:py-5 sm:text-[14px]">
          <strong className="font-semibold text-[#0B0E2C]">
            A quick compatibility note:
          </strong>{" "}
          Having an IPTV subscription does not automatically mean every device
          can use the same application. Check your exact model and operating
          system before installing a player or purchasing an app.
        </p>
      </Container>
    </section>
  );
}
