import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Calendar, MapPin, Clock, FileText, ExternalLink, Zap, Target, Settings, CheckCircle2, Award } from "lucide-react"
import Image from "next/image"

const semainesStage = [
  {
    numero: 1,
    titre: "Semaine 1",
    dates: "05/01 - 09/01",
    taches: [
      {
        titre: "Découverte NAS Synology",
        description:
          "Compréhension du rôle du NAS dans l'infrastructure réseau et exploration de l'interface DSM (DiskStation Manager).",
      },
      {
        titre: "Initiation à Docker",
        description:
          "Installation de Docker sur un mini-serveur Minisforum MS-R1 Mini WorkStation (CPU ARM, Debian 12). Apprentissage des concepts de conteneurisation et de déploiement de services.",
      },
      {
        titre: "Virtualisation avec Lierfang",
        description:
          "Installation du TrueNAS sur une machine virtuelle via Lierfang (plateforme similaire à Proxmox, orientée IA). Gestion des VM via MobaXterm (SSH).",
        liens: [
          {
            url: "/images/image.png",
            label: "Photo interface Lierfang",
          },
          {
            url: "/images/image-20-281-29.png",
            label: "Photo interface TrueNAS",
          },
        ],
      },
    ],
  },
  {
    numero: 2,
    titre: "Semaine 2",
    dates: "12/01 - 16/01",
    taches: [
      {
        titre: "Tests DSM Synology 7.2",
        description:
          "Installation de DSM Synology version 7.2 à l'aide d'un ISO provenant de GitHub, sur un PC physique dédié aux tests. Choix du modèle SA6400 afin de reproduire fidèlement l'environnement du NAS Synology utilisé en entreprise.",
        liens: [
          {
            url: "https://github.com/AuxXxilium/arc/releases/tag/1.5.2",
            label: "Lien iso",
          },
          {
            url: "/images/image-201.jpeg",
            label: "Photo après l'installation",
          },
        ],
      },
      {
        titre: "Configuration et administration Synology",
        description:
          "Création et configuration d'un compte administrateur Synology à mon nom. Paramétrage initial du système DSM et prise en main de l'interface ainsi que des fonctionnalités principales.",
        liens: [
          {
            url: "/images/image-202.jpeg",
            label: "Photo pendant la configuration ",
          },
        ],
      },
      {
        titre: "Installation manuelle d'applications (.spk)",
        description:
          "Installation manuelle d'applications Synology via des fichiers .spk à l'aide du centre de paquets, dans le but de tester des fonctionnalités spécifiques non disponibles par défaut.",
        liens: [
          {
            url: "https://www.synology.com/fr-fr/support/download/SA6400?version=7.3#packages",
            label: "Lien de téléchargement de fichiers .spk",
          },
        ],
      },
      {
        titre: "Tests d'intelligence artificielle Synology",
        description:
          "Réalisation de tests d'applications d'intelligence artificielle Synology afin de vérifier leur fonctionnement et leur compatibilité. Objectif : valider un futur déploiement sur le NAS Synology de production, tout en évitant tout risque pour les données clients grâce à un environnement de test dédié.",
      },
      {
        titre: "Support et maintenance à distance des clients",
        description:
          "Réalisation de mises à jour logicielles sur les postes clients à l'aide de l'application RemoteSupport, permettant un accès à distance sécurisé. Accompagnement des clients par téléphone durant les interventions, explication des actions réalisées et amélioration de la qualité du support et de la relation client.",
      },
    ],
  },
  {
    numero: 3,
    titre: "Semaine 3",
    dates: "19/01 - 23/01",
    taches: [
      {
        titre: "Installation et intégration d'un poste Windows 11",
        description:
          "Installation de Windows 11 sur un mini PC Intel, configuration du poste et installation des pilotes. Intégration au domaine Active Directory de l'entreprise et vérification de l'application des stratégies de groupe (GPO). Tests de connexion et validation avant mise à disposition de l'utilisateur.",
        liens: [
          {
            url: "/images/photo.jpeg",
            label: "Photo",
          },
        ],
      },
      {
        titre: "Support et maintenance à distance",
        description:
          "Réalisation de mises à jour logicielles sur les postes clients via un outil de prise en main à distance sécurisé (RemoteSupport). Assistance téléphonique pendant les interventions, explication des actions réalisées et amélioration de la qualité du support et de la relation client.",
        liens: [
          {
            url: "/images/mise-20-c3-a0-20jour-20-c3-a0-20distance.png",
            label: "Photo",
          },
        ],
      },
      {
        titre: "Mise à jour du contrôleur réseau Omada TP-Link",
        description:
          "Mise à jour du contrôleur réseau Omada TP-Link sur une machine virtuelle Ubuntu hébergée sur Proxmox. La procédure a été réalisée en ligne de commande sur une machine de test, sans accès Internet. Transfert du fichier de mise à jour depuis un poste Windows vers la machine virtuelle, puis sauvegarde des données de configuration avant intervention. Installation manuelle de la nouvelle version du contrôleur Omada (version 6.1.0.19) et vérification du bon fonctionnement du service et de l'accès à l'interface web. Suite à la réussite de l'opération et aux tests concluants, la machine virtuelle initialement utilisée pour les tests est devenue la machine virtuelle officielle utilisée par l'entreprise pour le contrôleur Omada.",
        liens: [
          {
            url: "https://support.omadanetworks.com/us/download/software/omada-controller/",
            label: "Lien de téléchargement de la dernière version",
          },
          {
            url: "/images/interface-20omada-20apr-c3-a8s-20la-20mise-20-c3-a0-20jour.png",
            label: "Interface après la mise à jour",
          },
        ],
      },
      {
        titre: "Migration d'un poste vers Windows Pro et intégration au domaine",
        description:
          "Migration d'un poste utilisateur par acquisition et activation d'une licence Windows Pro. Intégration de l'ordinateur au domaine Active Directory de l'entreprise.",
      },
      {
        titre: "Installation et configuration d'un photocopieur Xerox",
        description:
          "Installation et mise en service d'un photocopieur multifonction Xerox VersaLink C7130 chez un client. Raccordement électrique et réseau, paramétrage de l'adresse IP, configuration du compte administrateur via l'interface Web (CWIS). Installation des pilotes et déploiement automatique via GPO dans un environnement Active Directory. Configuration du service Scan to Mail (SMTP), diagnostic et résolution des erreurs de connexion serveur (erreur SMTP 016-781). Tests complets d'impression, copie et numérisation avant validation finale.",
        liens: [
          {
            url: "/images/img-5924.jpeg",
            label: "Photo",
          },
          {
            url: "/images/img-46c5532b-30a8-4761-b3fd.jpeg",
            label: "Photo",
          },
        ],
      },
    ],
  },
  {
    numero: 4,
    titre: "Semaine 4",
    dates: "26/01 - 30/01",
    taches: [
      {
        titre: "Réinstallation complète de Windows 11 sur Minisforum X1 Pro",
        description:
          "Réinstallation complète de Windows 11 sur un mini PC Minisforum X1 Pro suite à un échec de redémarrage du système existant. L'installation a été réalisée à l'aide d'une clé USB bootable, avec suppression des anciennes partitions, configuration initiale du système et installation de l'ensemble des pilotes matériels afin d'assurer la stabilité et la compatibilité du poste.",
      },
      {
        titre: "Optimisation du réseau Wi-Fi après mise à jour Omada TP-Link",
        description:
          "Après la mise à jour du contrôleur Omada TP-Link, le réseau Wi-Fi est devenu lent et instable. Analyse et résolution : vérification des paramètres radio (canaux, puissance, interférences), redémarrage des points d'accès, ajustement des bandes de fréquence (2.4 GHz / 5 GHz), mise à jour du firmware des bornes Wi-Fi. Résultat : amélioration significative de la stabilité et du débit réseau pour les utilisateurs.",
      },
      {
        titre: "Démarches d'analyse fonctionnelle auprès d'entreprises",
        description:
          "Envoi de mails professionnels à plusieurs entreprises clientes afin de proposer une analyse fonctionnelle complète de leurs postes informatiques. But : identifier les problèmes de performance, améliorer la sécurité, optimiser les logiciels et l'organisation du poste de travail.",
      },
      {
        titre: "Support et maintenance à distance",
        description:
          "Réalisation de mises à jour logicielles sur les postes clients via un outil de prise en main à distance sécurisé (RemoteSupport). Assistance téléphonique pendant les interventions, explication des actions réalisées et amélioration de la qualité du support et de la relation client.",
      },
      {
        titre: "Découverte de Trellix",
        description:
          "J’ai découvert l’outil de sécurité Trellix, un antivirus professionnel utilisé en entreprise pour protéger les postes informatiques contre les virus, les ransomwares et les menaces réseau. Il permet de surveiller en temps réel l’activité du système, de réaliser des analyses de sécurité et de bloquer les fichiers malveillants afin d’assurer la protection des données des utilisateurs.",
      },
      {
        titre: "Utilisation de GLPI pour le suivi informatique",
        description:
          "J’ai utilisé le logiciel GLPI, un outil de gestion de parc informatique et de support technique, permettant d’inventorier les postes clients, de suivre les interventions.",
      },
      {
        titre: "Analyse fonctionnelle des PC des clients",
        description:
          "Réalisation d'analyses fonctionnelles des postes clients à l'aide d'une fiche de suivi permettant de vérifier les informations utilisateurs, les mises à jour Windows et drivers, l'espace disque, l'antivirus et l'état général des ordinateurs. Contrôle des performances des PC avec nettoyage des fichiers temporaires, suppression des anciens profils utilisateurs et évaluation de la rapidité des postes. Vérification des périphériques et détection d'éventuels dysfonctionnements matériels ou logiciels, puis rédaction d'une conclusion pour chaque poste analysé afin de proposer des actions d'optimisation ou de correction.",
      },
    ],
  },
  {
    numero: 5,
    titre: "Semaine 5",
    dates: "02/02 - 06/02",
    taches: [
      {
        titre: "Analyse fonctionnelle des postes clients",
        description:
          "J’ai réalisé des analyses fonctionnelles complètes des postes clients à l’aide de fiches de suivi, incluant la vérification de l’inventaire GLPI, des mises à jour Windows et pilotes, de l’espace disque, de la sécurité via Trellix ePO, l’optimisation des performances et la rédaction de conclusions techniques pour chaque poste.",
      },
      {
        titre: "Mise à jour du firmware d'un switch réseau",
        description:
          "Mise à jour du firmware d'un nouveau switch afin d'assurer sa stabilité, sa compatibilité avec l'infrastructure existante et la correction d'éventuelles failles de sécurité. Vérification du bon fonctionnement des ports et de la connectivité après intervention.",
      },
      {
        titre: "Restauration de sauvegardes clients avec Data Safe Restore",
        description:
          "Restauration de données clients à l'aide de l'outil Data Safe Restore en environnement Java. Contrôle de l'intégrité des fichiers restaurés, vérification de la complétude des sauvegardes et validation avec les utilisateurs finaux.",
      },
      {
        titre: "Installation et configuration de points d'accès Wi-Fi Omada SX3206HPP",
        description:
          "Connexion de deux points d'accès Omada SX3206HPP : l'un relié à un nouveau switch réseau, l'autre intégré à la baie informatique de l'entreprise. Création et paramétrage d'un SSID, configuration du portail captif et tests de couverture et de stabilité du réseau sans fil.",
      },
      {
        titre: "Configuration d'un poste informatique pour une entreprise",
        description:
          "Installation et paramétrage complet d’un PC professionnel : système d’exploitation, pilotes et logiciels métiers nécessaires à l’activité de l’entreprise. Intégration de la solution de sécurité Trellix via la console ePO (ePolicy Orchestrator) de l’entreprise pour le déploiement centralisé de l’antivirus, l’application des politiques de sécurité et la supervision du poste. Configuration réseau et vérifications finales de sécurité avant mise à disposition de l’utilisateur.",
      },
      {
        titre: "Migration d'un poste de Windows 10 vers Windows 11",
        description:
          "Migration complète d'un poste utilisateur de Windows 10 vers Windows 11, avec sauvegarde des données, mise à niveau du système, réinstallation des applications et vérification de la compatibilité matérielle et logicielle.",
      },
    ],
  },
  {
    numero: 6,
    titre: "Semaine 6",
    dates: "09/02 - 13/02",
    taches: [
      {
        titre: "Migrations de postes utilisateurs",
        description:
          "Réalisation de plusieurs migrations de postes informatiques en environnement professionnel. Sauvegarde préalable des données utilisateurs, vérification de la compatibilité matérielle, mise à niveau du système d'exploitation, réinstallation des applications métiers et contrôle du bon fonctionnement général. Intégration au domaine Active Directory et validation des stratégies de groupe (GPO) après migration.",
      },
      {
        titre: "Analyses fonctionnelles des postes clients",
        description:
          "Poursuite des analyses fonctionnelles des PC clients : contrôle des mises à jour système et pilotes, vérification de l'état de l'antivirus, analyse de l'espace disque, test des performances générales et identification d'éventuelles anomalies logicielles ou matérielles. Rédaction de comptes rendus techniques et recommandations d'optimisation pour chaque poste.",
      },
      {
        titre: "Migration majeure du serveur GLPI",
        description:
          "Réalisation d'une migration complète du serveur hébergeant GLPI. Montée de version du système d'exploitation de Debian 12 vers Debian 13, avec vérification préalable des dépendances, sauvegarde complète du système et planification de l'intervention afin de limiter l'indisponibilité du service. Installation et configuration de la version 11.0.5 de GLPI, vérification de la compatibilité des plugins, mise à jour des composants PHP et MariaDB, puis validation du bon fonctionnement de l'interface et des fonctionnalités principales (tickets, inventaire, gestion des utilisateurs).",
        liens: [
          {
            url: "https://www.glpi-project.org/fr/downloads/",
            label: "Lien Version 11.0.5 de GLPI",
          },
        ],
      },
      {
        titre: "Restauration de la base documentaire",
        description:
          "Restauration complète de la base de données ainsi que de la base documentaire (fichiers joints, historiques, documents associés). Contrôle d'intégrité des données après import, vérification de la cohérence des enregistrements et tests fonctionnels sur différents profils utilisateurs.",
      },
      {
        titre: "Résolution des conflits techniques",
        description:
          "Correction de conflits liés aux droits d'accès sur les répertoires (permissions Linux), ajustement des propriétaires (www-data) et nettoyage du cache applicatif afin de résoudre les erreurs d'affichage et d'accès. Validation finale par des tests utilisateurs garantissant la continuité de service et l'intégrité des données.",
        liens: [
          {
            url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HqVGo2Ii0pBPlcAJM5V1TUOKQusx2e.png",
            label: "Photo",
          },
          {
            url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image%20%281%29-D0eTwcBwaqmZQVz1y9ydSt6OP8w8JG.png",
            label: "Photo",
          },
        ],
      },
    ],
  },
]

