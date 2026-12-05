import { FaqAccordionSection } from "./faq-section";

const RESELLER_FAQS = [
  {
    id: "what-is",
    q: "What is the Sky Glass IPTV reseller panel?",
    a: "The Sky Glass IPTV reseller panel is an online management portal for approved resellers. It allows you to create eligible customer subscriptions, check your credit balance and review account status and expiry dates.",
  },
  {
    id: "how-become",
    q: "How can I become a Sky Glass IPTV reseller?",
    a: "Contact our reseller team through WhatsApp or email. Discuss your expected customer volume, review the available terms and confirm the minimum 120-credit purchase. Once your arrangement is confirmed, you can receive your reseller panel access details.",
  },
  {
    id: "minimum-credits",
    q: "What is the minimum credit requirement for a reseller panel?",
    a: "The minimum purchase required to create a Sky Glass IPTV reseller panel is 120 credits. Contact the team to confirm the current price and full purchase terms.",
  },
  {
    id: "credit-system",
    q: "How does the Sky Glass IPTV reseller credit system work?",
    a: "One credit provides one month of subscription time. For example, a 3-month subscription uses 3 credits, while a 12-month subscription uses 12 credits. The applicable account type should be checked before activation.",
  },
  {
    id: "expire",
    q: "Do unused Sky Glass IPTV reseller credits expire?",
    a: "No. Unused credits have no time limit under the current credit terms. However, an activated customer subscription has its own duration and expiry date.",
  },
  {
    id: "cost",
    q: "How much does the Sky Glass IPTV reseller panel cost?",
    a: "The current credit price is provided by the reseller team. Since the minimum purchase is 120 credits, contact us for the latest total price, payment options and applicable terms before purchasing.",
  },
  {
    id: "top-up",
    q: "Can I buy additional reseller credits later?",
    a: "You can contact the reseller team to ask about additional credit purchases. We can confirm the current top-up process and available options.",
  },
  {
    id: "manage",
    q: "What can I manage through the Sky reseller portal?",
    a: "You can create eligible customer accounts, check your remaining credits, review account status and expiry dates, and organise customer renewals. Available account options depend on your panel arrangement.",
  },
  {
    id: "subscriptions",
    q: "How many customer subscriptions can I create with 120 credits?",
    a: "Under the one-credit-per-month rule, 120 credits represent 120 months of subscription time in total. The number of customers depends on the duration of each account. For example, 120 one-month subscriptions use 120 credits, while ten 12-month subscriptions also use 120 credits.",
  },
  {
    id: "pricing",
    q: "Can I set my own prices as a Skyglass IPTV reseller?",
    a: "You manage your customer-facing retail prices and payments. Before setting your prices, calculate your credit costs and other business expenses. Your actual revenue and profit depend on customer demand, pricing and operating costs.",
  },
  {
    id: "technical",
    q: "Do I need technical experience to use the reseller panel?",
    a: "Basic familiarity with online dashboards, subscriptions and customer account management is helpful. Before accepting orders, learn how to check credits, create eligible accounts and review expiry dates. Contact the team if you need clarification about the panel workflow.",
  },
  {
    id: "vs-subscription",
    q: "What is the difference between a reseller panel and a normal IPTV subscription?",
    a: "A normal subscription is for personal viewing. A reseller panel is a management tool that allows approved resellers to create and manage eligible customer subscriptions using credits. If you only need personal viewing access, you do not need a reseller panel.",
  },
];

export function ResellerFaq() {
  return (
    <FaqAccordionSection
      title={
        <>
          Reseller{" "}
          <span className="text-gradient-brand">FAQs</span>
        </>
      }
      description=""
      faqs={RESELLER_FAQS}
    />
  );
}
