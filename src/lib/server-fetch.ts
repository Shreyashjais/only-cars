
import "server-only";
import { cookies } from "next/headers";

export async function serverFetch<T>(
  url: string,
  options?: {
    method?: string;
    body?: unknown;
    query?: Record<string, string | number | undefined>;
    cache?: RequestCache;
  }
): Promise<T> {
  const cookieStore = await cookies(); 
  const token = cookieStore.get("token")?.value;

  const queryString = options?.query
    ? "?" +
        Object.entries(options.query)
          .filter(([, v]) => v !== undefined)
          .map(
            ([k, v]) =>
              `${k}=${encodeURIComponent(String(v))}`
          )
          .join("&")
    : "";

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}${url}${queryString}`,
    {
      method: options?.method ?? "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: options?.body
        ? JSON.stringify(options.body)
        : undefined,
      cache: options?.cache ?? "no-store",
    }
  );

  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(
      `Server fetch failed (${res.status}): ${errorBody}`
    );
  }

  return res.json();
}
