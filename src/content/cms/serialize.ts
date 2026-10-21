import { mediaURL } from '@/content/media'
import type { ContentSection, SectionItem } from './sections'
import type { Media } from '@/payload-types'
export function serializeSections(input: unknown): Record<string, ContentSection> {
  if (!input || typeof input !== 'object') return {}
  return Object.fromEntries(
    Object.entries(input)
      .filter(([, value]) => value && typeof value === 'object')
      .map(([key, value]) => {
        const section = value as Omit<ContentSection, 'image' | 'images' | 'items'> & {
          image?: Media | string | null
          images?: Array<{ image: Media }>
          items?: Array<Omit<SectionItem, 'image'> & { image?: Media | string | null }> | null
        }
        return [
          key,
          {
            ...section,
            image: mediaURL(section.image),
            items: section.items?.map((item) => ({ ...item, image: mediaURL(item.image) })),
            images: Array.isArray(section.images)
              ? section.images
                  .map((item) => mediaURL(item.image))
                  .filter((url): url is string => Boolean(url))
              : undefined,
          },
        ]
      }),
  )
}
