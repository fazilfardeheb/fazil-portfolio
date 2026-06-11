import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CompetencesSection } from "@/components/competences-section"

export const metadata = {
  title: "Compétences - Portfolio BTS SIO",
  description: "Compétences techniques et professionnelles acquises durant ma formation BTS SIO.",
}

export default function CompetencesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CompetencesSection />
      </main>
      <Footer />
    </div>
  )
}
