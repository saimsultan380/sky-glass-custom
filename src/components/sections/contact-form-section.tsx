"use client";

import { useState, FormEvent } from "react";
import { Check, Info, Mail, MessageCircle } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteConfig, whatsappUrl } from "@/lib/site";

const MESSAGE_INCLUDES = [
  "Your device type and model.",
  "The IPTV application name.",
  "Whether you use a trial or paid subscription.",
  "The exact error message, if one appears.",
  "Whether the problem affects one stream or several.",
  "Whether you use Wi-Fi or Ethernet.",
  "Any troubleshooting already attempted.",
];

const ENQUIRY_LABELS: Record<string, string> = {
  trial_subscription: "Trial or subscription",
  installation: "Installation",
  login_playback: "Login or playback",
  renewal: "Renewal",
  reseller: "Reseller panel",
};

const DEVICE_LABELS: Record<string, string> = {
  firestick: "Firestick or Fire TV",
  android_tv: "Android TV or Google TV",
  android_mobile: "Android Phone or Tablet",
  samsung_tv: "Samsung Smart TV",
  lg_tv: "LG Smart TV",
  apple_tv: "Apple TV",
  ios: "iPhone or iPad",
  windows: "Windows PC",
  mac: "Mac or MacBook",
  other: "Other Device",
};

const fieldClassName =
  "w-full rounded-[20px] border-0 glass-card px-3.5 py-3 text-[14px] outline-none transition-[box-shadow] focus:ring-1 focus:ring-[#7B2FFF] sm:px-4 sm:py-3 sm:text-[15px]";

function buildWhatsAppMessage(data: {
  name: string;
  email: string;
  phone: string;
  enquiry: string;
  device: string;
  message: string;
}) {
  const lines = [
    "Sky Glass IPTV enquiry",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    `Enquiry type: ${ENQUIRY_LABELS[data.enquiry] ?? data.enquiry}`,
    `Device: ${DEVICE_LABELS[data.device] ?? data.device}`,
    "",
    "Message:",
    data.message,
  ];
  return lines.join("\n");
}

