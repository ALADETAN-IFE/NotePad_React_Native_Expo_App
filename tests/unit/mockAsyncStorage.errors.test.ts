import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createMockAsyncStorage } from "../helpers/mockAsyncStorage.ts";

describe("MockAsyncStorage error injection", () => {
  it("throws configured error on targeted method and recovers when cleared", async () => {
    const storage = createMockAsyncStorage({ notes: "[]" });
    storage.setFailureMode("getItem", "Disk read error");

    await assert.rejects(() => storage.getItem("notes"), /Disk read error/);

    storage.setFailureMode(null);
    assert.equal(await storage.getItem("notes"), "[]");
  });
});
