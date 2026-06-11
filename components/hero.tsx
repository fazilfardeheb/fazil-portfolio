"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Linkedin, Mail, Phone, Github } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section id="accueil" className="relative overflow-hidden bg-background min-h-screen flex items-center">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            className={`text-4xl font-bold tracking-tight text-foreground sm:text-6xl text-balance transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Fazil <span className="gradient-text">FARDEHEB</span>
          </h1>
          <p
            className={`mt-2 text-xl text-muted-foreground transition-all duration-700 delay-100 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Étudiant en BTS SIO option SISR
          </p>
          <p
            className={`text-sm text-muted-foreground/80 transition-all duration-700 delay-150 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {"(Solutions d'Infrastructure, Systèmes et Réseaux)"}
          </p>
          <div
            className={`flex items-center justify-center gap-2 mt-1 transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Image
              src="/images/lycee-martiniere-duchere.png"
              alt="Lycée La Martinière-Duchère"
              width={24}
              height={24}
              className="rounded"
            />
            <p className="text-sm text-muted-foreground/80">{"Lycée La Martinière-Duchère, Lyon"}</p>
          </div>
          <p
            className={`mt-6 text-base text-muted-foreground max-w-2xl mx-auto text-pretty transition-all duration-700 delay-300 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Ce portfolio retrace mon parcours en BTS SIO option SISR, à travers mes expériences en stage, les
            compétences techniques acquises, les AP réalisées en cours et ma veille technologique.
          </p>

          {/* Boutons principaux */}
          <div
            className={`mt-10 flex flex-wrap items-center justify-center gap-4 transition-all duration-700 delay-400 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button
              asChild
              size="lg"
              className="transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
            >
              <Link href="/stages">
                Découvrir mes stages
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 bg-transparent glow-border"
            >
              <Link href="/ap">Mes APs</Link>
            </Button>
          </div>

          <div
            className={`mt-4 flex flex-wrap items-center justify-center gap-4 transition-all duration-700 delay-500 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button
              asChild
              variant="outline"
              size="lg"
              className="transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 bg-transparent glow-border"
            >
              <Link href="/veille-technologique">Veille Technologique</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 bg-transparent glow-border"
            >
              <Link href="/tableau-de-synthese">Tableau de synthèse</Link>
            </Button>
          </div>

          {/* Icônes réseaux */}
          <div
            className={`mt-10 flex items-center justify-center gap-x-6 transition-all duration-700 delay-[600ms] ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Link
              href="mailto:fazilfardeheb5@gmail.com"
              className="text-muted-foreground icon-hover hover:text-primary"
            >
              <span className="sr-only">Email</span>
              <Mail className="h-6 w-6" />
            </Link>
            <Link
              href="tel:+33760547688"
              className="text-muted-foreground icon-hover hover:text-primary"
            >
              <span className="sr-only">Téléphone</span>
              <Phone className="h-6 w-6" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/fazil-f-20j11m2006a"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground icon-hover hover:text-primary"
            >
              <span className="sr-only">LinkedIn</span>
              <Linkedin className="h-6 w-6" />
            </Link>
            <Link
              href="https://github.com/fazilfardeheb-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground icon-hover hover:text-primary"
            >
              <span className="sr-only">GitHub</span>
              <Github className="h-6 w-6" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
