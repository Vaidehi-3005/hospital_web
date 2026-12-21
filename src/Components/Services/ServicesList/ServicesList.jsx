import { useState } from 'react'
import typography from '../../../Styles/Typography.module.css'
import styles from './ServicesList.module.css'

const categories = [
  { id: 'all', label: 'All', icon: null },
  { id: 'dental', label: 'Dental Care', icon: 'tooth' },
  { id: 'family', label: 'Family Medicine', icon: 'stethoscope' },
  { id: 'diagnostics', label: 'Diagnostics', icon: 'microscope' },
]

const servicesData = [
  {
    id: 'dental-implants',
    category: 'dental',
    title: 'Dental Implants & Complete Care',
    description:
      'State-of-the-art dental implants, aesthetic smile design, and painless restorative dental treatments.',
    inquiry: 'Hello! I would like to inquire about Dental Implants & Complete Care.',
    icon: 'implants',
  },
  {
    id: 'family-medicine',
    category: 'family',
    title: 'Family Medicine & Consultation',
    description:
      'Expert general consultations, chronic disease care, and dedicated treatment for all age groups.',
    inquiry: 'Hello! I would like to inquire about Family Medicine & Consultation.',
    icon: 'stethoscope',
  },
  {
    id: 'preventive-checkups',
    category: 'family',
    title: 'Preventive Health Checkups',
    description:
      'Routine wellness screening, immunization, and personalized family health checkup plans.',
    inquiry: 'Hello! I would like to inquire about Preventive Health Checkups.',
    icon: 'shield',
  },
  {
    id: 'digital-diagnostics',
    category: 'diagnostics',
    title: 'Advanced Digital Diagnostics',
    description:
      'High-precision digital diagnostic imaging, low-radiation dental X-rays, and quick screenings.',
    inquiry: 'Hello! I would like to inquire about Advanced Digital Diagnostics.',
    icon: 'microscope',
  },
  {
    id: 'root-canal',
    category: 'dental',
    title: 'Painless Root Canal & Restorations',
    description:
      'Modern single-sitting root canal treatment, ceramic crowns, and tooth-colored fillings.',
    inquiry:
      'Hello! I would like to inquire about Painless Root Canal & Restorations.',
    icon: 'rootCanal',
  },
  {
    id: 'lab-reports',
    category: 'diagnostics',
    title: 'Rapid Lab Testing & Reports',
    description:
      'Certified in-house laboratory tests with digital reports delivered directly to your WhatsApp.',
    inquiry: 'Hello! I would like to inquire about Rapid Lab Testing & Reports.',
    icon: 'lab',
  },
]

