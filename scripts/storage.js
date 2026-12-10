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
};
