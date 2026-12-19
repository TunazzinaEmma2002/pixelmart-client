import { authClient } from "./auth-client";
import { API_URL } from "./utils";

let cached = { token: null, exp: 0 };

// Better Auth gives a short-lived JWT; we keep it in memory and refresh a minute before it ends.
export async function getToken(force = false) {
  if (!force && cached.token && Date.now() < cached.exp) return cached.token;
  const { data } = await authClient.token();
  if (!data?.token) return null;
  cached = { token: data.token, exp: Date.now() + 10 * 60 * 1000 };
  return data.token;
}
export const clearToken = () => (cached = { token: null, exp: 0 });

export class ApiError extends Error {
  constructor(message, status, code) { super(message); this.status = status; this.code = code; }
}

const qs = (params) => {
  const p = new URLSearchParams();
  Object.entries(params || {}).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== "" && v !== "all") p.set(k, v); });
  const s = p.toString();
  return s ? `?${s}` : "";
};

/** api("/products", { params:{q:"ui"} })  |  api("/orders/checkout", { method:"POST", body:{...}, auth:true }) */
export async function api(path, { method = "GET", body, params, auth = false, form } = {}) {
  const send = async (force) => {
    const headers = {};
    if (auth) {
      const token = await getToken(force);
      if (!token) throw new ApiError("Please log in to continue", 401, "NO_TOKEN");
      headers.Authorization = `Bearer ${token}`;
    }
    if (body) headers["Content-Type"] = "application/json";
    try {
      return await fetch(`${API_URL}/api${path}${qs(params)}`, { method, headers, body: form || (body ? JSON.stringify(body) : undefined), cache: "no-store" });
    } catch {
      throw new ApiError("Cannot reach the server. Check your internet and try again.", 0, "NETWORK");
    }
  };
  let res = await send(false);
  if (res.status === 401 && auth) res = await send(true); // token may have just expired: refresh once
  const json = await res.json().catch(() => null);
  if (!res.ok || json?.success === false) throw new ApiError(json?.message || "Something went wrong", res.status, json?.code);
  return json;
}

/** Server-side (Server Components) fetch that never throws: returns fallback when the API is down. */
export async function serverGet(path, params, fallback = null) {
  try {
    const res = await fetch(`${API_URL}/api${path}${qs(params)}`, { cache: "no-store" });
    if (!res.ok) return fallback;
    const j = await res.json();
    return j?.data ?? fallback;
  } catch { return fallback; }
}

/** Private download: the file needs the login token, so we fetch it and save the blob. */
export async function downloadFile(orderId, productId, fallbackName = "file") {
  const token = await getToken();
  const res = await fetch(`${API_URL}/api/orders/${orderId}/items/${productId}/download`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) { const j = await res.json().catch(() => null); throw new ApiError(j?.message || "Download failed", res.status); }
  const cd = res.headers.get("content-disposition") || "";
  const name = decodeURIComponent((cd.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i) || [])[1] || fallbackName);
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
