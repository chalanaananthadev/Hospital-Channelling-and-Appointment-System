const CHANNEL = "medichannel-realtime-session";
const STORAGE_KEY = "medichannel-realtime-logout";

/** Signals contain no credentials, profile or medical information. */
export function announceRealtimeLogout(): void {
  const signal = { type: "logout", id: `${Date.now()}-${Math.random()}` };
  try {
    if (typeof BroadcastChannel !== "undefined") {
      const channel = new BroadcastChannel(CHANNEL);
      channel.postMessage(signal); channel.close(); return;
    }
  } catch { /* Fall back when BroadcastChannel is unavailable or blocked. */ }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(signal));
    window.localStorage.removeItem(STORAGE_KEY);
  } catch { /* Storage may be disabled; same-tab shutdown still works. */ }
}

export function listenForRealtimeLogout(onLogout: () => void): () => void {
  const host = window;
  let channel: BroadcastChannel | undefined;
  const accept = (value: unknown) => {
    if (value && typeof value === "object" && (value as { type?: string }).type === "logout") onLogout();
  };
  try {
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel(CHANNEL);
      channel.onmessage = event => accept(event.data);
    }
  } catch { /* The storage listener below remains available. */ }
  const storage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try { accept(JSON.parse(event.newValue)); } catch { /* Ignore malformed signals. */ }
  };
  host.addEventListener("storage", storage);
  return () => { channel?.close(); host.removeEventListener("storage", storage); };
}
