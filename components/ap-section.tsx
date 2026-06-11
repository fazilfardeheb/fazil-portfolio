import { Briefcase, Zap, Award } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

const apActivites1 = [
  {
    id: "ap-1-1",
    titre: "Déploiement et configuration de GLPI sur serveur Debian",
    badge: "Activité 1/2",
    contexte: "Dans le cadre de ma formation en BTS SIO option SISR, j'ai réalisé une activité de professionnalisation portant sur l'installation et la configuration de GLPI, une application web de gestion de parc informatique et de support utilisateur. Cette activité a été mise en place sur un serveur Debian 12 déjà utilisé avec OCS Inventory. L'objectif était de disposer d'un outil centralisé pour l'inventaire du matériel et la gestion des demandes d'assistance.",
    objectifs: [
      "Installer GLPI sur un serveur Debian",
      "Rendre l'application accessible depuis un navigateur web",
      "Configurer la base de données nécessaire au fonctionnement",
      "Corriger les alertes de sécurité après installation",
      "Connecter GLPI à OCS Inventory via un plugin",
      "Mettre en place une solution de gestion de parc et de tickets",
    ],
    technologies: ["Debian 12", "Apache2", "MariaDB", "PHP 8.2", "GLPI 10", "OCS Inventory", "Machine virtuelle", "Navigateur web"],
    realisation: [
      "J'ai d'abord préparé le serveur en mettant à jour le système et en vérifiant les services déjà présents. J'ai ensuite configuré l'environnement nécessaire au fonctionnement de GLPI avec Apache, MariaDB et PHP. Après cela, j'ai créé la base de données dédiée, téléchargé les fichiers de GLPI, placé l'application dans l'arborescence du serveur web et ajusté les droits d'accès.",
      "Une fois l'installation lancée depuis le navigateur, j'ai finalisé la configuration via l'assistant web. J'ai ensuite supprimé les éléments d'installation inutiles, modifié les identifiants par défaut et sécurisé l'instance. Enfin, j'ai installé le plugin permettant la liaison avec OCS Inventory pour remonter les équipements dans GLPI.",
    ],
    bilan: "Cette activité m'a permis de renforcer mes compétences en administration système et en déploiement de services web. J'ai appris à installer et configurer une application métier dans un environnement Linux, à gérer les droits, à configurer une base de données et à sécuriser un service après installation. Cette expérience m'a également permis de mieux comprendre l'intérêt d'un outil comme GLPI dans la gestion du support informatique et du parc matériel.",
    competences: [
      "Gérer le patrimoine informatique",
      "Recenser et identifier les ressources numériques",
      "Mettre à disposition des utilisateurs un service informatique",
      "Déployer un service",
      "Réaliser les tests d'intégration et de validation",
      "Accompagner les utilisateurs dans la prise en main d'un service",
      "Répondre aux incidents et aux demandes d'assistance",
      "Traiter des demandes liées aux services réseau, système et applicatifs",
    ],
    competencesValidees: ["1.1", "1.3", "2.3", "5.1", "5.2"],
  },
  {
    id: "ap-1-2",
    titre: "Installation et mise en service d'un serveur web Apache",
    badge: "Activité 2/2",
    contexte: "Dans le cadre de ma formation en BTS SIO option SISR, j'ai réalisé une activité professionnelle portant sur l'installation et la configuration d'un serveur web Apache sur une machine Linux. Au-delà de la mise en place du service HTTP, l'objectif était également de participer à l'évolution d'un site web interne en ajoutant une fonctionnalité d'affichage de données issues de l'organisation : un inventaire matériel simple, accessible via une page PHP reliée à une base de données MariaDB.",
    objectifs: [
      "Installer et configurer le serveur web Apache",
      "Vérifier le fonctionnement du service HTTP",
      "Rendre le serveur accessible depuis un navigateur",
      "Installer PHP et MariaDB pour permettre l'affichage dynamique de données",
      "Créer une base de données contenant un inventaire matériel",
      "Développer une page PHP affichant les équipements de l'organisation",
      "Vérifier la configuration, les journaux du service et le bon affichage des données",
      "Comprendre la structure d'un hébergement web avec contenu dynamique sous Linux",
    ],
    technologies: ["Linux Debian", "Apache2", "PHP 8", "MariaDB", "SQL", "HTML/CSS", "Terminal Linux", "Navigateur web", "Réseau local", "Éditeur nano"],
    realisation: [
      "J'ai commencé par mettre à jour le système puis installé Apache avec le gestionnaire de paquets. J'ai vérifié l'état du service avec systemctl et testé l'accès au serveur via localhost puis via l'adresse IP de la machine.",
      "J'ai ensuite installé PHP et le module Apache correspondant (libapache2-mod-php) ainsi que MariaDB pour la gestion de la base de données. J'ai créé une base nommée inventaire_parc et une table equipements contenant les colonnes id, nom, type, numero_serie et date_acquisition.",
      "J'ai inséré quelques enregistrements de test représentant des équipements informatiques de l'organisation (ordinateurs, imprimantes, switches). Puis j'ai développé une page inventaire.php qui se connecte à la base MariaDB, exécute une requête SELECT et affiche les résultats sous forme de tableau HTML mis en forme avec du CSS basique.",
      "Enfin, j'ai vérifié la configuration avec apache2ctl configtest, consulté les logs dans /var/log/apache2, et validé que la page d'inventaire s'affichait correctement dans le navigateur avec les données issues de la base.",
    ],
    resultat: "À la fin de l'activité, le serveur Apache était installé, démarré et accessible depuis un navigateur. La page d'inventaire affichait dynamiquement les équipements stockés dans la base MariaDB, prouvant le bon fonctionnement de la pile LAMP et la capacité du serveur à exploiter des données de l'organisation.",
    competences: [
      "Déployer un service web",
      "Installer et configurer un service réseau (Apache, PHP, MariaDB)",
      "Vérifier l'état d'un service Linux",
      "Mettre à disposition un contenu web dynamique",
      "Gérer les droits d'accès sur les fichiers",
      "Contrôler le fonctionnement d'un serveur web",
      "Consulter et interpréter des journaux système",
      "Participer à l'évolution d'un site web en ajoutant une fonctionnalité d'affichage de données",
    ],
    bilan: "Cette activité m'a permis de comprendre le fonctionnement d'un serveur web Apache dans un environnement Linux et d'aller plus loin en intégrant PHP et MariaDB pour afficher des données dynamiques. J'ai appris à installer la pile LAMP, à créer une base de données simple, et à développer une page PHP exploitant des informations de l'organisation. Cette expérience illustre ma capacité à participer à l'évolution d'un site web en réponse à un besoin métier.",
    competencesValidees: ["1.1", "3.3", "5.1", "5.2"],
  },
]

