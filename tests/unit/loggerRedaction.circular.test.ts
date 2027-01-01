import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { redactLogValue } from "../../lib/loggerRedaction.ts";

describe("loggerRedaction circular references", () => {
  it("replaces circular references with [Circular] instead of throwing", () => {
    const obj: Record<string, unknown> = { name: "root" };
    obj.self = obj;

    const result = redactLogValue(obj) as Record<string, unknown>;
    assert.equal(result.name, "root");
    assert.equal(result.self, "[Circular]");
  });
});
