import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const PLAYER_PLATFORM_ROWS = [
  {
    platform: "Firestick / Fire TV",
    players: "TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, XCIPTV",
  },
  {
    platform: "Android TV / Boxes",
    players:
      "TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, Perfect Player, XCIPTV",
  },
  {
    platform: "Samsung / LG Smart TVs",
    players:
      "IBO Player, IBO Pro Player, SmartOne IPTV, Hot IPTV, Bob Player, Smart IPTV, SET IPTV, SS IPTV",
  },
  {
    platform: "iOS Apps",
    players: "Smarters Player Lite, IPlayTV, IPTVX, UHF IPTV, GSE Smart IPTV",
  },
  {
    platform: "Apple TV Apps",
    players: "Smarters Player Lite, IPTVX, UHF IPTV, IPlayTV",
  },
  {
    platform: "Windows Apps",
    players: "IPTV Smarters Pro, VLC Media Player, Kodi, IPTVnator",
  },
  {
    platform: "macOS Apps",
    players: "IPTV Smarters Pro, VLC Media Player, Kodi, IBO Player",
  },
  {
    platform: "Roku Devices",
    players:
      "Check the Roku Channel Store for available compatible IPTV applications. App availability is more limited than on Android and Fire TV.",
  },
  {
    platform: "MAG / STB Devices",
    players:
      "Built-in MAG portal or supported middleware player, depending on the device and provider configuration",
  },
  {
    platform: "Formuler Devices",
    players: "MyTVOnline 2, MyTVOnline 3, depending on the Formuler model",
  },
  {
    platform: "Enigma2 Devices",
    players:
      "Built-in media player or compatible IPTV plugins, depending on the receiver and firmware",
  },
] as const;

export function IptvPlayersSection() {
  return (
    <section className="relative border-t border-[#0B0E2C]/10 bg-transparent">
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Find the Right IPTV Player for Your{" "}
            <span className="text-gradient-brand">
              Sky Glass IPTV Subscription
            </span>
          </h2>
          <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            <p>
              An IPTV player allows you to load your subscription details and
              browse the available television channels and on-demand content.
            </p>
            <p>
              The best application depends on your device, operating system, and
              the login details supplied for your account.
            </p>
            <p className="font-semibold text-[#0B0E2C]">
              Here are some popular IPTV player options to explore:
            </p>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-5xl overflow-hidden glass-card sm:mt-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                  <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                    Platforms
                  </th>
                  <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                    Recommended IPTV Players
                  </th>
                </tr>
              </thead>
              <tbody>
                {PLAYER_PLATFORM_ROWS.map((row, idx) => (
                  <tr
                    key={row.platform}
                    className={cn(
                      "border-b border-[#0B0E2C]/8 last:border-b-0",
                      idx % 2 === 1 && "bg-[rgba(11,14,44,0.01)]"
                    )}
                  >
                    <td className="px-4 py-3 text-[14px] font-bold text-[#0B0E2C] sm:px-6 sm:py-3.5 sm:text-[15px]">
                      {row.platform}
                    </td>
                    <td className="px-4 py-3 text-[14px] leading-[1.6] text-[#5C607A] sm:px-6 sm:py-3.5 sm:text-[15px]">
                      {row.players}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
}
