import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ReadingCard } from "@/components/ReadingCard";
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

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <Link
        href="/topics"
        className="text-sm text-zinc-500 underline-offset-4 transition-colors hover:text-zinc-800 hover:underline"
      >
        ← {t("heading")}
      </Link>

      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-zinc-900">
        {translation.label}
      </h1>
      {translation.description ? (
        <p className="mt-2 max-w-xl text-zinc-600">{translation.description}</p>
      ) : null}
      <p className="mt-4 text-sm text-zinc-500">
        {t("readingsCount", { count: readings.length })}
      </p>

      <div className="mt-8 space-y-4">
        {readings.map((reading) => (
          <ReadingCard
            key={reading.slug}
            reading={reading}
            locale={locale}
            topics={topics}
            reason={reading.translations[locale].whyRelevant}
          />
        ))}
      </div>
    </main>
  );
}
