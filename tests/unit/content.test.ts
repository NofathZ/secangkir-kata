import { describe, expect, it } from "vitest";
import { readRawContent } from "@/lib/data/load";
import { coverageWarnings, validateContent } from "@/lib/validation/content";
import { fixtureReadingFile } from "./fixtures";

describe("content", () => {
  const raw = readRawContent();

  it("passes schema and referential validation", () => {
    expect(() => validateContent(raw)).not.toThrow();
  });

  it("accepts a valid reading that points at a real book and topic", () => {
    const valid = { ...raw, readings: [fixtureReadingFile] };
    expect(validateContent(valid).readings).toHaveLength(1);
  });

  it("reports topics below the coverage target", () => {
    const warnings = coverageWarnings(validateContent(raw));
    for (const warning of warnings) console.warn(`[content] ${warning}`);
    expect(Array.isArray(warnings)).toBe(true);
  });

  it("rejects a reading that points at an unknown topic or book", () => {
    const broken = {
      ...raw,
      readings: [{ ...fixtureReadingFile, bookSlug: "nope", topicKeys: ["nope"] }],
    };
    expect(() => validateContent(broken)).toThrow(/unknown book[\s\S]*unknown topic/);
  });
});
