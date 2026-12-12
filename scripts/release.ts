import { readFileSync } from "node:fs";

type Version = [number, number, number];

export function parseVersion(value: string): Version {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(value);
  if (!match) throw new Error(`"${value}" is not a plain X.Y.Z version`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

export function isNewer(candidate: string, base: string): boolean {
  const a = parseVersion(candidate);
  const b = parseVersion(base);
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return false;
}

const escape = (value: string) => value.replace(/\./g, "\\.");

export function releaseNotes(changelog: string, version: string): string | null {
  const heading = new RegExp(`^## \\[${escape(version)}\\] - \\d{4}-\\d{2}-\\d{2}$`, "m");
  const start = heading.exec(changelog);
  if (!start) return null;
  const body = changelog.slice(start.index + start[0].length);
  const next = body.search(/^## /m);
  return (next === -1 ? body : body.slice(0, next)).trim();
}

export interface ReleaseInput {
  version: string;
  lockVersions: string[];
  baseVersion: string;
  changelog: string;
}

export function releaseErrors({ version, lockVersions, baseVersion, changelog }: ReleaseInput): string[] {
  const errors: string[] = [];
  try {
    parseVersion(version);
  } catch (error) {
    return [`package.json: ${(error as Error).message}`];
  }
  if (!isNewer(version, baseVersion)) {
    errors.push(`package.json version ${version} must be higher than ${baseVersion} on the base branch`);
  }
  for (const lockVersion of lockVersions) {
    if (lockVersion !== version) {
      errors.push(`package-lock.json says ${lockVersion}, package.json says ${version}`);
    }
  }
  const notes = releaseNotes(changelog, version);
  if (notes === null) {
    errors.push(`CHANGELOG.md has no "## [${version}] - YYYY-MM-DD" section`);
  } else if (notes === "") {
    errors.push(`CHANGELOG.md section ${version} is empty`);
  }
  return errors;
}

const readJson = (path: string) => JSON.parse(readFileSync(path, "utf8"));

function main([command, arg]: string[]): number {
  const pkg = readJson("package.json");
  if (command === "version") {
    console.log(pkg.version);
    return 0;
  }
  if (command === "notes") {
    const notes = releaseNotes(readFileSync("CHANGELOG.md", "utf8"), pkg.version);
    if (!notes) {
      console.error(`No CHANGELOG.md section for ${pkg.version}`);
      return 1;
    }
    console.log(notes);
    return 0;
  }
  if (command === "check" && arg) {
    const lock = readJson("package-lock.json");
    const errors = releaseErrors({
      version: pkg.version,
      lockVersions: [lock.version, lock.packages?.[""]?.version],
      baseVersion: readJson(arg).version,
      changelog: readFileSync("CHANGELOG.md", "utf8"),
    });
    for (const error of errors) console.error(`::error::${error}`);
    if (errors.length === 0) console.log(`Release ${pkg.version} is ready`);
    return errors.length === 0 ? 0 : 1;
  }
  console.error("Usage: node scripts/release.ts version | notes | check <base-package.json>");
  return 1;
}

if (import.meta.url === `file://${process.argv[1]}`) process.exitCode = main(process.argv.slice(2));
