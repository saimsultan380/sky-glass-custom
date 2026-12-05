import { FaqAccordionSection } from "./faq-section";

const PRICING_FAQS = [
  {
    id: "cost",
    q: "How much does a Sky Glass IPTV subscription cost in the UK?",
    a: "The published Standard prices for one account are £12 for one month, £20 for three months, £30 for six months and £45 for 12 months. The published 12-month Premium price is £60. Contact support to confirm the current price and availability of other Premium durations.",
  },
  {
    id: "standard-vs-premium",
    q: "What is the difference between Standard and Premium Sky Glass IPTV?",
    a: "Standard is designed for viewers who want access to the available live TV and on-demand categories. Premium is intended for customers who want to compare a broader selection or additional package features. Ask our team for the latest differences before upgrading.",
  },
  {
    id: "free-trial",
    q: "Can I get a 24-hour Sky Glass IPTV free trial?",
    a: "Yes. You can contact our team to request the available 24-hour trial. Use it to test your device, internet connection, application and the available content before choosing a paid subscription.",
  },
  {
    id: "best-plan",
    q: "Which Sky Glass IPTV subscription plan is best?",
    a: "It depends on how long you want access and your budget. A one-month plan suits shorter commitments, three months offers a middle option, six months suits regular viewers and 12 months provides the lowest monthly equivalent among the published Standard plans.",
  },
  {
    id: "annual-worth",
    q: "Is the 12-month Sky Glass IPTV subscription worth it?",
    a: "The Standard annual plan costs £45, which works out at £3.75 per month. It may suit regular viewers who have already tested the service and are comfortable paying for a full year upfront.",
  },
  {
    id: "one-month",
    q: "Can I buy a Sky Glass IPTV subscription for one month?",
    a: "Yes. The published one-month Standard price is £12 for one account. Contact the team to confirm current availability and the Premium option if you want to compare packages.",
  },
  {
    id: "devices",
    q: "How many devices can I use with one Sky Glass IPTV subscription?",
    a: "The published one-account plans provide one simultaneous stream. If you want to watch on multiple screens at the same time, contact support to ask about additional connection options and their prices.",
  },
  {
    id: "includes-player",
    q: "Does a Sky Glass IPTV subscription include an IPTV player?",
    a: "The subscription provides account access, while the application used to play the streams may be a separate product. Some third-party IPTV players charge their own activation or licence fee. Check the application terms before paying for it.",
  },
  {
    id: "supported-devices",
    q: "Which devices support Sky Glass IPTV?",
    a: "Supported setup routes include compatible Firestick and Fire TV devices, Android TV, Google TV, Android phones and tablets, Samsung and LG Smart TVs, Apple devices, Windows and Mac computers. Compatibility depends on the device model, operating system and available player.",
  },
  {
    id: "activate",
    q: "How do I activate my Sky Glass IPTV subscription?",
    a: "First, confirm your package and payment. After the order is confirmed, you receive the required account or configuration details. Install a compatible IPTV application, enter the supplied information and allow the content to load.",
  },
  {
    id: "renew",
    q: "Can I renew my Sky Glass IPTV subscription?",
    a: "Yes. Contact our support team before or around your account expiry date to discuss renewal options. Provide your account reference or username where appropriate, but do not share your password.",
  },
  {
    id: "not-working",
    q: "What should I do if my Sky Glass IPTV subscription is not working?",
    a: "Check your internet connection, subscription status, login details and IPTV application. Restart your device and test another available stream. If the issue continues, contact support with your device model, player name and error message.",
  },
];

export function PricingFaq() {
  return (
    <FaqAccordionSection
      title={
        <>
          Frequently Asked{" "}
          <span className="text-gradient-brand">Questions</span>
        </>
      }
      description=""
      faqs={PRICING_FAQS}
      defaultOpenId="cost"
    />
  );
}
