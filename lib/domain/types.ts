import type { Locale } from "./locale";

export type { Locale } from "./locale";

export type TopicType = "situation" | "emotion" | "theme" | "life_stage";

export type RightsStatus =
  | "public_domain"
  | "licensed"
  | "fair_use_excerpt"
  | "original_interpretation";

export type ReadingType = "quote" | "summary" | "reflection" | "interpretation";

export type Localized<T> = Record<Locale, T>;

export type TopicTranslation = {
  label: string;
  description?: string;
};

export type Topic = {
  key: string;
  type: TopicType;
  translations: Localized<TopicTranslation>;
  sortOrder: number;
};

export type Book = {
  slug: string;
  title: string;
  author: string;
  originalLanguage: string;
  firstPublishedYear?: number;
  obtainUrl?: string;
};

export type ReadingTranslation = {
  title: string;
  summary: string;
  reflection: string;
  whyRelevant: string;
};

export type Reading = {
  slug: string;
  type: ReadingType;
  rightsStatus: RightsStatus;
  relevanceWeight: number;
  book: Book;
  topicKeys: string[];
  translations: Localized<ReadingTranslation>;
};

export type SearchResult = {
  reading: Reading;
  score: number;
  matchedTopicKeys: string[];
};
