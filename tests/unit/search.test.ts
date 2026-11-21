import { describe, expect, it } from "vitest";
import { loadContent } from "@/lib/data/load";
import { fixtureReadings } from "./fixtures";
import { searchReadings } from "@/lib/search";
import { normalizeText, tokenize } from "@/lib/search/normalize";

const { topics } = loadContent();
const readings = fixtureReadings;

const hasTopic = (results: ReturnType<typeof searchReadings>, key: string) =>
  results.some((result) => result.reading.topicKeys.includes(key));

describe("normalizeText", () => {
  it("lowercases and strips diacritics and punctuation", () => {
    expect(normalizeText("  Patah Hati!  ")).toBe("patah hati");
    expect(normalizeText("Aku nggak bisa move on...")).toBe("aku nggak bisa move on");
  });

  it("removes stopwords when tokenizing", () => {
    expect(tokenize("aku baru putus", "id")).toEqual(["putus"]);
  });
});

describe("searchReadings", () => {
  it("returns nothing for an empty query", () => {
    expect(searchReadings("   ", "id", readings, topics)).toEqual([]);
  });

  it("returns nothing for an unrelated query", () => {
    expect(searchReadings("zzzzz", "id", readings, topics)).toEqual([]);
  });

  it("maps an Indonesian heartbreak query to a relevant reading", () => {
    const results = searchReadings(
      "aku baru putus dan belum bisa move on",
      "id",
      readings,
      topics,
    );
    expect(results.length).toBeGreaterThan(0);
    expect(hasTopic(results, "heartbreak")).toBe(true);
  });

  it("maps an Indonesian career query to a career reading", () => {
    const results = searchReadings("aku gagal dalam pekerjaan", "id", readings, topics);
    expect(hasTopic(results, "career-setback")).toBe(true);
  });

  it("is case-insensitive", () => {
    const lower = searchReadings("patah hati", "id", readings, topics);
    const upper = searchReadings("PATAH HATI", "id", readings, topics);
    expect(upper.map((r) => r.reading.slug)).toEqual(
      lower.map((r) => r.reading.slug),
    );
  });

  it("orders results by descending score", () => {
    const results = searchReadings(
      "aku kehilangan orang yang kucintai",
      "id",
      readings,
      topics,
    );
    const scores = results.map((r) => r.score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
  });
});
