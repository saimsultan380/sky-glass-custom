import Link from "next/link";
import { ArrowRight, MonitorSmartphone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteRoutes } from "@/lib/routes";
import { cn } from "@/lib/utils";

const SUPPORTED_DEVICE_CARDS = [
  {
    name: "Firestick / Fire TV",
    models: "Amazon Firestick, Fire TV Stick 4K, Fire TV Cube",
  },
  {
    name: "Android Devices",
    models: "Samsung Galaxy, OnePlus, Xiaomi, Oppo, and Huawei",
  },
  {
    name: "Android Box",
    models: "Nvidia Shield, Xiaomi Mi Box, H96 Max, and X96 Mini",
  },
  {
    name: "Smart TV",
    models: "Samsung, LG, Sony, Hisense, Philips, and TCL.",
  },
  {
    name: "Roku Devices",
    models: "Roku Express, Roku Streaming Stick, Roku Ultra, and Roku TV",
  },
  {
    name: "iPhone / iOS Devices",
    models: "iPhone, iPad, iPod Touch, Apple TV",
  },
  {
    name: "macOS / Windows",
    models: "MacBook, iMac, Windows 10, Windows 11, Surface Pro",
  },
  {
    name: "STB / MAG Box",
    models: "MAG 322, MAG 420, MAG 524, Formuler Z8, Formuler Z10",
  },
  {
    name: "Enigma2",
    models: "Dreambox, Vu+ Duo, Zgemma, Octagon, Gigablue",
  },
] as const;

const PLAYER_PLATFORM_ROWS = [
  {
    platform: "Amazon Firestick / Fire TV",
    players: "TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, XCIPTV",
  },
  {
    platform: "Android TV / Google TV",
    players:
      "TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, Perfect Player, XCIPTV",
  },
  {
    platform: "Samsung / LG Smart TVs",
    players:
      "IBO Player, IBO Pro Player, SmartOne IPTV, Hot IPTV, Bob Player, Smart IPTV, SET IPTV, SS IPTV",
  },
  {
    platform: "iPhone / iPad (iOS)",
    players: "Smarters Player Lite, iPlayTV, IPTVX, UHF IPTV, GSE Smart IPTV",
  },
  {
    platform: "Apple TV",
    players: "Smarters Player Lite, IPTVX, UHF IPTV, iPlayTV",
  },
  {
    platform: "Windows PCs / Laptops",
    players: "IPTV Smarters Pro, VLC Media Player, Kodi, IPTVnator",
  },
  {
    platform: "MacBook / macOS",
    players: "IPTV Smarters Pro, VLC Media Player, Kodi, IBO Player",
  },
  {
    platform: "Roku Devices",
    players:
      "Check the Roku Channel Store for compatible IPTV applications. App availability is more limited than on Android TV and Fire TV.",
  },
  {
    platform: "MAG / Set-Top Boxes",
    players:
      "Built-in MAG portal or compatible middleware player, depending on device and provider configuration",
  },
  {
    platform: "Formuler Boxes",
    players: "MyTVOnline 2, MyTVOnline 3, depending on the Formuler model",
  },
  {
    platform: "Enigma2 Receivers",
    players:
      "Built-in media player or compatible IPTV plugins, depending on receiver and firmware",
  },
] as const;

export function BritishIptvDevices() {
  return (
    <>
      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              Supported Devices for{" "}
              <span className="text-gradient-brand">British IPTV</span>
            </h2>
            <h3 className="mt-3 text-[18px] font-bold text-[#0B0E2C] sm:text-[22px]">
              Watch IPTV British on Your Favourite Devices
            </h3>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-4 sm:text-base sm:leading-[1.75]">
              Enjoy your UK IPTV subscription on a compatible device at home or
              wherever you prefer to watch. Choose a supported IPTV application
              and follow the relevant installation instructions.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {SUPPORTED_DEVICE_CARDS.map((device) => (
              <article
                key={device.name}
                className="glass-card flex items-start gap-3 p-5 sm:p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] bg-[#7B2FFF]/10 text-[#7B2FFF]">
                  <MonitorSmartphone
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </span>
                <div>
                  <h4 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[17px]">
                    {device.name}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]">
                    {device.models}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex justify-center sm:mt-8">
            <Link
              href={siteRoutes.installation}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white sm:text-[14px]"
            >
              <span>Explore IPTV Installation Guide</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              British IPTV Apps &amp;{" "}
              <span className="text-gradient-brand">Compatible Devices</span>
            </h2>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
              Choose a compatible IPTV player for your preferred device and
              enjoy your British IPTV subscription across different platforms.
            </p>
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
    </>
  );
}
