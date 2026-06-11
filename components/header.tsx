"use client"

import type React from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Menu,
  X,
  Sun,
  Moon,
  Home,
  User,
  GraduationCap,
  Briefcase,
  Wrench,
  Award,
  FileCode,
  Eye,
  Mail,
  ChevronDown,
  ChevronRight,
  Calendar,
  Building2,
} from "lucide-react"
import { useState } from "react"
import { useTheme } from "@/components/theme-provider"

const navigation = [
  {
    name: "Accueil",
    href: "#accueil",
    icon: Home,
    subItems: [
      { name: "Profil", href: "#accueil", icon: User },
      { name: "Parcours", href: "#parcours", icon: GraduationCap },
    ],
  },
  {
    name: "BTS SIO",
    href: "#bts-sio",
    icon: GraduationCap,
    subItems: [
      { name: "Presentation", href: "#bts-sio", icon: FileCode },
      { name: "Les options", href: "#options-bts", icon: Wrench },
    ],
  },
  {
    name: "Mes Stages",
    href: "#stages",
    icon: Briefcase,
    subItems: [
      {
        name: "Stage 1ere annee",
        href: "#stage-1",
        icon: Building2,
      },
      {
        name: "Stage 2eme annee",
        href: "#stage-2",
        icon: Building2,
        subItems: [
          {
            name: "Suivi hebdomadaire",
            href: "#suivi-hebdo",
            icon: Calendar,
          },
          {
            name: "Situation Professionnelle",
            href: "#situation-pro",
            icon: FileCode,
          },
        ],
      },
    ],
  },
  {
    name: "AP",
    href: "#ap",
    icon: FileCode,
    subItems: [
      {
        name: "AP 1ere annee",
        href: "#ap-1",
        icon: FileCode,
      },
      {
        name: "AP 2eme annee",
        href: "#ap-2",
        icon: FileCode,
      },
    ],
  },
  { name: "Veille Tech", href: "#veille", icon: Eye },
  { name: "Competences", href: "#competences", icon: Wrench },
  { name: "Certification", href: "#certifications", icon: Award },
  { name: "Contact", href: "#contact", icon: Mail },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const [expandedSubItems, setExpandedSubItems] = useState<string[]>([])
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  const toggleExpanded = (name: string) => {
    setExpandedItems((prev) => (prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]))
  }

  const toggleExpandedSub = (name: string) => {
    setExpandedSubItems((prev) => (prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]))
  }

  const handleSubItemClick = (e: React.MouseEvent, href: string, hasNestedSubItems: boolean, name: string) => {
    if (hasNestedSubItems) {
      // Toggle submenu but also navigate
      toggleExpandedSub(name)
    }
    // Navigate to section
    setMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <Link href="#accueil" className="-m-1.5 p-1.5">
              <span className="text-xl font-bold text-foreground">Portfolio</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              <span className="sr-only">Changer le thème</span>
              {theme === "light" ? (
                <Moon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Sun className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)} className="-m-2.5">
              <span className="sr-only">Ouvrir le menu</span>
              {menuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </Button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      <div
        className={`fixed top-0 left-0 h-full w-72 bg-background border-r border-border shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <span className="text-xl font-bold text-primary">Menu</span>
          <Button variant="ghost" size="icon" onClick={() => setMenuOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="overflow-y-auto h-[calc(100%-80px)] py-4">
          <div className="space-y-1 px-3">
            {navigation.map((item) => {
              const Icon = item.icon
              const isExpanded = expandedItems.includes(item.name)
              const hasSubItems = item.subItems && item.subItems.length > 0

              return (
                <div key={item.name} className="space-y-1">
                  {hasSubItems ? (
                    <button
                      onClick={() => toggleExpanded(item.name)}
                      className="flex items-center justify-between w-full rounded-lg px-4 py-3 text-base font-semibold text-foreground hover:bg-primary/10 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-primary" />
                        {item.name}
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-primary" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-primary" />
                      )}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-4 py-3 text-base font-semibold text-foreground hover:bg-primary/10 transition-colors"
                    >
                      <Icon className="h-5 w-5 text-primary" />
                      {item.name}
                    </Link>
                  )}

                  {hasSubItems && (
                    <div
                      className={`ml-4 space-y-1 border-l-2 border-primary/30 pl-4 overflow-hidden transition-all duration-300 ${
                        isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      {item.subItems?.map((subItem) => {
                        const SubIcon = subItem.icon
                        const hasNestedSubItems =
                          "subItems" in subItem && subItem.subItems && subItem.subItems.length > 0
                        const isSubExpanded = expandedSubItems.includes(subItem.name)

                        return (
                          <div key={subItem.name}>
                            {hasNestedSubItems ? (
                              <div className="flex items-center">
                                <Link
                                  href={subItem.href}
                                  onClick={(e) => handleSubItemClick(e, subItem.href, hasNestedSubItems, subItem.name)}
                                  className="flex-1 flex items-center gap-3 rounded-l-lg px-3 py-2 text-sm text-muted-foreground hover:bg-primary/10 hover:text-foreground transition-colors"
                                >
                                  <SubIcon className="h-4 w-4 text-primary/70" />
                                  {subItem.name}
                                </Link>
                                <button
                                  onClick={() => toggleExpandedSub(subItem.name)}
                                  className="rounded-r-lg px-2 py-2 text-sm text-muted-foreground hover:bg-primary/10 hover:text-foreground transition-colors"
                                >
                                  {isSubExpanded ? (
                                    <ChevronDown className="h-3 w-3 text-primary" />
                                  ) : (
                                    <ChevronRight className="h-3 w-3 text-primary" />
                                  )}
                                </button>
                              </div>
                            ) : (
                              <Link
                                href={subItem.href}
                                onClick={() => setMenuOpen(false)}
                                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-primary/10 hover:text-foreground transition-colors"
                              >
                                <SubIcon className="h-4 w-4 text-primary/70" />
                                {subItem.name}
                              </Link>
                            )}

                            {/* Nested sub-items for Stage 2ème année */}
                            {hasNestedSubItems && "subItems" in subItem && (
                              <div
                                className={`ml-4 space-y-1 border-l-2 border-primary/20 pl-3 overflow-hidden transition-all duration-300 ${
                                  isSubExpanded ? "max-h-32 opacity-100 mt-1" : "max-h-0 opacity-0"
                                }`}
                              >
                                {subItem.subItems?.map((nestedItem) => {
                                  const NestedIcon = nestedItem.icon
                                  return (
                                    <Link
                                      key={nestedItem.name}
                                      href={nestedItem.href}
                                      onClick={() => setMenuOpen(false)}
                                      className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-muted-foreground hover:bg-primary/10 hover:text-foreground transition-colors"
                                    >
                                      <NestedIcon className="h-3 w-3 text-primary/60" />
                                      {nestedItem.name}
                                    </Link>
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}
