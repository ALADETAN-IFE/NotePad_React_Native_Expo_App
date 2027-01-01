import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { redactLogValue } from "../../lib/loggerRedaction.ts";

describe("loggerRedaction Error serialization", () => {
  it("extracts name and message from Error instances", () => {
    const err = new TypeError("Invalid note payload");
    const result = redactLogValue({ error: err }) as { error: { name: string; message: string } };
    assert.equal(result.error.name, "TypeError");
    assert.equal(result.error.message, "Invalid note payload");
  });
});
