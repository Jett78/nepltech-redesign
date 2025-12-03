type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface ApiCLientOptions {
  method?: HttpMethod;
  headers?: HeadersInit;
  body?: object;
  token?: string;
}

export async function apiClient(
  url: string,
  { method = "GET", headers = {}, body, token }: ApiCLientOptions
) {
  const isFormData = body instanceof FormData;

  const res = await fetch(url, {
    method,
    cache: "no-store",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: isFormData ? body : JSON.stringify(body),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message ||
        errorData.error ||
        `Request failed with status ${res.status}`
    );
  }

  const data = await res.json();

  return data;
}
