import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ReadingCard } from "@/components/ReadingCard";
import { contentConfig } from "@/lib/config/content";
import {
  getReadingsByTopic,
  getTopicByKey,
  getTopics,
} from "@/lib/data";
import type { Locale } from "@/lib/domain/locale";

export async function generateStaticParams() {
  const topics = await getTopics();
  return topics.map((topic) => ({ topic: topic.key }));
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ locale: string; topic: string }>;
}) {
  const { locale: rawLocale, topic: topicKey } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const topic = await getTopicByKey(topicKey);
  if (!topic) notFound();

  const t = await getTranslations("topics");
  const [readings, topics] = await Promise.all([
    getReadingsByTopic(topicKey),
    getTopics(),
  ]);
  const translation = topic.translations[locale];
  const growing = readings.length < contentConfig.minReadingsPerTopic;

  return (
    <main
      id="main"
      className="mx-auto w-full max-w-[820px] flex-1 px-5 pb-20 pt-10 sm:px-6 sm:pt-14"
    >
      <Link
        href="/topics"
        className="inline-flex min-h-11 items-center text-[15px] text-muted hover:text-accent"
      >
        ← {t("back")}
      </Link>

      <h1 className="mt-4 font-serif text-[38px] font-normal leading-[1.15] sm:text-5xl">
        {translation.label}
      </h1>
      {translation.description ? (
        <p className="mt-3.5 max-w-[560px] text-lg text-muted sm:text-xl">
          {translation.description}
        </p>
      ) : null}
      <p
        className={`mt-4 text-sm font-medium ${
          growing ? "text-caution" : "text-chip-ink"
        }`}
      >
        {growing
          ? t("stillGrowing", { count: readings.length })
          : t("readingsCount", { count: readings.length })}
      </p>

      <ul className="mt-8 flex list-none flex-col gap-5 p-0">
        {readings.map((reading) => (
          <li key={reading.slug}>
            <ReadingCard reading={reading} locale={locale} topics={topics} />
          </li>
        ))}
      </ul>
    </main>
  );
}
