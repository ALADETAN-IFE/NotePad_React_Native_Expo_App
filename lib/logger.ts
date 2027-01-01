import type { LogEntry, LogLevel, LogMetadata, LogSink } from "../types/logger";
import { redactLogValue } from "./loggerRedaction.ts";

export const MAX_LOG_ENTRIES = 200;

const detectDevMode = (): boolean => {
  const globalObj = globalThis as { __DEV__?: boolean };
  if (typeof globalObj.__DEV__ === "boolean") {
    return globalObj.__DEV__;
  }
  return process.env.NODE_ENV !== "production";
};

let isDevMode = detectDevMode();
let customSink: LogSink | null = null;
const logBuffer: LogEntry[] = [];

export function setLoggerDevMode(enabled: boolean): void {
  isDevMode = enabled;
}

export function resetLoggerConfig(): void {
  isDevMode = detectDevMode();
  customSink = null;
}

export function setLogSink(sink: LogSink | null): void {
  customSink = sink;
}

export function getRecentLogs(): readonly LogEntry[] {
  return [...logBuffer];
}

export function clearLogs(): void {
  logBuffer.length = 0;
}

function shouldEmit(level: LogLevel): boolean {
  if (level === "warn" || level === "error") {
    return true;
  }
  return isDevMode;
}

function recordEntry(
  level: LogLevel,
  scope: string,
  message: string,
  metadata?: LogMetadata
): void {
  if (!shouldEmit(level)) {
    return;
  }

  const sanitizedMeta = metadata
    ? (redactLogValue(metadata) as LogMetadata)
    : undefined;

  const entry: LogEntry = {
    level,
    scope,
    message,
    timestamp: new Date().toISOString(),
    ...(sanitizedMeta !== undefined ? { metadata: sanitizedMeta } : {}),
  };

  logBuffer.push(entry);
  if (logBuffer.length > MAX_LOG_ENTRIES) {
    logBuffer.shift();
  }

  if (customSink) {
    customSink(entry);
    return;
  }

  if (level === "error") {
    console.error(`[${scope}] ${message}`, sanitizedMeta ?? "");
  } else if (level === "warn") {
    console.warn(`[${scope}] ${message}`, sanitizedMeta ?? "");
  } else if (level === "info") {
    console.info(`[${scope}] ${message}`, sanitizedMeta ?? "");
  } else {
    console.debug(`[${scope}] ${message}`, sanitizedMeta ?? "");
  }
}

export const logger = {
  debug(scope: string, message: string, metadata?: LogMetadata): void {
    recordEntry("debug", scope, message, metadata);
  },
  info(scope: string, message: string, metadata?: LogMetadata): void {
    recordEntry("info", scope, message, metadata);
  },
  warn(scope: string, message: string, metadata?: LogMetadata): void {
    recordEntry("warn", scope, message, metadata);
  },
  error(scope: string, message: string, metadata?: LogMetadata): void {
    recordEntry("error", scope, message, metadata);
  },
};
