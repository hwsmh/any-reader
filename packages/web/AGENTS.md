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
