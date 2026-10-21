'use client'

import { useId, useState } from 'react'
import type { Footer } from '@/payload-types'
import { ArrowUpRight } from 'lucide-react'

export function Newsletter({ content }: { content: Footer['newsletter'] }) {
  const id = useId()
  const [pending, setPending] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  return (
    <section className="patak-newsletter" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{content?.heading ?? 'Stay in the loop.'}</h2>
      <p>
        {content?.description ??
          'Project stories and updates from Patak Holdings, delivered to your inbox.'}
      </p>
      {saved ? (
        <p role="status">{content?.success ?? 'Thank you. Your subscription has been saved.'}</p>
      ) : (
        <form
          onSubmit={async (event) => {
            event.preventDefault()
            const form = new FormData(event.currentTarget)
            setPending(true)
            setError('')
            try {
              const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  email: form.get('email'),
                  website: form.get('website'),
                  consent: form.get('consent') === 'on',
                }),
              })
              const result = await response.json()
              if (!response.ok)
                throw new Error(result.error || 'Unable to subscribe. Please try again.')
              setSaved(true)
            } catch (error) {
              setError(
                error instanceof Error ? error.message : 'Unable to subscribe. Please try again.',
              )
            } finally {
              setPending(false)
            }
          }}
        >
          <label htmlFor={`${id}-email`}>{content?.emailLabel ?? 'Email address'}</label>
          <div className="patak-newsletter-entry">
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              disabled={pending}
            />
            <button type="submit" disabled={pending}>
              {pending ? 'Saving…' : (content?.button ?? 'Subscribe')}
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="patak-newsletter-trap" aria-hidden="true">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="patak-newsletter-consent">
            <input type="checkbox" name="consent" required disabled={pending} />
            <span>
              {content?.consent ??
                'I agree to receive project news and updates by email. I can unsubscribe at any time.'}
            </span>
          </label>
          {error && <p role="alert">{error}</p>}
        </form>
      )}
    </section>
  )
}
