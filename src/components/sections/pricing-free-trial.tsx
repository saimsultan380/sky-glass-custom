import { Container } from "@/components/layout/container";
import { whatsappUrl } from "@/lib/site";

const checkList = [
  "Whether your device supports the required setup.",
  "How the compatible IPTV player works.",
  "Whether the available categories meet your preferences.",
  "How channels load on your internet connection.",
  "The available picture quality.",
  "Navigation between live TV and on-demand sections.",
  "Electronic Programme Guide functionality where supported.",
];

export function PricingFreeTrial() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Sky Glass IPTV Free Trial:{" "}
            <span className="text-gradient-brand">Test Before You Subscribe</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            Not sure whether to choose a one-month, six-month or 12-month plan? Start with a 24-hour Sky Glass IPTV free trial.
          </p>

          <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-3 sm:text-base sm:leading-[1.75]">
            A trial allows you to test the service using your own device and internet connection before deciding on a paid subscription.
          </p>

          <div className="mt-6 glass-card p-5 sm:mt-8 sm:p-6">
            <h3 className="text-[17px] font-bold text-[#0B0E2C] sm:text-[19px]">
              During your trial, you can check:
            </h3>
            <ul className="mt-4 space-y-2.5">
              {checkList.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B2FFF]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px]">
            For a more useful test, use the same device, application and internet connection you intend to use after subscribing.
          </p>

          <div className="mt-6 text-center">
            <a
              href={whatsappUrl("I want to request a 24-hour Sky Glass IPTV free trial")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:min-h-[48px] sm:py-3 sm:text-[14px]"
            >
              Request Your 24-Hour Sky Glass IPTV Free Trial
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
