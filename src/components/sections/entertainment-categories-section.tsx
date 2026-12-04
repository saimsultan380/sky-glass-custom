import {
  Baby,
  Check,
  Clapperboard,
  Film,
  Globe2,
  Newspaper,
  Sparkles,
  Trophy,
  Tv,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/layout/container";

type CategoryBlock = {
  number: string;
  title: string;
  icon: LucideIcon;
  color: string;
  paragraphs: string[];
  listHeading?: string;
  items?: string[];
  extraParagraphs?: string[];
  closingNote: string;
};

const CATEGORIES: CategoryBlock[] = [
  {
    number: "01",
    title: "1. Live Sports & Major Sporting Events",
    icon: Trophy,
    color: "#FF6B2C",
    paragraphs: [
      "Follow your favourite sports and explore available live sporting coverage through Skyglass IPTV.",
    ],
    listHeading: "Browse popular sports categories, including:",
    items: [
      "Football: Premier League, UEFA Champions League, Europa League, EFL Championship, and international football.",
      "Cricket: International cricket, domestic competitions, Test matches, ODIs, and T20 cricket.",
      "Boxing and combat sports: Boxing, UFC, MMA, and other combat sports.",
      "Motorsport: Formula 1, MotoGP, and other motorsport competitions.",
      "Rugby: Rugby Union, Rugby League, Six Nations, and international fixtures.",
      "Other sports: Tennis, basketball, golf, darts, athletics, cycling, and snooker.",
    ],
    extraParagraphs: [
      "Popular sports broadcasters and channels include:",
      "Sky Sports Main Event, Sky Sports Premier League, Sky Sports Football, Sky Sports Cricket, Sky Sports F1, TNT Sports 1, TNT Sports 2, TNT Sports 3, TNT Sports 4, BBC Sport, ITV Sport, Eurosport, and Premier Sports.",
    ],
    closingNote:
      "Explore available sports channels and check the schedule for the competitions you want to follow.",
  },
  {
    number: "02",
    title: "2. Premier League & English Football",
    icon: Tv,
    color: "#E91E8C",
    paragraphs: [
      "Football remains one of the most popular reasons viewers explore IPTV UK services.",
      "With Sky Glass IPTV, you can check available football coverage across British sports broadcasters and international sports channels.",
    ],
    listHeading: "Explore competitions such as:",
    items: [
      "English Premier League (EPL).",
      "UEFA Champions League.",
      "UEFA Europa League.",
      "UEFA Conference League.",
      "FA Cup.",
      "EFL Cup (Carabao Cup).",
      "EFL Championship.",
      "Scottish Premiership.",
      "International football competitions.",
    ],
    extraParagraphs: [
      "Popular football coverage providers include Sky Sports, TNT Sports, BBC Sport, ITV Sport, and other available sports broadcasters.",
    ],
    closingNote:
      "Check the latest fixtures and channel availability before matchday.",
  },
  {
    number: "03",
    title: "3. Movies & TV Series",
    icon: Film,
    color: "#7B2FFF",
    paragraphs: [
      "Explore movies and television series across different genres. Whether you enjoy action, comedy, drama, romance, horror, thrillers, or science fiction, browse available entertainment according to your interests.",
    ],
    listHeading: "Popular British entertainment channels include:",
    items: [
      "Sky Cinema channels.",
      "Film4.",
      "ITV1.",
      "BBC One.",
      "BBC Two.",
      "Channel 4.",
      "E4.",
      "Sky Atlantic.",
      "Sky Witness.",
      "Comedy Central.",
    ],
    closingNote:
      "Available titles and schedules depend on the selected package and current content library.",
  },
  {
    number: "04",
    title: "4. On-Demand Movies & Complete Series",
    icon: Clapperboard,
    color: "#2563EB",
    paragraphs: [
      "Prefer watching entertainment whenever you have time? Explore available video-on-demand (VOD) categories through compatible IPTV players.",
    ],
    listHeading: "Browse supported content such as:",
    items: [
      "Popular movies and films.",
      "Television series and complete seasons.",
      "Action and adventure collections.",
      "Comedy and drama programmes.",
      "Documentaries and factual entertainment.",
      "Family-friendly movies and series.",
    ],
    closingNote:
      "Use the available search and category features to find titles more easily.",
  },
  {
    number: "05",
    title: "5. Entertainment & Lifestyle Channels",
    icon: Sparkles,
    color: "#FF6B2C",
    paragraphs: [
      "Discover British entertainment, reality television, lifestyle programmes, documentaries, and general-interest content.",
    ],
    listHeading: "Popular channel examples include:",
    items: [
      "ITV2 and ITV3.",
      "E4 and More4.",
      "Sky Max and Sky Witness.",
      "Sky Atlantic.",
      "Comedy Central.",
      "Discovery Channel.",
      "TLC.",
      "National Geographic.",
      "MTV.",
      "Quest.",
    ],
    closingNote:
      "These channels offer different types of entertainment, from reality shows and comedy to factual programmes and documentaries.",
  },
  {
    number: "06",
    title: "6. UK News & Current Affairs",
    icon: Newspaper,
    color: "#E91E8C",
    paragraphs: [
      "Stay informed about British and international developments through available news channels.",
    ],
    listHeading: "Explore familiar broadcasters such as:",
    items: [
      "BBC News.",
      "Sky News.",
      "GB News.",
      "ITV News.",
      "Channel 4 News.",
      "CNN International.",
      "Al Jazeera English.",
      "Euronews.",
      "CNBC.",
    ],
    closingNote:
      "Follow current affairs, business news, politics, weather updates, and international reporting.",
  },
  {
    number: "07",
    title: "7. Children's & Family Entertainment",
    icon: Baby,
    color: "#7B2FFF",
    paragraphs: [
      "Find suitable family entertainment and children's programming through available channels and on-demand categories.",
    ],
    listHeading: "Popular channel examples include:",
    items: [
      "CBeebies.",
      "CBBC.",
      "Cartoon Network.",
      "Nickelodeon.",
      "Nick Jr.",
      "Disney Channel.",
      "Boomerang.",
      "Cartoonito.",
    ],
    closingNote:
      "Explore cartoons, educational programmes, family shows, and children's entertainment, subject to availability.",
  },
  {
    number: "08",
    title: "8. International Channels & Global Entertainment",
    icon: Globe2,
    color: "#2563EB",
    paragraphs: [
      "Enjoy a wider range of entertainment with available international channels and regional programming.",
    ],
    listHeading: "Explore content from different countries, including:",
    items: [
      "European television and entertainment.",
      "Asian and South Asian channels.",
      "Arabic television and regional programmes.",
      "International sports broadcasters.",
      "Foreign-language movies and series.",
      "International news and documentary channels.",
    ],
    closingNote:
      "The available languages and channels depend on the current package catalogue.",
  },
];

export function EntertainmentCategoriesSection() {
  return (
    <section className="relative border-t border-[#0B0E2C]/10 bg-transparent">
      <Container className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
            Explore Live Sports, TV Channels, Movies &amp;{" "}
            <span className="text-gradient-brand">On-Demand Entertainment</span>
          </h2>
          <div className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-5 sm:text-base sm:leading-[1.75]">
            <p>
              Discover different entertainment categories through Sky Glass IPTV
              UK. From television and major sporting events to movies,
              documentaries, children&apos;s programmes, and international
              channels, explore available content in one convenient IPTV
              experience.
            </p>
            <p>
              Check individual channel and event availability before choosing
              your subscription, as programming and content libraries can
              change.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-12 lg:grid-cols-2 lg:gap-6">
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <article
                key={category.number}
                className="glass-card flex flex-col p-5 sm:p-7"
              >
                <div className="flex items-start gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px]"
                    style={{
                      backgroundColor: `${category.color}14`,
                      color: category.color,
                    }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="text-[18px] font-bold leading-snug tracking-tight text-[#0B0E2C] sm:text-[21px]">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-3 space-y-2.5 text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
                  {category.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {category.listHeading && (
                  <p className="mt-4 text-[13px] font-bold text-[#0B0E2C] sm:text-[14px]">
                    {category.listHeading}
                  </p>
                )}

                {category.items && (
                  <ul className="mt-2.5 space-y-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-[1.55] text-[#0B0E2C] sm:text-[14px]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                          strokeWidth={3}
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {category.extraParagraphs && (
                  <div className="mt-4 space-y-1.5 text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]">
                    {category.extraParagraphs.map((extra, idx) => (
                      <p
                        key={extra}
                        className={idx === 0 ? "font-semibold text-[#0B0E2C]" : undefined}
                      >
                        {extra}
                      </p>
                    ))}
                  </div>
                )}

                <p className="mt-4 border-t border-[#0B0E2C]/10 pt-3 text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]">
                  {category.closingNote}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
