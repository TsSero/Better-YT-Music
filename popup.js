const GITHUB_REPO_URL = "https://github.com/TsSero/Better-YT-Music";
const GITHUB_ISSUES_URL = "https://github.com/TsSero/Better-YT-Music/issues";
const DEFAULT_CUSTOM_ACCENT = "#7c2dff";

const I18N = {
  tr: {
    brandTitle: "BETTER YT MUSIC",
    tabDesign: "Dizayn",
    tabDiscord: "Discord",
    tabTogether: "Birlikte",
    settingsButton: "Ayarlar",
    settingsHeading: "Ayarlar",
    subtabGeneral: "Genel",
    subtabFeatures: "Özellikler",
    backButton: "Geri",
    lang: "Dil",
    resetSettings: "Ayarları Sıfırla",
    resetButton: "Sıfırla",
    resetDone: "Sıfırlandı",
    versionLabel: "Sürüm",
    githubButton: "GitHub",
    reportIssueButton: "Hata Bildir",
    resumeToastText: "Şarkınız kaldığı yerden devam ediyor",
    design: "IS Dizaynı",
    explore: "Keşfet'i Gizle",
    library: "Kitaplığı Gizle",
    chips: "Filtre Sekmelerini Gizle",
    focusPlayer: "Söz / Mini Oynatıcı",
    colorMode: "Renk Modu",
    customColorTooltip: "Renk Seç",
    copyHexTooltip: "Kopyala",
    copiedHexTooltip: "Kopyalandı",
    applyColor: "Uygula",
    optOriginal: "Orijinal",
    optDesign: "IS Dizaynı",
    optCustom: "Özel",
    optTr: "TR",
    optEn: "EN",
    discordRpc: "Discord RPC",
    rpcDetails: "Detaylar",
    rpcOff: "Kapalı",
    rpcChecking: "Kontrol ediliyor...",
    rpcConnected: "Bağlı",
    rpcWaitingDiscord: "Discord Bekleniyor",
    rpcClosed: "Köprü Kapalı",
    rpcInfoPrefix: "Yalnızca YouTube Music'te çalan şarkı bilgisi izninizle yerel köprüye (",
    rpcInfoSuffix: ") iletilir. Hiçbir işlem izinsiz yapılmaz.",
    downloadBridge: "Köprü Dosyasını İndir",
    downloadedBridge: "İndirildi",
    checkBridge: "Bağlantıyı Kontrol Et",
    togetherTitle: "Birlikte Dinle",
    off: "Kapalı",
    waiting: "Bekleniyor",
    inRoom: "Odada",
    autoSync: "Oto Eşitle",
    roomInfo: "Aynı odadaki kişilerle şarkı ve oynatma durumunu eşitlemek için oda kodu oluşturun veya katılın.",
    placeholder: "ODA-KODU",
    copy: "Kopyala",
    copied: "Kopyalandı",
    create: "Oda Oluştur",
    join: "Odaya Katıl",
    leave: "Odadan Ayrıl",
    history: "Geçmiş Odalar",
    features: [
      ["Kaldığı Yerden Devam (F5)", "Sayfa yenilendiğinde (F5) aktif şarkının saniyesini ve oynatma durumunu koruyarak kaldığı yerden devam ettirir."],
      ["Discord RPC Köprüsü", "Çalan şarkı, sanatçı, albüm ve süre bilgisini yerel köprü (127.0.0.1:3033) üzerinden Discord durumuna yansıtır."],
      ["Birlikte Dinle", "Aynı odadaki kişilerle şarkıyı ve saniyeyi eşitlemenizi sağlar."],
      ["IS Dizaynı & Renk Modu", "YouTube Music arayüzünü ve eklenti renk temasını özelleştirir."]
    ]
  },
  en: {
    brandTitle: "BETTER YT MUSIC",
    tabDesign: "Design",
    tabDiscord: "Discord",
    tabTogether: "Together",
    settingsButton: "Settings",
    settingsHeading: "Settings",
    subtabGeneral: "General",
    subtabFeatures: "Features",
    backButton: "Back",
    lang: "Language",
    resetSettings: "Reset Settings",
    resetButton: "Reset",
    resetDone: "Reset",
    versionLabel: "Version",
    githubButton: "GitHub",
    reportIssueButton: "Report Issue",
    resumeToastText: "Resuming your song where you left off",
    design: "IS Design",
    explore: "Hide Explore",
    library: "Hide Library",
    chips: "Hide Filter Chips",
    focusPlayer: "Lyrics / Mini Player",
    colorMode: "Color Mode",
    customColorTooltip: "Pick Color",
    copyHexTooltip: "Copy",
    copiedHexTooltip: "Copied",
    applyColor: "Apply",
    optOriginal: "Original",
    optDesign: "IS Design",
    optCustom: "Custom",
    optTr: "TR",
    optEn: "EN",
    discordRpc: "Discord RPC",
    rpcDetails: "Details",
    rpcOff: "Off",
    rpcChecking: "Checking...",
    rpcConnected: "Connected",
    rpcWaitingDiscord: "Waiting Discord",
    rpcClosed: "Bridge Closed",
    rpcInfoPrefix: "Only your currently playing YouTube Music track is sent with your permission to the local bridge (",
    rpcInfoSuffix: "). Nothing happens without consent.",
    downloadBridge: "Download Bridge",
    downloadedBridge: "Downloaded",
    checkBridge: "Check Connection",
    togetherTitle: "Listen Together",
    off: "Off",
    waiting: "Waiting",
    inRoom: "In Room",
    autoSync: "Auto Sync",
    roomInfo: "Create or join a room code to keep tracks and playback in sync with others.",
    placeholder: "ROOM-CODE",
    copy: "Copy",
    copied: "Copied",
    create: "Create Room",
    join: "Join Room",
    leave: "Leave Room",
    history: "Recent Rooms",
    features: [
      ["Resume on Reload (F5)", "Saves playback position and state on reload so your track continues where you left off."],
      ["Discord RPC Bridge", "Sends current track, artist, album, and progress to Discord presence via the local bridge (127.0.0.1:3033)."],
      ["Listen Together", "Keeps tracks and playback synced with others in the same room."],
      ["IS Design & Color Mode", "Customizes YouTube Music layout and popup accent theme."]
    ]
  }
};

const elTheme = document.getElementById("toggle-theme");
const elExplore = document.getElementById("toggle-explore");
const elLibrary = document.getElementById("toggle-library");
const elChips = document.getElementById("toggle-chips");
const elFocusPlayer = document.getElementById("toggle-focus-player");

