import { getTranslations, setRequestLocale } from "next-intl/server";
import { TopicCard } from "@/components/TopicCard";
import { contentConfig } from "@/lib/config/content";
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
    <main
      id="main"
      className="mx-auto w-full max-w-[1120px] flex-1 px-5 pb-20 pt-12 sm:px-10 sm:pt-16"
    >
      <h1 className="font-display font-bold text-[38px] leading-[1.15] sm:text-5xl">
        {t("heading")}
      </h1>
      <p className="mt-3.5 max-w-[560px] text-lg text-muted sm:text-xl">
        {t("subheading")}
      </p>

      <div className="mt-14 space-y-12">
        {groups.map((group) => (
          <section key={group.type} aria-labelledby={`type-${group.type}`}>
            <h2
              id={`type-${group.type}`}
              className="mb-5 text-sm font-semibold uppercase tracking-[0.08em] text-muted"
            >
              {t(`types.${group.type}`)}
            </h2>
            <ul className="grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 p-0">
              {group.topics.map((topic) => {
                const count = counts.get(topic.key) ?? 0;
                const growing = count < contentConfig.minReadingsPerTopic;
                return (
                  <li key={topic.key}>
                    <TopicCard
                      topic={topic}
                      locale={locale}
                      status={
                        growing
                          ? t("stillGrowing", { count })
                          : t("readingsCount", { count })
                      }
                      statusTone={growing ? "growing" : "ok"}
                    />
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
