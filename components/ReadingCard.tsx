import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/domain/locale";
import type { Reading, Topic } from "@/lib/domain/types";
import { TopicChip } from "./TopicChip";

export function ReadingCard({
  reading,
  locale,
  topics,
  reason,
}: {
  reading: Reading;
  locale: Locale;
  topics: Topic[];
  reason?: string;
}) {
  const translation = reading.translations[locale];
  const chips = topics
    .filter((topic) => reading.topicKeys.includes(topic.key))
    .slice(0, 3);

  return (
    <article className="rounded-xl border border-zinc-200 p-5 transition-colors hover:border-zinc-300">
      <Link
        href={`/readings/${reading.slug}`}
        className="text-lg font-medium text-zinc-900 underline-offset-4 hover:underline"
      >
        {translation.title}
      </Link>
      <p className="mt-2 text-zinc-600">{translation.summary}</p>
      {reason ? (
        <p className="mt-3 text-sm text-zinc-500">{reason}</p>
      ) : null}
      {chips.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map((topic) => (
            <TopicChip key={topic.key} topic={topic} locale={locale} />
          ))}
        </div>
      ) : null}
      <p className="mt-4 text-xs uppercase tracking-wide text-zinc-400">
        {reading.book.author} · {reading.book.title}
      </p>
    </article>
  );
}
