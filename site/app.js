// WORLDENDER Mods — Static GitHub Pages Catalog (zero innerHTML, strict URL & .honmod checks)

const I18N = {
  en: {
    skipToMods: "Skip to mods",
    navMods: "Mods",
    navApp: "Ender ModMan",
    navInstall: "Install Guide",
    connectCatalog: "Connect Catalog",
    heroEyebrow: "HoN Reborn · Free Community Mods",
    heroSub:
      "Preview screenshots and download raw .honmod files directly — no .exe required. Or use open-source Ender ModMan as a companion downloader alongside Newerth Forge.",
    browseMods: (n) => (n ? `Browse Mods (${n})` : "Browse Mods"),
    getApp: (v) => (v ? `Get Ender ModMan ${v}` : "Get Ender ModMan"),
    trustRaw: "Raw .honmod · No .exe required",
    trustMit: "MIT Open Source",
    trustForge: "Works with Newerth Forge",
    trustHash: "SHA-256 Checksums",
    externalCatalog: "External Catalog",
    externalWarn: "External feed — only download .honmod files from creators you trust.",
    copyShareLink: "Copy link",
    backToOfficial: "Back to WORLDENDER",
    modCount: (n) => (n === 1 ? "1 mod" : `${n} mods`),
    updatedOn: (d) => `Auto-synced catalog · Updated ${d}`,
    searchPlaceholder: "Search mods...",
    allCategories: "All",
    sortLabel: "Sort mods",
    sortName: "Name (A–Z)",
    sortUpdated: "Recently updated",
    sortCategory: "Category",
    loading: "Loading catalog...",
    noMatches: "No mods match your current search or filter.",
    clearFilters: "Clear filters",
    photos: (n) => (n === 1 ? "1 photo" : `${n} photos`),
    requires: (name) => `Requires: ${name}`,
    heroBarsWarn: "Newerth Forge: turn off Custom Name and Profile in Settings",
    downloadHonmod: "Download .honmod",
    invalidDownload: "Blocked (not .honmod)",
    details: "Details",
    file: "File",
    updated: "Updated",
    gameVer: "Game version",
    website: "Website",
    openLink: "Open",
    changelog: "Changelog",
    copy: "Copy",
    copied: "Copied!",
    linkCopied: "Share link copied!",
    byAuthor: (a) => `by ${a}`,
    appTagline: "Optional companion · Open Source (MIT) · Windows 10/11",
    appDesc:
      "A lightweight portable Windows tool to preview, download, and update WORLDENDER mods straight into extensions\\mods. Connects only on demand — never auto-downloads or auto-applies. Keep launching and applying with Newerth Forge as usual.",
    downloadExe: (sz) => (sz ? `Download Ender-ModMan.exe (${sz})` : "Download Ender-ModMan.exe"),
    viewSource: "View Source",
    releaseNotes: "Release Notes",
    appDisclaimer:
      "Built directly from public source by GitHub Actions using locked dependencies. Unsigned binary — Windows SmartScreen may prompt on first run (More info → Run anyway; requires WebView2). Use at your own discretion, or download raw .honmod files above.",
    verifyTitle: "Verifiable Build",
    verifySub: "Confirm the downloaded .exe matches the official GitHub Actions release.",
    attestLabel: "GitHub Attestation",
    factSize: "Size",
    factPublished: "Released",
    factBase: "Based on",
    installTitle: "How to Install",
    installSub: "Works cleanly alongside Newerth Forge — no separate .exe required.",
    step1Title: "Download .honmod",
    step1Body:
      "Pick any mod from the catalog above and click Download .honmod. If a mod lists Ender Options Hub as a requirement, download it too.",
    step2Title: "Place in extensions\\mods",
    step2Body:
      "Copy the .honmod file into your HoN Reborn extensions\\mods folder (or add it directly inside Newerth Forge → Custom Mod).",
    step3Title: "Enable & Launch",
    step3Body:
      "Enable the mod in Newerth Forge, apply, and launch the game. Enable only one full HUD mod at a time (e.g. Emberforge, Ironbound, Dragonforge, or Pixelforge).",
    forgeNoteTitle: "Using Ender Hero Bars with Newerth Forge?",
    forgeNoteBody:
      "Disable Newerth Forge's custom name option first so the hero health bar doesn't conflict:",
    footerTag: "HoN Reborn Community Mods · MIT License",
    footerCredits:
      "Ender ModMan apply engine is based on HoNR_ModMan v2.0.2 by RedBear (with upstream credits to Notausgang, Project-KONGOR-Open-Source, and Chaca). Thanks to Newerth Forge.",
    footerRawRepo: "Raw .honmod Releases",
    footerSiteSource: "Site Source",
    cdTitle: "Connect a Mod Catalog",
    cdDesc:
      "Enter any creator's GitHub shorthand (owner/repo) or a direct HTTPS catalog.json URL to preview and download their .honmod files.",
    cdLabel: "Catalog URL or owner/repo",
    cdHint:
      "Note: Browsers require CORS headers (raw.githubusercontent.com or GitHub Pages work directly; GitHub Releases redirect without CORS — use Ender ModMan for release-hosted feeds). Only .honmod downloads are allowed.",
    cdConnect: "Connect",
    errInvalidUrl: "Please enter owner/repo or a valid HTTPS catalog.json URL.",
    errCorsRelease:
      "GitHub Releases links block browser CORS. Use raw.githubusercontent.com, GitHub Pages, or open this URL inside Ender ModMan.",
    errLoadCatalog: (msg) => `Could not load catalog: ${msg}`,
    errBadSchema: "Invalid catalog.json format (missing mods list).",
    errTooLarge: "Catalog file exceeds the 2 MB browser limit.",
  },
  th: {
    skipToMods: "ข้ามไปที่รายการม็อด",
    navMods: "ม็อดทั้งหมด",
    navApp: "Ender ModMan",
    navInstall: "วิธีลงม็อด",
    connectCatalog: "เชื่อมแคตตาล็อก",
    heroEyebrow: "HoN Reborn · ม็อดฟรีโดย WORLDENDER",
    heroSub:
      "ดูภาพพรีวิวและกดโหลดไฟล์ .honmod ตรง ๆ ได้เลยโดยไม่ต้องรัน .exe หรือใช้แอปโอเพนซอร์ส Ender ModMan เป็นตัวเสริมช่วยโหลด/อัปเดตคู่กับ Newerth Forge",
    browseMods: (n) => (n ? `ดูม็อดทั้งหมด (${n})` : "ดูม็อดทั้งหมด"),
    getApp: (v) => (v ? `โหลด Ender ModMan ${v}` : "โหลด Ender ModMan"),
    trustRaw: "ไฟล์ .honmod ตรง · ไม่ต้องใช้ .exe",
    trustMit: "โอเพนซอร์ส MIT",
    trustForge: "ใช้คู่ Newerth Forge ได้",
    trustHash: "มี SHA-256 ทุกไฟล์",
    externalCatalog: "แคตตาล็อกภายนอก",
    externalWarn: "ลิงก์แคตตาล็อกภายนอก — ควรโหลดเฉพาะไฟล์ .honmod จากครีเอเตอร์ที่ไว้ใจ",
    copyShareLink: "คัดลอกลิงก์",
    backToOfficial: "กลับไป WORLDENDER",
    modCount: (n) => `${n} ม็อด`,
    updatedOn: (d) => `ซิงก์แคตตาล็อกอัตโนมัติ · อัปเดต ${d}`,
    searchPlaceholder: "ค้นหาม็อด...",
    allCategories: "ทั้งหมด",
    sortLabel: "เรียงลำดับม็อด",
    sortName: "ชื่อ (A–Z)",
    sortUpdated: "อัปเดตล่าสุด",
    sortCategory: "หมวดหมู่",
    loading: "กำลังโหลดแคตตาล็อก...",
    noMatches: "ไม่พบม็อดที่ตรงกับคำค้นหาหรือหมวดที่เลือก",
    clearFilters: "ล้างตัวกรอง",
    photos: (n) => `${n} รูป`,
    requires: (name) => `ต้องมี: ${name}`,
    heroBarsWarn: "Newerth Forge: ปิด \"ชื่อและโปรไฟล์กำหนดเอง\" ในตั้งค่าก่อน",
    downloadHonmod: "โหลด .honmod",
    invalidDownload: "บล็อก (ไม่ใช่ .honmod)",
    details: "รายละเอียด",
    file: "ไฟล์",
    updated: "อัปเดต",
    gameVer: "เวอร์ชันเกม",
    website: "เว็บไซต์",
    openLink: "เปิด",
    changelog: "อัปเดตล่าสุด",
    copy: "คัดลอก",
    copied: "คัดลอกแล้ว!",
    linkCopied: "คัดลอกลิงก์แชร์แล้ว!",
    byAuthor: (a) => `โดย ${a}`,
    appTagline: "ตัวช่วยเสริม (ไม่บังคับ) · โอเพนซอร์ส (MIT) · Windows 10/11",
    appDesc:
      "โปรแกรมเล็ก ๆ พกพาได้สำหรับดูพรีวิว โหลด และอัปเดตม็อด WORLDENDER ลง extensions\\mods โดยตรง ต่อเน็ตเฉพาะตอนเปิดแท็บ/กดเช็ก ไม่โหลดหรือ Apply เอง และยังใช้ Newerth Forge เป็นตัวหลักในการรัน/Apply ได้เหมือนเดิม",
    downloadExe: (sz) => (sz ? `โหลด Ender-ModMan.exe (${sz})` : "โหลด Ender-ModMan.exe"),
    viewSource: "ดูซอร์สโค้ด",
    releaseNotes: "รายละเอียด Release",
    appDisclaimer:
      "บิลด์จากซอร์สโค้ดสาธารณะโดยตรงผ่าน GitHub Actions (ล็อก dependency) ไฟล์ยังไม่เซ็นใบรับรอง — Windows SmartScreen อาจเตือนครั้งแรก (กด More info → Run anyway, ต้องมี WebView2) โปรดใช้วิจารณญาณ หรือโหลดไฟล์ .honmod ตรงด้านบนแทน",
    verifyTitle: "ตรวจความถูกต้องของไฟล์",
    verifySub: "เช็กว่าไฟล์ .exe ที่โหลดมาตรงกับที่ GitHub Actions บิลด์จากโค้ดจริง",
    attestLabel: "GitHub Attestation",
    factSize: "ขนาด",
    factPublished: "ปล่อยเมื่อ",
    factBase: "อิงจาก",
    installTitle: "วิธีติดตั้งม็อด",
    installSub: "ใช้คู่กับ Newerth Forge ได้เลย — ไม่จำเป็นต้องโหลด .exe แยก",
    step1Title: "ดาวน์โหลด .honmod",
    step1Body:
      "เลือกม็อดจากรายการด้านบนแล้วกดโหลด .honmod ถ้าม็อดไหนขึ้นว่าต้องใช้ Ender Options Hub ให้โหลดคู่กันไปด้วย",
    step2Title: "วางใน extensions\\mods",
    step2Body:
      "คัดลอกไฟล์ .honmod ไปวางในโฟลเดอร์ extensions\\mods ของ HoN Reborn (หรือกดเพิ่มตรงใน Newerth Forge → Custom Mod)",
    step3Title: "เปิดใช้งาน & เข้าเกม",
    step3Body:
      "เปิดสวิตช์ม็อดใน Newerth Forge กด Apply แล้วเข้าเกมได้เลย (ม็อด HUD เต็มอย่าง Emberforge / Ironbound / Dragonforge / Pixelforge เปิดได้ทีละตัว)",
    forgeNoteTitle: "ใช้ Ender Hero Bars คู่กับ Newerth Forge?",
    forgeNoteBody: "อย่าลืมปิดตัวคัสตอมเนมใน Newerth Forge ก่อนเพื่อไม่ให้หลอดเลือดชนกัน:",
    footerTag: "ม็อดคอมมูนิตี้ HoN Reborn · สัญญาอนุญาต MIT",
    footerCredits:
      "ระบบ Apply ของ Ender ModMan อิงจาก HoNR_ModMan v2.0.2 โดย RedBear (พร้อมเครดิตต้นฉบับ Notausgang, Project-KONGOR-Open-Source, Chaca) และขอบคุณทีม Newerth Forge",
    footerRawRepo: "โหลด .honmod ตรง (GitHub)",
    footerSiteSource: "ซอร์สโค้ดเว็บนี้",
    cdTitle: "เชื่อมต่อแคตตาล็อกม็อด",
    cdDesc:
      "ใส่ชื่อ repo แบบ owner/repo หรือลิงก์ HTTPS ของไฟล์ catalog.json เพื่อดูพรีวิวและโหลดไฟล์ .honmod ของครีเอเตอร์คนอื่น",
    cdLabel: "ลิงก์ Catalog URL หรือ owner/repo",
    cdHint:
      "หมายเหตุ: เบราว์เซอร์ต้องใช้ลิงก์ที่เปิด CORS (เช่น raw.githubusercontent.com หรือ GitHub Pages — ลิงก์ GitHub Releases ไม่เปิด CORS ให้ใช้แอป Ender ModMan แทน) และอนุญาตเฉพาะไฟล์ .honmod เท่านั้น",
    cdConnect: "เชื่อมต่อ",
    errInvalidUrl: "กรุณากรอก owner/repo หรือลิงก์ HTTPS ของ catalog.json ที่ถูกต้อง",
    errCorsRelease:
      "ลิงก์ GitHub Releases ถูกบล็อก CORS บนเบราว์เซอร์ ให้ใช้ raw.githubusercontent.com / GitHub Pages หรือเปิดในแอป Ender ModMan แทน",
    errLoadCatalog: (msg) => `โหลดแคตตาล็อกไม่สำเร็จ: ${msg}`,
    errBadSchema: "รูปแบบไฟล์ catalog.json ไม่ถูกต้อง (ไม่พบรายการ mods)",
    errTooLarge: "ไฟล์ catalog.json ใหญ่เกิน 2 MB",
  },
};

