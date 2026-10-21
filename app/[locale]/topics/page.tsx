import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getReadings, getTopics } from "@/lib/data";
import type { Locale } from "@/lib/domain/locale";
import type { TopicType } from "@/lib/domain/types";

const typeOrder: TopicType[] = ["situation", "emotion", "theme", "life_stage"];

export default async function TopicsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);

  const t = await getTranslations("topics");
  const [topics, readings] = await Promise.all([getTopics(), getReadings()]);

  const counts = new Map<string, number>();
  for (const reading of readings) {
    for (const key of reading.topicKeys) {
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }

  const groups = typeOrder
    .map((type) => ({
      type,
      topics: topics.filter((topic) => topic.type === type),
    }))
    .filter((group) => group.topics.length > 0);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
        {t("heading")}
      </h1>
      <p className="mt-2 text-zinc-600">{t("subheading")}</p>

      <div className="mt-12 space-y-12">
        {groups.map((group) => (
          <section key={group.type}>
            <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500">
              {t(`types.${group.type}`)}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {group.topics.map((topic) => (
                <li key={topic.key}>
                  <Link
                    href={`/topics/${topic.key}`}
                    className="block rounded-xl border border-zinc-200 p-4 transition-colors hover:border-zinc-300"
                  >
                    <span className="font-medium text-zinc-900">
                      {topic.translations[locale].label}
                    </span>
                    <span className="mt-1 block text-sm text-zinc-500">
                      {t("readingsCount", { count: counts.get(topic.key) ?? 0 })}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
