import type { ReactNode } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Headphones,
  ShieldAlert,
  Wallet,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { BlogCoverImage } from "@/components/sections/blog-cover-image";
import {
  FaqAccordionList,
  type FaqItem,
} from "@/components/sections/faq-section";
import { getBlogPost } from "@/lib/blog";
import { siteRoutes } from "@/lib/routes";
import { whatsappUrl } from "@/lib/site";

const POST = getBlogPost("sky-glass-iptv-reseller-panel")!;

const CREDIT_ROWS = [
  { duration: "1 Month", credits: "1 Credit" },
  { duration: "3 Months", credits: "3 Credits" },
  { duration: "6 Months", credits: "6 Credits" },
  { duration: "12 Months", credits: "12 Credits" },
] as const;

const FEATURES = [
  {
    title: "Create Customer Accounts",
    body: "Create eligible customer subscriptions through the reseller panel using the required number of credits. Check the subscription type and duration before confirming an activation.",
    color: "#FF6B2C",
  },
  {
    title: "Monitor Your Credit Balance",
    body: "Review your available credits before creating or renewing customer accounts. This helps you plan your balance and avoid accepting orders without enough credits.",
    color: "#E91E8C",
  },
  {
    title: "Check Customer Account Status",
    body: "Review the account information available in your panel to identify active subscriptions and accounts that may need attention.",
    color: "#7B2FFF",
  },
  {
    title: "Track Subscription Expiry Dates",
    body: "Check customer expiry dates and keep your own records of upcoming renewals. This makes it easier to contact customers before their subscription period ends.",
    color: "#2563EB",
  },
  {
    title: "Organise Customer Renewals",
    body: "Use your available credits to renew eligible customer accounts. Check the required credit amount and account details before processing each renewal.",
    color: "#FF6B2C",
  },
  {
    title: "Manage Your Customer Relationships",
    body: "You handle customer communication, retail pricing and payments. Keep a clear record of the package and duration each customer has selected.",
    color: "#E91E8C",
  },
  {
    title: "Support Customer Setup",
    body: "Once an account is created, share the correct login information privately and guide the customer towards the relevant device installation instructions.",
    color: "#7B2FFF",
  },
] as const;

const WHY_CHOOSE = [
  {
    icon: CheckCircle2,
    title: "A Clear Credit System",
    body: "The one-credit-per-month structure makes subscription duration easier to calculate. You can estimate the credits required before accepting a customer order.",
  },
  {
    icon: CheckCircle2,
    title: "No Expiry on Unused Credits",
    body: "Your unused credit balance does not have a time limit. This gives you flexibility when managing customer demand and future renewals.",
  },
  {
    icon: CheckCircle2,
    title: "Centralised Account Management",
    body: "Use one reseller portal to create eligible accounts, check available credits and review customer expiry information.",
  },
  {
    icon: CheckCircle2,
    title: "Flexible Customer Pricing",
    body: "You manage your customer-facing prices and payments. This allows you to build your own pricing structure while considering your credit costs and business expenses.",
  },
  {
    icon: CheckCircle2,
    title: "Suitable for Different Business Sizes",
    body: "The 120-credit minimum gives new resellers a defined starting point. Established businesses can discuss larger credit requirements with the team.",
  },
  {
    icon: CheckCircle2,
    title: "Easier Renewal Planning",
    body: "Account expiry information helps you identify subscriptions that may need renewal and organise customer follow-ups.",
  },
  {
    icon: CheckCircle2,
    title: "Digital Account Management",
    body: "Manage routine reseller tasks through the online panel instead of relying on physical stock or manual account-creation requests.",
  },
] as const;

