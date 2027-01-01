import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { redactLogValue } from "../../lib/loggerRedaction.ts";

describe("loggerRedaction prototype key filtering", () => {
  it("strips constructor and prototype keys from sanitized metadata", () => {
    const payload = JSON.parse('{"safe":"ok","constructor":"bad","prototype":"bad"}') as unknown;
    const result = redactLogValue(payload) as Record<string, unknown>;

    assert.equal(result.safe, "ok");
    assert.equal(Object.prototype.hasOwnProperty.call(result, "constructor"), false);
    assert.equal(Object.prototype.hasOwnProperty.call(result, "prototype"), false);
  });
});
