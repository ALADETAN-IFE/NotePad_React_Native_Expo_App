export interface AsyncStorageLike {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  clear(): Promise<void>;
  getAllKeys(): Promise<readonly string[]>;
}

export interface MockAsyncStorage extends AsyncStorageLike {
  setFailureMode(method: keyof AsyncStorageLike | null, errorMessage?: string): void;
  snapshot(): Record<string, string>;
}

export function createMockAsyncStorage(
  initialData: Record<string, string> = {}
): MockAsyncStorage {
  const store = new Map<string, string>(Object.entries(initialData));
  let failingMethod: keyof AsyncStorageLike | null = null;
  let failureMessage = "Simulated AsyncStorage failure";

  const maybeThrow = (method: keyof AsyncStorageLike) => {
    if (failingMethod === method) {
      throw new Error(failureMessage);
    }
  };

  return {
    async getItem(key: string): Promise<string | null> {
      maybeThrow("getItem");
      return store.has(key) ? (store.get(key) ?? null) : null;
    },
    async setItem(key: string, value: string): Promise<void> {
      maybeThrow("setItem");
      store.set(key, String(value));
    },
    async removeItem(key: string): Promise<void> {
      maybeThrow("removeItem");
      store.delete(key);
    },
    async clear(): Promise<void> {
      maybeThrow("clear");
      store.clear();
    },
    async getAllKeys(): Promise<readonly string[]> {
      maybeThrow("getAllKeys");
      return Array.from(store.keys());
    },
    setFailureMode(method: keyof AsyncStorageLike | null, errorMessage?: string) {
      failingMethod = method;
      if (errorMessage) {
        failureMessage = errorMessage;
      }
    },
    snapshot(): Record<string, string> {
      return Object.fromEntries(store.entries());
    },
  };
}
