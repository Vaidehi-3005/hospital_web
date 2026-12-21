import typography from '../../../Styles/Typography.module.css'
import styles from './CorePhilosophy.module.css'

const principles = [
  {
    id: 'empathy',
    title: 'Empathy & Patient-First Care',
    description:
      'Your comfort comes first. We listen attentively, avoid rushed appointments, and create a calm, welcoming treatment experience tailored to each individual.',
    tags: ['Empathetic Treatment', 'No Rushed Consultations'],
    icon: 'heart',
  },
  {
    id: 'painless',
    title: 'Modern, Painless Procedures',
    description:
      'Equipped with the latest digital diagnostic tools, low-radiation X-rays, and advanced dental and medical technology to ensure painless, precise care.',
    tags: ['Digital Diagnostics', 'Minimally Invasive Care'],
    icon: 'shield',
  },
  {
    id: 'honest',
    title: 'Honest & Transparent Guidance',
    description:
      'No hidden costs, unnecessary tests, or surprise charges. We discuss every treatment option and cost with you clearly upfront before proceeding.',
    tags: ['Clear Treatment Plans', 'No Hidden Fees'],
    icon: 'clipboard',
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

function HeartPlusArt() {
  return (
    <svg viewBox="0 0 140 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cpHeart" x1="28" y1="18" x2="96" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D7F7F3" />
          <stop offset="55%" stopColor="#9CE4DE" />
          <stop offset="100%" stopColor="#8CC7E6" />
        </linearGradient>
        <linearGradient id="cpPlus" x1="76" y1="50" x2="118" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECF9FC" />
          <stop offset="100%" stopColor="#B8DDF0" />
        </linearGradient>
      </defs>
      <circle cx="66" cy="60" r="46" fill="rgba(164, 224, 224, 0.2)" />
      <path
        d="M66 96C62 93 26 70 26 44c0-13 10-23 22.5-23 7.6 0 14.3 3.9 17.5 10 3.2-6.1 9.9-10 17.5-10C96 21 106 31 106 44c0 8.5-3.2 16.5-8.6 23.8"
        fill="url(#cpHeart)"
        stroke="#7FB9C9"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M36 42c1.4-6.4 6.2-10.8 12.6-11.4"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
        opacity="0.86"
      />
      <path
        d="M89 54h13v13h13v13h-13v13H89V80H76V67h13V54Z"
        fill="url(#cpPlus)"
        stroke="#8BBCD4"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ShieldStethArt() {
  return (
    <svg viewBox="0 0 140 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cpShield" x1="30" y1="14" x2="90" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFF4F8" />
          <stop offset="56%" stopColor="#9ED4E8" />
          <stop offset="100%" stopColor="#7BB4DA" />
        </linearGradient>
      </defs>
      <circle cx="68" cy="60" r="46" fill="rgba(164, 214, 238, 0.2)" />
      <path
        d="M58 14l36 13.5v28c0 22.5-15.2 39-36 46.5-20.8-7.5-36-24-36-46.5v-28L58 14Z"
        fill="url(#cpShield)"
        stroke="#629BC0"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M58 22l28 10.6v22.2c0 17.8-11.8 30.8-28 36.8-16.2-6-28-19-28-36.8V32.6L58 22Z"
        fill="rgba(255,255,255,0.34)"
        stroke="rgba(255,255,255,0.72)"
        strokeWidth="1.6"
      />
      <path
        d="M30 58h13l6-12 8.5 26 6.8-19 4.5 5H86"
        stroke="#FFFFFF"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stethoscope curving on right */}
      <path
        d="M84 20c-4 0-6 6-6 12 0 13 6 24 17 24s17-11 17-24c0-6-2-12-6-12"
        stroke="#86AABF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path d="M81 20h5M104 20h5" stroke="#4D9FA8" strokeWidth="5.4" strokeLinecap="round" />
      <path
        d="M95 56v24c0 18-13 28-28 24-7-2-11-7-13-13"
        stroke="#5CB7B6"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="52" cy="87" r="8" fill="#E6F6F6" stroke="#538FA0" strokeWidth="2" />
      <circle cx="52" cy="87" r="4" fill="#6AC9C6" />
    </svg>
  )
}

function ClipboardSealArt() {
  return (
    <svg viewBox="0 0 140 120" fill="none" aria-hidden="true">
      <circle cx="70" cy="60" r="46" fill="rgba(164, 224, 224, 0.2)" />
      <rect x="34" y="18" width="60" height="82" rx="9" fill="#DCEFF2" stroke="#6C9EB0" strokeWidth="2.3" />
      <rect x="40" y="25" width="48" height="68" rx="5" fill="#FFFFFF" stroke="#B6D8DF" strokeWidth="1.4" />
      <rect x="52" y="11" width="24" height="14" rx="5" fill="#7AC7CE" stroke="#4D8F9D" strokeWidth="2" />
      <circle cx="64" cy="16" r="2.2" fill="#FFFFFF" />

      <rect x="46" y="34" width="11" height="11" rx="2.5" fill="#EBF8F8" stroke="#68AAB6" strokeWidth="1.6" />
      <path d="M48.5 39.5l2.2 2.2 4.3-4.5" stroke="#2D9699" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="62" y1="39.5" x2="81" y2="39.5" stroke="#BCD6DC" strokeWidth="3.4" strokeLinecap="round" />

      <rect x="46" y="51" width="11" height="11" rx="2.5" fill="#EBF8F8" stroke="#68AAB6" strokeWidth="1.6" />
      <path d="M48.5 56.5l2.2 2.2 4.3-4.5" stroke="#2D9699" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="62" y1="56.5" x2="81" y2="56.5" stroke="#BCD6DC" strokeWidth="3.4" strokeLinecap="round" />

      <rect x="46" y="68" width="11" height="11" rx="2.5" fill="#EBF8F8" stroke="#68AAB6" strokeWidth="1.6" />
      <path d="M48.5 73.5l2.2 2.2 4.3-4.5" stroke="#2D9699" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="62" y1="73.5" x2="77" y2="73.5" stroke="#BCD6DC" strokeWidth="3.4" strokeLinecap="round" />

      {/* Ribbon seal */}
      <path d="M88 86l-5 19 8-4.5 4.5 4.5 1.5-18" fill="#77C3CA" stroke="#4D8B9B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M100 86l5 19-8-4.5-4.5 4.5-1.5-18" fill="#63B4BE" stroke="#4D8B9B" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="94" cy="74" r="16" fill="#A5E2E2" stroke="#4D8B9B" strokeWidth="2" />
      <circle cx="94" cy="74" r="11" fill="#E6F8F8" stroke="#5DA6B2" strokeWidth="1.4" />
      <path d="M94 68.5v11M88.5 74h11" stroke="#2E8E96" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  )
}

function PrincipleArt({ type }) {
  if (type === 'heart') return <HeartPlusArt />
  if (type === 'shield') return <ShieldStethArt />
  return <ClipboardSealArt />
}

function CheckIcon() {
  return (
    <svg className={styles.tagCheck} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

function CorePhilosophy() {
  return (
    <section className={styles.section} aria-label="Our Core Philosophy">
      <div className={styles.container}>
        <header className={typography.sectionHeader}>
          <div className={typography.sectionEyebrow}>
            <SparkleIcon />
            <span>Our Core Philosophy</span>
          </div>
          <h2 className={typography.sectionTitle}>The Principles That Guide Our Care</h2>
          <p className={typography.sectionSubtitle}>
            We believe healthcare should be empathetic, transparent, and
            completely accessible without barriers.
          </p>
        </header>

        <div className={styles.grid}>
          {principles.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.artWrap}>
                <PrincipleArt type={item.icon} />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
              <div className={styles.tagPill}>
                {item.tags.map((tag, idx) => (
                  <span key={tag} className={styles.tagItem}>
                    {idx > 0 && <span className={styles.tagDot}>•</span>}
                    <CheckIcon />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CorePhilosophy
