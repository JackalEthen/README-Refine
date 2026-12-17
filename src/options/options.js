const api = typeof browser !== "undefined" ? browser : chrome;
const RR = window.RR;
const DEFAULTS = {
  baseUrl: "https://api.deepseek.com/v1",
  model: "deepseek-chat",
  apiKey: "",
  language: "zh",
  ttlHours: 24,
  defaultForm: "card",
  promptOverride: "",
  promptOverrideModel: "",
  thinking: false,
  theme: "light"
};

const $ = (id) => document.getElementById(id);

function L(key) {
  return RR.t($("lang").value, key);
}

function applyLang(lang) {
  const l = lang === "en" ? "en" : "zh";
  document.documentElement.lang = l === "en" ? "en" : "zh-CN";
  document.title = RR.t(l, "optTitle");
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    n.textContent = RR.t(l, n.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((n) => {
    n.placeholder = RR.t(l, n.dataset.i18nPh);
  });
  if ($("hist-modal") && !$("hist-modal").classList.contains("hidden")) renderHistory();
}

function formSettings() {
  return {
    baseUrl: $("base").value.trim(),
    model: $("model").value.trim(),
    apiKey: $("key").value.trim(),
    language: $("lang").value,
    ttlHours: Number($("ttl").value),
    defaultForm: $("form").value,
    promptOverride: $("prompt").value.trim(),
    promptOverrideModel: $("prompt-model").value.trim()
  };
}

async function storedSettings() {
  try {
    const data = await api.storage.local.get("settings");
    return { ...DEFAULTS, ...(data.settings || {}) };
  } catch (e) {
    return { ...DEFAULTS };
  }
}

async function load() {
  const settings = await storedSettings();
  $("base").value = settings.baseUrl;
  $("model").value = settings.model;
  $("key").value = settings.apiKey;
  $("lang").value = settings.language;
  $("ttl").value = String(settings.ttlHours);
  $("form").value = settings.defaultForm;
  $("prompt").value = settings.promptOverride || "";
  $("prompt-model").value = settings.promptOverrideModel || "";
  applyLang(settings.language);
  refreshPermission(settings.baseUrl);
  if (new URLSearchParams(location.search).has("auth")) {
    const btn = $("auth");
    btn.classList.add("pulse");
    btn.scrollIntoView({ block: "center" });
  }
}

async function refreshPermission(base) {
  const pattern = RR.originPattern(base);
  if (!pattern) {
    $("perm").textContent = L("baseInvalid");
    return;
  }
  try {
    const has = await api.permissions.contains({ origins: [pattern] });
    $("perm").textContent = L(has ? "permGranted" : "permMissing").replace("{p}", pattern);
  } catch (e) {
    $("perm").textContent = L("permUnknown");
  }
}

function note(text, bad) {
  $("status").textContent = text;
  $("status").className = "status" + (bad ? " bad" : "");
  clearTimeout(note.timer);
  note.timer = setTimeout(() => { $("status").textContent = ""; }, 6000);
}

async function requestPermission() {
  const pattern = RR.originPattern($("base").value.trim());
  if (!pattern) {
    note(L("baseInvalid"), true);
    return { pattern: null, granted: false };
  }
  let granted = false;
  try {
    granted = await api.permissions.request({ origins: [pattern] });
  } catch (e) {
    granted = false;
  }
  await refreshPermission($("base").value.trim());
  return { pattern, granted };
}

$("auth").onclick = async () => {
  const { pattern, granted } = await requestPermission();
  if (!pattern) return;
  if (granted) note(L("authOk").replace("{p}", pattern));
  else note(L("authFail"), true);
};

$("test").onclick = async () => {
  const settings = formSettings();
  if (!RR.originPattern(settings.baseUrl)) return note(L("baseInvalid"), true);
  if (!settings.apiKey) return note(L("keyMissing"), true);
  let res;
  try {
    res = await api.runtime.sendMessage({ type: "RR_TEST", settings });
  } catch (e) {
    return note(L("testFail") + e.message, true);
  }
  if (res && res.ok) return note(L("testOk"));
  if (res && res.code === "NO_PERMISSION") {
    note(L("permMissing").replace("{p}", res.origin || ""), true);
    $("auth").classList.add("pulse");
    return;
  }
  note((res && res.error) || L("testFail"), true);
};

$("save").onclick = async () => {
  const form = formSettings();
  if (!RR.originPattern(form.baseUrl)) return note(L("baseInvalid"), true);
  if (!form.model) return note(L("modelMissing"), true);
  const { granted } = await requestPermission();
  const current = await storedSettings();
  await api.storage.local.set({ settings: { ...current, ...form } });
  if (granted) note(L("savedOk"));
  else note(L("savedNoAuth"), true);
};

$("clear").onclick = async () => {
  if (!confirm(L("confirmClear"))) return;
  await api.storage.local.set({ sessions: {} });
  note(L("cleared"));
  if (!$("hist-modal").classList.contains("hidden")) await refreshHistory();
};

let histData = [];

function siteName(site) {
  if (site === "huggingface") return "Hugging Face";
  if (site === "modelscope") return "ModelScope";
  return "GitHub";
}

async function readSessions() {
  try {
    const data = await api.storage.local.get("sessions");
    return data.sessions && typeof data.sessions === "object" ? data.sessions : {};
  } catch (e) {
    return {};
  }
}

function renderHistory() {
  const lang = $("lang").value;
  const list = $("hist-list");
  list.textContent = "";
  $("hist-count").textContent = histData.length ? String(histData.length) : "";
  $("hist-del").disabled = true;
  if (!histData.length) {
    const empty = document.createElement("div");
    empty.className = "hist-empty";
    empty.textContent = RR.t(lang, "histEmpty");
    list.appendChild(empty);
    return;
  }
  for (const entry of histData) {
    const row = document.createElement("div");
    row.className = "hist-row";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.className = "hist-check";
    cb.dataset.key = entry.key;
    cb.setAttribute("aria-label", entry.repo.nwo);
    cb.onchange = () => {
      $("hist-del").disabled = !Array.from($("hist-list").querySelectorAll(".hist-check")).some((c) => c.checked);
    };
    const open = document.createElement("button");
    open.type = "button";
    open.className = "hist-open";
    const top = document.createElement("div");
    top.className = "hist-top";
    const badge = document.createElement("span");
    badge.className = "hist-badge";
    badge.textContent = siteName(entry.repo.site);
    const name = document.createElement("span");
    name.className = "hist-name";
    name.textContent = entry.repo.nwo;
    top.appendChild(badge);
    top.appendChild(name);
    const meta = document.createElement("div");
    meta.className = "hist-meta";
    meta.textContent = [
      RR.repoTypeLabel(entry.repo, lang),
      RR.t(lang, "histMsgs").replace("{n}", String(entry.messageCount)),
      RR.t(lang, "histMeta")
        .replace("{h}", String(entry.ttlHours))
        .replace("{age}", RR.ageText(entry.createdAt, undefined, lang))
    ].join(" · ");
    open.appendChild(top);
    open.appendChild(meta);
    const sum = entry.summary && entry.summary.summary ? String(entry.summary.summary) : "";
    if (sum) {
      const s = document.createElement("div");
      s.className = "hist-sum";
      s.textContent = sum;
      open.appendChild(s);
    }
    open.onclick = () => openHistoryEntry(entry);
    row.appendChild(cb);
    row.appendChild(open);
    list.appendChild(row);
  }
}

async function refreshHistory() {
  const sessions = await readSessions();
  histData = RR.historyEntries(sessions, Date.now());
  renderHistory();
}

async function openHistory() {
  $("hist-modal").classList.remove("hidden");
  await refreshHistory();
}

function closeHistory() {
  $("hist-modal").classList.add("hidden");
}

async function openHistoryEntry(entry) {
  if (!entry || !entry.url) return;
  try {
    await api.storage.local.set({ openKey: entry.key, openAt: Date.now() });
  } catch (e) {}
  location.href = entry.url;
}

$("history").onclick = () => openHistory();
$("hist-close").onclick = () => closeHistory();
$("hist-modal").addEventListener("click", (e) => {
  if (e.target === $("hist-modal")) closeHistory();
});
$("hist-del").onclick = async () => {
  const keys = Array.from($("hist-list").querySelectorAll(".hist-check")).filter((c) => c.checked).map((c) => c.dataset.key);
  if (!keys.length) return;
  const sessions = await readSessions();
  for (const key of keys) delete sessions[key];
  await api.storage.local.set({ sessions });
  note(L("histDeleted"));
  await refreshHistory();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeHistory();
});

$("base").addEventListener("change", () => refreshPermission($("base").value.trim()));
$("lang").addEventListener("change", () => {
  applyLang($("lang").value);
  refreshPermission($("base").value.trim());
});

load();
