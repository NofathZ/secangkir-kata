import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { TopicChip } from "@/components/TopicChip";
import { getReadingBySlug, getReadings, getTopics } from "@/lib/data";
import type { Locale } from "@/lib/domain/locale";

export async function generateStaticParams() {
  const readings = await getReadings();
  return readings.map((reading) => ({ slug: reading.slug }));
}

export default async function ReadingPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const reading = await getReadingBySlug(slug);
  if (!reading) notFound();

  const t = await getTranslations("reading");
  const topics = await getTopics();
  const translation = reading.translations[locale];
  const chips = topics.filter((topic) => reading.topicKeys.includes(topic.key));

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <article>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
          {translation.title}
        </h1>

        <p className="mt-3 text-sm text-zinc-500">
          <span className="uppercase tracking-wide">{t("source")}</span>{" "}
          {reading.book.author} · {reading.book.title}
          {reading.book.firstPublishedYear
            ? ` (${reading.book.firstPublishedYear})`
            : ""}
        </p>

        <p className="mt-1 text-xs uppercase tracking-wide text-zinc-400">
          {t(`rights.${reading.rightsStatus}`)}
        </p>

        {chips.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {chips.map((topic) => (
              <TopicChip key={topic.key} topic={topic} locale={locale} />
            ))}
          </div>
        ) : null}

        <p className="mt-8 text-lg leading-relaxed text-zinc-700">
          {translation.summary}
        </p>

        <section className="mt-8">
          <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500">
            {t("reflectionHeading")}
          </h2>
          <p className="mt-3 whitespace-pre-line text-lg leading-relaxed text-zinc-800">
            {translation.reflection}
          </p>
        </section>

        <aside className="mt-10 rounded-xl bg-zinc-50 p-5">
          <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500">
            {t("whyRelevant")}
          </h2>
          <p className="mt-2 text-zinc-700">{translation.whyRelevant}</p>
        </aside>

        {reading.book.obtainUrl ? (
          <p className="mt-8">
            <a
              href={reading.book.obtainUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
            >
              {t("obtainBook")}
            </a>
          </p>
        ) : null}

        <p className="mt-10">
          <Link
            href="/topics"
            className="text-sm text-zinc-500 underline-offset-4 transition-colors hover:text-zinc-800 hover:underline"
          >
            ← {t("topicsLabel")}
          </Link>
        </p>
      </article>
    </main>
  );
}
