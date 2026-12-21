import { useState } from 'react'
import typography from '../../../Styles/Typography.module.css'
import styles from './PrivacyContent.module.css'

const promises = [
  {
    id: 'no-selling',
    title: 'Zero Data Selling',
    desc: 'Your contact details are never sold, rented, or shared for ads.',
    icon: 'lock',
  },
  {
    id: 'direct-only',
    title: 'Direct Communication',
    desc: 'No hidden account sign-ups, trackers, or online payment forms.',
    icon: 'chat',
  },
  {
    id: 'confidential',
    title: 'Confidential Records',
    desc: 'In-clinic records stay strictly with authorized medical staff.',
    icon: 'shield',
  },
]

const policySections = [
  {
    id: 'information-collected',
    num: '01',
    title: 'Information You Share With Us',
    icon: 'user',
    intro:
      'This website is built as a simple, direct-contact clinic template with no account registration or checkout. We only receive details you voluntarily choose to share when reaching out.',
    points: [
      'Your name and phone number when calling our front desk or starting a WhatsApp chat.',
      'Basic dental or medical inquiry details you share to check timings or availability.',
      'Your verified mobile number when requesting digital lab or X-ray reports.',
    ],
  },
  {
    id: 'how-we-use',
    num: '02',
    title: 'How We Use Your Information',
    icon: 'heart',
    intro:
      'Every piece of information you provide is used strictly to support your care and make clinic visits smoother and faster.',
    points: [
      'Answering walk-in timing, doctor availability, and service inquiries.',
      'Delivering requested digital lab reports and prescriptions to your WhatsApp.',
      'Coordinating helpful follow-up reminders when requested by you.',
    ],
  },
  {
    id: 'whatsapp-calls',
    num: '03',
    title: 'WhatsApp & Phone Communication',
    icon: 'chat',
    intro:
      'Clicking Call Now or WhatsApp Inquiry opens your device dialer or WhatsApp app directly. Chats on WhatsApp are additionally protected by WhatsApp encryption and governed by its privacy policy.',
    note:
      'Tip: Please avoid sending sensitive identity documents, passwords, or banking details over chat messages.',
  },
  {
    id: 'reports-security',
    num: '04',
    title: 'Digital Lab Reports & Security',
    icon: 'shield',
    intro:
      'Digital diagnostic and laboratory reports are sent exclusively to the contact number verified at our reception desk. Physical and clinic records remain safeguarded by trained medical staff.',
    points: [
      'Restricted staff access on a strict need-to-know basis.',
      'No third-party marketing lists or automated spam broadcasts.',
      'Please keep your personal phone locked to protect downloaded PDFs.',
    ],
  },
  {
    id: 'cookies-analytics',
    num: '05',
    title: 'Cookies & Website Analytics',
    icon: 'globe',
    intro:
      'This frontend template does not store personal cookies or run invasive advertising trackers. Basic browser features may be used solely to keep navigation smooth and responsive.',
  },
  {
    id: 'your-rights',
    num: '06',
    title: 'Your Rights & Contact Choices',
    icon: 'check',
    intro:
      'You stay in complete control of your contact details. At any time, you can call or message our front desk to update your number or opt out of follow-up messages.',
    points: [
      'Request correction of any contact detail recorded at reception.',
      'Ask us to stop sending optional appointment or report follow-ups.',
      'Clarify how your in-clinic records are maintained or shared.',
    ],
  },
]

function Icon({ type, className }) {
  switch (type) {
    case 'lock':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="5" y="10.5" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M8.5 10.5V7.8a3.5 3.5 0 1 1 7 0v2.7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="12" cy="15.3" r="1.4" fill="currentColor" />
        </svg>
      )
    case 'chat':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16H9.8l-4.6 3.7V16H7a2.5 2.5 0 0 1-2.5-2.5v-7Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M8.5 9.2h7M8.5 12.2h4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'shield':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3l7.5 2.8v5.5c0 4.6-3.1 8.2-7.5 9.7-4.4-1.5-7.5-5.1-7.5-9.7V5.8L12 3Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M8.8 11.9l2.2 2.2 4.4-4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'user':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="8.2" r="3.4" stroke="currentColor" strokeWidth="1.9" />
          <path d="M5.5 19c.8-3.1 3.3-4.9 6.5-4.9s5.7 1.8 6.5 4.9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      )
    case 'heart':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 19.6S4.5 15 4.5 9.6C4.5 6.8 6.6 4.8 9.1 4.8c1.5 0 2.5.8 2.9 1.7.4-.9 1.4-1.7 2.9-1.7 2.5 0 4.6 2 4.6 4.8 0 5.4-7.5 10-7.5 10Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'globe':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.9" />
          <ellipse cx="12" cy="12" rx="3.8" ry="8.8" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3.6 12h16.8" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      )
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.9" />
          <path d="M8.5 12.1l2.4 2.4 4.8-4.9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
  }
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24Zm-3.53 4.02c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01Z" />
    </svg>
  )
}

