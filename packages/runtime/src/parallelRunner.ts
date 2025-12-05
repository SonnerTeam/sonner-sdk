/** Parallel runner to run async tasks with concurrency control */
export async function parallelRunner<T>(items: T[], worker: (t: T) => Promise<void>, concurrency = 4) {
  const queue = items.slice();
  const promises: Promise<void>[] = [];
  for (let i = 0; i < concurrency; i++) {
    const p = (async () => {
      while (queue.length) {
        const it = queue.shift()!;
        // eslint-disable-next-line no-await-in-loop
        await worker(it);
      }
    })();
    promises.push(p);
  }
  await Promise.all(promises);
}
