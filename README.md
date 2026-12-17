# README Refine

[English](README-en.md) · **中文**

[![Version](https://img.shields.io/badge/version-0.1.0-1a7f37?style=for-the-badge)](#版本)
[![Status](https://img.shields.io/badge/status-beta-9a6700?style=for-the-badge)](#)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](#)
[![Chrome](https://img.shields.io/badge/Chrome-supported-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](#)
[![Edge](https://img.shields.io/badge/Edge-supported-0078D7?style=for-the-badge&logo=microsoftedge&logoColor=white)](#)
[![Firefox](https://img.shields.io/badge/Firefox-115%2B-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](#)

[![GitHub](https://img.shields.io/badge/GitHub-supported-181717?style=for-the-badge&logo=github&logoColor=white)](#支持站点)
[![Hugging Face](https://img.shields.io/badge/Hugging%20Face-supported-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black)](#支持站点)
[![ModelScope](https://img.shields.io/badge/ModelScope-supported-624AFF?style=for-the-badge)](#支持站点)

[![OpenAI Compatible](https://img.shields.io/badge/OpenAI--compatible-API-10A37F?style=for-the-badge&logo=openai&logoColor=white)](#配置)
[![Local First](https://img.shields.io/badge/local--first-storage.local-0969DA?style=for-the-badge)](#权限与隐私)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#开发与测试)
[![Tests](https://img.shields.io/badge/tests-pure.test.js%20ok-1A7F37?style=for-the-badge)](#开发与测试)

在 **GitHub**、**Hugging Face**（`huggingface.co` / `hf-mirror.com`）和 **ModelScope** 的仓库页，把 README 一键提炼成结构化摘要，并基于 README 连续追问。支持任意 OpenAI 兼容端点，所有会话与配置只保存在本机浏览器。

## 功能亮点

- **多站点 README 提炼**：摘要、要点、技术栈、快速开始四段式输出。
- **基于 README 追问**：在面板底部输入问题，可连续多轮，上下文仍以 README 为主。
- **自带配置面板**：`base_url`、模型、API Key、语言、历史保留时长、默认形态（卡片 / 抽屉），支持中文 / English。
- **历史记录面板**：右上角历史图标查看保留期为 **12 小时及以上**的会话；点击记录跳转对应仓库并自动打开面板显示记录；复选框勾选后可删除单条或多条。选项页「历史记录」提供同样的弹窗，选项页仍可一键清空全部历史。
- **思考模式开关**：底部「思考」开关向请求体传 `enable_thinking: true/false`；模型不支持时不生效，若接口因此返回 400 会自动去掉该参数重试。
- **两套可定制提示词**：GitHub 一套；Hugging Face / ModelScope 共用大模型提示词一套。
- **GitHub 最新 Release**：面板顶部显示 latest release，可复制发布页链接；多个资源时展开下拉逐条复制。Hugging Face / ModelScope 不请求也不显示 release。
- **横向动画与拖拽悬浮球**：悬浮球可拖动并记住位置；提炼时顶部红黄绿三点依次呼吸。
- **默认浅色**：新安装默认浅色，深色可随时切换；本机持久化。
- **隐私优先**：数据只存 `storage.local`，无自建后端、无遥测、无远程同步。

## 支持站点

| 站点 | 识别路径 | README 读取策略 | Release |
| --- | --- | --- | --- |
| GitHub | `/:owner/:repo` | 页面上的 README 正文 | latest release |
| Hugging Face | `/:owner/:repo`（模型）、`/datasets/:owner/:repo`、`/spaces/:owner/:repo` | 优先页面已渲染 README；读不到时抓同源 `<path>/raw/main/README.md` | 不请求 |
| Hugging Face 镜像 | `hf-mirror.com` 同上路径 | 同上，使用当前镜像域名 | 不请求 |
| ModelScope | `/models/:owner/:repo`、`/datasets/:owner/:repo` | 优先解析页面内嵌 `ReadMeContent`；失败再抓 `<path>.md`；最后读页面 | 不请求 |

非仓库首页（例如模型广场、个人主页、文档、Studio/ creativity 等）不显示提炼入口。ModelScope 的 `/studios` 暂不支持。

## 安装

### 使用 Release 产物（Chrome / Edge）

从 Release 下载：

- `README-Refine-v0.1.0-chrome.crx`：可直接拖入 `chrome://extensions` 或 `edge://extensions`（需开启「开发者模式」；部分 Chrome 版本会限制商店之外的 CRX，若被拦截请用 zip 解压方式）。
- `README-Refine-v0.1.0.zip`：Chromium 内核扩展包；解压到任意目录后，在扩展管理页开启「开发者模式」→「加载已解压的扩展程序」选择解压目录。

也可以不下载产物，直接从源码目录加载：

1. 打开 `chrome://extensions` 或 `edge://extensions`。
2. 开启「开发者模式」。
3. 点「加载已解压的扩展程序」，选择项目根目录（包含 `manifest.json`）。

### Firefox

1. 打开 `about:debugging#/runtime/this-firefox`。
2. 点「临时载入附加组件」，选择项目根目录中的 `manifest.firefox.json`。
3. Firefox 115+；长期使用需要自行签名。

## 快速开始

1. 打开任意 GitHub 仓库首页、Hugging Face 模型 / 数据集 / Space 首页，或 ModelScope 模型 / 数据集首页。
2. 点右下角悬浮球。
3. 首次使用先在设置面板填写 `base_url`、模型和 API Key；保存时会请求该 AI 域名的访问权限，并提示「授权当前域名」。
4. 点「提炼 README」，得到摘要 / 要点 / 技术栈 / 快速开始。
5. 在底部输入框继续提问。
6. 右上角可切换浅色 / 深色、打开对话历史；底部从左到右是语言、思考、卡片/抽屉切换、模型名与清空当前会话。

## 配置

在面板内设置，或打开扩展选项页：

- **`base_url`**：OpenAI 兼容端点，默认 `https://api.deepseek.com/v1`。
- **模型**：默认 `deepseek-chat`。
- **API Key**：只保存在本机 `storage.local`。
- **语言**：中文 / English；回答语言跟随设置，不跟随 README 原文语言。
- **历史保留**：1 / 6 / 12 / 24 小时或 7 天。到期后后台定时清理；历史记录面板只显示保留期 ≥ 12 小时的会话。
- **默认形态**：卡片 / 抽屉。
- **GitHub 提示词**、**大模型提示词（HF / ModelScope）**：留空使用内置提示词。
- **思考模式**：底部开关，默认关闭；通过 `enable_thinking` 请求参数控制，模型/供应商不支持时无效。
- **权限**：首次保存请求 AI 域名的访问权限；若显示未授权，点「授权当前域名」并在弹窗允许，或先在选项页点「测试连接」。

任何兼容 `/models` 与 `/chat/completions` 的服务商均可使用；接口地址通常需要包含 `/v1` 等路径前缀。

## 对话历史

- 每个站点 + 仓库 + 类型对应一份独立会话，存在 `storage.local.sessions`。
- 面板右上角历史图标：列出保留期为 **12 小时及以上**的会话，按创建时间倒序；每条显示站点、仓库 / 模型名、类型、问答数、保留时长与相对时间，以及摘要片段。
- 点记录：当前就是该仓库时直接关闭历史并展示会话；否则跳转到对应仓库，目标页自动打开面板并显示该记录。
- 每条记录前有复选框，勾选后点「删除所选」可删除单条或多条；删除当前仓库记录会同时清空当前面板会话。
- 选项页「历史记录」弹出同样列表，点击记录同样跳转对应仓库。
- 「清空所有历史」会删除全部仓库的会话；当前会话的「清空」只删除当前仓库。

## 思考模式

底部「思考」按钮的 `aria-pressed` 与高亮状态表示是否开启，设置项为 `thinking`。开启后请求体附加 `enable_thinking: true`，关闭时附加 `enable_thinking: false`。该参数并非所有 OpenAI 兼容接口都支持；若接口因 `enable_thinking` 返回 HTTP 400，扩展会自动去掉该参数重试一次，所以对不支持的模型只是无效果，不会阻塞正常对话。

## 权限与隐私

| 权限 | 用途 |
| --- | --- |
| `storage` | 保存设置、各仓库会话、悬浮球位置 |
| `alarms` | 定时清理过期会话 |
| `https://api.github.com/*` | 读取 GitHub latest release |
| 可选主机权限 `https://*/*`、`http://*/*` | 仅在你授权后访问 AI 接口与 README 原文抓取 |

- 不上传 README 以外的仓库内容；不抓源码。
- 不包含统计、埋点或自建服务器。
- 设置和会话都在本机浏览器；清除扩展数据或卸载扩展会移除它们。
- 提示词与 README 内容会发送到你自己配置的 AI 服务商，请留意对应服务商的隐私政策。

## 上下文与限制

- GitHub：页面 README 正文、仓库元信息（描述 / 语言 / Stars / Topics）与顶层文件列表。
- Hugging Face：优先页面 README，失败抓取 `<path>/raw/main/README.md`。
- ModelScope：优先内嵌 `ReadMeContent`，失败抓取 `<path>.md`，最后页面文本。
- 上下文包含 README 正文、仓库元信息与顶层文件列表，不抓源码；超过 5 万字符会截断并提示。
- 只支持公开页面与公开 GitHub Release；私有仓库、GitHub 其他 release、Issue、代码文件不在范围内。
- 生成内容由模型产生，可能有误，重要信息请回查原文。
- 依赖页面 DOM 与站点结构，站点改版可能导致选择器失效。

## 开发与测试

```bash
node test/pure.test.js
node --check src/shared/pure.js
node --check src/content/content.js
node --check src/background/background.js
node --check src/options/options.js
node --check src/content/ui.styles.js
```

本地 UI 测试夹具：`test/fixture.html?history=1`（`?history=1` 注入示例会话，用于检查历史面板筛选、跳转与删除）。

```
manifest.json              Chrome / Edge MV3 清单
manifest.firefox.json      Firefox MV3 清单
src/shared/pure.js          纯函数：截断 / JSON 解析 / TTL / 站点识别 / 历史过滤 / i18n
src/background/background.js  AI 请求、思考参数、过期清理、打开选项页
src/content/content.js     悬浮球、面板、设置、会话、历史面板、思考开关
src/content/ui.styles.js   面板样式（Shadow DOM 内联注入）
src/options/*              选项页与历史弹窗
test/pure.test.js          纯逻辑自检
test/fixture.html          本地 UI 夹具
```

发布产物使用 `manifest.json` 构建：`README-Refine-v<version>.zip`（Chromium 扩展包）与 `README-Refine-v<version>-chrome.crx`（需同一个 `.pem` 私钥保持扩展 ID 不变）。`release/` 与打包私钥不入库。

## 版本

当前版本 `0.1.0`。完整变更见本地 release 标签 `v0.1.0` 与对应的 Release 说明。
