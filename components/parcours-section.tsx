"use client"

import { Card, CardContent } from "@/components/ui/card"
import { MapPin } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const parcours = [
  {
    etablissement: "Lycée La Martinière-Duchère",
    periode: "Septembre 2024 - Présent",
    diplome: "BTS SIO option SISR",
    description: "Solutions d'Infrastructure, Systèmes et Réseaux",
    location: "Lyon, Auvergne-Rhône-Alpes, France",
    actuel: true,
    logo: "/images/lycee-martiniere-duchere.png",
  },
  {
    etablissement: "Lycée Parc Chabrières",
    periode: "Septembre 2022 - Juillet 2024",
    diplome: "Baccalauréat Systèmes Numériques option ARED",
    description: "Diplôme obtenu",
    location: "Oullins, Auvergne-Rhône-Alpes, France",
    actuel: false,
    logo: "/images/lycee-parc-chabrieres.png",
  },
  {
    etablissement: "Collège Le Plan du Loup",
    periode: "Octobre 2019 - Juillet 2021",
    diplome: "Brevet des Collèges",
    description: "Diplôme obtenu",
    location: "Sainte-Foy-Lès-Lyon, Auvergne-Rhône-Alpes, France",
    actuel: false,
    logo: "/images/college-plan-du-loup.png",
  },
]

export function ParcoursSection() {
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
    <section ref={sectionRef} id="parcours" className="min-h-screen flex flex-col justify-center bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl border-b-4 border-primary inline-block pb-2">
            Parcours
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">Mon parcours scolaire et les diplômes obtenus</p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {parcours.map((item, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 1) * 150}ms` }}
              >
                <Card className={`card-hover ${item.actuel ? "border-primary border-2" : ""}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Image
                            src={item.logo || "/placeholder.svg"}
                            alt={item.etablissement}
                            width={32}
                            height={32}
                            className="rounded object-contain"
                          />
                          <h3 className="text-lg font-semibold text-foreground">{item.etablissement}</h3>
                          {item.actuel && (
                            <span className="px-2 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full animate-pulse">
                              Actuel
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{item.periode}</p>
                        <p className="font-medium text-primary">{item.diplome}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>

                        <div className="inline-flex items-center gap-1 mt-3 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          {item.location}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
