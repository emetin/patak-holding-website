'use client'
import React from 'react'
import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { SearchIcon } from 'lucide-react'
import { usePathname } from 'next/navigation'
export const HeaderNav: React.FC<{ data: HeaderType; onNavigate?: () => void }> = ({
  data,
  onNavigate,
}) => {
  const pathname = usePathname()
  return (
    <nav className="patak-nav" aria-label="Main navigation" onClick={onNavigate}>
      {(data.navItems || []).map(({ link }, index) => {
        const reference = link.reference?.value
        const slug = typeof reference === 'object' ? reference?.slug : undefined
        const href =
          link.type === 'reference' && slug
            ? slug === 'home' && link.reference?.relationTo === 'pages'
              ? '/'
              : `/${link.reference?.relationTo === 'posts' ? 'posts/' : ''}${slug}`
            : link.url
        return (
          <CMSLink
            key={index}
            {...link}
            appearance="inline"
            aria-current={pathname === href ? 'page' : undefined}
          />
        )
      })}
      {data.showSearch && (
        <Link href="/search">
          <span className="sr-only">Search</span>
          <SearchIcon size={20} />
        </Link>
      )}
    </nav>
  )
}
