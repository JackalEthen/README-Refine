const api = typeof browser !== "undefined" ? browser : chrome;

const ALARM = "rr-clean";
const MAX_REPOS = 50;

function originPattern(baseUrl) {
  try {
    const u = new URL(String(baseUrl || "").trim());
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return u.protocol + "//" + u.hostname + "/*";
  } catch (e) {
    return null;
  }
}

async function permissionGranted(origin) {
  if (!origin) return false;
  try {
    return await api.permissions.contains({ origins: [origin] });
  } catch (e) {
    return true;
  }
}

async function testAI(settings) {
  const base = String(settings.baseUrl || "").trim().replace(/\/+$/, "");
  const origin = originPattern(base);
  if (!origin) return { ok: false, error: "Base URL 无效" };
  if (!(await permissionGranted(origin))) {
    return { ok: false, code: "NO_PERMISSION", origin, error: "未授权 " + origin + "。请到选项页点“授权当前域名”。" };
  }
  if (!settings.apiKey) return { ok: false, error: "未配置 API Key" };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(base + "/models", {
      headers: { Authorization: "Bearer " + settings.apiKey },
      signal: ctrl.signal
    });
    const text = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      error: res.ok ? "" : "HTTP " + res.status + "：" + text.slice(0, 200)
    };
  } catch (e) {
    return { ok: false, code: "NETWORK", error: "连接失败：" + (e && e.message ? e.message : String(e)) };
  } finally {
    clearTimeout(timer);
  }
}

async function readSessions() {
  const data = await api.storage.local.get("sessions");
  return data.sessions && typeof data.sessions === "object" ? data.sessions : {};
}

async function writeSessions(sessions) {
  await api.storage.local.set({ sessions });
}

async function clean() {
  const sessions = await readSessions();
  const now = Date.now();
  let changed = false;
  const rows = [];
  for (const [nwo, s] of Object.entries(sessions)) {
    if (!s || !s.expiresAt || s.expiresAt <= now) {
      delete sessions[nwo];
      changed = true;
      continue;
    }
    rows.push([nwo, s]);
  }
  rows.sort((a, b) => (b[1].createdAt || 0) - (a[1].createdAt || 0));
  for (const [nwo] of rows.slice(MAX_REPOS)) {
    delete sessions[nwo];
    changed = true;
  }
  if (changed) await writeSessions(sessions);
  return { ok: true, kept: Object.keys(sessions).length };
}

async function latestRelease(owner, repo) {
  const url = "https://api.github.com/repos/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo) + "/releases/latest";
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      signal: ctrl.signal
    });
    if (res.status === 404) return { ok: true, none: true };
    if (!res.ok) return { ok: false, error: "GitHub API " + res.status };
    const d = await res.json();
    return {
      ok: true,
      release: {
        tag: String(d.tag_name || ""),
        name: String(d.name || ""),
        url: String(d.html_url || ""),
        assets: Array.isArray(d.assets)
          ? d.assets.map((a) => ({
              name: String(a.name || ""),
              url: String(a.browser_download_url || ""),
              size: Number(a.size || 0)
            }))
          : []
      }
    };
  } catch (e) {
    return { ok: false, error: "GitHub 请求失败：" + (e && e.message ? e.message : String(e)) };
  } finally {
    clearTimeout(timer);
  }
}

async function callAI(settings, messages) {
  const base = String(settings.baseUrl || "").trim().replace(/\/+$/, "");
  if (!base) return { ok: false, error: "未配置 Base URL" };
  const origin = originPattern(base);
  if (!origin) return { ok: false, error: "Base URL 无效" };
  if (!(await permissionGranted(origin))) {
    return { ok: false, code: "NO_PERMISSION", origin, error: "未授权 " + origin + "。请到选项页点“授权当前域名”。" };
  }
  if (!settings.apiKey) return { ok: false, error: "未配置 API Key" };
  if (!settings.model) return { ok: false, error: "未配置模型名" };
  const url = base + "/chat/completions";
  const payload = { model: settings.model, messages, temperature: 0.2, stream: false };
  const hasThinking = typeof settings.thinking === "boolean";
  if (hasThinking) payload.enable_thinking = settings.thinking;
  const request = (body) => fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + settings.apiKey
    },
    body: JSON.stringify(body)
  });
  let res;
  let text;
  try {
    res = await request(payload);
    text = await res.text();
    if (res.status === 400 && hasThinking && /enable_thinking/i.test(text)) {
      const retry = { ...payload };
      delete retry.enable_thinking;
      res = await request(retry);
      text = await res.text();
    }
  } catch (e) {
    return { ok: false, code: "NETWORK", error: "请求失败：" + (e && e.message ? e.message : String(e)) + "。可在选项页点“测试连接”查看原因。" };
  }
  if (!res.ok) {
    return { ok: false, error: "AI " + res.status + "：" + text.slice(0, 300) };
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    return { ok: false, error: "AI 返回了非 JSON 响应" };
  }
  const choice = data && data.choices && data.choices[0];
  const content = choice && choice.message ? choice.message.content : "";
  if (!content) {
    const reason = choice && choice.finish_reason ? "（finish_reason: " + choice.finish_reason + "）" : "";
    const thinking = choice && choice.message && choice.message.reasoning_content ? "；只返回了 reasoning_content" : "";
    return { ok: false, error: "AI 返回为空" + reason + thinking };
  }
  return { ok: true, content: String(content) };
}

async function ensureAlarm() {
  try {
    await api.alarms.create(ALARM, { periodInMinutes: 30 });
  } catch (e) {}
}

api.runtime.onInstalled.addListener(() => {
  ensureAlarm();
  clean();
});

api.runtime.onStartup.addListener(() => {
  ensureAlarm();
  clean();
});

api.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM) clean();
});

if (api.action && api.action.onClicked) {
  api.action.onClicked.addListener(() => {
    api.runtime.openOptionsPage();
  });
}

api.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || !msg.type) return;
  if (msg.type === "RR_AI") {
    callAI(msg.settings || {}, msg.messages || [])
      .then(sendResponse)
      .catch((e) => sendResponse({ ok: false, error: "后台错误：" + (e && e.message ? e.message : String(e)) }));
    return true;
  }
  if (msg.type === "RR_TEST") {
    testAI(msg.settings || {})
      .then(sendResponse)
      .catch((e) => sendResponse({ ok: false, error: String(e) }));
    return true;
  }
  if (msg.type === "RR_RELEASE") {
    latestRelease(msg.owner, msg.repo)
      .then(sendResponse)
      .catch((e) => sendResponse({ ok: false, error: String(e) }));
    return true;
  }
  if (msg.type === "RR_PERM") {
    const origin = originPattern(msg.baseUrl);
    permissionGranted(origin)
      .then((granted) => sendResponse({ ok: true, granted, origin }))
      .catch((e) => sendResponse({ ok: false, error: String(e) }));
    return true;
  }
  if (msg.type === "RR_CLEAN") {
    clean()
      .then(sendResponse)
      .catch((e) => sendResponse({ ok: false, error: String(e) }));
    return true;
  }
  if (msg.type === "RR_OPEN_OPTIONS") {
    const url = api.runtime.getURL("src/options/options.html") + (msg.auth ? "?auth=1" : "");
    try {
      const p = api.tabs.create({ url });
      if (p && p.catch) p.catch(() => api.runtime.openOptionsPage());
    } catch (e) {
      api.runtime.openOptionsPage();
    }
    sendResponse({ ok: true });
    return false;
  }
});
