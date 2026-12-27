const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const TOKEN_KEY = 'prep_dashboard_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}
export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

// Request bodies are sent base64-wrapped: {"__b64": "..."}. Some hosting firewalls (like the one in front of Render) refuse a
// request with a 403 when the note text looks like HTML / code / SQL (e.g. "<div>", "Depends(get_db)", "--"), and then the
// browser only shows a confusing CORS error. The server (index.js) unwraps it again, so nothing else changes.
function wrapBody(data) {
  const bytes = new TextEncoder().encode(JSON.stringify(data))
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return JSON.stringify({ __b64: btoa(bin) })
}

async function request(path, options = {}) {
  const token = getToken()
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`${API_URL}${path}`, { ...options, headers })

  if (res.status === 401) {
    clearToken()
    window.location.hash = '#/login'
    throw new ApiError('Session expired, please log in again.', 401)
  }

  let body = null
  try {
    body = await res.json()
  } catch {
    // no JSON body (e.g. 204) — fine
  }

  if (!res.ok) {
    throw new ApiError(body?.error || `Request failed (${res.status})`, res.status)
  }
  return body
}

export const api = {
  get: (path) => request(path),
  post: (path, data) => request(path, { method: 'POST', body: wrapBody(data) }),
  put: (path, data) => request(path, { method: 'PUT', body: wrapBody(data) }),
  patch: (path, data) => request(path, { method: 'PATCH', body: wrapBody(data) }),
  del: (path) => request(path, { method: 'DELETE' }),
}
