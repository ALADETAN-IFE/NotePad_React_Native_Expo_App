import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { redactLogValue } from "../../lib/loggerRedaction.ts";

describe("loggerRedaction nested structures", () => {
  it("redacts sensitive keys inside nested objects and arrays", () => {
    const result = redactLogValue({
      headers: { api_key: "123", accept: "application/json" },
      items: [{ password: "secret" }],
    }) as {
      headers: Record<string, unknown>;
      items: Array<Record<string, unknown>>;
    };

    assert.equal(result.headers.api_key, "[REDACTED]");
    assert.equal(result.headers.accept, "application/json");
    assert.equal(result.items[0].password, "[REDACTED]");
  });
});
