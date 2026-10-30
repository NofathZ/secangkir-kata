import { z } from "zod";
import { contentConfig } from "@/lib/config/content";
import type { Book, ReadingTranslation, Topic, TopicTranslation } from "@/lib/domain/types";

const topicTranslationSchema: z.ZodType<TopicTranslation> = z.object({
  label: z.string().min(1),
  description: z.string().min(1).optional(),
});

const readingTranslationSchema: z.ZodType<ReadingTranslation> = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  reflection: z.string().min(1),
  whyRelevant: z.string().min(1),
});

export const topicSchema: z.ZodType<Topic> = z.object({
  key: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  type: z.enum(["situation", "emotion", "theme", "life_stage"]),
  sortOrder: z.number().int(),
  translations: z.object({ en: topicTranslationSchema, id: topicTranslationSchema }),
});

export const bookSchema: z.ZodType<Book> = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: z.string().min(1),
  author: z.string().min(1),
  originalLanguage: z.string().min(2),
  firstPublishedYear: z.number().int().optional(),
  obtainUrl: z.url().optional(),
});

export const readingFileSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  bookSlug: z.string().min(1),
  type: z.enum(["quote", "summary", "reflection", "interpretation"]),
  rightsStatus: z.enum([
    "public_domain",
    "licensed",
    "fair_use_excerpt",
    "original_interpretation",
  ]),
  relevanceWeight: z.number().min(0).max(100),
  topicKeys: z.array(z.string().min(1)).min(1),
  translations: z.object({ en: readingTranslationSchema, id: readingTranslationSchema }),
});

export type ReadingFile = z.infer<typeof readingFileSchema>;

export type ContentBundle = {
  topics: Topic[];
  books: Book[];
  readings: ReadingFile[];
};

function duplicates(values: string[]): string[] {
  return values.filter((value, index) => values.indexOf(value) !== index);
}

export function validateContent(raw: {
  topics: unknown;
  books: unknown;
  readings: unknown[];
}): ContentBundle {
  const topics = z.array(topicSchema).parse(raw.topics);
  const books = z.array(bookSchema).parse(raw.books);
  const readings = raw.readings.map((entry) => readingFileSchema.parse(entry));

  const errors: string[] = [];
  const topicKeys = new Set(topics.map((topic) => topic.key));
  const bookSlugs = new Set(books.map((book) => book.slug));

  for (const key of duplicates(topics.map((topic) => topic.key))) {
    errors.push(`duplicate topic key: ${key}`);
  }
  for (const slug of duplicates(books.map((book) => book.slug))) {
    errors.push(`duplicate book slug: ${slug}`);
  }
  for (const slug of duplicates(readings.map((reading) => reading.slug))) {
    errors.push(`duplicate reading slug: ${slug}`);
  }
  for (const reading of readings) {
    if (!bookSlugs.has(reading.bookSlug)) {
      errors.push(`${reading.slug}: unknown book "${reading.bookSlug}"`);
    }
    for (const key of reading.topicKeys) {
      if (!topicKeys.has(key)) errors.push(`${reading.slug}: unknown topic "${key}"`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Invalid content:\n${errors.map((error) => `- ${error}`).join("\n")}`);
  }

  return { topics, books, readings };
}

export function coverageWarnings(
  bundle: ContentBundle,
  minPerTopic: number = contentConfig.minReadingsPerTopic,
): string[] {
  return bundle.topics
    .map((topic) => ({
      key: topic.key,
      count: bundle.readings.filter((reading) => reading.topicKeys.includes(topic.key)).length,
    }))
    .filter(({ count }) => count < minPerTopic)
    .map(({ key, count }) => `topic "${key}" has ${count} reading(s), wants ${minPerTopic}`);
}
