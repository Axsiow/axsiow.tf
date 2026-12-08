import {
  yearsOfExperience,
  type Folder,
  type Place,
  type ShelfItem,
} from "@terrazzo/portfolio"
import { LINKS } from "../config.ts"
import { ROLES } from "./work.ts"

export const INTRO = {
  greeting: "hey, I'm Enzo!",
  portrait: "/portrait.webp",
  portraitAlt: "Portrait of Enzo Fogliano",
  paragraphs: [
    `bio 1 ${yearsOfExperience(ROLES)} years`,
    "bio 2",
    "bio 3",
  ],
}

export const FOLDERS: Folder[] = [
  { id: "01", category: "build", tools: ["typescript", "react", "node"] },
  { id: "02", category: "data", tools: ["postgres", "sqlite", "duckdb"] },
  { id: "03", category: "design", tools: ["figma", "tokens", "motion"] },
  { id: "04", category: "ship", tools: ["astro", "docker", "ci"] },
]

/** Map embeds come from openstreetmap.org → Share → HTML. */
export const PLACES: Place[] = [
  // {
  //   id: "current",
  //   code: "PT",
  //   label: "Current",
  //   note: "Based in Lisbon, Portugal.",
  //   coords: "38.7223° N, 9.1393° W",
  //   embed:
  //     "https://www.openstreetmap.org/export/embed.html?bbox=-9.1993%2C38.6923%2C-9.0793%2C38.7523&layer=mapnik&marker=38.7223%2C-9.1393",
  //   link: "https://www.openstreetmap.org/?mlat=38.7223&mlon=-9.1393#map=13/38.7223/-9.1393",
  // },
  // {
  //   id: "studied",
  //   code: "OP",
  //   label: "Studied",
  //   note: "Studied in Porto, Portugal.",
  //   coords: "41.1579° N, 8.6291° W",
  //   embed:
  //     "https://www.openstreetmap.org/export/embed.html?bbox=-8.6691%2C41.1279%2C-8.5891%2C41.1879&layer=mapnik&marker=41.1579%2C-8.6291",
  //   link: "https://www.openstreetmap.org/?mlat=41.1579&mlon=-8.6291#map=13/41.1579/-8.6291",
  // },
]

export const SHELF: ShelfItem[] = [
  {
    title: "Cisco / Palo Alto",
    author: "",
    category: ["reseaux", "cybersecurite"],
  },
  {
    title: "Git",
    author: "",
    category: "developpement",
  },
  {
    title: "Fedora / RHEL / Ubutnu / Debian",
    author: "",
    category: "systemes",
  },
  {
    title: "Windows",
    author: "",
    category: "systemes",
  },
  {
    title: "GNS3",
    author: "",
    category: ["reseaux", "cybersecurite"],
  },
  {
    title: "Docker / Podman",
    author: "",
    category: "systemes",
  },
  {
    title: "NMAP",
    author: "",
    category: ["reseaux", "cybersecurite"],
  },
  {
    title: "SNORT",
    author: "",
    category: ["reseaux", "cybersecurite"],
  },
  {
    title: "Wireshark",
    author: "",
    category: ["reseaux", "cybersecurite"],
  },
  {
    title: "CVE",
    author: "",
    category: "cybersecurite",
  },
]

export const PHOTOS = {
  title: "projet recent",
  link: { label: "repository Github", href: "https://github.com/EIDA/oculus-monitoring-backend" },
  categories: [
    { label: "OCULUS Monitoring (CNRS)", href: "https://github.com/EIDA/oculus-monitoring-backend" }
  ],
  text: "Développement d'un outil de monitoring global de la qualité des données sismologiques européennes",
}
