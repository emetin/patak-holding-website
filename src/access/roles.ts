import type { Access, FieldAccess } from 'payload'

export function hasRole(user: { role?: string | null } | null | undefined, roles: string[]) {
  // Existing users created before roles were introduced remain administrators.
  return Boolean(user && roles.includes(user.role || 'admin'))
}
export const administrators: Access = ({ req }) => hasRole(req.user, ['admin'])
export const contentEditors: Access = ({ req }) => hasRole(req.user, ['admin', 'editor'])
export const leasingStaff: Access = ({ req }) => hasRole(req.user, ['admin', 'leasing'])
export const adminField: FieldAccess = ({ req }) => hasRole(req.user, ['admin'])
export const publishedOrEditor: Access = ({ req }) =>
  hasRole(req.user, ['admin', 'editor']) || { _status: { equals: 'published' } }
