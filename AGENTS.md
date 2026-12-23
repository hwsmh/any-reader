# AGENTS.md

## OVERVIEW
Multi-platform reader application. TypeScript + Vue 3 + pnpm monorepo.
Rule-based content aggregation for novels, manga, video. Supports TXT/EPUB local files.

## STRUCTURE
packages/
├── core/        # Rule parser engine (XPath/JSONPath/CSS/Regexp/JS)
├── rule-utils/  # Rule conversion utilities
├── epub/        # EPUB parsing
├── shared/      # Cross-platform services + decorators
├── web/         # Vue 3 frontend (Electron/VSCode/Browser)
├── server/      # Koa backend API
├── cli/         # CLI tool
├── vscode/      # VSCode extension
├── utools/      # uTools plugin
├── rubick/      # Rubick plugin
└── legado/      # Legacy compatibility
docs/            # VitePress documentation

## WHERE TO LOOK
| Task | Location |
|------|----------|
| Rule parsing logic | packages/core/src/analyzer/ |
| Rule DSL definition | packages/rule-utils/src/rule.ts |
| API endpoints | packages/server/src/ + packages/shared/src/controller/ |
| Vue components | packages/web/src/pages/ + packages/web/src/components/ |
| Test patterns | packages/core/__test__/analyzer.ts |
| Decorators | packages/shared/src/decorators/ |
| CI/CD | .github/workflows/ |

## CODE MAP
- AnalyzerManager: packages/core/src/analyzer/AnalyzerManager.ts
- Rule interface: packages/rule-utils/src/rule.ts
- Controller decorators: packages/shared/src/decorators/controller.ts
- Main Vue app: packages/web/src/App.vue
- Server entry: packages/server/src/run.ts

## CONVENTIONS
- Test dir: `__test__/` (double underscore)
- Package scope: `@any-reader/*`
- ESLint: single-word components OK, v-html OK
- Prettier: 150 width, single quotes, no trailing comma
- Platform env: `VITE_APP_PLATFORM` (electron/vscode/browser/utools)

## ANTI-PATTERNS
- Don't modify packages/legado/ directly (compat layer)
- Don't run sqlite3 rebuild on non-Electron builds
- Don't use default exports in packages/core/
- Avoid direct DOM manipulation in Vue components

## UNIQUE STYLES
- Rule DSL: @css:, @json:, @xpath:, @regexp:, @js:, @filter:, @replace:, @web:
- Shared test: runTest() exported from __test__/ for dual testing
- Decorator routing: @Controller, @Get, @Post in shared/src/decorators/

## COMMANDS
- pnpm web:server     # Web dev server
- pnpm server         # Backend dev
- pnpm electron:server # Electron dev
- pnpm vscode:dev     # VSCode plugin dev
- pnpm run build      # Core libs build
- pnpm test           # Vitest tests
- pnpm lint           # ESLint check

## NOTES
- Version: 1.11.12 (synced across all packages)
- License: GPL3
- Author: aooiuu <aooiu@qq.com>
- pnpm version: 9.4.0
- Node: >=20 recommended
