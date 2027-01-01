const SENSITIVE_KEY_PATTERN =
  /^(token|password|secret|authorization|apikey|api_key|credential|cookie|session)$/i;

const REDACTED_VALUE = "[REDACTED]";

function serializeError(err: Error): Record<string, unknown> {
  return {
    name: err.name,
    message: err.message,
  };
}

export function redactLogValue(
  value: unknown,
  seen: WeakSet<object> = new WeakSet()
): unknown {
  if (value === null || value === undefined) {
    return value;
  }
  if (value instanceof Error) {
    return serializeError(value);
  }
  if (typeof value !== "object") {
    return value;
  }
  if (seen.has(value)) {
    return "[Circular]";
  }
  seen.add(value);

  if (Array.isArray(value)) {
    return value.map((item) => redactLogValue(item, seen));
  }

  const output: Record<string, unknown> = {};
  for (const [key, entryValue] of Object.entries(value)) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      continue;
    }
    output[key] = SENSITIVE_KEY_PATTERN.test(key)
      ? REDACTED_VALUE
      : redactLogValue(entryValue, seen);
  }
  return output;
}
