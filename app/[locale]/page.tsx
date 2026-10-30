import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ReadingCard } from "@/components/ReadingCard";
import { SearchBar } from "@/components/SearchBar";
import { TopicCard } from "@/components/TopicCard";
import { getFeaturedTopics, getReadings, getTopics } from "@/lib/data";
import type { Locale } from "@/lib/domain/locale";

const starterKeys = ["ex", "alone", "work"] as const;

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
    getFeaturedTopics(6),
    getTopics(),
    getReadings(),
  ]);
  const starter = [...readings].sort(
    (a, b) => b.relevanceWeight - a.relevanceWeight,
  )[0];

  return (
    <main id="main" className="flex-1">
      <section className="mx-auto w-full max-w-[760px] px-5 pb-14 pt-14 text-center sm:px-6 sm:pb-[72px] sm:pt-24">
        <p className="text-[15px] uppercase tracking-[0.08em] text-muted">
          {common("tagline")}
        </p>
        <h1 className="mt-5 font-serif text-[38px] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[56px]">
          {t("heading")}
        </h1>
        <p className="mx-auto mt-5 max-w-[560px] text-lg text-muted sm:text-xl">
          {t("subheading")}
        </p>

        <div className="mt-10">
          <SearchBar
            variant="hero"
            action="/search"
            label={t("searchLabel")}
            placeholder={t("searchPlaceholder")}
            buttonLabel={t("searchButton")}
            hint={t("searchHint")}
          />
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
          {starterKeys.map((key) => (
            <li key={key}>
              <Link
                href={{ pathname: "/search", query: { q: t(`starters.${key}`) } }}
                className="inline-flex min-h-11 items-center rounded-full border border-edge px-[18px] text-[15px] text-ink transition-colors hover:bg-chip"
              >
                {t(`starters.${key}`)}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="feel"
        className="mx-auto w-full max-w-[1120px] px-5 pb-[72px] pt-6 sm:px-10"
      >
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="feel" className="font-serif text-[28px] font-normal sm:text-4xl">
            {t("featuredHeading")}
          </h2>
          <Link
            href="/topics"
            className="inline-flex min-h-11 items-center font-medium text-accent hover:text-accent-strong"
          >
            {t("seeAllTopics")}
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {featuredTopics.map((topic) => (
            <TopicCard key={topic.key} topic={topic} locale={locale} />
          ))}
        </div>
      </section>

      {starter ? (
        <section
          aria-labelledby="begin"
          className="border-y border-line bg-band"
        >
          <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-10 px-5 py-14 sm:px-10 sm:py-[72px]">
            <div className="min-w-0 flex-1 basis-80">
              <h2 id="begin" className="font-serif text-[28px] font-normal sm:text-4xl">
                {t("beginHeading")}
              </h2>
              <p className="mt-3 text-muted">{t("beginBody")}</p>
            </div>
            <div className="min-w-0 flex-[2] basis-[480px]">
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

      <section className="mx-auto w-full max-w-[760px] px-5 py-14 text-center sm:px-6">
        <p className="text-base text-muted">
          {t("safetyNote")}{" "}
          <Link href="/about#disclaimer" className="text-accent underline">
            {t("safetyLink")}
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
