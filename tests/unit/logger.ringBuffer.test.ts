import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { clearLogs, getRecentLogs, logger, MAX_LOG_ENTRIES, resetLoggerConfig, setLoggerDevMode, setLogSink } from "../../lib/logger.ts";

describe("logger ring buffer cap", () => {
  afterEach(() => {
    clearLogs();
    resetLoggerConfig();
  });

  it("evicts oldest entries once MAX_LOG_ENTRIES is exceeded", () => {
    setLoggerDevMode(true);
    setLogSink(() => {});

    for (let i = 0; i < MAX_LOG_ENTRIES + 15; i += 1) {
      logger.info("ring", `msg-${i}`);
    }

    const logs = getRecentLogs();
    assert.equal(logs.length, MAX_LOG_ENTRIES);
    assert.equal(logs[0].message, "msg-15");
    assert.equal(logs[logs.length - 1].message, `msg-${MAX_LOG_ENTRIES + 14}`);
  });
});
