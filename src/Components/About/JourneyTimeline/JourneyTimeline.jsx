import typography from '../../../Styles/Typography.module.css'
import styles from './JourneyTimeline.module.css'

const journeySteps = [
  {
    id: '2011',
    year: '2011',
    side: 'left',
    title: 'Foundation & General Medicine',
    description:
      'Established as a modest neighborhood clinic with a single consultant, focused on providing accessible family healthcare.',
    tag: 'Opened First Clinic',
    tagType: 'pin',
    icon: 'clinic',
    arrowDir: 'right',
  },
  {
    id: '2016',
    year: '2016',
    side: 'right',
    title: 'Dental & Pediatrics Wing',
    description:
      'Expanded into specialized dental care, orthodontics, and pediatric family health, adding modern dental operatories.',
    tag: 'Dental & Pediatric Expansion',
    tagType: 'tooth',
    icon: 'dental',
    arrowDir: 'left',
  },
  {
    id: '2021',
    year: '2021',
    side: 'left',
    title: 'Digital Diagnostics & Lab',
    description:
      'Upgraded to low-radiation digital X-rays, in-house rapid diagnostic lab, and instant WhatsApp report delivery.',
    tag: 'Advanced Diagnostics Added',
    tagType: 'microscope',
    icon: 'lab',
    arrowDir: 'right',
  },
  {
    id: 'present',
    year: 'Present Day',
    side: 'right',
    title: '20,000+ Happy Families',
    description:
      'Serving over 20,000+ local families with trusted, paperless healthcare, open 6 days a week with direct support.',
    tag: 'Trusted Community Healthcare',
    tagType: 'star',
    icon: 'community',
    arrowDir: null,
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

function ClinicArt() {
  return (
    <svg viewBox="0 0 132 108" fill="none" aria-hidden="true">
      <rect x="14" y="38" width="80" height="56" rx="5" fill="#DCEFF2" stroke="#538699" strokeWidth="2.2" />
      <rect x="35" y="14" width="38" height="80" rx="4" fill="#B6E1E5" stroke="#538699" strokeWidth="2.2" />
      <path d="M50.5 23h7v7h7v7h-7v7h-7v-7h-7v-7h7v-7Z" fill="#FFFFFF" stroke="#4D899B" strokeWidth="1.6" />
      <rect x="21" y="52" width="8" height="10" rx="1.4" fill="#FFFFFF" stroke="#5E95A6" strokeWidth="1.5" />
      <rect x="21" y="69" width="8" height="10" rx="1.4" fill="#FFFFFF" stroke="#5E95A6" strokeWidth="1.5" />
      <rect x="79" y="52" width="8" height="10" rx="1.4" fill="#FFFFFF" stroke="#5E95A6" strokeWidth="1.5" />
      <rect x="79" y="69" width="8" height="10" rx="1.4" fill="#FFFFFF" stroke="#5E95A6" strokeWidth="1.5" />
      <rect x="47" y="72" width="14" height="22" rx="2.5" fill="#E8F8F8" stroke="#538699" strokeWidth="1.9" />
      <circle cx="96" cy="74" r="22" fill="#BCE9E7" stroke="#4C8E9B" strokeWidth="2.1" />
      <path d="M96 63v22M85 74h22" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

function DentalWingArt() {
  return (
    <svg viewBox="0 0 132 108" fill="none" aria-hidden="true">
      <path
        d="M36 22c-10 0-16.5 7.8-16.5 18.8 0 10.2 4.5 19.2 7.6 28.4 2.4 7.1 3.5 17.5 8.5 18.6 4.1.9 6.8-6.3 8.5-14 1.3-5.4 3.3-8.5 6.6-8.5s5.3 3.1 6.6 8.5c1.7 7.7 4.4 14.9 8.5 14 5-1.1 6.1-11.5 8.5-18.6 3.1-9.2 7.6-18.2 7.6-28.4 0-11-6.5-18.8-16.5-18.8-5.5 0-9.6 2.7-14.4 6.2C45.6 24.7 41.5 22 36 22Z"
        fill="#EAF7F8"
        stroke="#629AA9"
        strokeWidth="2.2"
      />
      <path
        d="M30 38c1.4-3.8 4.8-6.4 8.9-6.9"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        opacity="0.92"
      />
      <circle cx="70" cy="60" r="13" fill="#82D5D0" stroke="#4A919B" strokeWidth="2" />
      <path d="M70 53.5v13M63.5 60h13" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" />
      <path
        d="M86 24c-3.6 0-5.4 5.4-5.4 11 0 12 5.4 21.5 15 21.5s15-9.5 15-21.5c0-5.6-1.8-11-5.4-11"
        stroke="#5E8DA3"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path d="M95.6 56.5v16c0 14.5-8.5 21.5-19 21.5" stroke="#53B4B4" strokeWidth="4" strokeLinecap="round" />
      <circle cx="74" cy="94" r="7" fill="#E3F5F5" stroke="#4D899B" strokeWidth="2" />
    </svg>
  )
}

function LabDiagnosticsArt() {
  return (
    <svg viewBox="0 0 132 108" fill="none" aria-hidden="true">
      <path d="M18 92h42" stroke="#467A8E" strokeWidth="4.8" strokeLinecap="round" />
      <path d="M31 92V81M21 70h30" stroke="#6297AA" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M46 32a20 20 0 0 1-6 39" stroke="#467A8E" strokeWidth="5.2" strokeLinecap="round" />
      <rect
        x="28"
        y="17"
        width="14.5"
        height="32"
        rx="4"
        transform="rotate(24 28 17)"
        fill="#BEE7EB"
        stroke="#467A8E"
        strokeWidth="2.2"
      />
      <circle cx="48" cy="34" r="6" fill="#E2F4F6" stroke="#467A8E" strokeWidth="2" />
      {/* Phone with digital report */}
      <rect x="72" y="24" width="42" height="66" rx="7" fill="#DCEFF2" stroke="#467A8E" strokeWidth="2.3" />
      <rect x="78" y="31" width="30" height="45" rx="3.5" fill="#FFFFFF" stroke="#9AC6D0" strokeWidth="1.5" />
      <path d="M84 40h11l5 5v18H84V40Z" fill="#EBF8F8" stroke="#68AAB6" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="88" y1="50" x2="96" y2="50" stroke="#7BC7CC" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="88" y1="56" x2="95" y2="56" stroke="#BDD6DC" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="93" cy="83" r="2.4" fill="#467A8E" />
    </svg>
  )
}

function CommunityArt() {
  return (
    <svg viewBox="0 0 132 108" fill="none" aria-hidden="true">
      <path
        d="M52 88C48 84 14 63 14 40c0-12 9-21 20.5-21 7 0 13 3.6 17.5 9 4.5-5.4 10.5-9 17.5-9C81 19 90 28 90 40c0 7.5-2.6 14.4-7.2 21"
        fill="#9CE4DD"
        stroke="#4C919B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M24 38c1.2-5.8 5.6-9.6 11-10.2"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
        opacity="0.86"
      />
      {/* First-aid kit */}
      <path d="M74 54v-5a3.5 3.5 0 0 1 3.5-3.5h15A3.5 3.5 0 0 1 96 49v5" stroke="#4C8698" strokeWidth="2.5" />
      <rect x="60" y="54" width="54" height="36" rx="7" fill="#EDF8F9" stroke="#4C8698" strokeWidth="2.2" />
      <path d="M83.5 63h7v6h6v7h-6v6h-7v-6h-6v-7h6v-6Z" fill="#77D2CE" stroke="#3E828E" strokeWidth="1.5" />
      {/* Sparkle stars */}
      <path d="M100 18l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5 2.5-6.5Z" fill="#82D6CC" stroke="#4B8E9B" strokeWidth="1.3" />
      <path d="M116 34l1.6 4.2 4.2 1.6-4.2 1.6-1.6 4.2-1.6-4.2-4.2-1.6 4.2-1.6 1.6-4.2Z" fill="#9CE4DD" stroke="#4B8E9B" strokeWidth="1.2" />
    </svg>
  )
}

function StepArt({ type }) {
  if (type === 'clinic') return <ClinicArt />
  if (type === 'dental') return <DentalWingArt />
  if (type === 'lab') return <LabDiagnosticsArt />
  return <CommunityArt />
}

function TagIcon({ type }) {
  if (type === 'pin') {
    return (
      <svg viewBox="0 0 24 24" fill="#EF5350" aria-hidden="true">
        <path d="M12 2.5a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
      </svg>
    )
  }
  if (type === 'tooth') {
    return (
      <svg viewBox="0 0 24 24" fill="#6F9FAD" aria-hidden="true">
        <path d="M8.5 4.2C6 4.2 4.3 6 4.3 8.6c0 2.5 1.1 4.7 1.9 7 .6 1.7.9 4.2 2.1 4.5 1 .2 1.6-1.5 2-3.4.3-1.2.8-2 1.7-2s1.4.8 1.7 2c.4 1.9 1 3.6 2 3.4 1.2-.3 1.5-2.8 2.1-4.5.8-2.3 1.9-4.5 1.9-7 0-2.6-1.7-4.4-4.2-4.4-1.3 0-2.3.6-3.5 1.5-1.2-.9-2.2-1.5-3.5-1.5Z" />
      </svg>
    )
  }
  if (type === 'microscope') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 20h12M10 20v-3M8 14h6" stroke="#3D6B80" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M14.5 8.5a4.5 4.5 0 0 1-1.5 8.5" stroke="#3D6B80" strokeWidth="1.9" strokeLinecap="round" />
        <rect x="10.2" y="4.2" width="3.4" height="7.5" rx="1.2" transform="rotate(26 10.2 4.2)" fill="#77CFD0" stroke="#3D6B80" strokeWidth="1.4" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="#F4B400" aria-hidden="true">
      <path d="M12 2.8l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.34l-5.7 2.99 1.09-6.34-4.61-4.49 6.37-.93L12 2.8Z" />
    </svg>
  )
}

function CurvedArrow({ direction }) {
  if (!direction) return null
  return (
    <svg
      className={`${styles.curveArrow} ${
        direction === 'right' ? styles.curveArrowRight : styles.curveArrowLeft
      }`}
      viewBox="0 0 36 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={
          direction === 'right'
            ? 'M6 4 C28 18, 28 52, 8 72'
            : 'M30 4 C8 18, 8 52, 28 72'
        }
        stroke="#8EC9C6"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d={
          direction === 'right'
            ? 'M6 62 L8 73 L18 70'
            : 'M30 62 L28 73 L18 70'
        }
        stroke="#8EC9C6"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function JourneyTimeline({ clinicName = 'YOUR CLINIC NAME' }) {
  return (
    <section className={styles.section} aria-label="Our Journey and Milestones">
      <div className={styles.container}>
        <header className={typography.sectionHeader}>
          <div className={typography.sectionEyebrow}>
            <SparkleIcon />
            <span>Our Journey &amp; Milestones</span>
          </div>
          <h2 className={typography.sectionTitle}>From Small Beginnings to Community Trust</h2>
          <p className={typography.sectionSubtitle}>
            How {clinicName} evolved into the neighborhood&apos;s go-to family
            healthcare and dental center.
          </p>
        </header>

        <div className={styles.timeline}>
          <div className={styles.spine} aria-hidden="true" />

          {journeySteps.map((step) => {
            const isLeft = step.side === 'left'
            return (
              <article
                key={step.id}
                className={`${styles.row} ${isLeft ? styles.rowLeft : styles.rowRight}`}
              >
                {/* Center Dot & Delicate Directional Arrow */}
                <div className={styles.spineCol} aria-hidden="true">
                  <span className={styles.nodeDot} />
                  <CurvedArrow direction={step.arrowDir} />
                </div>

                {/* Milestone Card Block */}
                <div className={styles.contentCol}>
                  <div className={styles.artWrap}>
                    <StepArt type={step.icon} />
                  </div>

                  <div className={styles.textBlock}>
                    <div className={styles.yearRow}>
                      <span className={styles.yearBadge}>{step.year}</span>
                      <span className={styles.connector} aria-hidden="true" />
                    </div>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepDesc}>{step.description}</p>
                    <div className={styles.tagPill}>
                      <span className={styles.tagIcon}>
                        <TagIcon type={step.tagType} />
                      </span>
                      <span>{step.tag}</span>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default JourneyTimeline
