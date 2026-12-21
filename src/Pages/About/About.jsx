import Navbar from '../../Components/Navbar/Navbar'
import AboutHero from '../../Components/About/AboutHero/AboutHero'
import CorePhilosophy from '../../Components/About/CorePhilosophy/CorePhilosophy'
import JourneyTimeline from '../../Components/About/JourneyTimeline/JourneyTimeline'
import Timeline from '../../Components/About/Timeline/Timeline'
import PatientPhilosophy from '../../Components/About/PatientPhilosophy/PatientPhilosophy'
import Facilities from '../../Components/About/Facilities/Facilities'
import DoctorsTeam from '../../Components/About/DoctorsTeam/DoctorsTeam'
import Footer from '../../Components/Footer/Footer'
import styles from './About.module.css'

function About({ onNavigate }) {
  return (
    <>
      <Navbar activePath="/about" onNavigate={onNavigate} />
      <main className={styles.pageFlow}>
        <AboutHero />
        <CorePhilosophy />
        <JourneyTimeline />
        <Timeline />
        <PatientPhilosophy />
        <Facilities />
        <DoctorsTeam />
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  )
}

export default About
