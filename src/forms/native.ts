import type {
  Payload,
  PayloadRequest,
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
} from 'payload'
import type { Form } from '@/payload-types'

export const nativeForms = {
  contact: {
    title: 'Website / Contact',
    path: '/contactus#contact-inquiry',
    button: 'Send inquiry',
    description: 'Project, partnership and general inquiries.',
  },
  leasing: {
    title: 'Website / Baran Townhouses leasing',
    path: '/baran-townhouses#leasing',
    button: 'Send leasing inquiry',
    description: 'Residence preferences and leasing inquiries.',
  },
} as const
export type NativeFormKind = keyof typeof nativeForms
export async function getNativeForm(
  payload: Payload,
  kind: NativeFormKind,
  req?: PayloadRequest,
): Promise<Form> {
  const existing = await payload.find({
    collection: 'forms',
    where: { integration: { equals: kind } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    req,
  })
  if (existing.docs[0]) return existing.docs[0]
  try {
    return await payload.create({
      collection: 'forms',
      overrideAccess: true,
      req,
      context: { nativeFormSync: true, disableRevalidate: true },
      data: {
        title: nativeForms[kind].title,
        integration: kind,
        integrationKey: kind,
        submitButtonLabel: nativeForms[kind].button,
        confirmationType: 'message',
        fields: [],
        emails: [],
        websiteContent: { introduction: nativeForms[kind].description },
      },
    })
  } catch (error) {
    const result = await payload.find({
      collection: 'forms',
      where: { integration: { equals: kind } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
      req,
    })
    if (result.docs[0]) return result.docs[0]
    throw error
  }
}
export async function syncNativeSubmission(
  payload: Payload,
  kind: NativeFormKind,
  doc: Record<string, unknown>,
  req?: PayloadRequest,
) {
  const form = await getNativeForm(payload, kind, req)
  const key = `${kind}:${doc.id}`
  const existing = await payload.find({
    collection: 'form-submissions',
    where: { sourceKey: { equals: key } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    req,
  })
  const fields = [
    'reference',
    'name',
    'email',
    'phone',
    'topic',
    'message',
    'moveIn',
    'viewingMode',
    'viewingNotes',
    'contactPreference',
  ]
  let residence = 'No preference / ask our team'
  if (kind === 'leasing' && doc.unit) {
    const unit =
      typeof doc.unit === 'object'
        ? (doc.unit as { code?: string })
        : await payload.findByID({ collection: 'units', id: String(doc.unit), depth: 0, req })
    residence = unit.code || String(doc.unit)
  }
  const data = {
    form: form.id,
    sourceKey: key,
    ...(kind === 'contact'
      ? { contactRequest: String(doc.id) }
      : { leasingRequest: String(doc.id) }),
    submissionData: fields
      .filter((field) => doc[field] != null && doc[field] !== '')
      .map((field) => ({ field, value: String(doc[field]) }))
      .concat(kind === 'leasing' ? [{ field: 'unit', value: residence }] : []),
  }
  if (existing.docs[0])
    await payload.update({
      collection: 'form-submissions',
      id: existing.docs[0].id,
      data,
      overrideAccess: true,
      req,
      context: { nativeFormSync: true },
    })
  else
    await payload.create({
      collection: 'form-submissions',
      data,
      overrideAccess: true,
      req,
      context: { nativeFormSync: true },
    })
}
export const syncSubmission =
  (kind: NativeFormKind): CollectionAfterChangeHook =>
  async ({ doc, previousDoc, operation, req }) => {
    const fields = [
      'reference',
      'name',
      'email',
      'phone',
      'topic',
      'message',
      'moveIn',
      'viewingMode',
      'viewingNotes',
      'contactPreference',
    ]
    if (operation === 'create' || fields.some((field) => doc[field] !== previousDoc?.[field]))
      await syncNativeSubmission(req.payload, kind, doc, req)
    return doc
  }
export const deleteSubmission =
  (kind: NativeFormKind): CollectionAfterDeleteHook =>
  async ({ id, req }) => {
    await req.payload.delete({
      collection: 'form-submissions',
      where: { sourceKey: { equals: `${kind}:${id}` } },
      overrideAccess: true,
      req,
      context: { nativeFormSync: true },
    })
  }
