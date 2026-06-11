'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { 
  Shield, 
  Zap, 
  TrendingUp, 
  BookOpen, 
  Target, 
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  BarChart3,
  Blocks
} from "lucide-react"

export default function VeilleTechPage() {
  const keywordsList = [
    "blockchain",
    "sécurité blockchain",
    "actualité blockchain",
    "blockchain cybersécurité",
    "blockchain entreprise",
    "innovation blockchain"
  ]

  const sourcesList = [
    {
      name: "ANSSI",
      description: "Agence nationale de la sécurité des systèmes d'information - Références en cybersécurité"
    },
    {
      name: "Le Monde Informatique",
      description: "Publication professionnelle française spécialisée en technologies"
    },
    {
      name: "ZDNet France",
      description: "Actualités et analyses sur les technologies et l'informatique"
    },
    {
      name: "Journal du Net",
      description: "Veille technologique et nouveautés du secteur informatique"
    },
    {
      name: "CNIL",
      description: "Commission Nationale de l'Informatique et des Libertés - Données personnelles"
    }
  ]

  const actualites = [
    {
      date: "Mars 2026",
      source: "ANSSI",
      titre: "Blockchain et cybersécurité : les enjeux réglementaires",
      resume: "L'ANSSI publie des recommandations sur l'intégration sécurisée de la blockchain dans les infrastructures critiques, en mettant l'accent sur la gestion des clés cryptographiques et les risques de sécurité.",
      retention: "La blockchain n'est pas un remède miracle en sécurité ; elle nécessite une approche globale et un cadre réglementaire bien pensé."
    },
    {
      date: "Février 2026",
      source: "Le Monde Informatique",
      titre: "Les entreprises françaises adoptent la blockchain pour la traçabilité",
      resume: "Plusieurs grands groupes français explorent la blockchain pour tracer leurs produits et garantir l'authenticité. Cela concerne notamment le luxe, l'agroalimentaire et les secteurs régulés.",
      retention: "La blockchain offre des solutions concrètes pour la traçabilité et transparence, au-delà de la finance."
    },
    {
      date: "Février 2026",
      source: "CNIL",
      titre: "Blockchain et RGPD : compatibilité et défis",
      resume: "La CNIL analyse la conformité des technologies blockchain avec le RGPD. Questions clés : droit à l'oubli, pseudonymisation, et responsabilité des données.",
      retention: "La blockchain pose des défis uniques pour le respect de la vie privée et des droits numériques."
    },
    {
      date: "Janvier 2026",
      source: "ZDNet France",
      titre: "Smart contracts : nouvelle frontière de l'automatisation",
      resume: "Les smart contracts trouvent des applications en assurance, immobilier et gestion administrative. Leur adoption dépend de la maturité du cadre légal.",
      retention: "Les smart contracts automatisent les processus métier, mais leur légalité dépend du contexte."
    },
    {
      date: "Janvier 2026",
      source: "Journal du Net",
      titre: "Identité numérique décentralisée : les avancées de 2026",
      resume: "La blockchain permet de créer des identités numériques souveraines, contrôlées par l'utilisateur. Plusieurs gouvernements expérimentent cette approche.",
      retention: "L'identité décentralisée pourrait transformer la gestion des données personnelles et l'authentification."
    }
  ]

  const avantages = [
    "Sécurité renforcée grâce au chiffrement cryptographique",
    "Transparence des transactions et traçabilité complète",
    "Réduction des intermédiaires et des coûts",
    "Immuabilité des données enregistrées",
    "Fiabilité et décentralisation des systèmes"
  ]

  const limites = [
    "Complexité technique et courbe d'apprentissage élevée",
    "Coûts de mise en place et de maintenance importants",
    "Consommation énergétique selon le type de blockchain (Proof of Work)",
    "Cadre juridique encore en évolution et flou",
    "Scalabilité limitée pour certaines blockchains"
  ]

  const btsLinks = [
    "Sécurité informatique : chiffrement, authentification",
    "Gestion des systèmes et réseaux : architecture distribuée",
    "Protection des données : RGPD et conformité",
    "Fiabilité des infrastructures : résilience et disponibilité",
    "Circulation sécurisée des informations entre systèmes"
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="relative w-full bg-gradient-to-br from-primary/5 via-background to-background py-20 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center space-y-4 mb-8">
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-3xl" />
                  <Blocks className="relative h-16 w-16 text-primary" />
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
                Ma veille technologique
              </h1>
              <p className="text-2xl font-semibold text-primary">
                La Blockchain
              </p>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Veille technologique réalisée dans le cadre de mon BTS SIO option SISR
              </p>
            </div>
          </div>
        </section>

        {/* Section 1: Présentation */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="mx-auto max-w-4xl">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4 flex items-center gap-3">
                  <BookOpen className="h-8 w-8 text-primary" />
                  Présentation
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Dans le cadre de mon BTS SIO option SISR, j&apos;ai mis en place une veille technologique afin de suivre les évolutions d&apos;un domaine informatique innovant et en constante évolution.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                  Pour cette veille, j&apos;ai choisi la <strong>blockchain</strong>, une technologie qui redéfinit les paradigmes de sécurité, de transparence et de décentralisation dans les systèmes informatiques modernes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Pourquoi ce sujet */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8 flex items-center gap-3">
              <Target className="h-8 w-8 text-primary" />
              Pourquoi la blockchain ?
            </h2>
            <Card className="border-primary/20">
              <CardContent className="pt-6 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  J&apos;ai choisi ce thème car la blockchain est une technologie de plus en plus utilisée dans plusieurs domaines : cybersécurité, transactions numériques, systèmes décentralisés, traçabilité des données et infrastructures numériques modernes.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  En tant qu&apos;étudiant en SISR, ce sujet me paraît pertinent car il touche à la sécurité, à la fiabilité des échanges, au fonctionnement des réseaux et à la protection des données—des éléments centraux de ma formation.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Section 3: Définition */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8 flex items-center gap-3">
              <Lightbulb className="h-8 w-8 text-primary" />
              La blockchain, c&apos;est quoi ?
            </h2>
            <Card className="border-primary/20">
              <CardContent className="pt-6">
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    La blockchain est une technologie de stockage et de transmission d&apos;informations, apparue à partir de 2008.
                  </p>
                  <p>
                    Elle fonctionne comme une <strong>base de données partagée, sécurisée et distribuée</strong> entre plusieurs utilisateurs d&apos;un réseau. Les informations sont regroupées dans des <strong>blocs reliés entre eux de manière chronologique</strong>.
                  </p>
                  <p>
                    Cette technologie permet de garantir <strong>la traçabilité, la transparence et la sécurité des données</strong>. Contrairement à une base de données classique, elle fonctionne sans organe central de contrôle, ce qui la rend résistante aux manipulations et aux attaques centralisées.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Section 4: Méthode */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8 flex items-center gap-3">
              <Zap className="h-8 w-8 text-primary" />
              Comment j&apos;ai procédé
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Pour effectuer ma veille technologique, j&apos;ai utilisé une méthode simple mais régulière. Mon objectif était de recevoir automatiquement des informations récentes sur la blockchain afin de suivre son évolution sans faire une recherche manuelle en permanence.
            </p>
            
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { step: "1", titre: "Choix du sujet", desc: "Sélection de la blockchain comme domaine de veille" },
                { step: "2", titre: "Mots-clés", desc: "Identification de mots-clés pertinents et spécifiques" },
                { step: "3", titre: "Outils de veille", desc: "Mise en place de Google Alertes avec paramètres adaptés" },
                { step: "4", titre: "Réception", desc: "Réception automatique hebdomadaire des actualités" },
                { step: "5", titre: "Analyse", desc: "Tri et analyse des informations pertinentes" },
                { step: "6", titre: "Documentation", desc: "Mise à jour du portfolio avec les apprentissages" }
              ].map((item) => (
                <Card key={item.step} className="border-primary/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">
                        {item.step}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{item.titre}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Outils de veille */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8 flex items-center gap-3">
              <Shield className="h-8 w-8 text-primary" />
              Mes outils de veille
            </h2>
            
            <Card className="border-primary/20 mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📧</span>
                  Google Alertes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Pour effectuer ma veille technologique, j&apos;utilise <strong>Google Alertes</strong>, qui me crée des alertes toutes les semaines. Cet outil me permet d&apos;être toujours au courant des actualités que je souhaite suivre. J&apos;ai ajouté différentes sources à cette veille, comme ANSSI, Le Monde Informatique, ZDNet France, Journal du Net et la CNIL.
                </p>
                
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Fréquence</p>
                      <p className="text-sm text-muted-foreground">Hebdomadaire</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Objectif</p>
                      <p className="text-sm text-muted-foreground">Recevoir automatiquement les nouveautés</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Avantages</p>
                      <p className="text-sm text-muted-foreground">Simple, gratuit, rapide et efficace</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Mots-clés de veille</h3>
              <div className="flex flex-wrap gap-2">
                {keywordsList.map((keyword) => (
                  <Badge key={keyword} variant="secondary" className="text-sm py-2 px-3">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Sources */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4 flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-primary" />
              Mes sources d&apos;information
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              J&apos;ai choisi ces sources car elles publient des contenus sérieux et réguliers sur la cybersécurité, les nouvelles technologies, les usages professionnels de l&apos;informatique et la protection des données.
            </p>
            
            <div className="grid gap-4 sm:grid-cols-2">
              {sourcesList.map((source) => (
                <Card key={source.name} className="border-primary/20 hover:border-primary/40 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg">{source.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{source.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Actualités récentes */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-12">
              Sources et actualités suivies
            </h2>
            <p className="text-muted-foreground mb-8 text-center">
              Janvier 2026 — Mars 2026
            </p>

            <div className="space-y-6">
              {actualites.map((actu, idx) => (
                <div key={idx} className="relative pl-8">
                  <div className="absolute left-0 top-2 h-4 w-4 rounded-full bg-primary border-4 border-background" />
                  {idx < actualites.length - 1 && (
                    <div className="absolute left-[7px] top-6 bottom-0 w-0.5 bg-primary/30" />
                  )}
                  
                  <Card className="border-primary/20">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">{actu.date}</Badge>
                            <Badge variant="secondary" className="text-xs">{actu.source}</Badge>
                          </div>
                          <CardTitle className="text-lg leading-tight">{actu.titre}</CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {actu.resume}
                      </p>
                      <div className="bg-primary/5 border-l-4 border-primary p-3 rounded">
                        <p className="text-sm font-semibold text-foreground mb-1">Ce que j&apos;en retiens :</p>
                        <p className="text-sm text-muted-foreground italic">{actu.retention}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 8: Ce que j'ai appris */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8 flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-primary" />
              Ce que j&apos;ai appris
            </h2>
            
            <Card className="border-primary/20 mb-8">
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Grâce à cette veille technologique, j&apos;ai pu mieux comprendre que la blockchain ne se limite pas aux cryptomonnaies. Elle peut aussi être utilisée dans plusieurs domaines professionnels :
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  {[
                    "La sécurisation des transactions financières et commerciales",
                    "La traçabilité dans la logistique et l'agroalimentaire",
                    "L'authentification de documents et l'identité numérique",
                    "La protection des données personnelles et la conformité RGPD",
                    "La gestion d'identités numériques décentralisées",
                    "Les smart contracts pour l'automatisation de processus"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <ArrowRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  Avantages
                </h3>
                <ul className="space-y-3">
                  {avantages.map((avantage, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-green-600 mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{avantage}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-amber-600" />
                  Limites
                </h3>
                <ul className="space-y-3">
                  {limites.map((limite, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-amber-600 mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{limite}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 9: Lien avec BTS SIO SISR */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8 flex items-center gap-3">
              <BarChart3 className="h-8 w-8 text-primary" />
              Lien avec le BTS SIO SISR
            </h2>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Cette veille technologique est directement liée à ma formation en BTS SIO option SISR. Elle touche à plusieurs notions importantes de ma formation :
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {btsLinks.map((link, idx) => (
                <Card key={idx} className="border-primary/20 hover:border-primary/40 transition-colors">
                  <CardContent className="pt-6 flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{link}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Section 10: Bilan personnel */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8 flex items-center gap-3">
              <Lightbulb className="h-8 w-8 text-primary" />
              Bilan personnel
            </h2>
            
            <Card className="border-primary/20">
              <CardContent className="pt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  La réalisation de cette veille technologique m&apos;a permis de découvrir une technologie innovante et complexe, d&apos;apprendre à utiliser un outil de veille comme Google Alertes de manière structurée, et de sélectionner des sources fiables et pertinentes.
                </p>
                <p>
                  Cette expérience a consolidé mes compétences en analyse critique d&apos;informations, en recherche documentaire et en maîtrise des évolutions technologiques—des compétences essentielles pour un professionnel en sécurité informatique et gestion des systèmes.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Section 11: Conclusion */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-background">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8 flex items-center gap-3">
              <Zap className="h-8 w-8 text-primary" />
              Conclusion
            </h2>
            
            <Card className="border-primary/20">
              <CardContent className="pt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Ma veille technologique sur la blockchain m&apos;a permis d&apos;explorer un sujet actuel, technique et en lien direct avec mon parcours en BTS SIO SISR. Grâce à Google Alertes et à des sources spécialisées sérieuses, j&apos;ai pu suivre les évolutions de cette technologie et mieux comprendre ses usages pratiques, ses avantages concrets et ses enjeux réels.
                </p>
                <p>
                  Cette démarche de veille technologique m&apos;a montré l&apos;importance de rester informé des innovations dans un secteur en rapide évolution. Elle constitue une compétence clé pour ma future carrière en tant que spécialiste en sécurité informatique et administration des réseaux.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Section 12: Sitographie */}
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8">
              Sitographie et sources
            </h2>
            
            <Card className="border-primary/20">
              <CardContent className="pt-6">
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <div>
                      <p className="font-semibold text-foreground">ANSSI (Agence Nationale de la Sécurité des Systèmes d&apos;Information)</p>
                      <p>https://www.anssi.gouv.fr</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <div>
                      <p className="font-semibold text-foreground">Le Monde Informatique</p>
                      <p>https://www.lemondeinformatique.fr</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <div>
                      <p className="font-semibold text-foreground">ZDNet France</p>
                      <p>https://www.zdnet.fr</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <div>
                      <p className="font-semibold text-foreground">Journal du Net</p>
                      <p>https://www.journaldunet.com</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <div>
                      <p className="font-semibold text-foreground">CNIL (Commission Nationale de l&apos;Informatique et des Libertés)</p>
                      <p>https://www.cnil.fr</p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
