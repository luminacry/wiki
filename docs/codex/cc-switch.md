# 使用 CC Switch 导入配置（Codex CLI）

>如果你需要为 **Claude CLI** 配置 GPT 模型，请参考 [Claude CLI + CC Switch](/codex/claude-cc-switch)。

## 下载 CC Switch

访问 CC Switch 项目发布页：

[https://github.com/farion1231/cc-switch/releases/latest](https://github.com/farion1231/cc-switch/releases/latest)

下载适合自己系统的版本，安装或打开后继续下一步。

## 在控制台创建 API Key

登录 HUA God 控制台，在 `API 密钥` 页面创建一个 Key。

创建后，在 API Key 列表中打开右侧菜单，选择 `CC 切换`。

![API Key 菜单中的 CC 切换](/images/huagod-guide/03-api-key-cc-switch-menu.png)

## 填写 Codex 导入信息

在导入弹窗中选择 `Codex`。

名称可以随便填写，例如：

```text
My Codex
```

模型可以选择：

- `gpt-5.3`
- `gpt-5.4`
- `gpt-5.5`

![填写 CC Switch Codex 配置](/images/huagod-guide/04-fill-cc-switch.png)

## 确认导入

检查信息无误后点击导入。

![确认导入供应商配置](/images/huagod-guide/05-confirm-cc-switch-import.png)

导入完成后，可以打开命令行运行 `codex` 测试。
