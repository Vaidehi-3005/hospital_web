import Navbar from '../../Components/Navbar/Navbar'
import ContactSection from '../../Components/Contact/ContactSection/ContactSection'
import Footer from '../../Components/Footer/Footer'

function Contact({ onNavigate }) {
  return (
    <>
      <Navbar activePath="/contact" onNavigate={onNavigate} />
      <main>
        <ContactSection />
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  )
}

export default Contact
