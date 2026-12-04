// Généré depuis bible-fr.db (Louis Segond 1910) : texte exact, ne pas retoucher à la main.
// Pour changer un exemple, relancer l'extraction depuis la base, jamais réécrire un verset.

export type DemoVerse = {
  query: string
  kind: 'phrase' | 'idée' | 'référence' | 'mots-clés'
  reference: string
  text: string
}

export const demoVerses: DemoVerse[] = [
  {
    "query": "l'amour est patient",
    "kind": "phrase",
    "reference": "1 Corinthiens 13:4",
    "text": "La charité est patiente, elle est pleine de bonté; la charité n’est point envieuse; la charité ne se vante point, elle ne s’enfle point d’orgueil,"
  },
  {
    "query": "j'ai peur de l'avenir",
    "kind": "idée",
    "reference": "Ésaïe 41:10",
    "text": "Ne crains rien, car je suis avec toi; Ne promène pas des regards inquiets, car je suis ton Dieu; Je te fortifie, je viens à ton secours, Je te soutiens de ma droite triomphante."
  },
  {
    "query": "Jean 3 16",
    "kind": "référence",
    "reference": "Jean 3:16",
    "text": "Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle."
  },
  {
    "query": "fatigué repos",
    "kind": "mots-clés",
    "reference": "Matthieu 11:28",
    "text": "Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos."
  }
]
