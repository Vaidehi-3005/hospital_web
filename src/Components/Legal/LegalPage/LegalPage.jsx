import typography from '../../../Styles/Typography.module.css'
import styles from './LegalPage.module.css'

function DocumentIcon() {
  return (
    <svg className={styles.badgeIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3.5h6.8L18.5 8.2V19a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z"
        stroke="#238896"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 3.5v4.8h5M8.5 12h7M8.5 15.5h5"
        stroke="#238896"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function LegalPage({
  badge = 'Clinic Policies',
  title,
  subtitle,
  lastUpdated = 'December 2026',
  sections = [],
  clinicName = 'YOUR CLINIC NAME',
  phoneDisplay = '+91 00000 00000',
  phoneHref = 'tel:+910000000000',
  whatsappHref = 'https://wa.me/910000000000',
  address = 'Near Main Landmark, Your Clinic Street, City',
}) {
  return (
    <section className={styles.section} aria-label={title}>
      <div className={styles.bgGlowRight} aria-hidden="true" />
      <div className={styles.bgGlowLeft} aria-hidden="true" />

      <div className={styles.container}>
        <header className={typography.sectionHeader}>
          <div className={typography.sectionEyebrow}>
            <DocumentIcon />
            <span>
              {badge} • {clinicName}
            </span>
          </div>
          <h1 className={typography.sectionTitle}>{title}</h1>
          <p className={typography.sectionSubtitle}>{subtitle}</p>
          <span className={styles.updated}>Last Updated: {lastUpdated}</span>
        </header>

        <div className={styles.contentCard}>
          {sections.map((section, index) => (
            <article key={section.heading} className={styles.block}>
              <h2 className={styles.blockTitle}>
                <span className={styles.blockNum}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{section.heading}</span>
              </h2>
              {section.paragraphs?.map((text) => (
                <p key={text} className={styles.text}>
                  {text}
                </p>
              ))}
              {section.points && (
                <ul className={styles.list}>
                  {section.points.map((point) => (
                    <li key={point} className={styles.listItem}>
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          <div className={styles.contactNote}>
            <h3 className={styles.contactTitle}>Questions About This Policy?</h3>
            <p className={styles.contactText}>
              Reach our front desk at{' '}
              <a href={phoneHref} className={styles.contactLink}>
                {phoneDisplay}
              </a>
              , message us on{' '}
              <a
                href={whatsappHref}
                className={styles.contactLinkWa}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              , or visit us at {address}.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LegalPage
