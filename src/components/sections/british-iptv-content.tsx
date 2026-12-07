import Link from "next/link";
import { ArrowRight, Check, Film, Sparkles, Trophy, Tv } from "lucide-react";
import { Container } from "@/components/layout/container";
import { siteRoutes } from "@/lib/routes";

const CHANNEL_CATEGORIES = [
  {
    title: "General Entertainment",
    items: [
      "BBC One",
      "BBC Two",
      "ITV1",
      "Channel 4",
      "Channel 5",
      "E4",
      "ITV2",
      "ITV3",
      "Sky Max",
      "Sky Witness",
    ],
  },
  {
    title: "Movies & Entertainment",
    items: [
      "Sky Cinema",
      "Film4",
      "Sky Atlantic",
      "Comedy Central",
      "Great Movies",
    ],
  },
  {
    title: "News & Current Affairs",
    items: [
      "BBC News",
      "Sky News",
      "ITV News",
      "GB News",
      "Channel 4 News",
      "CNN International",
    ],
  },
  {
    title: "Documentaries & Lifestyle",
    items: [
      "Discovery Channel",
      "National Geographic",
      "TLC",
      "Quest",
      "History Channel",
      "Animal Planet",
    ],
  },
  {
    title: "Kids & Family",
    items: [
      "CBeebies",
      "CBBC",
      "Cartoon Network",
      "Nickelodeon",
      "Nick Jr.",
      "Cartoonito",
    ],
  },
] as const;

const SPORTS_CATEGORIES = [
  {
    title: "Football",
    items: [
      "English Premier League",
      "UEFA Champions League",
      "UEFA Europa League",
      "FA Cup",
      "EFL Championship",
      "Carabao Cup",
      "Scottish Premiership",
    ],
  },
  {
    title: "Cricket",
    items: [
      "International Test Cricket",
      "One Day Internationals",
      "T20 Cricket",
      "The Hundred",
      "Domestic Cricket",
    ],
  },
  {
    title: "Motorsport",
    items: ["Formula 1", "MotoGP", "World Superbike"],
  },
  {
    title: "Boxing & Combat Sports",
    items: ["Professional Boxing", "UFC", "Mixed Martial Arts"],
  },
  {
    title: "Other Popular Sports",
    items: [
      "Rugby Union",
      "Rugby League",
      "Tennis",
      "Golf",
      "Snooker",
      "Darts",
      "Basketball",
      "Athletics",
    ],
  },
] as const;

const SPORTS_BROADCASTERS = [
  "Sky Sports Main Event",
  "Sky Sports Premier League",
  "Sky Sports Football",
  "Sky Sports Cricket",
  "Sky Sports F1",
  "TNT Sports",
  "BBC Sport",
  "ITV Sport",
  "Eurosport",
  "Premier Sports",
] as const;

const VOD_GENRES = [
  "Action and adventure",
  "Comedy and drama",
  "Thriller and crime",
  "Romance",
  "Science fiction",
  "Horror",
  "Documentaries",
  "Family entertainment",
  "Popular TV series",
] as const;

const PREMIUM_4K_FEATURES = [
  {
    label: "4K & UHD Options",
    text: "Enjoy supported ultra-high-definition content.",
  },
  {
    label: "Smooth Playback",
    text: "Optimise your viewing experience with a stable internet connection.",
  },
  {
    label: "Electronic Programme Guide",
    text: "Browse available programmes and channel schedules.",
  },
  {
    label: "Catch-Up TV",
    text: "Revisit previously broadcast programmes where supported.",
  },
  {
    label: "On-Demand Library",
    text: "Explore available movies and TV series.",
  },
  {
    label: "Flexible Viewing",
    text: "Choose compatible IPTV applications and devices.",
  },
  {
    label: "Regular Assistance",
    text: "Get help with account configuration and technical setup.",
  },
] as const;

