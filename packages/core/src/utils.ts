/** Utility helpers used across packages */
export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function assert<T>(cond: T, message = 'Assertion failed'): asserts cond {
  if (!cond) throw new Error(message);
}
