import { useState } from 'react'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'Home', href: '/', isRoute: true },
  { label: 'Our Services', href: '/services', isRoute: true },
  { label: 'About Us', href: '/about', isRoute: true },
  { label: 'Contact Us', href: '/contact', isRoute: true },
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
        <linearGradient id="toothLeft" x1="8" y1="6" x2="22" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A84B8" />
          <stop offset="100%" stopColor="#1B557E" />
        </linearGradient>
        <linearGradient id="toothRight" x1="18" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#72D9CE" />
          <stop offset="100%" stopColor="#3BB3B0" />
        </linearGradient>
      </defs>
      <path
        d="M14.2 6.5c-4.3 0-7.7 3.2-7.7 7.6 0 4.2 1.9 7.8 3.2 11.4 1 2.7 1.4 7.8 3.6 8.3 1.7.4 2.8-2.6 3.5-5.6.5-2.1 1.5-3.4 3.2-3.4V10.6c-1.8-2.5-3.6-4.1-5.8-4.1Z"
        fill="url(#toothLeft)"
      />
      <path
        d="M25.8 6.5c4.3 0 7.7 3.2 7.7 7.6 0 4.2-1.9 7.8-3.2 11.4-1 2.7-1.4 7.8-3.6 8.3-1.7.4-2.8-2.6-3.5-5.6-.5-2.1-1.5-3.4-3.2-3.4V10.6c1.8-2.5 3.6-4.1 5.8-4.1Z"
        fill="url(#toothRight)"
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

function PhoneIcon() {
  return (
    <svg
      className={styles.ctaIcon}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      className={`${styles.ctaIcon} ${styles.ctaIconWa}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2.6C6.81 2.6 2.6 6.72 2.6 11.8c0 1.63.44 3.21 1.26 4.6L2.6 21.4l5.12-1.22a9.5 9.5 0 0 0 4.28 1c5.19 0 9.4-4.12 9.4-9.2 0-5.08-4.21-9.38-9.4-9.38Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M9.15 8.2c-.2-.46-.4-.47-.6-.48h-.52c-.18 0-.47.07-.72.34-.25.27-.95.92-.95 2.24 0 1.32.97 2.6 1.1 2.78.14.18 1.88 2.98 4.64 4.06 2.3.9 2.77.72 3.27.67.5-.04 1.6-.65 1.83-1.27.22-.63.22-1.16.16-1.27-.07-.12-.25-.18-.52-.32-.27-.13-1.6-.78-1.85-.87-.25-.1-.43-.14-.61.13-.18.27-.7.87-.86 1.05-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.33-.81-.71-1.35-1.59-1.51-1.86-.16-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.6-1.46-.83-1.99Z"
        fill="currentColor"
      />
    </svg>
  )
}

function MenuIcon({ isOpen }) {
  return isOpen ? (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Navbar({
  activePath = '/',
  onNavigate,
  clinicName = 'YOUR CLINIC NAME',
  tagline = 'Dental & Family Healthcare',
  phoneDisplay = '+91 00000 00000',
  phoneHref = 'tel:+910000000000',
  whatsappHref = 'https://wa.me/910000000000',
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = (event, link) => {
    if (link.isRoute && onNavigate) {
      event.preventDefault()
      onNavigate(link.href)
    }
    setMenuOpen(false)
  }

  const handleBrandClick = (event) => {
    if (onNavigate) {
      event.preventDefault()
      onNavigate('/')
    }
    setMenuOpen(false)
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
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

        <nav className={styles.nav} aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = link.isRoute && activePath === link.href
            return (
              <a
                key={link.label}
                href={link.href}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => handleLinkClick(event, link)}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className={styles.actions}>
          <a href={phoneHref} className={styles.callBtn}>
            <PhoneIcon />
            <span>Call Now: {phoneDisplay}</span>
          </a>
          <a
            href={whatsappHref}
            className={styles.whatsappBtn}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon />
            <span>WhatsApp Inquiry</span>
          </a>
        </div>

        <button
          type="button"
          className={styles.menuToggle}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <MenuIcon isOpen={menuOpen} />
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobilePanel}>
          <nav className={styles.mobileNav} aria-label="Mobile navigation">
            {navLinks.map((link) => {
              const isActive = link.isRoute && activePath === link.href
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`${styles.mobileLink} ${isActive ? styles.navLinkActive : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => handleLinkClick(event, link)}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
