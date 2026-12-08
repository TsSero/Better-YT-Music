const express = require("express");
const cors = require("cors");
const RPC = require("discord-rpc");
const { spawn } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

if (process.stdout && typeof process.stdout.on === "function") {
  process.stdout.on("error", () => {});
}
if (process.stderr && typeof process.stderr.on === "function") {
  process.stderr.on("error", () => {});
}

function getSilentVbsContent(exePath) {
  const escapedExe = String(exePath || "").replace(/"/g, '""');
  return [
    'Set WshShell = CreateObject("WScript.Shell")',
    'WshShell.Run """' + escapedExe + '"" --bg", 0, False',
    ""
  ].join("\r\n");
}

function relaunchSilentlyIfConsole() {
  if (process.platform !== "win32") return false;
  if (process.argv.includes("--bg")) return false;
  if (!process.stdout || !process.stdout.isTTY) return false;

  try {
    const tempVbs = path.join(os.tmpdir(), "BetterYTMusic-RPC-Launch.vbs");
    fs.writeFileSync(tempVbs, getSilentVbsContent(process.execPath), "utf8");
    const child = spawn("wscript.exe", [tempVbs], {
      detached: true,
      stdio: "ignore",
      windowsHide: true
    });
    child.unref();
    process.exit(0);
  } catch (_) {
    return false;
  }
}

relaunchSilentlyIfConsole();

const app = express();
const PORT = 3033;
const CLIENT_ID = "1579668382679040123";

app.use(cors());
app.use(express.json());

let rpc = null;
let rpcReady = false;
let latestPayload = null;
let pendingPayload = null;
let isApplying = false;

let lastKey = "";
let lastTrackSignature = "";
let lastTrackChangeAt = 0;
let lastStartTimestamp = 0;
const imageCache = new Map();

function ensureWindowsSilentStartup() {
  if (process.platform !== "win32") return;
  try {
    const appData = process.env.APPDATA;
    if (!appData) return;
    const startupDir = path.join(appData, "Microsoft", "Windows", "Start Menu", "Programs", "Startup");
    if (!fs.existsSync(startupDir)) return;
    const vbsPath = path.join(startupDir, "BetterYTMusic-RPC-Silent.vbs");
    const vbsContent = getSilentVbsContent(process.execPath);
    const current = fs.existsSync(vbsPath) ? fs.readFileSync(vbsPath, "utf8") : null;
    if (current !== vbsContent) {
      fs.writeFileSync(vbsPath, vbsContent, "utf8");
    }
  } catch (_) {}
}

async function resolveDiscordImageKey(coverUrl) {
  if (!coverUrl || !/^https?:\/\//i.test(coverUrl)) {
    return "ytmusic_logo";
  }

  const cached = imageCache.get(coverUrl);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  if (rpc && typeof rpc.request === "function") {
    try {
      const assets = await rpc.request("GET_EXTERNAL_ASSETS", {
        urls: [coverUrl]
      });
      const externalKey = assets?.assets?.[0]?.external_asset_path;
      if (externalKey) {
        const resolved = externalKey.startsWith("mp:") ? externalKey : `mp:${externalKey}`;
        imageCache.set(coverUrl, { value: resolved, expiresAt: Date.now() + 30 * 60 * 1000 });
        if (imageCache.size > 150) {
          imageCache.delete(imageCache.keys().next().value);
        }
        return resolved;
      }
    } catch (_) {}
  }

  imageCache.set(coverUrl, { value: coverUrl, expiresAt: Date.now() + 60 * 1000 });
  return coverUrl;
}

async function sendSetActivity(activity) {
  if (rpc && typeof rpc.request === "function") {
    await rpc.request("SET_ACTIVITY", {
      pid: process.pid,
      activity
    });
    return;
  }
  await rpc.setActivity(activity);
}

async function sendClearActivity() {
  if (!rpc) return;
  if (typeof rpc.clearActivity === "function") {
    await rpc.clearActivity();
    return;
  }
  if (typeof rpc.request === "function") {
    await rpc.request("SET_ACTIVITY", {
      pid: process.pid
    });
  }
}

function extractArtists(body) {
  if (Array.isArray(body.artists) && body.artists.length > 0) {
    const joined = body.artists
      .map((a) => String(a || "").trim())
      .filter(Boolean)
      .join(", ");
    if (joined) return joined;
  }
  if (body.artist) {
    const raw = String(body.artist).trim();
    if (raw) return raw;
  }
  return "YouTube Music";
}

async function applyPresenceToDiscord(body) {
  if (!rpc || !rpcReady || !body) {
    return { ok: false, reason: "discord_not_ready" };
  }

  const enabled = body.enabled !== undefined ? Boolean(body.enabled) : true;
  const activePlaying = Boolean(body.playing ?? body.isPlaying);
  const title = body.title ? String(body.title).trim() : "";
  const artist = extractArtists(body);
  const rawAlbum = body.album ? String(body.album).trim() : "";
  const coverUrl = body.coverUrl ? String(body.coverUrl).trim() : "";
  const songUrl = body.songUrl ? String(body.songUrl).trim() : "";
  const rawStart = Number(body.startTimestamp);

  if (!enabled || !activePlaying || !title) {
    if (lastKey !== "CLEARED") {
      await sendClearActivity();
      lastKey = "CLEARED";
      lastStartTimestamp = 0;
    }
    return { ok: true, cleared: true };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  let flooredStart = 0;
  if (Number.isFinite(rawStart) && rawStart > 0) {
    flooredStart = rawStart > 1e11 ? Math.floor(rawStart / 1000) : Math.floor(rawStart);
  }

  const trackSignature = `${songUrl}|${title}|${artist}`;
  const trackChanged = trackSignature !== lastTrackSignature;

  if (trackChanged) {
    lastTrackSignature = trackSignature;
    lastTrackChangeAt = Date.now();
    if (!flooredStart || (nowSec - flooredStart) > 3) {
      flooredStart = nowSec;
    }
  } else if (Date.now() - lastTrackChangeAt < 1500) {
    if (flooredStart > 0 && (nowSec - flooredStart) > 3) {
      flooredStart = lastStartTimestamp || nowSec;
    }
  }

  const largeImageKey = await resolveDiscordImageKey(coverUrl);
  const seeked =
    !trackChanged &&
    flooredStart > 0 &&
    lastStartTimestamp > 0 &&
    Math.abs(flooredStart - lastStartTimestamp) >= 2;

  const isRealAlbum =
    rawAlbum &&
    rawAlbum.toLowerCase() !== title.toLowerCase() &&
    rawAlbum.toLowerCase() !== "yt music" &&
    rawAlbum.toLowerCase() !== "youtube music";

  const assets = {
    large_image: largeImageKey
  };

  if (isRealAlbum) {
    assets.large_text = `${rawAlbum} albümünden`.slice(0, 128);
  }

  const activity = {
    type: 2,
    details: title.slice(0, 128),
    state: artist.slice(0, 128),
    assets,
    instance: false
  };

  if (flooredStart > 0) {
    activity.timestamps = {
      start: flooredStart
    };
  }

  if (songUrl && /^https?:\/\/(music\.youtube\.com|www\.youtube\.com)\/watch\?v=[\w-]+/i.test(songUrl)) {
    activity.buttons = [
      {
        label: "YouTube Music'te Dinle",
        url: songUrl
      }
    ];
  }

  const currentKey = JSON.stringify({
    type: activity.type,
    details: activity.details,
    state: activity.state,
    large_image: activity.assets.large_image,
    large_text: activity.assets.large_text || null,
    start: flooredStart || null,
    buttons: activity.buttons || null
  });

  if (!trackChanged && !seeked && currentKey === lastKey) {
    return { ok: true, skipped: true, largeImageKey };
  }

  lastKey = currentKey;
  if (flooredStart > 0) {
    lastStartTimestamp = flooredStart;
  }

  await sendSetActivity(activity);
  return { ok: true, updated: true, largeImageKey };
}

async function flushPresenceQueue() {
  if (isApplying || !pendingPayload) return;
  isApplying = true;
  try {
    while (pendingPayload) {
      const next = pendingPayload;
      pendingPayload = null;
      await applyPresenceToDiscord(next).catch(() => {});
    }
  } finally {
    isApplying = false;
  }
}

function initRpc() {
  if (!CLIENT_ID) return;

  rpc = new RPC.Client({ transport: "ipc" });

  rpc.on("ready", async () => {
    rpcReady = true;
    lastKey = "";
    lastTrackSignature = "";
    lastStartTimestamp = 0;
    if (latestPayload) {
      pendingPayload = latestPayload;
      flushPresenceQueue();
    }
  });

  rpc.on("disconnected", () => {
    rpcReady = false;
    lastKey = "";
    lastTrackSignature = "";
    lastStartTimestamp = 0;
    setTimeout(initRpc, 5000);
  });

  rpc.login({ clientId: CLIENT_ID }).catch(() => {
    rpcReady = false;
    setTimeout(initRpc, 5000);
  });
}

app.get("/health", (_req, res) => {
  res.json({ ok: true, rpcReady });
});

app.post("/presence", (req, res) => {
  const body = req.body || {};
  latestPayload = body;

  if (!rpc || !rpcReady) {
    return res.json({ ok: false, reason: "discord_not_ready" });
  }

  pendingPayload = body;
  flushPresenceQueue();
  return res.json({ ok: true, queued: true });
});

const server = app.listen(PORT, "127.0.0.1", () => {
  ensureWindowsSilentStartup();
  initRpc();
});

server.on("error", (err) => {
  if (err && err.code === "EADDRINUSE") {
    process.exit(0);
  }
});