// Helpers for working with values caught in `catch` blocks, which TypeScript
// types as `unknown`.

export function toError(e: unknown): Error {
  return e instanceof Error ? e : new Error(String(e));
}

// Returns the HTTP status code of a failed HTTP request, if the error carries
// one. Errors thrown before a response is received (DNS, timeouts, socket
// resets) have no response, so this returns undefined rather than throwing.
export function errorStatus(e: unknown): number | undefined {
  return (e as { response?: { status?: number } })?.response?.status;
}

export function errorStack(e: unknown): string {
  return toError(e).stack || '';
}
