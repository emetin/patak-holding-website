import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import localFont from 'next/font/local'
import React from 'react'

import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

import './globals.css'
import './patak.css'
import './enrichment.css'
import './editorial.css'
import './card-alignment.css'
import { getServerSideURL } from '@/utilities/getURL'
import { getPatakData, mediaURL } from '@/content/getPatakData'

const inter = localFont({
  src: '../../../public/fonts/Inter-Variable.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
})
const manrope = localFont({
  src: '../../../public/fonts/Manrope-Variable.woff2',
  variable: '--font-manrope',
  display: 'swap',
  weight: '200 800',
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      className={cn(inter.variable, manrope.variable, GeistMono.variable)}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <InitTheme />
      </head>
      <body>
        <a className="patak-skip" href="#main-content">
          Skip to content
        </a>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPatakData()
  const socialImage = mediaURL(settings.socialImage)
  return {
    metadataBase: new URL(getServerSideURL()),
    icons: { icon: mediaURL(settings.favicon) || '/favicon.svg' },
    openGraph: mergeOpenGraph(socialImage ? { images: [{ url: socialImage }] } : undefined),
    twitter: {
      card: 'summary_large_image',
    },
  }
}
