import typography from '../../../Styles/Typography.module.css'
import styles from './Timeline.module.css'

const milestones = [
  {
    id: 'rooted',
    year: 'Year 2009',
    badge: '15+ Years Care',
    title: 'Rooted in Trust',
    description:
      'Established with a simple vision: trusted neighborhood healthcare with a compassionate touch.',
    position: 'high',
    icon: 'heart',
  },
  {
    id: 'painless',
    title: 'Painless Care First',
    description:
      'Introduced modern, low-stress treatments and specialized gentle pediatric care.',
    position: 'low',
    icon: 'shield',
  },
  {
    id: 'diagnostics',
    title: 'Advanced Diagnostics',
    description:
      'Equipped with in-house digital X-ray and rapid, paperless testing facilities.',
    position: 'high',
    icon: 'microscope',
  },
  {
    id: 'community',
    title: 'Your Community Clinic',
    description:
      '1,800+ families served with on-the-spot WhatsApp & phone consultation support.',
    position: 'low',
    icon: 'community',
  },
]

const pillHighlights = [
  '100% Sterile & Hygienic Setup',
  'Painless Dental & Family Medicine',
  'Digital Reports Direct to WhatsApp',
  'Open Mon-Sat 9 AM – 8:30 PM',
]

function SparkleIcon() {
  return (
    <svg
      className={styles.eyebrowIcon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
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

function HeartCrossIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tlHeartGrad" x1="12" y1="14" x2="46" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9CE8DC" />
          <stop offset="100%" stopColor="#3BB3B8" />
        </linearGradient>
        <linearGradient id="tlPlusGrad" x1="34" y1="30" x2="54" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8F0EE" />
          <stop offset="100%" stopColor="#65C6D4" />
        </linearGradient>
      </defs>
      <path
        d="M31 49.5C29.5 48.3 12 37.2 12 24.4c0-6.2 4.8-10.9 10.6-10.9 3.6 0 6.8 1.9 8.4 4.7 1.6-2.8 4.8-4.7 8.4-4.7 5.8 0 10.6 4.7 10.6 10.9 0 3.2-1.1 6.3-2.9 9.1"
        fill="url(#tlHeartGrad)"
        stroke="#2F7F91"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M17.5 23.2c.6-3.1 3-5.2 6.1-5.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M41.5 31h5v5.5H52v5h-5.5V47h-5v-5.5H36v-5h5.5V31Z"
        fill="url(#tlPlusGrad)"
        stroke="#2F7F91"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ShieldToothIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tlShieldGrad" x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D7F2F5" />
          <stop offset="100%" stopColor="#7DC3D8" />
        </linearGradient>
        <linearGradient id="tlLeafGrad" x1="36" y1="34" x2="54" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8DE5B5" />
          <stop offset="100%" stopColor="#35B37E" />
        </linearGradient>
      </defs>
      <path
        d="M32 10l17 6.5v13.8c0 11.4-7.4 19.8-17 23.2-9.6-3.4-17-11.8-17-23.2V16.5L32 10Z"
        fill="url(#tlShieldGrad)"
        stroke="#367C96"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 15l12.6 4.8v10.2c0 8.5-5.4 14.9-12.6 17.8-7.2-2.9-12.6-9.3-12.6-17.8V19.8L32 15Z"
        fill="rgba(255,255,255,0.45)"
      />
      <path
        d="M27.6 22.8c-3.1 0-5.1 2.4-5.1 5.6 0 3.1 1.4 5.9 2.3 8.6.7 2.2 1.1 5.3 2.6 5.6 1.2.3 2-1.9 2.6-4.2.4-1.6 1-2.5 2-2.5s1.6.9 2 2.5c.6 2.3 1.4 4.5 2.6 4.2 1.5-.3 1.9-3.4 2.6-5.6.9-2.7 2.3-5.5 2.3-8.6 0-3.2-2-5.6-5.1-5.6-1.7 0-2.9.8-4.4 1.9-1.5-1.1-2.7-1.9-4.4-1.9Z"
        fill="#FFFFFF"
        stroke="#367C96"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M52.5 34.5c-5.8.2-10.2 3.1-11.8 8.3-.7 2.3-.5 4.9.5 6.8 2.4.7 5.2.3 7.5-1.1 4.1-2.6 5.7-7.7 3.8-14Z"
        fill="url(#tlLeafGrad)"
        stroke="#277965"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M41.2 49.6c2.6-3.9 6.1-7.4 10.2-10.5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.82"
      />
    </svg>
  )
}

function MicroscopeDeviceIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {/* Microscope */}
      <path d="M13 51h23" stroke="#285873" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M21 51v-6M16 39h15" stroke="#3E7C95" strokeWidth="2.8" strokeLinecap="round" />
      <path
        d="M27.5 18.5a11.5 11.5 0 0 1-3.5 22.4"
        stroke="#285873"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <rect
        x="18.5"
        y="12"
        width="7.8"
        height="17.5"
        rx="2.6"
        transform="rotate(24 18.5 12)"
        fill="#BEE8EC"
        stroke="#285873"
        strokeWidth="1.9"
      />
      <circle cx="28" cy="20" r="3.4" fill="#E3F5F7" stroke="#285873" strokeWidth="1.8" />
      <path d="M15 35h13" stroke="#285873" strokeWidth="2.4" strokeLinecap="round" />
      {/* Digital X-ray reader */}
      <rect
        x="38"
        y="17"
        width="13.5"
        height="21"
        rx="3"
        fill="#E5F5F7"
        stroke="#285873"
        strokeWidth="1.9"
      />
      <rect
        x="40.8"
        y="20.5"
        width="7.9"
        height="9.2"
        rx="1.5"
        fill="#B6E3E8"
        stroke="#3E7C95"
        strokeWidth="1.3"
      />
      <path
        d="M43 23.2c0 1.3.4 2.4.7 3.4M46.5 23.2c0 1.3-.4 2.4-.7 3.4"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M44.7 38v7.5a2.5 2.5 0 0 1-5 0" stroke="#285873" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="42.4" y="38" width="4.6" height="8" rx="2" fill="#8ED3D8" stroke="#285873" strokeWidth="1.6" />
      <circle cx="44.7" cy="33.5" r="1.4" fill="#2E9D99" />
    </svg>
  )
}

function CommunityClinicIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tlKitGrad" x1="12" y1="20" x2="46" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFFAFA" />
          <stop offset="100%" stopColor="#C2E6EA" />
        </linearGradient>
        <linearGradient id="tlPhoneGrad" x1="36" y1="30" x2="54" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#65E69C" />
          <stop offset="100%" stopColor="#25BE6A" />
        </linearGradient>
      </defs>
      <path
        d="M23 22v-3.5a3.5 3.5 0 0 1 3.5-3.5h8a3.5 3.5 0 0 1 3.5 3.5V22"
        stroke="#367C96"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect
        x="11"
        y="22"
        width="36"
        height="27"
        rx="5"
        fill="url(#tlKitGrad)"
        stroke="#367C96"
        strokeWidth="2"
      />
      <path d="M11 31h36" stroke="#7EB8C6" strokeWidth="1.5" opacity="0.7" />
      <path
        d="M26.2 29.5h5.6v4.7h4.7v5.6h-4.7v4.7h-5.6v-4.7h-4.7v-5.6h4.7v-4.7Z"
        fill="#7AD3CE"
        stroke="#2E7B8A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M41.3 40.3a17.2 17.2 0 0 0 6.2 6.2l2.1-2.1a1.2 1.2 0 0 1 1.2-.28c1.3.42 2.7.65 4.1.65a1.2 1.2 0 0 1 1.2 1.2v3.8a1.2 1.2 0 0 1-1.2 1.2C44.5 51 36.8 43.3 36.8 33.7a1.2 1.2 0 0 1 1.2-1.2h3.8a1.2 1.2 0 0 1 1.2 1.2c0 1.4.23 2.8.65 4.1a1.2 1.2 0 0 1-.28 1.2l-2.07 1.3Z"
        fill="url(#tlPhoneGrad)"
        stroke="#1C8C4E"
        strokeWidth="1.6"
        strokeLinejoin="round"
        transform="translate(-4 -1) scale(0.96)"
      />
    </svg>
  )
}

function MilestoneIcon({ type }) {
  switch (type) {
    case 'heart':
      return <HeartCrossIcon />
    case 'shield':
      return <ShieldToothIcon />
    case 'microscope':
      return <MicroscopeDeviceIcon />
    default:
      return <CommunityClinicIcon />
  }
}

function CheckBadgeIcon() {
  return (
    <svg
      className={styles.checkIcon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#238896" />
      <path
        d="M8.1 12.2l2.6 2.6 5.2-5.3"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Timeline({ clinicName = 'YOUR CLINIC NAME' }) {
  return (
    <section className={styles.section} aria-label="Our Journey Timeline">
      <div className={styles.container}>
        <div className={typography.sectionHeader}>
          <div className={typography.sectionEyebrow}>
            <SparkleIcon />
            <span>Our Journey • {clinicName}</span>
          </div>

          <h2 className={typography.sectionTitle}>Care That Feels Like Family</h2>

          <p className={typography.sectionSubtitle}>
            For over 15 years, {clinicName} has broken away from traditional
            sterile healthcare. We believe medical care should be gentle, warm,
            transparent, and completely unhurried.
          </p>
        </div>

        <div className={styles.timelineWrap}>
          {/* Smooth wavy connector path across desktop nodes */}
          <svg
            className={styles.waveLine}
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 150 56 C 245 56, 305 124, 450 124 C 585 124, 615 44, 750 44 C 890 44, 935 126, 1050 126"
              fill="none"
              stroke="rgba(128, 198, 200, 0.42)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 150 56 C 245 56, 305 124, 450 124 C 585 124, 615 44, 750 44 C 890 44, 935 126, 1050 126"
              fill="none"
              stroke="#B2DEE0"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          <div className={styles.grid}>
            {milestones.map((item) => (
              <article
                key={item.id}
                className={`${styles.item} ${
                  item.position === 'low' ? styles.itemLow : styles.itemHigh
                }`}
              >
                <div className={styles.nodeWrap}>
                  {item.badge && (
                    <span className={styles.nodeBadge}>{item.badge}</span>
                  )}
                  <div className={styles.nodeCircle}>
                    <div className={styles.nodeInner}>
                      <MilestoneIcon type={item.icon} />
                    </div>
                  </div>
                </div>

                {item.year && <span className={styles.year}>{item.year}</span>}
                <h2 className={styles.itemTitle}>{item.title}</h2>
                <p className={styles.itemDesc}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.pillsWrap}>
          <div className={styles.pillsRow}>
            {pillHighlights.map((text) => (
              <div key={text} className={styles.featurePill}>
                <CheckBadgeIcon />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timeline
