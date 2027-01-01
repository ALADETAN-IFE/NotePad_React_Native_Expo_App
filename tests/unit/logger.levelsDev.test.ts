import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { clearLogs, getRecentLogs, logger, resetLoggerConfig, setLoggerDevMode, setLogSink } from "../../lib/logger.ts";

describe("logger dev mode levels", () => {
  afterEach(() => {
    clearLogs();
    resetLoggerConfig();
  });

  it("emits debug, info, warn, and error entries when dev mode is enabled", () => {
    const emitted: string[] = [];
    setLoggerDevMode(true);
    setLogSink((entry) => emitted.push(entry.level));

    logger.debug("test", "d");
    logger.info("test", "i");
    logger.warn("test", "w");
    logger.error("test", "e");

    assert.deepEqual(emitted, ["debug", "info", "warn", "error"]);
    assert.equal(getRecentLogs().length, 4);
  });
});
