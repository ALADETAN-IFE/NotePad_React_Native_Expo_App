import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import type { LogEntry } from "../../types/logger.ts";
import { clearLogs, logger, resetLoggerConfig, setLogSink } from "../../lib/logger.ts";

describe("logger custom sink", () => {
  afterEach(() => {
    clearLogs();
    resetLoggerConfig();
  });

  it("forwards structured log entry to custom sink with scope and redacted metadata", () => {
    const captured: LogEntry[] = [];
    setLogSink((entry) => captured.push(entry));

    logger.error("storage", "Write failed", { secret: "xyz", key: "notes" });

    assert.equal(captured.length, 1);
    assert.equal(captured[0].scope, "storage");
    assert.equal(captured[0].metadata?.secret, "[REDACTED]");
    assert.equal(captured[0].metadata?.key, "notes");
  });
});
