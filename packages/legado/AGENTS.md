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
