import facilityImg from '../../../Assets/about-facility.jpg'
import typography from '../../../Styles/Typography.module.css'
import styles from './Facilities.module.css'

const features = [
  {
    id: 'sterile',
    title: '100% Sterile & Autoclaved Setup',
    description:
      'Rigorous multi-stage sterilization and autoclave protocols for all dental and medical equipment, ensuring zero infection risk.',
    icon: 'autoclave',
  },
  {
    id: 'xray',
    title: 'Low-Radiation Digital Diagnostics',
    description:
      'Advanced digital dental X-rays and rapid in-house testing equipment for instant, precise diagnostics with minimal exposure.',
    icon: 'xray',
  },
  {
    id: 'reports',
    title: 'Paperless Reports via WhatsApp',
    description:
      'Your prescriptions, digital test reports, and treatment plans are securely sent directly to your WhatsApp for easy access.',
    icon: 'reports',
  },
]

function BuildingBadgeIcon() {
  return (
    <svg className={styles.eyebrowIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="6" width="16" height="14" rx="2" fill="#DCEFF2" stroke="#367C96" strokeWidth="1.6" />
      <path d="M12 9v6M9 12h6" stroke="#238896" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

function AutoclaveArt() {
  return (
    <svg viewBox="0 0 84 84" fill="none" aria-hidden="true">
      <rect x="24" y="34" width="44" height="36" rx="6" fill="#E3F2F5" stroke="#538699" strokeWidth="2.1" />
      <circle cx="46" cy="52" r="12" fill="#C4E5EB" stroke="#4D8094" strokeWidth="1.9" />
      <circle cx="46" cy="52" r="6" fill="#FFFFFF" stroke="#5E95A6" strokeWidth="1.6" />
      <rect x="30" y="39" width="8" height="4" rx="1.5" fill="#7AC7CE" />
      <circle cx="60" cy="41" r="2" fill="#32A89C" />
      {/* Shield overlapping top-left */}
      <path
        d="M27 12l16 6v12.5c0 10-6.8 17.5-16 21-9.2-3.5-16-11-16-21V18l16-6Z"
        fill="#CFEFF0"
        stroke="#498E9B"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M27 21v14M20 28h14" stroke="#268F91" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

function XrayArt() {
  return (
    <svg viewBox="0 0 84 84" fill="none" aria-hidden="true">
      <path d="M18 70h44" stroke="#5A899D" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M36 70V22c0-4 3-7 7-7h22" stroke="#6E9BAE" strokeWidth="3.8" strokeLinecap="round" />
      <rect x="40" y="42" width="28" height="10" rx="3" fill="#B7DDE6" stroke="#4E8296" strokeWidth="1.9" />
      <rect x="49" y="20" width="22" height="18" rx="3" fill="#E8F6F8" stroke="#4E8296" strokeWidth="1.9" />
      <path
        d="M56.5 24c-2.2 0-3.6 1.7-3.6 4 0 2.2 1 4.2 1.6 6.2.5 1.4.8 3.2 1.9 3.4 1 .2 1.5-1.3 1.9-2.8.3-1.1.7-1.7 1.4-1.7s1.1.6 1.4 1.7c.4 1.5.9 3 1.9 2.8 1.1-.2 1.4-2 1.9-3.4.6-2 1.6-4 1.6-6.2 0-2.3-1.4-4-3.6-4-1.2 0-2.1.6-3.2 1.4-1.1-.8-2-1.4-3.2-1.4Z"
        fill="#7CC7D1"
      />
      <rect x="16" y="18" width="16" height="44" rx="4" fill="#DCEEF2" stroke="#56889B" strokeWidth="2" />
      <circle cx="24" cy="27" r="2.5" fill="#7AC7CE" />
    </svg>
  )
}

function ReportsArt() {
  return (
    <svg viewBox="0 0 84 84" fill="none" aria-hidden="true">
      {/* Cloud */}
      <path
        d="M44 28a9 9 0 0 1 17-3 7 7 0 0 1 1 14H45a6 6 0 0 1-1-11Z"
        fill="#DCF3F5"
        stroke="#5798A6"
        strokeWidth="1.8"
      />
      {/* Phone */}
      <rect x="18" y="16" width="34" height="54" rx="6" fill="#DCEFF2" stroke="#4D7E92" strokeWidth="2.1" />
      <rect x="22" y="22" width="26" height="40" rx="3" fill="#FFFFFF" stroke="#B6D8DF" strokeWidth="1.3" />
      <circle cx="35" cy="40" r="9" fill="#DCF6E9" stroke="#2FA86E" strokeWidth="1.8" />
      <path d="M31 40l2.8 2.8 5.4-5.5" stroke="#249E63" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="35" cy="66" r="1.8" fill="#4D7E92" />
      {/* Mini report card */}
      <rect x="44" y="42" width="26" height="28" rx="4" fill="#EFFAFA" stroke="#5798A6" strokeWidth="1.8" />
      <line x1="49" y1="50" x2="64" y2="50" stroke="#7BC7CC" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="49" y1="56" x2="62" y2="56" stroke="#B4D7DD" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="49" y1="62" x2="58" y2="62" stroke="#B4D7DD" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function FeatureArt({ type }) {
  if (type === 'autoclave') return <AutoclaveArt />
  if (type === 'xray') return <XrayArt />
  return <ReportsArt />
}

function CheckIcon() {
  return (
    <svg className={styles.checkIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

function Facilities() {
  return (
    <section className={styles.section} aria-label="Our Facilities and Technology">
      <div className={styles.container}>
        <header className={typography.sectionHeader}>
          <div className={typography.sectionEyebrow}>
            <BuildingBadgeIcon />
            <span>Modern Clinical Infrastructure • Safe &amp; Sterile</span>
          </div>
          <h2 className={typography.sectionTitle}>Our Facilities &amp; Advanced Technology</h2>
          <p className={typography.sectionSubtitle}>
            We invest in state-of-the-art diagnostic and treatment technology to
            ensure precise, painless, and completely hygienic healthcare.
          </p>
        </header>

        <div className={styles.grid}>
          {/* Left Photo Blob */}
          <div className={styles.photoWrap}>
            <div className={styles.blobBack} aria-hidden="true" />
            <div className={styles.photoFrame}>
              <img
                src={facilityImg}
                alt="Modern bright clinic reception area with marble desk, fluted wood wall, and glass consultation rooms"
                className={styles.photo}
              />
            </div>

            <div className={`${styles.photoBadge} ${styles.badgeTop}`}>
              <CheckIcon />
              <span>100% Sanitized Daily</span>
            </div>

            <div className={`${styles.photoBadge} ${styles.badgeBottomLeft}`}>
              <CheckIcon />
              <span>Comfortable Patient Waiting Area</span>
            </div>

            <div className={`${styles.photoBadge} ${styles.badgeBottomRight}`}>
              <CheckIcon />
              <span>Safe Ground-Floor Entrance</span>
            </div>
          </div>

          {/* Right Feature List */}
          <div className={styles.features}>
            {features.map((item) => (
              <article key={item.id} className={styles.featureItem}>
                <div className={styles.featureArt}>
                  <FeatureArt type={item.icon} />
                </div>
                <div className={styles.featureBody}>
                  <h3 className={styles.featureTitle}>{item.title}</h3>
                  <p className={styles.featureDesc}>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Facilities