const elCustomColorTrigger = document.getElementById("custom-color-trigger");
const elCustomColorSwatch = document.getElementById("custom-color-swatch");
const elCustomColorPanel = document.getElementById("custom-color-panel");
const elSvSurface = document.getElementById("sv-surface");
const elSvThumb = document.getElementById("sv-thumb");
const elHueBar = document.getElementById("hue-bar");
const elHueThumb = document.getElementById("hue-thumb");
const elHexTextInput = document.getElementById("hex-text-input");
const elCopyHexBtn = document.getElementById("copy-hex-btn");
const elApplyCustomColorBtn = document.getElementById("apply-custom-color-btn");

const elRpc = document.getElementById("toggle-discord-rpc");
const elRpcBadge = document.getElementById("rpc-status-badge");
const elRpcExpandBtn = document.getElementById("rpc-expand-btn");
const elRpcBox = document.getElementById("rpc-consent-box");
const elDownloadBtn = document.getElementById("download-bridge-btn");
const elCheckBtn = document.getElementById("check-bridge-btn");

const tToggle = document.getElementById("toggle-together-mode");
const tBadge = document.getElementById("together-status-badge");
const tBox = document.getElementById("together-room-box");
const tAuto = document.getElementById("toggle-together-auto-sync");
const tInput = document.getElementById("together-room-input");
const tCopy = document.getElementById("together-copy-btn");
const tCreate = document.getElementById("together-create-btn");
const tJoin = document.getElementById("together-join-btn");
const tHistBox = document.getElementById("together-history-box");
const tHistList = document.getElementById("together-history-list");

const elMainView = document.getElementById("main-view");
const elSettingsView = document.getElementById("settings-view");
const elOpenSettingsBtn = document.getElementById("open-settings-btn");
const elBackToMainBtn = document.getElementById("back-to-main-btn");
const elResetBtn = document.getElementById("reset-settings-btn");
const elVersionValue = document.getElementById("settings-version-value");
const elOpenGithubBtn = document.getElementById("open-github-btn");
const elReportIssueBtn = document.getElementById("report-issue-btn");

const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));

const selectState = {
  colorMode: "original",
  lang: "tr"
};

let customAccentColor = DEFAULT_CUSTOM_ACCENT;
let pendingAccentColor = DEFAULT_CUSTOM_ACCENT;
let activeTab = "design";
let isSettingsPage = false;
let lastRpcKey = "off";
let rpcBoxExpanded = false;
let customColorPanelOpen = false;
let hsvState = hexToHsv(DEFAULT_CUSTOM_ACCENT);

let togetherJoined = false;
let togetherRoomCode = "";
let togetherHistory = [];

function t() {
  return I18N[selectState.lang] || I18N.tr;
}

/* PANEL TOOLTIP YÖNETİCİSİ */
let popupTooltipEl = null;
let popupTooltipTarget = null;
let popupTooltipTimer = null;

function ensurePopupTooltip() {
  if (!popupTooltipEl) {
    popupTooltipEl = document.createElement("div");
    popupTooltipEl.className = "lis-popup-tooltip";
    popupTooltipEl.setAttribute("role", "tooltip");
    document.body.appendChild(popupTooltipEl);
  }
  return popupTooltipEl;
}

function migrateNativeTitles(root = document) {
  root.querySelectorAll("[title]").forEach((el) => {
    const text = el.getAttribute("title")?.trim();
    if (text && !el.dataset.lisTooltip) {
      el.dataset.lisTooltip = text;
    }
    el.removeAttribute("title");
  });
}

function positionPopupTooltip(target) {
  if (!popupTooltipEl || !target) return;
  const r = target.getBoundingClientRect();
  const tr = popupTooltipEl.getBoundingClientRect();
  const pad = 8;
  const gap = 7;

  let placement = "top";
  let top = r.top - tr.height - gap;
  if (top < pad) {
    placement = "bottom";
    top = r.bottom + gap;
  }

  top = Math.min(Math.max(top, pad), Math.max(pad, window.innerHeight - tr.height - pad));
  const rawLeft = r.left + r.width / 2 - tr.width / 2;
  const left = Math.min(Math.max(rawLeft, pad), Math.max(pad, window.innerWidth - tr.width - pad));

  popupTooltipEl.dataset.placement = placement;
  popupTooltipEl.style.left = `${Math.round(left)}px`;
  popupTooltipEl.style.top = `${Math.round(top)}px`;
}

function hidePopupTooltip() {
  clearTimeout(popupTooltipTimer);
  popupTooltipTimer = null;
  popupTooltipTarget = null;
  popupTooltipEl?.classList.remove("visible");
}

function showPopupTooltip(target, immediate = false) {
  if (!target || !document.contains(target) || target.disabled) return;
  const text = target.dataset.lisTooltip?.trim();
  if (!text) return;

  clearTimeout(popupTooltipTimer);
  popupTooltipTarget = target;

  const render = () => {
    if (!popupTooltipTarget || !document.contains(popupTooltipTarget) || popupTooltipTarget.disabled) return;
    const latestText = popupTooltipTarget.dataset.lisTooltip?.trim();
    if (!latestText) return;
    const tip = ensurePopupTooltip();
    tip.textContent = latestText;
    positionPopupTooltip(popupTooltipTarget);
    tip.classList.add("visible");
  };

  if (immediate) render();
  else popupTooltipTimer = setTimeout(render, 140);
}

function setTooltip(el, text) {
  if (!el) return;
  el.removeAttribute("title");
  if (text) {
    el.dataset.lisTooltip = text;
    if (popupTooltipTarget === el && popupTooltipEl?.classList.contains("visible")) {
      popupTooltipEl.textContent = text;
      positionPopupTooltip(el);
    }
  } else {
    delete el.dataset.lisTooltip;
    if (popupTooltipTarget === el) hidePopupTooltip();
  }
}

function initPopupTooltips() {
  migrateNativeTitles(document);

  document.addEventListener("mouseover", (e) => {
    const candidate = e.target?.closest?.("[data-lis-tooltip], [title]");
    if (!candidate) {
      if (popupTooltipTarget) hidePopupTooltip();
      return;
    }
    if (candidate.hasAttribute("title")) {
      migrateNativeTitles(candidate.parentElement || document);
    }
    if (candidate === popupTooltipTarget) return;
    hidePopupTooltip();
    showPopupTooltip(candidate, false);
  });

  document.addEventListener("mouseout", (e) => {
    if (!popupTooltipTarget) return;
    if (e.relatedTarget && (popupTooltipTarget === e.relatedTarget || popupTooltipTarget.contains(e.relatedTarget))) {
      return;
    }
    hidePopupTooltip();
  });

  document.addEventListener("focusin", (e) => {
    const candidate = e.target?.closest?.("[data-lis-tooltip]");
    if (candidate && candidate.matches(":focus-visible")) {
      showPopupTooltip(candidate, true);
    }
  });

  document.addEventListener("focusout", hidePopupTooltip);

  document.addEventListener("mousedown", (e) => {
    if (!e.target?.closest?.("#copy-hex-btn")) {
      hidePopupTooltip();
    }
  });

  window.addEventListener("blur", hidePopupTooltip);
}

