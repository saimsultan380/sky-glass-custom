import { Clock, Headphones, Mail, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { BlurReveal } from "@/components/animation/blur-reveal";
import { HeroMedia } from "@/components/hero-media";
import {
  siteConfig,
  whatsappFreeTrialUrl,
  whatsappUrl,
} from "@/lib/site";

export function ContactHero() {
  return (
    <section
      data-hero
      className="relative border-b border-[#0B0E2C]/10 bg-transparent pt-4 sm:pt-6"
    >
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
              Contact Sky Glass IPTV Support for Skyglass{" "}
              <span className="text-gradient-brand">
                Account Activation, Installation &amp; Trial
              </span>
            </BlurReveal>

            <BlurReveal variant="text" delay={0.1}>
              <div className="mt-3 max-w-[580px] space-y-2.5 text-[13px] leading-[1.55] text-[#5C607A] sm:mt-6 sm:space-y-3 sm:text-base sm:leading-[1.75]">
                <p>
                  Need help with your Sky Glass IPTV subscription, app download,
                  installation or account? Contact our support team for
                  assistance with your setup, subscription options, 24-hour free
                  trial, renewals, playback problems and reseller enquiries.
                </p>
                <p>
                  Whether you are a new customer looking to try Sky Glass IPTV
                  or an existing subscriber experiencing a technical issue, we
                  are here to help you find the right information.
                </p>
                <div className="flex flex-col gap-1.5 pt-1 sm:flex-row sm:flex-wrap sm:gap-5">
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#0B0E2C] transition-colors hover:text-[#E91E8C]"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#E91E8C]"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    <span>WhatsApp: {siteConfig.phone}</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 font-medium text-[#0B0E2C] transition-colors hover:text-[#7B2FFF]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    <span>Email: {siteConfig.email}</span>
                  </a>
                </div>
              </div>
            </BlurReveal>

            <BlurReveal variant="cta" delay={0.18}>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-row sm:flex-wrap sm:items-start sm:gap-4">
                <a
                  href={whatsappFreeTrialUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-5 py-2.5 text-center text-[13px] font-semibold text-white sm:w-auto sm:px-6 sm:text-[14px]"
                >
                  <Clock className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                  <span>Request Your 24-Hour Free Trial</span>
                </a>

                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-gradient-brand inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[20px] px-5 py-2.5 text-center text-[13px] font-semibold sm:w-auto sm:px-6 sm:text-[14px]"
                >
                  <Headphones
                    className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="text-gradient-brand">
                    Contact Customer Support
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
              <HeroMedia alt="Sky Glass IPTV support contact on a laptop and phone" />
            </div>
          </BlurReveal>
        </div>
      </Container>
    </section>
  );
}
