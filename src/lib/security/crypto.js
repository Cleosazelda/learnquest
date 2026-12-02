// Web Crypto API module: AES-256-GCM encryption, SHA-256 hashing, and CSPRNG helpers

const ENC_KEY_STORAGE = 'lq_sec_aes_key'

function toBase64(buffer) {
  const bytes = new Uint8Array(buffer)
  let binary = ''
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary)
}

function fromBase64(b64) {
  const binary = atob(b64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes.buffer
}

export function toBase64Url(buffer) {
  return toBase64(buffer).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

// Generate cryptographically secure random string (for state, nonce, CSRF, PKCE verifier)
export function generateSecureRandom(byteLength = 32) {
  const arr = new Uint8Array(byteLength)
  window.crypto.getRandomValues(arr)
  return toBase64Url(arr.buffer)
}

// SHA-256 hex digest (used for password hashing and audit log chaining)
export async function sha256Hex(message) {
  const msgBuffer = new TextEncoder().encode(message)
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgBuffer)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

// SHA-256 Base64URL digest (used for OAuth 2.0 PKCE code_challenge)
export async function sha256Base64Url(message) {
  const msgBuffer = new TextEncoder().encode(message)
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgBuffer)
  return toBase64Url(hashBuffer)
}

// Obtain or generate AES-256-GCM key for client-side data-at-rest encryption
async function getOrCreateAesKey() {
  try {
    const existing = sessionStorage.getItem(ENC_KEY_STORAGE) || localStorage.getItem(ENC_KEY_STORAGE)
    if (existing) {
      const raw = fromBase64(existing)
      return await window.crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt'])
    }
    const key = await window.crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt'])
    const exported = await window.crypto.subtle.exportKey('raw', key)
    const b64 = toBase64(exported)
    localStorage.setItem(ENC_KEY_STORAGE, b64)
    return key
  } catch {
    return null
  }
}

// Encrypt JSON payload with AES-256-GCM + random 96-bit IV
export async function encryptData(payload) {
  const json = JSON.stringify(payload)
  const key = await getOrCreateAesKey()
  if (!key) return btoa(unescape(encodeURIComponent(json)))

  const iv = window.crypto.getRandomValues(new Uint8Array(12))
  const encoded = new TextEncoder().encode(json)
  const ciphertext = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded)
  return JSON.stringify({
    alg: 'AES-256-GCM',
    iv: toBase64(iv.buffer),
    ct: toBase64(ciphertext),
  })
}

// Decrypt AES-256-GCM payload
export async function decryptData(stored) {
  if (!stored) return null
  try {
    const parsed = JSON.parse(stored)
    if (parsed && parsed.alg === 'AES-256-GCM' && parsed.iv && parsed.ct) {
      const key = await getOrCreateAesKey()
      if (!key) return null
      const iv = new Uint8Array(fromBase64(parsed.iv))
      const ct = fromBase64(parsed.ct)
      const decrypted = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct)
      return JSON.parse(new TextDecoder().decode(decrypted))
    }
    return parsed
  } catch {
    try {
      return JSON.parse(decodeURIComponent(escape(atob(stored))))
    } catch {
      return null
    }
  }
}

// Basic XSS input sanitizer for text fields
export function sanitizeInput(value) {
  if (typeof value !== 'string') return value
  return value.replace(/[<>]/g, '').trim()
}
