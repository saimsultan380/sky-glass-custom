import Link from "next/link";
import { Clock, Headphones, Tag } from "lucide-react";
import { Container } from "@/components/layout/container";
import { whatsappFreeTrialUrl } from "@/lib/site";
import { siteRoutes } from "@/lib/routes";

export function HomepageCtaSection() {
  return (
    <section className="relative border-t border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-5xl glass-card px-5 py-8 text-center sm:px-10 sm:py-16">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Discover a Better Way to Explore IPTV Entertainment with{" "}
            <span className="text-gradient-brand">Sky Glass IPTV</span>
          </h2>
          <div className="mx-auto mt-4 max-w-3xl space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            <p>
              Explore the available Sky Glass IPTV subscription plans, check
              supported devices, and discover entertainment options for your
              household.
            </p>
            <p>
              Whether you want live TV, football, international sports, movies,
              series, or family entertainment, start by checking what is
              available in your preferred package.
            </p>
            <p>
              Choose a short subscription or enjoy the lower monthly equivalent
              of our 12-month plan. You can also request a 24-hour free trial to
              test the service before making your decision.
            </p>
            <p>
              Explore Skyglass IPTV, find your preferred subscription, and get
              started with the right setup for your device.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-10 sm:grid-cols-3 sm:gap-4">
            <Link
              href={siteRoutes.plans}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-[20px] bg-gradient-brand px-3 py-2.5 text-center text-[12px] font-semibold text-white sm:text-[14px]"
            >
              <Tag className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
              <span>View Subscription Plans</span>
            </Link>
            <a
              href={whatsappFreeTrialUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="border-gradient-brand inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-[20px] px-3 py-2.5 text-center text-[12px] font-semibold sm:text-[14px]"
            >
              <Clock
                className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                strokeWidth={2}
                aria-hidden
              />
              <span className="text-gradient-brand">
                Request 24-Hour Free Trial
              </span>
            </a>
            <Link
              href={siteRoutes.contact}
              className="border-gradient-brand inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-[20px] px-3 py-2.5 text-center text-[12px] font-semibold sm:text-[14px]"
            >
              <Headphones
                className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                strokeWidth={2}
                aria-hidden
              />
              <span className="text-gradient-brand">Contact Sky Glass IPTV</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
