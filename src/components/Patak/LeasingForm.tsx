'use client'
import { useRef, useState } from 'react'
import type { Unit } from '@/payload-types'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'

import type { FormPresentation } from '@/forms/presentation'
export function LeasingForm({
  project,
  units,
  presentation,
  selectedUnit,
}: {
  project: string
  units: Unit[]
  presentation?: FormPresentation
  selectedUnit?: string
}) {
  const key = useRef<string | null>(null)
  const labels = presentation?.websiteContent?.fieldLabels
  const [state, setState] = useState<'idle' | 'sending' | 'saved'>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'sending') return
    const data = new FormData(event.currentTarget)
    key.current ||= crypto.randomUUID()
    setError('')
    setState('sending')
    try {
      const response = await fetch('/api/leasing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(data), project, idempotencyKey: key.current }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Unable to save your request.')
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
        <CheckCircle2 size={34} />
        <h3>{presentation?.websiteContent?.successHeading ?? 'Your request has been saved.'}</h3>
        <p>
          {presentation?.websiteContent?.referenceLabel ?? 'Reference'}:{' '}
          <strong>{reference}</strong>
        </p>
        <p>
          {presentation?.websiteContent?.successMessage ||
            'Our team will follow up. Your request does not reserve a residence or confirm a viewing.'}
        </p>
      </div>
    )
  return (
    <form
      className="patak-leasing-form"
      onSubmit={submit}
      aria-label="Leasing inquiry form"
      aria-busy={state === 'sending'}
    >
      <fieldset disabled={state === 'sending'}>
        <legend>
          {presentation?.websiteContent?.heading || 'Your contact details & preferences'}
        </legend>
        <p className="patak-form-intro">
          {presentation?.websiteContent?.introduction ||
            'Start a conversation about Baran Townhouses. Required fields: name and email.'}
        </p>
        <div className="patak-form-grid">
          <label>
            {labels?.name || 'Full name'} <span aria-hidden="true">*</span>
            <input name="name" autoComplete="name" required minLength={2} maxLength={100} />
          </label>
          <label>
            {labels?.email || 'Email address'} <span aria-hidden="true">*</span>{' '}
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
          <label>
            {labels?.phone || 'Phone number'}{' '}
            <input name="phone" type="tel" autoComplete="tel" maxLength={30} />
          </label>
          <label>
            {labels?.unit || 'Residence preference'}{' '}
            <select name="unit" defaultValue={selectedUnit || ''}>
              <option value="">No preference / ask our team</option>
              {units
                .filter((unit) => ['available', 'inquire'].includes(unit.availability))
                .map((unit) => (
                  <option value={unit.id} key={unit.id}>
                    {unit.code}
                  </option>
                ))}
            </select>
          </label>
          <label>
            {labels?.moveIn || 'Preferred move-in date'} <input name="moveIn" type="date" />
          </label>
          <label>
            {labels?.viewingMode || 'Viewing preference'}
            <select name="viewingMode" defaultValue="none">
              <option value="none">Discuss with our team</option>
              <option value="in-person">In-person viewing</option>
              <option value="remote">Remote viewing, if available</option>
            </select>
          </label>
          <label>
            {labels?.contactPreference || 'Preferred contact'}{' '}
            <select name="contactPreference" defaultValue="email">
              <option value="email">Email</option>
              <option value="phone">Phone</option>
            </select>
          </label>
        </div>
        <label>
          {labels?.viewingNotes || 'Preferred viewing time or questions'}{' '}
          <small>
            {presentation?.websiteContent?.viewingHelp ??
              'Optional · our team will confirm arrangements'}
          </small>
          <input
            name="viewingNotes"
            maxLength={300}
            placeholder={
              presentation?.websiteContent?.viewingPlaceholder ?? 'For example, weekday afternoons'
            }
          />
        </label>
        <label>
          {labels?.message || 'Your message'} <textarea name="message" rows={4} maxLength={2000} />
        </label>
        <div className="patak-honeypot" aria-hidden="true">
          <label>
            Website <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <p className="patak-form-privacy">
          {presentation?.websiteContent?.privacyText ||
            'We use the contact details you provide to process and follow up on your leasing inquiry. Please do not include identity documents or financial information in this form. This request does not reserve a residence.'}
        </p>
        {error && (
          <p className="patak-form-error" role="alert">
            {error}
          </p>
        )}
        <button className="patak-button" type="submit" disabled={state === 'sending'}>
          {state === 'sending'
            ? (presentation?.websiteContent?.savingLabel ?? 'Saving your request…')
            : presentation?.submitButtonLabel || 'Send leasing inquiry'}
          <ArrowUpRight size={18} />
        </button>
      </fieldset>
    </form>
  )
}
