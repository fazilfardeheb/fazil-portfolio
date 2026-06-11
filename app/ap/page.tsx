import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ApSection } from "@/components/ap-section"

export const metadata = {
  title: "Activités Professionnelles - Portfolio BTS SIO",
  description: "Activités Professionnelles réalisées durant ma formation BTS SIO.",
}

export default function ApPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ApSection />
      </main>
      <Footer />
    </div>
  )
}
