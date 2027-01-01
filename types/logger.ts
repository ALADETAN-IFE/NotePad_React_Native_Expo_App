export type LogLevel = "debug" | "info" | "warn" | "error";

export type LogMetadata = Record<string, unknown>;

export interface LogEntry {
  level: LogLevel;
  scope: string;
  message: string;
  timestamp: string;
  metadata?: LogMetadata;
}

export type LogSink = (entry: LogEntry) => void;

export interface LoggerConfig {
  isDev: boolean;
  maxEntries: number;
  sink?: LogSink;
}
