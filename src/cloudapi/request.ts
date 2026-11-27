export interface HttpRequestConfig {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  baseURL?: string;
  headers?: HeadersInit;
  timeout?: number;
  body?: unknown;
}

export interface HttpResponse<T = unknown> {
  data: T;
  status: number;
  ok: boolean;
}

export class HttpClient {
  constructor(private baseConfig: HttpRequestConfig = {}) {}

  private async request<T>(
    url: string,
    config: HttpRequestConfig = {},
  ): Promise<HttpResponse<T>> {
    const finalUrl = (config.baseURL || this.baseConfig.baseURL || "") + url;

    const controller = new AbortController();
    const timeout = config.timeout ?? this.baseConfig.timeout;
    const timer = typeof timeout === "number" && timeout > 0
      ? setTimeout(() => controller.abort(), timeout)
      : null;

    const headers = new Headers(this.baseConfig.headers);
    new Headers(config.headers).forEach((value, key) => headers.set(key, value));

    let body: BodyInit | undefined;
    if (config.body !== undefined) {
      if (config.body instanceof FormData) {
        body = config.body;
      } else if (typeof config.body === "string") {
        body = config.body;
      } else {
        body = JSON.stringify(config.body);
        if (!headers.has("content-type")) {
          headers.set("Content-Type", "application/json");
        }
      }
    }

    try {
      const res = await fetch(finalUrl, {
        method: config.method || "GET",
        headers,
        body,
        signal: controller.signal,
      });

      const contentType = res.headers.get("content-type") || "";
      let data: unknown;

      if (contentType.includes("application/json")) {
        data = await res.json();
      } else if (contentType.includes("text/")) {
        data = await res.text();
      } else {
        // 处理 application/octet-stream、图片、PDF 等
        data = await res.arrayBuffer();
      }

      return {
        data: data as T,
        status: res.status,
        ok: res.ok,
      };
    } finally {
      if (timer !== null) clearTimeout(timer);
    }
  }

  // deno-lint-ignore no-explicit-any
  get<T = any>(url: string, config?: HttpRequestConfig) {
    return this.request<T>(url, { ...config, method: "GET" });
  }

  // deno-lint-ignore no-explicit-any
  post<T = any>(url: string, body: unknown, config?: HttpRequestConfig) {
    return this.request<T>(url, { ...config, method: "POST", body });
  }

  // deno-lint-ignore no-explicit-any
  put<T = any>(url: string, body: unknown, config?: HttpRequestConfig) {
    return this.request<T>(url, { ...config, method: "PUT", body });
  }

  // deno-lint-ignore no-explicit-any
  patch<T = any>(url: string, body: unknown, config?: HttpRequestConfig) {
    return this.request<T>(url, { ...config, method: "PATCH", body });
  }

  // deno-lint-ignore no-explicit-any
  delete<T = any>(url: string, config?: HttpRequestConfig) {
    return this.request<T>(url, { ...config, method: "DELETE" });
  }
}
