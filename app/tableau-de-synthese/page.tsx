import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, Download, ExternalLink, ArrowLeft, FileSpreadsheet } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Tableau de synthese - Portfolio BTS SIO",
  description: "Tableau de synthese des realisations professionnelles et competences validees - BTS SIO SISR",
}

export default function TableauDeSynthesePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-24 sm:py-32 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            {/* Bouton retour */}
            <div className="mb-8">
              <Button asChild variant="ghost" size="sm">
                <Link href="/#tableau-synthese">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour
                </Link>
              </Button>
            </div>

            {/* Titre et presentation */}
            <div className="mx-auto max-w-3xl text-center mb-12">
              <div className="flex justify-center mb-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 border-2 border-primary/20">
                  <Table className="h-10 w-10 text-primary" />
                </div>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Tableau de <span className="gradient-text">synthese</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Ce tableau recapitule l&apos;ensemble de mes realisations professionnelles effectuees dans le cadre du BTS SIO option SISR, ainsi que les competences du referentiel que j&apos;ai pu valider a travers ces differentes activites.
              </p>
            </div>

            {/* Boutons d action */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <Button asChild size="lg" className="min-w-[200px]">
                <Link href="/documents/tableau-synthese.pdf" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Voir le tableau
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-w-[200px]">
                <Link href="/documents/tableau-synthese.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Telecharger le tableau
                </Link>
              </Button>
            </div>

            {/* Apercu integre */}
            <div className="mx-auto max-w-5xl">
              <Card className="overflow-hidden shadow-lg border-2 border-border">
                <CardHeader className="bg-muted/50 border-b border-border">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <FileSpreadsheet className="h-5 w-5 text-primary" />
                    Apercu du tableau de synthese
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="aspect-[4/3] bg-muted/20 flex items-center justify-center">
                    <iframe
                      src="/documents/tableau-synthese.pdf"
                      className="w-full h-full min-h-[600px]"
                      title="Tableau de synthese"
                    />
                  </div>
                  {/* Fallback si le PDF ne se charge pas */}
                  <noscript>
                    <div className="p-8 text-center">
                      <FileSpreadsheet className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        L&apos;apercu du document n&apos;est pas disponible. Veuillez telecharger le fichier pour le consulter.
                      </p>
                    </div>
                  </noscript>
                </CardContent>
              </Card>

              {/* Note informative */}
              <p className="text-center text-sm text-muted-foreground mt-6">
                Si l&apos;apercu ne s&apos;affiche pas correctement, utilisez le bouton &quot;Telecharger&quot; pour obtenir le document.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
