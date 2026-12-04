import { ShieldAlert } from "lucide-react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const PRE_CONTACT_CHECKS = [
  {
    title: "1. Check Your Internet Connection",
    paragraphs: [
      "Make sure your device is connected to the internet. Open another application or website to confirm that your connection is working.",
      "If possible, test your device using a more stable Wi-Fi connection or Ethernet cable.",
    ],
  },
  {
    title: "2. Restart Your Device",
    paragraphs: [
      "Close the IPTV application and reopen it. If the problem continues, restart your Firestick, television, Android box or other streaming device.",
    ],
  },
  {
    title: "3. Check Your Subscription Status",
    paragraphs: [
      "Make sure your trial or paid subscription is still active. An expired or inactive account may prevent you from accessing the service.",
    ],
  },
  {
    title: "4. Recheck Your Login Details",
    paragraphs: [
      "Check your username, password and server information carefully. A small typing mistake or extra space can cause a login error.",
    ],
  },
  {
    title: "5. Test Another Channel or Category",
    paragraphs: [
      "If one channel is not working, try another available stream. This helps establish whether the issue affects one item or the wider service.",
    ],
  },
  {
    title: "6. Restart Your IPTV Player",
    paragraphs: [
      "Close the application completely and open it again. If your player has an available playlist refresh or reload option, you can try that as well.",
    ],
  },
  {
    title: "7. Check for App Updates",
    paragraphs: [
      "An outdated player or device operating system may cause compatibility problems. Check for available updates through the appropriate app store or device settings.",
    ],
  },
] as const;

const SUPPORT_INFO_ROWS = [
  {
    info: "Device",
    provide: "Firestick, Samsung TV, Android TV, iPhone, PC or another device",
  },
  {
    info: "Device model",
    provide: "Exact model, if available",
  },
  {
    info: "IPTV player",
    provide: "Name of the application you are using",
  },
  {
    info: "Account type",
    provide: "24-hour trial or paid subscription",
  },
  {
    info: "Problem",
    provide: "Login, installation, buffering, loading or another issue",
  },
  {
    info: "Error message",
    provide: "Exact wording displayed on your screen",
  },
  {
    info: "Internet connection",
    provide: "Wi-Fi or Ethernet",
  },
  {
    info: "Troubleshooting",
    provide: "Steps you have already tried",
  },
] as const;

const AFTER_CONTACT_STEPS = [
  {
    step: "01",
    title: "Step 1: Send Your Enquiry",
    body: "Contact us through WhatsApp or email. Explain whether you need a free trial, subscription information, installation assistance, technical support or reseller details.",
  },
  {
    step: "02",
    title: "Step 2: We Review Your Request",
    body: "Our team reviews the information and identifies what kind of assistance may be needed. For technical problems, we may ask for your device model, application name or exact error message.",
  },
  {
    step: "03",
    title: "Step 3: Receive Relevant Guidance",
    body: "Depending on your enquiry, we can provide package information, supported setup instructions, account guidance or basic troubleshooting steps.",
  },
  {
    step: "04",
    title: "Step 4: Follow Up if Needed",
    body: "If the problem continues, reply to the same WhatsApp conversation or email thread. Explain which instructions you followed and what happened afterwards.",
  },
] as const;

export function ContactSupportProcess() {
  return (
    <>
      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              What Should You Check Before{" "}
              <span className="text-gradient-brand">Contacting Support?</span>
            </h2>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
              Before sending a support request, try these simple checks. They may
              help you resolve a common issue without waiting for further
              instructions.
            </p>
          </div>

          <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:mt-10 md:grid-cols-2 sm:gap-5">
            {PRE_CONTACT_CHECKS.map((check) => (
              <article
                key={check.title}
                className="glass-card p-5 sm:p-6"
              >
                <h3 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[18px]">
                  {check.title}
                </h3>
                <div className="mt-2.5 space-y-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px]">
                  {check.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-[14px] font-medium leading-[1.6] text-[#0B0E2C] sm:mt-8 sm:text-base">
            If you have tried these steps and the issue remains, contact us with
            the information below.
          </p>
        </Container>
      </section>

      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              What Information Should You Include in{" "}
              <span className="text-gradient-brand">Your Support Message?</span>
            </h2>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
              A detailed message helps us understand your problem and provide
              more relevant instructions.
            </p>
          </div>

          <div className="mx-auto mt-6 max-w-4xl overflow-hidden glass-card sm:mt-10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#0B0E2C]/10 bg-[rgba(11,14,44,0.02)]">
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                      Information
                    </th>
                    <th className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#5C607A] sm:px-6 sm:py-4 sm:text-[13px]">
                      What to provide
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SUPPORT_INFO_ROWS.map((row, idx) => (
                    <tr
                      key={row.info}
                      className={cn(
                        "border-b border-[#0B0E2C]/8 last:border-b-0",
                        idx % 2 === 1 && "bg-[rgba(11,14,44,0.01)]"
                      )}
                    >
                      <td className="px-4 py-3 text-[14px] font-bold text-[#0B0E2C] sm:px-6 sm:py-3.5 sm:text-[15px]">
                        {row.info}
                      </td>
                      <td className="px-4 py-3 text-[14px] text-[#5C607A] sm:px-6 sm:py-3.5 sm:text-[15px]">
                        {row.provide}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-3xl space-y-3 sm:mt-8">
            <p className="text-center text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px]">
              If possible, include a screenshot of the error message. Hide any
              usernames, passwords, playlist links or personal information before
              sharing it.
            </p>
            <div className="flex items-start gap-2.5 rounded-[16px] border border-[#FF6B2C]/25 bg-[#FF6B2C]/5 p-4 text-[13px] leading-[1.6] text-[#0B0E2C] sm:text-[14px]">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B2C]"
                strokeWidth={2.25}
                aria-hidden
              />
              <span>
                <strong>Please do not send:</strong> Payment-card details,
                banking passwords, private account passwords or unnecessary
                personal information.
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              What Happens After You{" "}
              <span className="text-gradient-brand">Contact Us?</span>
            </h2>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
              We aim to make the support process straightforward.
            </p>
          </div>

          <ol className="mx-auto mt-8 grid max-w-5xl gap-4 sm:mt-10 md:grid-cols-2 sm:gap-5">
            {AFTER_CONTACT_STEPS.map((item) => (
              <li key={item.step} className="glass-card p-5 sm:p-7">
                <span className="text-gradient-brand text-[12px] font-bold tracking-[0.14em]">
                  STEP {item.step}
                </span>
                <h3 className="mt-1.5 text-[17px] font-bold text-[#0B0E2C] sm:text-[19px]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