const apActivites2 = [
  {
    id: "ap-2-1",
    titre: "Connexion sécurisée en VPN avec pfSense et OpenVPN",
    badge: "Activité 1/2",
    contexte: "Dans le cadre de ma formation en BTS SIO option SISR, j'ai réalisé une activité de professionnalisation portant sur la mise en place d'une connexion VPN sécurisée avec pfSense et OpenVPN. L'objectif de cette activité était de permettre un accès distant sécurisé à une infrastructure réseau interne, tout en appliquant des règles de filtrage adaptées et en vérifiant le bon fonctionnement des échanges chiffrés.",
    presentation: "Ce TP m'a permis de découvrir la mise en œuvre d'un accès distant sécurisé à travers pfSense. J'y ai configuré une autorité de certification, créé les certificats nécessaires au serveur et à l'utilisateur, mis en place la configuration OpenVPN, exporté le profil de connexion puis défini les règles de pare-feu nécessaires pour autoriser les flux utiles depuis le tunnel VPN. La phase de test m'a ensuite permis de vérifier la connectivité et de constater, à l'aide de Wireshark, que les paquets échangés étaient bien chiffrés.",
    objectifs: [
      "Mettre en place un serveur VPN sous pfSense avec OpenVPN",
      "Créer les éléments de confiance nécessaires à la connexion sécurisée",
      "Générer un certificat serveur et un certificat utilisateur",
      "Permettre un accès distant aux ressources internes",
      "Configurer les règles de pare-feu adaptées",
      "Vérifier le fonctionnement du tunnel VPN et le chiffrement des échanges",
    ],
    technologies: ["pfSense", "OpenVPN", "Autorité de certification", "Serveur web", "Règles de pare-feu", "Wireshark", "Domaine de test domfard.local"],
    realisation: [
      "J'ai commencé par créer l'autorité de certification, afin de pouvoir gérer la confiance nécessaire au fonctionnement du VPN. J'ai ensuite généré un certificat pour le serveur, puis créé un utilisateur avec son propre certificat pour permettre l'authentification au service VPN.",
      "Dans un second temps, j'ai réalisé la configuration OpenVPN sur pfSense, puis exporté la configuration afin de pouvoir l'utiliser côté client. Une fois cette partie terminée, j'ai mis en place les règles de pare-feu nécessaires au fonctionnement du tunnel. Trois règles principales ont été définies : l'autorisation de la connexion au tunnel VPN depuis l'extérieur, l'autorisation d'une connexion SSH vers le serveur web depuis le VPN, ainsi que l'autorisation des requêtes ICMP vers le réseau interne depuis le tunnel.",
      "Enfin, j'ai effectué plusieurs tests de fonctionnement. L'analyse sous Wireshark m'a permis d'observer le passage des paquets liés aux tests de ping et de vérifier que les communications circulant dans le tunnel étaient bien chiffrées. Une règle supplémentaire a ensuite été ajoutée pour permettre l'accès HTTP au site hébergé.",
    ],
    resultat: "Cette activité a permis d'obtenir un accès distant fonctionnel à l'infrastructure via un tunnel VPN sécurisé. Les connexions vers certaines ressources internes ont été autorisées de manière contrôlée grâce aux règles de filtrage, et l'analyse réseau a confirmé que les échanges étaient bien protégés par chiffrement.",
    bilan: "Cette activité m'a permis de mieux comprendre le rôle d'un pare-feu dans la sécurisation des accès distants. J'ai appris à configurer un service OpenVPN dans pfSense, à gérer des certificats, à définir des règles de filtrage précises et à valider le fonctionnement du tunnel par des tests réseau. Cette AP a renforcé mes compétences en réseau, en sécurité et en administration d'infrastructure.",
    competences: [
      "Mettre en place un accès distant sécurisé",
      "Configurer un pare-feu et un service VPN",
      "Gérer des certificats et une autorité de certification",
      "Définir des règles de filtrage réseau",
      "Tester la connectivité entre plusieurs segments réseau",
      "Analyser les flux réseau avec Wireshark",
      "Sécuriser l'accès à des services internes",
    ],
    competencesValidees: ["1.3", "1.6", "2.2", "5.1", "5.2"],
  },
  {
    id: "ap-2-2",
    titre: "Installation et configuration d'un NAS TrueNAS",
    badge: "Activité 2/2",
    contexte: "Dans le cadre de ma formation en BTS SIO option SISR, j'ai réalisé une activité de professionnalisation portant sur l'installation et la configuration d'un NAS TrueNAS. L'objectif était de mettre en place un espace de stockage réseau sécurisé et accessible dans un environnement Windows de domaine, en utilisant à la fois un pool RAID, un disque iSCSI et un partage réseau.",
    presentation: "Ce TP m'a permis de mieux comprendre le fonctionnement de TrueNAS. Je l'avais déjà installé pendant mon stage de 2e année, mais je n'avais pas encore eu l'occasion de vraiment l'utiliser ni d'en approfondir le fonctionnement. J'y ai configuré un pool de stockage en RAID 1, mis à disposition un disque iSCSI visible sur le contrôleur de domaine, puis créé un dossier partagé accessible depuis un poste client. Une partie non guidée m'a également permis de tester un autre niveau de RAID afin de vérifier la tolérance de panne.",
    objectifs: [
      "Installer et configurer TrueNAS",
      "Créer un pool de stockage en RAID 1",
      "Mettre à disposition un disque iSCSI",
      "Vérifier la visibilité du disque sur le contrôleur de domaine",
      "Créer un dossier PartageTrueNAS",
      "Partager ce dossier en écriture pour les utilisateurs",
      "Monter le partage depuis un poste client",
      "Tester un autre système RAID et vérifier la tolérance de panne",
    ],
    technologies: ["TrueNAS", "Environnement virtualisé", "Windows Server / contrôleur de domaine", "Poste client Windows", "Protocole iSCSI", "Partage réseau SMB", "RAID 1 et RAID 5", "Système de fichiers NTFS"],
    realisation: [
      "J'ai d'abord configuré un pool de stockage nommé NAS-RAID-50Go avec une topologie de type MIRROR, équivalente à un RAID 1, utilisant deux disques. Le pool était en état Online avec une capacité utilisable de 47,48 GiB.",
      "J'ai ensuite configuré une cible iSCSI sur TrueNAS afin de mettre un disque à disposition du contrôleur de domaine. Après connexion avec l'initiateur iSCSI côté Windows Server, le volume partageTrueNAS (F:) était correctement monté, formaté et visible dans l'explorateur de fichiers avec une capacité de 39,9 Go.",
      "Une fois ce disque accessible, j'ai créé un répertoire nommé PartageTrueNAS puis je l'ai partagé en écriture pour les utilisateurs. J'ai configuré à la fois les permissions de partage et les permissions NTFS. Depuis un poste client, j'ai monté le partage réseau et vérifié que l'accès au dossier fonctionnait correctement.",
      "Dans la partie non guidée, j'ai ajouté un disque de 30 Go afin de mettre en place un RAID 5. J'ai ensuite testé son fonctionnement en détachant un disque sur trois. Après redémarrage et actualisation de l'interface TrueNAS, j'ai constaté que malgré la perte d'un disque, l'accès au partage restait possible grâce au fonctionnement du RAID 5 basé sur la parité.",
    ],
    resultat: "Pool RAID 1 fonctionnel dans TrueNAS — disque iSCSI visible et utilisable sur le contrôleur de domaine — dossier PartageTrueNAS partagé en écriture — accès fonctionnel depuis un poste client — mise en place d'un RAID 5 — validation de la tolérance de panne après retrait d'un disque",
    bilan: "Cette activité m'a permis de mieux comprendre le rôle d'un NAS dans une infrastructure réseau. J'ai appris à configurer un stockage centralisé avec TrueNAS, à utiliser iSCSI pour présenter un disque à un serveur Windows, à gérer un partage réseau avec les bons droits d'accès, et à comparer plusieurs niveaux de RAID en fonction de leurs avantages et de leurs limites.",
    competences: [
      "Installer et configurer un service de stockage réseau",
      "Mettre en place un pool RAID",
      "Utiliser le protocole iSCSI",
      "Intégrer un stockage dans un environnement Windows Server",
      "Configurer un partage réseau et les permissions NTFS",
      "Tester l'accès depuis un poste client",
      "Analyser la tolérance de panne d'un système RAID",
    ],
    competencesValidees: ["1.1", "1.4", "2.2", "4.1", "4.2", "5.1", "5.2"],
  },
]

