import { readings } from "@/mock/readings";
import { topics } from "@/mock/topics";
import type { Reading, Topic } from "@/lib/domain/types";

export async function getTopics(): Promise<Topic[]> {
  return [...topics].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getFeaturedTopics(limit = 6): Promise<Topic[]> {
  const all = await getTopics();
  return all.slice(0, limit);
}

export async function getTopicByKey(key: string): Promise<Topic | undefined> {
  return topics.find((topic) => topic.key === key);
}

export async function getReadings(): Promise<Reading[]> {
  return readings;
}

export async function getReadingBySlug(slug: string): Promise<Reading | undefined> {
  return readings.find((reading) => reading.slug === slug);
}

export async function getReadingsByTopic(topicKey: string): Promise<Reading[]> {
  return readings.filter((reading) => reading.topicKeys.includes(topicKey));
}
