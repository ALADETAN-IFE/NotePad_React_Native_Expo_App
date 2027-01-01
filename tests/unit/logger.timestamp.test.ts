import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { clearLogs, getRecentLogs, logger, resetLoggerConfig, setLogSink } from "../../lib/logger.ts";

describe("logger timestamp format", () => {
  afterEach(() => {
    clearLogs();
    resetLoggerConfig();
  });

  it("records valid ISO-8601 timestamps on emitted log entries", () => {
    setLogSink(() => {});
    logger.warn("clock", "tick");

    const [entry] = getRecentLogs();
    assert.ok(entry);
    assert.equal(Number.isNaN(Date.parse(entry.timestamp)), false);
  });
});
