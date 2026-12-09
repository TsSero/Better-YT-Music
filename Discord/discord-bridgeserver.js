const express = require('express');
const cors = require('cors');
const RPC = require('discord-rpc');

const app = express();
const PORT = 3033;
// Kendi Discord Developer Portal uygulamanın Client ID'sini buraya yaz
const CLIENT_ID = 'YOUR_DISCORD_APPLICATION_CLIENT_ID';

app.use(cors());
app.use(express.json());

let rpc = null;
let rpcReady = false;

function initRpc() {
    if (!CLIENT_ID || CLIENT_ID === 'YOUR_DISCORD_APPLICATION_CLIENT_ID') {
        console.warn('[IS RPC] Uyarı: CLIENT_ID henüz ayarlanmadı. Sunucu dinlemede.');
        return;
    }
    rpc = new RPC.Client({ transport: 'ipc' });

    rpc.on('ready', () => {
        rpcReady = true;
        console.log(`[IS RPC] Discord bağlandı: ${rpc.user.username}`);
    });

    rpc.transport.on('close', () => {
        rpcReady = false;
        console.log('[IS RPC] Discord bağlantısı kapandı, tekrar denenecek...');
        setTimeout(initRpc, 5000);
    });

    rpc.login({ clientId: CLIENT_ID }).catch(() => {
        rpcReady = false;
        setTimeout(initRpc, 5000);
    });
}

app.get('/health', (req, res) => {
    res.json({ ok: true, rpcReady });
});

app.post('/presence', async (req, res) => {
    const { enabled, playing, title, artist, album, coverUrl, startTimestamp, endTimestamp } = req.body || {};

    if (!rpc || !rpcReady) {
        return res.status(200).json({ ok: false, reason: 'discord_not_ready' });
    }

    try {
        if (!enabled || !playing || !title) {
            await rpc.clearActivity();
            return res.json({ ok: true, cleared: true });
        }

        const activity = {
            type: 2, // Listening
            details: String(title).slice(0, 128),
            state: String(artist || 'Bilinmeyen Sanatçı').slice(0, 128),
            largeImageKey: coverUrl && coverUrl.startsWith('http') ? coverUrl : 'ytmusic_logo',
            largeImageText: String(album || 'YouTube Music').slice(0, 128),
            instance: false
        };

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

// Yalnızca yerel ağ arayüzüne (127.0.0.1) bağlan — dış dünyaya kapalı
app.listen(PORT, '127.0.0.1', () => {
    console.log(`[IS RPC] Yerel köprü çalışıyor: http://127.0.0.1:${PORT}`);
    initRpc();
});