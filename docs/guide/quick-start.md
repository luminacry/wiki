# 全流程速览

这份指南将带你完成 Codex CLI 在 Windows 上的完整配置流程。

## 配置路线

1. 安装 Node.js，确认 `node -v` 和 `npm -v` 能返回版本号。
2. 安装 Git，建议使用默认路径，避免后续命令找不到 Git。
3. 使用 npm 安装 Codex CLI。
4. 在 HUA God 控制台创建 API Key。
5. 推荐使用 CC Switch 导入 Codex 配置。
6. 打开命令行运行 `codex`，发送一条消息确认配置成功。
7. 需要切换模型时，在 Codex CLI 中输入 `/model`。
8. 可选：在 VS Code 中安装 Codex 插件，在编辑器内直接使用 AI 辅助编程。

## 快速命令

安装 Codex CLI：

```bash
npm install -g @openai/codex
```

如果网络无法下载，可以关闭代理后尝试 npm 镜像：

```bash
npm install -g @openai/codex --registry https://registry.npmmirror.com
```

验证安装：

```bash
codex --version
```

启动 Codex：

```bash
codex
```

## 推荐方式

优先使用 [CC Switch 导入配置](/codex/cc-switch)。它会把 HUA God 的 API 端点、API Key 和模型信息写入本地配置，适合大多数用户。

如果使用的是 Claude CLI 而不是 Codex CLI，请参考 [Claude CLI + CC Switch](/codex/claude-cc-switch)。

如果不想使用 CC Switch，或者需要自己检查配置文件，可以使用 [手动配置](/codex/manual-config)。
