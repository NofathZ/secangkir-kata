import { describe, expect, it } from "vitest";
import { isNewer, parseVersion, releaseErrors, releaseNotes } from "@/scripts/release";

const changelog = `# Changelog

## [Unreleased]

## [0.2.0] - 2026-12-15

### Added

- Dependabot.

## [0.1.0] - 2026-12-01

- First release.
`;

const valid = { version: "0.2.0", lockVersions: ["0.2.0", "0.2.0"], baseVersion: "0.1.0", changelog };

describe("release versioning", () => {
  it("parses only plain X.Y.Z versions", () => {
    expect(parseVersion("1.12.3")).toEqual([1, 12, 3]);
    expect(() => parseVersion("1.2")).toThrow();
    expect(() => parseVersion("v1.2.3")).toThrow();
    expect(() => parseVersion("1.2.3-beta.1")).toThrow();
  });

  it("compares versions numerically, not as text", () => {
    expect(isNewer("0.10.0", "0.9.0")).toBe(true);
    expect(isNewer("1.0.0", "0.99.99")).toBe(true);
    expect(isNewer("0.1.1", "0.1.0")).toBe(true);
    expect(isNewer("0.1.0", "0.1.0")).toBe(false);
    expect(isNewer("0.1.0", "0.2.0")).toBe(false);
  });

  it("extracts one dated changelog section as the release notes", () => {
    expect(releaseNotes(changelog, "0.2.0")).toBe("### Added\n\n- Dependabot.");
    expect(releaseNotes(changelog, "0.1.0")).toBe("- First release.");
    expect(releaseNotes(changelog, "0.3.0")).toBeNull();
    expect(releaseNotes("## [0.2.0]\n\n- undated", "0.2.0")).toBeNull();
    expect(releaseNotes("## [0.2.0] - 2026-12-15\n- x", "0.2.0.0")).toBeNull();
  });

  it("accepts a bumped, consistent, documented release", () => {
    expect(releaseErrors(valid)).toEqual([]);
  });

  it("rejects a release without a version bump", () => {
    expect(releaseErrors({ ...valid, baseVersion: "0.2.0" })).toHaveLength(1);
    expect(releaseErrors({ ...valid, baseVersion: "0.3.0" })).toHaveLength(1);
  });

  it("rejects a lockfile that was not bumped with package.json", () => {
    expect(releaseErrors({ ...valid, lockVersions: ["0.1.0", "0.2.0"] })).toHaveLength(1);
  });

  it("rejects a release with no or an empty changelog section", () => {
    expect(releaseErrors({ ...valid, version: "0.3.0", lockVersions: ["0.3.0"] })).toHaveLength(1);
    expect(releaseErrors({ ...valid, changelog: "## [0.2.0] - 2026-12-15\n\n## [0.1.0] - 2026-12-01\n- x" })).toHaveLength(1);
  });

  it("rejects a version that is not X.Y.Z", () => {
    expect(releaseErrors({ ...valid, version: "0.2" })).toHaveLength(1);
  });
});
