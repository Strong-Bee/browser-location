/** Subscribe to browser online/offline changes. Returns an unsubscribe function. */
export function watchOnlineStatus(callback: (online: boolean) => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const online = () => callback(true);
  const offline = () => callback(false);
  window.addEventListener("online", online);
  window.addEventListener("offline", offline);
  return () => {
    window.removeEventListener("online", online);
    window.removeEventListener("offline", offline);
  };
}

/** Subscribe to screen orientation changes where supported. */
export function watchOrientation(callback: (orientation: string | null) => void): () => void {
  if (typeof screen === "undefined" || !screen.orientation) return () => undefined;
  const handler = () => callback(screen.orientation?.type ?? null);
  screen.orientation.addEventListener?.("change", handler);
  return () => screen.orientation?.removeEventListener?.("change", handler);
}
