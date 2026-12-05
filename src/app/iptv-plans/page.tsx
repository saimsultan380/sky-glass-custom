import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PlansHero } from "@/components/sections/plans-hero";
import { PricingWhyChoose } from "@/components/sections/pricing-why-choose";
import { PricingTablesSection } from "@/components/sections/pricing-tables-section";
import { PricingPlanGuide } from "@/components/sections/pricing-plan-guide";
import { PricingAnnualPlan } from "@/components/sections/pricing-annual-plan";
import { PricingIncludesSection } from "@/components/sections/pricing-includes-section";
import { PricingFreeTrial } from "@/components/sections/pricing-free-trial";
import { PricingDevices } from "@/components/sections/pricing-devices";
import { PricingHowToBuy } from "@/components/sections/pricing-how-to-buy";
import { PricingBeforeChooseSection } from "@/components/sections/pricing-before-choose-section";
import { PricingFaq } from "@/components/sections/pricing-faq";
import { PlansCtaSection } from "@/components/sections/plans-cta-section";
import { canonicalUrl, pageDescriptions, pageTitles } from "@/lib/site";
import { siteRoutes } from "@/lib/routes";

export const metadata: Metadata = {
  title: {
    absolute: pageTitles.subscriptionPlans,
  },
  description: pageDescriptions.subscriptionPlans,
  keywords: [
    "Sky Glass subscription",
    "IPTV subscription UK",
    "Sky Glass IPTV plans",
    "Sky Glass IPTV pricing",
  ],
  alternates: {
    canonical: canonicalUrl(siteRoutes.plans),
  },
  openGraph: {
    title: pageTitles.subscriptionPlans,
    description: pageDescriptions.subscriptionPlans,
    url: canonicalUrl(siteRoutes.plans),
  },
  twitter: {
    title: pageTitles.subscriptionPlans,
    description: pageDescriptions.subscriptionPlans,
  },
};

export default function SubscriptionPlansPage() {
  return (
    <PageShell path={siteRoutes.plans}>
      <PlansHero />
      <PricingWhyChoose />
      <PricingTablesSection />
      <PricingPlanGuide />
      <PricingAnnualPlan />
      <PricingIncludesSection />
      <PricingFreeTrial />
      <PricingDevices />
      <PricingHowToBuy />
      <PricingBeforeChooseSection />
      <PricingFaq />
      <PlansCtaSection />
    </PageShell>
  );
}
