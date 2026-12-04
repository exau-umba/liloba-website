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

export const routes = {
  home: '/',
  privacy: '/confidentialite',
  terms: '/conditions',
} as const
