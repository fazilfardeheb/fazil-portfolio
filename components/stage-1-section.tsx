import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"
import Image from "next/image"

export function Stage1Section() {
  return (
    <section id="stage-1" className="min-h-screen flex flex-col justify-center bg-muted/30 scroll-mt-24 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl border-b-4 border-primary inline-block pb-2">
            Stage 1ère année
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Expérience professionnelle acquise durant ma première année de BTS SIO
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <Card className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <Badge className="mb-3 bg-primary">1ère année</Badge>
                  <CardTitle className="text-xl">Stage GSM 69</CardTitle>
                  <CardDescription className="mt-2 flex items-center gap-2 text-base">
                    <Image
                      src="/images/gsm69-logo.png"
                      alt="GSM 69"
                      width={50}
                      height={15}
                      className="object-contain"
                    />
                    <span>GSM 69</span>
                  </CardDescription>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  19/05/2025 - 27/06/2025
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  Lyon, France
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Stage en réparation et maintenance informatique au sein de GSM 69. Prise en charge des clients et de
                leurs équipements, réalisation de diagnostics et réparations sur divers appareils.
              </p>

              <div className="mt-6">
                <h4 className="font-semibold text-sm mb-3">Missions principales :</h4>
                <ul className="space-y-2">
                  <li className="text-sm text-muted-foreground flex items-start">
                    <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    Réalisation de diagnostics et réparations sur différents équipements informatiques
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start">
                    <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    Accueil client et prise en charge des demandes techniques
                  </li>
                  <li className="text-sm text-muted-foreground flex items-start">
                    <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    Tests de bon fonctionnement et préparation du matériel après intervention
                  </li>
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-semibold text-sm mb-3">Technologies utilisées :</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Diagnostic matériel</Badge>
                  <Badge variant="secondary">Réparation PC/Mobile</Badge>
                  <Badge variant="secondary">Support technique</Badge>
                  <Badge variant="secondary">Relation client</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
