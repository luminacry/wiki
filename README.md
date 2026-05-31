# HUA God 配置指南 Wiki

这是根据 `HuaGod配置指南_05_31_170204.docx` 重写的 VitePress 文档站，主要覆盖 Windows 环境下的 Node.js、Git、Codex CLI、CC Switch 导入和手动配置流程。

## 本地开发

```bash
npm install
npm run docs:dev
```

开发服务器默认地址：

```text
http://localhost:5174/
```

## 构建

```bash
npm run docs:build
```

构建产物会生成在 `docs/.vitepress/dist/`。

## 文档结构

- `docs/index.md`: 首页
- `docs/guide/quick-start.md`: 全流程速览
- `docs/setup/node-git.md`: Node.js 与 Git 环境准备
- `docs/codex/install.md`: Codex CLI 安装
- `docs/codex/cc-switch.md`: 使用 CC Switch 导入配置（Codex CLI）
- `docs/codex/claude-cc-switch.md`: 使用 CC Switch 为 Claude CLI 配置 GPT 模型
- `docs/codex/vscode-setup.md`: 在 VS Code 中配置 Codex 插件
- `docs/codex/manual-config.md`: 不使用 CC Switch 的手动配置
- `docs/codex/model-test.md`: 测试 Codex 与切换模型
- `docs/public/images/huagod-guide/`: Word 中提取的截图
