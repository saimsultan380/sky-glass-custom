import { Container } from "@/components/layout/container";
import { CheckCircle2 } from "lucide-react";
import { whatsappUrl } from "@/lib/site";

const content = [
  "Live TV: Browse available entertainment, lifestyle, news and international channels.",
  "Sports: Access available sports programming included in your selected package.",
  "Movies: Explore available films across different genres.",
  "TV Series: Browse on-demand series and entertainment.",
  "News and Documentaries: Find available factual and information-based programming.",
  "Family Entertainment: Explore suitable family and general entertainment categories.",
  "Electronic Programme Guide: Use programme information where supported by the stream and player.",
];

export function PricingWhyChoose() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Why Choose a{" "}
            <span className="text-gradient-brand">Sky Glass IPTV Subscription?</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            Choosing an IPTV UK subscription is about more than finding a list of channels. You should also consider device compatibility, available content, subscription duration, connection requirements and the support provided during installation.
          </p>

          <p className="mt-3 text-[14px] leading-[1.6] text-[#5C607A] sm:text-base sm:leading-[1.75]">
            Sky Glass IPTV brings available live television and on-demand entertainment categories together through compatible applications.
          </p>

          <div className="mt-6 glass-card p-5 sm:mt-8 sm:p-6">
            <h3 className="text-[17px] font-bold text-[#0B0E2C] sm:text-[19px]">
              With a suitable subscription, you can explore:
            </h3>
            <ul className="mt-4 space-y-2.5">
              {content.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7B2FFF]"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-4 text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]">
            Content availability can change. Check specific channels, events and features with our team before purchasing if they are important to your viewing needs.
          </p>

          <div className="mt-6 text-center">
            <a
              href={whatsappUrl("I want to see how Sky Glass IPTV works")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:min-h-[48px] sm:py-3 sm:text-[14px]"
            >
              Want to see how it works? Request Your 24-Hour Free Trial
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