const RESERVED_WIN = new Set([
  "CON", "PRN", "AUX", "NUL",
  "COM1", "COM2", "COM3", "COM4", "COM5", "COM6", "COM7", "COM8", "COM9",
  "LPT1", "LPT2", "LPT3", "LPT4", "LPT5", "LPT6", "LPT7", "LPT8", "LPT9",
]);

const MAX_CATALOG_BYTES = 2 * 1024 * 1024;
const LOCAL_CATALOG = "./catalog.json";
const LOCAL_APP_RELEASE = "./app-release.json";
const DEFAULT_ATTEST = "gh attestation verify Ender-ModMan.exe --owner nightkungzeroone";

const state = {
  lang: detectInitialLang(),
  catalog: null,
  customUrl: "",
  appRelease: null,
  query: "",
  category: "ALL",
  sort: "name",
  lb: { modName: "", images: [], index: 0 },
};

const $ = (id) => document.getElementById(id);

function detectInitialLang() {
  try {
    const saved = localStorage.getItem("we_lang");
    if (saved === "en" || saved === "th") return saved;
  } catch {
    // Ignore storage failures
  }
  return navigator.language?.toLowerCase().startsWith("th") ? "th" : "en";
}

function t(key, ...args) {
  const val = I18N[state.lang]?.[key] ?? I18N.en[key] ?? key;
  return typeof val === "function" ? val(...args) : val;
}

