import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { BritishIptvHero } from "@/components/sections/british-iptv-hero";
import { BritishIptvOverview } from "@/components/sections/british-iptv-overview";
import { BritishIptvPlans } from "@/components/sections/british-iptv-plans";
import { BritishIptvDevices } from "@/components/sections/british-iptv-devices";
import { BritishIptvContent } from "@/components/sections/british-iptv-content";
import {
  BritishIptvFinalCta,
  BritishIptvTrialAndSteps,
} from "@/components/sections/british-iptv-conversion";
import { BritishIptvFaq } from "@/components/sections/british-iptv-faq";
import {
  canonicalUrl,
  pageDescriptions,
  pageTitles,
  siteConfig,
} from "@/lib/site";
import { siteRoutes } from "@/lib/routes";

export const metadata: Metadata = {
  title: {
    absolute: pageTitles.britishIptv,
  },
  description: pageDescriptions.britishIptv,
  keywords: [
    "British IPTV",
    "UK IPTV subscription",
    "IPTV UK",
    "British IPTV 4K",
    "Sky Glass IPTV",
  ],
  alternates: {
    canonical: canonicalUrl(siteRoutes.britishIptv),
  },
  openGraph: {
    title: pageTitles.britishIptv,
    description: pageDescriptions.britishIptv,
    url: canonicalUrl(siteRoutes.britishIptv),
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitles.britishIptv,
    description: pageDescriptions.britishIptv,
  },
};

export default function BritishIptvPage() {
  return (
    <PageShell path={siteRoutes.britishIptv} className="flex flex-col">
      <BritishIptvHero />
      <BritishIptvOverview />
      <BritishIptvPlans />
      <BritishIptvDevices />
      <BritishIptvContent />
      <BritishIptvTrialAndSteps />
      <BritishIptvFaq />
      <BritishIptvFinalCta />
    </PageShell>
  );
}
