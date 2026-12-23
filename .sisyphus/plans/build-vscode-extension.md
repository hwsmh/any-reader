# VSCode 插件构建计划

**Created**: 2026-03-30
**Author**: Prometheus
**Project**: any-reader

## 目标

构建 VSCode 插件 `.vsix` 安装包。

## 背景

VSCode 插件依赖核心库和 Webview 模板，需要按依赖顺序构建。

## 依赖关系

```
rule-utils ──→ core ──→ epub ──→ shared
                              ↓
                    web (vscode:build 模板)
                              ↓
                    vscode (compile + pack)
```

## 待办任务

### T1: 安装依赖
- [x] 执行 `pnpm install` 确保所有依赖已安装 (使用 --ignore-scripts 跳过 legado 原生模块)

### T2: 构建核心库
- [x] 构建 `@any-reader/rule-utils`
- [x] 构建 `@any-reader/core`
- [x] 构建 `@any-reader/epub`
- [x] 构建 `@any-reader/shared`

### T3: 构建 VSCode Webview 模板
- [x] 执行 `pnpm --filter=@any-reader/web vscode:build` (15.71s)
- [x] 验证 `packages/vscode/template-dist/` 目录生成

### T4: 编译 VSCode 插件
- [x] 执行 `pnpm --filter=@any-reader/vscode build` (2224ms)
- [x] 验证 `packages/vscode/dist/` 目录生成

### T5: 打包 VSIX
- [x] 执行 `npx vsce package --no-dependencies`
- [x] 验证 `packages/vscode/any-reader-1.11.12.vsix` 文件生成 (4.07MB)

## 执行命令

### 快速构建（推荐）

```bash
# 一行命令完成全部构建
pnpm install && pnpm run build && pnpm run vscode:build
```

### 分步构建

```bash
# 步骤 1: 安装依赖
pnpm install

# 步骤 2: 构建核心库
pnpm run build

# 步骤 3: 构建 VSCode 插件
pnpm run vscode:build
```

### 手动分步（调试用）

```bash
# 1. 安装依赖
pnpm install

# 2. 构建核心库
pnpm --filter=@any-reader/rule-utils build
pnpm --filter=@any-reader/core build
pnpm --filter=@any-reader/epub build
pnpm --filter=@any-reader/shared build

# 3. 构建 VSCode Webview 模板
pnpm --filter=@any-reader/web vscode:build

# 4. 编译 VSCode 插件
cd packages/vscode
pnpm run build

# 5. 打包 VSIX
pnpm run pack
```

## 验证命令

```bash
# 检查 vsix 文件是否生成
ls -la packages/vscode/*.vsix

# 预期输出类似:
# any-reader-1.11.12.vsix
```

## 输出产物

| 产物 | 路径 | 说明 |
|------|------|------|
| 核心库 | `packages/*/dist/` | npm 包构建产物 |
| Webview 模板 | `packages/vscode/template-dist/` | Vue 应用构建产物 |
| 插件编译 | `packages/vscode/dist/` | TypeScript 编译产物 |
| **VSIX 安装包** | `packages/vscode/*.vsix` | 最终交付物 |

## 安装测试

构建完成后，可以手动安装测试：

```bash
# 方法 1: 命令行安装
code --install-extension packages/vscode/any-reader-1.11.12.vsix

# 方法 2: VSCode 中安装
# 1. 打开 VSCode
# 2. 按 Ctrl+Shift+P
# 3. 输入 "Extensions: Install from VSIX"
# 4. 选择 packages/vscode/*.vsix 文件
```

## 常见问题

### Q: 构建失败 "Cannot find module '@any-reader/core'"

**原因**: 核心库未构建

**解决**: 先执行 `pnpm run build`

### Q: Webview 白屏

**原因**: Webview 模板未构建

**解决**: 执行 `pnpm --filter=@any-reader/web vscode:build`

### Q: vsix 文件未生成

**原因**: 需要 vsce 工具

**解决**: `pnpm add -g @vscode/vsce` 或使用 `pnpm run pack`

## 验收标准

- [x] 无构建错误
- [x] `packages/vscode/any-reader-1.11.12.vsix` 文件存在
- [x] VSIX 文件大小合理 (4.07MB)
- [ ] 可以成功安装到 VSCode (需要手动测试)

## 清理命令

如需重新构建：

```bash
# 清理所有构建产物
pnpm run clean

# 或只清理 vscode 相关
rm -rf packages/vscode/dist packages/vscode/template-dist packages/vscode/*.vsix
```