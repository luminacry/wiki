# 手动配置 Codex CLI

如果不用 CC Switch，也可以手动配置 Codex CLI。

## 找到配置目录

安装 Codex CLI 后，进入当前用户的 Codex 配置目录：

```text
C:\Users\用户名\.codex\
```

检查目录里是否有这两个文件：

- `config.toml`
- `auth.toml`

如果没有，就新建这两个文件。

## 配置 config.toml

用记事本打开 `config.toml`，写入：

```toml
model_provider = "my_codex"
model = "gpt-5.5"
model_reasoning_effort = "xhigh"
disable_response_storage = true

[model_providers.my_codex]
name = "my_codex"
base_url = "https://huablog.xyz/v1"
wire_api = "responses"
requires_openai_auth = true

[projects.'C:\Users\你的用户名']
trust_level = "trusted"
```

把 `[projects.'C:\Users\你的用户名']` 改成你自己的用户目录。Word 文档示例里写的是类似 `C:\Users\86159` 的路径。

## 配置 auth.toml

用记事本打开 `auth.toml`，写入：

```json
{
  "OPENAI_API_KEY": "你控制台创建的key"
}
```

把 `你控制台创建的key` 替换成 HUA God 控制台创建的 API Key。

## 检查配置

配置完成后，打开命令行输入：

```bash
codex
```

如果能正常进入 Codex CLI，并且发送消息有回复，就说明配置成功。
