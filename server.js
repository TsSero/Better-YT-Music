const express = require('express');
const cors = require('cors');
const RPC = require('discord-rpc');

const app = express();
const PORT = 3033;
// BURAYA YT MUSIC ADIYLA AÇTIĞIN UYGULAMANIN APPLICATION ID'SİNİ YAZ:
const CLIENT_ID = '1579668382679040123';

app.use(cors());
app.use(express.json());

let rpc = null;
let rpcReady = false;

function initRpc() {
  if (!CLIENT_ID || CLIENT_ID === '1579668382679040123') {
    console.warn('[YT Music RPC] CLIENT_ID ayarlanmadi.');
    return;
  }

  rpc = new RPC.Client({ transport: 'ipc' });

  rpc.on('ready', () => {
    rpcReady = true;
    console.log('[YT Music RPC] Discord baglandi:', rpc.user.username);
  });

  rpc.transport.on('close', () => {
    rpcReady = false;
    setTimeout(initRpc, 5000);
  });

  rpc.login({ clientId: CLIENT_ID }).catch(() => {
    rpcReady = false;
    setTimeout(initRpc, 5000);
  });
}

app.get('/health', (_req, res) => {
  res.json({ ok: true, rpcReady });
});

app.post('/presence', async (req, res) => {
  const { enabled, playing, title, artist, album, coverUrl, songUrl, startTimestamp, endTimestamp } = req.body || {};
  if (!rpc || !rpcReady) {
    return res.json({ ok: false, reason: 'discord_not_ready' });
  }

  try {
    if (!enabled || !playing || !title) {
      await rpc.clearActivity();
      return res.json({ ok: true, cleared: true });
    }

    const activity = {
      type: 2,
      details: String(title).slice(0, 128),
      state: String(artist || 'Bilinmeyen Sanatci').slice(0, 128),
      largeImageKey: coverUrl && coverUrl.startsWith('http') ? coverUrl : 'ytmusic_logo',
      largeImageText: String(album || 'YT Music').slice(0, 128),
      instance: false
    };

    if (songUrl && /^https:\/\/(music\.)?youtube\.com\/watch\?v=/i.test(songUrl)) {
      activity.buttons = [
        {
          label: 'Sen de Dinle',
          url: songUrl.slice(0, 512)
        }
      ];
    }

    if (Number.isFinite(startTimestamp) && Number.isFinite(endTimestamp) && endTimestamp > startTimestamp) {
      activity.startTimestamp = Math.floor(startTimestamp);
      activity.endTimestamp = Math.floor(endTimestamp);
    }

    await rpc.setActivity(activity);
    res.json({ ok: true, updated: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.listen(PORT, '127.0.0.1', () => {
  console.log('YT Music RPC aktif (Port ' + PORT + '). Bu pencereyi simge durumuna kucultebilirsiniz.');
  initRpc();
});