import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  Download,
  KeyRound,
  MessageCircle,
  RefreshCw,
  ShieldAlert,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteRoutes } from "@/lib/routes";
import { whatsappFreeTrialUrl } from "@/lib/site";

type HelpOption = {
  title: string;
  icon: LucideIcon;
  color: string;
  intro: string;
  listLead: string;
  bullets: string[];
  outroParagraphs?: string[];
  importantNote?: string;
  cta?: {
    label: string;
    href: string;
    external?: boolean;
  };
};

const HELP_OPTIONS: HelpOption[] = [
  {
    title: "1. Sky Glass IPTV Subscription Enquiries",
    icon: MessageCircle,
    color: "#7B2FFF",
    intro:
      "Thinking about getting a Sky Glass IPTV subscription? Contact us before choosing a package. We can help explain the available Standard and Premium options, subscription durations, account requirements and connection limits.",
    listLead: "You can ask us about:",
    bullets: [
      "Available subscription plans and current prices.",
      "Standard and Premium package differences.",
      "Monthly, quarterly, six-month and annual options.",
      "Supported devices and IPTV players.",
      "Simultaneous connections and account requirements.",
      "Available channels and on-demand categories.",
      "Subscription activation and account details.",
    ],
    outroParagraphs: [
      "If you are unsure which package suits your viewing needs, tell us how you plan to use the service. Our team can explain the available options before you make a decision.",
    ],
    cta: {
      label: "Ask About Sky Glass IPTV Plans",
      href: siteRoutes.plans,
    },
  },
  {
    title: "2. Request a 24-Hour Sky Glass IPTV Free Trial",
    icon: Clock,
    color: "#FF6B2C",
    intro:
      "Want to test Sky Glass IPTV before purchasing a subscription? Contact us to request a 24-hour free trial.\nA trial gives you time to check the service on your own device and internet connection. You can explore the available categories, test playback and see how the compatible player works.",
    listLead: "When requesting your free trial, please provide:",
    bullets: [
      "Your device name, such as Firestick, Android TV or Samsung Smart TV.",
      "Your device model, if available.",
      "The IPTV player you plan to use.",
      "Your country or viewing region.",
      "Any particular channel category or feature you want to check.",
    ],
    outroParagraphs: [
      "We recommend testing the trial on the same device and internet connection you intend to use after subscribing.",
    ],
    cta: {
      label: "Request Your 24-Hour Free Trial Today",
      href: whatsappFreeTrialUrl(),
      external: true,
    },
  },
  {
    title: "3. Sky Glass App Download and Installation Support",
    icon: Download,
    color: "#2563EB",
    intro:
      "Having trouble downloading or installing Sky Glass IPTV? Our team can guide you through the supported installation process for your device.",
    listLead: "We can help with installation questions relating to:",
    bullets: [
      "Amazon Firestick and Fire TV Cube.",
      "Android TV and Google TV.",
      "Android phones and tablets.",
      "Samsung and LG Smart TVs.",
      "Sony, Hisense, TCL and Philips televisions.",
      "iPhone and iPad.",
      "Apple TV.",
      "Windows PCs and Mac computers.",
      "Formuler devices and MYTVOnline.",
      "MAG boxes and Enigma2 receivers.",
      "Roku devices, where a compatible player is available.",
    ],
    outroParagraphs: [
      "The correct installation method depends on your device model, operating system and available applications.",
      "If you are unsure which player to download, contact us with your device details before installing an unfamiliar application.",
    ],
    cta: {
      label: "View Sky Glass IPTV Installation Guide",
      href: siteRoutes.installation,
    },
  },
  {
    title: "4. Sky Glass IPTV Username and Password Assistance",
    icon: KeyRound,
    color: "#E91E8C",
    intro:
      "Received your account details but cannot log in? We can help you check the login process and identify common configuration mistakes.",
    listLead: "Before contacting us, check the following:",
    bullets: [
      "Make sure you have selected the correct login method.",
      "Enter your username and password exactly as supplied.",
      "Check capital letters, numbers and special characters.",
      "Remove any accidental spaces before or after your details.",
      "Confirm that you have entered the correct server address, if required.",
      "Make sure your trial or subscription is active.",
    ],
    outroParagraphs: [
      "Some IPTV players use a username and password, while others require a playlist link or portal information. If you are unsure which login option to select, tell us the name of your application and describe the screen you see.",
    ],
    importantNote:
      "Important: Do not post your password, full playlist URL or private account information in public messages. Never share payment-card details when requesting technical assistance.",
  },
  {
    title: "5. Sky Glass IPTV Buffering and Streaming Problems",
    icon: Activity,
    color: "#FF6B2C",
    intro:
      "Experiencing buffering, freezing, loading errors or interrupted playback? Our team can help you work through basic troubleshooting steps.",
    listLead: "Common problems we can help you investigate include:",
    bullets: [
      "IPTV channels not loading.",
      "Buffering during live TV.",
      "Movies or series not starting.",
      "The application freezing or closing.",
      "Playlist loading errors.",
      "Black screens during playback.",
      "Connection or server error messages.",
      "Electronic Programme Guide (EPG) not updating.",
      "Problems affecting a particular device or player.",
    ],
    outroParagraphs: [
      "To help us understand the issue, tell us whether it affects one channel, several channels or the entire application. Also mention whether the problem happens on Wi-Fi, Ethernet or both.",
    ],
    cta: {
      label: "Get Technical Support",
      href: "#contact-form",
    },
  },
  {
    title: "6. Subscription Renewal and Account Upgrades",
    icon: RefreshCw,
    color: "#E91E8C",
    intro:
      "Already using Sky Glass IPTV and want to continue your subscription? Contact us about renewals, account expiry, package changes and connection requirements.",
    listLead: "Our team can help you enquire about:",
    bullets: [
      "Renewing an existing subscription.",
      "Checking your account expiry.",
      "Changing your subscription duration.",
      "Asking about Standard or Premium options.",
      "Reviewing additional connection requirements.",
      "Resolving account activation questions.",
    ],
    outroParagraphs: [
      "When contacting us about a renewal, provide your existing account reference or username where appropriate. Do not send your password.",
    ],
  },
  {
    title: "7. Sky Glass IPTV Reseller Panel Enquiries",
    icon: Users,
    color: "#7B2FFF",
    intro:
      "Interested in becoming a Sky Glass IPTV reseller? We welcome enquiries from people who want to understand the reseller panel, credit system and account management process.",
    listLead: "Our reseller team can explain:",
    bullets: [
      "How the reseller panel works.",
      "The minimum 120-credit starting requirement.",
      "Credit usage for eligible subscriptions.",
      "Creating and managing customer accounts.",
      "Checking account status and expiry dates.",
      "Organising customer renewals.",
      "Current credit prices and reseller terms.",
    ],
    outroParagraphs: [
      "The minimum purchase to create a reseller panel is 120 credits. Contact us to confirm the current price, account requirements and available reseller arrangements before making a purchase.",
      "If you are interested, tell us your expected customer volume and what you want to know about the panel.",
    ],
    cta: {
      label: "Enquire About the Reseller Panel",
      href: siteRoutes.reseller,
    },
  },
  {
    title: "8. Payment, Activation and General Enquiries",
    icon: CreditCard,
    color: "#2563EB",
    intro:
      "You can also contact Sky Glass IPTV for questions that do not fit into the categories above.",
    listLead: "For example, contact us if:",
    bullets: [
      "You have completed a payment and need an activation update.",
      "You have questions about your selected package.",
      "You need clarification about account details.",
      "You want to check a device before purchasing.",
      "You have a general question about the service.",
      "You need help understanding the next step after ordering.",
    ],
    outroParagraphs: [
      "For payment-related enquiries, include your order reference or transaction details where appropriate. Never send your full card number, security code or banking password.",
    ],
  },
];

