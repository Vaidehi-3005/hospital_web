import Navbar from '../../Components/Navbar/Navbar'
import ServicesList from '../../Components/Services/ServicesList/ServicesList'
import Footer from '../../Components/Footer/Footer'

function Services({ onNavigate }) {
  return (
    <>
      <Navbar activePath="/services" onNavigate={onNavigate} />
      <main>
        <ServicesList />
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  )
}

export default Services
