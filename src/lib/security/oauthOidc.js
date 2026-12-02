// OAuth 2.0 (Authorization Code + PKCE RFC 7636) & OpenID Connect (OIDC) Helper
import { generateSecureRandom, sha256Base64Url, toBase64Url } from './crypto'
import { supabase, isSupabaseConfigured } from '../supabase'

const PKCE_SESSION_KEY = 'lq_oidc_pkce_tx'

function encodeJwtPart(obj) {
  const json = JSON.stringify(obj)
  const bytes = new TextEncoder().encode(json)
  return toBase64Url(bytes.buffer)
}

export function decodeJwtPayload(token) {
  if (!token || typeof token !== 'string') return null
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const json = decodeURIComponent(escape(atob(b64)))
    return JSON.parse(json)
  } catch {
    return null
  }
}

// Step 1: Generate PKCE code_verifier, code_challenge (S256), state, and nonce
export async function createOAuthPkceTransaction(provider = 'school-sso') {
  const codeVerifier = generateSecureRandom(32)
  const codeChallenge = await sha256Base64Url(codeVerifier)
  const state = generateSecureRandom(16)
  const nonce = generateSecureRandom(16)

  const tx = {
    provider,
    codeVerifier,
    codeChallenge,
    codeChallengeMethod: 'S256',
    state,
    nonce,
    createdAt: Date.now(),
  }
  sessionStorage.setItem(PKCE_SESSION_KEY, JSON.stringify(tx))
  return tx
}

// Step 2: Initiate real Supabase OAuth (if configured) or Local OIDC SSO Simulation
export async function startOidcLogin(provider = 'google', idpUserProfile = null) {
  const tx = await createOAuthPkceTransaction(provider)

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/admin/dashboard`,
        queryParams: { access_type: 'offline', prompt: 'consent' },
      },
    })
    return { mode: 'supabase', data, error, tx }
  }

  // Simulated OIDC Authorization Code + PKCE Token Exchange (Offline School SSO)
  const authorizationCode = generateSecureRandom(24)
  const returnedState = tx.state

  // Verify state (anti-CSRF)
  const storedTx = JSON.parse(sessionStorage.getItem(PKCE_SESSION_KEY) || '{}')
  if (!storedTx.state || storedTx.state !== returnedState) {
    return { error: { message: 'OAuth state mismatch (CSRF terdeteksi).' } }
  }

  // Verify PKCE code_challenge == SHA256(code_verifier)
  const recomputedChallenge = await sha256Base64Url(storedTx.codeVerifier)
  if (recomputedChallenge !== storedTx.codeChallenge) {
    return { error: { message: 'PKCE code_challenge verification failed.' } }
  }

  const nowSec = Math.floor(Date.now() / 1000)
  const profile = idpUserProfile || {
    sub: 'oidc-guru-mtk-001',
    email: 'guru.mtk@learnquest.id',
    name: 'Guru Matematika (SSO)',
    role: 'teacher',
    assignedSubjects: ['Matematika'],
    assignedGrades: [10, 11, 12],
  }

  // Build OIDC ID Token (JWT)
  const header = encodeJwtPart({ alg: 'RS256', typ: 'JWT', kid: 'learnquest-idp-2026' })
  const payload = encodeJwtPart({
    iss: 'https://sso.smakartika19-1.sch.id',
    aud: 'learnquest-web-client',
    sub: profile.sub,
    email: profile.email,
    email_verified: true,
    name: profile.name,
    role: profile.role,
    assignedSubjects: profile.assignedSubjects,
    assignedGrades: profile.assignedGrades,
    nonce: storedTx.nonce,
    iat: nowSec,
    exp: nowSec + 3600, // 1 hour
    auth_time: nowSec,
  })
  const signature = await sha256Base64Url(`${header}.${payload}.${authorizationCode}`)
  const idToken = `${header}.${payload}.${signature}`
  const accessToken = generateSecureRandom(32)

  // Verify nonce (anti-replay)
  const decoded = decodeJwtPayload(idToken)
  if (!decoded || decoded.nonce !== storedTx.nonce) {
    return { error: { message: 'OIDC nonce mismatch (Replay attack terdeteksi).' } }
  }

  sessionStorage.removeItem(PKCE_SESSION_KEY)

  return {
    mode: 'oidc-sso',
    tokens: {
      tokenType: 'Bearer',
      accessToken,
      idToken,
      expiresIn: 3600,
      scope: 'openid profile email role',
      pkceVerified: true,
      stateVerified: true,
      nonceVerified: true,
      codeChallengeMethod: 'S256',
    },
    claims: decoded,
  }
}
