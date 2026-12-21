import styles from './Footer.module.css'

const quickLinks = [
  { label: 'Home', href: '/', isRoute: true },
  { label: 'Our Services', href: '/services', isRoute: true },
  { label: 'About Us', href: '/about', isRoute: true },
  { label: 'Privacy Policy', href: '/privacy-policy', isRoute: true },
  { label: 'Terms & Conditions', href: '/terms-conditions', isRoute: true },
]

function ToothLogoIcon() {
  return (
    <svg
      className={styles.logoIcon}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="footerToothLeft" x1="8" y1="6" x2="22" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A84B8" />
          <stop offset="100%" stopColor="#1B557E" />
        </linearGradient>
        <linearGradient id="footerToothRight" x1="18" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#72D9CE" />
          <stop offset="100%" stopColor="#3BB3B0" />
        </linearGradient>
      </defs>
      <path
        d="M14.2 6.5c-4.3 0-7.7 3.2-7.7 7.6 0 4.2 1.9 7.8 3.2 11.4 1 2.7 1.4 7.8 3.6 8.3 1.7.4 2.8-2.6 3.5-5.6.5-2.1 1.5-3.4 3.2-3.4V10.6c-1.8-2.5-3.6-4.1-5.8-4.1Z"
        fill="url(#footerToothLeft)"
      />
      <path
        d="M25.8 6.5c4.3 0 7.7 3.2 7.7 7.6 0 4.2-1.9 7.8-3.2 11.4-1 2.7-1.4 7.8-3.6 8.3-1.7.4-2.8-2.6-3.5-5.6-.5-2.1-1.5-3.4-3.2-3.4V10.6c1.8-2.5 3.6-4.1 5.8-4.1Z"
        fill="url(#footerToothRight)"
      />
      <path
        d="M11.6 11.8c.5-1.5 1.8-2.5 3.4-2.6"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M28.8 11.8c-.4-1.3-1.4-2.2-2.7-2.5"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V6.65c0-1.05.29-1.73 1.76-1.73Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
        fill="currentColor"
      />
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

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5A7.25 7.25 0 0 0 4.75 9.75c0 5.13 6.23 11.12 6.5 11.37a1.1 1.1 0 0 0 1.5 0c.27-.25 6.5-6.24 6.5-11.37A7.25 7.25 0 0 0 12 2.5Zm0 9.95a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z" />
    </svg>
  )
}

function Footer({
  onNavigate,
  clinicName = 'YOUR CLINIC NAME',
  tagline = 'Dental & Family Healthcare',
  phoneDisplay = '+91 00000 00000',
  phoneHref = 'tel:+910000000000',
  whatsappDisplay = '+91 00000 00000',
  whatsappHref = 'https://wa.me/910000000000',
  address = 'Near Main Landmark, Your Clinic Street, City',
}) {
  const handleLinkClick = (event, link) => {
    if (link.isRoute && onNavigate) {
      event.preventDefault()
      onNavigate(link.href)
    }
  }

  const handleBrandClick = (event) => {
    if (onNavigate) {
      event.preventDefault()
      onNavigate('/')
    }
  }

  return (
    <footer className={styles.footer}>
      {/* Dual-layer flowing pastel mint wave */}
      <svg
        className={styles.wave}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,48 C220,2 480,10 720,48 C960,86 1180,96 1440,34 L1440,120 L0,120 Z"
          fill="#C2E6E4"
        />
        <path
          d="M0,66 C230,18 490,22 720,58 C960,96 1190,108 1440,54 L1440,120 L0,120 Z"
          fill="#ECF8F7"
        />
      </svg>

      <div className={styles.surface}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* Brand Column */}
            <div className={styles.brandCol}>
              <a
                href="/"
                className={styles.brand}
                aria-label={clinicName}
                onClick={handleBrandClick}
              >
                <span className={styles.logoMark}>
                  <ToothLogoIcon />
                  <span className={styles.logoCaption}>YOUR LOGO</span>
                </span>
                <span className={styles.brandText}>
                  <span className={styles.clinicName}>{clinicName}</span>
                  <span className={styles.tagline}>{tagline}</span>
                </span>
              </a>

              <p className={styles.description}>
                Trusted neighborhood healthcare providing gentle, high-tech
                dental and family medical care.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className={styles.linksCol}>
              <h2 className={styles.heading}>Quick Links</h2>
              <ul className={styles.linkList}>
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={styles.quickLink}
                      onClick={(event) => handleLinkClick(event, link)}
                    >
                      <span className={styles.bullet} aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us Column */}
            <div className={styles.contactCol}>
              <h2 className={styles.heading}>Contact Us</h2>
              <ul className={styles.contactList}>
                <li className={styles.contactItem}>
                  <span className={`${styles.contactIcon} ${styles.iconTeal}`}>
                    <PhoneIcon />
                  </span>
                  <span>
                    <strong>Phone:</strong>{' '}
                    <a href={phoneHref} className={styles.contactLink}>
                      {phoneDisplay}
                    </a>
                  </span>
                </li>
                <li className={styles.contactItem}>
                  <span className={`${styles.contactIcon} ${styles.iconGreen}`}>
                    <WhatsAppIcon />
                  </span>
                  <span>
                    <strong>WhatsApp:</strong>{' '}
                    <a
                      href={whatsappHref}
                      className={styles.contactLink}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {whatsappDisplay}
                    </a>
                  </span>
                </li>
                <li className={styles.contactItem}>
                  <span className={`${styles.contactIcon} ${styles.iconTeal}`}>
                    <MapPinIcon />
                  </span>
                  <span>
                    <strong>Address:</strong> {address}
                  </span>
                </li>
              </ul>

              <div className={styles.socials}>
                <a
                  href="#facebook"
                  className={`${styles.socialBtn} ${styles.socialFacebook}`}
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="#instagram"
                  className={`${styles.socialBtn} ${styles.socialInstagram}`}
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href={whatsappHref}
                  className={`${styles.socialBtn} ${styles.socialWhatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon />
                </a>
                <a
                  href={phoneHref}
                  className={`${styles.socialBtn} ${styles.socialPhone}`}
                  aria-label="Call Us"
                >
                  <PhoneIcon />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.bottomBar}>
            <p className={styles.copyright}>
              © 2026 {clinicName}. All Rights Reserved. Pure Frontend Template.
            </p>
            <nav className={styles.bottomLinks} aria-label="Footer links">
              {quickLinks.map((link, index) => (
                <span key={link.label} className={styles.bottomLinkItem}>
                  {index > 0 && (
                    <span className={styles.sep} aria-hidden="true">
                      •
                    </span>
                  )}
                  <a
                    href={link.href}
                    className={styles.bottomLink}
                    onClick={(event) => handleLinkClick(event, link)}
                  >
                    {link.label}
                  </a>
                </span>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