function el(tag, props, ...children) {
  const node = document.createElement(tag);
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "className") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else if (k in node && k !== "list" && k !== "type" && k !== "form") node[k] = v;
      else node.setAttribute(k, v === true ? "" : String(v));
    }
  }
  for (const child of children.flat()) {
    if (child === undefined || child === null || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

function fixModName(s) {
  return String(s ?? "").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
}

function formatBytes(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return "";
  if (n >= 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${n} B`;
}

function formatVersion(raw) {
  const s = String(raw ?? "").trim();
  if (!s) return "";
  return /^v\d/i.test(s) ? s : /^\d/.test(s) ? `v${s}` : s;
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso).slice(0, 10);
  try {
    return new Intl.DateTimeFormat(state.lang === "th" ? "th-TH" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(d);
  } catch {
    return String(iso).slice(0, 10);
  }
}

function isLocalHost(host) {
  return host === "localhost" || host === "127.0.0.1";
}

function resolveSafeUrl(raw, baseUrl, allowHttp = false) {
  const s = String(raw ?? "").trim();
  if (!s) return null;
  try {
    const u = new URL(s, baseUrl || window.location.href);
    if (u.protocol === "https:") return u.toString();
    if (u.protocol === "http:" && (allowHttp || isLocalHost(u.hostname))) return u.toString();
    return null;
  } catch {
    return null;
  }
}

function isSafeHonmodFilename(raw) {
  const name = String(raw ?? "").trim();
  if (!name || name.length > 180) return false;
  if (name.includes("/") || name.includes("\\") || name.includes("..")) return false;
  if (name.startsWith(".") || name.endsWith(".") || name.endsWith(" ")) return false;
  if (/[\x00-\x1f:*?"<>|]/.test(name)) return false;
  if (!name.toLowerCase().endsWith(".honmod")) return false;
  const stem = name.split(".")[0].toUpperCase();
  return !RESERVED_WIN.has(stem);
}

function captionFromUrl(url) {
  try {
    const seg = decodeURIComponent(new URL(url).pathname.split("/").pop() || "");
    const stem = seg.replace(/\.[^.]+$/, "");
    return stem
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  } catch {
    return "";
  }
}

let toastTimer = null;
function showToast(msg) {
  const box = $("toast");
  box.textContent = msg;
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.hidden = true;
  }, 2000);
}

async function copyText(text, btn, toastMsg) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    if (btn) {
      const prev = btn.textContent;
      btn.textContent = t("copied");
      setTimeout(() => {
        btn.textContent = prev;
      }, 1500);
    }
    showToast(toastMsg || t("copied"));
  } catch {
    showToast("Copy failed");
  }
}

function applyStaticI18n() {
  document.documentElement.lang = state.lang;
  $("lang-en").setAttribute("aria-pressed", String(state.lang === "en"));
  $("lang-th").setAttribute("aria-pressed", String(state.lang === "th"));
  for (const node of document.querySelectorAll("[data-i18n]")) {
    const key = node.getAttribute("data-i18n");
    const val = t(key);
    if (typeof val === "string") node.textContent = val;
  }
  $("search-input").placeholder = t("searchPlaceholder");
  renderAppRelease();
  renderCatalog();
}

function setLang(lang) {
  if (lang !== "en" && lang !== "th") return;
  state.lang = lang;
  try {
    localStorage.setItem("we_lang", lang);
  } catch {
    // Ignore storage failures
  }
  applyStaticI18n();
}

function renderAppRelease() {
  const rel = state.appRelease;
  const ver = rel?.version || "v1.0.0";
  const sz = rel?.sizeBytes ? formatBytes(rel.sizeBytes) : "";
  $("hero-app-btn").textContent = t("getApp", ver);
  $("app-version-pill").textContent = ver;
  $("app-download-link").textContent = t("downloadExe", sz);
  if (rel?.downloadUrl) {
    const safe = resolveSafeUrl(rel.downloadUrl, window.location.href);
    if (safe) $("app-download-link").href = safe;
  }
  if (rel?.repoUrl) {
    const safe = resolveSafeUrl(rel.repoUrl, window.location.href);
    if (safe) $("app-source-link").href = safe;
  }
  if (rel?.releaseUrl) {
    const safe = resolveSafeUrl(rel.releaseUrl, window.location.href);
    if (safe) $("app-release-link").href = safe;
  }
  $("app-sha-value").textContent = rel?.sha256 || "—";
  $("app-size-val").textContent = sz || "—";
  $("app-date-val").textContent = rel?.publishedAt ? formatDate(rel.publishedAt) : "—";
  $("app-attest-value").textContent = DEFAULT_ATTEST;
}

function getFilteredMods() {
  const mods = state.catalog?.mods ?? [];
  const q = state.query.trim().toLowerCase();
  const cat = state.category;

  const filtered = mods.filter((m) => {
    if (cat !== "ALL" && (m.category || "Other") !== cat) return false;
    if (!q) return true;
    const hay = [m.name, m.modName, m.author, m.category, m.summary, ...(m.tags || [])]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  filtered.sort((a, b) => {
    if (state.sort === "updated") {
      return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
    }
    if (state.sort === "category") {
      const c = String(a.category || "").localeCompare(String(b.category || ""));
      if (c !== 0) return c;
    }
    return String(a.name || "").localeCompare(String(b.name || ""));
  });

  return filtered;
}

function renderCategories() {
  const wrap = $("category-pills");
  wrap.replaceChildren();
  const mods = state.catalog?.mods ?? [];
  if (!mods.length) return;

  const counts = new Map();
  for (const m of mods) {
    const c = (m.category || "Other").trim() || "Other";
    counts.set(c, (counts.get(c) || 0) + 1);
  }
  const cats = [...counts.keys()].sort((a, b) => a.localeCompare(b));
  if (state.category !== "ALL" && !counts.has(state.category)) {
    state.category = "ALL";
  }

  const addPill = (value, label) => {
    wrap.append(
      el("button", {
        type: "button",
        className: "pill",
        "aria-pressed": String(state.category === value),
        text: label,
        onclick: () => {
          state.category = value;
          renderCatalog();
        },
      })
    );
  };

  addPill("ALL", `${t("allCategories")} (${mods.length})`);
  for (const c of cats) addPill(c, `${c} (${counts.get(c)})`);
}

function buildCoverFallback(iconUrl, modName) {
  const box = el("div", { className: "cover-fallback" });
  if (iconUrl) {
    const img = el("img", { src: iconUrl, alt: "", loading: "lazy", decoding: "async" });
    img.addEventListener("error", () => {
      box.replaceChildren(
        el("span", { className: "mod-icon-glyph", text: (modName || "?").slice(0, 1).toUpperCase() })
      );
    });
    box.append(img);
  } else {
    box.append(
      el("span", { className: "mod-icon-glyph", text: (modName || "?").slice(0, 1).toUpperCase() })
    );
  }
  return box;
}

function buildModCard(mod, index, totalVisible = 0) {
  const base = state.customUrl || window.location.href;
  const displayName = String(mod.name || mod.fileName || "Mod").trim() || "Mod";
  const iconUrl = resolveSafeUrl(mod.iconUrl, base);
  const rawPreviews = Array.isArray(mod.previews) && mod.previews.length
    ? mod.previews
    : mod.thumbnailUrl
      ? [mod.thumbnailUrl]
      : [];
  const previews = rawPreviews.map((u) => resolveSafeUrl(u, base)).filter(Boolean);
  const coverUrl = previews[0] || null;
  const downloadUrl = resolveSafeUrl(mod.downloadUrl, base);
  const safeFile = isSafeHonmodFilename(mod.fileName);
  const webUrl = resolveSafeUrl(mod.webUrl, base, true);
  const normName = fixModName(mod.modName || mod.name);

  // Cover button
  const coverBtn = el("button", {
    type: "button",
    className: "cover-btn",
    disabled: previews.length === 0,
    "aria-label": previews.length ? `${displayName} — ${t("photos", previews.length)}` : displayName,
    onclick: () => openLightbox(displayName, previews, 0),
  });

  if (coverUrl) {
    const img = el("img", {
      className: "cover-img",
      src: coverUrl,
      alt: `${displayName} preview`,
      loading: index < 3 ? "eager" : "lazy",
      decoding: "async",
      fetchpriority: index < 3 ? "high" : "auto",
    });
    img.addEventListener("error", () => {
      img.remove();
      coverBtn.append(buildCoverFallback(iconUrl, mod.name));
    });
    coverBtn.append(img);
    if (previews.length > 1) {
      coverBtn.append(el("span", { className: "photo-badge tabular-nums", text: t("photos", previews.length) }));
    }
  } else {
    coverBtn.append(buildCoverFallback(iconUrl, mod.name));
  }

  // Icon
  const iconBox = el("div", { className: "mod-icon-box" });
  if (iconUrl) {
    const ic = el("img", { src: iconUrl, alt: "", loading: "lazy", decoding: "async" });
    ic.addEventListener("error", () => {
      iconBox.replaceChildren(
        el("span", { className: "mod-icon-glyph", text: (mod.name || "?").slice(0, 1).toUpperCase() })
      );
    });
    iconBox.append(ic);
  } else {
    iconBox.append(
      el("span", { className: "mod-icon-glyph", text: (mod.name || "?").slice(0, 1).toUpperCase() })
    );
  }

  const metaItems = [];
  if (mod.category) metaItems.push(el("span", { className: "chip", text: mod.category }));
  const ver = formatVersion(mod.version);
  if (ver) metaItems.push(el("span", { className: "chip chip-ver tabular-nums", text: ver }));
  if (mod.author) metaItems.push(el("span", { text: t("byAuthor", mod.author) }));

  const head = el(
    "div",
    { className: "card-head" },
    iconBox,
    el(
      "div",
      { className: "card-title-col" },
      el("h3", { className: "mod-name", text: mod.name || mod.fileName || "Untitled" }),
      el("div", { className: "card-meta-row" }, metaItems)
    )
  );

  // Requirements chips
  const reqs = Array.isArray(mod.requirements) ? mod.requirements.filter(Boolean) : [];
  const reqRow = reqs.length
    ? el(
        "div",
        { className: "req-row" },
        reqs.map((r) =>
          el("button", {
            type: "button",
            className: "req-chip",
            text: t("requires", r),
            onclick: () => {
              state.category = "ALL";
              state.query = r;
              $("search-input").value = r;
              $("search-clear").hidden = false;
              renderCatalog();
            },
          })
        )
      )
    : null;

  // Compact compatibility note
  const noteText =
    normName === "enderherobars" && !state.customUrl
      ? t("heroBarsWarn")
      : typeof mod.notes === "string" && mod.notes.trim()
        ? mod.notes.trim()
        : "";
  const warnEl = noteText ? el("p", { className: "card-warn", text: noteText }) : null;

  // Download CTA (strictly .honmod only)
  const dlNode =
    downloadUrl && safeFile
      ? el("a", {
          className: "ember-btn dl-btn",
          href: downloadUrl,
          download: mod.fileName,
          rel: "noopener noreferrer",
          text: t("downloadHonmod"),
        })
      : el("span", { className: "outline-btn dl-btn btn-disabled", text: t("invalidDownload") });

  const actions = el(
    "div",
    { className: "card-actions" },
    el("span", { className: "file-size tabular-nums", text: formatBytes(mod.sizeBytes) }),
    dlNode
  );

  // Native <details> accordion
  const rows = [];
  if (mod.fileName) {
    rows.push(el("div", { className: "details-row" }, el("dt", { text: t("file") }), el("dd", { className: "selectable", text: mod.fileName })));
  }
  if (mod.updatedAt) {
    rows.push(el("div", { className: "details-row" }, el("dt", { text: t("updated") }), el("dd", { text: formatDate(mod.updatedAt) })));
  }
  if (mod.gameVersion) {
    rows.push(el("div", { className: "details-row" }, el("dt", { text: t("gameVer") }), el("dd", { text: mod.gameVersion })));
  }
  if (mod.sha256 && /^[a-f0-9]{64}$/i.test(mod.sha256.trim())) {
    const sha = mod.sha256.trim().toLowerCase();
    const copyBtn = el("button", {
      type: "button",
      className: "mini-copy",
      text: t("copy"),
      onclick: (e) => copyText(sha, e.currentTarget),
    });
    rows.push(
      el(
        "div",
        { className: "details-row" },
        el("dt", { text: "SHA-256" }),
        el("dd", null, el("div", { className: "sha-inline" }, el("code", { text: `${sha.slice(0, 14)}…`, title: sha }), copyBtn))
      )
    );
  }
  if (webUrl) {
    rows.push(
      el(
        "div",
        { className: "details-row" },
        el("dt", { text: t("website") }),
        el("dd", null, el("a", { href: webUrl, target: "_blank", rel: "noopener noreferrer", text: t("openLink") }))
      )
    );
  }

  const detailsContent = el("div", { className: "details-grid" });
  if (mod.summary) detailsContent.append(el("p", { className: "details-summary-full", text: mod.summary }));
  if (mod.changelog) detailsContent.append(el("p", { className: "details-summary-full", text: `${t("changelog")}: ${mod.changelog}` }));
  if (rows.length) detailsContent.append(el("dl", { className: "details-grid" }, rows));

  const details = el("details", { className: "acc" }, el("summary", { text: t("details") }), detailsContent);

  const deferCard = totalVisible > 24 && index >= 9;
  const card = el(
    "article",
    { className: deferCard ? "mod-card is-deferred" : "mod-card" },
    coverBtn,
    el(
      "div",
      { className: "card-body" },
      head,
      mod.summary ? el("p", { className: "mod-summary", text: mod.summary }) : null,
      reqRow,
      warnEl,
      actions,
      details
    )
  );

  return card;
}

function renderCatalog() {
  const grid = $("mod-grid");
  const status = $("catalog-status");
  const cat = state.catalog;

  if (!cat) {
    grid.replaceChildren();
    return;
  }

  const total = cat.mods.length;
  $("mods-heading").textContent = cat.title || "WORLDENDER Mods";
  $("mod-count-pill").textContent = t("modCount", total);
  $("hero-browse-btn").textContent = t("browseMods", total);
  $("catalog-meta").textContent = cat.updatedAt ? t("updatedOn", formatDate(cat.updatedAt)) : "";

  const banner = $("custom-source-banner");
  if (state.customUrl) {
    banner.hidden = false;
    $("custom-source-title").textContent = `${t("externalCatalog")}: ${cat.title || ""}`;
    $("custom-source-url").textContent = state.customUrl;
  } else {
    banner.hidden = true;
  }

  renderCategories();
  const visible = getFilteredMods();

  if (visible.length === 0) {
    grid.replaceChildren();
    status.className = "status-box";
    status.replaceChildren(
      el("p", { text: t("noMatches") }),
      el("button", {
        type: "button",
        className: "outline-btn compact-btn",
        text: t("clearFilters"),
        onclick: () => {
          state.query = "";
          state.category = "ALL";
          $("search-input").value = "";
          $("search-clear").hidden = true;
          renderCatalog();
        },
      })
    );
    status.hidden = false;
    return;
  }

  status.hidden = true;
  const frag = document.createDocumentFragment();
  visible.forEach((m, i) => frag.append(buildModCard(m, i, visible.length)));
  grid.replaceChildren(frag);
}

async function fetchJsonBounded(url, maxBytes) {
  const resp = await fetch(url, { headers: { Accept: "application/json" } });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const cl = Number(resp.headers.get("content-length") || 0);
  if (cl > maxBytes) throw new Error(t("errTooLarge"));
  const text = await resp.text();
  if (new Blob([text]).size > maxBytes) throw new Error(t("errTooLarge"));
  return JSON.parse(text);
}

async function loadCatalog(customUrl = "") {
  const status = $("catalog-status");
  status.className = "status-box";
  status.textContent = t("loading");
  status.hidden = false;

  const target = customUrl || LOCAL_CATALOG;
  try {
    const data = await fetchJsonBounded(target, MAX_CATALOG_BYTES);
    if (!data || !Array.isArray(data.mods)) throw new Error(t("errBadSchema"));
    state.catalog = data;
    state.customUrl = customUrl;
    state.category = "ALL";
    state.query = "";
    $("search-input").value = "";
    $("search-clear").hidden = true;
    status.hidden = true;
    renderCatalog();
    return true;
  } catch (err) {
    const isCorsHint =
      customUrl &&
      /github\.com\/[^/]+\/[^/]+\/releases\//i.test(customUrl) &&
      err instanceof TypeError;
    const msg = isCorsHint ? t("errCorsRelease") : t("errLoadCatalog", err.message || String(err));
    if (customUrl) {
      status.hidden = Boolean(state.catalog);
      throw new Error(msg);
    }
    status.className = "status-box is-error";
    status.textContent = msg;
    status.hidden = false;
    return false;
  }
}

async function loadAppRelease() {
  try {
    const data = await fetchJsonBounded(LOCAL_APP_RELEASE, 256 * 1024);
    if (data && typeof data === "object") {
      state.appRelease = data;
      renderAppRelease();
    }
  } catch {
    // Keep defaults rendered in HTML
  }
}

function normalizeCustomInput(raw) {
  const trimmed = String(raw ?? "").trim();
  if (!trimmed) return null;
  if (!trimmed.includes("://") && !/\s/.test(trimmed)) {
    const parts = trimmed.split("/");
    const slug = /^[a-z0-9._-]{1,100}$/i;
    if (parts.length === 2 && parts.every((p) => slug.test(p) && p !== "." && p !== "..")) {
      return `https://raw.githubusercontent.com/${parts[0]}/${parts[1]}/main/catalog.json`;
    }
    return null;
  }
  return resolveSafeUrl(trimmed, window.location.href);
}

// Lightbox (native modal <dialog>)
const lightbox = $("lightbox");

function renderLightbox() {
  const { modName, images, index } = state.lb;
  const url = images[index];
  $("lb-title").textContent = modName;
  $("lb-caption").textContent = captionFromUrl(url);
  $("lb-counter").textContent = `${index + 1} / ${images.length}`;
  const img = $("lb-img");
  img.src = url;
  img.alt = `${modName} — ${captionFromUrl(url)}`;
  $("lb-prev").hidden = images.length <= 1;
  $("lb-next").hidden = images.length <= 1;

  const strip = $("lb-thumbs");
  strip.hidden = images.length <= 1;
  strip.replaceChildren(
    ...images.map((src, i) =>
      el(
        "button",
        {
          type: "button",
          className: "lb-thumb-btn",
          "aria-current": i === index ? "true" : "false",
          "aria-label": `${i + 1} / ${images.length}`,
          onclick: () => {
            state.lb.index = i;
            renderLightbox();
          },
        },
        el("img", { src, alt: "", loading: "lazy", decoding: "async" })
      )
    )
  );
}

function openLightbox(modName, images, startIndex = 0) {
  if (!images.length) return;
  state.lb = { modName, images, index: startIndex };
  renderLightbox();
  if (!lightbox.open) lightbox.showModal();
}

function stepLightbox(delta) {
  if (!lightbox.open || state.lb.images.length <= 1) return;
  const n = state.lb.images.length;
  state.lb.index = (state.lb.index + delta + n) % n;
  renderLightbox();
}

$("lb-prev").addEventListener("click", () => stepLightbox(-1));
$("lb-next").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    stepLightbox(-1);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    stepLightbox(1);
  }
});
lightbox.addEventListener("close", () => {
  lightbox.returnValue = "";
});

