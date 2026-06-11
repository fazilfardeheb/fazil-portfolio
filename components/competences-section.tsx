"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Monitor, Network, Server, Settings, Wrench, Shield } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const competencesByCategory = [
  {
    category: "Systèmes",
    icon: Monitor,
    description: "Installation et maintenance",
    competences: [
      "Windows Client/Serveur",
      "GNU/Linux",
      "Ubuntu",
      "Debian",
      "Langage Shell",
      "VirtualBox",
      "VMware",
      "Proxmox",
      "Docker",
      "Sauvegarde/Restauration",
    ],
  },
  {
    category: "Réseaux",
    icon: Network,
    description: "Infrastructure réseau",
    competences: [
      "Ethernet commuté",
      "IPv4 / IPv6",
      "VLAN",
      "DNS",
      "DHCP",
      "Protocole IP/TCP",
      "Protocole RIP",
      "ARP",
      "Routage statique",
      "Analyse de trame",
      "Wi-Fi (WLAN)",
      "Contrôleur Omada",
    ],
  },
  {
    category: "Services GNU/Linux",
    icon: Server,
    description: "Administration serveurs Linux",
    competences: [
      "Serveur Web (Apache)",
      "Serveur Samba",
      "Serveur OCS Inventory",
      "Serveur GLPI",
      "MySQL",
      "PHP",
      "TrueNAS",
      "Synology",
      "MariaDB",
    ],
  },
  {
    category: "Services Windows",
    icon: Settings,
    description: "Administration serveurs Microsoft",
    competences: ["Contrôleur de domaine", "Active Directory", "PowerShell"],
  },
  {
    category: "Outils & Logiciels",
    icon: Wrench,
    description: "Outils d'administration",
    competences: ["Putty", "MobaXterm", "WireShark", "Trellix ePO"],
  },
  {
    category: "Cybersécurité",
    icon: Shield,
    description: "Sécurité informatique",
    competences: ["Kali Linux", "WireShark", "Analyse de trame"],
  },
]

export function CompetencesSection() {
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
    <section ref={sectionRef} id="competences" className="min-h-screen flex flex-col justify-center py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl border-b-4 border-primary inline-block pb-2">
            Mes Compétences
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">Compétences techniques acquises durant ma formation</p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {competencesByCategory.map((category, index) => {
            const Icon = category.icon
            return (
              <Card
                key={index}
                className={`h-full card-hover transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary/20">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{category.category}</CardTitle>
                      <p className="text-xs text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.competences.map((competence, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm group">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary transition-transform duration-300 group-hover:scale-150" />
                        <span className="transition-colors duration-300 group-hover:text-primary">{competence}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