export function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const enquiry = String(formData.get("enquiry") ?? "").trim();
    const device = String(formData.get("device") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    window.open(
      whatsappUrl(
        buildWhatsAppMessage({ name, email, phone, enquiry, device, message }),
      ),
      "_blank",
      "noopener,noreferrer",
    );

    setSubmitted(true);
    form.reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact-form"
      className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Contact Sky Glass{" "}
            <span className="text-gradient-brand">IPTV</span>
          </h2>
          <p className="mt-4 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            Choose your preferred contact method and explain what you need help
            with. Include the relevant details so our team can direct your
            enquiry to the right support area.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 lg:gap-6">
          <article className="flex flex-col glass-card p-5 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] bg-[#E91E8C]/10 text-[#E91E8C]">
                <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <h3 className="text-[19px] font-bold text-[#0B0E2C] sm:text-[22px]">
                WhatsApp Support
              </h3>
            </div>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
              For subscription questions, free trial requests, installation
              guidance and technical support, contact us through WhatsApp.
            </p>
            <p className="mt-3 text-[14px] font-semibold text-[#0B0E2C] sm:text-[15px]">
              WhatsApp Number: {siteConfig.phone}
            </p>
            <div className="mt-auto pt-5">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-5 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:text-[14px]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                <span>Message Us on WhatsApp</span>
              </a>
            </div>
          </article>

          <article className="flex flex-col glass-card p-5 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] bg-[#7B2FFF]/10 text-[#7B2FFF]">
                <Mail className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <h3 className="text-[19px] font-bold text-[#0B0E2C] sm:text-[22px]">
                Email Support
              </h3>
            </div>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
              Prefer to explain your issue in more detail? Send your enquiry by
              email.
            </p>
            <p className="mt-3 text-[14px] font-semibold text-[#0B0E2C] sm:text-[15px]">
              Email:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-[#7B2FFF] hover:underline"
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]">
              You can use email for subscription enquiries, technical questions,
              reseller requests, renewal assistance and general account support.
            </p>
          </article>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="glass-card p-5 sm:p-10">
              <h3 className="text-[22px] font-bold text-[#0B0E2C] sm:text-[28px]">
                Send Your{" "}
                <span className="text-gradient-brand">Enquiry</span>
              </h3>

              <form
                className="mt-5 space-y-4 sm:mt-8 sm:space-y-6"
                onSubmit={handleSubmit}
              >
                <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[12px] font-bold text-[#0B0E2C] sm:mb-2 sm:text-sm"
                    >
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Enter the name you would like us to use."
                      className={fieldClassName}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-[12px] font-bold text-[#0B0E2C] sm:mb-2 sm:text-sm"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Provide an address where you can receive a reply."
                      className={fieldClassName}
                    />
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-6">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-[12px] font-bold text-[#0B0E2C] sm:mb-2 sm:text-sm"
                    >
                      Contact number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Add your preferred contact number where relevant."
                      className={fieldClassName}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-enquiry"
                      className="mb-1.5 block text-[12px] font-bold text-[#0B0E2C] sm:mb-2 sm:text-sm"
                    >
                      Enquiry type
                    </label>
                    <select
                      id="contact-enquiry"
                      name="enquiry"
                      required
                      className={fieldClassName}
                    >
                      <option value="">Select an option</option>
                      <option value="trial_subscription">
                        Trial or subscription
                      </option>
                      <option value="installation">Installation</option>
                      <option value="login_playback">Login or playback</option>
                      <option value="renewal">Renewal</option>
                      <option value="reseller">Reseller panel</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-device"
                    className="mb-1.5 block text-[12px] font-bold text-[#0B0E2C] sm:mb-2 sm:text-sm"
                  >
                    Device type
                  </label>
                  <select
                    id="contact-device"
                    name="device"
                    required
                    className={fieldClassName}
                  >
                    <option value="">Tell us which device you use.</option>
                    <option value="firestick">Firestick or Fire TV</option>
                    <option value="android_tv">Android TV or Google TV</option>
                    <option value="android_mobile">
                      Android Phone or Tablet
                    </option>
                    <option value="samsung_tv">Samsung Smart TV</option>
                    <option value="lg_tv">LG Smart TV</option>
                    <option value="apple_tv">Apple TV</option>
                    <option value="ios">iPhone or iPad</option>
                    <option value="windows">Windows PC</option>
                    <option value="mac">Mac or MacBook</option>
                    <option value="other">Other Device</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-[12px] font-bold text-[#0B0E2C] sm:mb-2 sm:text-sm"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Explain your question and include any relevant device or application details."
                    className={`${fieldClassName} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="flex min-h-[44px] w-full items-center justify-center rounded-[20px] bg-gradient-brand px-6 py-2.5 text-[14px] font-bold text-white transition-opacity hover:opacity-90 sm:min-h-[56px] sm:px-8 sm:py-4 sm:text-[16px]"
                >
                  {submitted ? "Opening WhatsApp…" : "Send Your Enquiry"}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="glass-card p-5 sm:p-8">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[20px] bg-[#FF6B2C]/10 sm:h-12 sm:w-12">
                    <Info className="h-4 w-4 text-[#FF6B2C] sm:h-6 sm:w-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B0E2C] sm:text-xl">
                    What to Include for{" "}
                    <span className="text-gradient-brand">Technical Support</span>
                  </h3>
                </div>

                <p className="mt-3 text-[14px] leading-[1.55] text-[#5C607A] sm:mt-6 sm:text-[15px] sm:leading-relaxed">
                  A useful support message includes:
                </p>

                <svg width="0" height="0" className="absolute" aria-hidden>
                  <defs>
                    <linearGradient
                      id="contact-form-gradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#ff6b2c" />
                      <stop offset="32%" stopColor="#e91e8c" />
                      <stop offset="68%" stopColor="#7b2fff" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                  </defs>
                </svg>

                <ul className="mt-3 space-y-1.5 sm:mt-6 sm:space-y-3">
                  {MESSAGE_INCLUDES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[14px] text-[#0B0E2C] sm:gap-3 sm:text-[15px]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                        style={{ stroke: "url(#contact-form-gradient)" }}
                        strokeWidth={3}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 glass-card p-4 text-[14px] leading-[1.55] text-[#5C607A] sm:mt-8 sm:p-5 sm:text-sm sm:leading-relaxed">
                  Keep passwords, playlist links and payment-card information
                  out of your message.
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