export function Stage2Section() {
  return (
    <section id="stage-2" className="min-h-screen flex flex-col justify-center scroll-mt-24 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl border-b-4 border-primary inline-block pb-2">
            Stage 2ème année
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Expérience professionnelle acquise durant ma deuxième année de BTS SIO
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <Card className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <Badge variant="outline" className="mb-3">
                    2ème année
                  </Badge>
                  <CardTitle className="text-xl">Stage Carpe Diem IT</CardTitle>
                  <CardDescription className="mt-2 flex items-center gap-2 text-base">
                    <Image
                      src="/images/carpe-diem-logo.png"
                      alt="Carpe Diem IT"
                      width={32}
                      height={32}
                      className="object-contain"
                    />
                    <span>Carpe Diem IT</span>
                  </CardDescription>
                </div>

              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  05 Janvier 2026 - 13 Février 2026
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  Écully, France
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <p className="text-sm text-muted-foreground">
                Stage en administration systèmes et réseaux axé sur la gestion d'infrastructure, la virtualisation et le support technique avancé. Réalisation de projets de migration de serveurs critiques, déploiement de solutions de stockage (NAS) et optimisation de réseaux Wi-Fi d'entreprise. Maintenance préventive et curative de parcs informatiques clients.
              </p>

              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Missions principales :</p>
                <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                  <li><span className="font-medium text-foreground">Migration critique de serveur GLPI :</span> Mise à niveau de l'OS (Debian 12 vers 13) et de l'applicatif (v11.0.5). Restauration complexe de la base documentaire, correction des permissions (ACL) et résolution des conflits de cache.</li>
                  <li><span className="font-medium text-foreground">Administration NAS Synology :</span> Installation de DSM 7.2 (sur VM et physique), configuration des accès, tests de paquets (.spk) et évaluation des fonctionnalités d'Intelligence Artificielle.</li>
                  <li><span className="font-medium text-foreground">Virtualisation et Conteneurisation :</span> Déploiement de Docker sur Debian, installation de TrueNAS via Lierfang et gestion de VM sous Proxmox.</li>
                  <li><span className="font-medium text-foreground">Gestion Réseau Omada (TP-Link) :</span> Mise à jour du contrôleur réseau sur Ubuntu, mise à jour de firmwares (Switchs), installation de points d'accès (SX3206HPP) et optimisation radio du Wi-Fi.</li>
                  <li><span className="font-medium text-foreground">Administration Windows et Active Directory :</span> Installation et migration de postes (Windows 10 vers 11), réinstallation complète de systèmes (Minisforum), intégration au domaine AD et vérification des GPO.</li>
                  <li><span className="font-medium text-foreground">Sécurité et Maintenance :</span> Déploiement de l'antivirus Trellix via la console ePO, analyses fonctionnelles complètes des postes clients et mises à jour logicielles.</li>
                  <li><span className="font-medium text-foreground">Sauvegarde et Périphériques :</span> Restauration de données critiques via Data Safe Restore et configuration réseau de copieurs Xerox (Scan to Mail/SMTP).</li>
                  <li><span className="font-medium text-foreground">Support Technique :</span> Assistance utilisateurs à distance via RemoteSupport, diagnostic de pannes et gestion de la relation client.</li>
                </ul>
              </div>

              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Technologies utilisées :</p>
                <div className="flex flex-wrap gap-2">
                  {["Debian/Linux", "GLPI 11", "Proxmox", "Docker", "Synology DSM", "Réseau Omada", "Windows 11", "Active Directory", "Trellix ePO", "Xerox", "Data Safe Restore"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm font-semibold text-foreground mb-2">Compétences validées :</p>
                <div className="flex flex-wrap gap-2">
                  {["1.1", "1.3", "1.4", "1.5", "1.6", "2.1", "2.2", "2.3", "5.1", "5.2", "5.3"].map((comp) => (
                    <Badge key={comp} variant="outline" className="bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-400">
                      {comp}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Suivi hebdomadaire */}
        <div id="suivi-hebdo" className="mx-auto mt-20 max-w-4xl scroll-mt-24">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold tracking-tight text-foreground border-b-4 border-primary inline-block pb-2 mb-2">
              Suivi hebdomadaire
            </h3>
            <p className="text-muted-foreground">Compte-rendu de chaque semaine de stage chez Carpe Diem IT</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {semainesStage.map((semaine) => (
              <AccordionItem
                key={semaine.numero}
                value={`week-${semaine.numero}`}
                className="border rounded-xl border-border overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <AccordionTrigger className="px-6 py-4 hover:bg-muted/50 transition-colors">
                  <div className="text-left w-full pr-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-primary flex-shrink-0" />
                      <h4 className="text-lg font-bold text-foreground">
                        {semaine.titre}
                      </h4>
                    </div>
                    <Badge variant="secondary" className="text-xs flex-shrink-0">
                      {semaine.dates}
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 py-4 space-y-4 border-t border-border bg-muted/20">
                  {semaine.taches && semaine.taches.length > 0 ? (
                    <ul className="space-y-5">
                      {semaine.taches.map((tache, idx) => (
                        <li key={idx} className="text-sm">
                          <span className="font-semibold text-foreground text-base">{tache.titre}</span>
                          <p className="text-muted-foreground mt-2 leading-relaxed">{tache.description}</p>
                          {tache.liens && tache.liens.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {tache.liens.map((lien, lienIdx) => (
                                <a
                                  key={lienIdx}
                                  href={lien.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 text-xs font-medium hover:underline transition-colors"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                  {lien.label}
                                </a>
                              ))}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground italic">À venir...</p>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Situation Professionnelle */}
        <div id="situation-pro" className="mx-auto mt-20 max-w-4xl scroll-mt-24">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold tracking-tight text-foreground border-b-4 border-primary inline-block pb-2 mb-2">
              Situations Professionnelles
            </h3>
            <p className="text-muted-foreground">Cliquez pour voir les détails de chaque situation</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {/* Situation Professionnelle 1/4 */}
            <AccordionItem value="sp-1" className="border rounded-xl border-border overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <AccordionTrigger className="px-6 py-4 hover:bg-muted/50 transition-colors">
                <div className="text-left w-full pr-4">
                  <h4 className="text-lg font-bold text-foreground leading-tight">
                    Installation et déploiement d&apos;un photocopieur réseau
                  </h4>
                  <p className="text-sm text-primary font-medium mt-1">Situation Professionnelle 1/4</p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 py-4 space-y-6 border-t border-border bg-muted/20">
                {/* Titre de la SP */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Titre de la situation :</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Installation manuelle, configuration et déploiement automatisé d&apos;un photocopieur Xerox VersaLink C7130 via GPO
                  </p>
                </div>

                <div className="h-px bg-border" />

                {/* Contexte */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    Contexte
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Cette situation professionnelle se déroule lors de mon stage de deuxième année au sein de Carpe Diem IT.
                    J&apos;interviens chez un client disposant d&apos;une infrastructure informatique basée sur un domaine Active Directory.
                    Je suis intégré à l&apos;équipe technique et je participe à l&apos;installation d&apos;un nouveau matériel d&apos;impression dans les locaux de l&apos;entreprise.
                  </p>
                </div>

                <div className="h-px bg-border" />

                {/* Objectif */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    Objectif / Besoin
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    Le client souhaite remplacer un photocopieur multifonction et attend une solution permettant :
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                    <li>Une installation fonctionnelle et sécurisée</li>
                    <li>Une intégration dans le réseau existant</li>
                    <li>Un déploiement automatique sur les postes utilisateurs</li>
                    <li>La mise en place de la fonctionnalité Scan to Mail</li>
                    <li>Une réduction des interventions manuelles du service informatique</li>
                  </ul>
                </div>

                <div className="h-px bg-border" />

                {/* Environnement technique */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Settings className="h-4 w-4 text-primary" />
                    Environnement technique
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {["Xerox VersaLink C7130", "CentreWare IS", "Windows Server", "Active Directory", "Group Policy (GPO)", "SMTP", "Réseau IP"].map((tech) => (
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
                  <div className="space-y-3 ml-0">
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">1. Installation manuelle du photocopieur</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Déballage et mise en place</li>
                        <li>Raccordement électrique</li>
                        <li>Connexion réseau avec attribution d&apos;une adresse IP fixe</li>
                        <li>Tests de connectivité</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">2. Configuration et sécurisation</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Accès à l&apos;interface web CentreWare Internet Services</li>
                        <li>Modification du mot de passe administrateur</li>
                        <li>Paramétrage général</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">3. Scan to Mail (SMTP)</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Configuration SMTP (serveur, port, TLS/SSL)</li>
                        <li>Création d&apos;un compte mail</li>
                        <li><strong>Problème rencontré :</strong> erreur SMTP 016-781</li>
                        <li><strong>Solution :</strong> correction des paramètres d&apos;authentification</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">4. Serveur d&apos;impression et déploiement GPO</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Installation et partage des pilotes d&apos;imprimante</li>
                        <li>Création et configuration de la GPO</li>
                        <li>Liaison à l&apos;OU (Organizational Unit)</li>
                        <li>Déploiement automatique sur les postes</li>
                        <li>Tests d&apos;impression et de numérisation</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border" />

                {/* Résultat */}
                <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-lg">
                  <h5 className="text-sm font-bold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Résultat / Bilan
                  </h5>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Le photocopieur est entièrement fonctionnel et intégré au réseau</li>
                    <li>✓ Le déploiement automatisé permet un gain de temps important pour l&apos;équipe IT</li>
                    <li>✓ Tous les utilisateurs ont accès à l&apos;imprimante sans intervention manuelle</li>
                  </ul>
                </div>

                {/* Compétences */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Compétences mobilisées
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Installation matérielle</li>
                      <li>Configuration réseau</li>
                      <li>Active Directory &amp; GPO</li>
                      <li>Configuration SMTP</li>
                      <li>Diagnostic d&apos;incident</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Compétences acquises
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Installation complète physique + réseau</li>
                      <li>Automatisation de déploiement</li>
                      <li>Résolution d&apos;erreur SMTP</li>
                      <li>Sécurisation d&apos;équipement</li>
                      <li>Méthodologie professionnelle</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <p className="text-sm font-bold text-foreground mb-3">Compétences validées :</p>
                  <div className="flex flex-wrap gap-2">
                    {["2.2", "4.1", "4.2", "5.1", "5.2", "5.3"].map((comp) => (
                      <Badge key={comp} variant="outline" className="bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-400">
                        {comp}
                      </Badge>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Situation Professionnelle 2/4 */}
            <AccordionItem value="sp-2" className="border rounded-xl border-border overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <AccordionTrigger className="px-6 py-4 hover:bg-muted/50 transition-colors">
                <div className="text-left w-full pr-4">
                  <h4 className="text-lg font-bold text-foreground leading-tight">
                    Analyse, optimisation et sécurisation de parcs informatiques clients
                  </h4>
                  <p className="text-sm text-primary font-medium mt-1">Situation Professionnelle 2/4</p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 py-4 space-y-6 border-t border-border bg-muted/20">
                {/* Titre de la SP */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Titre de la situation :</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Analyse fonctionnelle, optimisation et sécurisation de parcs informatiques clients
                  </p>
                </div>

                <div className="h-px bg-border" />

                {/* Contexte */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    Contexte
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Cette situation professionnelle se déroule dans le cadre des contrats de maintenance gérés par Carpe Diem IT.
                    J&apos;effectue un suivi proactif des équipements informatiques de plusieurs entreprises clientes.
                    Cette mission s&apos;étale sur plusieurs semaines et s&apos;inscrit dans une logique de maintenance préventive.
                  </p>
                </div>

                <div className="h-px bg-border" />

                {/* Objectif */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    Objectif / Besoin
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    L&apos;objectif est d&apos;auditer les postes de travail afin de :
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                    <li>Identifier les problèmes de performances</li>
                    <li>Vérifier l&apos;application des politiques de sécurité</li>
                    <li>Optimiser l&apos;environnement utilisateur</li>
                    <li>Prévenir les pannes matérielles et logicielles</li>
                  </ul>
                </div>

                <div className="h-px bg-border" />

                {/* Environnement technique */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Settings className="h-4 w-4 text-primary" />
                    Environnement technique
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {["GLPI", "Trellix ePO", "Windows Update", "Gestionnaire de disques", "Observateur d'événements", "RemoteSupport"].map((tech) => (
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
                  <div className="space-y-3 ml-0">
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">1. Organisation et suivi</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Utilisation de GLPI pour inventorier les postes</li>
                        <li>Documentation des interventions</li>
                        <li>Utilisation d&apos;une fiche de suivi standardisée</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">2. Contrôle de la sécurité</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Vérification de l&apos;antivirus Trellix</li>
                        <li>Mise à jour des signatures</li>
                        <li>Contrôle de l&apos;absence de menaces</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">3. Vérification système et matériel</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Analyse de l&apos;espace disque</li>
                        <li>Vérification des mises à jour Windows</li>
                        <li>Mise à jour des pilotes</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">4. Optimisation des performances</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Nettoyage des fichiers temporaires</li>
                        <li>Suppression des profils utilisateurs inactifs</li>
                        <li>Désactivation des programmes inutiles au démarrage</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">5. Diagnostic et reporting</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Détection de problèmes (lenteurs, anomalies)</li>
                        <li>Rédaction de rapports techniques</li>
                        <li>Recommandations : ajout de RAM, remplacement disque, etc.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border" />

                {/* Résultat */}
                <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-lg">
                  <h5 className="text-sm font-bold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Résultat / Bilan
                  </h5>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Amélioration de la stabilité des postes informatiques et anticipation des incidents</li>
                    <li>✓ Augmentation de la satisfaction des clients grâce à une maintenance proactive</li>
                  </ul>
                </div>

                {/* Compétences */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Compétences mobilisées
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Gestion de parc informatique (GLPI)</li>
                      <li>Administration système Windows</li>
                      <li>Analyse des performances</li>
                      <li>Maintenance préventive</li>
                      <li>Sécurité des postes (antivirus)</li>
                      <li>Assistance à distance</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Compétences acquises
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Réaliser un audit complet de postes informatiques</li>
                      <li>Diagnostiquer des problèmes de performance</li>
                      <li>Mettre en œuvre des actions d&apos;optimisation</li>
                      <li>Appliquer des procédures de maintenance préventive</li>
                      <li>Rédiger des rapports techniques professionnels</li>
                      <li>Communiquer avec un client à distance</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <p className="text-sm font-bold text-foreground mb-3">Compétences validées :</p>
                  <div className="flex flex-wrap gap-2">
                    {["1.1", "1.6", "2.2", "4.1", "4.2"].map((comp) => (
                      <Badge key={comp} variant="outline" className="bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-400">
                        {comp}
                      </Badge>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Situation Professionnelle 3/4 */}
            <AccordionItem value="sp-3" className="border rounded-xl border-border overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <AccordionTrigger className="px-6 py-4 hover:bg-muted/50 transition-colors">
                <div className="text-left w-full pr-4">
                  <h4 className="text-lg font-bold text-foreground leading-tight">
                    Migration majeure du serveur GLPI
                  </h4>
                  <p className="text-sm text-primary font-medium mt-1">Situation Professionnelle 3/4</p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 py-4 space-y-6 border-t border-border bg-muted/20">
                {/* Titre de la SP */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Titre de la situation :</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Migration système et applicative d&apos;un serveur GLPI en production
                  </p>
                </div>

                <div className="h-px bg-border" />

                {/* Contexte */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    Contexte
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Cette situation professionnelle se déroule durant mon stage chez Carpe Diem IT.
                    J&apos;interviens sur le serveur hébergeant GLPI, utilisé pour la gestion du parc informatique, des tickets d&apos;incidents et des utilisateurs.
                    Je participe activement à cette mission sous la supervision de mon tuteur. Cette intervention est importante car elle concerne un service central pour l&apos;entreprise.
                  </p>
                </div>

                <div className="h-px bg-border" />

                {/* Objectif */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    Objectif / Besoin
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    Le serveur GLPI nécessite une mise à jour majeure afin de :
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                    <li>Bénéficier des derniers correctifs de sécurité</li>
                    <li>Améliorer la stabilité du système</li>
                    <li>Accéder aux nouvelles fonctionnalités de GLPI</li>
                  </ul>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    L&apos;objectif est de réaliser une migration complète du serveur tout en :
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                    <li>Préservant les données existantes</li>
                    <li>Garantissant le bon fonctionnement de l&apos;application</li>
                    <li>Limitant l&apos;indisponibilité du service</li>
                  </ul>
                </div>

                <div className="h-px bg-border" />

                {/* Environnement technique */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Settings className="h-4 w-4 text-primary" />
                    Environnement technique
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {["Debian 12 → 13", "GLPI 11.0.5", "PHP", "MariaDB", "Bash / Linux", "Plugins GLPI"].map((tech) => (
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
                  <div className="space-y-3 ml-0">
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">1. Préparation de l&apos;intervention</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Vérification préalable des dépendances nécessaires</li>
                        <li>Planification de la migration</li>
                        <li>Préparation de l&apos;environnement technique</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">2. Sauvegarde</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Sauvegarde complète du système</li>
                        <li>Sauvegarde des données GLPI</li>
                        <li>Vérification des éléments critiques avant intervention</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">3. Migration du système</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Montée de version du système d&apos;exploitation</li>
                        <li>Passage de Debian 12 vers Debian 13</li>
                        <li>Mise à jour des composants nécessaires</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">4. Mise à jour applicative</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Installation et configuration de GLPI 11.0.5</li>
                        <li>Mise à jour de PHP et MariaDB</li>
                        <li>Vérification de la compatibilité des plugins</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">5. Validation technique</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Vérification du bon fonctionnement de l&apos;interface</li>
                        <li>Contrôle des fonctionnalités principales : tickets, inventaire, gestion des utilisateurs</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border" />

                {/* Résultat */}
                <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-lg">
                  <h5 className="text-sm font-bold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Résultat / Bilan
                  </h5>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Migration réalisée avec succès</li>
                    <li>✓ Serveur mis à jour et fonctionnel</li>
                    <li>✓ GLPI opérationnel après intervention</li>
                    <li>✓ Continuité de service maîtrisée</li>
                    <li>✓ Sécurité et stabilité améliorées</li>
                  </ul>
                </div>

                {/* Compétences */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Compétences mobilisées
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Administration système Linux</li>
                      <li>Gestion d&apos;un serveur Debian</li>
                      <li>Maintenance évolutive</li>
                      <li>Mise à jour applicative</li>
                      <li>Vérification de compatibilité logicielle</li>
                      <li>Sauvegarde et sécurisation de système</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Compétences acquises
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Planifier une migration système</li>
                      <li>Réaliser une montée de version d&apos;un serveur</li>
                      <li>Sécuriser une intervention par sauvegarde complète</li>
                      <li>Vérifier les dépendances d&apos;un environnement Linux</li>
                      <li>Contrôler le bon fonctionnement d&apos;un service après mise à jour</li>
                      <li>Travailler sur une infrastructure de production</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <p className="text-sm font-bold text-foreground mb-3">Compétences validées :</p>
                  <div className="flex flex-wrap gap-2">
                    {["1.1", "1.3", "1.4", "1.5", "2.3", "4.1", "4.2", "5.1", "5.2"].map((comp) => (
                      <Badge key={comp} variant="outline" className="bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-400">
                        {comp}
                      </Badge>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Situation Professionnelle 4/4 */}
            <AccordionItem value="sp-4" className="border rounded-xl border-border overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <AccordionTrigger className="px-6 py-4 hover:bg-muted/50 transition-colors">
                <div className="text-left w-full pr-4">
                  <h4 className="text-lg font-bold text-foreground leading-tight">
                    Mise à jour et optimisation d&apos;une infrastructure Wi-Fi Omada
                  </h4>
                  <p className="text-sm text-primary font-medium mt-1">Situation Professionnelle 4/4</p>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 py-4 space-y-6 border-t border-border bg-muted/20">
                {/* Titre de la SP */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Titre de la situation :</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Gestion, mise à jour et optimisation d&apos;une infrastructure Wi-Fi Omada TP-Link
                  </p>
                </div>

                <div className="h-px bg-border" />

                {/* Contexte */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    Contexte
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Cette situation professionnelle se déroule au sein de Carpe Diem IT. J&apos;interviens sur l&apos;infrastructure réseau de l&apos;entreprise afin de faire évoluer et fiabiliser le système Wi-Fi centralisé. Cette mission s&apos;effectue dans un contexte réel de production, avec des utilisateurs dépendants du bon fonctionnement du réseau sans fil. Je participe activement à cette mission en réalisant les opérations techniques de mise à jour, de validation et d&apos;optimisation.
                  </p>
                </div>

                <div className="h-px bg-border" />

                {/* Objectif */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    Objectif / Besoin
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    L&apos;entreprise souhaite mettre à jour son contrôleur réseau Omada TP-Link afin de bénéficier d&apos;une version plus récente et stable. L&apos;objectif est de réaliser cette mise à jour de manière sécurisée, sans perturber la production, puis de garantir le bon fonctionnement global de l&apos;infrastructure Wi-Fi.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    Après la mise à jour, le réseau Wi-Fi devient lent et instable, ce qui nécessite une phase de diagnostic et d&apos;optimisation.
                  </p>
                  <p className="text-sm font-semibold text-foreground mb-2 text-amber-700 dark:text-amber-400">
                    Problématique : Comment mettre à jour une infrastructure réseau centralisée de manière sécurisée, puis rétablir de bonnes performances Wi-Fi après apparition de lenteurs ?
                  </p>
                </div>

                <div className="h-px bg-border" />

                {/* Environnement technique */}
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                    <Settings className="h-4 w-4 text-primary" />
                    Environnement technique
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {["Contrôleur Omada 6.1.0.19", "Ubuntu", "Proxmox", "Switchs réseau", "Points d'accès Wi-Fi", "Interface web Omada", "Linux CLI"].map((tech) => (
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
                  <div className="space-y-3 ml-0">
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">1. Préparation de la mise à jour</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Préparation d&apos;une machine virtuelle Ubuntu de test</li>
                        <li>Téléchargement du fichier de mise à jour depuis un poste Windows</li>
                        <li>Transfert du fichier vers la machine virtuelle</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">2. Sauvegarde et sécurisation</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Sauvegarde des données de configuration</li>
                        <li>Vérification des éléments critiques avant intervention</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">3. Mise à jour du contrôleur</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Installation manuelle de la version 6.1.0.19 en ligne de commande</li>
                        <li>Vérification du démarrage du service</li>
                        <li>Vérification de l&apos;accès à l&apos;interface web</li>
                        <li>Validation du fonctionnement global</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">4. Validation de l&apos;environnement</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Vérification du fonctionnement des équipements connectés</li>
                        <li>Contrôle de la communication réseau</li>
                        <li>Validation de l&apos;infrastructure après mise à jour</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">5. Diagnostic des lenteurs Wi-Fi</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Constat d&apos;un réseau devenu lent et instable après la mise à jour</li>
                        <li>Analyse des paramètres radio</li>
                        <li>Vérification des canaux, de la puissance et des interférences</li>
                        <li>Contrôle des bandes 2.4 GHz et 5 GHz</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">6. Optimisation du Wi-Fi</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Redémarrage des points d&apos;accès</li>
                        <li>Ajustement des bandes de fréquence</li>
                        <li>Modification des canaux radio</li>
                        <li>Mise à jour du firmware des bornes Wi-Fi</li>
                        <li>Optimisation des paramètres radio</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">7. Validation finale</p>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside ml-2">
                        <li>Vérification de la stabilité du réseau</li>
                        <li>Contrôle de l&apos;amélioration du débit</li>
                        <li>Validation de l&apos;accès Wi-Fi pour les utilisateurs</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border" />

                {/* Résultat */}
                <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-lg">
                  <h5 className="text-sm font-bold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Résultat / Bilan
                  </h5>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Mise à jour du contrôleur réussie</li>
                    <li>✓ Service opérationnel après intervention</li>
                    <li>✓ Machine virtuelle de test devenue machine virtuelle officielle</li>
                    <li>✓ Réseau Wi-Fi stabilisé après optimisation</li>
                    <li>✓ Amélioration des performances et du débit</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-3 italic">
                    Cette mission permet de développer mes compétences en administration réseau, en virtualisation, en diagnostic d&apos;incidents et en optimisation Wi-Fi.
                  </p>
                </div>

                {/* Compétences */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Compétences mobilisées
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Administration d&apos;une infrastructure réseau</li>
                      <li>Mise à jour d&apos;un service virtualisé</li>
                      <li>Utilisation de Linux en ligne de commande</li>
                      <li>Diagnostic d&apos;un dysfonctionnement réseau</li>
                      <li>Analyse des performances Wi-Fi</li>
                      <li>Vérification du bon fonctionnement d&apos;un service réseau</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Compétences acquises
                    </p>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                      <li>Réaliser une mise à jour sécurisée sur VM</li>
                      <li>Préparer une intervention sans accès Internet</li>
                      <li>Sauvegarder et valider une configuration réseau</li>
                      <li>Diagnostiquer des lenteurs et instabilités Wi-Fi</li>
                      <li>Optimiser les paramètres radio d&apos;une infrastructure</li>
                      <li>Travailler sur une infrastructure de production</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <p className="text-sm font-bold text-foreground mb-3">Compétences validées :</p>
                  <div className="flex flex-wrap gap-2">
                    {["1.1", "2.2", "4.1", "4.2", "5.1", "5.2"].map((comp) => (
                      <Badge key={comp} variant="outline" className="bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-400">
                        {comp}
                      </Badge>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  )
}
