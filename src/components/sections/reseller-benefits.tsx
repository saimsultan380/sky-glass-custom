import { Container } from "@/components/layout/container";
import {
  Calculator,
  Clock,
  FolderKanban,
  DollarSign,
  Users,
  CalendarCheck,
  Monitor,
} from "lucide-react";

const benefits = [
  {
    title: "A Clear Credit System",
    description:
      "The one-credit-per-month structure makes subscription duration easier to calculate. You can estimate the credits required before accepting a customer order.",
    icon: Calculator,
    color: "#FF6B2C",
  },
  {
    title: "No Expiry on Unused Credits",
    description:
      "Your unused credit balance does not have a time limit. This gives you flexibility when managing customer demand and future renewals.",
    icon: Clock,
    color: "#E91E8C",
  },
  {
    title: "Centralised Account Management",
    description:
      "Use one reseller portal to create eligible accounts, check available credits and review customer expiry information.",
    icon: FolderKanban,
    color: "#7B2FFF",
  },
  {
    title: "Flexible Customer Pricing",
    description:
      "You manage your customer-facing prices and payments. This allows you to build your own pricing structure while considering your credit costs and business expenses.",
    icon: DollarSign,
    color: "#2563EB",
  },
  {
    title: "Suitable for Different Business Sizes",
    description:
      "The 120-credit minimum gives new resellers a defined starting point. Established businesses can discuss larger credit requirements with the team.",
    icon: Users,
    color: "#10B981",
  },
  {
    title: "Easier Renewal Planning",
    description:
      "Account expiry information helps you identify subscriptions that may need renewal and organise customer follow-ups.",
    icon: CalendarCheck,
    color: "#F59E0B",
  },
  {
    title: "Digital Account Management",
    description:
      "Manage routine reseller tasks through the online panel instead of relying on physical stock or manual account-creation requests.",
    icon: Monitor,
    color: "#8B5CF6",
  },
];

export function ResellerBenefits() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              Main Benefits of Becoming an{" "}
              <span className="text-gradient-brand">IPTV Sky Glass Reseller</span>
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
              Choosing a reseller programme should be about more than receiving panel access. You also need a clear credit structure and a practical way to manage customer subscriptions.
            </p>
            <p className="mx-auto mt-2 max-w-3xl text-[14px] leading-[1.6] text-[#5C607A] sm:mt-3 sm:text-base sm:leading-[1.75]">
              Here are the main benefits of the Skyglass IPTV reseller arrangement.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.title}
                  className="group relative flex flex-col overflow-hidden glass-card card-hover-lift p-5 hover:-translate-y-1 sm:p-6"
                >
                  <div className="relative z-10 flex h-full flex-1 flex-col">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] glass-card sm:h-14 sm:w-14"
                      style={{ color: benefit.color }}
                    >
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2} />
                    </div>
                    <h3 className="mt-4 text-[17px] font-bold text-[#0B0E2C] sm:text-[18px]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px] sm:leading-[1.7]">
                      {benefit.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
