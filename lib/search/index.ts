import { searchConfig } from "@/lib/config/search";
import type { Locale, Reading, SearchResult, Topic } from "@/lib/domain/types";
import { mapIntentToTopics, topicsFromLabels } from "./intent";
import { normalizeText, tokenize } from "./normalize";

function readingSearchText(reading: Reading, locale: Locale): string {
  const translation = reading.translations[locale];
  return normalizeText(
    [
      translation.title,
      translation.summary,
      translation.reflection,
      translation.whyRelevant,
      reading.book.title,
      reading.book.author,
    ].join(" "),
  );
}

function fuzzyScore(query: string, text: string): number {
  if (!query) return 0;
  if (text.includes(query)) return 1;
  const queryTokens = query.split(" ").filter(Boolean);
  if (queryTokens.length === 0) return 0;
  const words = new Set(text.split(" ").filter(Boolean));
  let hits = 0;
  for (const token of queryTokens) {
    if (words.has(token)) {
      hits += 1;
    } else if (
      token.length > 3 &&
      [...words].some((word) => word.length > 3 && word.includes(token))
    ) {
      hits += 0.5;
    }
  }
  return Math.min(1, hits / queryTokens.length);
}

function resolveTopicKeys(
  query: string,
  locale: Locale,
  topics: Topic[],
): string[] {
  return [
    ...new Set([
      ...mapIntentToTopics(query, locale),
      ...topicsFromLabels(query, locale, topics),
    ]),
  ];
}

export function searchReadings(
  query: string,
  locale: Locale,
  readings: Reading[],
  topics: Topic[],
): SearchResult[] {
  const trimmed = query.slice(0, searchConfig.maxQueryLength).trim();
  if (!trimmed) return [];

  const normalized = normalizeText(trimmed);
  const tokens = tokenize(trimmed, locale);
  const intentKeys = resolveTopicKeys(trimmed, locale, topics);
  const { weights } = searchConfig;

  const results: SearchResult[] = [];

  for (const reading of readings) {
    const text = readingSearchText(reading, locale);

    const fullText =
      tokens.length > 0
        ? tokens.filter((token) => text.includes(token)).length / tokens.length
        : 0;

    const fuzzy = fuzzyScore(normalized, text);

    const matchedTopicKeys = reading.topicKeys.filter((key) =>
      intentKeys.includes(key),
    );
    const topic =
      intentKeys.length > 0 ? matchedTopicKeys.length / intentKeys.length : 0;

    if (fullText === 0 && fuzzy === 0 && topic === 0) continue;

    const editorial = reading.relevanceWeight / 100;

    const score =
      weights.fullText * fullText +
      weights.fuzzy * fuzzy +
      weights.topic * topic +
      weights.editorial * editorial;

    results.push({ reading, score, matchedTopicKeys });
  }

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, searchConfig.maxResults);
}
