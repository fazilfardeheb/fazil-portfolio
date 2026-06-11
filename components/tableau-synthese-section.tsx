"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, ArrowRight, Download, ExternalLink } from "lucide-react"
import Link from "next/link"

export function TableauSyntheseSection() {
  return (
    <section id="tableau-synthese" className="py-24 sm:py-32 bg-muted/30 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tableau de <span className="gradient-text">synthèse</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Retrouvez le recapitulatif de mes realisations professionnelles et des competences validees
          </p>
        </div>

        <div className="mx-auto max-w-xl">
          <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow border-2 border-primary/20">
            <CardHeader className="bg-primary/5 border-b border-border pb-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                  <Table className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl font-bold text-foreground">
                    Tableau de synthese
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    BTS SIO - Realisations et competences
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Consultez le tableau de synthèse de mes realisations professionnelles et des competences validees dans le cadre du BTS SIO.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button asChild className="flex-1">
                  <Link href="/tableau-de-synthese">
                    Voir le tableau
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/documents/tableau-synthese.pdf" target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Télécharger
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
