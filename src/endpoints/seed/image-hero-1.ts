import type { Media } from '@/payload-types'

export const imageHero1: Omit<Media, 'createdAt' | 'id' | 'updatedAt'> = {
  kind: 'photograph',
  alt: 'Straight metallic shapes with a blue gradient',
}

