import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createMockAsyncStorage } from "../helpers/mockAsyncStorage.ts";

describe("MockAsyncStorage removeItem", () => {
  it("deletes an existing key without affecting other keys", async () => {
    const storage = createMockAsyncStorage({ a: "1", b: "2" });
    await storage.removeItem("a");
    assert.equal(await storage.getItem("a"), null);
    assert.equal(await storage.getItem("b"), "2");
  });
});
