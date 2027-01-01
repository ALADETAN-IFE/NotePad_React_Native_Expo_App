import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { redactLogValue } from "../../lib/loggerRedaction.ts";

describe("loggerRedaction flat object", () => {
  it("redacts sensitive keys case-insensitively while preserving safe fields", () => {
    const result = redactLogValue({
      token: "abc",
      Authorization: "Bearer xyz",
      noteId: "note-1",
    }) as Record<string, unknown>;

    assert.equal(result.token, "[REDACTED]");
    assert.equal(result.Authorization, "[REDACTED]");
    assert.equal(result.noteId, "note-1");
  });
});
