# 90'+ · le site

Récaps, analyses d'avant-match, actus, classements et meilleurs buteurs des 5 grands championnats, scores en direct.
Construit avec Next.js. Les données en direct viennent de l'API football-data.org.

## Mettre le site en ligne (gratuit)

1. **Clé de données** : crée un compte gratuit sur https://www.football-data.org/client/register.
   Tu reçois une clé (« API token ») par e-mail. L'offre gratuite couvre la Premier League, la Liga,
   la Serie A, la Bundesliga et la Ligue 1 : classements, meilleurs buteurs et scores.
2. **Code sur GitHub** : mets ce dossier dans un dépôt GitHub.
3. **Hébergement** : crée un compte gratuit sur https://vercel.com avec ton compte GitHub,
   clique « Add New… → Project » et choisis le dépôt.
4. Dans « Environment Variables », ajoute `FOOTBALL_DATA_TOKEN` avec ta clé, puis « Deploy ».
5. **Nom de domaine** (facultatif) : achète un domaine (par exemple chez OVH ou Namecheap),
   puis ajoute-le dans Vercel, onglet « Domains ».

## Ajouter un article

Chaque article est un fichier `.md` dans le dossier `content/`. Copie un fichier existant et change :

- `type` : `recap`, `analyse` (avant-match) ou `actu`
- `date` : date pour le tri, au format `"AAAA-MM-JJ"`
- `when` : ce qui s'affiche (« 18e journée, partie 1 », « Samedi 2 janvier »…)
- `video` : le lien de ta vidéo TikTok, Reels ou Shorts (laisse `""` si tu n'en as pas)
- `matches` (récaps) : `{ h: hul, a: lee, s: "0-5", w: "À Hull" }`
- `affiches` (avant-matchs, actus) : `{ h: ful, a: ars }`

Les codes des clubs (`hul`, `lee`…) sont dans `lib/teams.js`, et leurs écussons dans `public/crests/`.
Le texte s'écrit en Markdown : `## Titre de partie`, `**nom en gras**`.

## Liens de tes comptes

Dans `lib/site.js`, colle les adresses de tes comptes TikTok, Instagram et YouTube.

## Bon à savoir

- **Direct** : la page se met à jour toute seule toutes les minutes. Avec l'offre gratuite,
  les scores en direct peuvent avoir un peu de retard.
- **Buteurs de chaque match** : la page d'un match affiche les buteurs quand l'API les fournit.
  Avec l'offre gratuite, ce détail peut manquer ; les meilleurs buteurs de chaque championnat sont bien inclus.
- **Limite** : l'offre gratuite autorise 10 demandes par minute. Le site garde les données en mémoire
  (1 minute pour les scores, 30 minutes pour les classements) pour rester sous cette limite.
- Le site ne contient aucun contenu lié aux paris sportifs.

## Tester sur ton ordinateur

```bash
npm install
cp .env.example .env.local   # puis colle ta clé dedans
npm run dev
```
Le site s'ouvre sur http://localhost:3000.
