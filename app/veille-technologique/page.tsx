import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VeilleTechSection } from "@/components/fiches-tech-section"

export const metadata = {
  title: "Veille Technologique - Portfolio BTS SIO",
  description: "Fiches de veille technologique réalisées durant ma formation BTS SIO.",
}

export default function VeilleTechPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <VeilleTechSection />
      </main>
      <Footer />
    </div>
  )
}
