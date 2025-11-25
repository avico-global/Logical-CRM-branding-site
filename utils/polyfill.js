// Polyfill for localStorage to prevent SSR errors
// This runs at module load time, before any other code

if (typeof window !== 'undefined') {
  // Client-side: ensure localStorage exists and has all required methods
  if (
    typeof window.localStorage === 'undefined' ||
    typeof window.localStorage.getItem !== 'function'
  ) {
    const storage = {};
    window.localStorage = {
      getItem: function (key) {
        try {
          return storage[key] || null;
        } catch (e) {
          return null;
        }
      },
      setItem: function (key, value) {
        try {
          storage[key] = String(value);
        } catch (e) {
          // Ignore errors
        }
      },
      removeItem: function (key) {
        try {
          delete storage[key];
        } catch (e) {
          // Ignore errors
        }
      },
      clear: function () {
        try {
          Object.keys(storage).forEach((key) => delete storage[key]);
        } catch (e) {
          // Ignore errors
        }
      },
      key: function (index) {
        try {
          const keys = Object.keys(storage);
          return keys[index] || null;
        } catch (e) {
          return null;
        }
      },
      get length() {
        try {
          return Object.keys(storage).length;
        } catch (e) {
          return 0;
        }
      },
    };
  }
} else {
  // Server-side: provide a no-op implementation
  // This prevents errors if localStorage is accessed during SSR
  if (typeof global !== 'undefined') {
    global.localStorage = {
      getItem: function () {
        return null;
      },
      setItem: function () {},
      removeItem: function () {},
      clear: function () {},
      key: function () {
        return null;
      },
      length: 0,
    };
  }
}

