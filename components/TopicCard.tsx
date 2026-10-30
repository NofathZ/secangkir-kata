import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/domain/locale";
import type { Topic } from "@/lib/domain/types";

export function TopicCard({
  topic,
  locale,
  status,
  statusTone = "ok",
}: {
  topic: Topic;
  locale: Locale;
  status?: string;
  statusTone?: "ok" | "growing";
}) {
  const translation = topic.translations[locale];

  return (
    <Link
      href={`/topics/${topic.key}`}
      className="block rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-edge sm:p-6"
    >
      <span className="block font-serif text-2xl text-ink">
        {translation.label}
      </span>
      {translation.description ? (
        <span className="mt-1.5 block text-[15px] text-muted">
          {translation.description}
        </span>
      ) : null}
      {status ? (
        <span
          className={`mt-3.5 block text-sm font-medium ${
            statusTone === "growing" ? "text-caution" : "text-chip-ink"
          }`}
        >
          {status}
        </span>
      ) : null}
    </Link>
  );
}
