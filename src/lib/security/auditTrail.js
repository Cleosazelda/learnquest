// Tamper-evident hash-chained Audit Trail
import { sha256Hex } from './crypto'

const AUDIT_STORAGE_KEY = 'lq_sec_audit_trail'
const MAX_LOGS = 200

export function getAuditLogs() {
  try {
    const raw = localStorage.getItem(AUDIT_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export async function recordAuditEvent({
  actorId = 'anonymous',
  actorEmail = 'kiosk-siswa',
  actorRole = 'student',
  action,
  resource = '-',
  status = 'ALLOW',
  details = '',
}) {
  const logs = getAuditLogs()
  const prevHash = logs.length > 0 ? logs[0].entryHash : 'GENESIS_0000000000'
  const timestamp = new Date().toISOString()

  const baseEntry = {
    id: `aud_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp,
    actorId,
    actorEmail,
    actorRole,
    action,
    resource,
    status,
    details,
    prevHash,
  }

  const payloadString = `${prevHash}|${timestamp}|${actorId}|${actorRole}|${action}|${resource}|${status}|${details}`
  const entryHash = await sha256Hex(payloadString)
  const fullEntry = { ...baseEntry, entryHash }

  const next = [fullEntry, ...logs].slice(0, MAX_LOGS)
  try {
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // ignore storage quota errors
  }
  return fullEntry
}

export async function verifyAuditChain() {
  const logs = getAuditLogs()
  if (logs.length === 0) return { valid: true, total: 0, brokenAt: null }

  // Logs are stored newest-first; iterate from oldest (end) to newest (0)
  for (let i = logs.length - 1; i >= 0; i--) {
    const entry = logs[i]
    const expectedPrev = i === logs.length - 1 ? 'GENESIS_0000000000' : logs[i + 1].entryHash
    if (entry.prevHash !== expectedPrev) {
      return { valid: false, total: logs.length, brokenAt: entry.id }
    }
    const payloadString = `${entry.prevHash}|${entry.timestamp}|${entry.actorId}|${entry.actorRole}|${entry.action}|${entry.resource}|${entry.status}|${entry.details}`
    const recomputed = await sha256Hex(payloadString)
    if (recomputed !== entry.entryHash) {
      return { valid: false, total: logs.length, brokenAt: entry.id }
    }
  }
  return { valid: true, total: logs.length, brokenAt: null }
}

export function clearAuditLogs() {
  localStorage.removeItem(AUDIT_STORAGE_KEY)
}
