(function (g) {
  const LIMIT = 50000;
  const RESERVED = new Set([
    "settings", "notifications", "explore", "marketplace", "topics", "trending",
    "collections", "events", "sponsors", "codespaces", "issues", "pulls", "search",
    "new", "login", "join", "pricing", "features", "about", "security", "enterprise",
    "organizations", "orgs", "users", "site", "contact", "apps", "dashboard", "stars",
    "watching", "account", "logout", "sessions", "home", "team", "customer-stories",
    "readme", "sponsors", "marketplace", "topics"
  ]);

  function truncate(input, limit) {
    const s = String(input == null ? "" : input);
    const max = limit || LIMIT;
    if (s.length <= max) return { text: s, truncated: false, limit: max };
    return { text: s.slice(0, max), truncated: true, limit: max };
  }

  function stripFence(s) {
    let t = String(s || "").trim();
    const m = t.match(/^```[a-zA-Z0-9_-]*\s*\n([\s\S]*?)\n```$/);
    if (m) t = m[1].trim();
    return t;
  }

  function parseSummary(raw) {
    const text = stripFence(raw);
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start === -1 || end === -1 || end <= start) return null;
    let data;
    try {
      data = JSON.parse(text.slice(start, end + 1));
    } catch (e) {
      return null;
    }
    if (!data || typeof data !== "object") return null;
    const summary = typeof data.summary === "string" ? data.summary.trim() : "";
    if (!summary) return null;
    const points = Array.isArray(data.points)
      ? data.points.map((x) => String(x)).filter(Boolean).slice(0, 8)
      : [];
    const stack = Array.isArray(data.stack)
      ? data.stack.map((x) => String(x)).filter(Boolean).slice(0, 10)
      : [];
    const quickstart = typeof data.quickstart === "string"
      ? data.quickstart.trim()
      : (Array.isArray(data.quickstart) ? data.quickstart.join("\n") : "");
    return { summary, points, stack, quickstart };
  }

  function ttlMs(hours) {
    const h = Number(hours);
    const safe = Number.isFinite(h) && h > 0 ? h : 24;
    return safe * 3600 * 1000;
  }

  function originPattern(url) {
    try {
      const u = new URL(String(url));
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return u.protocol + "//" + u.hostname + "/*";
    } catch (e) {
      return null;
    }
  }

  function repoFromPath(pathname) {
    const parts = String(pathname || "").split("/").filter(Boolean);
    if (parts.length !== 2) return null;
    const owner = parts[0];
    const repo = parts[1];
    if (RESERVED.has(owner.toLowerCase())) return null;
    if (!/^[A-Za-z0-9_.-]+$/.test(owner) || !/^[A-Za-z0-9_.-]+$/.test(repo)) return null;
    return { owner, repo, nwo: owner + "/" + repo };
  }

  const HF_RESERVED = new Set([
    "models", "datasets", "spaces", "docs", "papers", "blog", "pricing", "login", "join",
    "signup", "settings", "new", "tasks", "search", "organizations", "orgs", "users", "cache",
    "terms", "privacy", "security", "enterprise", "marketplace", "learn", "course", "api", "assets",
    "front", "static", "img", "js", "notifications", "oauth", "chat", "inference", "about", "home",
    "admin"
  ]);

  function hfRepoFromPath(host, pathname) {
    const parts = String(pathname || "").split("/").filter(Boolean);
    let type = "model";
    let owner;
    let repo;
    const first = (parts[0] || "").toLowerCase();
    if (first === "datasets" || first === "spaces") {
      if (parts.length !== 3) return null;
      type = first === "datasets" ? "dataset" : "space";
      owner = parts[1];
      repo = parts[2];
    } else {
      if (parts.length !== 2) return null;
      owner = parts[0];
      repo = parts[1];
    }
    if (HF_RESERVED.has(owner.toLowerCase())) return null;
    if (!/^[A-Za-z0-9_.-]+$/.test(owner) || !/^[A-Za-z0-9_.-]+$/.test(repo)) return null;
    const prefix = type === "model" ? "" : "/" + (type === "dataset" ? "datasets" : "spaces");
    return {
      site: "huggingface",
      host: host,
      type: type,
      owner: owner,
      repo: repo,
      nwo: owner + "/" + repo,
      path: prefix + "/" + owner + "/" + repo,
      url: "https://" + host + prefix + "/" + owner + "/" + repo,
      key: "hf:" + type + ":" + owner + "/" + repo
    };
  }

  function msRepoFromPath(host, pathname) {
    const parts = String(pathname || "").split("/").filter(Boolean);
    if (parts.length !== 3) return null;
    const first = parts[0].toLowerCase();
    if (first !== "models" && first !== "datasets") return null;
    const type = first === "models" ? "model" : "dataset";
    const owner = parts[1];
    const repo = parts[2];
    if (!/^[A-Za-z0-9_.-]+$/.test(owner) || !/^[A-Za-z0-9_.-]+$/.test(repo)) return null;
    return {
      site: "modelscope",
      host: host,
      type: type,
      owner: owner,
      repo: repo,
      nwo: owner + "/" + repo,
      path: "/" + first + "/" + owner + "/" + repo,
      url: "https://" + host + "/" + first + "/" + owner + "/" + repo,
      key: "ms:" + type + ":" + owner + "/" + repo
    };
  }

  function repoFromLocation(hostname, pathname) {
    const host = String(hostname || "").toLowerCase().replace(/:\d+$/, "");
    if (host === "github.com" || host === "www.github.com") {
      const r = repoFromPath(pathname);
      return r ? {
        site: "github",
        host: host,
        type: "repo",
        owner: r.owner,
        repo: r.repo,
        nwo: r.nwo,
        path: "/" + r.owner + "/" + r.repo,
        url: "https://" + host + "/" + r.owner + "/" + r.repo,
        key: r.nwo
      } : null;
    }
    if (host === "huggingface.co" || host === "hf-mirror.com") return hfRepoFromPath(host, pathname);
    if (host === "modelscope.cn" || host === "www.modelscope.cn") return msRepoFromPath(host, pathname);
    return null;
  }

  function modelscopeReadme(scriptText) {
    const m = String(scriptText || "").match(/window\.__detail_data__\s*=\s*("(?:\\.|[^"\\])*")/);
    if (!m) return "";
    try {
      const data = JSON.parse(JSON.parse(m[1]));
      const md = data && (data.ReadMeContent || data.ReadmeContent || data.readmeContent);
      return typeof md === "string" ? md.trim() : "";
    } catch (e) {
      return "";
    }
  }

  function ageText(createdAt, now, lang) {
    const ms = Math.max(0, (now || Date.now()) - Number(createdAt || 0));
    const min = Math.floor(ms / 60000);
    if (lang === "en") {
      if (min < 1) return "just now";
      if (min < 60) return min + "m ago";
      const h = Math.floor(min / 60);
      if (h < 24) return h + "h ago";
      return Math.floor(h / 24) + "d ago";
    }
    if (min < 1) return "刚刚";
    if (min < 60) return min + " 分钟前";
    const h = Math.floor(min / 60);
    if (h < 24) return h + " 小时前";
    return Math.floor(h / 24) + " 天前";
  }

  function repoFromKey(key) {
    const k = String(key || "");
    const parts = k.split(":");
    if (parts[0] === "hf" || parts[0] === "ms") {
      if (parts.length < 3) return null;
      const type = parts[1];
      const nwo = parts.slice(2).join(":");
      const seg = nwo.split("/");
      if (seg.length !== 2 || !seg[0] || !seg[1]) return null;
      const owner = seg[0];
      const repo = seg[1];
      const host = parts[0] === "hf" ? "huggingface.co" : "modelscope.cn";
      let path;
      if (parts[0] === "hf") {
        if (type === "model") path = "/" + owner + "/" + repo;
        else if (type === "dataset") path = "/datasets/" + owner + "/" + repo;
        else if (type === "space") path = "/spaces/" + owner + "/" + repo;
        else return null;
      } else {
        if (type === "model") path = "/models/" + owner + "/" + repo;
        else if (type === "dataset") path = "/datasets/" + owner + "/" + repo;
        else return null;
      }
      return {
        site: parts[0] === "hf" ? "huggingface" : "modelscope",
        host: host,
        type: type,
        owner: owner,
        repo: repo,
        nwo: nwo,
        path: path,
        url: "https://" + host + path,
        key: k
      };
    }
    const g = k.split("/");
    if (g.length !== 2 || !g[0] || !g[1]) return null;
    return {
      site: "github", host: "github.com", type: "repo",
      owner: g[0], repo: g[1], nwo: k,
      path: "/" + g[0] + "/" + g[1],
      url: "https://github.com/" + g[0] + "/" + g[1],
      key: k
    };
  }

  function repoTypeLabel(repo, lang) {
    const t = repo && repo.type;
    const key = t === "model" ? "hfTypeModel" : t === "dataset" ? "hfTypeDataset" : t === "space" ? "hfTypeSpace" : "hfTypeRepo";
    return I18N[lang === "en" ? "en" : "zh"][key];
  }

  function historyEntries(sessions, now) {
    const at = now || Date.now();
    const out = [];
    for (const key of Object.keys(sessions || {})) {
      const s = sessions[key];
      if (!s || typeof s !== "object") continue;
      if (!s.expiresAt || s.expiresAt <= at) continue;
      let ttl = Number(s.ttlHours);
      if (!(ttl > 0)) ttl = (Number(s.expiresAt) - Number(s.createdAt || 0)) / 3600000;
      if (!(ttl >= 12)) continue;
      const snap = s.repo && typeof s.repo === "object" && s.repo.key === key ? s.repo : null;
      const fallback = repoFromKey(key);
      const repo = snap ? { ...(fallback || {}), ...snap } : fallback;
      if (!repo) continue;
      const url = repo.url || (repo.host && repo.path ? "https://" + repo.host + repo.path : "");
      if (!url) continue;
      out.push({
        key: key,
        repo: repo,
        url: url,
        createdAt: Number(s.createdAt || 0),
        expiresAt: Number(s.expiresAt),
        ttlHours: ttl,
        summary: s.summary || {},
        messageCount: Array.isArray(s.messages) ? s.messages.length : 0
      });
    }
    out.sort((a, b) => b.createdAt - a.createdAt);
    return out;
  }

  const I18N = {
    zh: {
      setTitle: "配置",
      fBase: "接口地址",
      fModel: "模型",
      fKey: "API Key",
      fLanguage: "语言",
      fTtl: "历史保留",
      fForm: "默认形态",
      fPrompt: "GitHub 提示词",
      fPromptModel: "大模型提示词（HF / ModelScope）",
      phPrompt: "留空使用默认提示词",
      phAsk: "询问这个仓库…",
      optCard: "卡片",
      optDrawer: "抽屉",
      ttl1: "1 小时",
      ttl6: "6 小时",
      ttl12: "12 小时",
      ttl24: "24 小时",
      ttl168: "7 天",
      btnSave: "保存",
      btnOpenOptions: "打开选项页",
      btnAuth: "授权当前域名",
      btnTest: "测试连接",
      btnClear: "清空",
      btnThink: "思考",
      thinkTitle: "思考模式（需模型支持 enable_thinking）",
      btnFormTitle: "切换卡片 / 抽屉",
      btnClearAll: "清空所有历史",
      btnHistory: "历史记录",
      histTitle: "对话历史",
      histEmpty: "暂无保留期 12 小时及以上的历史记录",
      histDelete: "删除所选",
      histDeleted: "已删除所选记录",
      histClose: "关闭",
      histMsgs: "{n} 条问答",
      histMeta: "保留 {h} 小时 · {age}",
      hfTypeModel: "模型",
      hfTypeDataset: "数据集",
      hfTypeSpace: "Space",
      hfTypeRepo: "仓库",
      releaseTitle: "最新版本",
      releaseAssets: "资源 ({n})",
      copy: "复制",
      copied: "已复制",
      copyFail: "复制失败",
      noteAuth: "请求 AI 前需授权其域名：点“打开选项页” → “授权当前域名”，允许后即可。",
      statusIdle: "空闲",
      statusParsed: "已解析",
      statusError: "失败",
      statusSummary: "总结中… {s}s",
      statusAsk: "思考中… {s}s",
      loadingSummary: "正在读 README…",
      loadingAsk: "思考中…",
      goAuth: "去授权",
      authMissing: "未授权 {p}。请到选项页点“授权当前域名”。",
      goSettings: "去设置",
      noKey: "尚未配置 AI。",
      emptyHint: "提炼当前仓库的 README：摘要、要点、技术栈、快速开始；再基于它提问。",
      emptyNoReadme: "当前页面没有 README。请打开仓库首页后再试。",
      btnSummarize: "提炼 README",
      btnSettings: "设置",
      optTitle: "README Refine · 设置",
      optSub: "配置 AI 与历史策略。保存时会请求该 AI 域名的访问权限。",
      permUnknown: "权限状态：未知",
      permGranted: "权限状态：已授权 {p}",
      permMissing: "权限状态：未授权 {p}",
      hintTest: "测试连接请求 /models，不消耗对话额度。",
      useTitle: "使用",
      use1: "打开任意 GitHub、Hugging Face 或 ModelScope 仓库首页，点右下角悬浮球。",
      use2: "点「提炼 README」生成摘要、要点、技术栈、快速开始。",
      use3: "在底部输入框基于 README 提问。",
      use4: "右上角可切换浅色/深色、查看对话历史；底部可切换语言、思考与卡片/抽屉。",
      hintContext: "上下文只包含 README 正文、仓库元信息与顶层文件列表，不抓源码；超过 5 万字符会截断。历史按仓库保存在本机，过期自动清理。",
      authOk: "已授权 {p}",
      authFail: "未授权；请求会被浏览器拦截",
      testOk: "连接成功，可回仓库页提炼",
      testFail: "测试失败：",
      savedOk: "已保存并授权",
      savedNoAuth: "已保存，但域名未授权；点“授权当前域名”",
      baseInvalid: "Base URL 无效",
      keyMissing: "先填写 API Key",
      modelMissing: "填写模型名",
      cleared: "已清空历史",
      confirmClear: "清空所有仓库的提炼与对话历史？",
      savedPanel: "已保存；若请求失败，点“打开选项页”授权域名",
      clearedRepo: "已清空本仓库会话",
      needKey: "先配置 API Key",
      needReadme: "未找到 README，请打开仓库首页",
      needSummary: "先提炼 README"
    },
    en: {
      setTitle: "Config",
      fBase: "Base URL",
      fModel: "Model",
      fKey: "API key",
      fLanguage: "Language",
      fTtl: "History TTL",
      fForm: "Default form",
      fPrompt: "GitHub prompt",
      fPromptModel: "Model prompt (HF / ModelScope)",
      phPrompt: "Leave empty to use the default prompt",
      phAsk: "ask about this repo…",
      optCard: "Card",
      optDrawer: "Drawer",
      ttl1: "1 hour",
      ttl6: "6 hours",
      ttl12: "12 hours",
      ttl24: "24 hours",
      ttl168: "7 days",
      btnSave: "Save",
      btnOpenOptions: "Open options",
      btnAuth: "Authorize current domain",
      btnTest: "Test connection",
      btnClear: "Clear",
      btnThink: "Think",
      thinkTitle: "Thinking mode (requires model support for enable_thinking)",
      btnFormTitle: "Toggle card / drawer",
      btnClearAll: "Clear all history",
      btnHistory: "History",
      histTitle: "Chat history",
      histEmpty: "No history saved with a retention of 12 hours or more",
      histDelete: "Delete selected",
      histDeleted: "Deleted selected records",
      histClose: "Close",
      histMsgs: "{n} Q&A",
      histMeta: "kept {h}h · {age}",
      hfTypeModel: "Model",
      hfTypeDataset: "Dataset",
      hfTypeSpace: "Space",
      hfTypeRepo: "Repo",
      releaseTitle: "latest release",
      releaseAssets: "assets ({n})",
      copy: "Copy",
      copied: "Copied",
      copyFail: "Copy failed",
      noteAuth: "Authorize the AI domain before requests: Open options → Authorize current domain.",
      statusIdle: "idle",
      statusParsed: "readme parsed",
      statusError: "error",
      statusSummary: "summarizing… {s}s",
      statusAsk: "thinking… {s}s",
      loadingSummary: "parsing readme…",
      loadingAsk: "thinking…",
      goAuth: "Authorize",
      authMissing: "Not authorized for {p}. Open options and click “Authorize current domain”.",
      goSettings: "Settings",
      noKey: "AI is not configured.",
      emptyHint: "Summarize this repo's README into summary, key points, stack, quick start; then ask about it.",
      emptyNoReadme: "No README on this page. Open a repository home page first.",
      btnSummarize: "Summarize README",
      btnSettings: "Settings",
      optTitle: "README Refine · Settings",
      optSub: "Configure AI and history. Saving requests access to the AI domain.",
      permUnknown: "Permission: unknown",
      permGranted: "Permission: granted {p}",
      permMissing: "Permission: not granted {p}",
      hintTest: "Test calls /models; no chat usage.",
      useTitle: "Usage",
      use1: "Open any GitHub, Hugging Face or ModelScope repository home page and click the floating button.",
      use2: "Click Summarize README for summary, key points, stack and quick start.",
      use3: "Ask follow-up questions in the bottom input.",
      use4: "Use the header to switch light/dark and open chat history; the footer switches language, thinking and card/drawer.",
      hintContext: "Context includes only README text, repo metadata and top-level files; no source code. Over 50k chars is truncated. History is stored locally per repo and cleaned on expiry.",
      authOk: "Authorized {p}",
      authFail: "Not authorized; requests will be blocked",
      testOk: "Connected. Return to the repo page.",
      testFail: "Test failed: ",
      savedOk: "Saved and authorized",
      savedNoAuth: "Saved, but domain not authorized; click Authorize current domain",
      baseInvalid: "Invalid Base URL",
      keyMissing: "Enter an API key first",
      modelMissing: "Enter a model",
      cleared: "History cleared",
      confirmClear: "Clear summaries and chats for all repos?",
      savedPanel: "Saved; if requests fail, open options and authorize the domain",
      clearedRepo: "Cleared this repo's session",
      needKey: "Configure an API key first",
      needReadme: "No README found; open a repository home page",
      needSummary: "Summarize the README first"
    }
  };

  function t(lang, key) {
    const dict = I18N[lang === "en" ? "en" : "zh"];
    if (dict[key] != null) return dict[key];
    return I18N.zh[key] != null ? I18N.zh[key] : key;
  }

  const RR = { LIMIT, truncate, parseSummary, ttlMs, originPattern, repoFromPath, repoFromLocation, repoFromKey, repoTypeLabel, historyEntries, modelscopeReadme, ageText, I18N, t };
  g.RR = RR;
  if (typeof module !== "undefined" && module.exports) module.exports = RR;
})(typeof globalThis !== "undefined" ? globalThis : this);