// Connect Catalog modal
const catalogDialog = $("catalog-dialog");
const cdInput = $("cd-input");
const cdError = $("cd-error");

function openCatalogDialog() {
  cdError.hidden = true;
  cdInput.value = state.customUrl || "";
  if (!catalogDialog.open) catalogDialog.showModal();
}

$("btn-open-catalog").addEventListener("click", openCatalogDialog);
catalogDialog.addEventListener("close", () => {
  catalogDialog.returnValue = "";
});

function updateUrlParam(catalogUrl) {
  const u = new URL(window.location.href);
  if (catalogUrl) u.searchParams.set("catalog", catalogUrl);
  else u.searchParams.delete("catalog");
  window.history.replaceState({}, "", u);
}

async function resetToOfficial() {
  updateUrlParam("");
  await loadCatalog("");
  if (catalogDialog.open) catalogDialog.close();
}

$("cd-reset").addEventListener("click", resetToOfficial);
$("btn-reset-source").addEventListener("click", resetToOfficial);
$("btn-share-source").addEventListener("click", () => {
  copyText(window.location.href, null, t("linkCopied"));
});

$("cd-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  cdError.hidden = true;
  const normalized = normalizeCustomInput(cdInput.value);
  if (!normalized) {
    cdError.textContent = t("errInvalidUrl");
    cdError.hidden = false;
    return;
  }
  const submitBtn = e.currentTarget.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  try {
    await loadCatalog(normalized);
    updateUrlParam(normalized);
    catalogDialog.close();
  } catch (err) {
    cdError.textContent = err.message || String(err);
    cdError.hidden = false;
  } finally {
    submitBtn.disabled = false;
  }
});

