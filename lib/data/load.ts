import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { validateContent } from "@/lib/validation/content";
import type { Reading, Topic } from "@/lib/domain/types";

const contentDir = path.join(process.cwd(), "content");

function readJson(file: string): unknown {
  return JSON.parse(readFileSync(path.join(contentDir, file), "utf8"));
}

export function readRawContent() {
  const readingsDir = path.join(contentDir, "readings");
  const readingFiles = existsSync(readingsDir)
    ? readdirSync(readingsDir)
        .filter((file) => file.endsWith(".json"))
        .sort()
    : [];

  return {
    topics: readJson("topics.json"),
    books: readJson("books.json"),
    readings: readingFiles.map((file) => readJson(path.join("readings", file))),
  };
}

let cache: { topics: Topic[]; readings: Reading[] } | undefined;

export function loadContent(): { topics: Topic[]; readings: Reading[] } {
  if (cache) return cache;

  const bundle = validateContent(readRawContent());
  const booksBySlug = new Map(bundle.books.map((book) => [book.slug, book]));

  cache = {
    topics: bundle.topics,
    readings: bundle.readings.map(({ bookSlug, ...reading }) => ({
      ...reading,
      book: booksBySlug.get(bookSlug)!,
    })),
  };
  return cache;
}
