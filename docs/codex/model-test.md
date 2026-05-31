# 测试与切换模型

配置完成后，需要实际启动 Codex CLI 测试一次。

## 启动测试

打开命令提示符，输入：

```bash
codex
```

进入后发送一条消息，例如：

```text
你好
```

如果 Codex 正常回复，代表配置已生效。

![Codex CLI 测试对话](/images/huagod-guide/06-codex-test.png)

## 切换模型

在 Codex CLI 中输入：

```text
/model
```

然后按提示选择需要使用的模型。

![Codex CLI 模型切换](/images/huagod-guide/07-codex-model-switch.png)

## 常见检查项

如果无法启动或无法回复，优先检查：

- `node -v` 和 `npm -v` 是否正常返回版本号。
- `codex --version` 是否正常返回版本号。
- API Key 是否复制完整。
- 手动配置时，`base_url` 是否为 `https://huablog.xyz/v1`。
- 手动配置时，`auth.toml` 中的 Key 是否写在 `OPENAI_API_KEY` 里。

## 在 VS Code 中使用

如果希望在编辑器内直接使用 Codex，可以安装 [VS Code 插件](/codex/vscode-setup)，它会复用你已配置好的 CLI 环境，无需额外设置。
