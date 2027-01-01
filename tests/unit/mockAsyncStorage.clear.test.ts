import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createMockAsyncStorage } from "../helpers/mockAsyncStorage.ts";

describe("MockAsyncStorage clear", () => {
  it("removes all stored keys and empties snapshot", async () => {
    const storage = createMockAsyncStorage({ k1: "v1", k2: "v2" });
    await storage.clear();
    assert.deepEqual(await storage.getAllKeys(), []);
    assert.deepEqual(storage.snapshot(), {});
  });
});