export function BritishIptvContent() {
  return (
    <>
      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              UK IPTV Channels &amp;{" "}
              <span className="text-gradient-brand">Entertainment</span>
            </h2>
            <h3 className="mt-3 text-[18px] font-bold text-[#0B0E2C] sm:text-[22px]">
              Explore British TV Channels in One Place
            </h3>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-4 sm:text-base sm:leading-[1.75]">
              Discover different types of British television and entertainment
              through our IPTV service. Browse available channels according to
              your interests, from everyday television and news to sports,
              movies and family programming.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-3xl text-center sm:mt-12">
            <h3 className="text-[20px] font-bold text-[#0B0E2C] sm:text-[26px]">
              Popular British TV Channels
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-base">
              Explore familiar British broadcasters and channel categories,
              subject to your selected package and authorised content
              availability.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {CHANNEL_CATEGORIES.map((category) => (
              <article
                key={category.title}
                className="glass-card flex flex-col p-5 sm:p-6"
              >
                <div className="flex items-center gap-2.5">
                  <Tv
                    className="h-5 w-5 shrink-0 text-[#7B2FFF]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <h4 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[18px]">
                    {category.title}
                  </h4>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {category.items.map((channel) => (
                    <li
                      key={channel}
                      className="flex items-center gap-2 text-[13px] text-[#0B0E2C] sm:text-[14px]"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                        strokeWidth={3}
                        aria-hidden
                      />
                      <span>{channel}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="british-iptv-sports"
        className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24"
      >
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[26px] font-bold leading-[1.2] tracking-tight text-[#0B0E2C] sm:text-[38px] sm:leading-[1.12] lg:text-[44px]">
              British IPTV UK{" "}
              <span className="text-gradient-brand">Sports</span>
            </h2>
            <h3 className="mt-3 text-[18px] font-bold text-[#0B0E2C] sm:text-[22px]">
              Follow Your Favourite Sports with UK IPTV
            </h3>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#5C607A] sm:mt-4 sm:text-base sm:leading-[1.75]">
              Enjoy exploring available sports programming through compatible
              IPTV applications. Whether you follow English football,
              international cricket or motorsport, discover sports categories
              that match your interests.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {SPORTS_CATEGORIES.map((category) => (
              <article
                key={category.title}
                className="glass-card flex flex-col p-5 sm:p-6"
              >
                <div className="flex items-center gap-2.5">
                  <Trophy
                    className="h-5 w-5 shrink-0 text-[#FF6B2C]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <h4 className="text-[16px] font-bold text-[#0B0E2C] sm:text-[18px]">
                    {category.title}
                  </h4>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {category.items.map((sport) => (
                    <li
                      key={sport}
                      className="flex items-center gap-2 text-[13px] text-[#0B0E2C] sm:text-[14px]"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                        strokeWidth={3}
                        aria-hidden
                      />
                      <span>{sport}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-4xl glass-card p-6 sm:mt-10 sm:p-8">
            <h3 className="text-[18px] font-bold text-[#0B0E2C] sm:text-[22px]">
              Popular UK Sports Broadcasters
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#5C607A] sm:text-[15px]">
              Explore available sports programming from familiar broadcasters
              and sports networks, including:
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
              {SPORTS_BROADCASTERS.map((broadcaster) => (
                <li
                  key={broadcaster}
                  className="flex items-center gap-2 text-[13px] font-medium text-[#0B0E2C] sm:text-[14px]"
                >
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                    strokeWidth={3}
                    aria-hidden
                  />
                  <span>{broadcaster}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-[#0B0E2C]/10 pt-4 text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]">
              Follow your favourite competitions and check the current channel
              schedule and package availability before subscribing.
            </p>
            <div className="mt-5">
              <Link
                href={siteRoutes.plans}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[20px] bg-gradient-brand px-5 py-2.5 text-[13px] font-semibold text-white"
              >
                <span>Explore British IPTV Sports</span>
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#0B0E2C]/10 bg-transparent py-10 sm:py-16 lg:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <article className="glass-card flex flex-col p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] bg-[#E91E8C]/10 text-[#E91E8C]">
                  <Film className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h2 className="text-[20px] font-bold text-[#0B0E2C] sm:text-[24px]">
                    Movies &amp; TV Series
                  </h2>
                  <p className="text-[13px] font-semibold text-gradient-brand sm:text-[14px]">
                    Enjoy More Than Live Television
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
                Looking for entertainment beyond live TV? Explore available
                movies, television series and on-demand categories through your
                compatible IPTV player.
              </p>
              <p className="mt-4 text-[13px] font-bold text-[#0B0E2C] sm:text-[14px]">
                Browse different entertainment genres, including:
              </p>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {VOD_GENRES.map((genre) => (
                  <li
                    key={genre}
                    className="flex items-center gap-2 text-[13px] text-[#0B0E2C] sm:text-[14px]"
                  >
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                      strokeWidth={3}
                      aria-hidden
                    />
                    <span>{genre}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t border-[#0B0E2C]/10 pt-4 text-[13px] leading-[1.6] text-[#5C607A] sm:text-[14px]">
                Find something to watch whenever it suits your schedule.
                Available titles and on-demand features depend on the selected
                package.
              </p>
            </article>

            <article className="glass-card flex flex-col p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] bg-[#7B2FFF]/10 text-[#7B2FFF]">
                  <Sparkles className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h2 className="text-[20px] font-bold text-[#0B0E2C] sm:text-[24px]">
                    #1 Premium 4K Streaming IPTV Service in the UK
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-[1.65] text-[#5C607A] sm:text-[15px]">
                Experience a new level of IPTV entertainment with
                quality-focused streaming options and flexible viewing features.
                Enjoy a viewing experience designed for convenience, with access
                to supported premium content and modern IPTV technology.
              </p>
              <p className="mt-4 text-[13px] font-bold text-[#0B0E2C] sm:text-[14px]">
                What Makes Premium IPTV Worth Exploring?
              </p>
              <ul className="mt-2.5 space-y-2">
                {PREMIUM_4K_FEATURES.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-2 text-[13px] leading-[1.55] text-[#0B0E2C] sm:text-[14px]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                      strokeWidth={3}
                      aria-hidden
                    />
                    <span>
                      <strong>{item.label}:</strong> {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
