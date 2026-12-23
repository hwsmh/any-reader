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
