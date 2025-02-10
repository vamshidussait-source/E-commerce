const BASE_URL = "https://dummyjson.com";

/**
 * Generic fetch wrapper for DummyJSON API.
 * Pass `init` with `next: { revalidate }` for Server Components;
 * client-side calls (Redux thunks) omit caching directives.
 */
async function fetchApi<T>(endpoint: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, init);

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export { BASE_URL, fetchApi };
