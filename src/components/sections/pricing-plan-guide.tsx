import { Container } from "@/components/layout/container";

const plans = [
  {
    duration: "1-Month IPTV Subscription",
    subtitle: "Best for Short-Term Viewing",
    description:
      "A one-month subscription is suitable if you prefer a shorter commitment. It gives you an opportunity to use the service for a limited period before deciding whether you want to continue.",
    suitableFor: [
      "You prefer a lower initial payment.",
      "You want flexibility before choosing a longer plan.",
      "You are a new customer comparing subscription options.",
      "You do not want to commit for several months.",
    ],
  },
  {
    duration: "3-Month IPTV Subscription",
    subtitle: "Best for a Balanced Choice",
    description:
      "A three-month plan provides more viewing time without requiring a six-month or annual commitment. It may suit viewers who have already tested their device and want a medium-term subscription.",
    suitableFor: [
      "You want more than one month of access.",
      "You prefer a moderate upfront cost.",
      "You want to avoid renewing every month.",
      "You have checked that the available content meets your needs.",
    ],
  },
  {
    duration: "6-Month IPTV Subscription",
    subtitle: "Best for Regular Viewers",
    description:
      "A six-month subscription is a suitable option for regular viewers who have already tested the service and want a longer period before renewal. The Standard plan costs £30 for the full six months, equivalent to £5 per month.",
    suitableFor: [
      "You watch IPTV regularly.",
      "Your device and internet connection have been tested.",
      "You prefer fewer renewal reminders.",
      "You want a lower monthly equivalent than the shorter Standard options.",
    ],
  },
  {
    duration: "12-Month IPTV Subscription",
    subtitle: "Best for Long-Term Value",
    description:
      "The 12-month Sky Glass IPTV subscription is suitable for viewers who are comfortable choosing a longer period. The Standard plan costs £45 for the full year, equivalent to £3.75 per month. The Premium plan costs £60 for the full year, equivalent to £5 per month.",
    suitableFor: [
      "You have already tested the service.",
      "You are happy with your selected package.",
      "You want the lowest monthly equivalent among the published Standard durations.",
      "You prefer to organise your subscription renewal once a year rather than every few months.",
    ],
  },
];

export function PricingPlanGuide() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Which Sky Glass IPTV Plan{" "}
            <span className="text-gradient-brand">Should You Choose?</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            The best Sky Glass IPTV subscription depends on your viewing habits, how long you want access and how much you want to spend upfront.
          </p>

          <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-3 sm:text-base sm:leading-[1.75]">
            Here is a simple guide to choosing between the available durations.
          </p>

          <div className="mt-6 space-y-5 sm:mt-8">
            {plans.map((plan) => (
              <div key={plan.duration} className="glass-card p-5 sm:p-6">
                <h3 className="text-[18px] font-bold text-[#0B0E2C] sm:text-[20px]">
                  {plan.duration}: <span className="text-[#7B2FFF]">{plan.subtitle}</span>
                </h3>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px] sm:leading-[1.7]">
                  {plan.description}
                </p>
                <div className="mt-4">
                  <p className="text-[14px] font-semibold text-[#0B0E2C] sm:text-[15px]">
                    Choose this duration if:
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {plan.suitableFor.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B2FFF]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 glass-card p-5 ring-1 ring-[#7B2FFF]/20 sm:p-6">
            <p className="text-[14px] font-semibold text-[#7B2FFF] sm:text-[15px]">
              Our recommendation:
            </p>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px] sm:leading-[1.7]">
              Try the 24-hour trial first. If the service works well on your device and the package meets your needs, you can consider a longer subscription.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
