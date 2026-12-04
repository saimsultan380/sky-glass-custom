import { FaqAccordionSection, type FaqItem } from "./faq-section";

const CONTACT_FAQS: FaqItem[] = [
  {
    id: "how-to-contact",
    q: "1. How can I contact Sky Glass IPTV support?",
    a: "You can contact our team through WhatsApp at +44 7532 818129 or email support@skyglass-iptv.co. Explain your enquiry and include your device details if you need technical assistance.",
  },
  {
    id: "request-free-trial",
    q: "2. Can I request a 24-hour Sky Glass IPTV free trial?",
    a: "Yes. You can contact us to request a 24-hour free trial. Tell us which device and IPTV player you plan to use so you can test the setup on your own connection.",
  },
  {
    id: "contact-before-purchasing",
    q: "3. Can I contact you before purchasing a subscription?",
    a: "Yes. You can ask about available plans, subscription durations, device compatibility, connection requirements and package differences before choosing a subscription.",
  },
  {
    id: "download-app-help",
    q: "4. Can you help me download the Sky Glass IPTV app?",
    a: "Yes. We provide guidance for supported installation routes, including Firestick, Android TV, Google TV, Smart TVs, Apple devices and desktop platforms. The correct method depends on your device model and operating system.",
  },
  {
    id: "login-not-working",
    q: "5. What should I do if my Sky Glass IPTV login is not working?",
    a: "First, check your username, password and server details for typing mistakes or extra spaces. Confirm that you have selected the correct login method. If the problem continues, contact us with your device model, player name and error message. Do not share your password publicly.",
  },
  {
    id: "keeps-buffering",
    q: "6. Can you help if Sky Glass IPTV keeps buffering?",
    a: "Yes. We can guide you through basic checks. Start by testing your internet connection, restarting your device and trying another stream. When contacting us, explain whether buffering affects one channel or the whole application.",
  },
  {
    id: "playlist-not-loading",
    q: "7. What should I do if my IPTV playlist is not loading?",
    a: "Check your internet connection, account status and playlist details. Close and reopen your player, then try refreshing the playlist if that option is available. If it still does not load, send us the application name and error message.",
  },
  {
    id: "firestick-support",
    q: "8. Do you provide Sky Glass IPTV support for Firestick?",
    a: "Yes. You can contact us for Firestick and Fire TV Cube installation guidance, app download questions, account configuration and common playback problems. You can also follow the dedicated installation guide.",
  },
  {
    id: "samsung-lg-smart-tvs",
    q: "9. Can you help with Samsung and LG Smart TVs?",
    a: "Yes. We can help you identify a suitable player and understand the setup process for supported Samsung and LG models. App availability and compatibility can vary by television model, operating system and region.",
  },
  {
    id: "renew-subscription",
    q: "10. Can I contact you to renew my Sky Glass IPTV subscription?",
    a: "Yes. Contact us with your existing account reference or username and tell us which subscription duration you want to discuss. We can help with renewal enquiries and account questions.",
  },
  {
    id: "become-reseller",
    q: "11. How can I become a Sky Glass IPTV reseller?",
    a: "Contact our reseller team and ask about the panel, credit system and current terms. The minimum starting purchase for a reseller panel is 120 credits. Ask us to confirm the current price before proceeding.",
  },
  {
    id: "app-activation-payment",
    q: "12. Can you help me if my IPTV app asks for an activation payment?",
    a: "Some third-party IPTV players charge a separate fee for their own application or activation. This is different from your Sky Glass IPTV subscription. Contact us if you are unsure what the payment request relates to, and check the app developer's terms before paying.",
  },
  {
    id: "phones-and-computers",
    q: "13. Do you help with Android phones, iPhones and computers?",
    a: "Yes. You can ask about supported installation methods for Android phones and tablets, iPhones, iPads, Windows PCs and Mac computers. The available player depends on the device and operating system.",
  },
  {
    id: "response-time",
    q: "14. How quickly will I receive a response?",
    a: "You can contact us through WhatsApp or email. Response times may vary depending on enquiry volume and the type of assistance required. Please include all relevant information to help us review your request.",
  },
  {
    id: "official-sky-glass",
    q: "15. Is Sky Glass IPTV the official Sky Glass television service?",
    a: "No. Sky Glass IPTV is an independent IPTV service. It is not affiliated with, sponsored by or endorsed by Sky UK Limited, Sky Group or the official Sky Glass television product.",
  },
];

export function ContactFaq() {
  return (
    <FaqAccordionSection
      title={
        <>
          Frequently Asked{" "}
          <span className="text-gradient-brand">Questions</span>
        </>
      }
      faqs={CONTACT_FAQS}
      defaultOpenId="how-to-contact"
      description=""
    />
  );
}
