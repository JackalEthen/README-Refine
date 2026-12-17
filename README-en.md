# README Refine

**English** · [中文](README.md)

[![Version](https://img.shields.io/badge/version-0.1.0-1a7f37?style=for-the-badge)](#version)
[![Status](https://img.shields.io/badge/status-beta-9a6700?style=for-the-badge)](#)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](#)
[![Chrome](https://img.shields.io/badge/Chrome-supported-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](#)
[![Edge](https://img.shields.io/badge/Edge-supported-0078D7?style=for-the-badge&logo=microsoftedge&logoColor=white)](#)
[![Firefox](https://img.shields.io/badge/Firefox-115%2B-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](#)

[![GitHub](https://img.shields.io/badge/GitHub-supported-181717?style=for-the-badge&logo=github&logoColor=white)](#supported-sites)
[![Hugging Face](https://img.shields.io/badge/Hugging%20Face-supported-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black)](#supported-sites)
[![ModelScope](https://img.shields.io/badge/ModelScope-supported-624AFF?style=for-the-badge)](#supported-sites)

[![OpenAI Compatible](https://img.shields.io/badge/OpenAI--compatible-API-10A37F?style=for-the-badge&logo=openai&logoColor=white)](#configuration)
[![Local First](https://img.shields.io/badge/local--first-storage.local-0969DA?style=for-the-badge)](#permissions-and-privacy)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#development-and-tests)
[![Tests](https://img.shields.io/badge/tests-pure.test.js%20ok-1A7F37?style=for-the-badge)](#development-and-tests)

Turn a README on **GitHub**, **Hugging Face** (`huggingface.co` / `hf-mirror.com`) or **ModelScope** into a structured summary — and keep asking questions about it. Works with any OpenAI-compatible endpoint. Settings and conversations stay local in your browser.

## Highlights

- **Multi-site README refinement**: structured summary, key points, tech stack and quick start.
- **Follow-up Q&A**: ask from the panel footer across multiple turns, always grounded in the README context.
- **Built-in configuration**: `base_url`, model, API key, language, history TTL, default form (card / drawer); Chinese and English UI.
- **History panel**: open it from the header history icon to see conversations whose retention is **12 hours or more**. Clicking an entry navigates back to that repository and opens its session. Use the checkbox in front of each entry to delete one or several records. The options page offers the same modal next to “Clear all history”.
- **Thinking toggle**: the footer “Think” button sends `enable_thinking: true/false`. Models that do not support it simply ignore it; if the API rejects the parameter with HTTP 400, the extension removes it and retries once.
- **Two customizable prompts**: one for GitHub and one shared model prompt for Hugging Face / ModelScope.
- **GitHub latest release**: the panel shows the latest release with a copyable link; expand assets to copy each file link. Hugging Face and ModelScope neither request nor display releases.
- **Animated, draggable FAB**: drag it anywhere and the position is remembered; the three header dots breathe in sequence while summarizing.
- **Light theme by default**: light out of the box, dark available with one click, theme persisted locally.
- **Privacy-first**: everything lives in `storage.local`; no backend, no telemetry, no remote sync.

## Supported Sites

| Site | Recognized paths | README source | Release |
| --- | --- | --- | --- |
| GitHub | `/:owner/:repo` | README rendered on the page | latest release |
| Hugging Face | `/:owner/:repo` (model), `/datasets/:owner/:repo`, `/spaces/:owner/:repo` | Rendered README first; fallback to same-origin `<path>/raw/main/README.md` | not requested |
| Hugging Face mirror | Same paths on `hf-mirror.com` | Same strategy, using the current mirror host | not requested |
| ModelScope | `/models/:owner/:repo`, `/datasets/:owner/:repo` | Embedded `ReadMeContent` first; fallback to `<path>.md`; then page text | not requested |

Non-repository pages (model hubs, profile pages, docs, ModelScope `/studios`, etc.) do not show the refine entry.

## Installation

### Release artifacts (Chrome / Edge)

Download from Releases:

- `README-Refine-v0.1.0-chrome.crx` — drag into `chrome://extensions` or `edge://extensions` with Developer mode enabled. Some Chrome builds block off-store CRX files; if blocked, use the zip instead.
- `README-Refine-v0.1.0.zip` — Chromium extension package. Unzip it anywhere, enable Developer mode and click “Load unpacked”, then select the unzipped directory.

Or load straight from the source tree:

1. Open `chrome://extensions` or `edge://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the project root containing `manifest.json`.

### Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select `manifest.firefox.json` in the project root.
3. Requires Firefox 115+; permanent installation needs signing.

## Quick Start

1. Open a GitHub repository home page, a Hugging Face model / dataset / Space page, or a ModelScope model / dataset page.
2. Click the floating button at the bottom-right.
3. On first use, fill in `base_url`, model and API key in the settings panel; saving requests access to that AI domain and offers “Authorize current domain”.
4. Click **Summarize README** to get summary, key points, tech stack and quick start.
5. Keep asking in the footer input.
6. The header switches light/dark and opens history; the footer holds language, Think, card/drawer, model name and clear-current-session.

## Configuration

Configure from the panel or the extension options page:

- **`base_url`**: OpenAI-compatible endpoint, default `https://api.deepseek.com/v1`.
- **Model**: default `deepseek-chat`.
- **API key**: stored only in local `storage.local`.
- **Language**: Chinese / English; assistant replies follow this setting, not the README language.
- **History TTL**: 1 / 6 / 12 / 24 hours or 7 days. Expired sessions are cleaned in the background. The history panel lists only sessions with a retention of 12 hours or more.
- **Default form**: card / drawer.
- **GitHub prompt**, **Model prompt (HF / ModelScope)**: leave blank to use the built-in prompts.
- **Thinking mode**: footer toggle, off by default; sends the `enable_thinking` request parameter and is harmless if unsupported.
- **Permissions**: saving requests access to the AI domain. If it shows unauthorized, click “Authorize current domain” and allow the prompt, or use “Test connection” on the options page.

Any provider compatible with `/models` and `/chat/completions` works; the base URL usually needs its version prefix such as `/v1`.

## Conversation History

- Each site + repository + type has its own session under `storage.local.sessions`.
- Header history icon lists sessions with retention **12 hours or more**, newest first. Each row shows site, repository/model name, type, Q&A count, retention and relative age, plus a summary excerpt.
- Clicking a row returns to that repository: if it is the current repo, history closes and the session is shown immediately; otherwise the browser navigates to the repository and the panel opens automatically showing that record.
- Every row starts with a checkbox. Check one or more rows and click **Delete selected**; deleting the current repository's record also clears the open panel session.
- The options page **History** button opens the same list as a modal; clicking a row navigates the same way.
- **Clear all history** removes every repository's sessions; **Clear** in the panel footer only removes the current repository.

## Thinking Mode

The footer **Think** button exposes its state through `aria-pressed` and highlighting; the setting is `thinking`. When on, the request body includes `enable_thinking: true`; when off, `enable_thinking: false`. Not every OpenAI-compatible API supports this parameter. If the API returns HTTP 400 and the error mentions `enable_thinking`, the extension removes the parameter and retries once, so unsupported models are unaffected instead of failing.

## Permissions and Privacy

| Permission | Purpose |
| --- | --- |
| `storage` | Settings, per-repository sessions and FAB position |
| `alarms` | Periodic clean-up of expired sessions |
| `https://api.github.com/*` | Read the latest GitHub release |
| Optional host permissions `https://*/*`, `http://*/*` | Access the AI endpoint and README fallback fetches only after you authorize |

- No source code is read; only README-related context is sent to your configured AI provider.
- No analytics, tracking or self-hosted servers.
- Settings and sessions remain in your browser; clearing extension data or uninstalling removes them.
- Prompts and README content go to the AI provider you configure — review that provider's privacy policy.

## Context and Limitations

- GitHub: README text, repository metadata (description / language / stars / topics) and top-level file listing.
- Hugging Face: page README first, then `<path>/raw/main/README.md`.
- ModelScope: embedded `ReadMeContent` first, then `<path>.md`, then page text.
- Context is capped at 50,000 characters and truncated with a visible note.
- Public pages and public GitHub releases only; private repositories, other GitHub releases, issues and source files are out of scope.
- Model output can be wrong; verify important details against the original README.
- Relies on page DOM and site structure; redesigns may break selectors.

## Development and Tests

```bash
node test/pure.test.js
node --check src/shared/pure.js
node --check src/content/content.js
node --check src/background/background.js
node --check src/options/options.js
node --check src/content/ui.styles.js
```

Local UI fixture: `test/fixture.html?history=1` (`?history=1` seeds sample sessions to check history filtering, navigation and deletion).

```
manifest.json              Chrome / Edge MV3 manifest
manifest.firefox.json      Firefox MV3 manifest
src/shared/pure.js          Pure helpers: truncation, JSON parsing, TTL, site detection, history filter, i18n
src/background/background.js  AI calls, thinking parameter, expiry cleanup, options opener
src/content/content.js     FAB, panel, settings, sessions, history view, thinking toggle
src/content/ui.styles.js   Panel styles (injected into Shadow DOM)
src/options/*              Options page and history modal
test/pure.test.js          Pure-logic self-checks
test/fixture.html          Local UI fixture
```

Release artifacts are built from `manifest.json`: `README-Refine-v<version>.zip` (Chromium package) and `README-Refine-v<version>-chrome.crx` (keep the same `.pem` key so the extension ID stays stable). `release/` and the signing key are not committed.

## Version

Current version: `0.1.0`. See the local `v0.1.0` release tag and release notes for the complete change set.
