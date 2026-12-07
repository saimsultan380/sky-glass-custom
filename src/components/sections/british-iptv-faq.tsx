import { FaqAccordionSection, type FaqItem } from "./faq-section";

const BRITISH_IPTV_FAQS: FaqItem[] = [
  {
    id: "what-is-british-iptv",
    q: "1. What is British IPTV?",
    a: "British IPTV is internet-based television that allows viewers to access available UK and international TV channels, sports and entertainment through compatible devices and IPTV players. It uses an internet connection rather than requiring a traditional satellite dish.",
  },
  {
    id: "how-subscription-works",
    q: "2. How does your IPTV UK subscription work?",
    a: "Choose a suitable subscription or request a trial, confirm your compatible device and receive the relevant login information. Enter your details into a supported IPTV player to browse the available content.",
  },
  {
    id: "subscription-cost",
    q: "3. How much does a British IPTV subscription cost?",
    a: "The cost depends on your selected subscription duration and package. We offer 1, 3, 6 and 12-month options. Visit our subscription plans section to compare the available packages and prices.",
  },
  {
    id: "free-trial",
    q: "4. Do you offer a 24-hour IPTV free trial in the UK?",
    a: "Yes. You can request a 24-hour free trial to explore the available channels, check device compatibility and test the service before purchasing a longer subscription.",
  },
  {
    id: "supported-devices",
    q: "5. Which devices support your British IPTV service?",
    a: "Compatible devices include Amazon Firestick, Fire TV Cube, Samsung and LG Smart TVs, Android TV, Google TV, Android phones, iPhone, iPad, Windows, Mac, MAG and Formuler boxes. Compatibility depends on the available applications and device model.",
  },
  {
    id: "british-tv-channels",
    q: "6. Can I watch British TV channels through IPTV?",
    a: "You can explore available British television channels and programming, including familiar entertainment, news, lifestyle and family categories. Specific channel availability depends on the selected package and content distribution rights.",
  },
  {
    id: "4k-streaming",
    q: "7. Does your UK IPTV service support 4K streaming?",
    a: "Supported 4K streams are available where the content source and package allow. Actual picture quality also depends on your device, IPTV player and internet connection.",
  },
  {
    id: "premier-league",
    q: "8. Can I watch Premier League football on British IPTV?",
    a: "You can explore available football coverage, including Premier League, Champions League, Europa League, FA Cup and other competitions. Specific matches and broadcaster availability may vary.",
  },
  {
    id: "iptv-players",
    q: "9. Which IPTV players can I use?",
    a: "Popular compatible IPTV players include IPTV Smarters Pro, TiviMate, XCIPTV, IBO Player, Smart IPTV and OTT Navigator. The right application depends on your device and subscription login format.",
  },
  {
    id: "internet-speed",
    q: "10. What internet speed do I need for IPTV?",
    a: "Your internet speed requirements depend on the streaming quality and number of active connections. As a general guide, around 10 Mbps can be suitable for HD streaming, while 25 Mbps or more is advisable for 4K. A stable connection is important for smooth playback.",
  },
  {
    id: "multiple-devices",
    q: "11. Can I use IPTV on multiple devices?",
    a: "Device compatibility and simultaneous streaming are different things. The number of devices that can stream at the same time depends on your selected subscription and connection allowance. Confirm this before ordering.",
  },
  {
    id: "install-firestick",
    q: "12. How do I install IPTV on my Firestick?",
    a: "Install a compatible IPTV player on your Firestick, open the application and enter your supplied subscription details. Follow the relevant installation guide for step-by-step instructions.",
  },
  {
    id: "outside-uk",
    q: "13. Is IPTV available outside the United Kingdom?",
    a: "Device and service access outside the UK depends on your subscription terms, regional restrictions and applicable content rights. Contact support to confirm availability for your location.",
  },
  {
    id: "become-reseller",
    q: "14. How can I become a British IPTV reseller?",
    a: "You can contact our team to enquire about the reseller programme. The current starting requirement is 120 credits, with a dedicated panel for managing eligible customer subscriptions.",
  },
  {
    id: "contact-support",
    q: "15. How can I contact Sky Glass IPTV support?",
    a: "You can contact our support team through WhatsApp or email for subscription enquiries, trial requests, installation guidance and account assistance.",
  },
];

export function BritishIptvFaq() {
  return (
    <FaqAccordionSection
      title={
        <>
          Frequently Asked{" "}
          <span className="text-gradient-brand">Questions</span>
        </>
      }
      faqs={BRITISH_IPTV_FAQS}
      defaultOpenId="what-is-british-iptv"
      description=""
    />
  );
}
