export const searchConfig = {
  maxQueryLength: 200,
  maxResults: 20,
  weights: {
    fullText: 1,
    fuzzy: 0.6,
    topic: 2.2,
    editorial: 1.5,
  },
} as const;
