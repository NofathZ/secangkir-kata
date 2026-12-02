import { loadContent } from "./load";
import type { Reading, Topic } from "@/lib/domain/types";

export async function getTopics(): Promise<Topic[]> {
  const { topics } = loadContent();
  return [...topics].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getFeaturedTopics(limit = 6): Promise<Topic[]> {
  const all = await getTopics();
  return all.slice(0, limit);
}

export async function getTopicByKey(key: string): Promise<Topic | undefined> {
  return loadContent().topics.find((topic) => topic.key === key);
}

export async function getReadings(): Promise<Reading[]> {
  return loadContent().readings;
}

export async function getReadingBySlug(slug: string): Promise<Reading | undefined> {
  return loadContent().readings.find((reading) => reading.slug === slug);
}

export async function getRelatedReadings(
  reading: Reading,
  limit = 2,
): Promise<Reading[]> {
  return loadContent()
    .readings.filter((other) => other.slug !== reading.slug)
    .map((other) => ({
      other,
      shared: other.topicKeys.filter((key) => reading.topicKeys.includes(key)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort(
      (a, b) =>
        b.shared - a.shared || b.other.relevanceWeight - a.other.relevanceWeight,
    )
    .slice(0, limit)
    .map(({ other }) => other);
}

export async function getReadingsByTopic(topicKey: string): Promise<Reading[]> {
  return loadContent().readings.filter((reading) => reading.topicKeys.includes(topicKey));
}
