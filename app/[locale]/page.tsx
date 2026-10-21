import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ReadingCard } from "@/components/ReadingCard";
import { SearchBar } from "@/components/SearchBar";
import { TopicChip } from "@/components/TopicChip";
import { getFeaturedTopics, getReadings, getTopics } from "@/lib/data";
import type { Locale } from "@/lib/domain/locale";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const [featuredTopics, allTopics, readings] = await Promise.all([
    getFeaturedTopics(6),
    getTopics(),
    getReadings(),
  ]);
  const highlights = readings.slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <section className="max-w-xl">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          {t("heading")}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600">
          {t("subheading")}
        </p>
        <div className="mt-8">
          <SearchBar
            action={`/${locale}/search`}
            placeholder={t("searchPlaceholder")}
            buttonLabel={t("searchButton")}
            size="lg"
          />
        </div>
      </section>

      <section className="mt-16">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500">
            {t("featuredHeading")}
          </h2>
          <Link
            href="/topics"
            className="text-sm text-zinc-500 underline-offset-4 transition-colors hover:text-zinc-800 hover:underline"
          >
            {t("seeAllTopics")}
          </Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {featuredTopics.map((topic) => (
            <TopicChip key={topic.key} topic={topic} locale={locale} />
          ))}
        </div>
      </section>

      <section className="mt-16 space-y-4">
        {highlights.map((reading) => (
          <ReadingCard
            key={reading.slug}
            reading={reading}
            locale={locale}
            topics={allTopics}
          />
        ))}
      </section>
    </main>
  );
}
