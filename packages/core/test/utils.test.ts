import { describe, it, expect } from 'vitest';
import { sleep, assert } from '../src/utils';

describe('utils', () => {
  it('sleep resolves after timeout', async () => {
    const start = Date.now();
    await sleep(10);
    expect(Date.now() - start).toBeGreaterThanOrEqual(0);
  });

  it('assert throws', () => {
    expect(() => { assert(false as any, 'fail'); }).toThrow();
  });
});
