import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CvSection } from "@/components/cv-section"

export const metadata = {
  title: "CV - Portfolio BTS SIO",
  description: "Curriculum Vitae de Fazil Fardeheb, étudiant en BTS SIO option SISR.",
}

export default function CvPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CvSection />
      </main>
      <Footer />
    </div>
  )
}
