import { useState } from 'react'
import styles from './ContactSection.module.css'

const quickTopics = [
  {
    id: 'dental',
    label: 'Dental Inquiry',
    icon: 'tooth',
    template: 'Hi, I would like to inquire about dental treatment options and timings.',
  },
  {
    id: 'general',
    label: 'General Consultation',
    icon: 'stethoscope',
    template: 'Hi, I would like to check doctor availability for a general consultation.',
  },
  {
    id: 'lab',
    label: 'Lab & X-Ray Reports',
    icon: 'flask',
    template: 'Hi, I need assistance with diagnostic tests or digital lab/X-ray reports.',
  },
]

function PhoneIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  )
}

function PhoneOutlineIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 4.5h3l1.3 4.1-2 1.7a12.5 12.5 0 0 0 4.9 4.9l1.7-2 4.1 1.3v3a1.5 1.5 0 0 1-1.6 1.5A14.5 14.5 0 0 1 5 6.1 1.5 1.5 0 0 1 6.5 4.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24Zm-3.53 4.02c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01Z" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s6.2-5.4 6.2-10.6a6.2 6.2 0 1 0-12.4 0C5.8 15.6 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.2" r="2.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 7.4V12l3 1.9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function TransitIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="6" y="3.8" width="12" height="13.2" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M6 11h12M9 14h.01M15 14h.01M9 17l-2 3.2M15 17l2 3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function TopicIcon({ type }) {
  if (type === 'tooth') {
    return (
      <svg className={styles.topicIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8.5 4.2C6 4.2 4.3 6 4.3 8.6c0 2.5 1.1 4.7 1.9 7 .6 1.7.9 4.2 2.1 4.5 1 .2 1.6-1.5 2-3.4.3-1.2.8-2 1.7-2s1.4.8 1.7 2c.4 1.9 1 3.6 2 3.4 1.2-.3 1.5-2.8 2.1-4.5.8-2.3 1.9-4.5 1.9-7 0-2.6-1.7-4.4-4.2-4.4-1.3 0-2.3.6-3.5 1.5-1.2-.9-2.2-1.5-3.5-1.5Z"
          fill="#267C92"
        />
      </svg>
    )
  }
  if (type === 'stethoscope') {
    return (
      <svg className={styles.topicIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 4v5a4 4 0 0 0 8 0V4M4.5 4h3M12.5 4h3M10 13v2a4 4 0 0 0 8 0v-2.5"
          stroke="#267C92"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="18" cy="10.5" r="2" stroke="#267C92" strokeWidth="1.7" />
      </svg>
    )
  }
  return (
    <svg className={styles.topicIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9.5 4h5M10.5 4v5.2L6.2 17a2.2 2.2 0 0 0 1.9 3.2h7.8a2.2 2.2 0 0 0 1.9-3.2l-4.3-7.8V4"
        stroke="#267C92"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8.5 15h7" stroke="#267C92" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8.4" r="3.4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M5.5 19.2c.8-3.2 3.3-5 6.5-5s5.7 1.8 6.5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4.5 7l7.5 5.6L19.5 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16H9.5l-4.5 3.6V16H7a2.5 2.5 0 0 1-2.5-2.5v-7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg className={styles.sendIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91Z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className={styles.replyCheck} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.6l4.6 4.6L19 7.8"
        stroke="#23B463"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* Decorative floating glassmorphic accents around the Quick Enquiry card */
function FloatingKitArt() {
  return (
    <svg viewBox="0 0 90 90" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ctKitGrad" x1="12" y1="26" x2="72" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5FCFC" />
          <stop offset="100%" stopColor="#BFE3E8" />
        </linearGradient>
      </defs>
      <g transform="rotate(14 45 48)">
        <path
          d="M32 30v-6a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v6"
          stroke="#6DA8B6"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <rect
          x="14"
          y="30"
          width="62"
          height="44"
          rx="9"
          fill="url(#ctKitGrad)"
          stroke="#80BCC8"
          strokeWidth="2.4"
        />
        <line x1="14" y1="45" x2="76" y2="45" stroke="#9ACCD4" strokeWidth="1.8" opacity="0.8" />
        <path
          d="M41 44h8v7h7v8h-7v7h-8v-7h-7v-8h7v-7Z"
          fill="#85D6D2"
          stroke="#59A3AD"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

function FloatingStethArt() {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <path
        d="M28 18c-8 0-12 8-12 18 0 16 10 32 25 32s24-16 24-32c0-10-4-18-12-18"
        stroke="#8BB9C6"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M24 18h8M49 18h8" stroke="#5EA9AE" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M41 68v10c0 12 12 18 24 14 11-4 14-14 14-24"
        stroke="#7AC9C9"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <circle cx="79" cy="60" r="10" fill="#E3F5F5" stroke="#5A96A6" strokeWidth="2.4" />
      <circle cx="79" cy="60" r="5" fill="#7AD1CF" />
    </svg>
  )
}

function FloatingCapsuleArt() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g transform="rotate(-32 24 24)">
        <rect x="8" y="16" width="32" height="16" rx="8" fill="#E8F8F8" stroke="#76B7C0" strokeWidth="2" />
        <path d="M24 16h8a8 8 0 0 1 0 16h-8V16Z" fill="#7ED4D0" />
        <path d="M13 21h7" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
      </g>
    </svg>
  )
}

function ContactSection({
  clinicName = 'YOUR CLINIC NAME',
  phoneDisplay = '+91 00000 00000',
  phoneHref = 'tel:+910000000000',
  whatsappNumber = '910000000000',
  whatsappHref = 'https://wa.me/910000000000',
  timingsShort = '09:00 AM – 08:30 PM',
  timingsFull = 'Mon – Sat: 09:00 AM – 08:30 PM | Sunday: 10:00 AM – 02:00 PM',
  address = 'Your Clinic Address, Landmark, Near Main Chowk, City',
  transit = '2 Min Walk from Landmark Metro Station • Ground Floor • Free Parking',
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (submitted) setSubmitted(false)
  }

  const handleTopicClick = (template) => {
    setFormData((prev) => ({ ...prev, message: template }))
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const summary = `Hello ${clinicName}!%0AName: ${encodeURIComponent(
      formData.name,
    )}%0AEmail: ${encodeURIComponent(
      formData.email,
    )}%0AMessage: ${encodeURIComponent(formData.message)}`

    window.open(
      `https://wa.me/${whatsappNumber}?text=${summary}`,
      '_blank',
      'noopener,noreferrer',
    )
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section className={styles.section} aria-label="Contact Us">
      <div className={styles.bgGlowRight} aria-hidden="true" />
      <div className={styles.bgGlowLeft} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left Column */}
          <div className={styles.leftCol}>
            <h1 className={styles.title}>
              Contact Us —
              <br />
              <span>{clinicName}</span>
            </h1>

            <p className={styles.subtitle}>
              Directly connect with our medical front desk via phone or
              WhatsApp. Walk-ins and immediate consultation welcome.
            </p>

            {/* <div className={styles.statusPill}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>Clinic Open Now • {timingsShort}</span>
            </div> */}

            <div className={styles.ctaRow}>
              <a href={phoneHref} className={styles.callBtn}>
                <PhoneIcon className={styles.ctaIcon} />
                <span className={styles.ctaText}>
                  <strong>Call Now: {phoneDisplay}</strong>
                  {/* <small>Direct clinic desk connection</small> */}
                </span>
              </a>

              <a
                href={whatsappHref}
                className={styles.whatsappBtn}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className={styles.ctaIconWa} />
                <span className={styles.ctaText}>
                  <strong>WhatsApp Inquiry</strong>
                  {/* <small>Fast Chat Support</small> */}
                </span>
              </a>
            </div>

            <ul className={styles.infoList}>
              <li className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <PhoneOutlineIcon />
                </span>
                <span>
                  <strong>Phone &amp; WhatsApp:</strong> {phoneDisplay} •{' '}
                  {phoneDisplay}
                </span>
              </li>
              <li className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <MapPinIcon />
                </span>
                <span>
                  <strong>Address:</strong> {address}
                </span>
              </li>
              <li className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <ClockIcon />
                </span>
                <span>
                  <strong>Timings:</strong> {timingsFull}
                </span>
              </li>
              <li className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <TransitIcon />
                </span>
                <span>
                  <strong>Transit &amp; Access:</strong> {transit}
                </span>
              </li>
            </ul>

            <div className={styles.topicsRow}>
              {quickTopics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  className={styles.topicPill}
                  onClick={() => handleTopicClick(topic.template)}
                >
                  <TopicIcon type={topic.icon} />
                  <span>{topic.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Glassmorphic Enquiry Card */}
          <div className={styles.rightCol}>
            <div className={styles.floatKit} aria-hidden="true">
              <FloatingKitArt />
            </div>
            <div className={styles.floatPlus} aria-hidden="true">
              +
            </div>
            <div className={styles.floatCapsule} aria-hidden="true">
              <FloatingCapsuleArt />
            </div>
            <div className={styles.floatSteth} aria-hidden="true">
              <FloatingStethArt />
            </div>

            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Quick Enquiry</h2>
              <p className={styles.cardSubtitle}>
                Drop a quick message and our team will get back to you.
              </p>

              <form className={styles.form} onSubmit={handleSubmit}>
                <label className={styles.field}>
                  <span className={styles.label}>Name</span>
                  <span className={styles.inputWrap}>
                    <span className={styles.inputIcon}>
                      <UserIcon />
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={styles.input}
                    />
                  </span>
                </label>

                <label className={styles.field}>
                  <span className={styles.label}>Email</span>
                  <span className={styles.inputWrap}>
                    <span className={styles.inputIcon}>
                      <MailIcon />
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      className={styles.input}
                    />
                  </span>
                </label>

                <label className={styles.field}>
                  <span className={styles.label}>Message</span>
                  <span className={`${styles.inputWrap} ${styles.textareaWrap}`}>
                    <span className={`${styles.inputIcon} ${styles.textareaIcon}`}>
                      <ChatIcon />
                    </span>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we help you?"
                      className={styles.textarea}
                    />
                  </span>
                </label>

                <button type="submit" className={styles.submitBtn}>
                  <span>Send Enquiry</span>
                  <SendIcon />
                </button>
              </form>

              {submitted && (
                <p className={styles.successNote} role="status">
                  WhatsApp opened with your enquiry details. Our front desk will
                  respond shortly.
                </p>
              )}

              <div className={styles.replyNote}>
                <CheckIcon />
                <span>Direct reply via WhatsApp / Phone within 15 minutes.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
