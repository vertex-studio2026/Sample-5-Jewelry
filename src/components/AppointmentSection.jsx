import { useState } from 'react'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { STORE, APPOINTMENT_INTERESTS } from '../data/site.js'
import { wa } from '../utils/helpers.js'

const TIMES = ['10:30 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM']

const initial = {
  name: '',
  phone: '',
  email: '',
  date: '',
  time: '',
  interest: '',
}

export default function AppointmentSection() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, '')))
      e.phone = 'Enter a valid 10-digit mobile number'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.date) e.date = 'Choose a preferred date'
    if (!form.time) e.time = 'Choose a time'
    if (!form.interest) e.interest = 'Select your interest'
    return e
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSubmitted(form)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const reschedule = () => {
    setSubmitted(null)
    setForm(initial)
  }

  const err = (key) =>
    errors[key] ? (
      <p className="mt-1.5 text-xs text-red-700">{errors[key]}</p>
    ) : null

  return (
    <section id="appointment" className="bg-cream/70 py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <Reveal className="flex flex-col items-center text-center">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold/70" />
              <span className="eyebrow">Private Consultation</span>
              <span className="h-px w-10 bg-gold/70" />
            </div>
            <h2 className="mt-5 font-serif text-4xl leading-[1.12] text-charcoal sm:text-5xl">
              Your Perfect Piece Awaits
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-stone">
              Visit our showroom for a personalized jewelry consultation with our
              experts. Complimentary tea, unhurried time, and pieces reserved just for you.
            </p>
          </Reveal>

          <Reveal delay={200} className="mt-12 border border-line bg-white p-6 shadow-soft sm:p-12">
            {submitted ? (
              <div className="pop-in flex flex-col items-center py-10 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold text-gold">
                  <Icon name="check" size={30} strokeWidth={2} />
                </span>
                <h3 className="mt-8 font-serif text-3xl text-charcoal">
                  Thank You, {submitted.name.split(' ')[0]}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
                  Your consultation request for{' '}
                  <span className="font-semibold text-charcoal">{submitted.interest}</span> on{' '}
                  <span className="font-semibold text-charcoal">
                    {new Date(submitted.date).toLocaleDateString('en-IN', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                    })}{' '}
                    at {submitted.time}
                  </span>{' '}
                  has been received. Our concierge will call you shortly to confirm.
                </p>
                <p className="mt-5 text-sm text-stone">
                  Prefer to talk now?{' '}
                  <a
                    href={wa(
                      `Hello ${STORE.brand}, I just booked a consultation on ${submitted.date} at ${submitted.time} for ${submitted.interest}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-gold-deep underline decoration-gold underline-offset-4"
                  >
                    Message us on WhatsApp
                  </a>
                </p>
                <button onClick={reschedule} className="mt-8 text-[11px] font-semibold uppercase tracking-[0.25em] text-stone underline underline-offset-8 transition-colors hover:text-charcoal">
                  Book another appointment
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="app-name" className="field-label">Full Name *</label>
                    <input id="app-name" type="text" className="field" placeholder="Your name" value={form.name} onChange={set('name')} />
                    {err('name')}
                  </div>
                  <div>
                    <label htmlFor="app-phone" className="field-label">Phone Number *</label>
                    <input id="app-phone" type="tel" inputMode="numeric" className="field" placeholder="10-digit mobile number" value={form.phone} onChange={set('phone')} />
                    {err('phone')}
                  </div>
                  <div>
                    <label htmlFor="app-email" className="field-label">Email</label>
                    <input id="app-email" type="email" className="field" placeholder="you@example.com" value={form.email} onChange={set('email')} />
                    {err('email')}
                  </div>
                  <div>
                    <label htmlFor="app-date" className="field-label">Preferred Date *</label>
                    <input id="app-date" type="date" className="field" min={new Date().toISOString().split('T')[0]} value={form.date} onChange={set('date')} />
                    {err('date')}
                  </div>
                  <div>
                    <label htmlFor="app-time" className="field-label">Preferred Time *</label>
                    <select id="app-time" className="field" value={form.time} onChange={set('time')}>
                      <option value="">Select a time</option>
                      {TIMES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {err('time')}
                  </div>
                  <div>
                    <label htmlFor="app-interest" className="field-label">Jewelry Interest *</label>
                    <select id="app-interest" className="field" value={form.interest} onChange={set('interest')}>
                      <option value="">Select your interest</option>
                      {APPOINTMENT_INTERESTS.map((i) => (
                        <option key={i} value={i}>{i}</option>
                      ))}
                    </select>
                    {err('interest')}
                  </div>
                </div>
                <button type="submit" className="btn-primary mt-9 w-full">
                  Book My Appointment
                  <Icon name="arrowRight" size={15} />
                </button>
                <p className="mt-5 text-center text-xs leading-relaxed text-stone">
                  We respond within 30 minutes during showroom hours. Your details stay
                  private and are never shared.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
