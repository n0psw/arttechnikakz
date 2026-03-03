import { ContactSection } from './components/ContactSection'
import { EquipmentSection } from './components/EquipmentSection'
import { Footer } from './components/Footer'
import { HeaderNav } from './components/HeaderNav'
import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ServicesSection } from './components/ServicesSection'
import { StatsSection } from './components/StatsSection'
import { WorkflowSection } from './components/WorkflowSection'
import { companyData } from './content/companyData'

function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <HeaderNav
        brandName={companyData.brand.shortName}
        navItems={companyData.nav}
        phoneHref={companyData.brand.phoneHref}
        phoneDisplay={companyData.brand.phoneDisplay}
      />
      <main className="relative overflow-clip">
        <HeroSection content={companyData.hero} brand={companyData.brand} />
        <StatsSection content={companyData.stats} />
        <ServicesSection content={companyData.services} />
        <EquipmentSection content={companyData.equipment} />
        <WorkflowSection content={companyData.workflow} />
        <ProjectsSection content={companyData.projects} />
        <ContactSection content={companyData.contacts} />
      </main>
      <Footer note={companyData.footerNote} legalName={companyData.brand.legalName} />
    </div>
  )
}

export default App