function FilterIcon({ type }) {
  if (type === 'tooth') {
    return (
      <svg className={styles.filterIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8.5 4.2C6 4.2 4.3 6 4.3 8.6c0 2.5 1.1 4.7 1.9 7 .6 1.7.9 4.2 2.1 4.5 1 .2 1.6-1.5 2-3.4.3-1.2.8-2 1.7-2s1.4.8 1.7 2c.4 1.9 1 3.6 2 3.4 1.2-.3 1.5-2.8 2.1-4.5.8-2.3 1.9-4.5 1.9-7 0-2.6-1.7-4.4-4.2-4.4-1.3 0-2.3.6-3.5 1.5-1.2-.9-2.2-1.5-3.5-1.5Z"
          fill="currentColor"
          opacity="0.88"
        />
      </svg>
    )
  }
  if (type === 'stethoscope') {
    return (
      <svg className={styles.filterIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 4v5a4 4 0 0 0 8 0V4M4.5 4h3M12.5 4h3M10 13v2a4 4 0 0 0 8 0v-2.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="18" cy="10.5" r="2" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    )
  }
  return (
    <svg className={styles.filterIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 20h12M10 20v-3M8 14h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14.5 8.5a4.5 4.5 0 0 1-1.5 8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect
        x="10.2"
        y="4.2"
        width="3.4"
        height="7.5"
        rx="1.2"
        transform="rotate(26 10.2 4.2)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg className={styles.waIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24Zm-3.53 4.02c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01Z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg className={styles.bottomPhoneIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  )
}

/* Pastel 3D-style Glassmorphic Service Illustrations */
function ImplantsArt() {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="svcTooth" x1="24" y1="18" x2="78" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E6F5F6" />
          <stop offset="100%" stopColor="#B8DCE2" />
        </linearGradient>
        <linearGradient id="svcPlus" x1="68" y1="54" x2="104" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9CE9DF" />
          <stop offset="100%" stopColor="#58BEB9" />
        </linearGradient>
      </defs>
      <circle cx="56" cy="58" r="40" fill="rgba(164, 224, 224, 0.2)" />
      <ellipse
        cx="58"
        cy="60"
        rx="44"
        ry="15"
        transform="rotate(-14 58 60)"
        stroke="#92CFD4"
        strokeWidth="3.5"
        fill="none"
      />
      <path
        d="M39 24c-11.5 0-19.5 8.8-19.5 21 0 11.4 5.2 21.6 8.8 31.8 2.8 8 4 19.6 9.7 20.8 4.6 1 7.6-7 9.6-15.6 1.5-6 3.7-9.6 7.4-9.6s5.9 3.6 7.4 9.6c2 8.6 5 16.6 9.6 15.6 5.7-1.2 6.9-12.8 9.7-20.8 3.6-10.2 8.8-20.4 8.8-31.8 0-12.2-8-21-19.5-21-6.2 0-10.9 3.1-16 7-5.1-3.9-9.8-7-16-7Z"
        fill="url(#svcTooth)"
        stroke="#7FB3BF"
        strokeWidth="2.2"
      />
      <path
        d="M34 39c1.5-4.4 5.4-7.4 10.2-7.8"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
        opacity="0.9"
      />
      <circle cx="84" cy="70" r="18" fill="url(#svcPlus)" stroke="#62B2B5" strokeWidth="2" />
      <path d="M84 61v18M75 70h18" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" />
    </svg>
  )
}

function StethoscopeArt() {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="svcMetal" x1="20" y1="14" x2="72" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFF5F8" />
          <stop offset="100%" stopColor="#94AEC0" />
        </linearGradient>
        <linearGradient id="svcTube" x1="24" y1="42" x2="88" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9AE1DC" />
          <stop offset="100%" stopColor="#46A6AE" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="38" fill="rgba(164, 224, 224, 0.16)" />
      <path
        d="M30 22c-6 0-8 7-8 14 0 16 8.5 29 22 29s22-13 22-29c0-7-2-14-8-14"
        stroke="url(#svcMetal)"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M27 22h6M55 22h6"
        stroke="#4D9FA8"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M44 65v15c0 16 11.5 24 25.5 24S95 95.5 95 79V64"
        stroke="url(#svcTube)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <circle cx="95" cy="56" r="13" fill="#E3F2F5" stroke="#6B9FB0" strokeWidth="2.5" />
      <circle cx="95" cy="56" r="7.5" fill="#77CFD0" stroke="#4D8F9D" strokeWidth="1.8" />
      <circle cx="95" cy="56" r="3" fill="#FFFFFF" opacity="0.85" />
    </svg>
  )
}

function ShieldArt() {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="svcShield" x1="28" y1="14" x2="94" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DDF4F7" />
          <stop offset="52%" stopColor="#9ED4E8" />
          <stop offset="100%" stopColor="#6FB0D8" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="38" fill="rgba(164, 214, 238, 0.22)" />
      <path
        d="M60 12l39 14.5v30.5c0 24.5-16.5 42.5-39 50.5-22.5-8-39-26-39-50.5V26.5L60 12Z"
        fill="url(#svcShield)"
        stroke="#5A95BD"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M60 21l30.5 11.4v24.4c0 19.6-12.9 33.9-30.5 40.5-17.6-6.6-30.5-20.9-30.5-40.5V32.4L60 21Z"
        fill="rgba(255,255,255,0.34)"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="1.8"
      />
      <path
        d="M28 60h15l6.5-13 9 29 7.5-21 5 5H92"
        stroke="#FFFFFF"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MicroscopeArt() {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="62" cy="60" r="38" fill="rgba(164, 224, 224, 0.16)" />
      {/* Test tube on left */}
      <rect x="20" y="36" width="15" height="58" rx="7.5" fill="#E8F7F8" stroke="#689AA9" strokeWidth="2.2" />
      <rect x="17" y="33" width="21" height="5.5" rx="2.75" fill="#8CCBD0" stroke="#538495" strokeWidth="1.8" />
      <path d="M22 64h11v21a5.5 5.5 0 0 1-11 0V64Z" fill="#7AD3CF" />
      <path d="M22 50h6M22 58h4" stroke="#689AA9" strokeWidth="1.6" strokeLinecap="round" />
      {/* Microscope */}
      <path d="M46 102h48" stroke="#4D7E92" strokeWidth="6" strokeLinecap="round" />
      <path d="M62 102V89M50 78h34" stroke="#6D9EB0" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M78 36a23 23 0 0 1-7.5 44"
        stroke="#4D7E92"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <rect
        x="58"
        y="20"
        width="16"
        height="36"
        rx="4.5"
        transform="rotate(24 58 20)"
        fill="#BEE7EB"
        stroke="#4D7E92"
        strokeWidth="2.5"
      />
      <circle cx="79" cy="39" r="7" fill="#E2F4F6" stroke="#4D7E92" strokeWidth="2.4" />
      <circle cx="79" cy="39" r="2.8" fill="#4BA9AE" />
    </svg>
  )
}

function RootCanalArt() {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="svcRcTooth" x1="56" y1="30" x2="100" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E4F4F5" />
          <stop offset="100%" stopColor="#B6D8DF" />
        </linearGradient>
      </defs>
      <circle cx="64" cy="60" r="38" fill="rgba(164, 224, 224, 0.16)" />
      {/* Mirror tool */}
      <line x1="25" y1="98" x2="36" y2="39" stroke="#79A3B5" strokeWidth="6" strokeLinecap="round" />
      <line x1="24" y1="98" x2="35" y2="39" stroke="#D5E7EE" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="38" cy="28" r="12" fill="#DCECF1" stroke="#6490A3" strokeWidth="2.5" />
      <circle cx="38" cy="28" r="7.5" fill="#C4E6EC" />
      {/* Dental probe */}
      <line x1="42" y1="98" x2="49" y2="43" stroke="#79A3B5" strokeWidth="4.8" strokeLinecap="round" />
      <path d="M49 43l2-14 7-7" stroke="#537E91" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Tooth */}
      <path
        d="M72 38c-9 0-15.2 6.8-15.2 16.4 0 8.9 4 16.8 6.8 24.8 2.2 6.2 3.1 15.2 7.5 16.2 3.6.8 5.9-5.5 7.5-12.2 1.2-4.7 2.9-7.5 5.8-7.5s4.6 2.8 5.8 7.5c1.6 6.7 3.9 13 7.5 12.2 4.4-1 5.3-10 7.5-16.2 2.8-8 6.8-15.9 6.8-24.8 0-9.6-6.2-16.4-15.2-16.4-4.8 0-8.5 2.4-12.4 5.5-3.9-3.1-7.6-5.5-12.4-5.5Z"
        fill="url(#svcRcTooth)"
        stroke="#7FB3BF"
        strokeWidth="2.2"
      />
      <path
        d="M68 50c1.2-3.4 4.2-5.7 7.8-6"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  )
}

