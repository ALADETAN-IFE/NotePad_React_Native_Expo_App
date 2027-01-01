import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { clearLogs, getRecentLogs, logger, resetLoggerConfig, setLogSink } from "../../lib/logger.ts";

describe("logger clearLogs", () => {
  afterEach(() => {
    clearLogs();
    resetLoggerConfig();
  });

  it("empties buffered log entries", () => {
    setLogSink(() => {});
    logger.warn("test", "before clear");
    assert.equal(getRecentLogs().length, 1);

    clearLogs();
    assert.equal(getRecentLogs().length, 0);
  });
});
