# init-deep AGENTS.md 生成计划

**Created**: 2026-03-30
**Author**: Atlas
**Project**: any-reader

## 目标

将 `/init-deep` 命令生成的 AGENTS.md 内容实际写入项目目录。

## 背景

`/init-deep` 已完成深度分析并生成了 5 个 AGENTS.md 文件的内容，但由于 Prometheus 系统限制（只能写入 `.sisyphus/*.md` 文件），内容未实际写入项目目录。

## 待办任务

### T1: 创建根目录 AGENTS.md
- [x] 在 `D:/anyreader/AGENTS.md` 写入根目录概览文件 (72行)
- [x] 验证文件创建成功
- [x] 检查内容格式正确

### T2: 创建 packages/core AGENTS.md
- [x] 在 `D:/anyreader/packages/core/AGENTS.md` 写入核心库文档 (36行)
- [x] 验证文件创建成功

### T3: 创建 packages/shared AGENTS.md
- [x] 在 `D:/anyreader/packages/shared/AGENTS.md` 写入共享服务层文档 (31行)
- [x] 验证文件创建成功

### T4: 创建 packages/web AGENTS.md
- [x] 在 `D:/anyreader/packages/web/AGENTS.md` 写入前端应用文档 (31行)
- [x] 验证文件创建成功

### T5: 创建 packages/legado AGENTS.md
- [x] 在 `D:/anyreader/packages/legado/AGENTS.md` 写入兼容库文档 (21行)
- [x] 验证文件创建成功

## 文件内容

### 根目录 AGENTS.md 内容

```markdown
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
```

### packages/core AGENTS.md 内容

```markdown
# @any-reader/core

## OVERVIEW
规则解析核心库，提供 XPath、JSONPath、CSS 选择器、正则、JS 脚本等多种解析器的组合执行能力。

## WHERE TO LOOK
- 入口: src/index.ts (Node), src/browser/index.ts (Browser)
- 解析器工厂: src/analyzer/AnalyzerManager.ts - 管理所有解析器，支持规则链式组合
- 规则执行器: src/analyzer/RuleManager.ts - 实现搜索/章节/内容/发现四大接口
- 基础解析器: src/analyzer/Analyzer.ts - 所有解析器的抽象基类
- JS 引擎: src/sandbox/JSEngine.ts (基类), src/analyzer/JSEngine.ts (Node 实现)
- 异常定义: src/exception/ - AnalyzerException, FetchException, JsVmException

## KEY SYMBOLS
- createRuleManager(rule, analyzerManager?) - 创建规则管理器
- createAnalyzerManager(options?) - 创建解析器管理器
- AnalyzerManager.getElements/getString/getStringList - 核心解析方法
- RuleManager.search/getChapter/getContent/discover - 规则执行方法
- AnalyzerXPath/AnalyzerJSONPath/AnalyzerJS/AnalyzerHtml - 具体解析器实现

## DSL PREFIXES
- @css: 或无前缀 - CSS 选择器 (AnalyzerHtml)
- @json: 或 $ - JSONPath (AnalyzerJSONPath)
- @xpath: 或 / - XPath (AnalyzerXPath)
- @regexp: / @regex: / : - 正则表达式
- @js: - JavaScript 脚本
- @filter: - 过滤器
- @replace: - 替换器
- @web: / @webview: - Web 浏览器

## NOTES
- 规则支持链式组合，如 `$.data@css:.title@text`
- 规则支持 `&&` (合并) 和 `||` (短路或) 操作符
- 规则支持 `##` 后缀进行正则替换
- 规则支持 `{{}}` 插值语法
- 测试共享模式: __test__/analyzer.ts 被 unit/ 和 browser/ 共同引用
```

### packages/shared AGENTS.md 内容

```markdown
# @any-reader/shared

## OVERVIEW
共享服务层，提供数据库(TypeORM)、API 控制器、TTS 语音、本地书籍解析(TXT/EPUB)、WebSocket 支持。

