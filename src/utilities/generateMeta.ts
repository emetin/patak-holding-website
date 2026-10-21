import type { Metadata } from 'next'

import type { Media, Page, Post, Config } from '../payload-types'

import { mergeOpenGraph } from './mergeOpenGraph'
import { getServerSideURL } from './getURL'
import { getPatakData } from '@/content/getPatakData'

const getImageURL = (image?: Media | Config['db']['defaultIDType'] | null) => {
  const serverUrl = getServerSideURL()

  let url = serverUrl + '/projects/updated-2026/baran-hero.webp'

  if (image && typeof image === 'object' && 'url' in image) {
    const ogUrl = image.sizes?.og?.url

    const imageURL = ogUrl || image.url
    if (imageURL) url = new URL(imageURL, serverUrl).toString()
  }

  return url
}

export const generateMeta = async (args: {
  doc: Partial<Page> | Partial<Post> | null
}): Promise<Metadata> => {
  const { doc } = args

  const { settings } = await getPatakData()
  const ogImage = getImageURL(doc?.meta?.image || settings.socialImage)

  const title = doc?.meta?.title
    ? /\|\s*Patak Holdings\s*$/i.test(doc.meta.title)
      ? doc.meta.title
      : doc.meta.title + ' | Patak Holdings'
    : doc?.title
      ? `${doc.title} | Patak Holdings`
      : 'Patak Holdings'

  const path =
    !doc?.slug || doc.slug === 'home'
      ? '/'
      : `${doc && 'content' in doc ? '/posts' : ''}/${doc.slug}`

  return {
    alternates: { canonical: path },
    description: doc?.meta?.description,
    openGraph: mergeOpenGraph({
      description: doc?.meta?.description || '',
      images: ogImage
        ? [
            {
              url: ogImage,
            },
          ]
        : undefined,
      title,
      url: path,
    }),
    title,
  }
}
