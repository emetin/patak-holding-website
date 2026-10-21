'use client'
import { useRowLabel } from '@payloadcms/ui'

export function SectionRowLabel() {
  const { data, rowNumber } = useRowLabel<{
    title?: string
    label?: string
    value?: string
    text?: string
  }>()
  const title = data?.title || data?.label || data?.value || data?.text
  return <span>{title ? title.slice(0, 85) : `Item ${(rowNumber ?? 0) + 1}`}</span>
}