function LabArt() {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="58" cy="60" r="38" fill="rgba(164, 224, 224, 0.16)" />
      {/* Clipboard */}
      <rect x="20" y="20" width="58" height="78" rx="9" fill="#DCEFF2" stroke="#6C9EB0" strokeWidth="2.4" />
      <rect x="26" y="27" width="46" height="64" rx="5" fill="#FFFFFF" stroke="#B6D8DF" strokeWidth="1.5" />
      <rect x="37" y="13" width="24" height="14" rx="5" fill="#7AC7CE" stroke="#4D8F9D" strokeWidth="2" />
      <circle cx="49" cy="18" r="2.2" fill="#FFFFFF" />
      {/* Checklist rows */}
      <rect x="32" y="36" width="11" height="11" rx="2.5" fill="#EBF8F8" stroke="#68AAB6" strokeWidth="1.6" />
      <path d="M34.5 41.5l2.2 2.2 4.3-4.5" stroke="#2D9699" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="48" y1="41.5" x2="66" y2="41.5" stroke="#BDD6DC" strokeWidth="3.4" strokeLinecap="round" />

      <rect x="32" y="52" width="11" height="11" rx="2.5" fill="#EBF8F8" stroke="#68AAB6" strokeWidth="1.6" />
      <path d="M34.5 57.5l2.2 2.2 4.3-4.5" stroke="#2D9699" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="48" y1="57.5" x2="66" y2="57.5" stroke="#BDD6DC" strokeWidth="3.4" strokeLinecap="round" />

      <rect x="32" y="68" width="11" height="11" rx="2.5" fill="#EBF8F8" stroke="#68AAB6" strokeWidth="1.6" />
      <path d="M34.5 73.5l2.2 2.2 4.3-4.5" stroke="#2D9699" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="48" y1="73.5" x2="62" y2="73.5" stroke="#BDD6DC" strokeWidth="3.4" strokeLinecap="round" />

      {/* Angled test tube */}
      <g transform="rotate(34 86 74)">
        <rect x="78" y="42" width="16" height="58" rx="8" fill="#EAF8F8" stroke="#5D93A4" strokeWidth="2.2" />
        <rect x="75" y="38" width="22" height="6" rx="3" fill="#82C9CE" stroke="#4D8695" strokeWidth="1.8" />
        <path d="M80 65h12v25a6 6 0 0 1-12 0V65Z" fill="#6FD0CB" />
      </g>
    </svg>
  )
}

