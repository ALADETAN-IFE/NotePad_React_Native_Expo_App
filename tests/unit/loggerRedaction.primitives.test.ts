import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { redactLogValue } from "../../lib/loggerRedaction.ts";

describe("loggerRedaction primitives", () => {
  it("preserves null, undefined, numbers, booleans, and plain strings", () => {
    assert.equal(redactLogValue(null), null);
    assert.equal(redactLogValue(undefined), undefined);
    assert.equal(redactLogValue(42), 42);
    assert.equal(redactLogValue(true), true);
    assert.equal(redactLogValue("ok"), "ok");
  });
});
