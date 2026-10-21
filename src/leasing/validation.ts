export type LeasingInput = {
  name: string
  email: string
  phone: string
  project: string
  unit?: string
  moveIn?: string
  viewingMode?: 'in-person' | 'remote'
  viewingNotes?: string
  contactPreference: 'email' | 'phone'
  message: string
  idempotencyKey: string
}
export function validateLeasingInput(raw: unknown): LeasingInput {
  if (!raw || typeof raw !== 'object') throw new Error('Please complete the form.')
  const data = raw as Record<string, unknown>
  const text = (key: string, max: number) => {
    const value = typeof data[key] === 'string' ? data[key].trim() : ''
    if (value.length > max) throw new Error('One of the fields is too long.')
    return value
  }
  if (text('website', 200)) throw new Error('Unable to accept this request.')
  const name = text('name', 100),
    email = text('email', 254).toLowerCase(),
    phone = text('phone', 30),
    message = text('message', 2000)
  const project = text('project', 80),
    unit = text('unit', 80),
    moveIn = text('moveIn', 10),
    idempotencyKey = text('idempotencyKey', 80)
  const contactPreference = data.contactPreference === 'phone' ? 'phone' : 'email'
  const viewingMode = text('viewingMode', 20) || 'none'
  const viewingNotes = text('viewingNotes', 300)
  if (!['none', 'in-person', 'remote'].includes(viewingMode))
    throw new Error('Please choose a valid viewing preference.')
  if (name.length < 2) throw new Error('Please enter your name.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new Error('Please enter a valid email address.')
  if (phone && (!/^[+\d\s().-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7))
    throw new Error('Please enter a valid phone number.')
  if (contactPreference === 'phone' && !phone)
    throw new Error('Please enter a phone number or choose email.')
  if (!/^[a-z0-9-]+$/.test(project)) throw new Error('Please choose a project.')
  if (!/^[a-zA-Z0-9-]{20,80}$/.test(idempotencyKey))
    throw new Error('Please refresh the page and try again.')
  if (
    moveIn &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(moveIn) ||
      Number.isNaN(Date.parse(moveIn)) ||
      new Date(moveIn).toISOString().slice(0, 10) !== moveIn)
  )
    throw new Error('Please enter a valid move-in date.')
  return {
    name,
    email,
    phone,
    project,
    ...(unit ? { unit } : {}),
    ...(moveIn ? { moveIn } : {}),
    ...(viewingMode === 'in-person' || viewingMode === 'remote' ? { viewingMode } : {}),
    ...(viewingNotes ? { viewingNotes } : {}),
    contactPreference,
    message,
    idempotencyKey,
  }
}
