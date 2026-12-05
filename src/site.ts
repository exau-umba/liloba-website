// Réglages du site : liens et coordonnées à un seul endroit.

export const site = {
  name: 'Liloba',
  tagline: 'Retrouve n’importe quel verset en quelques mots.',
  contactEmail: 'liloba.bible@gmail.com',
  developer: 'Exaucé Umba',
  /** Inscription des testeurs (formulaire Jotform, page « testeur »). */
  testerFormUrl: 'https://form.jotform.com/263274043050043',
  /** Fiche Play Store : à renseigner quand l'appli sera publique. */
  playStoreUrl: null as string | null,
  /** Fiche App Store : à renseigner quand l'appli sera publique. */
  appStoreUrl: null as string | null,
} as const

/** Réseaux sociaux de Liloba (simples liens : rien n'est chargé depuis ces sites). */
export const socials = [
  { id: 'whatsapp', label: 'Chaîne WhatsApp', url: 'https://whatsapp.com/channel/0029Vb9HD08J3juuDZC6X90v' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/liloba.bible' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/liloba.bible' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/liloba' },
] as const

export type SocialId = (typeof socials)[number]['id']

export const routes = {
  home: '/',
  features: '/fonctionnalites',
  about: '/a-propos',
  faq: '/questions',
  contact: '/contact',
  privacy: '/confidentialite',
  terms: '/conditions',
} as const
