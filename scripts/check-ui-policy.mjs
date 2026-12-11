import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const projectRoot = process.cwd();
const sourceRoot = path.join(projectRoot, "src");
const uiRoot = path.join(sourceRoot, "components", "ui");
const allowedHexFile = path.join(sourceRoot, "app", "globals.css");
const componentsConfig = path.join(projectRoot, "components.json");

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
    name: "raw font size",
    pattern: /\btext-(?:xs|sm|base|lg|xl|[2-9]xl)\b/g,
    message: "Use a semantic text role such as text-body, text-label, or text-heading.",
  },
  {
    name: "unapproved tracking",
    pattern: /\btracking-(?!(?:eyebrow|brand)\b)[^\s"'<>}]+/g,
    message: "Only tracking-eyebrow and tracking-brand are approved, for fixed Latin text.",
  },
  {
    name: "line-height override",
    pattern: /\bleading-(?:\[[^\]]+\]|[^\s"'<>}]+)/g,
    message:
      "Line height belongs to the semantic text role. Do not add a leading-* utility.",
  },
  {
    name: "arbitrary spacing",
    pattern: /\b(?:m[trblxy]?|p[trblxy]?|gap(?:-[xy])?|space-[xy])-\[[^\]]+\]/g,
    message: "Use a named --spacing-* token from globals.css.",
  },
  {
    name: "numeric spacing",
    pattern: /(?:^|[:\s"'])(?:m[trblxy]?|p[trblxy]?|gap(?:-[xy])?|space-[xy])-(?!0\b)(?:\d+(?:\.5)?)(?=\s|["'`}])/g,
    message:
      "Use purpose-named spacing such as control, content, component, cluster, block, or section.",
  },
  {
    name: "inline style",
    pattern: /\bstyle\s*=\s*\{\{/g,
    message: "Application styling must use Tailwind utilities and theme tokens.",
  },
  {
    name: "CSS module",
    pattern: /\.module\.css["']/g,
    message: "Component CSS modules are prohibited; use Tailwind utilities.",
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
  {
    name: "palette color",
    pattern: /\b(?:bg|text|border|ring)-(?:black|white|slate|gray|zinc|neutral|stone)(?:-|\/|\b)/g,
    message: "Use a shadcn semantic color token such as background, foreground, primary, or border.",
  },
  {
    name: "legacy editorial color",
    pattern: /\b(?:bg|text|border|ring)-(?:ink|ink-soft|paper|paper-strong|portfolio-white|muted-strong|muted-dark|line|line-dark)(?:\/|\b)/g,
    message: "Use the shadcn semantic surface/foreground token pair.",
  },
];

const files = await collectFiles(sourceRoot);
const failures = [];

for (const file of files) {
  if (file.endsWith(".css") && file !== allowedHexFile) {
    failures.push(
      `${path.relative(projectRoot, file).replaceAll("\\", "/")} [stylesheet policy] Keep application styling in Tailwind utilities and globals.css tokens.`,
    );
  }
}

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

const documentPath = path.join(sourceRoot, "components", "portfolio-document.tsx");
const globalsPath = path.join(sourceRoot, "app", "globals.css");
const documentSource = await readFile(documentPath, "utf8");
for (const [locale, parts] of [["th", ["(thai)"]], ["en", ["(english)", "en"]]]) {
  const localeLayout = await readFile(path.join(sourceRoot, "app", ...parts, "layout.tsx"), "utf8");
  if (!localeLayout.includes(`<PortfolioDocument locale="${locale}">`)) {
    failures.push(`Locale layout ${locale} must use the shared PortfolioDocument.`);
  }
}
const globalsSource = await readFile(globalsPath, "utf8");
const componentsSource = await readFile(componentsConfig, "utf8");

const requiredLineHeightTokens = [
  "--text-caption--line-height: 1.5;",
  "--text-label--line-height: 1.5;",
  "--text-body-sm--line-height: 1.65;",
  "--text-body--line-height: 1.7;",
  "--text-body-lg--line-height: 1.7;",
  "--text-title-sm--line-height: 1.5;",
  "--text-title--line-height: 1.3;",
  "--text-heading--line-height: 1.2;",
  "--text-display--line-height: 1.15;",
  "--text-case-display--line-height: 1.15;",
  "--text-project-number--line-height: 1;",
];

const requiredSpacingTokens = [
  "--spacing-micro: 0.25rem;",
  "--spacing-control: 0.5rem;",
  "--spacing-inline: 0.75rem;",
  "--spacing-content: 1rem;",
  "--spacing-element: 1.25rem;",
  "--spacing-icon: 1.25rem;",
  "--spacing-component: 1.5rem;",
  "--spacing-row: 1.75rem;",
  "--spacing-group: 2rem;",
  "--spacing-cluster: 2.5rem;",
  "--spacing-target: 2.75rem;",
  "--spacing-block: 3rem;",
  "--spacing-control-lg: 3.5rem;",
  "--spacing-region: 4rem;",
];

const requiredShadcnTokens = [
  "--background:",
  "--foreground:",
  "--card:",
  "--card-foreground:",
  "--primary:",
  "--primary-foreground:",
  "--secondary:",
  "--secondary-foreground:",
  "--muted:",
  "--muted-foreground:",
  "--accent:",
  "--accent-foreground:",
  "--border:",
  "--ring:",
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

if (/\b(?:Anton|Plus_Jakarta_Sans)\b/.test(documentSource) || /--font-(?:anton|jakarta)\b/.test(globalsSource)) {
  failures.push("Portfolio typography must use Noto Sans Thai for both locales.");
}

if (!documentSource.includes("Noto_Sans_Thai")) {
  failures.push("src/components/portfolio-document.tsx [font policy] Load Noto_Sans_Thai with next/font/google.");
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

for (const token of requiredSpacingTokens) {
  if (!globalsSource.includes(token)) {
    failures.push(
      `src/app/globals.css [spacing policy] Missing or changed required token: ${token}`,
    );
  }
}

for (const token of requiredShadcnTokens) {
  if (!globalsSource.includes(token)) {
    failures.push(
      `src/app/globals.css [shadcn theme] Missing semantic token: ${token}`,
    );
  }
}

if (!componentsSource.includes('"cssVariables": true')) {
  failures.push(
    "components.json [shadcn theme] tailwind.cssVariables must remain true.",
  );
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
