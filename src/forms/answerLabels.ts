import type { Form } from '@/payload-types'

export function answerLabels(form?: Form | null): Record<string, string> {
  const labels: Record<string, string> = {
    name: 'Full name',
    phone: 'Phone number',
    email: 'Email address',
    message: 'Your message',
    topic: 'Inquiry topic',
    unit: 'Residence preference',
    moveIn: 'Preferred move-in date',
    viewingMode: 'Viewing preference',
    viewingNotes: 'Preferred viewing time or questions',
    contactPreference: 'Preferred contact',
    reference: 'Reference',
  }
  if (form?.integration === 'contact' || form?.integration === 'leasing') {
    const fields =
      form.integration === 'contact'
        ? ['name', 'phone', 'email', 'message', 'topic', 'reference']
        : [
            'name',
            'phone',
            'email',
            'message',
            'unit',
            'moveIn',
            'viewingMode',
            'viewingNotes',
            'contactPreference',
            'reference',
          ]
    return Object.fromEntries(
      fields.map((key) => [
        key,
        form.websiteContent?.fieldLabels?.[
          key as keyof NonNullable<NonNullable<Form['websiteContent']>['fieldLabels']>
        ] || labels[key],
      ]),
    )
  }
  const custom: Record<string, string> = {}
  for (const field of form?.fields || []) {
    if ('name' in field && field.name)
      custom[field.name] =
        'label' in field && typeof field.label === 'string' && field.label
          ? field.label
          : field.name
  }
  return custom
}

export function answerValue(key: string, value?: string | null): string {
  if (!value) return 'Not provided'
  if (key === 'viewingMode')
    return (
      (
        {
          none: 'Discuss with our team',
          'in-person': 'In-person viewing',
          remote: 'Remote viewing, if available',
        } as Record<string, string>
      )[value] || value
    )
  if (key === 'contactPreference')
    return ({ email: 'Email', phone: 'Phone' } as Record<string, string>)[value] || value
  return value
}
