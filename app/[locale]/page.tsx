import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LeafIllustration } from "@/components/LeafIllustration";
import { ReadingCard } from "@/components/ReadingCard";
import { SearchBar } from "@/components/SearchBar";
import { TopicCard } from "@/components/TopicCard";
import { getFeaturedTopics, getReadings, getTopics } from "@/lib/data";
import type { Locale } from "@/lib/domain/locale";

const starterKeys = ["ex", "alone", "work"] as const;
const starterTones = ["bg-chip", "bg-butter", "bg-blush"] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);

  const [t, common] = await Promise.all([
    getTranslations("home"),
    getTranslations("common"),
  ]);
  const [featuredTopics, allTopics, readings] = await Promise.all([
    getFeaturedTopics(8),
    getTopics(),
    getReadings(),
  ]);
  const headingWords = t("heading").split(" ");
  const headingLast = headingWords.pop();
  const headingLead = headingWords.join(" ");
  const starter = [...readings].sort(
    (a, b) => b.relevanceWeight - a.relevanceWeight,
  )[0];

  return (
    <main id="main" className="flex-1">
      <section className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-x-12 gap-y-10 px-5 pb-14 pt-8 sm:px-10 sm:pb-[72px] sm:pt-10">
        <div className="min-w-0 flex-[3] basis-[460px]">
          <p className="inline-block rounded-full border-2 border-ink bg-blush px-[18px] py-2 text-sm font-bold">
            {common("tagline")}
          </p>
          <h1 className="mt-5 font-serif text-[44px] font-normal leading-[1.04] tracking-[-0.02em] sm:text-[72px]">
            {headingLead}{" "}
            <span className="italic [background:linear-gradient(transparent_58%,var(--color-butter)_58%,var(--color-butter)_92%,transparent_92%)] px-1.5">
              {headingLast}
            </span>
          </h1>
          <p className="mt-5 max-w-[540px] text-lg text-muted sm:text-xl">
            {t("subheading")}
          </p>

          <div className="mt-8 max-w-[600px]">
            <SearchBar
              variant="hero"
              action="/search"
              label={t("searchLabel")}
              placeholder={t("searchPlaceholder")}
              buttonLabel={t("searchButton")}
              hint={t("searchHint")}
            />
          </div>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {starterKeys.map((key, index) => (
              <li key={key}>
                <Link
                  href={{ pathname: "/search", query: { q: t(`starters.${key}`) } }}
                  className={`inline-flex min-h-11 items-center rounded-full border-2 border-ink px-[18px] text-[15px] font-semibold text-ink transition-opacity hover:opacity-80 ${starterTones[index]}`}
                >
                  {t(`starters.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 flex-[2] basis-[300px]">
          <LeafIllustration />
        </div>
      </section>

      <section
        aria-labelledby="feel"
        className="border-y-2 border-ink bg-band"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-10 sm:py-[72px]">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 id="feel" className="font-serif text-[30px] font-normal sm:text-[44px]">
                {t("featuredHeading")}
              </h2>
            </div>
            <Link
              href="/topics"
              className="inline-flex min-h-11 items-center font-bold text-accent underline underline-offset-4 hover:text-accent-strong"
            >
              {t("seeAllTopics")}
            </Link>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
            {featuredTopics.map((topic) => (
              <TopicCard key={topic.key} topic={topic} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {starter ? (
        <section
          aria-labelledby="begin"
          className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-10 sm:py-20"
        >
          <div className="flex flex-wrap items-center gap-10 rounded-[40px] border-2 border-ink bg-ink p-8 text-ground shadow-pop-lg sm:p-[52px]">
            <div className="min-w-0 flex-1 basis-72">
              <h2 id="begin" className="font-serif text-[30px] font-normal sm:text-[42px] sm:leading-[1.08]">
                {t("beginHeading")}
              </h2>
              <p className="mt-3 text-lg text-[#cfe0c8]">{t("beginBody")}</p>
            </div>
            <div className="min-w-0 flex-[2] basis-[420px] text-ink">
              <ReadingCard
                reading={starter}
                locale={locale}
                topics={allTopics}
                as="h3"
              />
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto w-full max-w-[760px] px-5 pb-14 text-center sm:px-6">
        <p className="text-base text-muted">
          {t("safetyNote")}{" "}
          <Link href="/about#disclaimer" className="font-bold text-accent underline">
            {t("safetyLink")}
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
