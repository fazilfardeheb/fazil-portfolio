"use client"

import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, ExternalLink, Shield, Award } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

export function CertificationsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="certifications" className="min-h-screen flex flex-col justify-center py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl border-b-4 border-primary inline-block pb-2">
            Certifications
          </h2>
        </div>

        <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-3">
          {/* Certification ANSSI */}
          <Card
            className={`bg-card border-border card-hover transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <CardContent className="pt-8 pb-6 flex flex-col items-center text-center">
              <div className="relative">
                <GraduationCap className="h-16 w-16 text-primary mb-6 transition-transform duration-300 hover:scale-110" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">MOOC SecNumAcadémie</h3>
              <p className="text-muted-foreground mb-1">Formation Cybersécurité - ANSSI</p>
              <p className="text-sm text-muted-foreground mb-4">Obtenue en Décembre 2024</p>
              <Link
                href="/certificat-secnumacademie.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium link-underline"
              >
                <ExternalLink className="h-4 w-4" />
                Voir le certificat
              </Link>
            </CardContent>
          </Card>

          <Card
            className={`bg-card border-border card-hover transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <CardContent className="pt-8 pb-6 flex flex-col items-center text-center">
              <div className="relative">
                <Shield className="h-16 w-16 text-primary mb-6 transition-transform duration-300 hover:scale-110" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">MOOC RGPD</h3>
              <p className="text-muted-foreground mb-1">Le RGPD et ses notions clés - CNIL</p>
              <p className="text-sm text-muted-foreground mb-4">Obtenue en Janvier 2026</p>
              <Link
                href="/certificat-cnil-rgpd.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium link-underline"
              >
                <ExternalLink className="h-4 w-4" />
                Voir le certificat
              </Link>
            </CardContent>
          </Card>
          {/* Certification Pix */}
          <Card
            className={`bg-card border-border card-hover transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "450ms" }}
          >
            <CardContent className="pt-8 pb-6 flex flex-col items-center text-center">
              <div className="relative">
                <Award className="h-16 w-16 text-primary mb-6 transition-transform duration-300 hover:scale-110" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Certification Pix</h3>
              <p className="text-muted-foreground mb-1">Niveau Indépendant 2</p>
              <p className="text-sm text-muted-foreground mb-4">Obtenue en Février 2026</p>
              <Link
                href="/certification-pix.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium link-underline"
              >
                <ExternalLink className="h-4 w-4" />
                Voir le certificat
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
