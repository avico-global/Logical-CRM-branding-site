"use client";

import { useEffect } from "react";

export default function LocalStoragePolyfill() {
  useEffect(() => {
    // Ensure localStorage is properly initialized on the client
    if (typeof window !== "undefined") {
      // Check if localStorage exists and has the required methods
      if (
        typeof window.localStorage === "undefined" ||
        typeof window.localStorage.getItem !== "function"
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
    }
  }, []);

  return null;
}

