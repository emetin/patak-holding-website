import Link from 'next/link'
import { House, ArrowUpRight } from 'lucide-react'

export default function AdminQuickLinks() {
  return (
    <nav className="patak-admin-quick-links" aria-label="Quick navigation">
      <Link href="/admin">
        <House size={16} aria-hidden="true" />
        Dashboard
      </Link>
      <a href="/" target="_blank" rel="noopener noreferrer">
        <ArrowUpRight size={16} aria-hidden="true" />
        View website
      </a>
    </nav>
  )
}
