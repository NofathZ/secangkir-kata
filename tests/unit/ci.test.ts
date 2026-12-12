import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(__dirname, "..", "..");
const read = (path: string) => readFileSync(join(root, path), "utf8");
const scripts = Object.keys(JSON.parse(read("package.json")).scripts);
const workflowDir = ".github/workflows";
const workflows = readdirSync(join(root, workflowDir)).map((name) => ({
  name,
  text: read(join(workflowDir, name)),
}));

describe("CI configuration", () => {
  it.each(workflows)("$name only runs npm scripts that exist", ({ text }) => {
    const used = [...text.matchAll(/npm run ([\w:-]+)/g)].map((m) => m[1]);
    for (const script of used) expect(scripts).toContain(script);
  });

  it.each(workflows.filter(({ name }) => name !== "release.yml"))(
    "$name runs on master and staging",
    ({ text }) => {
      expect(text).toMatch(/branches: \[master, staging\]/);
    },
  );

  it("release.yml runs only on master", () => {
    expect(read(join(workflowDir, "release.yml"))).toMatch(/push:\n\s+branches: \[master\]\n/);
  });

  it("CI gates every PR into master on a release version", () => {
    const ci = read(join(workflowDir, "ci.yml"));
    expect(ci).toContain("github.base_ref == 'master'");
    expect(ci).toContain("node scripts/release.ts check");
  });

  it("CI runs every check required before a commit", () => {
    const ci = read(join(workflowDir, "ci.yml"));
    for (const script of ["lint", "typecheck", "test", "build"]) {
      expect(ci).toContain(`npm run ${script}`);
    }
  });

  it("Dependabot opens its PRs against staging, never master", () => {
    const dependabot = read(".github/dependabot.yml");
    const targets = [...dependabot.matchAll(/target-branch: (\S+)/g)].map((m) => m[1]);
    const ecosystems = dependabot.match(/package-ecosystem:/g) ?? [];
    expect(targets).toHaveLength(ecosystems.length);
    expect(new Set(targets)).toEqual(new Set(["staging"]));
  });

  it("workflows and .nvmrc agree on one Node major", () => {
    expect(read(".nvmrc").trim()).toMatch(/^\d+$/);
    for (const { text } of workflows) expect(text).not.toMatch(/node-version: /);
  });
});
