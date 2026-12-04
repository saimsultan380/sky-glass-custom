import Link from "next/link";
import {
  Clock,
  Headphones,
  Tag,
  Layers,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { BlurReveal } from "@/components/animation/blur-reveal";
import { HeroMedia } from "@/components/hero-media";
import { siteRoutes } from "@/lib/routes";
import { whatsappFreeTrialUrl } from "@/lib/site";

const TRUST_ITEMS = [
  { label: "Standard and Premium options", icon: Layers, color: "#FF6B2C" },
  { label: "Supported streaming devices", icon: Monitor, color: "#7B2FFF" },
  { label: "Setup assistance", icon: ShieldCheck, color: "#2563EB" },
] as const;

export function HeroSection() {
  return (
    <section data-hero className="relative bg-transparent pt-4 sm:pt-6">
      <Container
        className="pb-5 pt-2 sm:pb-12 sm:pt-8 lg:pb-16 lg:pt-12"
        animate={false}
      >
        <div className="grid items-center gap-4 sm:gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 xl:gap-14">
          <div className="order-1 min-w-0">
            <BlurReveal
              as="h1"
              variant="hero"
              className="max-w-[660px] text-[24px] font-bold leading-[1.18] tracking-tight text-[#0B0E2C] sm:text-4xl sm:leading-[1.12] md:text-[42px] lg:text-[44px]"
            >
              Sky Glass IPTV | Buy Premium Skyglass IPTV Subscription &amp; Get{" "}
              <span className="text-gradient-brand">IPTV UK Streaming</span>
            </BlurReveal>

            <BlurReveal variant="text" delay={0.1}>
              <div className="mt-3 max-w-[580px] space-y-2 text-[13px] leading-[1.55] text-[#5C607A] sm:mt-6 sm:space-y-3 sm:text-base sm:leading-[1.75]">
                <p>
                  Discover Sky Glass IPTV and enjoy a convenient way to explore
                  live TV, sports, movies, news, and on-demand entertainment in
                  the UK. Browse available channels, including BBC, ITV, Channel
                  4, Sky Sports, TNT Sports, and more, subject to package
                  availability.
                </p>
                <p>
                  Skyglass IPTV brings together different entertainment
                  categories through a compatible IPTV player and an internet
                  connection.
                </p>
                <p>
                  On official IPTV Sky Glass, you can explore flexible Sky
                  Glass subscription options, request a 24-hour free trial, and
                  find installation guidance for Firestick, Smart TVs, Android,
                  iOS, iPhone, Windows, MAG Box, Enigma2, and other compatible
                  devices.
                </p>
                <p>
                  Compare our Sky Glass IPTV subscription plans, check device
                  compatibility, and choose an option that suits your viewing
                  needs.
                </p>
              </div>
            </BlurReveal>

            <BlurReveal variant="cta" delay={0.18}>
              <div className="mt-4 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href="#plans"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-5 py-2.5 text-center text-[13px] font-semibold text-white sm:w-auto sm:text-[14px]"
                >
                  <Tag className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                  <span>View IPTV Subscription Plans</span>
                </Link>

                <Link
                  href={siteRoutes.contact}
                  className="border-gradient-brand inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[20px] px-5 py-2.5 text-center text-[13px] font-semibold sm:w-auto sm:text-[14px]"
                >
                  <Headphones
                    className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="text-gradient-brand">Contact Us</span>
                </Link>

                <a
                  href={whatsappFreeTrialUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-gradient-brand inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[20px] px-5 py-2.5 text-center text-[13px] font-semibold sm:w-auto sm:text-[14px]"
                >
                  <Clock
                    className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="text-gradient-brand">
                    Get Sky Glass IPTV Free Trial
                  </span>
                </a>
              </div>
            </BlurReveal>
          </div>

          <BlurReveal
            variant="media"
            delay={0.06}
            className="order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[560px] lg:max-w-none">
              <HeroMedia alt="Sky Glass IPTV shown on a television, streaming box and mobile screen" />
            </div>
          </BlurReveal>
        </div>

        <BlurReveal
          variant="card"
          delay={0.24}
          className="mt-4 sm:mt-10 lg:mt-14"
        >
          <ul className="grid grid-cols-3 divide-x divide-[#0B0E2C]/10 overflow-hidden rounded-[20px]">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex flex-col items-center justify-center gap-1 px-1.5 py-3 text-center sm:flex-row sm:gap-2.5 sm:px-5 sm:py-5 sm:text-left"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 sm:h-5 sm:w-5"
                    style={{ color: item.color }}
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span className="text-[10px] font-semibold leading-tight text-[#0B0E2C] sm:text-[15px]">
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </BlurReveal>
      </Container>
    </section>
  );
}
