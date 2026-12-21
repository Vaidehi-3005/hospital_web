import Navbar from '../../Components/Navbar/Navbar'
import Hero from '../../Components/Home/Hero/Hero'
import PatientPhilosophy from '../../Components/About/PatientPhilosophy/PatientPhilosophy'
import Gallery from '../../Components/Home/Gallery/Gallery'
import Footer from '../../Components/Footer/Footer'
import styles from './Home.module.css'

function Home({ onNavigate }) {
  return (
    <>
      <Navbar activePath="/" onNavigate={onNavigate} />
      <main className={styles.pageFlow}>
        <Hero />
        <PatientPhilosophy />
        <Gallery />
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  )
}

export default Home
