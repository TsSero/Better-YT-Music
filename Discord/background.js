const BRIDGE_URL = 'http://127.0.0.1:3033';
let lastTrackKey = '';
let lastPayload = null;

async function postToBridge(path, body) {
    try {
        const res = await fetch(`${BRIDGE_URL}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        if (!res.ok) return { ok: false };
        return await res.json();
    } catch (_) {
        return { ok: false, offline: true };
    }
}

async function checkBridgeHealth() {
    try {
        const res = await fetch(`${BRIDGE_URL}/health`, { cache: 'no-store' });
        if (!res.ok) return { online: false, rpcReady: false };
        const data = await res.json();
        return { online: Boolean(data.ok), rpcReady: Boolean(data.rpcReady) };
    } catch (_) {
        return { online: false, rpcReady: false };
    }
}

chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes.discordRpcEnabled) return;
    const enabled = Boolean(changes.discordRpcEnabled.newValue);
    if (!enabled) {
        lastTrackKey = '';
        lastPayload = null;
        postToBridge('/presence', { enabled: false, playing: false });
    } else if (lastPayload) {
        postToBridge('/presence', { ...lastPayload, enabled: true });
    }
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (!msg || typeof msg !== 'object') return;

    if (msg.type === 'GET_RPC_STATUS') {
        checkBridgeHealth().then((status) => sendResponse(status));
        return true;
    }

    if (msg.type === 'SET_RPC_PRESENCE') {
        const payload = msg.payload || {};
        lastPayload = payload.enabled ? payload : null;
        postToBridge('/presence', payload).then((data) => sendResponse(data));
        return true;
    }

    if (msg.type === 'YTM_TRACK_STATE') {
        chrome.storage.local.get(['discordRpcEnabled'], (res) => {
            const enabled = Boolean(res.discordRpcEnabled);
            if (!enabled) return;

            const payload = msg.payload || {};
            const key = `${payload.playing ? 1 : 0}|${payload.title || ''}|${payload.artist || ''}|${Math.floor((payload.startTimestamp || 0) / 2)}`;
            lastPayload = payload;

            if (key === lastTrackKey) return;
            lastTrackKey = key;

            postToBridge('/presence', {
                enabled: true,
                ...payload
            }).then((data) => {
                if (!data?.ok) lastTrackKey = '';
            });
        });
    }
});
