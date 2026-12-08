import type { Highlight, Role } from "@terrazzo/portfolio"

/** Shown under the Work page title. */
export const FOCUS_AREAS =
  "Design systems, data-heavy web apps, performance, and accessibility."

/** Newest first. Roles at the same company are grouped on the Work page. */
export const ROLES: Role[] = [
  {
    company: "CNRS - Laboratoire ISTerre",
    companyUrl: "https://www.isterre.fr/",
    title: "Ingénieur d'études systèmes et réseaux ",
    start: "2024-09",
    type: "CDD",
    summary:
      "Laboratoire ISTerre (fédération OSUG), on european projet EIDA (European Integrated Data Archive) launch by ORFEUS",
    sections: [
      {
        title: "",
        items: [
          "Développement d'un outil de monitoring global de la qualité des données sismiques (OCULUS)",
          "Administration système du centre de données sismologiques Epos-France",
          "Membre technique de l'Action transverse thématique Système d'information sismologique",
        ],
      }
    ],
    skills: ["python", "debian", "kubernetes", "ansible", "git", "postgresql", "zabbix", "grafana", "prometheus"],
  },
  {
    company: "Green-Got",
    companyUrl: "https://green-got.com/",
    title: "Associé",
    start: "2023",
    summary:
      " Green-Got est une banque qui permet à toutes et à tous de financer la transition 👉 Notre argent est notre plus grand levier pour limiter le réchauffement climatique et conserver une planète viable. Reprenons la main sur le monde que notre argent construit.",
    sections: [
    ],
    skills: [],
  },
  {
    company: "Grenoble - INP",
    companyUrl: "https://www.grenoble-inp.fr/",
    title: "Élu étudiant",
    start: "2023",
    end: "2024",
    summary:
      "",
    sections: [
      {
        title: "",
        items: [
          "Élu au Conseil des Études et de la Vie Universitaire (CEVU) de l'institut polytechnique de Grenoble",
          "Élu au poste de Vice Président Étudiant Adjoint",
        ],
      }
    ],
    skills: [],
  },
  {
    company: "STMicroelectronics",
    companyUrl: "https://www.st.com/",
    title: "Alternance",
    start: "2020",
    end: "2024",
    summary:
      "",
    sections: [
      {
        title: "Reduce network incidents",
        items: [
          "Corrections des incidents détectés sur les réseaux LAN de STM Crolles",
          "Réduction des incidents WiFi",
          "Remplacement d'équipements Cisco dans le cadre de la gestion de l'obsolescence",
          "Amélioration de la détection des alarmes dans l'outil Zabbix en améliorant la gestion des Trap SNMP envoyés par les équipements Cisco",
        ],
      },
      {
        title: "Apprenti Ingénieur réseau",
        items: [
          "Traitements des incidents / déploiement / configuration firewall",
          "Réalisation d'une maquette Cisco SDA pour le site de Crolles",
          "Déployer le nouveau standards Cisco SDA sur le site de Crolles",
          "Mise en place de la surveillance des équipements réseaux avec Zabbix / Graphana",
          "Intégration des outils Cisco Prime pour les nouvelles gammes de switch Cisco",
          "Participation à la migration du réseau Facilities vers des équipements Cisco avec un objectif de sécurisation et de fiabilisation en lien avec les équipes Facilities",
          "Ajout de switchs manageables dans une zone de laboratoires pour rempalcer des équipements non surveillés et mettre en place un verrouillage NAC en lien avec les équipes du laboratoires.",
          "Suivis de tests de pentest effectué sur l'nfrastructure et participation à la remédiation de l'attaque",
          "Support des équipements réseaux existants (environ 300 équipements actifs)",
          "Configuration de firewall Cisco et Palo Alto",
          "Ajout de modules à notre outil de gestion des connexions réseaux (cabling)",
          "Utilisation configuration et développement sur la solution Cisco Prime",
          "Documentation des missions effectuées pour garantir leur utilisation et leur maintien futur"
        ],
      }
    ],
    skills: ["cisco", "palo alto", "windows", "unix", "grafana", "zabbix", "RHEL"],
  },
  {
    company: "Space Generation Advisory Council (SGAC)",
    companyUrl: "https://spacegeneration.org/",
    title: "Consultant",
    start: "2022",
    end: "2024",
    summary:
      "La SGAC est une organisation et un réseau mondial non gouvernemental à but non lucratif (US 501(c)3) qui vise à représenter les étudiants universitaires et les jeunes professionnels de l'espace auprès des Nations Unies, des agences spatiales, de l'industrie et du milieu universitaire.",
    sections: [
      {
        title: "",
        items: [
          "Réflexion autour de la cybersécurité dans le domaine du spatial à l'international",
          "Co-organisation d'un hackathon",
          "Co-écriture d'un Abstract 'Assessing cybersecurity measures in space and cyber laws' avec Mme Clémence Poirier, European Space Policy Institute (ESPI)",
        ],
      }
    ],
    skills: [],
  },
  {
    company: "Grenoble Alpes",
    companyUrl: "https://www.grenoblealpes.fr/154-les-pionniers.htm",
    title: "Pionnier",
    start: "2020",
    summary:
      "",
    sections: [
      {
        title: "",
        items: [
          "Devenir pionnier, c'est pour tout un chacun, la possibilité de porter le symbole des réussites du territoire. C'est être ambassadeur de Grenoble Alpes, la marque de notre engagement en faveur des valeurs d'innovation, du bien-vivre, de courage et d'ouverture.",
        ],
      }
    ],
    skills: [],
  },
  {
    company: "Leonix Telecom",
    companyUrl: "https://www.leonix.fr/",
    title: "Stagiaire",
    start: "2019",
    end: "2019",
    summary:
      "Stage de 6 semaines au sein du service ingénierie en collaboration avec les équipes réseaux de l'opérateur Leonix Telecom.",
    skills: [],
  },
  {
    company: "Twitter",
    companyUrl: "https://www.twitter.com/",
    title: "Traducteur",
    start: "2016",
    end: "2017",
    summary:
      "Traducteur sur la plateforme de traduction de Twitter (EN > FR) qui a fermé en novembre 2017.",
    skills: [],
  },
]

export const HIGHLIGHTS: Highlight[] = [
  {
    title: "Grenoble INP - Ensimag",
    context: "Grenoble",
    description:
      "Master 2 Réseaux Informatiques d'Entreprise (RIE) - S9 validé",
    stack: [],
  },
  {
    title: "EPSI Grenoble",
    context: "Grenoble",
    description:
      "Master 1 d'ingénierie Expert en Informatique et Système d'Information",
    stack: [],
  },
  {
    title: "EPSI Grenoble",
    context: "Grenoble",
    description:
      "Bachelor SYSOPS/Administrateur Système Réseaux et Bases de Données",
    stack: [],
  },
]