function ServiceArt({ type }) {
  switch (type) {
    case 'implants':
      return <ImplantsArt />
    case 'stethoscope':
      return <StethoscopeArt />
    case 'shield':
      return <ShieldArt />
    case 'microscope':
      return <MicroscopeArt />
    case 'rootCanal':
      return <RootCanalArt />
    default:
      return <LabArt />
  }
}

function ServicesList({
  phoneDisplay = '+91 00000 00000',
  phoneHref = 'tel:+910000000000',
  whatsappNumber = '910000000000',
}) {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredServices =
    activeCategory === 'all'
      ? servicesData
      : servicesData.filter((service) => service.category === activeCategory)

  const getWhatsAppUrl = (message) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

  return (
    <section className={styles.section} aria-label="Our Medical and Dental Services">
      <div className={styles.bgGlowRight} aria-hidden="true" />
      <div className={styles.bgGlowLeft} aria-hidden="true" />

      <div className={styles.container}>
        <div className={typography.sectionHeader}>
          <h1 className={typography.sectionTitle}>Our Medical &amp; Dental Services</h1>

          <p className={typography.sectionSubtitle}>
            Comprehensive healthcare, painless dental treatments, and advanced
            digital diagnostics with direct, no-booking WhatsApp inquiries.
          </p>

          <div
            className={styles.filterBar}
            role="tablist"
            aria-label="Filter services by category"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.filterBtn} ${
                    isActive ? styles.filterBtnActive : ''
                  }`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.icon && <FilterIcon type={cat.icon} />}
                  <span>{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className={styles.grid}>
          {filteredServices.map((service) => (
            <article key={service.id} className={styles.card}>
              <div className={styles.artWrap}>
                <ServiceArt type={service.icon} />
              </div>

              <div className={styles.cardBody}>
                <h2 className={styles.cardTitle}>{service.title}</h2>
                <p className={styles.cardDesc}>{service.description}</p>
                {/* <a
                  href={getWhatsAppUrl(service.inquiry)}
                  className={styles.waBtn}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon />
                  <span>Inquire on WhatsApp</span>
                </a> */}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* <div className={styles.bottomStrip}> */}
        {/* <p className={styles.bottomText}>
          Have a specific health or dental query? Connect directly with our
          on-duty team:{' '}
          <a href={phoneHref} className={styles.inlineCall}>
            <PhoneIcon />
            <span>Call {phoneDisplay}</span>
          </a>{' '}
          or{' '}
          <a
            href={getWhatsAppUrl('Hello! I have a health or dental query.')}
            className={styles.inlineWa}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>{' '}
          us anytime.
        </p> */}
      {/* </div> */}
    </section>
  )
}

export default ServicesList
