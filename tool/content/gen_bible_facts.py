"""Extrait de bible-fr.db les données bibliques du site (src/content/bibleFacts.ts).

Usage, depuis le dossier liloba/ :
    python -I liloba_website/tool/content/gen_bible_facts.py liloba_app/assets/db/bible-fr.db liloba_website/src/content/bibleFacts.ts

La base est ouverte en lecture seule. Ne jamais retoucher le fichier généré à la main."""
import sqlite3, json, sys
db, out = sys.argv[1], sys.argv[2]
c = sqlite3.connect(f'file:{db}?mode=ro', uri=True)
books = [r[0] for r in c.execute('select name from books order by ord')]
nb = len(books); nv = c.execute('select count(*) from verses').fetchone()[0]
(name, ch, v, txt), = c.execute("select b.name,v.ch,v.v,v.txt from verses v join books b on b.code=v.b where b.name='Psaumes' and v.ch=119 and v.v=105").fetchall()
j = lambda x: json.dumps(x, ensure_ascii=False)
with open(out, 'w', encoding='utf-8', newline='\n') as f:
    f.write("// Généré depuis bible-fr.db (Louis Segond 1910) : texte exact, ne pas retoucher à la main.\n\n")
    f.write(f"export const bookCount = {nb}\nexport const verseCount = {nv}\n\n")
    f.write(f"/** Les {nb} livres, dans l'ordre de la Bible. */\nexport const bookNames: string[] = {j(books)}\n\n")
    f.write(f"/** Verset mis en avant (« liloba » veut dire « la parole »). */\nexport const featuredVerse = {{ reference: {j(f'{name} {ch}:{v}')}, text: {j(txt)} }}\n")
print(nb, nv, txt)
rows = c.execute("select v.v,v.txt from verses v join books b on b.code=v.b where b.name='Jean' and v.ch=3 and v.v between 15 and 17 order by v.v").fetchall()
with open(out, 'a', encoding='utf-8', newline='\n') as f:
    f.write(f"\n/** Jean 3:15-17, pour montrer l'ouverture d'une référence dans le lecteur. */\nexport const readerPassage = {{ book: 'Jean', chapter: 3, verses: {j([{'v': v, 'text': t} for v, t in rows])} }}\n")
