import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'HUA God 配置指南',
  description: 'Node.js、Git、Codex CLI 与 HUA God API 配置流程',
  base: process.env.BASE_PATH || '/',
  cleanUrls: true,
  lastUpdated: true,
  markdown: {
    lineNumbers: true
  },
  themeConfig: {
    siteTitle: 'HUA God Wiki',
    nav: [
      { text: '快速开始', link: '/guide/quick-start' },
      { text: '环境准备', link: '/setup/node-git' },
      { text: 'CC Switch', link: '/codex/cc-switch' },
      { text: 'Claude + CC', link: '/codex/claude-cc-switch' },
      { text: '手动配置', link: '/codex/manual-config' },
      { text: '官网', link: 'https://huablog.xyz/' }
    ],
    sidebar: [
      {
        text: '开始',
        items: [
          { text: '首页', link: '/' },
          { text: '全流程速览', link: '/guide/quick-start' }
        ]
      },
      {
        text: '环境准备',
        items: [
          { text: 'Node.js 与 Git', link: '/setup/node-git' }
        ]
      },
      {
        text: 'Codex 配置',
        items: [
          { text: '安装 Codex CLI', link: '/codex/install' },
          { text: '使用 CC Switch 导入', link: '/codex/cc-switch' },
          { text: 'Claude CLI + CC Switch', link: '/codex/claude-cc-switch' },
          { text: 'VS Code 插件配置', link: '/codex/vscode-setup' },
          { text: '手动配置', link: '/codex/manual-config' },
          { text: '测试与切换模型', link: '/codex/model-test' }
        ]
      }
    ],
    outline: {
      label: '本页目录',
      level: [2, 3]
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '清除搜索',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到结果',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车键',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '向上键',
              navigateDownKeyAriaLabel: '向下键',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc 键'
            }
          }
        }
      }
    },
    socialLinks: []
  }
})
