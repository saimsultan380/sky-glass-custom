import Link from "next/link";
import { Check, MessageCircle, ShoppingBag } from "lucide-react";
import { Container } from "@/components/layout/container";
import { whatsappUrl } from "@/lib/site";

const HIGHLIGHTS = [
  "Explore a wide selection of available live TV channels.",
  "Watch supported sports, entertainment, news, and lifestyle programming.",
  "Browse available movies, TV series, and on-demand content.",
  "Choose from HD, Full HD, and 4K streams where available.",
  "Access your subscription through compatible IPTV applications and players.",
  "Get installation guidance and account support when you need it.",
] as const;

export function SmarterIptvExperienceSection() {
  return (
    <section className="relative border-t border-[#0B0E2C]/10 bg-transparent">
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Your Official Skyglass IPTV Player Provider to Enjoy{" "}
            <span className="text-gradient-brand">Premium IPTV Streaming</span>
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            Explore a convenient Sky Glass IPTV experience with flexible plans,
            accessible setup guidance, and helpful customer support. Browse
            available British television, live sports, movies, TV series, news,
            and international entertainment through compatible devices.
          </p>
        </div>

        <div className="mx-auto mt-6 max-w-3xl sm:mt-10">
          <p className="text-center text-[15px] font-bold text-[#0B0E2C] sm:text-[17px]">
            With Skyglass IPTV, you can:
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="glass-card flex items-start gap-3 p-4 sm:p-5"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                  strokeWidth={3}
                  aria-hidden
                />
                <span className="text-[14px] leading-[1.6] text-[#0B0E2C] sm:text-[15px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-center text-[14px] leading-[1.6] text-[#5C607A] sm:text-base sm:leading-[1.75]">
            Find a suitable IPTV UK subscription, check the available package
            features, and enjoy a viewing experience that fits your preferences.
          </p>

          <div className="mt-5 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <Link
              href="#plans"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white sm:text-[14px]"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
              <span>Buy from Us</span>
            </Link>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="border-gradient-brand inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] px-6 py-2.5 text-[13px] font-semibold sm:text-[14px]"
            >
              <MessageCircle
                className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                strokeWidth={2}
                aria-hidden
              />
              <span className="text-gradient-brand">WhatsApp Us</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