// Mandatory Safari fallback for <dialog closedby="any"> per modern-web-guidance
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e, dialog);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e, dialog)) dialog.close();
    });
  }
}

// Search, sort, language, copy buttons
const searchInput = $("search-input");
const searchClear = $("search-clear");
searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  searchClear.hidden = !state.query;
  renderCatalog();
});
searchClear.addEventListener("click", () => {
  state.query = "";
  searchInput.value = "";
  searchClear.hidden = true;
  searchInput.focus();
  renderCatalog();
});
$("sort-select").addEventListener("change", (e) => {
  state.sort = e.currentTarget.value;
  renderCatalog();
});
$("lang-en").addEventListener("click", () => setLang("en"));
$("lang-th").addEventListener("click", () => setLang("th"));
$("btn-copy-app-sha").addEventListener("click", (e) => copyText(state.appRelease?.sha256 || "", e.currentTarget));
$("btn-copy-attest").addEventListener("click", (e) => copyText(DEFAULT_ATTEST, e.currentTarget));

// Bootstrap
applyStaticI18n();
loadAppRelease();

const paramCatalog = new URLSearchParams(window.location.search).get("catalog");
if (paramCatalog) {
  const normalized = normalizeCustomInput(paramCatalog);
  if (normalized) {
    loadCatalog(normalized).catch(() => loadCatalog(""));
  } else {
    loadCatalog("");
  }
} else {
  loadCatalog("");
}
