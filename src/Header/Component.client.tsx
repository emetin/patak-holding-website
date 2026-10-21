'use client'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import type { Header } from '@/payload-types'
import { HeaderNav } from './Nav'

function subscribeScroll(callback: () => void) {
  window.addEventListener('scroll', callback, { passive: true })
  return () => window.removeEventListener('scroll', callback)
}

export const HeaderClient: React.FC<{ data: Header; logo: string }> = ({ data, logo }) => {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 40,
    () => false,
  )
  const overPhoto =
    pathname === '/' ||
    pathname === '/baran-townhouses' ||
    pathname === '/who-we-are' ||
    pathname === '/about-us' ||
    pathname.startsWith('/projects/') ||
    pathname.startsWith('/residences/')
  return (
    <header
      className={`patak-header ${!scrolled && !open ? `patak-header-overlay${overPhoto ? '' : ' patak-header-overlay-light'}` : 'patak-header-solid'}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
    >
      <div className="patak-wrap patak-header-inner">
        <Link
          href="/"
          className="patak-brand"
          aria-label="Patak Holdings home"
          onClick={() => setOpen(false)}
        >
          <Image src={logo} alt="Patak Holdings" width={210} height={68} preload />
        </Link>
        <div className={`patak-menu ${open ? 'is-open' : ''}`} id="patak-navigation">
          <HeaderNav data={data} onNavigate={() => setOpen(false)} />
          {data.actionLabel && data.actionUrl && (
            <Link
              className="patak-header-leasing"
              href={data.actionUrl}
              onClick={() => setOpen(false)}
            >
              {data.actionLabel} <ArrowUpRight size={17} />
            </Link>
          )}
        </div>
        <button
          className="patak-menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="patak-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
