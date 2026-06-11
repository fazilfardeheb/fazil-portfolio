import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Search, Shield, Zap, CheckCircle2, AlertCircle, Link as LinkIcon } from "lucide-react"
import Image from "next/image"

const actualites = [
  {
    id: 1,
    date: "Janvier 2026",
    source: "ZDNet France",
    titre: "Bourse : comment le moteur Pillar du NYSE s'adapte à la blockchain",
    resume:
      "Cet article montre que la blockchain ne concerne pas uniquement les cryptomonnaies, mais aussi les infrastructures financières traditionnelles.",
    retiens: "la blockchain est de plus en plus envisagée comme une technologie d'infrastructure.",
    sourceUrl: "https://www.zdnet.fr/actualites/bourse-comment-le-moteur-pillar-du-nyse-sadapte-a-la-blockchain-488823.htm",
  },
  {
    id: 2,
    date: "Février 2026",
    source: "Journal du Net",
    titre: "Stablecoins : les quatre lignes de fracture qui redessinent les paiements en 2026",
    resume:
      "L'article met en avant le rôle croissant des stablecoins dans les paiements numériques et l'évolution des usages blockchain dans les services financiers.",
    retiens: "la blockchain évolue vers des usages plus concrets dans les paiements.",
    sourceUrl: "https://www.journaldunet.com/fintech/1548051-stablecoins-les-quatre-lignes-de-fracture-qui-redessinent-les-paiements-en-2026/",
  },
  {
    id: 3,
    date: "Février 2026",
    source: "ZDNet France",
    titre: "Effondrement du Bitcoin : analyse d'une correction technique",
    resume:
      "Cet article illustre la volatilité du marché crypto, tout en montrant que l'intérêt pour les usages blockchain continue de progresser.",
    retiens: "il faut distinguer les cryptomonnaies de la technologie blockchain elle-même.",
    sourceUrl: "https://www.zdnet.fr/actualites/effondrement-du-bitcoin-analyse-dune-correction-technique-490383.htm",
  },
  {
    id: 4,
    date: "Février 2026",
    source: "Journal du Net",
    titre: "Stablecoins, IA, commerce agentique… les tendances fintech 2026",
    resume:
      "Cet article présente plusieurs tendances numériques pour 2026, dont la place croissante des infrastructures blockchain dans la finance numérique.",
    retiens: "la blockchain s'intègre progressivement dans les services financiers modernes.",
    sourceUrl: "https://www.journaldunet.com/fintech/1547675-stablecoins-ia-commerce-agentique-les-10-tendances-de-la-fintech-et-des-paiements-en-2026-selon-juniper-research/",
  },
  {
    id: 5,
    date: "Mars 2026",
    source: "ZDNet France",
    titre: "BNP Paribas s'essaie à la tokenisation de fonds sur la blockchain Ethereum",
    resume:
      "L'article montre qu'une grande banque comme BNP Paribas expérimente la blockchain pour la tokenisation d'actifs financiers sur Ethereum.",
    retiens: "les grandes entreprises testent désormais des usages concrets de la blockchain.",
    sourceUrl: "https://www.zdnet.fr/actualites/bnp-paribas-sessaie-a-la-tokenisation-de-fonds-sur-la-blockchain-ethereum-490897.htm",
  },
  {
    id: 6,
    date: "Mars 2026",
    source: "Journal du Net",
    titre: "Sécuriser la nouvelle frontière de l'Internet à l'ère du Web3",
    resume:
      "Cet article explique les enjeux de sécurité autour du Web3, des smart contracts et des technologies décentralisées.",
    retiens: "la blockchain soulève aussi des enjeux importants en cybersécurité.",
    sourceUrl: "https://www.journaldunet.com/cybersecurite/1549041-du-blocage-a-la-detection-securiser-la-nouvelle-frontiere-de-l-internet-a-l-ere-du-web3/",
  },
]

const sources = [
  { nom: "CNIL", url: "https://www.cnil.fr" },
  { nom: "ANSSI", url: "https://www.anssi.gouv.fr" },
  { nom: "Le Monde Informatique", url: "https://www.lemondeinformatique.fr" },
  { nom: "ZDNet France", url: "https://www.zdnet.fr" },
  { nom: "Journal du Net", url: "https://www.journaldunet.com" },
]

const motsCles = [
  "blockchain",
  "sécurité blockchain",
  "actualité blockchain",
  "blockchain cybersécurité",
  "blockchain entreprise",
  "innovation blockchain",
]

