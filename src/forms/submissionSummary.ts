type Answer = { field: string; value: string }
export function submissionSummary(answers: Answer[] = []) {
  const value = (...keys: string[]) =>
    answers.find((answer) => keys.includes(answer.field.toLowerCase().replace(/[_ -]/g, '')))
      ?.value || ''
  const first = value('firstname')
  const last = value('lastname', 'surname')
  return {
    senderName: value('name', 'fullname') || [first, last].filter(Boolean).join(' '),
    senderPhone: value('phone', 'telephone', 'phonenumber', 'mobile'),
    senderEmail: value('email', 'emailaddress'),
    messagePreview: value('message', 'comments', 'enquiry', 'inquiry'),
  }
}

export function orderedAnswers<T extends Answer>(answers: T[]): T[] {
  const order = [
    'name',
    'fullname',
    'firstname',
    'lastname',
    'surname',
    'phone',
    'phonenumber',
    'telephone',
    'mobile',
    'email',
    'emailaddress',
    'message',
    'topic',
  ]
  const rank = (key: string) => {
    const normalized = key.toLowerCase().replace(/[_ -]/g, '')
    if (normalized === 'reference') return 1000
    const index = order.indexOf(normalized)
    return index === -1 ? 100 : index
  }
  return [...answers].sort((a, b) => rank(a.field) - rank(b.field))
}
