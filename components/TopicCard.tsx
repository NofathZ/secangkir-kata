import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/domain/locale";
import type { Topic } from "@/lib/domain/types";

const tones = ["bg-surface", "bg-butter", "bg-blush"] as const;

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
  const tone = tones[((topic.sortOrder % tones.length) + tones.length) % tones.length];

  return (
    <Link
      href={`/topics/${topic.key}`}
      className={`block rounded-[28px] border-2 border-ink p-5 shadow-pop transition-transform hover:-translate-y-0.5 sm:p-6 ${tone}`}
    >
      <span className="block font-display font-bold text-2xl text-ink">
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
