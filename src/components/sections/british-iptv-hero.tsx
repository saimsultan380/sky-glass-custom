import Link from "next/link";
import { Check, Clock, Tag } from "lucide-react";
import { Container } from "@/components/layout/container";
import { BlurReveal } from "@/components/animation/blur-reveal";
import { HeroMedia } from "@/components/hero-media";
import { whatsappFreeTrialUrl } from "@/lib/site";

const HERO_BULLETS = [
  "British and international TV channels",
  "Available HD, Full HD and 4K content",
  "Live sports and entertainment",
  "Firestick, Smart TV, Android and iOS support",
  "Flexible subscription plans",
  "24-hour free trial available",
] as const;

export function BritishIptvHero() {
  return (
    <section
      data-hero
      className="relative border-b border-[#0B0E2C]/10 bg-transparent pt-4 sm:pt-6"
    >
      <Container
        className="pb-6 pt-2 sm:pb-12 sm:pt-8 lg:pb-16 lg:pt-12"
        animate={false}
      >
        <div className="grid items-center gap-4 sm:gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10 xl:gap-14">
          <div className="order-1 min-w-0">
            <BlurReveal
              as="h1"
              variant="hero"
              className="max-w-[660px] text-[24px] font-bold leading-[1.18] tracking-tight text-[#0B0E2C] sm:text-4xl sm:leading-[1.12] md:text-[42px] lg:text-[44px]"
            >
              Buy British IPTV &amp; Activate IPTV UK Subscription from{" "}
              <span className="text-gradient-brand">
                Best IPTV Provider UK
              </span>
            </BlurReveal>

            <p className="mt-3 max-w-[620px] text-[16px] font-bold leading-[1.4] text-[#0B0E2C] sm:mt-4 sm:text-[20px]">
              Enjoy British IPTV - #1 UK IPTV Service - with Live TV, Sports
              &amp; Entertainment
            </p>

            <BlurReveal variant="text" delay={0.1}>
              <div className="mt-3 max-w-[600px] space-y-2.5 text-[13px] leading-[1.55] text-[#5C607A] sm:mt-5 sm:space-y-3 sm:text-base sm:leading-[1.75]">
                <p>
                  Looking for a reliable British IPTV subscription? Explore a
                  wide range of available British and international TV channels,
                  live sports, movies, web series, and TV series through
                  compatible streaming devices.
                </p>
                <p>
                  With Sky Glass IPTV, you can choose flexible UK IPTV
                  subscription packages, enjoy supported HD and 4K content, and
                  get help with installation and setup.
                </p>
                <p>
                  Experience premium British IPTV 4K with an instant free trial
                  and explore a wide selection of IPTV UK Channels. Choose our
                  IPTV UK subscription to enjoy high-quality streaming, smooth
                  playback and broad device compatibility, including Smart TVs,
                  Windows, Amazon Firestick, Android, iOS, MAG Box, Enigma2 and
                  more.
                </p>
              </div>

              <ul className="mt-4 grid gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-2.5">
                {HERO_BULLETS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[13px] font-medium text-[#0B0E2C] sm:text-[14px]"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#2563EB]"
                      strokeWidth={3}
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </BlurReveal>

            <BlurReveal variant="cta" delay={0.18}>
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="#british-plans"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-5 py-2.5 text-center text-[13px] font-semibold text-white sm:w-auto sm:px-6 sm:text-[14px]"
                >
                  <Tag className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                  <span>View IPTV Subscription Plans</span>
                </Link>

                <a
                  href={whatsappFreeTrialUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-gradient-brand inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[20px] px-5 py-2.5 text-center text-[13px] font-semibold sm:w-auto sm:px-6 sm:text-[14px]"
                >
                  <Clock
                    className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="text-gradient-brand">
                    IPTV UK Free Trial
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
              <HeroMedia alt="British IPTV streaming on television, tablet, and smartphone" />
            </div>
          </BlurReveal>
        </div>
      </Container>
    </section>
  );
}