interface ApActivite {
  id: string
  titre: string
  badge: string
  resume?: string
  contexte: string
  presentation?: string
  objectifs: string[]
  technologies: string[]
  realisation: string[]
  resultat?: string
  bilan: string
  competences: string[]
  competencesValidees?: string[]
  captures?: Array<{ nom: string; legende: string }>
  versionCourte?: string
}

function ApAccordionItem({ ap }: { ap: ApActivite }) {
  return (
    <AccordionItem value={ap.id} className="border rounded-xl border-border overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <AccordionTrigger className="px-6 py-4 hover:bg-muted/50 transition-colors">
        <div className="text-left w-full pr-4">
          <h4 className="text-lg font-bold text-foreground leading-tight">{ap.titre}</h4>
          <p className="text-sm text-primary font-medium mt-1">{ap.badge}</p>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-6 py-4 space-y-6 border-t border-border bg-muted/20">
        {/* Résumé exécutif (si présent) */}
        {ap.resume && (
          <>
            <div className="bg-blue-500/5 border border-blue-500/20 p-4 rounded-lg">
              <h5 className="text-sm font-bold text-blue-700 dark:text-blue-400 mb-2">Résumé exécutif</h5>
              <p className="text-sm text-muted-foreground leading-relaxed">{ap.resume}</p>
            </div>
            <div className="h-px bg-border" />
          </>
        )}

        {/* Contexte */}
        <div>
          <h5 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-primary" />
            Contexte
          </h5>
          <p className="text-sm text-muted-foreground leading-relaxed">{ap.contexte}</p>
        </div>

        <div className="h-px bg-border" />

        {/* Présentation du TP (si présent) */}
        {ap.presentation && (
          <>
            <div>
              <h5 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                Présentation du TP
              </h5>
              <p className="text-sm text-muted-foreground leading-relaxed">{ap.presentation}</p>
            </div>
            <div className="h-px bg-border" />
          </>
        )}

        {/* Objectifs */}
        <div>
          <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" />
            Objectifs
          </h5>
          <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
            {ap.objectifs.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </div>

        <div className="h-px bg-border" />

        {/* Environnement technique */}
        <div>
          <h5 className="text-sm font-bold text-foreground mb-3">Environnement technologique</h5>
          <div className="flex flex-wrap gap-2">
            {ap.technologies.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <div className="h-px bg-border" />

        {/* Réalisation */}
        <div>
          <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" />
            Réalisation
          </h5>
          {ap.realisation.map((para, idx) => (
            <p key={idx} className="text-sm text-muted-foreground leading-relaxed mb-4">
              {para}
            </p>
          ))}
        </div>

        {/* Résultat obtenu (si présent) */}
        {ap.resultat && (
          <>
            <div className="h-px bg-border" />
            <div className="bg-blue-500/10 border border-blue-500/30 p-4 rounded-lg">
              <h5 className="text-sm font-bold text-blue-700 dark:text-blue-400 mb-2">Résultats obtenus</h5>
              <p className="text-sm text-muted-foreground leading-relaxed">{ap.resultat}</p>
            </div>
          </>
        )}

        {/* Bilan */}
        <div className="h-px bg-border" />
        <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-lg">
          <h5 className="text-sm font-bold text-green-700 dark:text-green-400 mb-2">Bilan</h5>
          <p className="text-sm text-muted-foreground leading-relaxed">{ap.bilan}</p>
        </div>

        {/* Compétences mobilisées */}
        <div className="h-px bg-border" />
        <div>
          <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" />
            Compétences mobilisées
          </h5>
          <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
            {ap.competences.map((comp, idx) => (
              <li key={idx}>{comp}</li>
            ))}
          </ul>
        </div>
      </AccordionContent>
    </AccordionItem>
  )
}

export function ApSection() {
  return (
    <section id="ap" className="min-h-screen flex flex-col justify-center py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl border-b-4 border-primary inline-block pb-2">
            Activites Professionnelles
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">Les AP realisees en cours durant ma formation</p>
        </div>

        {/* AP 1ère année */}
        <div id="ap-1" className="mx-auto mt-16 max-w-3xl scroll-mt-24">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold tracking-tight text-foreground border-b-4 border-primary inline-block pb-2">
              AP 1ere annee
            </h3>
            <p className="mt-4 text-muted-foreground">Activites professionnelles realisees durant la premiere annee de BTS SIO</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {apActivites1.map((ap) => (
              <ApAccordionItem key={ap.id} ap={ap} />
            ))}
          </Accordion>
        </div>

        {/* AP 2ème année */}
        <div id="ap-2" className="mx-auto mt-16 max-w-3xl scroll-mt-24">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold tracking-tight text-foreground border-b-4 border-primary inline-block pb-2">
              AP 2eme annee
            </h3>
            <p className="mt-4 text-muted-foreground">Activites professionnelles realisees durant la deuxieme annee de BTS SIO</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {apActivites2.map((ap) => (
              <ApAccordionItem key={ap.id} ap={ap} />
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

export default ApSection
