import { useEffect, useState } from 'react'
import facilityImg from '../../../assets/about-facility.jpg'
import dentalRoomImg from '../../../assets/gallery-dental-room.jpg'
import labImg from '../../../assets/gallery-lab.jpg'
import consultationImg from '../../../assets/about-doctor-consultation.jpg'
import doctor1Img from '../../../assets/doctor-1.jpg'
import doctor2Img from '../../../assets/doctor-2.jpg'
import typography from '../../../Styles/Typography.module.css'
import styles from './Gallery.module.css'

const galleryItems = [
  {
    id: 'reception',
    image: facilityImg,
    alt: 'Clinic reception and waiting area',
    cropTop: false,
  },
  {
    id: 'dental-room',
    image: dentalRoomImg,
    alt: 'Dental treatment room',
    cropTop: false,
  },
  {
    id: 'diagnostics-lab',
    image: labImg,
    alt: 'Diagnostic laboratory',
    cropTop: false,
  },
  {
    id: 'consultation',
    image: consultationImg,
    alt: 'Doctor consultation',
    cropTop: true,
  },
  {
    id: 'family-care',
    image: doctor1Img,
    alt: 'Senior family physician',
    cropTop: true,
  },
  {
    id: 'dental-team',
    image: doctor2Img,
    alt: 'Dental specialist',
    cropTop: true,
  },
]

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const selectedItem = selectedIndex !== null ? galleryItems[selectedIndex] : null

  useEffect(() => {
    if (selectedIndex === null) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % galleryItems.length)
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex(
          (prev) => (prev - 1 + galleryItems.length) % galleryItems.length,
        )
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex])

  return (
    <section className={styles.section} id="gallery" aria-label="Clinic Gallery">
      <div className={styles.container}>
        <header className={typography.sectionHeader}>
          <h2 className={typography.sectionTitle}>Inside Our Clinic</h2>
          <p className={typography.sectionSubtitle}>
            A welcoming, modern space designed for comfort, hygiene, and gentle
            family care — take a look around.
          </p>
        </header>

        <div className={styles.grid}>
          {galleryItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={styles.tile}
              onClick={() => setSelectedIndex(index)}
              aria-label={item.alt}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className={`${styles.image} ${item.cropTop ? styles.imageTop : ''}`}
              />
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.alt}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className={styles.lightboxContent}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setSelectedIndex(null)}
              aria-label="Close preview"
            >
              <CloseIcon />
            </button>

            <div className={styles.previewFrame}>
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                className={`${styles.lightboxImg} ${
                  selectedItem.cropTop ? styles.lightboxImgTop : ''
                }`}
              />
            </div>

            <div className={styles.thumbStrip} aria-label="Gallery thumbnails">
              {galleryItems.map((item, index) => {
                const isActive = index === selectedIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`${styles.thumbBtn} ${
                      isActive ? styles.thumbBtnActive : ''
                    }`}
                    onClick={() => setSelectedIndex(index)}
                    aria-label={item.alt}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className={`${styles.thumbImg} ${
                        item.cropTop ? styles.imageTop : ''
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
