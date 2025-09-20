import { LoggingMiddleware } from "./loggingMiddleware";

const STORAGE_KEY = "url_shortener_mappings_v1";

function _read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function _write(obj) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
}

export const StorageAPI = {
  createMapping: ({ shortcode, longUrl, validityMinutes }) => {
    const store = _read();
    const createdAt = Date.now();
    store[shortcode] = { shortcode, longUrl, validityMinutes, createdAt };
    _write(store);
    LoggingMiddleware.log("create_mapping", {
      shortcode,
      longUrl,
      validityMinutes,
      createdAt,
    });
    return store[shortcode];
  },

  getMapping: (shortcode) => {
    const store = _read();
    LoggingMiddleware.log("get_mapping", {
      shortcode,
      found: !!store[shortcode],
    });
    return store[shortcode] || null;
  },

  listMappings: () => {
    const store = _read();
    const items = Object.values(store).sort((a, b) => b.createdAt - a.createdAt);
    LoggingMiddleware.log("list_mappings", { count: items.length });
    return items;
  },

  exists: (shortcode) => {
    const store = _read();
    return !!store[shortcode];
  },

  clearAll: () => {
    _write({});
    LoggingMiddleware.log("clear_all_mappings", {});
  },
};