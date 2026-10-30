import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ReadingCard } from "@/components/ReadingCard";
import { SearchBar } from "@/components/SearchBar";
import { searchConfig } from "@/lib/config/search";
import { getReadings, getTopics } from "@/lib/data";
import type { Locale } from "@/lib/domain/locale";
import { searchReadings } from "@/lib/search";

const pill =
  "inline-flex min-h-10 items-center rounded-full px-4 text-[15px] transition-colors";

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; topic?: string }>;
}) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);

  const { q, topic: topicParam } = await searchParams;
  const query = (q ?? "").slice(0, searchConfig.maxQueryLength).trim();

  const t = await getTranslations("search");
  const [readings, topics] = await Promise.all([getReadings(), getTopics()]);
  const allResults = query ? searchReadings(query, locale, readings, topics) : [];

  const resultTopicKeys = new Set(
    allResults.flatMap((result) => result.reading.topicKeys),
  );
  const filterTopics = topics.filter((topic) => resultTopicKeys.has(topic.key));
  const activeTopic = filterTopics.find((topic) => topic.key === topicParam);
  const results = activeTopic
    ? allResults.filter((result) =>
        result.reading.topicKeys.includes(activeTopic.key),
      )
    : allResults;

  return (
    <main
      id="main"
      className="mx-auto w-full max-w-[820px] flex-1 px-5 pb-20 pt-10 sm:px-6 sm:pt-14"
    >
      <SearchBar
        action="/search"
        label={t("label")}
        placeholder={t("placeholder")}
        buttonLabel={t("button")}
        defaultValue={query}
      />

      <h1 className="mt-9 font-serif text-[28px] font-normal leading-tight sm:text-[32px]">
        {query && allResults.length > 0
          ? t("resultsHeading", { count: results.length })
          : t("heading")}
      </h1>

      {filterTopics.length > 1 ? (
        <nav
          aria-label={t("filterLabel")}
          className="mt-4 flex flex-wrap gap-2"
        >
          <Link
            href={{ pathname: "/search", query: { q: query } }}
            aria-current={activeTopic ? undefined : "true"}
            className={`${pill} ${
              activeTopic
                ? "border border-edge text-ink hover:bg-chip"
                : "bg-accent font-medium text-white"
            }`}
          >
            {t("filterAll")}
          </Link>
          {filterTopics.map((topic) => {
            const active = topic.key === activeTopic?.key;
            return (
              <Link
                key={topic.key}
                href={{ pathname: "/search", query: { q: query, topic: topic.key } }}
                aria-current={active ? "true" : undefined}
                className={`${pill} ${
                  active
                    ? "bg-accent font-medium text-white"
                    : "border border-edge text-ink hover:bg-chip"
                }`}
              >
                {topic.translations[locale].label}
              </Link>
            );
          })}
        </nav>
      ) : null}

      {query && allResults.length === 0 ? (
        <div className="mt-10 max-w-md">
          <h2 className="font-serif text-2xl">{t("emptyTitle")}</h2>
          <p className="mt-2 text-muted">{t("emptyBody")}</p>
          <Link
            href="/topics"
            className="mt-6 inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-white transition-colors hover:bg-accent-strong"
          >
            {t("browseTopics")}
          </Link>
        </div>
      ) : null}

      {results.length > 0 ? (
        <>
          <ol className="mt-8 flex list-none flex-col gap-5 p-0">
            {results.map((result) => (
              <li key={result.reading.slug}>
                <ReadingCard
                  reading={result.reading}
                  locale={locale}
                  topics={topics}
                />
              </li>
            ))}
          </ol>
          <aside className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-edge px-7 py-6">
            <p className="max-w-[480px] text-muted">{t("notRight")}</p>
            <Link
              href="/topics"
              className="inline-flex min-h-11 items-center font-semibold text-accent hover:text-accent-strong"
            >
              {t("browseTopics")}
            </Link>
          </aside>
        </>
      ) : null}
    </main>
  );
}
