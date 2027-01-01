import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { clearLogs, getRecentLogs, logger, resetLoggerConfig, setLoggerDevMode, setLogSink } from "../../lib/logger.ts";

describe("logger production mode levels", () => {
  afterEach(() => {
    clearLogs();
    resetLoggerConfig();
  });

  it("suppresses debug and info while emitting warn and error in production mode", () => {
    const emitted: string[] = [];
    setLoggerDevMode(false);
    setLogSink((entry) => emitted.push(entry.level));

    logger.debug("test", "d");
    logger.info("test", "i");
    logger.warn("test", "w");
    logger.error("test", "e");

    assert.deepEqual(emitted, ["warn", "error"]);
    assert.equal(getRecentLogs().length, 2);
  });
});
