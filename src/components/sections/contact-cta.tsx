import { Clock, Headphones, Mail, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import {
  siteConfig,
  whatsappFreeTrialUrl,
  whatsappUrl,
} from "@/lib/site";

export function ContactCta() {
  return (
    <section
      id="contact-cta"
      className="relative border-t border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-5xl glass-card px-5 py-8 text-center sm:px-10 sm:py-16">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Contact Sky Glass IPTV Today For{" "}
            <span className="text-gradient-brand">Any of Your Queries</span>
          </h2>
          <div className="mx-auto mt-4 max-w-3xl space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            <p>
              Whether you want to request a 24-hour free trial, compare Skyglass
              subscription plans, download the Sky Glass app, complete your
              installation or resolve a playback issue, our team is ready to
              receive your enquiry.
            </p>
            <p>
              Tell us what you need, which device you use and where you need
              assistance. We will review your request and guide you towards the
              relevant next step.
            </p>
          </div>

          <div className="mt-5 flex flex-col items-center justify-center gap-2 text-[14px] font-medium text-[#0B0E2C] sm:flex-row sm:gap-6 sm:text-[15px]">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#E91E8C]"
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
              className="inline-flex items-center gap-2 transition-colors hover:text-[#7B2FFF]"
            >
              <Mail
                className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                strokeWidth={1.75}
                aria-hidden
              />
              <span>Email: {siteConfig.email}</span>
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <a
              href={whatsappFreeTrialUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-5 py-2.5 text-center text-[13px] font-semibold text-white transition-opacity duration-150 hover:opacity-90 sm:w-auto sm:px-6 sm:text-[14px]"
            >
              <Clock className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
              <span>Request Your 24-Hour Free Trial</span>
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="border-gradient-brand inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[20px] px-5 py-2.5 text-center text-[13px] font-semibold transition-opacity duration-150 hover:opacity-80 sm:w-auto sm:px-6 sm:text-[14px]"
            >
              <Headphones
                className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                strokeWidth={2}
                aria-hidden
              />
              <span className="text-gradient-brand">
                Contact Sky Glass IPTV Support
              </span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
