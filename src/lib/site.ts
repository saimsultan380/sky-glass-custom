import { getBlogPostByPath } from "@/lib/blog";

/**
 * Site-wide brand & SEO defaults for Sky Glass IPTV.
 * Update `siteUrl` (and email) when the final domain is ready.
 *
 * Canonical policy: always non-www HTTPS with a trailing slash.
 * `pageTitles` are the exact SERP / browser <title> strings — keep them in sync
 * with each page's metadata.title.absolute.
 */
export const siteConfig = {
  name: "Sky Glass IPTV",
  shortName: "Sky Glass",
  tagline: "IPTV Subscription For UK",
  description:
    "Buy Premium Sky Glass IPTV. Get a Sky Glass IPTV subscription, 24-hour free trial, reseller panel & compatible devices for live TV, sports, movies and series",
  /** Production origin — always non-www, no trailing slash */
  siteUrl: "https://skyglass-iptv.co",
  email: "support@skyglass-iptv.co",
  /** Display format used on-page; digits-only for wa.me / tel links */
  phone: "+44 7532 818129",
  phoneDigits: "447532818129",
  locale: "en_GB",
  twitterHandle: "@skyglassiptv",
} as const;

/** Prefill texts used on free-trial vs subscription CTAs. */
export const whatsappMessages = {
  freeTrial: "Sky glass iptv free trial",
  subscription: "Sky glass iptv subscription",
} as const;

/** WhatsApp chat URL (optional prefilled message). */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.phoneDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function whatsappFreeTrialUrl(): string {
  return whatsappUrl(whatsappMessages.freeTrial);
}

export function whatsappSubscriptionUrl(): string {
  return whatsappUrl(whatsappMessages.subscription);
}

/** Prefill a pricing enquiry with tier, devices, duration and displayed price. */
export function whatsappPlanEnquiryUrl(details: {
  tier: string;
  devices: number;
  duration: string;
  price: string;
}): string {
  return whatsappUrl(
    `Sky Glass IPTV ${details.tier} — ${details.devices} simultaneous device(s), ${details.duration}, ${details.price}`,
  );
}

/** Indexable app routes (pathname without domain; always trailing-slash). */
export const sitePages = [
  {
    path: "/sky-glass-iptv/",
    name: "Home",
    priority: 1,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/british-iptv/",
    name: "British IPTV",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/iptv-plans/",
    name: "Pricing",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/iptv-installation/",
    name: "Installation Guide",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/iptv-reseller/",
    name: "Reseller",
    priority: 0.7,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/blog/",
    name: "Blog",
    priority: 0.7,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/iptv-support/",
    name: "Contact",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/how-to-install-sky-glass-on-firestick/",
    name: "Firestick Install Guide",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/how-to-install-sky-glass-iptv-on-iphone/",
    name: "iPhone Install Guide",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/sky-glass-iptv-keeps-buffering/",
    name: "Buffering Fixes",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/sky-glass-iptv-vs-tivimate/",
    name: "vs TiviMate",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/sky-glass-iptv-subscription-expired/",
    name: "Subscription Expired",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/iptv-playlist-not-loading/",
    name: "Playlist Not Loading",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/sky-glass-iptv-trial-vs-paid-subscription/",
    name: "Trial vs Paid",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/sky-glass-iptv-epg-not-working/",
    name: "EPG Not Working",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/sky-glass-iptv-keeps-signing-out/",
    name: "Keeps Signing Out",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/sky-glass-iptv-reseller-panel/",
    name: "Reseller Panel",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/iptv-sky-glass-subscription-packages-deals-prices-uk/",
    name: "Subscription Packages",
    priority: 0.65,
    changeFrequency: "monthly" as const,
  },
] as const;

export type SitePagePath = (typeof sitePages)[number]["path"];

/**
 * Build a canonical absolute URL: non-www + HTTPS + trailing slash.
 * Accepts `/about`, `/about/`, or `about` — always returns one canonical form.
 */
