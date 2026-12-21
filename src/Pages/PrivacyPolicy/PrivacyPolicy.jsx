import Navbar from '../../Components/Navbar/Navbar'
import PrivacyContent from '../../Components/Privacy/PrivacyContent/PrivacyContent'
import Footer from '../../Components/Footer/Footer'

function PrivacyPolicy({ onNavigate }) {
  return (
    <>
      <Navbar activePath="/privacy-policy" onNavigate={onNavigate} />
      <main>
        <PrivacyContent />
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  )
}

export default PrivacyPolicy
