export class TimeoutError extends Error {
  constructor() {
    super('The request took too long.');
    this.name = 'TimeoutError';
  }
}

// Rejects with a TimeoutError if the promise does not settle in time,
// so a hanging request shows an error instead of loading forever.
export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new TimeoutError()), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
