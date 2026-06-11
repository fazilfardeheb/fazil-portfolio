import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Stage1Section } from "@/components/stage-1-section"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Stage 1ère année - Portfolio BTS SIO",
  description: "Stage GSM 69 – réparation et maintenance informatique.",
}

export default function Stage1Page() {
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
        <Stage1Section />
      </main>
      <Footer />
    </div>
  )
}
