import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "Mes Stages - Portfolio BTS SIO",
  description: "Présentation de mes deux stages réalisés durant ma formation BTS SIO.",
}

export default function StagesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          {/* En-tête */}
          <div className="text-center mb-14">
            <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl border-b-4 border-primary inline-block pb-2">
              Mes Stages
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Expériences professionnelles acquises durant ma formation BTS SIO
            </p>
          </div>

          {/* Cards des deux stages */}
          <div className="grid gap-8 md:grid-cols-2">
            {/* Stage 1 */}
            <Card className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <Image
                    src="/images/gsm69-logo.png"
                    alt="GSM 69"
                    width={48}
                    height={48}
                    className="object-contain rounded"
                  />
                  <div className="flex-1">
                    <Badge className="mb-2 bg-primary">1ère année</Badge>
                    <CardTitle className="text-xl">Stage GSM 69</CardTitle>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 flex-shrink-0" />
                    19/05/2025 – 27/06/2025
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 flex-shrink-0" />
                    Lyon, France
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  Stage en réparation et maintenance informatique. Prise en charge des clients, diagnostics et
                  réparations sur divers appareils.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge variant="secondary">Diagnostic matériel</Badge>
                  <Badge variant="secondary">Réparation PC/Mobile</Badge>
                  <Badge variant="secondary">Support technique</Badge>
                </div>
                <Button asChild className="mt-6 w-full" variant="outline">
                  <Link href="/stages/stage-1">
                    Voir le détail
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Stage 2 */}
            <Card className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <Image
                    src="/images/carpe-diem-it-logo.png"
                    alt="Carpe Diem IT"
                    width={48}
                    height={48}
                    className="object-contain rounded"
                  />
                  <div className="flex-1">
                    <Badge className="mb-2 bg-primary">2ème année</Badge>
                    <CardTitle className="text-xl">Stage Carpe Diem IT</CardTitle>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 flex-shrink-0" />
                    02/02/2026 – 20/03/2026
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 flex-shrink-0" />
                    Lyon, France
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  Stage en administration système et réseau. Gestion de l&apos;infrastructure, virtualisation,
                  supervision et déploiement de services.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge variant="secondary">Proxmox</Badge>
                  <Badge variant="secondary">GLPI</Badge>
                  <Badge variant="secondary">Active Directory</Badge>
                  <Badge variant="secondary">Docker</Badge>
                </div>
                <Button asChild className="mt-6 w-full" variant="outline">
                  <Link href="/stages/stage-2">
                    Voir le détail
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
