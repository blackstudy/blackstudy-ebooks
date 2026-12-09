#!/usr/bin/env node
/**
 * Markdown tripwire for project-authored files.
 *
 * Checks: one H1, no tabs, no trailing whitespace, final newline, and relative
 * links that resolve. Vendored skills and the research archive are excluded:
 * they keep their upstream/raw formatting.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const root = process.cwd();
const skipDirs = new Set([
  "node_modules",
  ".git",
  ".next",
  ".open-next",
  ".wrangler",
  "docs/research",
]);

const files = [];
function walk(path) {
  let info;
  try {
    info = statSync(path);
  } catch {
    return;
  }
  const rel = relative(root, path).replace(/\\/g, "/");
  if (info.isDirectory()) {
    // Vendored skills keep their upstream formatting; only the project index
    // and the project-authored UI skill are checked.
    if (rel === "skills") {
      for (const entry of readdirSync(path)) {
        if (entry === "README.md" || entry === "ebook-ui") {
          walk(join(path, entry));
        }
      }
      return;
    }
    if (rel.startsWith("skills/") || skipDirs.has(rel)) return;
    for (const entry of readdirSync(path)) walk(join(path, entry));
    return;
  }
  if (path.endsWith(".md")) files.push(path);
}
walk(join(root, "README.md"));
walk(join(root, "AGENTS.md"));
walk(join(root, "CONTRIBUTING.md"));
walk(join(root, "SECURITY.md"));
walk(join(root, "docs"));
walk(join(root, "skills"));
walk(join(root, ".github"));

const failures = [];
const linkPattern = /\[[^\]]*\]\(([^)]+)\)/g;

for (const file of files) {
  const rel = relative(root, file).replace(/\\/g, "/");
  const text = readFileSync(file, "utf8");
  // Fenced examples are content, not structure: a doc that teaches Markdown
  // contains headings and links that must not be counted as its own.
  const body = text.replace(/```[\s\S]*?```/g, "");

  if ((body.match(/^# /gm) ?? []).length !== 1) {
    failures.push(`${rel}: expected exactly one H1`);
  }
  if (text.includes("\t")) {
    failures.push(`${rel}: contains a tab`);
  }
  if (!text.endsWith("\n")) {
    failures.push(`${rel}: missing final newline`);
  }
  if (/[ \t]+$/m.test(text)) {
    failures.push(`${rel}: trailing whitespace`);
  }

  for (const match of body.matchAll(linkPattern)) {
    const target = match[1].trim();
    if (
      target.startsWith("http://") ||
      target.startsWith("https://") ||
      target.startsWith("mailto:") ||
      target.startsWith("#") ||
      target.startsWith("<")
    ) {
      continue;
    }
    const path = target.split("#")[0].split("?")[0];
    if (!path) continue;
    const resolved = resolve(dirname(file), path);
    if (!existsSync(resolved)) {
      failures.push(`${rel}: missing link target ${target}`);
    }
  }
}

console.log(`docs-check: ${files.length} files checked`);
for (const failure of failures) console.error(`FAIL  ${failure}`);
if (failures.length) {
  console.error(`docs-check: ${failures.length} issue(s)`);
  process.exit(1);
}
console.log("docs-check: passed");
