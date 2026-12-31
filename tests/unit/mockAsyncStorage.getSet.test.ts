import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createMockAsyncStorage } from "../helpers/mockAsyncStorage.ts";

describe("MockAsyncStorage getItem and setItem", () => {
  it("returns null for missing keys and stores string values", async () => {
    const storage = createMockAsyncStorage();
    assert.equal(await storage.getItem("notes"), null);

    await storage.setItem("notes", JSON.stringify([{ id: "1" }]));
    assert.equal(await storage.getItem("notes"), '[{"id":"1"}]');
  });
});
