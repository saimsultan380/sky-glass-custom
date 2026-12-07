import {
  CalendarClock,
  Headphones,
  MonitorSmartphone,
  Sparkles,
  Trophy,
  Tv,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/layout/container";
import { whatsappSubscriptionUrl } from "@/lib/site";

const WHY_CHOOSE_ITEMS: {
  title: string;
  body: string;
  icon: LucideIcon;
  color: string;
}[] = [
  {
    title: "British TV Entertainment",
    body: "Explore available British television channels, including familiar entertainment, news, lifestyle and family programming.",
    icon: Tv,
    color: "#FF6B2C",
  },
  {
    title: "Live Sports Coverage",
    body: "Follow available football, cricket, boxing, Formula 1, rugby and other popular sporting competitions.",
    icon: Trophy,
    color: "#E91E8C",
  },
  {
    title: "HD & 4K Streaming",
    body: "Enjoy supported HD, Full HD and 4K streams, depending on the selected content, device and internet connection.",
    icon: Sparkles,
    color: "#7B2FFF",
  },
  {
    title: "Flexible IPTV Subscription",
    body: "Choose from 1, 3, 6 and 12-month subscription options according to your viewing requirements.",
    icon: CalendarClock,
    color: "#2563EB",
  },
  {
    title: "Multiple Device Compatibility",
    body: "Access your subscription through compatible Firestick, Smart TV, Android, iPhone, iPad and other supported devices.",
    icon: MonitorSmartphone,
    color: "#FF6B2C",
  },
  {
    title: "Installation Assistance",
    body: "Get helpful instructions for installing an IPTV player, entering your account details and setting up your service.",
    icon: Wrench,
    color: "#7B2FFF",
  },
];

export function BritishIptvOverview() {
  return (
    <>
      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              Understanding British IPTV and{" "}
              <span className="text-gradient-brand">Online TV Streaming</span>
            </h2>
            <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:space-y-4 sm:text-base sm:leading-[1.75]">
              <p>
                British IPTV (Internet Protocol Television) is a way to watch
                television through an internet connection instead of traditional
                satellite or cable services. With a suitable UK IPTV
                subscription, viewers can explore available British TV
                channels, live sports, movies, TV series and international
                entertainment using compatible streaming devices.
              </p>
              <p>
                A British IPTV service offers access through supported IPTV
                players on Smart TVs, Amazon Firestick, Android, iOS, Windows
                and other compatible devices. Whether you are looking for IPTV
                UK entertainment, sports coverage or HD and 4K streaming
                options, IPTV provides a flexible way to enjoy television
                according to your viewing preferences.
              </p>
            </div>
            <div className="mt-6 flex justify-center sm:mt-8">
              <a
                href={whatsappSubscriptionUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:text-[14px]"
              >
                <Headphones className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                <span>Contact For Subscription</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              Why Choose Our British IPTV Service{" "}
              <span className="text-gradient-brand">in the UK?</span>
            </h2>
            <h3 className="mt-3 text-[18px] font-bold text-[#0B0E2C] sm:text-[22px]">
              A Better Way to Explore UK Television
            </h3>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-4 sm:text-base sm:leading-[1.75]">
              Choosing the right IPTV UK provider means finding a service that
              matches your entertainment preferences, devices and budget.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="glass-card flex flex-col p-5 sm:p-7"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px]"
                      style={{
                        backgroundColor: `${item.color}14`,
                        color: item.color,
                      }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <h4 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[18px]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
