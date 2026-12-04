import Link from "next/link";
import { ArrowRight, BookOpen, MonitorSmartphone, Tag, Users } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteRoutes } from "@/lib/routes";

const RESOURCES = [
  {
    title: "Sky Glass IPTV Subscription",
    description: "Compare available plans and subscription options.",
    href: siteRoutes.plans,
    icon: Tag,
    color: "#FF6B2C",
  },
  {
    title: "Sky Glass IPTV Installation",
    description: "Follow device-specific app download and setup instructions.",
    href: siteRoutes.installation,
    icon: BookOpen,
    color: "#E91E8C",
  },
  {
    title: "Sky Glass IPTV Reseller Panel",
    description: "Learn about the credit system and reseller requirements.",
    href: siteRoutes.reseller,
    icon: Users,
    color: "#7B2FFF",
  },
  {
    title: "Device Compatibility",
    description: "Check the supported setup routes for different devices.",
    href: `${siteRoutes.home}#popular-devices`,
    icon: MonitorSmartphone,
    color: "#2563EB",
  },
] as const;

export function ContactResources() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Explore More Sky Glass IPTV{" "}
            <span className="text-gradient-brand">Resources</span>
          </h2>
          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            You may find the answer to your question in one of our dedicated
            website guides.
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
          {RESOURCES.map((resource) => {
            const Icon = resource.icon;
            return (
              <Link
                key={resource.title}
                href={resource.href}
                className="group glass-card card-hover-lift flex flex-col p-5 transition-transform hover:-translate-y-1 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px]"
                      style={{
                        backgroundColor: `${resource.color}14`,
                        color: resource.color,
                      }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <h3 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[18px]">
                      {resource.title}:
                    </h3>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#7B2FFF] transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden
                  />
                </div>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px]">
                  {resource.description}
                </p>
              </Link>
            );
          })}
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-[14px] leading-[1.6] text-[#5C607A] sm:mt-8 sm:text-base">
          If you cannot find the information you need, contact our support team
          directly.
        </p>
      </Container>
    </section>
  );
}
