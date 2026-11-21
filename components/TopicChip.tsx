import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/domain/locale";
import type { Topic } from "@/lib/domain/types";

export function TopicChip({
  topic,
  locale,
}: {
  topic: Topic;
  locale: Locale;
}) {
  return (
    <Link
      href={`/topics/${topic.key}`}
      className="inline-flex min-h-9 items-center rounded-full border-2 border-ink bg-chip px-3.5 text-sm font-semibold text-chip-ink transition-colors hover:bg-chip-hover"
    >
      {topic.translations[locale].label}
    </Link>
  );
}
