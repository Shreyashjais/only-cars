import "server-only";
import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";
import { cookies, headers } from "next/headers";
import API_BASE_URL from "@/contants/base-url";

const FORWARD_HEADERS = ["x-forwarded-for", "cf-connecting-ip", "user-agent"];

const BASE_URL = API_BASE_URL;

if (!BASE_URL) {
  throw new Error("API base URL is not defined");
}

function handleError(error: AxiosError): never {
  const status = error.response?.status;
  const data = error.response?.data;

  console.error("[SSR GET ERROR]", {
    status,
    data,
    url: error.config?.url,
  });

  if (status === 401) {
    throw new Error("UNAUTHORIZED");
  }

  throw new Error(
    `SSR GET failed (${status}): ${
      typeof data === "string" ? data : JSON.stringify(data)
    }`
  );
}

const ssrAxios: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "x-sys": "next.js",
  },
});

ssrAxios.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    config.headers = config.headers ?? {};
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    const hdrs = await headers();
    FORWARD_HEADERS.forEach((h) => {
      const value = hdrs.get(h);
      if (value) config.headers[h] = value;
    });

    return config;
  }
);

ssrAxios.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    handleError(error);
    return Promise.reject(error);
  }
);

export async function ssrGet<T>(
  url: string,
  query?: Record<string, string | number | undefined>
): Promise<T> {
  const res = await ssrAxios.get<T>(url, {
    params: query,
  });

  return res.data;
}
