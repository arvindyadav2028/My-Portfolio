// ─── pages/Resume.jsx ─────────────────────────────────────────────────────────
import { ExperienceSection, PortfolioSection, CertificationsSection } from '../components/Education/Education';
import { Contact } from '../components/Contact/Contact';

export function ExperiencePage(){ 
  return <ExperienceSection />;
}
export function PortfolioPage(){ 
  return <PortfolioSection />;
}
export function CertificationsPage(){ 
  return <CertificationsSection />;
}
export function ContactPage(){ 
  return <Contact />;
}

// Default: full resume
export default function Resume(){
  return (
    <>
      <ExperienceSection />
      <PortfolioSection />
      <CertificationsSection />
      <Contact />
    </>
  );
}