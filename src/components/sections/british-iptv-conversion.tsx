import Link from "next/link";
import { ArrowRight, Check, Clock, Headphones, Tag, Users } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteRoutes } from "@/lib/routes";
import { whatsappFreeTrialUrl, whatsappSubscriptionUrl } from "@/lib/site";

const TRIAL_BENEFITS = [
  "Explore available British TV channels.",
  "Check available sports and entertainment.",
  "Test supported streaming quality.",
  "Check compatibility with your device.",
  "Experience the service before choosing a package.",
] as const;

const START_STEPS = [
  {
    step: "01",
    title: "01. Choose Your Package",
    body: "Explore the available British IPTV subscription plans or request a free trial.",
  },
  {
    step: "02",
    title: "02. Confirm Your Device",
    body: "Tell our support team whether you use Firestick, Smart TV, Android, iPhone or another compatible device.",
  },
  {
    step: "03",
    title: "03. Receive Your Login Details",
    body: "After your trial or subscription is confirmed, receive your relevant account credentials and setup information.",
  },
  {
    step: "04",
    title: "04. Install & Start Watching",
    body: "Open your compatible IPTV player, enter your details and explore the available content.",
  },
] as const;

const RESELLER_BENEFITS = [
  "Private reseller management panel",
  "Credit-based subscription activation",
  "Customer account management",
  "Subscription renewal management",
  "Centralised credit balance",
  "Opportunity to manage your own customer pricing",
] as const;

export function BritishIptvTrialAndSteps() {
  return (
    <>
      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              Get 24-Hour IPTV{" "}
              <span className="text-gradient-brand">Free Trial UK</span>
            </h2>
            <h3 className="mt-3 text-[18px] font-bold text-[#0B0E2C] sm:text-[22px]">
              Try Our British IPTV Service Before You Subscribe
            </h3>
            <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
              <p>
                Not sure which British IPTV package to choose? Request a 24-hour
                IPTV UK free trial and explore the available service before
                purchasing a subscription.
              </p>
              <p>
                Use your own compatible device and internet connection to check
                the available channels, entertainment categories, picture
                quality and overall performance.
              </p>
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-2xl glass-card p-6 sm:mt-8 sm:p-8">
            <p className="text-[14px] font-bold text-[#0B0E2C] sm:text-[15px]">
              Your free trial allows you to:
            </p>
            <ul className="mt-3 space-y-2.5">
              {TRIAL_BENEFITS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#0B0E2C] sm:text-[15px]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                    strokeWidth={3}
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-[#0B0E2C]/10 pt-4 text-[13px] text-[#5C607A] sm:text-[14px]">
              No need to commit to a longer subscription before testing the
              service.
            </p>
            <div className="mt-5 flex justify-center">
              <a
                href={whatsappFreeTrialUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white sm:text-[14px]"
              >
                <Clock className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                <span>Request Your 24-Hour Free IPTV Trial</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              How to Get Started with{" "}
              <span className="text-gradient-brand">British IPTV</span>
            </h2>
            <h3 className="mt-3 text-[18px] font-bold text-[#0B0E2C] sm:text-[22px]">
              Start Watching in Four Simple Steps
            </h3>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-4 sm:text-base sm:leading-[1.75]">
              Getting started with Sky Glass IPTV is straightforward. Follow
              these steps to choose your package and configure your compatible
              device.
            </p>
          </div>

          <ol className="mx-auto mt-8 grid max-w-5xl gap-4 sm:mt-10 md:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {START_STEPS.map((item) => (
              <li key={item.step} className="glass-card p-5 sm:p-6">
                <h4 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[18px]">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex justify-center">
            <a
              href={whatsappSubscriptionUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white sm:text-[14px]"
            >
              <Headphones className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
              <span>Contact to Buy British IPTV Subscription</span>
            </a>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              British IPTV Reseller{" "}
              <span className="text-gradient-brand">Programme</span>
            </h2>
            <h3 className="mt-3 text-[18px] font-bold text-[#0B0E2C] sm:text-[22px]">
              Start Your Own IPTV Reseller Business
            </h3>
            <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
              <p>
                Interested in offering IPTV subscriptions to your own customers?
                Explore our reseller programme and manage eligible customer
                accounts through a dedicated reseller panel.
              </p>
              <p>
                Our credit-based system provides account management tools for
                new and experienced resellers.
              </p>
            </div>
          </div>

          <div className="mx-auto mt-8 max-w-3xl glass-card p-6 sm:mt-10 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] bg-[#7B2FFF]/10 text-[#7B2FFF]">
                <Users className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </span>
              <h4 className="text-[18px] font-bold text-[#0B0E2C] sm:text-[20px]">
                Reseller Programme Benefits
              </h4>
            </div>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {RESELLER_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2 text-[14px] text-[#0B0E2C] sm:text-[15px]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                    strokeWidth={3}
                    aria-hidden
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-3 border-t border-[#0B0E2C]/10 pt-4 text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
              <p>
                The reseller programme has a starting requirement of 120
                credits. One credit represents one month of customer
                subscription time, and unused credits do not expire under the
                current programme terms.
              </p>
              <p>
                Whether you are starting a small subscription business or
                expanding an existing service, contact our team to learn more
                about reseller access.
              </p>
            </div>
            <div className="mt-6 flex justify-center">
              <Link
                href={siteRoutes.reseller}
                className="border-gradient-brand inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] px-6 py-2.5 text-[13px] font-semibold sm:text-[14px]"
              >
                <span className="text-gradient-brand">Become a Reseller</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                  strokeWidth={2}
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function BritishIptvFinalCta() {
  return (
    <section className="relative border-t border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-5xl glass-card px-5 py-8 text-center sm:px-10 sm:py-16">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Switch to Premium British{" "}
            <span className="text-gradient-brand">IPTV Streaming!</span>
          </h2>
          <div className="mx-auto mt-4 max-w-3xl space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            <p>
              Bring your favourite entertainment together with a premium UK IPTV
              experience. Explore available British TV channels, follow popular
              sports, discover movies and TV series, and enjoy flexible
              streaming across your compatible devices.
            </p>
            <p>
              Not sure if it&apos;s right for you? Start with our 24-hour free
              IPTV trial, explore the experience and choose your subscription
              when you&apos;re ready.
            </p>
          </div>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <a
              href={whatsappFreeTrialUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[13px] font-semibold text-white sm:text-[14px]"
            >
              <Clock className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
              <span>Get Your Free IPTV Trial</span>
            </a>
            <Link
              href={siteRoutes.plans}
              className="border-gradient-brand inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] px-6 py-2.5 text-[13px] font-semibold sm:text-[14px]"
            >
              <Tag
                className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                strokeWidth={2}
                aria-hidden
              />
              <span className="text-gradient-brand">
                Explore Subscription Plans
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