## WHERE TO LOOK
| 功能 | 文件路径 |
|------|----------|
| 应用入口 | `src/app.ts` - createApp 工厂函数 |
| 数据库连接 | `src/data-source.ts` - TypeORM 数据源配置 |
| 路由装饰器 | `src/decorators/controller.ts` - @Controller, @Get, @Post |
| 缓存装饰器 | `src/decorators/cache.ts` - @Cacheable 文件缓存 |
| 书籍解析器 | `src/utils/BookParser/` - TXT/EPUB 解析 |
| TTS 服务 | `src/controller/TTS.ts` - 语音合成接口 |

## KEY MODULES
**实体层**: User, ResourceRule, ResourceHistory, ResourceFavorites, ChapterHistory, RuleExtra
**控制器层**: RuleManager, ResourceRule, Bookshelf, TTS, Config, Cache
**服务层**: ResourceRuleService, ResourceHistoryService, ResourceFavoritesService

## DECORATORS
| 装饰器 | 用途 |
|--------|------|
| `@Controller(path)` | 定义路由前缀 |
| `@Get(path)` / `@Post(path)` | 路由方法 |
| `@Cacheable(options)` | 文件缓存 |

## NOTES
- 数据库支持 SQLite(桌面端) 和 sqljs(浏览器端) 两种模式
- 控制器通过 `mapRoute()` 反射提取元数据，自动注册路由
- 书籍解析支持 TXT(章节识别) 和 EPUB 两种格式
```

### packages/web AGENTS.md 内容

```markdown
# @any-reader/web

## OVERVIEW
Vue 3 多平台前端应用，支持浏览器、Electron 桌面端、VSCode 插件和 uTools 插件。

## PLATFORMS
通过 `VITE_APP_PLATFORM` 环境变量控制构建目标：
- **browser** → Web SPA
- **electron** → 桌面应用
- **vscode** → VSCode 扩展 webview
- **utools** → uTools 插件

## WHERE TO LOOK
| 场景 | 位置 |
|------|------|
| 平台特定路由 | `src/router/router.vsc.ts` / `router.pc.ts` |
| 平台特定设置 | `src/stores/setting.vsc.ts` / `setting.pc.ts` |
| 平台特定页面 | `src/pages/vscode/` / `src/pages/pc/` |
| 共享逻辑 | `src/pages/common/` |
| Electron 主进程 | `electron/main.ts` |

## KEY DIRECTORIES
- `src/pages/vscode/` - VSCode 专用页面
- `src/pages/pc/` - 桌面端专用页面
- `src/stores/` - Pinia 状态管理
- `src/api/modules/` - API 封装

## NOTES
- 路由和设置 store 通过 Vite resolve.alias 根据平台动态解析
- 使用 Ant Design Vue 作为 UI 组件库
- 支持主题切换和深色模式
```

### packages/legado AGENTS.md 内容

```markdown
# @any-reader/legado

## OVERVIEW
Legado/eso 源格式兼容库，提供阅读3.0书源规则的解析和执行能力。

## WHERE TO LOOK
- 入口: src/index.ts - 导出 RuleManager
- 规则管理: src/analyzer/RuleManager.ts - LegadoRuleManager
- URL解析: src/analyzer/AnalyzeUrl.ts - 解析书源URL模板
- 类型定义: src/types.ts - LegadoRule 接口

## KEY MODULES
- analyzer/ - 规则解析核心
- javascript/vm.ts - isolated-vm 隔离沙箱
- javascript/jsoup/ - Jsoup风格DOM操作API

## COMPATIBILITY NOTES
- 独立实现: 与 core 包的解析器完全独立
- 安全执行: 使用 isolated-vm 在隔离环境中执行不可信JS代码
- 支持特性: XPath、JSONPath、CSS选择器、正则替换、JS脚本、变量注入(@put)
- 注意: 执行第三方规则存在安全风险
```

## 验收标准

- [x] 5 个 AGENTS.md 文件全部创建成功
- [x] 每个文件内容格式正确（Markdown）
- [x] 文件路径正确
- [x] 内容无重复、无通用建议
- [x] 行数符合要求（根目录 72行，子目录 21-36行）

## 最终验证

```bash
# 验证文件存在
ls -la D:/anyreader/AGENTS.md
ls -la D:/anyreader/packages/*/AGENTS.md

# 统计行数
wc -l D:/anyreader/AGENTS.md
wc -l D:/anyreader/packages/*/AGENTS.md
```