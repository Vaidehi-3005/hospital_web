import Navbar from '../../Components/Navbar/Navbar'
import LegalPage from '../../Components/Legal/LegalPage/LegalPage'
import Footer from '../../Components/Footer/Footer'

const termsSections = [
  {
    heading: 'Acceptance of Terms',
    paragraphs: [
      'By browsing this website and contacting our clinic through listed phone numbers or WhatsApp links, you agree to these Terms & Conditions. If you do not agree, please refrain from using this website.',
    ],
  },
  {
    heading: 'Medical Information Disclaimer',
    paragraphs: [
      'All content, service descriptions, and timelines shown on this website are for general informational purposes only and do not constitute formal medical or dental diagnosis, prescription, or treatment advice.',
      'For any urgent or life-threatening medical emergency, please visit the nearest hospital emergency department immediately.',
    ],
  },
  {
    heading: 'Consultations & Walk-In Policy',
    paragraphs: [
      'Clinic consultation hours and doctor availability may vary during public holidays or emergency procedures. We recommend calling or sending a quick WhatsApp message before visiting for specialized treatments or diagnostics.',
    ],
    points: [
      'Walk-in consultations are handled on a priority and arrival basis.',
      'Treatment plans and cost estimates are confirmed only after an in-person clinical evaluation.',
    ],
  },
  {
    heading: 'Digital Lab Reports & Records',
    paragraphs: [
      'Digital diagnostic and lab reports shared via WhatsApp are provided solely for patient convenience to the verified contact number given at the front desk. Patients are responsible for keeping their personal devices secure.',
    ],
  },
  {
    heading: 'Intellectual Property & Changes',
    paragraphs: [
      'All website text, branding placeholders, graphics, and layout assets belong to the clinic template owner. We may update these Terms & Conditions periodically, and continued use of the site indicates acceptance of updated terms.',
    ],
  },
]

function TermsConditions({ onNavigate }) {
  return (
    <>
      <Navbar activePath="/terms-conditions" onNavigate={onNavigate} />
      <main>
        <LegalPage
          badge="Terms & Conditions"
          title="Terms & Conditions"
          subtitle="Clear guidelines governing website use, clinic inquiries, walk-in consultations, and digital report communication."
          sections={termsSections}
        />
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  )
}

export default TermsConditions
