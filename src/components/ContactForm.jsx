import { useState } from 'react'
import { company } from '../data/site'

// Where the form goes. Set VITE_FORM_ENDPOINT in .env to a Formspree / Getform / your own API URL.
// Without it the form opens WhatsApp with the message ready to send, so no enquiry is ever lost.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

const field =
  'w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/20'

export default function ContactForm({ variant = 'scope' }) {
  const visit = variant === 'visit'
  const [state, setState] = useState('idle') // idle | sending | sent | whatsapp | error

  const whatsappLink = (d) => {
    const lines = [
      visit ? 'Site visit request' : 'Project scope enquiry',
      `Name: ${d.name}`,
      d.company && `Company: ${d.company}`,
      `Email: ${d.email}`,
      d.phone && `Phone: ${d.phone}`,
      d.model && `Engagement model: ${d.model}`,
      '',
      d.message,
    ].filter((l) => l !== undefined && l !== false && l !== null)
    const base = company.whatsappHref.split('?')[0]
    return `${base}?text=${encodeURIComponent(lines.join('\n'))}`
  }

  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    if (!ENDPOINT) {
      window.open(whatsappLink(data), '_blank', 'noopener')
      setState('whatsapp')
      return
    }
    setState('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, type: visit ? 'Site visit' : 'Scope enquiry' }),
      })
      setState(res.ok ? 'sent' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'sent' || state === 'whatsapp') {
    return (
      <div className="animate-pop rounded-2xl bg-gold-50 p-10 text-center">
        <p className="font-display text-2xl font-bold text-gold-600">{state === 'sent' ? 'Thank you!' : 'One last step'}</p>
        <p className="mt-2 text-sm text-charcoal/70">
          {state === 'sent'
            ? 'We have received your message. Our team will review it and come back to you with next steps.'
            : 'WhatsApp has opened with your message ready. Press send there and our team will reply. If nothing opened, call or email us using the details on this page.'}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={field} name="name" placeholder="Full name" required />
        <input className={field} name="company" placeholder="Company" />
        <input className={field} type="email" name="email" placeholder="Email" required />
        <input className={field} type="tel" name="phone" placeholder="Phone" />
      </div>
      {!visit && (
        <select className={field} name="model" defaultValue="" required>
          <option value="" disabled>
            Engagement model
          </option>
          <option>Day-Rate / Manpower Supply</option>
          <option>Project-Based / Lump-Sum</option>
          <option>Programme Recovery</option>
          <option>Not sure yet</option>
        </select>
      )}
      <textarea
        className={field}
        name="message"
        rows={5}
        placeholder={visit ? 'Tell us about your site and what you need (type of facility, size, preferred visit date)' : 'Tell us about your project: location, floors/zones, disciplines, programme and manpower requirements'}
        required
      />
      <button
        type="submit"
        disabled={state === 'sending'}
        className="w-full rounded-full bg-gold py-3.5 font-display font-bold uppercase tracking-wide text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-charcoal hover:shadow-xl disabled:opacity-60"
      >
        {state === 'sending' ? 'Sending...' : visit ? 'Submit Message' : 'Submit Your Scope'}
      </button>
      {state === 'error' && (
        <p className="text-center text-sm text-red-600" role="alert">
          Sorry, that did not go through. Please try again, or contact us on WhatsApp or by email.
        </p>
      )}
    </form>
  )
}
