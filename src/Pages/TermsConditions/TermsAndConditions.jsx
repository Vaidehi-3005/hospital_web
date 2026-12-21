import React from "react";
import styles from "./TermsAndConditions.module.css";
import {
  FiFileText,
  FiPhoneCall,
  FiMessageCircle,
  FiInfo,
  FiAlertCircle,
  FiClock,
  FiExternalLink,
  FiRefreshCw,
} from "react-icons/fi";

const clinicConfig = {
  clinicName: "YOUR CLINIC NAME",
  phoneDisplay: "+91 00000 00000",
  phoneRaw: "+910000000000",
  whatsappRaw: "910000000000",
  address: "Near Main Landmark, Your Clinic Street, City",
  lastUpdated: "December 2026",
};

const termsSections = [
  {
    id: "general",
    icon: <FiInfo />,
    title: "1. Informational Website Only",
    content: [
      `This website is operated by ${clinicConfig.clinicName} solely as a frontend showcase to provide general information about our clinic, services, timings, and contact details.`,
      "No online bookings, payments, or medical consultations are processed directly through this website.",
    ],
  },
  {
    id: "medical-disclaimer",
    icon: <FiAlertCircle />,
    title: "2. Not a Substitute for Medical Advice",
    content: [
      "The content displayed on this site is for general informational purposes only and should not be treated as professional medical advice, diagnosis, or treatment.",
      "Always consult a qualified doctor in person for any medical condition. In case of a medical emergency, please visit the nearest hospital or call emergency services immediately.",
    ],
  },
  {
    id: "inquiries",
    icon: <FiClock />,
    title: "3. Inquiries, Timings & Availability",
    content: [
      "All appointment inquiries and questions are handled directly via phone call or WhatsApp. Clinic hours and doctor availability may change without prior notice due to emergencies or holidays.",
      "Please confirm your visit timing with our front desk before traveling to the clinic.",
    ],
  },
  {
    id: "third-party",
    icon: <FiExternalLink />,
    title: "4. External Links & Platforms",
    content: [
      "This website includes links to third-party platforms such as WhatsApp, Google Maps, Facebook, and Instagram for your convenience.",
      "We are not responsible for the availability, content, or policies of these external platforms.",
    ],
  },
  {
    id: "intellectual-property",
    icon: <FiFileText />,
    title: "5. Use of Website Content",
    content: [
      `All text, logos, branding, and visual elements on this website belong to ${clinicConfig.clinicName} and may not be copied or reused for commercial purposes without permission.`,
    ],
  },
  {
    id: "changes",
    icon: <FiRefreshCw />,
    title: "6. Updates to These Terms",
    content: [
      "We may revise these Terms & Conditions from time to time. Continued use of this website indicates your acceptance of the updated terms shown here.",
    ],
  },
];

export default function TermsAndConditions() {
  const whatsappUrl = `https://wa.me/${clinicConfig.whatsappRaw}?text=${encodeURIComponent(
    `Hello ${clinicConfig.clinicName}, I have a question regarding your Terms & Conditions.`
  )}`;

  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <span className={styles.badge}>
            <FiFileText className={styles.badgeIcon} />
            Clinic Usage Guidelines
          </span>
          <h1 className={styles.title}>Terms & Conditions</h1>
          <p className={styles.subtitle}>
            Please read these simple guidelines before browsing{" "}
            <strong>{clinicConfig.clinicName}</strong> or connecting with our
            desk via phone or WhatsApp.
          </p>
          <p className={styles.updatedDate}>
            Last Updated: {clinicConfig.lastUpdated}
          </p>
        </header>

        {/* Terms Content - Clean, Non-Boxy Fluid Rows */}
        <section className={styles.termsList}>
          {termsSections.map((section) => (
            <article key={section.id} className={styles.termsItem}>
              <div className={styles.iconCircle}>{section.icon}</div>
              <div className={styles.textBlock}>
                <h2 className={styles.sectionTitle}>{section.title}</h2>
                {section.content.map((paragraph, idx) => (
                  <p key={idx} className={styles.paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </section>

        {/* Direct Contact Strip */}
        <section className={styles.contactStrip}>
          <div className={styles.contactInfo}>
            <h3 className={styles.contactHeading}>
              Need Clarification on Any Term?
            </h3>
            <p className={styles.contactText}>
              {clinicConfig.address} • Reach our clinic desk directly.
            </p>
          </div>
          <div className={styles.ctaGroup}>
            <a
              href={`tel:${clinicConfig.phoneRaw}`}
              className={styles.callBtn}
            >
              <FiPhoneCall />
              Call Now: {clinicConfig.phoneDisplay}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappBtn}
            >
              <FiMessageCircle />
              WhatsApp Inquiry
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}