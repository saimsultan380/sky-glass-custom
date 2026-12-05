import { Container } from "@/components/layout/container";
import Link from "next/link";
import { siteRoutes } from "@/lib/routes";

const devices = [
  { device: "Amazon Firestick", compatibility: "Compatible IPTV player applications" },
  { device: "Fire TV Cube", compatibility: "Supported Fire TV applications" },
  { device: "Android TV", compatibility: "Compatible IPTV players" },
  { device: "Google TV", compatibility: "Supported Android-based applications" },
  { device: "Samsung Smart TV", compatibility: "Compatible TV applications, depending on model" },
  { device: "LG Smart TV", compatibility: "Supported webOS applications" },
  { device: "Sony Smart TV", compatibility: "Compatible Android/Google TV or supported TV apps" },
  { device: "Hisense & TCL TV", compatibility: "Depends on operating system and model" },
  { device: "Android Phones & Tablets", compatibility: "Compatible Android IPTV players" },
  { device: "iPhone & iPad", compatibility: "Supported iOS IPTV applications" },
  { device: "Apple TV", compatibility: "Compatible tvOS players" },
  { device: "Windows PC & Laptop", compatibility: "Supported IPTV software and web players" },
  { device: "Mac", compatibility: "Compatible macOS IPTV applications" },
  { device: "MAG Box", compatibility: "Supported portal configuration" },
  { device: "Enigma2", compatibility: "Compatible supported plugins and configuration" },
  { device: "Formuler Box", compatibility: "Supported MYTVOnline setup" },
  { device: "Roku", compatibility: "Depends on available applications and supported setup" },
];

export function PricingDevices() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-4xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Sky Glass IPTV Subscription for{" "}
            <span className="text-gradient-brand">Supported Devices</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            One of the practical advantages of IPTV is that compatible services can work across different internet-connected devices.
          </p>

          <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-3 sm:text-base sm:leading-[1.75]">
            The installation method depends on the device model, operating system and available IPTV application.
          </p>

          <div className="mt-6 glass-card overflow-hidden sm:mt-8">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:py-4 sm:text-[13px]">
                      Device
                    </th>
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:py-4 sm:text-[13px]">
                      Compatibility
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {devices.map((item, idx) => (
                    <tr
                      key={item.device}
                      className={`border-b border-[#0B0E2C]/8 last:border-b-0 ${
                        idx % 2 === 1 ? "bg-[rgba(11,14,44,0.01)]" : ""
                      }`}
                    >
                      <td className="px-4 py-3 text-[13px] font-semibold text-[#0B0E2C] sm:px-5 sm:py-4 sm:text-[14px]">
                        {item.device}
                      </td>
                      <td className="px-4 py-3 text-[13px] text-[#5C607A] sm:px-5 sm:py-4 sm:text-[14px]">
                        {item.compatibility}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              href={siteRoutes.installation}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:min-h-[48px] sm:py-3 sm:text-[14px]"
            >
              View the Complete Sky Glass IPTV Installation Guide
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
