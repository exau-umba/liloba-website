import { useEffect } from 'react'

const defaultTitle = 'Liloba : retrouve n’importe quel verset en quelques mots'

/** Titre de l'onglet pour la page affichée (sans argument : titre par défaut du site). */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Liloba` : defaultTitle
    return () => {
      document.title = defaultTitle
    }
  }, [title])
}