/* RENK SEÇİCİ & TEMA */
function normalizeHexColor(hex, fallback = DEFAULT_CUSTOM_ACCENT) {
  if (typeof hex !== "string") return fallback;
  const trimmed = hex.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const [, r, g, b] = trimmed;
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return fallback;
}

function hexToRgb(hex) {
  const clean = normalizeHexColor(hex);
  const num = parseInt(clean.slice(1), 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHex(r, g, b) {
  const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hsvToRgb(h, s, v) {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(1, s));
  const val = Math.max(0, Math.min(1, v));
  const c = val * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = val - c;
  let r1 = 0, g1 = 0, b1 = 0;

  if (hue < 60) { r1 = c; g1 = x; }
  else if (hue < 120) { r1 = x; g1 = c; }
  else if (hue < 180) { g1 = c; b1 = x; }
  else if (hue < 240) { g1 = x; b1 = c; }
  else if (hue < 300) { r1 = x; b1 = c; }
  else { r1 = c; b1 = x; }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255)
  };
}

function hexToHsv(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;

  if (d !== 0) {
    if (max === rn) h = 60 * (((gn - bn) / d) % 6);
    else if (max === gn) h = 60 * ((bn - rn) / d + 2);
    else h = 60 * ((rn - gn) / d + 4);
  }
  if (h < 0) h += 360;

  return { h, s: max === 0 ? 0 : d / max, v: max };
}

function getContrastingTextColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? "#0b0c10" : "#ffffff";
}

function updatePendingPreview(hex) {
  const clean = normalizeHexColor(hex, pendingAccentColor);
  pendingAccentColor = clean;
  const root = document.documentElement;
  root.style.setProperty("--pending-accent", clean);
  root.style.setProperty("--pending-accent-fg", getContrastingTextColor(clean));
  if (elCustomColorSwatch) elCustomColorSwatch.style.background = clean;
}

function syncPickerUiFromHsv() {
  const pureHueRgb = hsvToRgb(hsvState.h, 1, 1);
  const pureHueHex = rgbToHex(pureHueRgb.r, pureHueRgb.g, pureHueRgb.b);
  const currentRgb = hsvToRgb(hsvState.h, hsvState.s, hsvState.v);
  const currentHex = rgbToHex(currentRgb.r, currentRgb.g, currentRgb.b);

  document.documentElement.style.setProperty("--picker-hue", pureHueHex);

  if (elSvThumb) {
    elSvThumb.style.left = `${Math.round(hsvState.s * 100)}%`;
    elSvThumb.style.top = `${Math.round((1 - hsvState.v) * 100)}%`;
    elSvThumb.style.background = currentHex;
  }

  if (elHueThumb) {
    elHueThumb.style.left = `${Math.round((hsvState.h / 360) * 100)}%`;
    elHueThumb.style.background = pureHueHex;
  }

  if (elHexTextInput && document.activeElement !== elHexTextInput) {
    elHexTextInput.value = currentHex.toUpperCase();
  }

  updatePendingPreview(currentHex);
  return currentHex;
}

const CUSTOM_THEME_VARS = [
  "--bg", "--surface", "--item", "--accent", "--hover-bg",
  "--hover-border", "--hover-text", "--select-glow", "--border",
  "--wrapper-top", "--wrapper-bottom", "--control-bg", "--control-hover"
];

function applyColorModeTheme(mode = selectState.colorMode, accentHex = customAccentColor) {
  const root = document.documentElement;
  const normalizedMode = mode === "is_theme" || mode === "custom" ? mode : "original";
  const cleanAccent = normalizeHexColor(accentHex, DEFAULT_CUSTOM_ACCENT);

  root.setAttribute("data-color-mode", normalizedMode);
  elCustomColorTrigger?.classList.toggle("hidden", normalizedMode !== "custom");
  if (elCustomColorSwatch) elCustomColorSwatch.style.background = cleanAccent;

  if (normalizedMode === "custom") {
    const { r, g, b } = hexToRgb(cleanAccent);
    root.style.setProperty("--bg", rgbToHex(r * 0.045, g * 0.045, b * 0.055));
    root.style.setProperty("--surface", rgbToHex(r * 0.11, g * 0.11, b * 0.13));
    root.style.setProperty("--item", rgbToHex(r * 0.17, g * 0.17, b * 0.2));
    root.style.setProperty("--accent", cleanAccent);
    root.style.setProperty("--hover-bg", `rgba(${r}, ${g}, ${b}, 0.16)`);
    root.style.setProperty("--hover-border", cleanAccent);
    root.style.setProperty("--hover-text", cleanAccent);
    root.style.setProperty("--select-glow", `rgba(${r}, ${g}, ${b}, 0.26)`);
    root.style.setProperty("--border", `rgba(${r}, ${g}, ${b}, 0.26)`);
    root.style.setProperty("--wrapper-top", `rgba(${Math.round(r * 0.13)}, ${Math.round(g * 0.13)}, ${Math.round(b * 0.16)}, 0.98)`);
    root.style.setProperty("--wrapper-bottom", `rgba(${Math.round(r * 0.05)}, ${Math.round(g * 0.05)}, ${Math.round(b * 0.06)}, 0.99)`);
    root.style.setProperty("--control-bg", rgbToHex(r * 0.14, g * 0.14, b * 0.17));
    root.style.setProperty("--control-hover", rgbToHex(r * 0.22, g * 0.22, b * 0.26));
  } else {
    CUSTOM_THEME_VARS.forEach((prop) => root.style.removeProperty(prop));
  }
}

function setCustomColorPanelOpen(open) {
  customColorPanelOpen = Boolean(open) && selectState.colorMode === "custom";
  if (customColorPanelOpen) {
    pendingAccentColor = customAccentColor;
    hsvState = hexToHsv(pendingAccentColor);
    syncPickerUiFromHsv();
  } else {
    pendingAccentColor = customAccentColor;
    if (elCustomColorSwatch) elCustomColorSwatch.style.background = customAccentColor;
  }
  elCustomColorPanel?.classList.toggle("hidden", !customColorPanelOpen);
  elCustomColorTrigger?.classList.toggle("is-open", customColorPanelOpen);
  elCustomColorTrigger?.setAttribute("aria-expanded", String(customColorPanelOpen));
}

