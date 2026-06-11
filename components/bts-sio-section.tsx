import { GraduationCap, Network, Briefcase, Server, Code, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function BtsSioSection() {
  return (
    <section id="bts-sio" className="min-h-screen flex flex-col justify-center bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Présentation du BTS SIO</h2>
          <div className="mt-2 w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Formation en 2 ans */}
          <Card className="bg-card border-border/50">
            <CardContent className="p-6">
              <GraduationCap className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Formation en 2 ans</h3>
              <p className="text-muted-foreground">
                Le BTS Services Informatiques aux Organisations forme des professionnels capables de répondre aux
                besoins informatiques des organisations.
              </p>
            </CardContent>
          </Card>

          {/* Deux spécialités */}
          <Card className="bg-card border-border/50">
            <CardContent className="p-6">
              <Network className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Deux spécialités</h3>
              <p className="text-muted-foreground">
                SISR (Solutions d'Infrastructure, Systèmes et Réseaux) et SLAM (Solutions Logicielles et Applications
                Métiers)
              </p>
            </CardContent>
          </Card>

          {/* Stage en entreprise */}
          <Card className="bg-card border-border/50">
            <CardContent className="p-6">
              <Briefcase className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-3">Stage en entreprise</h3>
              <p className="text-muted-foreground">
                11 semaines de stage réparties sur les deux années pour une expérience professionnelle concrète.
              </p>
            </CardContent>
          </Card>
        </div>

        <div id="options-bts" className="mx-auto max-w-2xl text-center mb-16 mt-24 scroll-mt-24">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Les options du BTS SIO</h2>
          <div className="mt-2 w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Option SISR - Option choisie */}
          <Card className="bg-card border-2 border-primary">
            <CardContent className="p-6">
              <Server className="h-12 w-12 text-primary mb-4" />
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground">Option SISR</h3>
                <span className="px-3 py-1 text-sm font-medium bg-primary text-primary-foreground rounded-full">
                  Option choisie
                </span>
              </div>
              <div className="border-t border-border/50 pt-4">
                <p className="text-muted-foreground mb-4">Solutions d'Infrastructure, Systèmes et Réseaux</p>
                <p className="font-semibold text-foreground mb-3">Débouchés professionnels :</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Administrateur systèmes et réseaux
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Technicien support
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Responsable infrastructure
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Technicien sécurité
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Option SLAM */}
          <Card className="bg-card border-border/50">
            <CardContent className="p-6">
              <Code className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-4">Option SLAM</h3>
              <div className="border-t border-border/50 pt-4">
                <p className="text-muted-foreground mb-4">Solutions Logicielles et Applications Métiers</p>
                <p className="font-semibold text-foreground mb-3">Débouchés professionnels :</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Développeur d'applications
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Programmeur analyste
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Développeur Web
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Concepteur d'applications
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
