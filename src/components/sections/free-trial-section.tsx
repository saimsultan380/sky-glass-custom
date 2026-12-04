import Link from "next/link";
import { Clock, Tag } from "lucide-react";
import { Container } from "@/components/layout/container";
import { whatsappFreeTrialUrl } from "@/lib/site";

export function FreeTrialSection() {
  return (
    <section className="relative border-t border-[#0B0E2C]/10 bg-transparent">
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Get 24-hour Sky Glass IPTV{" "}
            <span className="text-gradient-brand">Free Trial</span>
          </h2>
          <h3 className="mt-3 text-[18px] font-bold leading-snug text-[#0B0E2C] sm:mt-4 sm:text-[22px]">
            Try Skyglass IPTV Free for 24 Hours Before Subscribing
          </h3>
          <div className="mx-auto mt-4 max-w-2xl space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            <p>
              Not sure which Sky Glass IPTV subscription to choose? Start with
              our 24-hour free trial and explore the service before purchasing a
              longer plan.
            </p>
            <p>
              A trial gives you an opportunity to check how the service works
              with your own device and internet connection.
            </p>
          </div>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <Link
              href="#plans"
              className="border-gradient-brand inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] px-6 py-2.5 text-[13px] font-semibold sm:text-[14px]"
            >
              <Tag
                className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                strokeWidth={2}
                aria-hidden
              />
              <span className="text-gradient-brand">View Pricing Plans</span>
            </Link>
            <a
              href={whatsappFreeTrialUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white sm:text-[14px]"
            >
              <Clock className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
              <span>Contact us for Free Trial</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
