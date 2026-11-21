import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/domain/locale";
import type { Reading, Topic } from "@/lib/domain/types";
import { TopicChip } from "./TopicChip";

export async function ReadingCard({
  reading,
  locale,
  topics,
  as: Heading = "h2",
}: {
  reading: Reading;
  locale: Locale;
  topics: Topic[];
  as?: "h2" | "h3";
}) {
  const t = await getTranslations("reading");
  const translation = reading.translations[locale];
  const chips = topics.filter((topic) => reading.topicKeys.includes(topic.key));

  return (
    <article className="card-pop p-6 sm:px-8 sm:py-7">
      <p className="text-sm text-muted">
        {reading.book.title} · {reading.book.author}
      </p>
      <Heading className="mt-1.5 font-display font-bold text-[28px] leading-tight">
        <Link
          href={`/readings/${reading.slug}`}
          className="text-ink transition-colors hover:text-accent"
        >
          {translation.title}
        </Link>
      </Heading>
      <p className="mt-3.5 rounded-2xl border-2 border-ink bg-warm px-4 py-3.5 text-base text-warm-ink">
        <strong className="font-semibold">{t("whyShort")}:</strong>{" "}
        {translation.whyRelevant}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {chips.map((topic) => (
            <TopicChip key={topic.key} topic={topic} locale={locale} />
          ))}
        </div>
        <Link
          href={`/readings/${reading.slug}`}
          className="inline-flex min-h-11 items-center font-bold text-accent underline underline-offset-4 hover:text-accent-strong"
        >
          {t("readThis")}
        </Link>
      </div>
    </article>
  );
}