const START_STEPS = [
  {
    title: "Contact the Reseller Team",
    body: "Send us a WhatsApp message to express your interest in becoming a Sky Glass IPTV reseller. Tell us whether you are a beginner or already manage a customer base. You can also mention your expected monthly activations.",
  },
  {
    title: "Discuss the Credit Requirements",
    body: "The minimum purchase to create a reseller panel is 120 credits. Ask the team about the current credit price, available account types, top-up arrangements and any applicable conditions.",
  },
  {
    title: "Confirm the Reseller Terms",
    body: "Before making a purchase, review the complete arrangement. Confirm the total price of your selected credit balance, how credits are deducted, which subscription types are available, any connection or account restrictions, how additional credits can be purchased, and available reseller support arrangements.",
  },
  {
    title: "Receive Your Sky Reseller Portal Access",
    body: "Once your reseller arrangement has been confirmed, you will receive the required panel access details. Keep your login credentials private and do not share them with unauthorised users.",
  },
  {
    title: "Learn the Panel Workflow",
    body: "Before accepting customer orders, become familiar with the main panel functions. Practise checking your credit balance, reviewing the required credits for a subscription and finding account expiry information.",
  },
  {
    title: "Start Managing Customer Subscriptions",
    body: "When you receive a customer order, confirm the requested subscription duration and applicable account requirements. Use the panel to create the eligible account, then share the customer login information privately.",
  },
  {
    title: "Track Renewals and Grow Your Customer Base",
    body: "Keep records of customer subscriptions and expiry dates. When a customer wants to renew, check your available balance and apply the required credits. As your customer base grows, discuss additional credit purchases with the reseller team.",
  },
] as const;

const PRICING_ROWS = [
  { detail: "Minimum panel requirement", info: "120 credits" },
  { detail: "One-month subscription", info: "1 credit" },
  { detail: "Three-month subscription", info: "3 credits" },
  { detail: "Six-month subscription", info: "6 credits" },
  { detail: "Twelve-month subscription", info: "12 credits" },
  { detail: "Unused credit expiry", info: "No time limit" },
  { detail: "Wholesale credit price", info: "Confirm with reseller support" },
  { detail: "Additional credit purchases", info: "Confirm current top-up terms" },
] as const;

const PROFIT_ROWS = [
  { description: "Customer pays", amount: "£10" },
  { description: "Wholesale subscription cost", amount: "£6" },
  { description: "Gross margin", amount: "£4" },
] as const;

const CHECK_BEFORE = [
  {
    check: "Content authorisation",
    why: "Confirm that the provider has the necessary rights to supply the content",
  },
  {
    check: "Minimum credit purchase",
    why: "Understand the initial investment",
  },
  {
    check: "Credit conversion",
    why: "Know how many credits each subscription uses",
  },
  {
    check: "Credit expiry",
    why: "Confirm what happens to unused credits",
  },
  {
    check: "Panel features",
    why: "Check which account management tools are included",
  },
  {
    check: "Connection limits",
    why: "Understand how many simultaneous connections are permitted",
  },
  {
    check: "Trial availability",
    why: "Confirm whether trial accounts are supported and any applicable limits",
  },
  {
    check: "Wholesale pricing",
    why: "Calculate your actual cost per subscription",
  },
  {
    check: "Refund policy",
    why: "Understand the conditions for refunds and cancellations",
  },
  {
    check: "Technical support",
    why: "Know which issues the provider handles",
  },
  {
    check: "Customer data",
    why: "Understand how customer information is protected",
  },
  {
    check: "Termination terms",
    why: "Check what happens if the reseller agreement ends",
  },
] as const;

const COMPARE_ROWS = [
  {
    feature: "Main purpose",
    regular: "Personal viewing",
    reseller: "Customer account management",
  },
  {
    feature: "Account type",
    regular: "Viewing account",
    reseller: "Reseller account",
  },
  {
    feature: "Customer accounts",
    regular: "Not normally included",
    reseller: "Supported account creation",
  },
  {
    feature: "Credit balance",
    regular: "Not applicable",
    reseller: "Available",
  },
  {
    feature: "Subscription renewals",
    regular: "Renew your own account",
    reseller: "Manage eligible customer renewals",
  },
  {
    feature: "Expiry management",
    regular: "Your own subscription",
    reseller: "Customer account expiry records",
  },
  {
    feature: "Business use",
    regular: "Not the main purpose",
    reseller: "Subject to reseller agreement",
  },
  {
    feature: "Customer support",
    regular: "Receive support",
    reseller: "Provide first-line customer assistance as agreed",
  },
] as const;

