"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

export type FaqItem = {
  id: string;
  q: string;
  a: ReactNode;
};

const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: "what-is-sky-glass-iptv",
    q: "1. What is Sky Glass IPTV?",
    a: "Sky Glass IPTV is an independent internet-based television service that provides access to available live TV channels, sports, movies, and on-demand entertainment through compatible devices and IPTV players.",
  },
  {
    id: "how-does-it-work",
    q: "2. How does Skyglass IPTV work?",
    a: "Skyglass IPTV uses an internet connection to deliver available television content. Choose a subscription, install a compatible IPTV player, enter your login details, and browse the available channels.",
  },
  {
    id: "subscription-cost",
    q: "3. How much does a Sky Glass IPTV subscription cost?",
    a: "Our Sky Glass IPTV subscription plans start at £12 for one month. We also offer three months for £20, six months for £30, and twelve months for £45.",
  },
  {
    id: "free-trial",
    q: "4. Does Sky Glass IPTV offer a free trial?",
    a: "Yes, you can request a 24-hour Sky Glass IPTV free trial. Use it to explore available channels, check device compatibility, and test streaming performance before choosing a paid subscription.",
  },
  {
    id: "uk-channels",
    q: "5. Can I watch UK channels with Sky Glass IPTV?",
    a: "Yes, you can explore available British channels, including BBC, ITV, Channel 4, Sky News, entertainment channels, and other UK television options, depending on your subscription.",
  },
  {
    id: "premier-league-sports",
    q: "6. Can I watch Premier League and other sports on Sky Glass IPTV?",
    a: "You can explore available sports coverage, including Premier League, Champions League, cricket, boxing, UFC, Formula 1, rugby, and tennis. Channel and event availability may vary.",
  },
  {
    id: "supported-devices",
    q: "7. Which devices support Sky Glass IPTV?",
    a: "Sky Glass IPTV supports compatible Firestick, Android TV, Smart TVs, Android phones, iPhone, iPad, Windows, Mac, MAG Box, Enigma2, and other supported devices.",
  },
  {
    id: "best-iptv-player",
    q: "8. Which IPTV player is best for Sky Glass IPTV?",
    a: "Popular IPTV players include IPTV Smarters Pro, TiviMate, XCIPTV, IBO Player, Smart IPTV, and OTT Navigator. Choose one that supports your device and subscription login format.",
  },
  {
    id: "samsung-lg-smart-tvs",
    q: "9. Can I use Sky Glass IPTV on Samsung and LG Smart TVs?",
    a: "Yes, you can use compatible IPTV applications on supported Samsung and LG Smart TVs. App availability depends on your television model, operating system, and region.",
  },
  {
    id: "hd-4k-streaming",
    q: "10. Does Sky Glass IPTV support HD and 4K streaming?",
    a: "Sky Glass IPTV offers available HD, Full HD, and 4K streaming options. Actual picture quality depends on the content source, IPTV player, device capabilities, and internet connection.",
  },
  {
    id: "install-firestick",
    q: "11. How do I install Sky Glass IPTV on Firestick?",
    a: "Install a compatible IPTV player on your Firestick, open the application, enter your supplied subscription details, and allow the playlist to load. Follow the relevant device installation guide for assistance.",
  },
  {
    id: "movies-series",
    q: "12. Does Sky Glass IPTV include movies and TV series?",
    a: "You can explore available on-demand movies, TV series, documentaries, and entertainment through compatible IPTV players. The content library depends on your selected package.",
  },
  {
    id: "become-reseller",
    q: "13. How can I become a Sky Glass IPTV reseller?",
    a: "You can join our Sky Glass IPTV reseller programme by requesting access to the reseller panel. The starting requirement is 120 credits, which you can use to manage eligible customer subscriptions.",
  },
  {
    id: "reseller-credit-system",
    q: "14. How does the Sky Glass IPTV reseller credit system work?",
    a: "The reseller panel uses one credit for each month of customer subscription time. For example, three months require three credits, while twelve months require twelve credits. Unused credits do not expire.",
  },
];

function AccordionItem({
  faq,
  isOpen,
  onToggle,
  compact = false,
}: {
  faq: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass-card overflow-hidden transition-[box-shadow] duration-200",
        isOpen && "ring-1 ring-[#E91E8C]/35"
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "flex w-full items-center justify-between gap-3 text-left",
          compact ? "px-3.5 py-3.5" : "px-3.5 py-3 sm:px-6 sm:py-5"
        )}
        aria-expanded={isOpen}
      >
        <h3
          className={cn(
            "font-bold leading-snug text-[#0B0E2C]",
            compact ? "text-sm" : "text-[14px] sm:text-base"
          )}
        >
          {faq.q}
        </h3>
        <span
          className={cn(
            "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300",
            isOpen
              ? "rotate-180 border-[#E91E8C]/40 bg-[rgba(233,30,140,0.08)]"
              : "rotate-0 border-transparent"
          )}
        >
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-colors duration-200",
              isOpen ? "text-[#E91E8C]" : "text-[#5C607A]"
            )}
            strokeWidth={2.25}
          />
        </span>
      </button>

      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "border-t border-[#0B0E2C]/8 text-[13px] leading-[1.7] text-[#5C607A] sm:text-sm sm:leading-[1.75]",
              compact ? "px-3.5 pb-3.5 pt-2.5" : "px-3.5 pb-3 pt-2 sm:px-6 sm:pb-6 sm:pt-3"
            )}
          >
            {faq.a}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FaqAccordionList({
  faqs,
  defaultOpenId,
  compact = false,
}: {
  faqs: FaqItem[];
  defaultOpenId?: string;
  compact?: boolean;
}) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId ?? faqs[0]?.id ?? null
  );

  const toggle = (faqId: string) =>
    setOpenId((prev) => (prev === faqId ? null : faqId));

  return (
    <div className="space-y-2 sm:space-y-3">
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.id}
          faq={faq}
          isOpen={openId === faq.id}
          onToggle={() => toggle(faq.id)}
          compact={compact}
        />
      ))}
    </div>
  );
}

type FaqSectionProps = {
  faqs: FaqItem[];
  defaultOpenId?: string;
  title: ReactNode;
  description?: string;
  id?: string;
};

export function FaqAccordionSection({
  faqs,
  defaultOpenId,
  title,
  description = "",
  id = "faq",
}: FaqSectionProps) {
  return (
    <section
      id={id}
      className="relative border-t border-[#0B0E2C]/10 bg-transparent"
    >
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="grid gap-4 sm:gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:pt-1">
            <h2 className="max-w-xl text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              {title}
            </h2>

            {description && (
              <p className="mt-4 max-w-sm text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base">
                {description}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <FaqAccordionList faqs={faqs} defaultOpenId={defaultOpenId} />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FaqSection() {
  return (
    <FaqAccordionSection
      faqs={HOMEPAGE_FAQS}
      defaultOpenId="what-is-sky-glass-iptv"
      title={
        <>
          Frequently Asked{" "}
          <span className="text-gradient-brand">Questions</span>
        </>
      }
      description=""
    />
  );
}

