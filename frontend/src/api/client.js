const BASE = import.meta.env.VITE_API_URL;
let token = null;
export const setToken = (t) => { token = t; };

export async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = res.status === 204 ? null : await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.message || "Something went wrong");
    err.status = res.status;
    throw err;
  }
  return data;
}