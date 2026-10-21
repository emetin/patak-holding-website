import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description:
    'Construction, real estate and residential leasing. Explore Patak Holdings’ project portfolio.',
  url: getServerSideURL(),
  images: [
    {
      url: `${getServerSideURL()}/projects/updated-2026/baran-hero.webp`,
      width: 1920,
      height: 1080,
      alt: 'Patak Holdings — Completed Baran Townhouses in Miami',
    },
  ],
  siteName: 'Patak Holdings',
  title: 'Patak Holdings',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
