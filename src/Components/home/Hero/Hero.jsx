import heroDentalImg from '../../../Assets/hero-dental-3d.png'
import typography from '../../../Styles/Typography.module.css'
import styles from './Hero.module.css'

const trustHighlights = [
  'Direct WhatsApp Reports',
  'Walk-In Consultations',
  '24/7 Helpline',
]

function PhoneIcon() {
  return (
    <svg
      className={styles.heroBtnIcon}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      className={`${styles.heroBtnIcon} ${styles.heroBtnIconWa}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2.5C6.75 2.5 2.5 6.67 2.5 11.82c0 1.65.44 3.25 1.27 4.66L2.5 21.5l5.18-1.24a9.6 9.6 0 0 0 4.32 1.02c5.25 0 9.5-4.17 9.5-9.32S17.25 2.5 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M9.15 8.2c-.2-.46-.4-.47-.6-.48h-.52c-.18 0-.47.07-.72.34-.25.27-.95.92-.95 2.24 0 1.32.97 2.6 1.1 2.78.14.18 1.88 2.98 4.64 4.06 2.3.9 2.77.72 3.27.67.5-.04 1.6-.65 1.83-1.27.22-.63.22-1.16.16-1.27-.07-.12-.25-.18-.52-.32-.27-.13-1.6-.78-1.85-.87-.25-.1-.43-.14-.61.13-.18.27-.7.87-.86 1.05-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.33-.81-.71-1.35-1.59-1.51-1.86-.16-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.6-1.46-.83-1.99Z"
        fill="currentColor"
      />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.8" stroke="#367C92" strokeWidth="1.9" />
      <path
        d="M12 7.4V12l3 1.9"
        stroke="#367C92"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s6.2-5.4 6.2-10.6a6.2 6.2 0 1 0-12.4 0C5.8 15.6 12 21 12 21Z"
        stroke="#367C92"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.2" r="2.2" stroke="#367C92" strokeWidth="1.9" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="#F4B400" aria-hidden="true">
      <path d="M12 2.8l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.34l-5.7 2.99 1.09-6.34-4.61-4.49 6.37-.93L12 2.8Z" />
    </svg>
  )
}

function DentalIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cardToothGrad" x1="8" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#81D8CE" />
          <stop offset="100%" stopColor="#3B9BA5" />
        </linearGradient>
      </defs>
      <path
        d="M12.7 6.5c-3.7 0-6.2 2.8-6.2 6.7 0 3.7 1.7 7 2.8 10.3.9 2.6 1.3 6.5 3.1 6.9 1.5.4 2.4-2.3 3.1-5.1.5-1.9 1.2-3 2.5-3s2 1.1 2.5 3c.7 2.8 1.6 5.5 3.1 5.1 1.8-.4 2.2-4.3 3.1-6.9 1.1-3.3 2.8-6.6 2.8-10.3 0-3.9-2.5-6.7-6.2-6.7-2 0-3.5 1-5.3 2.3-1.8-1.3-3.3-2.3-5.3-2.3Z"
        fill="url(#cardToothGrad)"
      />
      <path
        d="M11 11.4c.5-1.2 1.6-2 2.9-2.1"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  )
}

function StethoscopeMiniIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M10.5 7v8a6.5 6.5 0 0 0 13 0V7"
        stroke="#4D98B2"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M8.5 7h4M21.5 7h4"
        stroke="#276383"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M17 21.5v2.8a5.5 5.5 0 0 0 11 0v-4"
        stroke="#4D98B2"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle
        cx="28"
        cy="17.5"
        r="3"
        fill="#E6F6F5"
        stroke="#276383"
        strokeWidth="2.1"
      />
    </svg>
  )
}

function MicroscopeIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M10.5 29h15"
        stroke="#1C4E6F"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M15.5 29v-3.5M12.5 21h9"
        stroke="#367C92"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M21 11.5a7.2 7.2 0 0 1-2.6 13.8"
        stroke="#1C4E6F"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect
        x="15.2"
        y="6.2"
        width="5"
        height="11.5"
        rx="2"
        transform="rotate(28 15.2 6.2)"
        fill="#6EC5C5"
        stroke="#1C4E6F"
        strokeWidth="1.2"
      />
      <circle cx="21" cy="11.5" r="2" fill="#256E8D" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      className={styles.heroTrustIcon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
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

function Hero({
  clinicName = 'YOUR CLINIC NAME',
  phoneDisplay = '+91 00000 00000',
  phoneHref = 'tel:+910000000000',
  whatsappHref = 'https://wa.me/910000000000',
  timings = 'Mon - Sat: 09:00 AM – 08:30 PM',
  address = 'Your Clinic Address, Landmark, City',
  rating = '4.9 Rated • 1,800+ Happy Patients',
}) {
  return (
    <section className={styles.heroWrapper} id="home" aria-label="Clinic Hero">
      <div className={styles.waveTopRight} aria-hidden="true" />
      <div className={styles.waveBottomLeft} aria-hidden="true" />

      <div className={styles.heroMain}>
        <div className={`${styles.heroContainer} ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <h1 className={`${typography.sectionTitle} ${styles.heroTitle}`}>
              Healthy Smiles,
              Trusted Care —
              <br />
              <span>{clinicName}</span>
            </h1>

            <p className={`${typography.sectionSubtitle} ${styles.heroSubtitle}`}>
              State-of-the-art dental care, family medicine, and specialized
              diagnostics in a modern clinical environment. Backed by experienced
              doctors, gentle painless treatments, and same-day digital lab
              reports, we make quality healthcare simple and accessible for
              every age. Direct Call or WhatsApp for quick consultation,
              walk-in guidance, and emergency visits.
            </p>

            <div className={styles.heroActions}>
              <a
                className={`${styles.heroBtn} ${styles.heroBtnCall}`}
                href={phoneHref}
              >
                <PhoneIcon />
                <span>Call Now: {phoneDisplay}</span>
              </a>

              <a
                className={`${styles.heroBtn} ${styles.heroBtnWhatsapp}`}
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>

            <div className={styles.heroHighlightCards}>
              {trustHighlights.map((item) => (
                <div key={item} className={styles.heroHighlightCard}>
                  <span className={styles.heroHighlightIcon}>
                    <CheckIcon />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className={styles.heroInfoGroup}>
              <div className={styles.heroInfoRow}>
                <div className={styles.heroInfoPill}>
                  <span className={styles.heroInfoIcon}>
                    <ClockIcon />
                  </span>
                  <span>{timings}</span>
                </div>
                <div className={styles.heroInfoPill}>
                  <span className={styles.heroInfoIcon}>
                    <MapPinIcon />
                  </span>
                  <span>{address}</span>
                </div>
              </div>
              <div className={styles.heroInfoRow}>
                <div className={styles.heroInfoPill}>
                  <span className={styles.heroInfoIcon}>
                    <StarIcon />
                  </span>
                  <span>{rating}</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroGlow} aria-hidden="true" />

            <img
              src={heroDentalImg}
              alt="3D pastel dental and family healthcare illustration featuring a tooth, stethoscope, shield, clipboard, dental tools, and first-aid kit"
              className={styles.heroIllustration}
            />

            <div
              className={`${styles.heroFloatCard} ${styles.heroFloatDental}`}
            >
              <div className={styles.heroFloatIcon}>
                <DentalIcon />
              </div>
              <div className={styles.heroFloatText}>
                <strong>Complete Dental</strong>
                <span>&amp; Implant Care</span>
              </div>
            </div>

            <div
              className={`${styles.heroFloatCard} ${styles.heroFloatMedicine}`}
            >
              <div className={styles.heroFloatIcon}>
                <StethoscopeMiniIcon />
              </div>
              <div className={styles.heroFloatText}>
                <strong>General Medicine</strong>
                <span>&amp; Health Checkups</span>
              </div>
            </div>

            <div
              className={`${styles.heroFloatCard} ${styles.heroFloatDiagnostics}`}
            >
              <div className={styles.heroFloatIcon}>
                <MicroscopeIcon />
              </div>
              <div className={styles.heroFloatText}>
                <strong>Digital X-Ray &amp;</strong>
                <span>Diagnostics</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
