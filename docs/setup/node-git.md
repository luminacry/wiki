# Node.js 与 Git 环境准备

配置 Codex CLI 前，先准备 Node.js、npm 和 Git。

## 安装 Node.js

访问 Node.js 官网：

[https://nodejs.org/zh-cn/download](https://nodejs.org/zh-cn/download)

在下载页面选择 Windows 的 `.msi` 安装包。

![Node.js MSI 下载入口](/images/huagod-guide/01-nodejs-msi.png)

安装完成后，按 `Win + R`，输入 `cmd` 打开命令提示符。

依次输入：

```bash
node -v
npm -v
```

如果都能返回版本号，就代表 Node.js 和 npm 安装成功。

![node 与 npm 版本检查](/images/huagod-guide/02-node-npm-version.png)

## 安装 Git

下载 Git for Windows。

主链接：

[https://github.com/git-for-windows/git/releases/download/v2.53.0.windows.1/Git-2.53.0-64-bit.exe](https://github.com/git-for-windows/git/releases/download/v2.53.0.windows.1/Git-2.53.0-64-bit.exe)

如果下载很慢，可以用备用链接：

[https://registry.npmmirror.com/-/binary/git-for-windows/v2.51.0.windows.1/Git-2.51.0-64-bit.exe](https://registry.npmmirror.com/-/binary/git-for-windows/v2.51.0.windows.1/Git-2.51.0-64-bit.exe)

安装时建议一路使用默认选项，不建议修改安装路径。Word 文档里特别提醒建议安装到 C 盘，避免后续报错。

## 下一步

Node.js、npm 和 Git 都准备好后，继续安装 [Codex CLI](/codex/install)。
