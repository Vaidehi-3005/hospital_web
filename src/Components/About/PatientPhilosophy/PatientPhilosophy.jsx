import philosophyImg from '../../../assets/patient-philosophy-3d.png'
import consult from '../../../assets/about-doctor-consultation.jpg'
import typography from '../../../Styles/Typography.module.css'
import styles from './PatientPhilosophy.module.css'

const pillars = [
  {
    id: 'unhurried',
    title: 'Completely Unhurried',
    description:
      'We never rush your appointments. Our doctors take the time to truly listen, explain diagnoses, and answer every question until you feel completely at ease.',
    pill: '30+ Min Consultations',
    icon: 'clock',
  },
  {
    id: 'painless',
    title: 'Painless & Gentle Approach',
    description:
      'Specialized low-stress treatments designed specifically for nervous patients, frightened children, and elderly family members.',
    pill: 'Low-Stress Pediatric & Senior Care',
    icon: 'toothShield',
  },
  {
    id: 'honest',
    title: 'Honest & Transparent Care',
    description:
      'No unnecessary tests, no surprise charges, and no hidden fees. Just candid, upfront treatment plans discussed with you beforehand.',
    pill: 'Clear & Fair Treatment Plans',
    icon: 'book',
  },
  {
    id: 'human',
    title: 'Direct Human Connection',
    description:
      'Skip automated phone menus and tedious booking portals. Call or WhatsApp our clinic desk directly to talk to a real person instantly.',
    pill: 'Direct Call & WhatsApp Line',
    icon: 'phoneChat',
  },
]

function SparkleIcon() {
  return (
    <svg className={styles.eyebrowIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 3.5l1.5 4.4L17 9.5l-4.5 1.5L11 15.5l-1.5-4.5L5 9.5l4.5-1.6L11 3.5Z"
        fill="#2E9D99"
      />
      <path
        d="M18.2 14l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1Z"
        fill="#1F6D8A"
      />
    </svg>
  )
}

function ClockHeartIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="30" cy="30" r="21" fill="#DCEFF2" stroke="#4D7E92" strokeWidth="2.4" />
      <circle cx="30" cy="30" r="15.5" fill="#F6FCFC" stroke="#9FCAD2" strokeWidth="1.4" />
      <path d="M30 19.5V30l7 5" stroke="#366B80" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="30" cy="30" r="2.2" fill="#366B80" />
      <path
        d="M46 53c-1.5-1.1-10.5-6.9-10.5-13.2 0-3.3 2.5-5.8 5.6-5.8 1.9 0 3.7 1 4.9 2.6 1.2-1.6 3-2.6 4.9-2.6 3.1 0 5.6 2.5 5.6 5.8 0 6.3-9 12.1-10.5 13.2Z"
        fill="#7AD6CB"
        stroke="#367C86"
        strokeWidth="1.9"
      />
    </svg>
  )
}

function ToothShieldIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M20.5 14c-6.8 0-11 5.2-11 12.4 0 6.8 3 12.8 5 18.8 1.6 4.7 2.3 11.4 5.5 12.1 2.7.6 4.5-4.1 5.6-9.1.9-3.6 2.2-5.6 4.4-5.6s3.5 2 4.4 5.6c1.1 5 2.9 9.7 5.6 9.1 3.2-.7 3.9-7.4 5.5-12.1 2-6 5-12 5-18.8 0-7.2-4.2-12.4-11-12.4-3.7 0-6.3 1.7-9.5 4.2-3.2-2.5-5.8-4.2-9.5-4.2Z"
        fill="#ECF7F8"
        stroke="#528496"
        strokeWidth="2.1"
      />
      <path d="M17.5 24c.9-2.5 3-4.2 5.6-4.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
      <path
        d="M46 29l11 4v8.2c0 6.9-4.6 12-11 14.3-6.4-2.3-11-7.4-11-14.3V33l11-4Z"
        fill="#8EDCD5"
        stroke="#3D828C"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M46 36.5v10M41 41.5h10" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

function OpenBookIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M8 18c8-2.5 17-1.5 24 4v29c-7-5-16-5.5-24-3.5V18Z"
        fill="#E5F4F6"
        stroke="#4D7E92"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M56 18c-8-2.5-17-1.5-24 4v29c7-5 16-5.5 24-3.5V18Z"
        fill="#F4FBFC"
        stroke="#4D7E92"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path d="M14 27h11M14 33h11M14 39h8M39 27h11M39 33h11" stroke="#8EBCC7" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="46" cy="44" r="9.5" fill="#92DFD7" stroke="#3D828C" strokeWidth="1.8" />
      <path d="M42.2 44.2l2.6 2.6 5-5.2" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PhoneChatIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="20" y="10" width="26" height="44" rx="5.5" fill="#E3F3F5" stroke="#4D7E92" strokeWidth="2.2" />
      <rect x="24" y="16" width="18" height="30" rx="2.5" fill="#FFFFFF" stroke="#B6D8DF" strokeWidth="1.3" />
      <circle cx="33" cy="50" r="1.8" fill="#4D7E92" />
      {/* Chat bubble */}
      <rect x="34" y="18" width="22" height="16" rx="4" fill="#82D5CE" stroke="#3D828C" strokeWidth="1.8" />
      <path d="M39 24h12M39 28.5h8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      {/* Handset */}
      <path
        d="M15.6 33.4a16 16 0 0 0 6.2 6.2l2-2a1.1 1.1 0 0 1 1.1-.26c1.2.4 2.5.62 3.8.62a1.1 1.1 0 0 1 1.1 1.1v3.5a1.1 1.1 0 0 1-1.1 1.1C19 43.66 11.4 36.06 11.4 26.4a1.1 1.1 0 0 1 1.1-1.1H16a1.1 1.1 0 0 1 1.1 1.1c0 1.3.22 2.6.62 3.8a1.1 1.1 0 0 1-.26 1.1l-1.86 2.1Z"
        fill="#A4D8DF"
        stroke="#3D7888"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PillarIcon({ type }) {
  if (type === 'clock') return <ClockHeartIcon />
  if (type === 'toothShield') return <ToothShieldIcon />
  if (type === 'book') return <OpenBookIcon />
  return <PhoneChatIcon />
}

function CheckIcon() {
  return (
    <svg className={styles.checkIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.6l4.6 4.6L19 7.8"
        stroke="#27968B"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PeopleBadgeIcon() {
  return (
    <svg className={styles.peopleIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="8" cy="9" r="3" fill="#5D8EB6" />
      <path d="M3 18.2c.6-2.7 2.4-4.2 5-4.2s4.4 1.5 5 4.2" fill="#9BC3DF" />
      <circle cx="16.2" cy="8.5" r="2.8" fill="#E39D6F" />
      <path d="M12.6 18.2c.5-2.6 1.8-4 3.8-4 2.2 0 3.7 1.4 4.2 4" fill="#F2C6A6" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg className={styles.starIcon} viewBox="0 0 24 24" fill="#F4B400" aria-hidden="true">
      <path d="M12 2.8l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.34l-5.7 2.99 1.09-6.34-4.61-4.49 6.37-.93L12 2.8Z" />
    </svg>
  )
}

function PatientPhilosophy() {
  return (
    <section className={styles.section} aria-label="Our Patient Philosophy">
      <div className={styles.container}>
        <header className={typography.sectionHeader}>
          <div className={typography.sectionEyebrow}>
            <SparkleIcon />
            <span>Our Patient Philosophy</span>
          </div>
          <h2 className={typography.sectionTitle}>Care That Feels Like Family</h2>
          <p className={typography.sectionSubtitle}>
            Medical care shouldn&apos;t feel cold, rushed, or sterile. We treat
            every patient with the warmth, patience, and direct honesty we would
            show our own family members.
          </p>
        </header>

        <div className={styles.layout}>
          {/* Left Blended 3D Visual (NO WhatsApp/Call card below!) */}
          <div className={styles.visualCol}>
            <div className={styles.glow} aria-hidden="true" />
            <img
              // src={philosophyImg}
              src={consult}
              alt="3D pastel glassmorphic heart with medical cross, tooth, leaves, stethoscope, and caring hand"
              className={styles.illustration}
            />
{/* 
            <div className={`${styles.floatBadge} ${styles.badgeMidLeft}`}>
              <CheckIcon />
              <span>
                Unhurried &amp;
                <br />
                Empathetic Care
              </span>
            </div>

            <div className={`${styles.floatBadge} ${styles.badgeMidRight}`}>
              <PeopleBadgeIcon />
              <span>
                Treating 3 Generations
                <br />
                of Local Families
              </span>
            </div>

            <div className={`${styles.floatBadge} ${styles.badgeBottomLeft}`}>
              <CheckIcon />
              <span className={styles.ratingInline}>
                4.9
                <StarIcon />
                Family Rated
              </span>
            </div> */}
          </div>

          {/* Right 2x2 Feature Grid */}
          <div className={styles.pillarsGrid}>
            {pillars.map((item) => (
              <article key={item.id} className={styles.pillar}>
                <div className={styles.pillarIcon}>
                  <PillarIcon type={item.icon} />
                </div>
                <h3 className={styles.pillarTitle}>{item.title}</h3>
                <p className={styles.pillarDesc}>{item.description}</p>
                <span className={styles.pillarPill}>
                  <CheckIcon />
                  <span>{item.pill}</span>
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PatientPhilosophy
