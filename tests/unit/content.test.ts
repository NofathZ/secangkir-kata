import { describe, expect, it } from "vitest";
import { readRawContent } from "@/lib/data/load";
import { coverageWarnings, validateContent } from "@/lib/validation/content";

describe("content", () => {
  const raw = readRawContent();

  it("passes schema and referential validation", () => {
    expect(() => validateContent(raw)).not.toThrow();
  });

  it("reports topics below the coverage target", () => {
    const warnings = coverageWarnings(validateContent(raw));
    for (const warning of warnings) console.warn(`[content] ${warning}`);
    expect(Array.isArray(warnings)).toBe(true);
  });

  it("rejects a reading that points at an unknown topic or book", () => {
    const [reading] = raw.readings as Record<string, unknown>[];
    const broken = { ...raw, readings: [{ ...reading, bookSlug: "nope", topicKeys: ["nope"] }] };
    expect(() => validateContent(broken)).toThrow(/unknown book[\s\S]*unknown topic/);
  });
});
