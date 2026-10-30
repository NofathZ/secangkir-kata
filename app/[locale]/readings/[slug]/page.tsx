import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { TopicChip } from "@/components/TopicChip";
import {
  getReadingBySlug,
  getReadings,
  getRelatedReadings,
  getTopics,
} from "@/lib/data";
import type { Locale } from "@/lib/domain/locale";

export async function generateStaticParams() {
  const readings = await getReadings();
  return readings.map((reading) => ({ slug: reading.slug }));
}

const sectionLabel =
  "text-sm font-semibold uppercase tracking-[0.08em] text-muted";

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
  const [topics, related] = await Promise.all([
    getTopics(),
    getRelatedReadings(reading),
  ]);
  const translation = reading.translations[locale];
  const chips = topics.filter((topic) => reading.topicKeys.includes(topic.key));
  const { book } = reading;

  return (
    <main id="main" className="flex-1">
      <article className="mx-auto w-full max-w-[680px] px-5 pb-6 pt-10 sm:px-6 sm:pt-12">
        <Link
          href="/topics"
          className="inline-flex min-h-11 items-center text-[15px] text-muted hover:text-accent"
        >
          ← {t("back")}
        </Link>

        <p className="mt-4 text-[15px] text-muted">
          {book.title} · {book.author}
        </p>
        <h1 className="mt-2 font-serif text-[38px] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[52px]">
          {translation.title}
        </h1>

        {chips.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {chips.map((topic) => (
              <TopicChip key={topic.key} topic={topic} locale={locale} />
            ))}
          </div>
        ) : null}

        <aside
          aria-label={t("whyRelevant")}
          className="mt-10 rounded-2xl bg-warm px-6 py-6 text-warm-ink sm:px-7"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.06em]">
            {t("whyRelevant")}
          </p>
          <p className="mt-1.5 font-serif text-[21px] leading-[1.5]">
            {translation.whyRelevant}
          </p>
        </aside>

        <section aria-labelledby="idea" className="mt-12">
          <h2 id="idea" className={sectionLabel}>
            {t("ideaHeading")}
          </h2>
          <p className="mt-3 font-serif text-[22px] leading-[1.65]">
            {translation.summary}
          </p>
        </section>

        <section aria-labelledby="reflection" className="mt-10">
          <h2 id="reflection" className={sectionLabel}>
            {t("reflectionHeading")}
          </h2>
          <p className="mt-3 whitespace-pre-line font-serif text-[22px] leading-[1.75]">
            {translation.reflection}
          </p>
        </section>

        <section
          aria-labelledby="original"
          className="mt-14 rounded-[20px] border border-card-edge bg-surface p-6 sm:p-7"
        >
          <h2 id="original" className="font-serif text-2xl font-medium">
            {t("originalHeading")}
          </h2>
          <p className="mt-1.5 text-base text-muted">
            {book.firstPublishedYear
              ? t("originalMeta", {
                  title: book.title,
                  author: book.author,
                  year: book.firstPublishedYear,
                })
              : t("originalMetaNoYear", {
                  title: book.title,
                  author: book.author,
                })}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            {book.obtainUrl ? (
              <a
                href={book.obtainUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-white transition-colors hover:bg-accent-strong"
              >
                {t("obtainBook")}
              </a>
            ) : (
              <span />
            )}
            <span className="text-sm text-muted">
              {t("rightsLine", { status: t(`rights.${reading.rightsStatus}`) })}
            </span>
          </div>
        </section>
      </article>

      {related.length > 0 ? (
        <section
          aria-labelledby="related"
          className="mx-auto w-full max-w-[1120px] px-5 pb-6 pt-14 sm:px-10"
        >
          <h2
            id="related"
            className="mb-6 font-serif text-[28px] font-normal sm:text-3xl"
          >
            {t("relatedHeading")}
          </h2>
          <ul className="grid list-none grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 p-0">
            {related.map((other) => {
              const shared = topics
                .filter(
                  (topic) =>
                    other.topicKeys.includes(topic.key) &&
                    reading.topicKeys.includes(topic.key),
                )
                .map((topic) => topic.translations[locale].label)
                .join(", ");
              return (
                <li key={other.slug}>
                  <Link
                    href={`/readings/${other.slug}`}
                    className="block h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-edge"
                  >
                    <span className="block text-sm text-muted">
                      {other.book.title} · {other.book.author}
                    </span>
                    <span className="mt-1.5 block font-serif text-2xl leading-tight text-ink">
                      {other.translations[locale].title}
                    </span>
                    <span className="mt-2 block text-[15px] text-muted">
                      {t("shares", { topics: shared })}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <p className="mx-auto w-full max-w-[680px] px-5 pb-16 pt-10 text-center text-[15px] text-muted sm:px-6">
        {t("note")}{" "}
        <Link href="/about#disclaimer" className="text-accent underline">
          {t("noteLink")}
        </Link>
        .
      </p>
    </main>
  );
}
