import doctor1Img from '../../../assets/doctor-1.jpg'
import doctor2Img from '../../../assets/doctor-2.jpg'
import doctor3Img from '../../../assets/doctor-3.jpg'
import typography from '../../../Styles/Typography.module.css'
import styles from './DoctorsTeam.module.css'

const doctors = [
  {
    id: 'physician',
    name: 'Dr. Doctor Name',
    qualification: 'MBBS, MD • Senior Family Physician',
    experience: '15+ Years Experience • General Medicine & Diabetes Care',
    rating: '4.9 (800+ Reviews)',
    image: doctor1Img,
    alt: 'Senior family physician portrait',
  },
  {
    id: 'dental',
    name: 'Dr. Doctor Name',
    qualification: 'BDS, MDS • Senior Dental Surgeon',
    experience: '12+ Years Experience • Implants & Painless Root Canal',
    rating: '4.9 (1,000+ Reviews)',
    image: doctor2Img,
    alt: 'Senior dental surgeon portrait',
  },
  {
    id: 'pediatric',
    name: 'Dr. Doctor Name',
    qualification: 'MBBS, DCH • Pediatric & Child Specialist',
    experience: '10+ Years Experience • Newborn & Child Healthcare',
    rating: '4.9 (650+ Reviews)',
    image: doctor3Img,
    alt: 'Pediatric and child specialist portrait',
  },
]

function BadgeIcon() {
  return (
    <svg className={styles.eyebrowIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8.5" r="3.4" fill="#35859B" />
      <path d="M5.5 19c.7-3.4 3.2-5.2 6.5-5.2s5.8 1.8 6.5 5.2" stroke="#35859B" strokeWidth="2" strokeLinecap="round" />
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

function DoctorsTeam({
  phoneDisplay = '+91 00000 00000',
  phoneHref = 'tel:+910000000000',
  whatsappHref = 'https://wa.me/910000000000',
}) {
  return (
    <section className={styles.section} aria-label="Meet Our Specialist Doctors">
      <div className={styles.container}>
        <header className={typography.sectionHeader}>
          <div className={typography.sectionEyebrow}>
            <BadgeIcon />
            <span>Expert Doctors &amp; Consultants • Dedicated Care</span>
          </div>
          <h2 className={typography.sectionTitle}>Meet Our Specialist Doctors</h2>
          <p className={typography.sectionSubtitle}>
            Experienced medical and dental professionals committed to gentle,
            personalized care for your family.
          </p>
        </header>

        <div className={styles.grid}>
          {doctors.map((doc) => (
            <article key={doc.id} className={styles.card}>
              <div className={styles.photoWrap}>
                <img src={doc.image} alt={doc.alt} className={styles.photo} />
                <span className={styles.ratingBadge}>
                  <StarIcon />
                  <span>{doc.rating}</span>
                </span>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.docName}>{doc.name}</h3>
                <p className={styles.qualification}>{doc.qualification}</p>
                <p className={styles.experience}>{doc.experience}</p>

                <div className={styles.actions}>
                  <a href={phoneHref} className={styles.callBtn}>
                    <PhoneIcon />
                    <span>Call: {phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    className={styles.waBtn}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DoctorsTeam
