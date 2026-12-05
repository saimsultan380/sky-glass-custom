import { Container } from "@/components/layout/container";

const managementTips = [
  {
    title: "Keep a Customer Subscription Record",
    description:
      "Maintain a simple record of each customer's selected duration, activation date and expiry date. This helps you identify upcoming renewals.",
  },
  {
    title: "Confirm the Device Before Activation",
    description:
      "Ask customers whether they use Firestick, Android TV, Samsung Smart TV, LG TV, iPhone, Windows or another supported device. This helps you direct them towards the correct installation instructions.",
  },
  {
    title: "Explain the Subscription Duration Clearly",
    description:
      "Tell customers how long their subscription will remain active and when it is due for renewal. Avoid making promises about features or compatibility that have not been confirmed.",
  },
  {
    title: "Provide Basic Setup Guidance",
    description:
      "Customers may need help entering their account details into a compatible IPTV player. Direct them to the relevant setup guide and ask for the exact error message if something does not work.",
  },
  {
    title: "Handle Renewals in Advance",
    description:
      "Follow up with customers before their subscription expires. Confirm that they want to continue and check the required credits before processing a renewal.",
  },
];

export function ResellerCustomerManagement() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            How Should You Manage Your{" "}
            <span className="text-gradient-brand">IPTV Reseller Customers?</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-6 sm:text-base sm:leading-[1.75]">
            A good reseller business needs organised customer communication. The panel helps with account management, but your customer records and support process are equally important.
          </p>

          <div className="mt-6 space-y-4 sm:mt-8">
            {managementTips.map((tip) => (
              <div key={tip.title} className="glass-card p-4 sm:p-5">
                <h3 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[17px]">
                  {tip.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px] sm:leading-[1.7]">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
