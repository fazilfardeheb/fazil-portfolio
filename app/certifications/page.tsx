import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CertificationsSection } from "@/components/certifications-section"

export const metadata = {
  title: "Certifications - Portfolio BTS SIO",
  description: "Certifications obtenues durant ma formation BTS SIO.",
}

export default function CertificationsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CertificationsSection />
      </main>
      <Footer />
    </div>
  )
}