function applyAndPersistCustomColor() {
  const raw = (elHexTextInput?.value || pendingAccentColor).trim();
  const candidate = raw.startsWith("#") ? raw : `#${raw}`;
  const cleanHex = normalizeHexColor(candidate, pendingAccentColor);

  customAccentColor = cleanHex;
  pendingAccentColor = cleanHex;
  hsvState = hexToHsv(cleanHex);
  syncPickerUiFromHsv();
  applyColorModeTheme("custom", customAccentColor);

  chrome.storage?.local?.set({ colorMode: "custom", customAccentColor });
  hidePopupTooltip();
  setCustomColorPanelOpen(false);
}

function attachDragBehavior(el, onMoveFraction) {
  if (!el) return;
  let dragging = false;

  const updateFromClient = (clientX, clientY) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const fx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const fy = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    onMoveFraction(fx, fy);
  };

  el.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragging = true;
    el.setPointerCapture?.(e.pointerId);
    updateFromClient(e.clientX, e.clientY);
  });

  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    e.preventDefault();
    updateFromClient(e.clientX, e.clientY);
  });

  const stopDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    try { el.releasePointerCapture?.(e.pointerId); } catch (_) {}
    syncPickerUiFromHsv();
  };

  el.addEventListener("pointerup", stopDrag);
  el.addEventListener("pointercancel", stopDrag);
}

attachDragBehavior(elSvSurface, (fx, fy) => {
  hsvState.s = fx;
  hsvState.v = 1 - fy;
  syncPickerUiFromHsv();
});

attachDragBehavior(elHueBar, (fx) => {
  hsvState.h = fx * 360;
  syncPickerUiFromHsv();
});

elHexTextInput?.addEventListener("input", () => {
  const raw = elHexTextInput.value.trim();
  const candidate = raw.startsWith("#") ? raw : `#${raw}`;
  if (/^#[0-9a-fA-F]{6}$/.test(candidate)) {
    hsvState = hexToHsv(candidate.toLowerCase());
    syncPickerUiFromHsv();
  }
});

elHexTextInput?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    applyAndPersistCustomColor();
  }
});

elHexTextInput?.addEventListener("blur", () => {
  const raw = elHexTextInput.value.trim();
  const candidate = raw.startsWith("#") ? raw : `#${raw}`;
  hsvState = hexToHsv(normalizeHexColor(candidate, pendingAccentColor));
  syncPickerUiFromHsv();
});

elApplyCustomColorBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  applyAndPersistCustomColor();
});

elCopyHexBtn?.addEventListener("click", async (e) => {
  e.preventDefault();
  e.stopPropagation();
  const hexToCopy = (elHexTextInput?.value || pendingAccentColor).toUpperCase();
  try {
    await navigator.clipboard?.writeText(hexToCopy);
  } catch (_) {
    try {
      elHexTextInput?.select();
      document.execCommand("copy");
    } catch (__) {}
  }
  elCopyHexBtn.classList.add("is-copied");
  setTooltip(elCopyHexBtn, t().copiedHexTooltip);
  setTimeout(() => {
    elCopyHexBtn.classList.remove("is-copied");
    setTooltip(elCopyHexBtn, t().copyHexTooltip);
  }, 1100);
});

/* AYARLAR & ALT SEKMELER */
function hydrateExtensionVersion() {
  if (!elVersionValue) return;
  try {
    const ver = chrome?.runtime?.getManifest?.()?.version;
    elVersionValue.textContent = ver ? `v${String(ver).replace(/^v/i, "")}` : "v2.0.0";
  } catch (_) {
    elVersionValue.textContent = "v2.0.0";
  }
}

function animateGearClick() {
  if (!elOpenSettingsBtn) return;
  elOpenSettingsBtn.classList.remove("is-spinning");
  void elOpenSettingsBtn.offsetWidth;
  elOpenSettingsBtn.classList.add("is-spinning");
  setTimeout(() => elOpenSettingsBtn.classList.remove("is-spinning"), 440);
}

function ensureSettingsSubtabs() {
  const settingsTop = elSettingsView?.querySelector(".settings-top");
  const settingsRows = elSettingsView?.querySelector(".settings-rows");
  if (!elSettingsView || !settingsTop) return;

  settingsTop.querySelector(".settings-heading")?.remove();

  let subtabs = document.getElementById("settings-subtabs");
  if (!subtabs) {
    subtabs = document.createElement("div");
    subtabs.id = "settings-subtabs";
    subtabs.className = "settings-subtabs";
    subtabs.setAttribute("role", "tablist");
    subtabs.innerHTML = `
      <button type="button" class="settings-subtab-btn is-active" data-subtab="general" role="tab" aria-selected="true"></button>
      <button type="button" class="settings-subtab-btn" data-subtab="features" role="tab" aria-selected="false"></button>
    `;
    settingsTop.appendChild(subtabs);
  }

  let generalPanel = document.getElementById("settings-subpanel-general");
  if (!generalPanel && settingsRows) {
    generalPanel = document.createElement("div");
    generalPanel.id = "settings-subpanel-general";
    generalPanel.className = "settings-subpanel";
    settingsRows.parentNode.insertBefore(generalPanel, settingsRows);
    generalPanel.appendChild(settingsRows);
  }

  let featuresPanel = document.getElementById("settings-subpanel-features");
  if (!featuresPanel && generalPanel) {
    featuresPanel = document.createElement("div");
    featuresPanel.id = "settings-subpanel-features";
    featuresPanel.className = "settings-subpanel hidden";
    featuresPanel.innerHTML = `<div id="settings-features-list" class="settings-features-list"></div>`;
    generalPanel.parentNode.insertBefore(featuresPanel, generalPanel.nextSibling);
  }

  if (!subtabs.dataset.bound && generalPanel && featuresPanel) {
    subtabs.dataset.bound = "1";
    const btnGen = subtabs.querySelector('[data-subtab="general"]');
    const btnFeat = subtabs.querySelector('[data-subtab="features"]');
    const switchSubtab = (name) => {
      const isFeat = name === "features";
      btnGen?.classList.toggle("is-active", !isFeat);
      btnGen?.setAttribute("aria-selected", String(!isFeat));
      btnFeat?.classList.toggle("is-active", isFeat);
      btnFeat?.setAttribute("aria-selected", String(isFeat));
      generalPanel.classList.toggle("hidden", isFeat);
      featuresPanel.classList.toggle("hidden", !isFeat);
    };
    btnGen?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      switchSubtab("general");
    });
    btnFeat?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      switchSubtab("features");
    });
  }
}

function renderFeaturesList(dict) {
  ensureSettingsSubtabs();
  const btnGen = document.querySelector('.settings-subtab-btn[data-subtab="general"]');
  const btnFeat = document.querySelector('.settings-subtab-btn[data-subtab="features"]');
  if (btnGen) btnGen.textContent = dict.subtabGeneral;
  if (btnFeat) btnFeat.textContent = dict.subtabFeatures;

  const listEl = document.getElementById("settings-features-list");
  if (!listEl) return;
  listEl.innerHTML = dict.features
    .map(([title, desc]) => `<div class="settings-feature-card"><div class="settings-feature-title">${title}</div><div class="settings-feature-desc">${desc}</div></div>`)
    .join("");
}

