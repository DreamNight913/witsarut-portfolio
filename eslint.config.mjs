import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/components/ui/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@radix-ui/*"],
              message:
                "Import Radix only inside src/components/ui. Application code must use the local shadcn primitive.",
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXOpeningElement[name.name='button']",
          message: "Use Button from @/components/ui/button instead of a raw <button>.",
        },
        {
          selector: "JSXOpeningElement[name.name='a']",
          message: "Use NavigationLink or Button asChild instead of a styled raw <a>.",
        },
        {
          selector: "JSXOpeningElement[name.name='nav']",
          message: "Use Navigation from @/components/ui/navigation instead of a raw <nav>.",
        },
        {
          selector: "JSXOpeningElement[name.name='hr']",
          message: "Use Separator from @/components/ui/separator instead of a raw <hr>.",
        },
        {
          selector: "JSXOpeningElement[name.name='dialog']",
          message: "Use an approved shadcn dialog or Sheet primitive instead of a raw <dialog>.",
        },
        {
          selector: "JSXOpeningElement[name.name='input']",
          message: "Create or install the local shadcn Input primitive before using an input.",
        },
        {
          selector: "JSXOpeningElement[name.name='select']",
          message: "Create or install the local shadcn Select primitive before using a select.",
        },
        {
          selector: "JSXOpeningElement[name.name='textarea']",
          message: "Create or install the local shadcn Textarea primitive before using a textarea.",
        },
        {
          selector: "JSXOpeningElement[name.name='Link'] > JSXAttribute[name.name='className']",
          message:
            "Do not style Next Link directly. Wrap it with NavigationLink or Button asChild.",
        },
        {
          selector:
            "JSXOpeningElement > JSXAttribute[name.name='role'][value.value='button']",
          message: "Use the local shadcn Button instead of role=\"button\".",
        },
      ],
    },
  },
  globalIgnores([".next/**", ".vercel/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
