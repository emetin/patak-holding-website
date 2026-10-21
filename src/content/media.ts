import type { Media } from '@/payload-types'

export const mediaURL = (media: string | Media | null | undefined) =>
  typeof media === 'object' && media?.url ? media.url : undefined

export function mediaCaption(media: Media): string {
  const text = (node: unknown): string => {
    if (!node || typeof node !== 'object') return ''
    const value = node as { text?: string; children?: unknown[]; root?: unknown }
    if (value.root) return text(value.root)
    return value.text ?? value.children?.map(text).join(' ') ?? ''
  }
  return text(media.caption).trim() || media.alt
}