const TIPS = [
  "Keep a Customer Subscription Record: Maintain a simple record of each customer's selected duration, activation date and expiry date. This helps you identify upcoming renewals.",
  "Confirm the Device Before Activation: Ask customers whether they use Firestick, Android TV, Samsung Smart TV, LG TV, iPhone, Windows or another supported device. This helps you direct them towards the correct installation instructions.",
  "Explain the Subscription Duration Clearly: Tell customers how long their subscription will remain active and when it is due for renewal. Avoid making promises about features or compatibility that have not been confirmed.",
  "Provide Basic Setup Guidance: Customers may need help entering their account details into a compatible IPTV player. Direct them to the relevant setup guide and ask for the exact error message if something does not work.",
  "Handle Renewals in Advance: Follow up with customers before their subscription expires. Confirm that they want to continue and check the required credits before processing a renewal.",
] as const;

const FAQS: FaqItem[] = [
  {
    id: "what-is",
    q: "What is the Sky Glass IPTV reseller panel?",
    a: "The Sky Glass IPTV reseller panel is an online management portal for approved resellers. It allows you to create eligible customer subscriptions, check your credit balance and review account status and expiry dates.",
  },
  {
    id: "become-reseller",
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

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[22px] font-bold leading-[1.25] tracking-tight text-[#0B0E2C] sm:text-[28px] sm:leading-[1.2]">
      {children}
    </h2>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-3 text-[14px] leading-[1.7] text-[#5C607A] sm:space-y-4 sm:text-[15px] sm:leading-[1.8]">
      {children}
    </div>
  );
}

export function BlogResellerPanelArticle() {
  return (
    <article className="relative bg-transparent pt-4 sm:pt-8 lg:pt-10">
      <Container className="pb-10 sm:pb-16 lg:pb-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5C607A] sm:text-[13px]">
            Reseller guide
          </p>
          <h1 className="mt-2 text-[26px] font-bold leading-[1.18] tracking-tight text-[#0B0E2C] sm:mt-3 sm:text-[38px] sm:leading-[1.12] lg:text-[42px]">
            Sky Glass IPTV Reseller: Start Your Sky IPTV Reseller Business in the UK
          </h1>
          <p className="mt-3 text-[14px] leading-[1.65] text-[#5C607A] sm:mt-4 sm:text-base sm:leading-[1.75]">
            {POST.description}
          </p>

          <div className="mt-6 overflow-hidden rounded-[20px] sm:mt-8">
            <BlogCoverImage
              src={POST.image}
              alt={POST.imageAlt ?? POST.title}
              priority
              className="rounded-[20px]"
            />
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-3xl space-y-10 sm:mt-12 sm:space-y-14">
          <Prose>
            <p>
              Become a Sky Glass IPTV reseller and manage customer subscriptions through a dedicated reseller panel. Create eligible customer accounts, use prepaid credits, check account expiry dates and organise renewals from one place.
            </p>
            <p>
              Our Sky Glass IPTV reseller panel is designed for individuals and businesses that want to manage their own customer base. Whether you are starting with a small group of customers or planning to grow an existing subscription business, you can begin with a minimum purchase of 120 credits.
            </p>
            <p>
              With a simple credit system and no time limit on unused credits, you can plan your customer activations and use your remaining balance when new orders arrive.
            </p>
          </Prose>

          <section className="space-y-4">
            <SectionTitle>
              What Is the Sky Glass IPTV{" "}
              <span className="text-gradient-brand">Reseller Programme?</span>
            </SectionTitle>
            <div className="glass-card p-5 sm:p-6">
              <Prose>
                <p>
                  The Sky Glass IPTV reseller programme gives approved resellers access to a private management panel. You purchase credits and use them to create eligible customer subscriptions.
                </p>
                <p>
                  Instead of handling every activation manually through a support request, you can use the Sky reseller portal to manage routine account tasks, review your credit balance and organise customer renewals.
                </p>
                <p>
                  As a reseller, you manage your customer relationships, decide your retail prices and handle customer payments. The reseller panel provides the account-management tools needed for your subscription workflow.
                </p>
                <p className="mb-2 font-semibold text-[#0B0E2C]">It is suitable for:</p>
                <ul className="space-y-1.5 text-[14px] leading-[1.7] text-[#5C607A] sm:text-[15px] sm:leading-[1.8]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7B2FFF]" strokeWidth={2} aria-hidden />
                    <span>Beginners who want to start with a manageable customer base.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7B2FFF]" strokeWidth={2} aria-hidden />
                    <span>Existing IPTV businesses looking for another service to offer.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7B2FFF]" strokeWidth={2} aria-hidden />
                    <span>Online sellers who manage subscription-based products.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7B2FFF]" strokeWidth={2} aria-hidden />
                    <span>Small businesses handling customer renewals.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7B2FFF]" strokeWidth={2} aria-hidden />
                    <span>Experienced resellers who need a central account-management panel.</span>
                  </li>
                </ul>
              </Prose>
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle>
              How Does the Sky Glass IPTV Reseller{" "}
              <span className="text-gradient-brand">Credit System Work?</span>
            </SectionTitle>
            <Prose>
              <p>
                The Sky Glass IPTV credit system is used to create eligible customer subscriptions and extend their duration.
              </p>
              <p>
                One credit provides one month of subscription time. When you activate a customer account, the required credits are deducted from your available balance.
              </p>
            </Prose>
            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[360px] text-left">
                  <thead>
                    <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        Subscription duration
                      </th>
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        Credits required
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {CREDIT_ROWS.map((row) => (
                      <tr
                        key={row.duration}
                        className="border-b border-[#0B0E2C]/8 last:border-b-0"
                      >
                        <td className="px-4 py-3 text-[13px] font-semibold text-[#0B0E2C] sm:px-5 sm:text-[14px]">
                          {row.duration}
                        </td>
                        <td className="px-4 py-3 text-[13px] font-bold text-gradient-brand sm:px-5 sm:text-[14px]">
                          {row.credits}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <Prose>
              <p>
                For example, if a customer chooses a 6-month subscription, you use 6 credits for that eligible account. A 12-month subscription uses 12 credits.
              </p>
              <p>
                The exact account type and any connection requirements should always be checked in the panel before activation.
              </p>
            </Prose>
            <div className="glass-card space-y-3 p-5 sm:p-6">
              <h3 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[17px]">
                Do Unused Reseller Credits Expire?
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#5C607A] sm:text-[15px] sm:leading-[1.8]">
                No. Unused reseller credits have no time limit under the current credit terms.
              </p>
              <p className="text-[14px] leading-[1.7] text-[#5C607A] sm:text-[15px] sm:leading-[1.8]">
                You can keep your remaining balance and use it for eligible future activations or renewals. However, remember that once credits are used to activate a customer subscription, that customer's subscription has its own duration and expiry date.
              </p>
            </div>
            <div className="glass-card space-y-3 p-5 sm:p-6">
              <h3 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[17px]">
                Can I Purchase More Credits Later?
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#5C607A] sm:text-[15px] sm:leading-[1.8]">
                Contact our reseller team to ask about additional credit purchases and the current top-up process. We can confirm the available options and pricing before you place another order.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle>
              What Can You Manage Through the Sky{" "}
              <span className="text-gradient-brand">Reseller Portal?</span>
            </SectionTitle>
            <Prose>
              <p>
                The Sky Glass IPTV reseller portal provides account-management features to help you handle routine customer tasks.
              </p>
            </Prose>
            <div className="space-y-3 sm:space-y-4">
              {FEATURES.map((item, index) => (
                <div
                  key={item.title}
                  className="glass-card flex gap-3.5 p-4 sm:gap-5 sm:p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[rgba(123,47,255,0.12)] text-[13px] font-bold text-[#7B2FFF] sm:h-10 sm:w-10 sm:text-[14px]">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <span
                      className="mb-2 block h-1 w-10 rounded-full"
                      style={{ backgroundColor: item.color }}
                      aria-hidden
                    />
                    <h3 className="text-[15px] font-bold text-[#0B0E2C] sm:text-[16px]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.65] text-[#5C607A] sm:text-[14px]">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle>
              Main Benefits of Becoming an IPTV Sky Glass{" "}
              <span className="text-gradient-brand">Reseller</span>
            </SectionTitle>
            <Prose>
              <p>
                Choosing a reseller programme should be about more than receiving panel access. You also need a clear credit structure and a practical way to manage customer subscriptions.
              </p>
              <p>
                Here are the main benefits of the Skyglass IPTV reseller arrangement.
              </p>
            </Prose>
            <ul className="space-y-2.5">
              {WHY_CHOOSE.map((item) => (
                <li
                  key={item.title}
                  className="glass-card flex items-start gap-2.5 p-3.5 sm:p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7B2FFF]"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <div>
                    <p className="text-[13px] font-bold text-[#0B0E2C] sm:text-[14px]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#5C607A] sm:text-[14px]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <SectionTitle>
              How to Become a Skyglass IPTV{" "}
              <span className="text-gradient-brand">Reseller</span>
            </SectionTitle>
            <p className="text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
              Getting started involves a few straightforward steps. Before purchasing credits, discuss your expected customer volume and confirm the current reseller terms.
            </p>
            <div className="space-y-3 sm:space-y-4">
              {START_STEPS.map((step, index) => (
                <div
                  key={step.title}
                  className="glass-card flex gap-3.5 p-4 sm:gap-5 sm:p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[rgba(233,30,140,0.12)] text-[13px] font-bold text-[#E91E8C] sm:h-10 sm:w-10 sm:text-[14px]">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-[#0B0E2C] sm:text-[16px]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.65] text-[#5C607A] sm:text-[14px]">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle>
              IPTV Reseller Panel Pricing: How Much Do You Need to{" "}
              <span className="text-gradient-brand">Start?</span>
            </SectionTitle>
            <Prose>
              <p>
                The Sky Glass IPTV{" "}
                <Link
                  href={siteRoutes.reseller}
                  className="font-semibold text-[#0B0E2C] underline-offset-2 hover:underline"
                >
                  reseller page
                </Link>{" "}
                states that a minimum purchase of 120 credits is required.
                Wholesale price is not listed as a fixed public amount — contact
                the reseller team for the current quotation.
              </p>
            </Prose>
            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-left">
                  <thead>
                    <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        Pricing detail
                      </th>
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        Published information
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRICING_ROWS.map((row) => (
                      <tr
                        key={row.detail}
                        className="border-b border-[#0B0E2C]/8 last:border-b-0"
                      >
                        <td className="px-4 py-3 text-[13px] font-semibold text-[#0B0E2C] sm:px-5 sm:text-[14px]">
                          {row.detail}
                        </td>
                        <td className="px-4 py-3 text-[13px] text-[#5C607A] sm:px-5 sm:text-[14px]">
                          {row.info}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle>
              How to Calculate Your IPTV Reseller{" "}
              <span className="text-gradient-brand">Profit?</span>
            </SectionTitle>
            <Prose>
              <p>
                Your revenue is what customers pay. Your profit is what remains
                after wholesale costs and operating expenses. These example
                figures are illustrative only — not actual Sky Glass IPTV
                reseller prices.
              </p>
            </Prose>
            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[320px] text-left">
                  <thead>
                    <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        Description
                      </th>
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        Example amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {PROFIT_ROWS.map((row) => (
                      <tr
                        key={row.description}
                        className="border-b border-[#0B0E2C]/8 last:border-b-0"
                      >
                        <td className="px-4 py-3 text-[13px] font-semibold text-[#0B0E2C] sm:px-5 sm:text-[14px]">
                          {row.description}
                        </td>
                        <td className="px-4 py-3 text-[13px] font-bold text-gradient-brand sm:px-5 sm:text-[14px]">
                          {row.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-[13px] leading-[1.65] text-[#5C607A] sm:text-[14px]">
              No reseller panel can guarantee a particular income. Results
              depend on demand, pricing, service quality, costs, and how you
              manage the business.
            </p>
          </section>

          <section className="space-y-4">
            <SectionTitle>
              What Should You Check Before Buying an IPTV{" "}
              <span className="text-gradient-brand">Reseller Panel?</span>
            </SectionTitle>
            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left">
                  <thead>
                    <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        What to check
                      </th>
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        Why it matters
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {CHECK_BEFORE.map((row) => (
                      <tr
                        key={row.check}
                        className="border-b border-[#0B0E2C]/8 last:border-b-0"
                      >
                        <td className="px-4 py-3 text-[13px] font-semibold text-[#0B0E2C] sm:px-5 sm:text-[14px]">
                          {row.check}
                        </td>
                        <td className="px-4 py-3 text-[13px] text-[#5C607A] sm:px-5 sm:text-[14px]">
                          {row.why}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="glass-card flex items-start gap-3 p-4 ring-1 ring-[#FF6B2C]/20 sm:p-5">
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B2C]"
                strokeWidth={2}
                aria-hidden
              />
              <p className="text-[13px] leading-[1.65] text-[#5C607A] sm:text-[14px]">
                Content rights deserve particular attention. Request written
                confirmation that the service and content are properly
                authorised for the relevant markets. Do not assume panel access
                automatically gives permission to distribute every channel or
                programme.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle>
              IPTV Reseller Panel vs Regular IPTV{" "}
              <span className="text-gradient-brand">Subscription</span>
            </SectionTitle>
            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left">
                  <thead>
                    <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        Feature
                      </th>
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        Regular IPTV subscription
                      </th>
                      <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-5 sm:text-[13px]">
                        IPTV reseller panel
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE_ROWS.map((row) => (
                      <tr
                        key={row.feature}
                        className="border-b border-[#0B0E2C]/8 last:border-b-0"
                      >
                        <td className="px-4 py-3 text-[13px] font-semibold text-[#0B0E2C] sm:px-5 sm:text-[14px]">
                          {row.feature}
                        </td>
                        <td className="px-4 py-3 text-[13px] text-[#5C607A] sm:px-5 sm:text-[14px]">
                          {row.regular}
                        </td>
                        <td className="px-4 py-3 text-[13px] text-[#5C607A] sm:px-5 sm:text-[14px]">
                          {row.reseller}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
              If you only want to watch television, explore a regular
              subscription on the{" "}
              <Link
                href={siteRoutes.plans}
                className="font-semibold text-[#0B0E2C] underline-offset-2 hover:underline"
              >
                plans page
              </Link>
              . If you want to manage customer accounts, ask about reseller
              access.
            </p>
          </section>

          <section className="space-y-4">
            <SectionTitle>
              How Should You Manage Your IPTV Reseller{" "}
              <span className="text-gradient-brand">Customers?</span>
            </SectionTitle>
            <Prose>
              <p>
                A good reseller business needs organised customer communication. The panel helps with account management, but your customer records and support process are equally important.
              </p>
            </Prose>
            <ul className="space-y-2.5">
              {TIPS.map((tip) => (
                <li
                  key={tip}
                  className="glass-card p-3.5 sm:p-4"
                >
                  <span className="text-[13px] leading-snug text-[#5C607A] sm:text-[14px]">
                    {tip}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-5 border-t border-[#0B0E2C]/10 pt-10 sm:pt-12">
            <SectionTitle>
              Frequently Asked Questions About Sky Glass IPTV{" "}
              <span className="text-gradient-brand">Reseller Panel</span>
            </SectionTitle>
            <FaqAccordionList faqs={FAQS} defaultOpenId="what-is" />
          </section>

          <section className="space-y-4">
            <SectionTitle>
              <span className="text-gradient-brand">Start Your Sky Glass IPTV Reseller Business Today</span>
            </SectionTitle>
            <div className="glass-card space-y-3 p-5 sm:space-y-4 sm:p-6">
              <Prose>
                <p>
                  Ready to become a Sky Glass IPTV reseller? Contact our team to discuss the reseller panel, minimum 120-credit requirement and current credit pricing.
                </p>
                <p>
                  Whether you are starting with a small customer base or planning a larger reseller operation, we can explain the available account-management process and help you understand the next steps.
                </p>
                <p>
                  Start with 120 credits. Manage customer accounts. Organise renewals through your Sky reseller portal.
                </p>
              </Prose>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={siteRoutes.reseller}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-5 py-3 text-center text-[14px] font-semibold text-white sm:px-6"
              >
                <Wallet className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                View reseller page
              </Link>
              <a
                href={whatsappUrl(
                  "Ask about Sky Glass IPTV reseller panel and 120 credits",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="border-gradient-brand inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[20px] px-5 py-3 text-center text-[14px] font-semibold sm:px-6"
              >
                <Headphones
                  className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                  strokeWidth={2}
                  aria-hidden
                />
                <span className="text-gradient-brand">Ask about reseller access</span>
              </a>
            </div>
          </section>
        </div>
      </Container>
    </article>
  );
}
