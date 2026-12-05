import { Container } from "@/components/layout/container";
import { MessageCircle, Mail } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/lib/site";

const supportTopics = [
  "Opening a new reseller panel.",
  "The 120-credit minimum purchase.",
  "Current credit prices and top-ups.",
  "Credit deductions and subscription duration.",
  "Panel access and login questions.",
  "Creating eligible customer accounts.",
  "Account status and expiry dates.",
  "Customer renewal procedures.",
  "Available reseller support arrangements.",
];

export function ResellerSupport() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Sky Glass IPTV{" "}
            <span className="text-gradient-brand">Reseller Support</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            Need help with your reseller account or want to understand the panel before joining? Contact our team for assistance.
          </p>

          <div className="mt-6 glass-card p-5 sm:mt-8 sm:p-6">
            <h3 className="text-[17px] font-bold text-[#0B0E2C] sm:text-[19px]">
              We can help with enquiries about:
            </h3>
            <ul className="mt-3 space-y-2 sm:mt-4">
              {supportTopics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px]"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B2FFF]" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2">
            <a
              href={whatsappUrl("I need help with Sky Glass IPTV reseller panel")}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center gap-3 p-4 transition-all hover:shadow-lg sm:p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-brand">
                <MessageCircle className="h-6 w-6 text-white" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5C607A]">
                  WhatsApp
                </p>
                <p className="text-[15px] font-bold text-[#0B0E2C] sm:text-[16px]">
                  {siteConfig.phone}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="glass-card flex items-center gap-3 p-4 transition-all hover:shadow-lg sm:p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[rgba(123,47,255,0.12)]">
                <Mail className="h-6 w-6 text-[#7B2FFF]" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5C607A]">
                  Email
                </p>
                <p className="text-[14px] font-bold text-[#0B0E2C] sm:text-[15px]">
                  {siteConfig.email}
                </p>
              </div>
            </a>
          </div>

          <div className="mt-6 text-center">
            <a
              href={whatsappUrl("I want to discuss my reseller panel")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:min-h-[48px] sm:py-3 sm:text-[14px]"
            >
              Discuss Your Reseller Panel on WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
