import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="flex flex-col items-center gap-4">
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {[
              { label: "Stages", href: "/stages" },
              { label: "AP", href: "/ap" },
              { label: "Veille Tech", href: "/veille-technologique" },
              { label: "Compétences", href: "/competences" },
              { label: "Certifications", href: "/certifications" },
              { label: "CV", href: "/cv" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-muted-foreground">FARDEHEB Fazil – Portfolio BTS SIO.</p>
        </div>
      </div>
    </footer>
  )
}