export function VeilleTechSection() {
  return (
    <section id="veille" className="flex flex-col justify-center bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full">
        {/* Titre principal */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-foreground border-b-4 border-primary inline-block pb-2 mb-4">
            Ma veille technologique
          </h2>
          <p className="text-xl text-foreground font-semibold text-primary mb-3">La Blockchain</p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Dans le cadre de mon BTS SIO option SISR, j'ai mis en place une veille technologique afin de suivre les
            évolutions d'un domaine informatique innovant et en constante évolution. Pour cette veille, j'ai choisi la
            blockchain.
          </p>
        </div>

        {/* Définition Veille Technologique */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card className="border-l-4 border-l-primary bg-muted/50">
            <CardContent className="py-8 px-8">
              <div className="flex items-center gap-3 mb-4">
                <Search className="h-8 w-8 text-primary flex-shrink-0" />
                <h3 className="text-2xl font-bold text-foreground">Qu'est-ce que la veille technologique ?</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                La veille technologique est une démarche qui consiste à surveiller les évolutions techniques, les
                innovations et les usages dans un domaine précis. Elle permet de rester informé des nouveautés,
                d'anticiper les changements et d'enrichir ses connaissances professionnelles.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Mon sujet de veille */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Mon sujet de veille : la blockchain</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                J'ai choisi la blockchain comme sujet de veille technologique. La blockchain est une technologie de
                stockage et de transmission d'informations, apparue à partir de 2008.
              </p>
              <p>
                Elle fonctionne comme une base de données partagée, sécurisée et distribuée entre plusieurs utilisateurs
                d'un réseau. Les informations sont regroupées dans des blocs reliés entre eux de manière chronologique.
              </p>
              <p>
                Cette technologie permet de garantir la traçabilité, la transparence et la sécurité des données.
                Contrairement à une base de données classique, elle fonctionne sans organe central de contrôle.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Pourquoi ce sujet */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Pourquoi j'ai choisi ce sujet</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                J'ai choisi ce thème car la blockchain est une technologie de plus en plus utilisée dans plusieurs
                domaines : cybersécurité, transactions numériques, systèmes décentralisés, traçabilité des données et
                infrastructures numériques modernes.
              </p>
              <p>
                En tant qu'étudiant en SISR, ce sujet me paraît pertinent car il touche à la sécurité, à la fiabilité
                des échanges, au fonctionnement des réseaux et à la protection des données.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Comment j'ai procédé */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Comment j'ai procédé</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Pour effectuer ma veille technologique, j'ai utilisé une méthode simple mais régulière. Mon objectif
                était de recevoir automatiquement des informations récentes sur la blockchain afin de suivre son
                évolution sans faire une recherche manuelle en permanence.
              </p>
              <div className="grid gap-3 mt-6">
                {[
                  "Choix du sujet de veille : la blockchain",
                  "Sélection de mots-clés pertinents",
                  "Mise en place d'outils de veille",
                  "Réception et tri des informations",
                  "Analyse des actualités importantes",
                  "Mise à jour de mon portfolio",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mes outils de veille */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Mes outils de veille</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-lg font-bold text-foreground mb-3">Outil principal : Google Alertes</h4>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Pour effectuer ma veille technologique, j'utilise Google Alertes, qui me crée des alertes toutes les
                  semaines. Cet outil me permet d'être toujours au courant des actualités que je souhaite suivre. J'ai
                  ajouté différentes sources à cette veille, comme ANSSI, Le Monde Informatique, ZDNet France, Journal
                  du Net et la CNIL.
                </p>

                <div className="grid gap-4 sm:grid-cols-2 mb-6">
                  <div className="bg-muted/50 p-4 rounded-lg border border-border">
                    <p className="text-sm font-semibold text-foreground mb-2">Fréquence</p>
                    <p className="text-sm text-muted-foreground">Hebdomadaire</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg border border-border">
                    <p className="text-sm font-semibold text-foreground mb-2">Objectif</p>
                    <p className="text-sm text-muted-foreground">Recevoir automatiquement les nouveautés</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">Mots-clés suivis</h4>
                <div className="flex flex-wrap gap-2">
                  {motsCles.map((mot) => (
                    <Badge key={mot} variant="secondary">
                      {mot}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mes sources */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Mes sources d'information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                J'ai choisi ces sources car elles publient des contenus sérieux et réguliers sur la cybersécurité, les
                nouvelles technologies, les usages professionnels de l'informatique et la protection des données.
              </p>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {sources.map((source) => (
                  <a
                    key={source.nom}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-lg border border-border bg-muted/50 hover:bg-muted transition-colors flex items-center justify-between group"
                  >
                    <span className="font-medium text-foreground text-sm">{source.nom}</span>
                    <LinkIcon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actualités */}
        <div className="mx-auto max-w-4xl mb-12">
          <div className="mb-8">
            <h3 className="text-3xl font-bold tracking-tight text-foreground mb-2">Actualités récentes suivies</h3>
            <p className="text-muted-foreground">Sources et actualités suivies de janvier 2026 à mars 2026</p>
          </div>

          <div className="space-y-4">
            {actualites.map((actu) => (
              <Card key={actu.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="text-sm font-semibold text-primary mb-1">{actu.date}</p>
                      <p className="text-xs text-muted-foreground">{actu.source}</p>
                    </div>
                    <a
                      href={actu.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-primary hover:underline flex-shrink-0"
                    >
                      <LinkIcon className="h-3 w-3" />
                      Source
                    </a>
                  </div>

                  <h4 className="text-lg font-bold text-foreground mb-3">{actu.titre}</h4>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-1">Résumé</p>
                      <p className="text-sm text-muted-foreground">{actu.resume}</p>
                    </div>
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
                      <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-wide mb-1">
                        Ce que j'en retiens
                      </p>
                      <p className="text-sm text-muted-foreground">{actu.retiens}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Ce que j'ai appris */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Ce que j'ai appris</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Grâce à cette veille technologique, j'ai pu mieux comprendre que la blockchain ne se limite pas aux
                cryptomonnaies. Elle peut aussi être utilisée dans :
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "la sécurisation des transactions",
                  "la traçabilité dans la logistique",
                  "l'authentification de documents",
                  "la protection des données",
                  "la gestion d'identités numériques",
                  "les smart contracts",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Avantages et Limites */}
        <div className="mx-auto max-w-4xl mb-12">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                  Avantages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {[
                    "sécurité renforcée",
                    "transparence",
                    "traçabilité",
                    "réduction des intermédiaires",
                    "fiabilité des données",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-amber-500">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <AlertCircle className="h-6 w-6 text-amber-600" />
                  Limites
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {[
                    "complexité technique",
                    "coûts de mise en place",
                    "consommation énergétique selon les blockchains",
                    "cadre juridique encore en évolution",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Lien avec BTS SIO */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card className="border-l-4 border-l-primary bg-primary/5">
            <CardHeader>
              <CardTitle className="text-2xl">Lien avec le BTS SIO option SISR</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-muted-foreground leading-relaxed">
                Cette veille technologique est directement liée à ma formation en BTS SIO option SISR. Elle touche à
                plusieurs notions importantes :
              </p>
              <ul className="space-y-2">
                {[
                  "sécurité informatique",
                  "gestion des systèmes et réseaux",
                  "protection des données",
                  "fiabilité des infrastructures",
                  "circulation sécurisée des informations",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Shield className="h-4 w-4 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Bilan personnel */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Bilan personnel</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground leading-relaxed">
              <p>
                La réalisation de cette veille technologique m'a permis de découvrir une technologie innovante,
                d'apprendre à utiliser un outil de veille comme Google Alertes, de sélectionner des sources fiables et
                de développer mes compétences d'analyse et de recherche.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Conclusion */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card className="border-primary/30 bg-muted/50">
            <CardContent className="py-8 px-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Conclusion</h3>
              <p className="text-muted-foreground leading-relaxed">
                Pour conclure, ma veille technologique sur la blockchain m'a permis d'explorer un sujet actuel, technique
                et en lien avec mon parcours en BTS SIO SISR. Grâce à Google Alertes et à différentes sources
                spécialisées, j'ai pu suivre les évolutions de cette technologie et mieux comprendre ses usages, ses
                avantages et ses enjeux.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Sitographie */}
        <div className="mx-auto max-w-4xl mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Sitographie</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {[
                  { titre: "CNIL", url: "https://www.cnil.fr" },
                  { titre: "ANSSI", url: "https://www.anssi.gouv.fr" },
                  { titre: "Le Monde Informatique", url: "https://www.lemondeinformatique.fr" },
                  { titre: "ZDNet France", url: "https://www.zdnet.fr" },
                  { titre: "Journal du Net", url: "https://www.journaldunet.com" },
                ].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-sm flex items-center gap-2 group"
                    >
                      <LinkIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      {item.titre}
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Capture d'écran Google Alertes */}
        <div className="mx-auto max-w-4xl">
          <div className="mb-6">
            <h3 className="text-2xl font-bold tracking-tight text-foreground mb-6">Capture d'écran de Google Alertes</h3>
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <div className="relative bg-white rounded-lg overflow-hidden">
                  <div className="relative w-full aspect-video">
                    <Image
                      src="/images/google-alertes.png"
                      alt="Capture d'écran de Google Alertes montrant 6 alertes configurées sur la blockchain"
                      fill
                      className="object-contain object-center"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
                      priority={false}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Configuration de Google Alertes avec 6 alertes différentes sur la blockchain
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
