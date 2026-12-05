import fs from "fs"

const srcPath = new URL("../app/carevia.css.bak", import.meta.url)
const destPath = new URL("../app/carevia.css", import.meta.url)
const src = fs.readFileSync(srcPath, "utf8")

const header = `@{import}

/*
  CareVia layout — Tailwind v4 conversion.
  Semantic class names are preserved for page.tsx.
  Uses @layer + design tokens from globals.css.
  Raw CSS kept for Ant Design deep selectors and pseudo-elements.
*/

:root {
  --teal: #167568;
  --teal-dark: #125c53;
  --ink: #25332f;
  --muted: #74817b;
  --line: #e9eeeb;
  --canvas: #f7f8f6;
  --mint: #e7f4ef;
  --gold: #d7a552;
}

@layer base {
  body {
    @apply m-0 bg-canvas font-sans text-ink antialiased;
  }

  button {
    @apply font-sans;
  }
}

@layer components {
`

const footer = `
}
`

let rest = src
  .replace(/@import url\([^)]+\);\s*/u, "")
  .replace(/:root\s*\{[\s\S]*?\}\s*/u, "")
  .replace(/\*\s*\{[\s\S]*?\}\s*/u, "")
  .replace(/body\s*\{[\s\S]*?\}\s*/u, "")
  .replace(/button\s*\{[\s\S]*?\}\s*/u, "")

// Convert max-width media queries to Tailwind-aligned custom breakpoints
rest = rest
  .replace(/@media\s*\(\s*max-width:\s*1100px\s*\)/gu, "@media (max-width: theme(--breakpoint-laptop))")
  .replace(/@media\s*\(\s*max-width:\s*800px\s*\)/gu, "@media (max-width: theme(--breakpoint-tablet))")
  .replace(/@media\s*\(\s*max-width:\s*520px\s*\)/gu, "@media (max-width: 40rem)")

const fontImport =
  "@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&display=swap');\n\n"

const out = fontImport + header.replace("@{import}\n\n", "") + rest.trim() + footer
fs.writeFileSync(destPath, out)
console.log("Wrote", destPath.pathname, "lines:", out.split("\n").length)
