import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ReadingCard } from "@/components/ReadingCard";
import { SearchBar } from "@/components/SearchBar";
import { getReadings, getTopics } from "@/lib/data";
import type { Locale } from "@/lib/domain/locale";
import { searchReadings } from "@/lib/search";

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);

  const { q } = await searchParams;
  const query = (q ?? "").slice(0, 200).trim();

  const t = await getTranslations("search");
  const [readings, topics] = await Promise.all([getReadings(), getTopics()]);
  const results = query ? searchReadings(query, locale, readings, topics) : [];

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
        {t("heading")}
      </h1>

      <div className="mt-6">
        <SearchBar
          action={`/${locale}/search`}
          placeholder={t("placeholder")}
          buttonLabel={t("button")}
          defaultValue={query}
        />
      </div>

      {query ? (
        <p className="mt-8 text-sm text-zinc-500">
          {t("queryLabel")}: <span className="text-zinc-800">{query}</span>
        </p>
      ) : null}

      {query ? (
        <p className="mt-2 text-sm text-zinc-500">
          {t("resultsCount", { count: results.length })}
        </p>
      ) : null}

      {query && results.length === 0 ? (
        <div className="mt-16 max-w-md">
          <h2 className="text-lg font-medium text-zinc-900">{t("emptyTitle")}</h2>
          <p className="mt-2 text-zinc-600">{t("emptyBody")}</p>
          <Link
            href="/topics"
            className="mt-6 inline-block rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
          >
            {t("browseTopics")}
          </Link>
        </div>
      ) : null}

      {results.length > 0 ? (
        <div className="mt-8 space-y-4">
          {results.map((result) => (
            <ReadingCard
              key={result.reading.slug}
              reading={result.reading}
              locale={locale}
              topics={topics}
              reason={result.reading.translations[locale].whyRelevant}
            />
          ))}
        </div>
      ) : null}
    </main>
  );
}
