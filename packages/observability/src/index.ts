export interface LogEvent {
  scope: string;
  action: string;
  metadata?: Record<string, unknown>;
}

export function toStructuredLog(event: LogEvent) {
  return JSON.stringify({
    timestamp: new Date().toISOString(),
    ...event
  });
}

