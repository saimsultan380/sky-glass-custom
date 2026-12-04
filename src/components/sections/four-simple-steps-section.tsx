import Link from "next/link";
import {
  ClipboardList,
  Headphones,
  KeyRound,
  MonitorCheck,
  PlayCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteRoutes } from "@/lib/routes";

const STEPS: {
  step: string;
  icon: LucideIcon;
  color: string;
  title: string;
  body: string;
}[] = [
  {
    step: "01",
    icon: ClipboardList,
    color: "#FF6B2C",
    title: "Step 1: Choose Your Subscription or Request a Trial",
    body: "Select your preferred subscription duration or ask for a 24-hour free trial before making a longer commitment.",
  },
  {
    step: "02",
    icon: MonitorCheck,
    color: "#E91E8C",
    title: "Step 2: Confirm Your Device",
    body: "Tell our support team whether you use Firestick, Android TV, Smart TV, iPhone, Windows, MAG Box, or another supported device.",
  },
  {
    step: "03",
    icon: KeyRound,
    color: "#7B2FFF",
    title: "Step 3: Receive Your IPTV Login Details",
    body: "After your trial or subscription is confirmed, receive the relevant username, password, server URL, or playlist information for your setup.",
  },
  {
    step: "04",
    icon: PlayCircle,
    color: "#2563EB",
    title: "Step 4: Install Your IPTV Player and Start Watching",
    body: "Follow the installation guide, enter your account details, allow your playlist to load, and explore the available live TV and on-demand categories.",
  },
];

export function FourSimpleStepsSection() {
  return (
    <section
      id="four-simple-steps"
      className="relative border-t border-[#0B0E2C]/10 bg-transparent"
    >
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Get Started with Sky Glass IPTV in{" "}
            <span className="text-gradient-brand">Four Simple Steps</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            Starting your Sky Glass IPTV subscription does not need to be
            complicated. Follow these four steps to check compatibility, receive
            your account details, and begin exploring available entertainment.
          </p>
        </div>

        <div className="relative mt-12 hidden lg:mt-16 lg:block">
          <div
            className="bg-gradient-brand absolute left-[12%] right-[12%] top-[52px] h-[2px] opacity-30"
            aria-hidden
          />
          <ol className="grid grid-cols-4 gap-6">
            {STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.step} className="relative flex flex-col">
                  <div className="flex flex-col items-center text-center">
                    <span className="relative z-[1] flex h-[72px] w-[72px] items-center justify-center rounded-full glass-card">
                      <span
                        className="flex h-14 w-14 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: `${item.color}14`,
                          color: item.color,
                        }}
                      >
                        <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                      </span>
                    </span>
                    <span className="text-gradient-brand mt-4 text-[13px] font-bold tracking-[0.14em]">
                      STEP {item.step}
                    </span>
                    <h3 className="mt-2 text-[17px] font-bold leading-snug tracking-tight text-[#0B0E2C]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.7] text-[#5C607A]">
                      {item.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <ol className="mt-6 grid gap-4 sm:mt-12 sm:gap-5 lg:hidden">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="group relative flex flex-col overflow-hidden glass-card card-hover-lift p-5 hover:-translate-y-1 sm:p-8"
              >
                <div className="relative z-10 flex gap-2.5 sm:gap-4">
                  <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-5">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[20px] sm:h-12 sm:w-12"
                      style={{
                        color: item.color,
                        backgroundColor: `${item.color}15`,
                      }}
                    >
                      <Icon
                        className="h-4 w-4 sm:h-6 sm:w-6"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="text-gradient-brand text-[11px] font-bold tracking-[0.14em] sm:text-[12px]">
                        STEP {item.step}
                      </span>
                      <h3 className="mt-0.5 text-[15px] font-bold tracking-tight text-[#0B0E2C] sm:mt-1.5 sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.55] text-[#5C607A] sm:mt-3 sm:text-[15px] sm:leading-[1.75]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            href={siteRoutes.contact}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white sm:text-[14px]"
          >
            <Headphones className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
            <span>Contact Us</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
