/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Page content lives in src/data/ and blog posts in src/content/blog/.
 * Set your domain as `site` in astro.config.ts.
 */

export const SITE = {
  /** Your name; used as the site title. */
  title: 'Axsiow - Enzo Fogliano',
  description:
    '',
  /** Default author on posts and in feeds. */
  author: 'Alex Morgan',
  jobTitle: 'Ingénieur réseau et sécurité.',
  /** Letter in the header badge. */
  monogram: 'A',
  /** Letters on generated share images. */
  ogMonogram: 'EF',
  lang: 'fr',
  /** "Source" link in the footer; empty string hides it. */
  sourceUrl: 'https://github.com/axsiow/axsiow.tf',
}

export const LINKS = {
  email: 'mailto:contact@axsiow.tf',
  github: 'https://github.com/axsiow',
  linkedin: 'https://fr.linkedin.com/in/enzofogliano',
  instagram: 'https://instagram.com',
  orcid: 'https://orcid.org/0009-0008-9442-6438',
  dribbble: 'https://dribbble.com',
  behance: 'https://behance.net',
  devto: 'https://dev.to',
}

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [
  { label: 'GitHub', href: LINKS.github },
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'ORCID', href: LINKS.orcid },
]

export const NAV = [
  { label: 'About', href: '/about/' },
  { label: 'Work', href: '/work/' },
  { label: 'Experiments', href: '/experiments/' },
  // { label: 'Journal', href: '/blog/' },
]

export const PAGES = {
  about: {
    title: 'About',
    description:
      'Product engineer in Lisbon. Bio, stack, and life outside code.',
  },
  work: {
    title: 'Work',
    description:
      'I build design systems and the web apps that use them, and lead projects from the first sketch to the production release.',
  },
  experiments: {
    title: 'Experiments',
    description: 'Side projects, tools, and design studies.',
  },
  blog: {
    title: 'Journal',
    description: 'Notes on design systems, the web, and building things.',
  },
}
