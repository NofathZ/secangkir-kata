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
      className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-700 transition-colors hover:bg-zinc-200"
    >
      {topic.translations[locale].label}
    </Link>
  );
}
