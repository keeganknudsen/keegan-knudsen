import { defineConfig, globalIgnores } from "eslint/config"
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

// Each message tells the reader how to fix the problem, because agents act on lint output directly.

const effectMessage =
  "Don't sync or derive state in an effect. Fetch data in a server component, compute derived values during render, and handle user actions in event handlers. Only for subscribing to the browser (canvas, observers, window listeners) add `// eslint-disable-next-line no-restricted-syntax -- <why an effect is the only option>`."

const radixImports = {
  group: ["@radix-ui/*", "radix-ui"],
  message:
    "This project's shadcn/ui is built on Base UI, not Radix. Add the component with `npx shadcn add <name>` and import it from @/components/ui.",
}

const baseUiImports = {
  group: ["@base-ui/react", "@base-ui/react/*"],
  message:
    "Import the shadcn wrapper from @/components/ui instead of Base UI directly. If it doesn't exist yet, run `npx shadcn add <name>`.",
}

const classNamePatterns = [
  [
    String.raw`\b(bg-(linear|radial|conic|gradient)-|bg-clip-text|drop-shadow|shadow-\[)`,
    "No gradients, gradient text or glows (design guardrail). Use a flat token color like bg-primary or text-primary. The night-skiing glow exception only covers the canvas in components/ski-slope.tsx.",
  ],
  [
    String.raw`\b(bg|text|border|ring|outline|fill|stroke|decoration|divide|from|via|to|shadow|accent|caret|placeholder)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d|-\[#`,
    "The site has one accent color. Use theme tokens (text-primary, text-muted-foreground, bg-card, border-border) instead of Tailwind palette colors or hex values. New colors go in app/globals.css.",
  ],
  [
    String.raw`(^|[\s:])-?(p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y|inset|inset-x|inset-y|top|right|bottom|left)-\[`,
    "Use a step from Tailwind's spacing scale (for example p-4, mt-6, gap-2) instead of an arbitrary value, so spacing stays consistent.",
  ],
  [
    String.raw`\buppercase\b.*\btracking-|\btracking-\S+.*\buppercase\b`,
    "Uppercase letter-spaced labels are on the spec's Avoid list. Use normal case; set hierarchy with size or weight.",
  ],
]

const anySyntax = {
  selector: "TSAnyKeyword",
  message:
    "Don't use `any`. Write the real type, or use `unknown` and narrow it with a type guard.",
}

const classNameSyntax = classNamePatterns.flatMap(([pattern, message]) => [
  { selector: `Literal[value=/${pattern}/]`, message },
  { selector: `TemplateElement[value.raw=/${pattern}/]`, message },
])

// Matches `import { useEffect }` and `React.useEffect` alike.
const effectSyntax = {
  selector:
    ":matches(ImportSpecifier[imported.name=/^use(Layout)?Effect$/], MemberExpression[object.name='React'][property.name=/^use(Layout)?Effect$/])",
  message: effectMessage,
}

const styleSyntax = {
  selector: "JSXAttribute[name.name='style']",
  message:
    "Use Tailwind classes instead of an inline style object. Only ImageResponse files (app/icon.tsx, app/opengraph-image.tsx) need style.",
}

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  comments.recommended,
  { linterOptions: { reportUnusedDisableDirectives: "error" } },
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      // Replaced by anySyntax below, whose message says how to fix it.
      "@typescript-eslint/no-explicit-any": "off",
      "@eslint-community/eslint-comments/require-description": [
        "error",
        { ignore: [] },
      ],
      "no-restricted-imports": [
        "error",
        { patterns: [radixImports, baseUiImports] },
      ],
      "no-restricted-syntax": [
        "error",
        effectSyntax,
        anySyntax,
        styleSyntax,
        ...classNameSyntax,
      ],
    },
  },
  {
    // shadcn's generated wrappers are the one place allowed to use Base UI and arbitrary values.
    files: ["components/ui/**"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [radixImports] }],
      "no-restricted-syntax": ["error", effectSyntax, anySyntax, styleSyntax],
    },
  },
  {
    // ImageResponse renders with Satori, which only understands inline styles.
    files: ["app/icon.tsx", "app/opengraph-image.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        effectSyntax,
        anySyntax,
        ...classNameSyntax,
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "test-results/**",
    "playwright-report/**",
  ]),
])
