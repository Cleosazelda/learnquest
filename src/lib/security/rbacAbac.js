// RBAC (Role-Based Access Control) + ABAC (Attribute-Based Access Control) Policy Engine
import { recordAuditEvent } from './auditTrail'

export const ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  ADMIN: 'admin',
}

// RBAC: Permission matrix per Role
export const ROLE_PERMISSIONS = {
  [ROLES.STUDENT]: [
    'content:read',
    'quiz:submit',
    'progress:update_own',
  ],
  [ROLES.TEACHER]: [
    'content:read',
    'level:create',
    'level:update',
    'level:delete',
    'material:crud',
    'question:crud',
    'game:crud',
    'progress:reset',
    'security:read',
  ],
  [ROLES.ADMIN]: [
    '*',
    'content:read',
    'level:create',
    'level:update',
    'level:delete',
    'material:crud',
    'question:crud',
    'game:crud',
    'progress:reset',
    'security:read',
    'security:manage',
    'audit:read',
    'system:reset',
  ],
}

// Evaluate RBAC + ABAC
export function authorize(user, action, resource = {}) {
  const role = user?.role || ROLES.STUDENT

  // 1. RBAC Check
  const perms = ROLE_PERMISSIONS[role] || []
  const rbacAllowed = perms.includes('*') || perms.includes(action)
  if (!rbacAllowed) {
    return {
      allowed: false,
      layer: 'RBAC',
      reason: `Role "${role}" tidak memiliki izin untuk aksi "${action}".`,
    }
  }

  // Students only perform student actions; no further ABAC restriction needed for read
  if (role === ROLES.STUDENT) {
    return { allowed: true, layer: 'RBAC+ABAC', reason: 'Akses siswa diizinkan.' }
  }

  // 2. ABAC Environment Check: Session validity & MFA
  if (user?.sessionExpired) {
    return {
      allowed: false,
      layer: 'ABAC',
      reason: 'Sesi telah kedaluwarsa. Silakan login ulang.',
    }
  }

  if (action === 'security:manage' && !user?.mfaVerified) {
    return {
      allowed: false,
      layer: 'ABAC',
      reason: 'Aksi sensitif memerlukan verifikasi 2FA/MFA.',
    }
  }

  // Admin has wildcard subject/grade attributes
  if (role === ROLES.ADMIN) {
    return { allowed: true, layer: 'RBAC+ABAC', reason: 'Akses Admin Kurikulum diizinkan.' }
  }

  // 3. ABAC Subject & Resource Attributes Check for Teacher
  const assignedSubjects = user?.assignedSubjects || ['*']
  const assignedGrades = user?.assignedGrades || ['*']

  if (resource?.subjectName && !assignedSubjects.includes('*')) {
    const matchSubject = assignedSubjects.some(
      s => s.toLowerCase() === String(resource.subjectName).toLowerCase()
    )
    if (!matchSubject) {
      return {
        allowed: false,
        layer: 'ABAC',
        reason: `ABAC Ditolak: Guru (${user.email}) hanya memiliki atribut mapel [${assignedSubjects.join(', ')}], bukan "${resource.subjectName}".`,
      }
    }
  }

  if (resource?.gradeLevel && !assignedGrades.includes('*')) {
    if (!assignedGrades.map(Number).includes(Number(resource.gradeLevel))) {
      return {
        allowed: false,
        layer: 'ABAC',
        reason: `ABAC Ditolak: Guru hanya ditugaskan untuk kelas [${assignedGrades.join(', ')}], bukan kelas ${resource.gradeLevel}.`,
      }
    }
  }

  return { allowed: true, layer: 'RBAC+ABAC', reason: 'Memenuhi kebijakan RBAC & ABAC.' }
}

export async function authorizeAndAudit(user, action, resource = {}) {
  const decision = authorize(user, action, resource)
  if (!decision.allowed) {
    await recordAuditEvent({
      actorId: user?.sub || 'anonymous',
      actorEmail: user?.email || 'unknown',
      actorRole: user?.role || ROLES.STUDENT,
      action: decision.layer === 'RBAC' ? 'RBAC_DENIED' : 'ABAC_DENIED',
      resource: `${action}:${resource?.subjectName || resource?.label || '-'}`,
      status: 'DENY',
      details: decision.reason,
    })
  }
  return decision
}
