// Rubriques du formulaire de contact. Partagées par la page et par la fonction d'envoi (functions/).

export type ContactTopic = { id: string; label: string; hint: string }

export const contactTopics: ContactTopic[] = [
  { id: 'question', label: 'Poser une question', hint: 'Sur l’appli, son fonctionnement, ta version…' },
  { id: 'suggestion', label: 'Faire une suggestion', hint: 'Une idée, un thème, un verset qui manque.' },
  { id: 'probleme', label: 'Signaler un problème', hint: 'Une recherche ratée, un bug, un affichage.' },
  { id: 'testeur', label: 'Devenir testeur', hint: 'Essayer l’appli avant tout le monde.' },
  { id: 'aider', label: 'Aider le projet', hint: 'Relecture des thèmes, lingala, développement, design.' },
  { id: 'soutenir', label: 'Soutenir Liloba', hint: 'Don, église partenaire, sponsoring éthique.' },
  { id: 'presse', label: 'Presse et partenariats', hint: 'Médias, associations, programmes.' },
  { id: 'autre', label: 'Autre chose', hint: 'Tout le reste, on lit tout.' },
]

/** Limites communes au formulaire et à la fonction. */
export const contactLimits = { name: 80, email: 254, messageMin: 5, messageMax: 5000, minFillMs: 3000 }