function setSettingsView(open, save = true) {
  isSettingsPage = Boolean(open);
  hidePopupTooltip();
  closeAllSelects();
  if (isSettingsPage) setCustomColorPanelOpen(false);
  elMainView?.classList.toggle("hidden", isSettingsPage);
  elSettingsView?.classList.toggle("hidden", !isSettingsPage);
  elOpenSettingsBtn?.classList.toggle("is-active", isSettingsPage);

  if (save) chrome.storage?.local?.set({ popupSettingsOpen: isSettingsPage });
}

function setActiveTab(tabName, save = true) {
  const valid = ["design", "discord", "together"].includes(tabName) ? tabName : "design";
  activeTab = valid;
  hidePopupTooltip();
  if (valid !== "design") setCustomColorPanelOpen(false);

  tabButtons.forEach((btn) => {
    const selected = btn.dataset.tab === valid;
    btn.classList.toggle("is-active", selected);
    btn.setAttribute("aria-selected", String(selected));
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle("hidden", panel.dataset.panel !== valid);
  });

  if (save) chrome.storage?.local?.set({ popupActiveTab: valid });
}

/* BİRLİKTE DİNLE */
function cleanCode(v) {
  return typeof v === "string" ? v.trim().toUpperCase() : "";
}

function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `BYT-${s}`;
}

function pushTogetherHistory(code) {
  const c = cleanCode(code);
  if (!c) return;
  togetherHistory = [c, ...togetherHistory.filter((x) => x !== c)].slice(0, 3);
  chrome.storage?.local?.set({ togetherHistory });
  renderTogetherHistory();
}

function renderTogetherHistory() {
  if (!tHistBox || !tHistList) return;
  const on = Boolean(tToggle?.checked);
  if (!on || !togetherHistory.length) {
    tHistBox.classList.add("hidden");
    tHistList.innerHTML = "";
    return;
  }
  tHistBox.classList.remove("hidden");
  tHistList.innerHTML = togetherHistory
    .slice(0, 3)
    .map((c) => `<button type="button" class="together-history-chip${togetherJoined && togetherRoomCode === c ? " is-active" : ""}" data-c="${c}">${c}</button>`)
    .join("");
  tHistList.querySelectorAll(".together-history-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = cleanCode(btn.dataset.c);
      if (!c) return;
      togetherRoomCode = c;
      togetherJoined = true;
      if (tInput) tInput.value = c;
      pushTogetherHistory(c);
      chrome.storage?.local?.set({ togetherRoomCode: c, togetherJoined: true });
      syncTogether();
    });
  });
}

function syncTogether() {
  const dict = t();
  const on = Boolean(tToggle?.checked);

  document.querySelectorAll(".together-dependent-row").forEach((r) => r.classList.toggle("is-disabled", !on));
  if (tAuto) tAuto.disabled = !on;
  if (tInput) tInput.disabled = !on;
  if (tCopy) tCopy.disabled = !on;
  if (tCreate) tCreate.disabled = !on;
  if (tJoin) tJoin.disabled = !on;

  if (!on) {
    if (tBadge) {
      tBadge.textContent = dict.off;
      tBadge.className = "status-badge status-off";
    }
    tBox?.classList.add("hidden");
    tHistBox?.classList.add("hidden");
    if (tJoin) tJoin.textContent = dict.join;
    return;
  }

  tBox?.classList.remove("hidden");
  renderTogetherHistory();

  if (togetherJoined && togetherRoomCode) {
    if (tBadge) {
      tBadge.textContent = dict.inRoom;
      tBadge.className = "status-badge status-on";
    }
    if (tJoin) tJoin.textContent = dict.leave;
  } else {
    if (tBadge) {
      tBadge.textContent = dict.waiting;
      tBadge.className = "status-badge status-closed";
    }
    if (tJoin) tJoin.textContent = dict.join;
  }
}

