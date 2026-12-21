import aboutClinicImg from '../../../assets/about-clinic-3d.png'
import styles from './AboutHero.module.css'

function PhoneIcon() {
  return (
    <svg className={styles.btnIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg className={`${styles.btnIcon} ${styles.btnIconWa}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24Zm-3.53 4.02c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01Z" />
    </svg>
  )
}

function AwardIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="9.2" r="5.5" fill="#238896" opacity="0.16" stroke="#238896" strokeWidth="1.9" />
      <path d="M9.5 9.2l1.7 1.7 3.3-3.4" stroke="#238896" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 14l-1.5 6.5L12 18l4.5 2.5L15 14" stroke="#238896" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  )
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9.2" cy="8.5" r="3" fill="#238896" />
      <path d="M3.8 18c.6-3 2.8-4.7 5.4-4.7s4.8 1.7 5.4 4.7" stroke="#238896" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="16.2" cy="9.2" r="2.3" fill="#5CB7B6" />
      <path d="M16.2 13.7c2 0 3.6 1.3 4.1 3.7" stroke="#5CB7B6" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="#238896" aria-hidden="true">
      <path d="M12 2.8l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.34l-5.7 2.99 1.09-6.34-4.61-4.49 6.37-.93L12 2.8Z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className={styles.floatCheck} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.6l4.6 4.6L19 7.8"
        stroke="#27968B"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function AboutHero({
  clinicName = 'YOUR CLINIC NAME',
  phoneDisplay = '+91 00000 00000',
  phoneHref = 'tel:+910000000000',
  whatsappHref = 'https://wa.me/910000000000',
}) {
  return (
    <section className={styles.section} aria-label="About Our Clinic">
      <div className={styles.bgGlowRight} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left Content */}
          <div className={styles.content}>
            <h1 className={styles.title}>
              Caring for Families,
              <br />
              Trusted for Generations —
              <br />
              <span>About {clinicName}</span>
            </h1>

            <p className={styles.subtitle}>
              Founded with a simple vision: to provide high-tech, gentle, and
              transparent medical and dental healthcare to our community. No
              complex processes, just honest care.
            </p>

            <div className={styles.actions}>
              <a href={phoneHref} className={`${styles.btn} ${styles.callBtn}`}>
                <PhoneIcon />
                <span>Call Desk: {phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                className={`${styles.btn} ${styles.whatsappBtn}`}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>

            <div className={styles.statsRow}>
              <div className={styles.statItem}>
                <span className={styles.statIcon}>
                  <AwardIcon />
                </span>
                <span className={styles.statText}>
                  <strong>15+ Years</strong>
                  <small>Experience</small>
                </span>
              </div>

              <div className={styles.statItem}>
                <span className={styles.statIcon}>
                  <PeopleIcon />
                </span>
                <span className={styles.statText}>
                  <strong>20,000+</strong>
                  <small>Smiling Patients</small>
                </span>
              </div>

              <div className={styles.statItem}>
                <span className={styles.statIcon}>
                  <StarIcon />
                </span>
                <span className={styles.statText}>
                  <strong>4.9★ Google Rating</strong>
                  <small>(1,800+ Reviews)</small>
                </span>
              </div>
            </div>
          </div>

          {/* Right Blended 3D Clinic Illustration */}
          <div className={styles.visual}>
            <div className={styles.glow} aria-hidden="true" />
            <img
              src={aboutClinicImg}
              alt="Isometric 3D glassmorphic clinic building with tooth, clipboard, stethoscope, and first-aid kit"
              className={styles.illustration}
            />

            <div className={`${styles.floatPill} ${styles.pillTop}`}>
              <CheckIcon />
              <span>
                100% Certified
                <br />
                Healthcare
              </span>
            </div>

            <div className={`${styles.floatPill} ${styles.pillMid}`}>
              <CheckIcon />
              <span>Sterilized &amp; Hygienic</span>
            </div>

            <div className={`${styles.floatPill} ${styles.pillBottom}`}>
              <CheckIcon />
              <span>Patient-First Philosophy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutHero
