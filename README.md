# README Refine

在 GitHub、Hugging Face（huggingface.co / hf-mirror.com）、ModelScope 仓库页用悬浮球提炼 README，并基于 README 提问。

## 安装

Chrome / Edge / Brave：

1. 打开 `chrome://extensions`，开启「开发者模式」。
2. 点「加载已解压的扩展程序」，选择本目录（含 `manifest.json`）。

Firefox：

1. 打开 `about:debugging#/runtime/this-firefox`。
2. 点「临时载入附加组件」，选择本目录里的 `manifest.firefox.json`。

## 配置

打开扩展选项页（工具栏图标或面板里的「打开选项页」），填写：

- `base_url`：OpenAI 兼容端点，默认 `https://api.deepseek.com/v1`
- `model`：默认 `deepseek-chat`
- `api_key`：你的密钥
- 语言：中文 / English，回答语言始终跟随设置，与 README 原文语言无关
- 历史保留时长、默认形态（卡片/抽屉）
- 两套自定义提示词：GitHub 一套；Hugging Face / ModelScope 共用一套大模型提示词
- 输入框上方「思考」开关：请求体传 `enable_thinking: true/false`，需模型/供应商支持；不支持时不会生效（若接口因该参数报 400，会自动去掉重试）

首次保存会请求该 AI 域名的访问权限。若状态显示「未授权」，点「授权当前域名」并在弹窗中允许；再点「测试连接」确认权限、密钥与端点都正常。任何 OpenAI 兼容供应商都走同一流程。扩展另申请 `api.github.com` 只读权限，用于获取最新 release。

## 使用

1. 打开任意 GitHub 仓库首页，或 Hugging Face 的模型 / 数据集 / Space 首页，或 ModelScope 的模型 / 数据集首页。
2. 点右下角悬浮球（可拖动，位置会记住）。
3. 点「提炼 README」，得到摘要 / 要点 / 技术栈 / 快速开始。
4. 在底部输入框基于 README 提问。
5. GitHub 面板顶部显示最新 release：复制发布页链接；多个资源时展开下拉，逐条复制文件名对应的链接。Hugging Face 和 ModelScope 不请求也不显示 release。
6. 右上角切换浅色/深色；底部「思考」右侧切换卡片/抽屉。
7. 右上角历史图标打开对话历史：只列出保留期为 12 小时及以上的记录；点击记录会跳到对应仓库并自动打开面板显示该记录；勾选记录前的复选框后可点「删除所选」单个或批量删除。选项页「历史记录」可打开同样的弹窗。

数据只存本机 `storage.local`：每个仓库一份会话，按设置的小时数过期，后台定时清理；历史面板可勾选删除所选记录，选项页可一键清空。

## 上下文与限制

- GitHub 读取页面上的 README 正文、仓库元信息（描述/语言/Stars/Topics）与顶层文件列表。
- Hugging Face 优先读页面已渲染的 README，读不到时同站点抓取 `<仓库路径>/raw/main/README.md` 兜底。
- ModelScope 优先读取页面内嵌的 `ReadMeContent`（干净 markdown），失败再抓 `<仓库路径>.md`，最后读页面。两者都不抓源码。
- 超过 5 万字符截断，面板顶部会提示。
- 最新 release 通过 GitHub API 获取，只显示 latest；私库需要额外授权，暂不覆盖。
- 非仓库首页没有 README 时不可提炼。
- 生成内容可能有误，重要信息请回查原文。

## 排查

- `failed to fetch`：选项页看「权限状态」，点「授权当前域名」并允许，再「测试连接」。
- 测试返回 `NO_PERMISSION`：授权未生效，重开选项页再点一次。
- 测试返回 401：API Key 不对；404：`base_url` 应到 `/v1`；超时：网络或代理。
- 改过 `manifest.json` 后，需在扩展管理页点「重新加载」，并刷新页面。

## 开发

```
node test/pure.test.js
```

目录：

```
manifest.json              Chrome MV3
manifest.firefox.json      Firefox MV3
src/shared/pure.js         截断 / JSON 解析 / TTL / 域名、路径与历史工具
src/background/background.js  AI 请求、过期清理、打开选项页
src/content/content.js     悬浮球、面板、设置、会话
src/content/ui.styles.js    面板样式（内容脚本内联注入 Shadow DOM）
src/options/*              选项页
test/pure.test.js          共享逻辑自检
```