/* DİL & ÇEVİRİLER */
function applyLanguage(lang) {
  const normalizedLang = lang === "en" ? "en" : "tr";
  selectState.lang = normalizedLang;
  document.documentElement.setAttribute("lang", normalizedLang);
  const dict = t();

  const brandTitle = document.querySelector(".brand-title");
  if (brandTitle) brandTitle.textContent = dict.brandTitle;

  if (elOpenSettingsBtn) {
    elOpenSettingsBtn.setAttribute("aria-label", dict.settingsButton);
    setTooltip(elOpenSettingsBtn, dict.settingsButton);
  }
  if (elCustomColorTrigger) {
    elCustomColorTrigger.setAttribute("aria-label", dict.customColorTooltip);
    setTooltip(elCustomColorTrigger, dict.customColorTooltip);
  }
  if (elCopyHexBtn) {
    elCopyHexBtn.setAttribute("aria-label", dict.copyHexTooltip);
    setTooltip(elCopyHexBtn, elCopyHexBtn.classList.contains("is-copied") ? dict.copiedHexTooltip : dict.copyHexTooltip);
  }

  const tabDesignBtn = document.querySelector('.tab-btn[data-tab="design"]');
  const tabDiscordBtn = document.querySelector('.tab-btn[data-tab="discord"]');
  const tabTogetherBtn = document.querySelector('.tab-btn[data-tab="together"]');
  if (tabDesignBtn) tabDesignBtn.textContent = dict.tabDesign;
  if (tabDiscordBtn) tabDiscordBtn.textContent = dict.tabDiscord;
  if (tabTogetherBtn) tabTogetherBtn.textContent = dict.tabTogether;

  renderFeaturesList(dict);

  const backBtnLabel = document.getElementById("back-btn-label");
  if (backBtnLabel) backBtnLabel.textContent = dict.backButton;

  const settingsLangLabel = document.getElementById("settings-lang-label");
  if (settingsLangLabel) settingsLangLabel.textContent = dict.lang;

  const settingsResetLabel = document.getElementById("settings-reset-label");
  if (settingsResetLabel) settingsResetLabel.textContent = dict.resetSettings;

  if (elResetBtn && !elResetBtn.dataset.justReset) elResetBtn.textContent = dict.resetButton;
  if (elApplyCustomColorBtn) elApplyCustomColorBtn.textContent = dict.applyColor;

  const settingsVersionLabel = document.getElementById("settings-version-label");
  if (settingsVersionLabel) settingsVersionLabel.textContent = dict.versionLabel;

  if (elOpenGithubBtn) elOpenGithubBtn.textContent = dict.githubButton;
  if (elReportIssueBtn) elReportIssueBtn.textContent = dict.reportIssueButton;

  const designLabels = document.querySelectorAll('.tab-panel[data-panel="design"] .row-label');
  if (designLabels[0]) designLabels[0].textContent = dict.design;
  if (designLabels[1]) designLabels[1].textContent = dict.explore;
  if (designLabels[2]) designLabels[2].textContent = dict.library;
  if (designLabels[3]) designLabels[3].textContent = dict.chips;
  if (designLabels[4]) designLabels[4].textContent = dict.focusPlayer;
  if (designLabels[5]) designLabels[5].textContent = dict.colorMode;

  const rpcLabel = document.querySelector('.tab-panel[data-panel="discord"] .rpc-left .row-label');
  if (rpcLabel) rpcLabel.textContent = dict.discordRpc;

  if (elRpcExpandBtn) {
    elRpcExpandBtn.setAttribute("aria-label", dict.rpcDetails);
    setTooltip(elRpcExpandBtn, dict.rpcDetails);
  }

  const colorSelect = document.querySelector('.custom-select[data-target="colorMode"]');
  if (colorSelect) {
    const optOriginal = colorSelect.querySelector('.custom-select-option[data-value="original"]');
    const optDesign = colorSelect.querySelector('.custom-select-option[data-value="is_theme"]');
    const optCustom = colorSelect.querySelector('.custom-select-option[data-value="custom"]');
    if (optOriginal) optOriginal.textContent = dict.optOriginal;
    if (optDesign) optDesign.textContent = dict.optDesign;
    if (optCustom) optCustom.textContent = dict.optCustom;

    const currentColorOpt = colorSelect.querySelector(`.custom-select-option[data-value="${selectState.colorMode}"]`);
    const colorValueLabel = colorSelect.querySelector(".custom-select-value");
    if (colorValueLabel && currentColorOpt) colorValueLabel.textContent = currentColorOpt.textContent.trim();
  }

  const langSelect = document.querySelector('.custom-select[data-target="lang"]');
  if (langSelect) {
    const optTr = langSelect.querySelector('.custom-select-option[data-value="tr"]');
    const optEn = langSelect.querySelector('.custom-select-option[data-value="en"]');
    if (optTr) optTr.textContent = dict.optTr;
    if (optEn) optEn.textContent = dict.optEn;

    const currentLangOpt = langSelect.querySelector(`.custom-select-option[data-value="${selectState.lang}"]`);
    const langValueLabel = langSelect.querySelector(".custom-select-value");
    if (langValueLabel && currentLangOpt) langValueLabel.textContent = currentLangOpt.textContent.trim();
  }

  const rpcInfo = document.querySelector(".rpc-info");
  if (rpcInfo) {
    rpcInfo.innerHTML = `${dict.rpcInfoPrefix}<code>127.0.0.1:3033</code>${dict.rpcInfoSuffix}`;
  }

  if (elDownloadBtn && !elDownloadBtn.dataset.justDownloaded) elDownloadBtn.textContent = dict.downloadBridge;
  if (elCheckBtn) elCheckBtn.textContent = dict.checkBridge;

  const lTitle = document.getElementById("lbl-together-mode");
  const lAuto = document.getElementById("lbl-together-auto-play");
  const lInfo = document.getElementById("together-room-info");
  const lHist = document.getElementById("lbl-together-history");
  if (lTitle) lTitle.textContent = dict.togetherTitle;
  if (lAuto) lAuto.textContent = dict.autoSync;
  if (lInfo) lInfo.textContent = dict.roomInfo;
  if (lHist) lHist.textContent = dict.history;
  if (tInput) tInput.placeholder = dict.placeholder;
  if (tCopy && !tCopy.dataset.done) tCopy.textContent = dict.copy;
  if (tCreate) tCreate.textContent = dict.create;

  renderRpcBadge(lastRpcKey);
  syncTogether();
  chrome.storage?.local?.set({ resumeToastText: dict.resumeToastText });
}

/* DISCORD RPC DURUM & BAĞIMLILIKLAR */
function syncRpcBoxVisibility() {
  const enabled = Boolean(elRpc?.checked);

  if (!enabled || lastRpcKey === "off") {
    rpcBoxExpanded = false;
    elRpcExpandBtn?.classList.add("hidden");
    elRpcExpandBtn?.classList.remove("is-open");
    elRpcExpandBtn?.setAttribute("aria-expanded", "false");
    elRpcBox?.classList.add("hidden");
    return;
  }

  if (lastRpcKey === "connected" || lastRpcKey === "waiting_discord") {
    elRpcExpandBtn?.classList.remove("hidden");
    elRpcExpandBtn?.classList.toggle("is-open", rpcBoxExpanded);
    elRpcExpandBtn?.setAttribute("aria-expanded", String(rpcBoxExpanded));
    elRpcBox?.classList.toggle("hidden", !rpcBoxExpanded);
    return;
  }

  if (lastRpcKey === "checking") return;

  elRpcExpandBtn?.classList.add("hidden");
  elRpcExpandBtn?.classList.remove("is-open");
  elRpcExpandBtn?.setAttribute("aria-expanded", "false");
  elRpcBox?.classList.remove("hidden");
}

function renderRpcBadge(stateKey) {
  lastRpcKey = stateKey;
  const dict = t();
  if (!elRpcBadge) return;

  if (stateKey === "off") {
    elRpcBadge.textContent = dict.rpcOff;
    elRpcBadge.className = "status-badge status-off";
  } else if (stateKey === "checking") {
    elRpcBadge.textContent = dict.rpcChecking;
    elRpcBadge.className = "status-badge status-closed";
  } else if (stateKey === "connected") {
    elRpcBadge.textContent = dict.rpcConnected;
    elRpcBadge.className = "status-badge status-on";
  } else if (stateKey === "waiting_discord") {
    elRpcBadge.textContent = dict.rpcWaitingDiscord;
    elRpcBadge.className = "status-badge status-closed";
  } else {
    elRpcBadge.textContent = dict.rpcClosed;
    elRpcBadge.className = "status-badge status-closed";
  }

  syncRpcBoxVisibility();
}

function syncDesignDependencies() {
  const designOn = Boolean(elTheme?.checked);
  document.querySelectorAll(".dependent-row").forEach((row) => {
    row.classList.toggle("is-disabled", !designOn);
  });
  if (elExplore) elExplore.disabled = !designOn;
  if (elLibrary) elLibrary.disabled = !designOn;
  if (elChips) elChips.disabled = !designOn;
  if (elFocusPlayer) elFocusPlayer.disabled = !designOn;
  if (elCustomColorTrigger) elCustomColorTrigger.disabled = !designOn;
  const colorTrigger = document.querySelector('.custom-select[data-target="colorMode"] .custom-select-trigger');
  if (colorTrigger) colorTrigger.disabled = !designOn;
  if (!designOn) {
    hidePopupTooltip();
    document.querySelector('.custom-select[data-target="colorMode"]')?.classList.remove("is-open");
    setCustomColorPanelOpen(false);
  }
}

