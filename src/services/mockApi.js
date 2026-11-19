// Fakes a network call so pages can show loading states.
// When the backend is ready, services will use fetch() instead.
export function mockRequest(data, ms = 400) {
  return new Promise((resolve) => setTimeout(() => resolve(structuredClone(data)), ms));
}
