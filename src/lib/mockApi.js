// Fakes a network call so pages show real loading states.
// When the backend exists, each service swaps mockRequest(...) for fetch('/api/...').
export function mockRequest(getData, ms = 250) {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      try {
        const data = typeof getData === 'function' ? getData() : getData;
        resolve(data === undefined ? data : structuredClone(data));
      } catch (err) {
        reject(err);
      }
    }, ms),
  );
}