function setCustomSelectValue(targetKey, value, notifyStorage = false) {
  const container = document.querySelector(`.custom-select[data-target="${targetKey}"]`);
  if (!container) return;

  const options = Array.from(container.querySelectorAll(".custom-select-option"));
  const matched = options.find((opt) => opt.dataset.value === value) || options[0];
  if (!matched) return;

  const finalValue = matched.dataset.value;
  selectState[targetKey] = finalValue;

  const valueLabel = container.querySelector(".custom-select-value");
  if (valueLabel) valueLabel.textContent = matched.textContent.trim();

  options.forEach((opt) => opt.classList.toggle("is-selected", opt === matched));

  if (targetKey === "colorMode") {
    applyColorModeTheme(finalValue, customAccentColor);
    setCustomColorPanelOpen(finalValue === "custom");
  } else if (targetKey === "lang") {
    applyLanguage(finalValue);
  }

  if (notifyStorage) {
    chrome.storage?.local?.set({ [targetKey]: finalValue });
  }
}

function resetAllSettings() {
  const defaults = {
    lisEnabled: true,
    exploreHidden: false,
    exploreEnabled: true,
    libraryItemsHidden: false,
    libraryChipsHidden: false,
    focusPlayerEnabled: false,
    discordRpcEnabled: false,
    togetherEnabled: false,
    togetherAutoSync: true,
    togetherJoined: false,
    togetherRoomCode: "",
    togetherHistory: [],
    colorMode: "original",
    customAccentColor: DEFAULT_CUSTOM_ACCENT,
    lang: "tr"
  };

  customAccentColor = defaults.customAccentColor;
  pendingAccentColor = defaults.customAccentColor;

  if (elTheme) elTheme.checked = defaults.lisEnabled;
  if (elExplore) elExplore.checked = defaults.exploreHidden;
  if (elLibrary) elLibrary.checked = defaults.libraryItemsHidden;
  if (elChips) elChips.checked = defaults.libraryChipsHidden;
  if (elFocusPlayer) elFocusPlayer.checked = defaults.focusPlayerEnabled;
  if (elRpc) elRpc.checked = defaults.discordRpcEnabled;

  togetherJoined = false;
  togetherRoomCode = "";
  togetherHistory = [];
  if (tToggle) tToggle.checked = false;
  if (tAuto) tAuto.checked = true;
  if (tInput) tInput.value = "";

  rpcBoxExpanded = false;
  setCustomColorPanelOpen(false);
  setCustomSelectValue("colorMode", defaults.colorMode, false);
  applyColorModeTheme(defaults.colorMode, defaults.customAccentColor);
  setCustomSelectValue("lang", defaults.lang, false);
  applyLanguage(defaults.lang);
  syncDesignDependencies();
  syncTogether();
  refreshRpcStatus(false);

  chrome.storage?.local?.set({ ...defaults, resumeToastText: I18N.tr.resumeToastText });

  if (elResetBtn) {
    const dict = t();
    elResetBtn.dataset.justReset = "1";
    elResetBtn.textContent = dict.resetDone || "Sıfırlandı";
    setTimeout(() => {
      delete elResetBtn.dataset.justReset;
      elResetBtn.textContent = t().resetButton || "Sıfırla";
    }, 1400);
  }
}

function openExternalUrl(url) {
  if (chrome?.tabs?.create) chrome.tabs.create({ url });
  else window.open(url, "_blank", "noopener,noreferrer");
}

function closeAllSelects(exceptEl = null) {
  document.querySelectorAll(".custom-select.is-open").forEach((sel) => {
    if (sel === exceptEl) return;
    sel.classList.remove("is-open");
    sel.querySelector(".custom-select-trigger")?.setAttribute("aria-expanded", "false");
  });
}

async function directBridgeHealthCheck() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    const res = await fetch("http://127.0.0.1:3033/health", {
      method: "GET",
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!res.ok) return { online: false, rpcReady: false };
    const data = await res.json().catch(() => ({}));
    return { online: true, rpcReady: Boolean(data?.rpcReady) };
  } catch (_) {
    clearTimeout(timer);
    return { online: false, rpcReady: false };
  }
}

async function refreshRpcStatus(silent = false) {
  const enabled = Boolean(elRpc?.checked);
  if (!enabled) {
    renderRpcBadge("off");
    return;
  }

  if (!silent) renderRpcBadge("checking");

  try {
    const status = await new Promise((resolve) => {
      if (!chrome?.runtime?.sendMessage) {
        resolve(null);
        return;
      }
      chrome.runtime.sendMessage({ type: "GET_RPC_STATUS" }, (res) => {
        if (chrome.runtime?.lastError || !res) {
          resolve(null);
          return;
        }
        resolve(res);
      });
    });

    const resolvedStatus = status || (await directBridgeHealthCheck());
    if (resolvedStatus.online && resolvedStatus.rpcReady) renderRpcBadge("connected");
    else if (resolvedStatus.online) renderRpcBadge("waiting_discord");
    else renderRpcBadge("closed");
  } catch (_) {
    renderRpcBadge("closed");
  }
}

function triggerBridgeDownload() {
  const exeUrl = "https://github.com/TsSero/Better-YT-Music/releases/download/v2.0.0/BetterYTMusic-RPC.exe";
  const fileName = "BetterYTMusic-RPC.exe";

  try {
    if (chrome?.downloads?.download) {
      chrome.downloads.download({ url: exeUrl, filename: fileName, saveAs: false });
    } else {
      const a = document.createElement("a");
      a.href = exeUrl;
      a.download = fileName;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  } catch (_) {
    try { window.open(exeUrl, "_blank", "noopener,noreferrer"); } catch (__) {}
  }

  if (elDownloadBtn) {
    const dict = t();
    elDownloadBtn.dataset.justDownloaded = "1";
    elDownloadBtn.textContent = dict.downloadedBridge || "İndirildi";
    setTimeout(() => {
      delete elDownloadBtn.dataset.justDownloaded;
      elDownloadBtn.textContent = t().downloadBridge || "Köprü Dosyasını İndir";
    }, 1500);
  }
}

/* EVENT DİNLEYİCİLERİ */
elOpenSettingsBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  animateGearClick();
  setSettingsView(!isSettingsPage, true);
});

elBackToMainBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  setSettingsView(false, true);
});

elCustomColorTrigger?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  if (elCustomColorTrigger.disabled) return;
  setCustomColorPanelOpen(!customColorPanelOpen);
});

elResetBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  resetAllSettings();
});

elOpenGithubBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  openExternalUrl(GITHUB_REPO_URL);
});

elReportIssueBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  openExternalUrl(GITHUB_ISSUES_URL);
});

tabButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    closeAllSelects();
    setActiveTab(btn.dataset.tab, true);
  });
});

document.querySelectorAll(".custom-select").forEach((container) => {
  const trigger = container.querySelector(".custom-select-trigger");
  const options = container.querySelectorAll(".custom-select-option");
  const targetKey = container.dataset.target;

  trigger?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (trigger.disabled) return;
    const willOpen = !container.classList.contains("is-open");
    closeAllSelects(willOpen ? container : null);
    container.classList.toggle("is-open", willOpen);
    trigger.setAttribute("aria-expanded", String(willOpen));
  });

  options.forEach((opt) => {
    opt.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setCustomSelectValue(targetKey, opt.dataset.value, true);
      closeAllSelects();
    });
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".custom-select")) closeAllSelects();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hidePopupTooltip();
    if (document.querySelector(".custom-select.is-open")) closeAllSelects();
    else if (customColorPanelOpen) setCustomColorPanelOpen(false);
    else if (isSettingsPage) setSettingsView(false, true);
  }
});

elRpcExpandBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  rpcBoxExpanded = !rpcBoxExpanded;
  syncRpcBoxVisibility();
});

elDownloadBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  triggerBridgeDownload();
});

elCheckBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  refreshRpcStatus(false);
});

elTheme?.addEventListener("change", () => {
  syncDesignDependencies();
  chrome.storage?.local?.set({ lisEnabled: elTheme.checked });
});
elExplore?.addEventListener("change", () =>
  chrome.storage?.local?.set({ exploreHidden: elExplore.checked, exploreEnabled: !elExplore.checked })
);
elLibrary?.addEventListener("change", () => chrome.storage?.local?.set({ libraryItemsHidden: elLibrary.checked }));
elChips?.addEventListener("change", () => chrome.storage?.local?.set({ libraryChipsHidden: elChips.checked }));
elFocusPlayer?.addEventListener("change", () => chrome.storage?.local?.set({ focusPlayerEnabled: elFocusPlayer.checked }));

elRpc?.addEventListener("change", () => {
  rpcBoxExpanded = false;
  chrome.storage?.local?.set({ discordRpcEnabled: elRpc.checked });
  refreshRpcStatus(false);
});

tToggle?.addEventListener("change", () => {
  chrome.storage?.local?.set({ togetherEnabled: tToggle.checked });
  syncTogether();
});

tAuto?.addEventListener("change", () => {
  chrome.storage?.local?.set({ togetherAutoSync: tAuto.checked });
});

tCreate?.addEventListener("click", () => {
  togetherRoomCode = makeCode();
  togetherJoined = true;
  if (tInput) tInput.value = togetherRoomCode;
  pushTogetherHistory(togetherRoomCode);
  chrome.storage?.local?.set({ togetherRoomCode, togetherJoined: true });
  syncTogether();
});

tJoin?.addEventListener("click", () => {
  if (togetherJoined) {
    const old = cleanCode(togetherRoomCode || tInput?.value);
    if (old) pushTogetherHistory(old);
    togetherJoined = false;
    togetherRoomCode = "";
    if (tInput) tInput.value = "";
    chrome.storage?.local?.set({ togetherJoined: false, togetherRoomCode: "" });
    syncTogether();
    return;
  }
  const c = cleanCode(tInput?.value);
  if (!c) {
    tInput?.focus();
    return;
  }
  if (tInput) tInput.value = c;
  togetherRoomCode = c;
  togetherJoined = true;
  pushTogetherHistory(c);
  chrome.storage?.local?.set({ togetherRoomCode: c, togetherJoined: true });
  syncTogether();
});

tCopy?.addEventListener("click", async () => {
  const c = cleanCode(tInput?.value || togetherRoomCode);
  if (!c) return;
  try { await navigator.clipboard?.writeText(c); } catch (_) {}
  const dict = t();
  tCopy.dataset.done = "1";
  tCopy.textContent = dict.copied;
  setTimeout(() => {
    delete tCopy.dataset.done;
    tCopy.textContent = t().copy;
  }, 1000);
});

/* BAŞLANGIÇ YÜKLEMESİ */
initPopupTooltips();
hydrateExtensionVersion();

chrome.storage.local.get(
  [
    "lisEnabled",
    "exploreHidden",
    "exploreEnabled",
    "libraryItemsHidden",
    "libraryChipsHidden",
    "focusPlayerEnabled",
    "discordRpcEnabled",
    "togetherEnabled",
    "togetherAutoSync",
    "togetherRoomCode",
    "togetherJoined",
    "togetherHistory",
    "colorMode",
    "customAccentColor",
    "lang",
    "popupActiveTab",
    "popupSettingsOpen"
  ],
  (res) => {
    customAccentColor = normalizeHexColor(res.customAccentColor, DEFAULT_CUSTOM_ACCENT);
    pendingAccentColor = customAccentColor;

    if (elTheme) elTheme.checked = res.lisEnabled !== false;
    if (elExplore) elExplore.checked = typeof res.exploreHidden === "boolean" ? res.exploreHidden : res.exploreEnabled === false;
    if (elLibrary) elLibrary.checked = Boolean(res.libraryItemsHidden);
    if (elChips) elChips.checked = Boolean(res.libraryChipsHidden);
    if (elFocusPlayer) elFocusPlayer.checked = Boolean(res.focusPlayerEnabled);

    if (elRpc) elRpc.checked = Boolean(res.discordRpcEnabled);

    if (tToggle) tToggle.checked = Boolean(res.togetherEnabled);
    if (tAuto) tAuto.checked = res.togetherAutoSync !== false;
    togetherHistory = Array.isArray(res.togetherHistory) ? res.togetherHistory.map(cleanCode).filter(Boolean).slice(0, 3) : [];
    togetherRoomCode = cleanCode(res.togetherRoomCode);
    togetherJoined = Boolean(res.togetherJoined && togetherRoomCode);
    if (tInput) tInput.value = togetherJoined && togetherRoomCode ? togetherRoomCode : "";

    const validColorMode = ["original", "is_theme", "custom"].includes(res.colorMode) ? res.colorMode : "original";
    setCustomSelectValue("colorMode", validColorMode, false);
    applyColorModeTheme(validColorMode, customAccentColor);
    setCustomColorPanelOpen(false);

    const activeLang = res.lang === "en" ? "en" : "tr";
    setCustomSelectValue("lang", activeLang, false);
    applyLanguage(activeLang);

    setActiveTab(res.popupActiveTab || "design", false);
    setSettingsView(Boolean(res.popupSettingsOpen), false);
    syncDesignDependencies();
    syncTogether();
    refreshRpcStatus(false);
  }
);

setInterval(() => {
  if (elRpc?.checked) refreshRpcStatus(true);
}, 2500);
