import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const projectRoot = process.cwd();
const sourceRoot = path.join(projectRoot, "src");
const uiRoot = path.join(sourceRoot, "components", "ui");
const allowedHexFile = path.join(sourceRoot, "app", "globals.css");

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectFiles(absolutePath)));
    } else if (/\.(css|ts|tsx)$/.test(entry.name)) {
      files.push(absolutePath);
    }
  }

  return files;
}

const rules = [
  {
    name: "arbitrary typography",
    pattern: /\b(?:text|tracking)-\[[^\]]+\]/g,
    message: "Use a semantic typography token from globals.css.",
  },
  {
    name: "line-height override",
    pattern: /\bleading-(?:\[[^\]]+\]|[^\s"'<>}]+)/g,
    message:
      "Line height belongs to the semantic text role. Do not add a leading-* utility.",
  },
  {
    name: "legacy font",
    pattern: /\bKanit\b|--font-kanit/g,
    message: "Noto Sans Thai is the required global font.",
  },
  {
    name: "font override",
    pattern: /\bfont-(?:serif|mono)\b/g,
    message: "Do not override the required Noto Sans Thai font in application UI.",
  },
];

const files = await collectFiles(sourceRoot);
const failures = [];

for (const file of files) {
  const source = await readFile(file, "utf8");
  const relativePath = path.relative(projectRoot, file).replaceAll("\\", "/");

  for (const rule of rules) {
    for (const match of source.matchAll(rule.pattern)) {
      const line = source.slice(0, match.index).split("\n").length;
      failures.push(`${relativePath}:${line} [${rule.name}] ${rule.message}`);
    }
  }

  if (file !== allowedHexFile) {
    for (const match of source.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
      const line = source.slice(0, match.index).split("\n").length;
      failures.push(
        `${relativePath}:${line} [hardcoded color] Define the color in the Tailwind @theme block.`,
      );
    }
  }

  if (!file.startsWith(uiRoot)) {
    for (const match of source.matchAll(/<(?:a|button|nav)\b/g)) {
      const line = source.slice(0, match.index).split("\n").length;
      failures.push(
        `${relativePath}:${line} [raw interactive UI] Use the approved local shadcn primitive.`,
      );
    }

    for (const match of source.matchAll(/<(?:hr|dialog|input|select|textarea)\b/g)) {
      const line = source.slice(0, match.index).split("\n").length;
      failures.push(
        `${relativePath}:${line} [raw primitive] Use the approved local shadcn primitive.`,
      );
    }

    for (const match of source.matchAll(/from\s+["']@radix-ui\//g)) {
      const line = source.slice(0, match.index).split("\n").length;
      failures.push(
        `${relativePath}:${line} [direct Radix import] Import Radix only inside src/components/ui.`,
      );
    }

    for (const match of source.matchAll(/<Link\b(?=[^>]*\bclassName=)[^>]*>/g)) {
      const line = source.slice(0, match.index).split("\n").length;
      failures.push(
        `${relativePath}:${line} [styled Next Link] Wrap Link with NavigationLink or Button asChild.`,
      );
    }

    for (const match of source.matchAll(/\brole=["']button["']/g)) {
      const line = source.slice(0, match.index).split("\n").length;
      failures.push(
        `${relativePath}:${line} [button role] Use @/components/ui/button.`,
      );
    }
  }
}

const layoutPath = path.join(sourceRoot, "app", "layout.tsx");
const globalsPath = path.join(sourceRoot, "app", "globals.css");
const layoutSource = await readFile(layoutPath, "utf8");
const globalsSource = await readFile(globalsPath, "utf8");

const requiredLineHeightTokens = [
  "--text-caption--line-height: 1.125rem;",
  "--text-label--line-height: 1.3125rem;",
  "--text-body-sm--line-height: 1.5rem;",
  "--text-body--line-height: 1.75rem;",
  "--text-body-lg--line-height: 2rem;",
  "--text-title-sm--line-height: 2rem;",
  "--text-title--line-height: 1.3;",
  "--text-heading--line-height: 1.18;",
  "--text-display--line-height: 1.16;",
  "--text-case-display--line-height: 1.12;",
  "--text-project-number--line-height: 1;",
];

const requiredLargeScreenTokens = [
  "--container-portfolio: 96rem;",
  "@media (min-width: 120rem)",
  "--spacing-page: 5rem;",
  "--spacing-section-sm: 4rem;",
  "--spacing-section: 6rem;",
  "--text-title: 1.75rem;",
  "--text-heading: 3.5rem;",
  "--text-display: 3.75rem;",
  "--text-case-display: 5.25rem;",
  "--text-project-number: 9rem;",
];

if (!layoutSource.includes("Noto_Sans_Thai")) {
  failures.push("src/app/layout.tsx [font policy] Load Noto_Sans_Thai with next/font/google.");
}

if (
  !globalsSource.includes(
    'font-family: var(--font-noto-sans-thai), "Noto Sans Thai", system-ui, sans-serif;',
  )
) {
  failures.push(
    "src/app/globals.css [font policy] The body font-family must force --font-noto-sans-thai.",
  );
}

for (const token of requiredLineHeightTokens) {
  if (!globalsSource.includes(token)) {
    failures.push(
      `src/app/globals.css [line-height policy] Missing or changed required token: ${token}`,
    );
  }
}

for (const token of requiredLargeScreenTokens) {
  if (!globalsSource.includes(token)) {
    failures.push(
      `src/app/globals.css [large-screen policy] Missing or changed required token: ${token}`,
    );
  }
}

if (failures.length > 0) {
  console.error("UI policy check failed:\n");
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`UI policy check passed (${files.length} source files).`);
