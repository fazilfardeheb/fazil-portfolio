import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { BtsSioSection } from "@/components/bts-sio-section"
import { ParcoursSection } from "@/components/parcours-section"
import { Stage1Section } from "@/components/stage-1-section"
import { Stage2Section } from "@/components/stage-2-section"
import { ApSection } from "@/components/ap-section"
import { CompetencesSection } from "@/components/competences-section"
import { VeilleTechSection } from "@/components/fiches-tech-section"
import { CertificationsSection } from "@/components/certifications-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ParcoursSection />
        <BtsSioSection />
        <Stage1Section />
        <Stage2Section />
        <ApSection />
        <VeilleTechSection />
        <CompetencesSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