export function canonicalUrl(path: string = "/"): string {
  const origin = siteConfig.siteUrl.replace(/\/+$/, "");
  const trimmed = path.trim();
  if (!trimmed || trimmed === "/") return `${origin}/`;

  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const withoutTrailing = withLeading.replace(/\/+$/, "");
  return `${origin}${withoutTrailing}/`;
}

/** Ensure an internal path uses a trailing slash (except bare `/`). */
export function trailingPath(path: string): string {
  if (!path || path === "/") return "/";
  const [pathname, hash = ""] = path.split("#");
  const [base, query = ""] = pathname.split("?");
  if (!base || base === "/") {
    return `/${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
  }
  const withSlash = base.endsWith("/") ? base : `${base}/`;
  return `${withSlash}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}

export type BreadcrumbCrumb = {
  name: string;
  path: string;
};

/**
 * Breadcrumb trail for a page. Homepage is a single Home crumb;
 * inner pages are Home › Page.
 */
export function pageBreadcrumbs(path: SitePagePath): BreadcrumbCrumb[] {
  const page = sitePages.find((entry) => entry.path === path);
  const homePath = sitePages[0].path;
  if (!page || path === homePath) {
    return [{ name: "Home", path: homePath }];
  }

  const blogPost = getBlogPostByPath(path);
  if (blogPost) {
    return [
      { name: "Home", path: homePath },
      { name: "Blog", path: "/blog/" },
      { name: blogPost.shortTitle, path: blogPost.path },
    ];
  }

  return [
    { name: "Home", path: homePath },
    { name: page.name, path: page.path },
  ];
}

/** schema.org/BreadcrumbList JSON-LD for Google sitelink breadcrumbs. */
export function breadcrumbJsonLd(crumbs: BreadcrumbCrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  };
}

/** Exact SERP titles (shown in Google + browser tab) */
export const pageTitles = {
  home: "Sky Glass IPTV: Buy Premium Skyglass IPTV Subscription in UK",
  britishIptv: "British IPTV | Buy Premium UK IPTV Subscription - 70% Off",
  subscriptionPlans: "Sky Glass IPTV Subscription: Buy Premium UK IPTV Subscription",
  installationGuide: "Sky Glass App Download & Installation Guide UK",
  resellerPanel: "Sky Glass IPTV Reseller Panel | Become IPTV Reseller in UK",
  blog: "Sky Glass IPTV Blog | Guides & Updates",
  contactUs: "Contact Sky Glass IPTV Support for Account Activation & Setup",
} as const;

export const pageDescriptions = {
  home: siteConfig.description,
  britishIptv:
    "Get British IPTV with flexible IPTV subscription UK plans, quality UK IPTV streaming, live entertainment & compatible devices. Start your free trial IPTV UK!",
  subscriptionPlans:
    "Get a Sky Glass IPTV subscription in the UK. Compare Sky Glass IPTV plans, check prices, explore Standard and Premium options & request a 24-hour free trial",
  installationGuide:
    "Install the Sky Glass app on Firestick and Android with Downloader code 9557305. Find player guidance for smart TVs, iOS, Windows, Mac, Roku and more.",
  resellerPanel:
    "Become a Sky Glass IPTV reseller with a private IPTV reseller panel. Start with 120 credits, manage subscriptions & renewals & use credits with no time limit",
  blog: "Read Sky Glass IPTV guides and updates for UK viewers, including setup tips, plan advice and device help.",
  contactUs:
    "Contact Sky Glass IPTV for Sky Glass app download, 24-hour free trial, subscription help, installation, troubleshooting, renewals and reseller enquiries.",
} as const;

export const siteMetadataBase = {
  title: pageTitles.home,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "Sky Glass IPTV",
    "IPTV Sky Glass",
    "SkyGlass IPTV",
    "IPTV subscription for UK",
    "IPTV subscription UK",
  ],
  verification: {
    google: "IDq3qEilNHxsdwGR-sehnbYmYBXmqeelPC32VHOIZ4g",
  },
  openGraph: {
    type: "website" as const,
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: pageTitles.home,
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: pageTitles.home,
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};
