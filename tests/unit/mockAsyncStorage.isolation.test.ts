import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createMockAsyncStorage } from "../helpers/mockAsyncStorage.ts";

describe("MockAsyncStorage instance isolation", () => {
  it("keeps state isolated across independent storage instances", async () => {
    const s1 = createMockAsyncStorage({ notes: "one" });
    const s2 = createMockAsyncStorage();

    await s1.setItem("extra", "val");
    assert.equal(await s2.getItem("notes"), null);
    assert.equal(await s2.getItem("extra"), null);
  });
});
