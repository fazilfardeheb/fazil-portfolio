import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Stage2Section } from "@/components/stage-2-section"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Stage 2ème année - Portfolio BTS SIO",
  description: "Stage Carpe Diem IT – administration système, virtualisation et déploiement de services.",
}

export default function Stage2Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-8">
          <Button asChild variant="ghost" size="sm" className="mb-2 -ml-2 text-muted-foreground hover:text-foreground">
            <Link href="/stages">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux stages
            </Link>
          </Button>
        </div>
        <Stage2Section />
      </main>
      <Footer />
    </div>
  )
}
