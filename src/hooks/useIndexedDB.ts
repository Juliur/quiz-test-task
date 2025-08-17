"use client";

//taken from https://www.usehooks.io/docs/use-indexed-db

"use client";

import { useState, useEffect, useCallback } from "react";

interface UseIndexedDBOptions {
  version?: number;
  onUpgradeNeeded?: (
    db: IDBDatabase,
    oldVersion: number,
    newVersion: number
  ) => void;
}

type DBStatus = "idle" | "loading" | "ready" | "error";

interface UseIndexedDBReturn<T> {
  data: T | null;
  error: string | null;
  status: DBStatus;
  isReady: boolean;
  setItem: (key: string, value: T) => Promise<void>;
  getItem: (key: string) => Promise<T | null>;
  removeItem: (key: string) => Promise<void>;
  clear: () => Promise<void>;
  getAllKeys: () => Promise<string[]>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useIndexedDB<T = any>(
  databaseName: string,
  storeName: string,
  options: UseIndexedDBOptions = {}
): UseIndexedDBReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<DBStatus>("idle");
  const [db, setDb] = useState<IDBDatabase | null>(null);

  const { version = 1, onUpgradeNeeded } = options;

  // Initialize DB
  useEffect(() => {
    if (typeof window === "undefined") return;

    const initDB = () => {
      setStatus("loading");
      setError(null);

      const request = indexedDB.open(databaseName, version);

      request.onerror = () => {
        setError(`Failed to open database: ${request.error?.message}`);
        setStatus("error");
      };

      request.onsuccess = () => {
        setDb(request.result);
        setStatus("ready");
      };

      request.onupgradeneeded = (event) => {
        const db = request.result;
        const oldVersion = event.oldVersion;
        const newVersion = event.newVersion || version;

        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName);
        }

        if (onUpgradeNeeded) {
          onUpgradeNeeded(db, oldVersion, newVersion);
        }
      };
    };

    initDB();

    return () => {
      if (db) db.close();
    };
  }, [databaseName, storeName, version, onUpgradeNeeded]);

  const ensureReady = () => {
    if (!db) throw new Error("IndexedDB is not ready yet");
  };

  const setItem = useCallback(
    async (key: string, value: T): Promise<void> => {
      ensureReady();

      return new Promise((resolve, reject) => {
        const tx = db!.transaction([storeName], "readwrite");
        const store = tx.objectStore(storeName);
        const request = store.put(value, key);

        request.onsuccess = () => {
          setData(value);
          resolve();
        };

        request.onerror = () => {
          const msg = `Failed to set item: ${request.error?.message}`;
          setError(msg);
          setStatus("error");
          reject(new Error(msg));
        };
      });
    },
    [db, storeName]
  );

  const getItem = useCallback(
    async (key: string): Promise<T | null> => {
      ensureReady();

      return new Promise((resolve, reject) => {
        const tx = db!.transaction([storeName], "readonly");
        const store = tx.objectStore(storeName);
        const request = store.get(key);

        request.onsuccess = () => {
          const result = request.result || null;
          setData(result);
          resolve(result);
        };

        request.onerror = () => {
          const msg = `Failed to get item: ${request.error?.message}`;
          setError(msg);
          setStatus("error");
          reject(new Error(msg));
        };
      });
    },
    [db, storeName]
  );

  const removeItem = useCallback(
    async (key: string): Promise<void> => {
      ensureReady();

      return new Promise((resolve, reject) => {
        const tx = db!.transaction([storeName], "readwrite");
        const store = tx.objectStore(storeName);
        const request = store.delete(key);

        request.onsuccess = () => {
          setData(null);
          resolve();
        };

        request.onerror = () => {
          const msg = `Failed to remove item: ${request.error?.message}`;
          setError(msg);
          setStatus("error");
          reject(new Error(msg));
        };
      });
    },
    [db, storeName]
  );

  const clear = useCallback(async (): Promise<void> => {
    ensureReady();

    return new Promise((resolve, reject) => {
      const tx = db!.transaction([storeName], "readwrite");
      const store = tx.objectStore(storeName);
      const request = store.clear();

      request.onsuccess = () => {
        setData(null);
        resolve();
      };

      request.onerror = () => {
        const msg = `Failed to clear store: ${request.error?.message}`;
        setError(msg);
        setStatus("error");
        reject(new Error(msg));
      };
    });
  }, [db, storeName]);

  const getAllKeys = useCallback(async (): Promise<string[]> => {
    ensureReady();

    return new Promise((resolve, reject) => {
      const tx = db!.transaction([storeName], "readonly");
      const store = tx.objectStore(storeName);
      const request = store.getAllKeys();

      request.onsuccess = () => {
        resolve(request.result as string[]);
      };

      request.onerror = () => {
        const msg = `Failed to get keys: ${request.error?.message}`;
        setError(msg);
        setStatus("error");
        reject(new Error(msg));
      };
    });
  }, [db, storeName]);

  return {
    data,
    error,
    status,
    isReady: status === "ready",
    setItem,
    getItem,
    removeItem,
    clear,
    getAllKeys,
  };
}
