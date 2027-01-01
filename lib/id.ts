let monotonicCounter = 0;

export function generateNoteId(): string {
  const cryptoApi = (
    globalThis as { crypto?: { randomUUID?: () => string } }
  ).crypto;

  if (cryptoApi && typeof cryptoApi.randomUUID === "function") {
    return cryptoApi.randomUUID();
  }

  monotonicCounter = (monotonicCounter + 1) % 100000;
  const timePart = Date.now().toString(36);
  const counterPart = monotonicCounter.toString(36).padStart(4, "0");
  const randomPart = Math.random().toString(36).slice(2, 8);
  return `${timePart}-${counterPart}-${randomPart}`;
}