export function ContactHelpOptions() {
  return (
    <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            How Can We{" "}
            <span className="text-gradient-brand">Help You?</span>
          </h2>
          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            Our Sky Glass IPTV support team handles different types of
            enquiries. Choose the subject that best describes what you need so
            we can understand your request.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-12 lg:grid-cols-2 lg:gap-6">
          {HELP_OPTIONS.map((option) => {
            const Icon = option.icon;

            return (
              <article
                key={option.title}
                className="flex flex-col glass-card p-5 sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px]"
                    style={{
                      backgroundColor: `${option.color}14`,
                      color: option.color,
                    }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 className="text-[18px] font-bold leading-snug text-[#0B0E2C] sm:text-[21px]">
                    {option.title}
                  </h3>
                </div>

                <div className="mt-3 space-y-2.5 text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
                  {option.intro.split("\n").map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <p className="mt-4 text-[13px] font-bold text-[#0B0E2C] sm:text-[14px]">
                  {option.listLead}
                </p>

                <ul className="mt-2.5 space-y-2">
                  {option.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-[13px] leading-[1.55] text-[#0B0E2C] sm:text-[14px]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                        strokeWidth={3}
                        aria-hidden
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {option.outroParagraphs && (
                  <div className="mt-4 space-y-2 text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]">
                    {option.outroParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {option.importantNote && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-[16px] border border-[#FF6B2C]/25 bg-[#FF6B2C]/5 p-3.5 text-[13px] leading-[1.6] text-[#0B0E2C] sm:text-[14px]">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B2C]"
                      strokeWidth={2.25}
                      aria-hidden
                    />
                    <span>{option.importantNote}</span>
                  </div>
                )}

                {option.cta && (
                  <div className="mt-auto pt-5">
                    {option.cta.external ? (
                      <a
                        href={option.cta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-5 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        <span>{option.cta.label}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0"
                          strokeWidth={2}
                          aria-hidden
                        />
                      </a>
                    ) : (
                      <Link
                        href={option.cta.href}
                        className="border-gradient-brand inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] px-5 py-2 text-[13px] font-semibold transition-opacity hover:opacity-80"
                      >
                        <span className="text-gradient-brand">
                          {option.cta.label}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-[#7B2FFF]"
                          strokeWidth={2}
                          aria-hidden
                        />
                      </Link>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
