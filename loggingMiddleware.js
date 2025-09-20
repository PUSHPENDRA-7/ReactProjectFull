export const LoggingMiddleware = (() => {
  const STORAGE_KEY = "url_shortener_logs_v1";

  function _read() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function _write(logs) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  }

  function log(eventType, payload = {}) {
    const logs = _read();
    logs.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: new Date().toISOString(),
      eventType,
      payload,
    });
    _write(logs);
  }

  function getAll() {
    return _read();
  }

  function clear() {
    _write([]);
  }

  return { log, getAll, clear };
})();