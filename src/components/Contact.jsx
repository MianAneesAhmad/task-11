import { useState } from 'react'
import SectionHeading from './SectionHeading.jsx'

const CONTACT_INFO = [
  {
    label: 'Email',
    value: 'miananeesahmad220@gmail.com',
    href: 'mailto:miananeesahmad220@gmail.com',
  },
  {
    label: 'Phone',
    value: '0314-1519599',
    href: 'tel:+923141519599',
  },
  {
    label: 'LinkedIn',
    value: 'mian-anees-ahmad',
    href: 'https://linkedin.com/in/mian-anees-ahmad-897563397',
  },
  {
    label: 'GitHub',
    value: 'your-github-username',
    href: 'https://github.com/your-github-username',
  },
]

const EMPTY_FORM = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) {
      next.email = 'Please enter your email.'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      next.email = 'That email address looks incomplete.'
    }
    if (!form.message.trim()) next.message = 'Add a short message.'
    return next
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:miananeesahmad220@gmail.com?subject=${subject}&body=${body}`

    setSent(true)
    setForm(EMPTY_FORM)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contact" className="section contact">
      <SectionHeading
        eyebrow="// 05. contact"
        title="Let's build something"
        subtitle="Open to internships, freelance work, and collaboration."
      />

      <div className="contact-grid">
        <div className="contact-info">
          {CONTACT_INFO.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="contact-info-row"
            >
              <span className="contact-label">{item.label}</span>
              <span className="contact-value">{item.value}</span>
            </a>
          ))}
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="What are you looking to build?"
            />
            {errors.message && <span className="form-error">{errors.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary form-submit">
            Send message
          </button>

          {sent && (
            <p className="form-success" role="status">
              Your email client should now be open with the message ready to send.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