function PrivacyContent({
  clinicName = 'YOUR CLINIC NAME',
  phoneDisplay = '+91 00000 00000',
  phoneHref = 'tel:+910000000000',
  whatsappHref = 'https://wa.me/910000000000',
}) {
  const [activeId, setActiveId] = useState(policySections[0].id)

  const scrollToSection = (id) => {
    setActiveId(id)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className={styles.section} aria-label="Privacy Policy">
      <div className={styles.container}>
        {/* Hero Header */}
        <header className={typography.sectionHeader}>
          <div className={typography.sectionEyebrow}>
            <Icon type="shield" className={typography.sectionEyebrowIcon} />
            <span>Your Privacy Matters • {clinicName}</span>
          </div>

          <h1 className={typography.sectionTitle}>Privacy Policy</h1>

          <p className={typography.sectionSubtitle}>
            Clear, honest commitments on how we handle and protect the details
            you share during calls, WhatsApp chats, and clinic visits.
          </p>

          <span className={styles.updatedBadge}>
            Effective Date: December 2026
          </span>
        </header>

        {/* 3 Highlight Promise Cards */}
        <div className={styles.promisesGrid}>
          {promises.map((item) => (
            <article key={item.id} className={styles.promiseCard}>
              <span className={styles.promiseIconWrap}>
                <Icon type={item.icon} className={styles.promiseIcon} />
              </span>
              <div className={styles.promiseBody}>
                <h2 className={styles.promiseTitle}>{item.title}</h2>
                <p className={styles.promiseDesc}>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>

        {/* 2-Column Editorial Layout */}
        <div className={styles.layout}>
          {/* Sticky Quick Navigation Sidebar */}
          <aside className={styles.sidebar} aria-label="Policy sections">
            <div className={styles.tocCard}>
              <p className={styles.tocLabel}>Quick Navigation</p>
              <nav className={styles.tocNav}>
                {policySections.map((sec) => {
                  const isActive = activeId === sec.id
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      className={`${styles.tocBtn} ${
                        isActive ? styles.tocBtnActive : ''
                      }`}
                      onClick={() => scrollToSection(sec.id)}
                    >
                      <span className={styles.tocNum}>{sec.num}</span>
                      <span>{sec.title}</span>
                    </button>
                  )
                })}
              </nav>
            </div>

            <div className={styles.helpCard}>
              <h3 className={styles.helpTitle}>Need Privacy Help?</h3>
              <p className={styles.helpDesc}>
                Questions about your records or contact preferences? Talk to our
                front desk directly.
              </p>
              <div className={styles.helpActions}>
                <a href={phoneHref} className={styles.callBtn}>
                  <PhoneIcon />
                  <span>{phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  className={styles.waBtn}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Policy Section Cards */}
          <div className={styles.cardsStack}>
            {policySections.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className={styles.policyCard}
                onMouseEnter={() => setActiveId(sec.id)}
              >
                <div className={styles.cardHead}>
                  <span className={styles.cardIconWrap}>
                    <Icon type={sec.icon} className={styles.cardIcon} />
                  </span>
                  <div className={styles.cardHeadText}>
                    <span className={styles.stepLabel}>Section {sec.num}</span>
                    <h2 className={styles.cardTitle}>{sec.title}</h2>
                  </div>
                </div>

                <p className={styles.cardIntro}>{sec.intro}</p>

                {sec.points && (
                  <ul className={styles.pointsList}>
                    {sec.points.map((point) => (
                      <li key={point} className={styles.pointItem}>
                        <span className={styles.checkDot} aria-hidden="true">
                          <Icon type="check" className={styles.checkIcon} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.note && (
                  <div className={styles.noteBox}>
                    <Icon type="lock" className={styles.noteIcon} />
                    <p className={styles.noteText}>{sec.note}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PrivacyContent
