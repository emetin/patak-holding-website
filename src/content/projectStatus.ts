/** Keep stored status values compatible while using concise public labels. */
export const projectStatusLabel = (status: string) =>
  status === 'Concept & prototype' ? 'Concept' : status
