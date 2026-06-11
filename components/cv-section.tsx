"use client"

import { useEffect, useRef, useState } from "react"
import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CvSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="cv" ref={sectionRef} className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            CV
          </h2>
          <div className="mt-2 h-1 w-20 bg-primary mx-auto rounded-full" />
        </div>

        <div
          className={`mt-12 flex justify-center transition-all duration-700 delay-150 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Button asChild size="lg" className="gap-2">
            <a
              href="/cv-fazil-fardeheb.pdf"
              download="Fazil_FARDEHEB_CV.pdf"
            >
              <Download className="h-5 w-5" />
              Telecharger le CV
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
