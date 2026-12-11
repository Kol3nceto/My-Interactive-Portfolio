// Shared localStorage helpers (loaded on every page).
// localStorage can be blocked by the browser, so every call is guarded.
const Store = {
  read(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },

  write(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore: the app keeps working, it just won't persist.
    }
  },

  /** Reads and parses JSON. Returns null if missing, broken or unreadable. */
  readJson(key) {
    try {
      return JSON.parse(this.read(key));
    } catch {
      return null;
    }
  },
};
