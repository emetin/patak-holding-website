'use client'
import { useState } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import type { FormPresentation } from '@/forms/presentation'
export function ContactForm({ presentation }: { presentation?: FormPresentation }) {
  const labels = presentation?.websiteContent?.fieldLabels
  const [state, setState] = useState<'idle' | 'sending' | 'saved'>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'sending') return
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setState('sending')
    setError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Unable to save your inquiry.')
      setReference(result.reference)
      setState('saved')
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Connection failed. Please try again.')
      setState('idle')
    }
  }
  if (state === 'saved')
    return (
      <div className="patak-form-success" role="status">
        <CheckCircle2 size={36} />
        <h3>{presentation?.websiteContent?.successHeading ?? 'Your inquiry has been saved.'}</h3>
        <p>
          {presentation?.websiteContent?.referenceLabel ?? 'Reference'}:{' '}
          <strong>{reference}</strong>
        </p>
        <p>
          {presentation?.websiteContent?.successMessage ||
            'Our team will review your message and follow up using the details you provided.'}
        </p>
      </div>
    )
  return (
    <form
      className="patak-leasing-form"
      aria-label="Contact inquiry form"
      onSubmit={submit}
      aria-busy={state === 'sending'}
    >
      <fieldset disabled={state === 'sending'}>
        <legend>{presentation?.websiteContent?.heading || 'How can we help?'}</legend>
        {presentation?.websiteContent?.introduction && (
          <p className="patak-form-intro">{presentation.websiteContent.introduction}</p>
        )}
        <label>
          {labels?.topic || 'Inquiry topic'}
          <select name="topic" defaultValue="Project information">
            <option>Project information</option>
            <option>Commercial property</option>
            <option>Partnership</option>
            <option>General inquiry</option>
          </select>
        </label>
        <div className="patak-form-grid">
          <label>
            {labels?.name || 'Full name'} <span aria-hidden="true">*</span>
            <input name="name" autoComplete="name" required minLength={2} maxLength={100} />
          </label>
          <label>
            {labels?.email || 'Email address'} <span aria-hidden="true">*</span>
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
        </div>
        <label>
          {labels?.phone || 'Phone number'}{' '}
          <small>{presentation?.websiteContent?.optionalLabel ?? 'Optional'}</small>
          <input name="phone" type="tel" autoComplete="tel" maxLength={30} />
        </label>
        <label>
          {labels?.message || 'Your message'} <span aria-hidden="true">*</span>
          <textarea
            name="message"
            rows={5}
            required
            minLength={10}
            maxLength={2000}
            placeholder={
              presentation?.websiteContent?.messagePlaceholder ??
              'Tell us about the project or opportunity you have in mind.'
            }
          />
        </label>
        <div className="patak-honeypot" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <p className="patak-form-privacy">
          {presentation?.websiteContent?.privacyText ||
            'We use your details to respond to this inquiry. For a residence, please use the dedicated Baran Townhouses leasing form.'}
        </p>
        {error && (
          <p role="alert" className="patak-form-error">
            {error}
          </p>
        )}
        <button type="submit" className="patak-button">
          {state === 'sending'
            ? (presentation?.websiteContent?.savingLabel ?? 'Saving your inquiry…')
            : presentation?.submitButtonLabel || 'Send inquiry'}
          <ArrowUpRight size={18} />
        </button>
      </fieldset>
    </form>
  )
}
