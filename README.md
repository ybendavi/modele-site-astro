# Modèle de site pour un freelance en automatisation

![La page d'accueil du modèle](docs/apercu.png)

C'est le modèle de mon propre site, [yohanbendavid.fr](https://yohanbendavid.fr), vidé de mes textes et de mes chiffres. Le site est construit avec [Astro](https://astro.build) : des pages statiques, sans base de données ni cookie, et un seul petit script pour la démonstration du haut de page. Sans ce script la page reste lisible, le premier exemple s'affiche en entier.

L'idée de la page tient dans l'écran coupé en deux. À gauche en gris, ce que la personne écrit ou fait à la main. À droite en vert, ce que le robot fait à sa place, et les actions se cochent au fil de la conversation. Le visiteur comprend en regardant, du coup il y a très peu de texte à écrire.

Mesuré avec Lighthouse en mobile sur la page d'accueil : 100 en accessibilité, bonnes pratiques et SEO, 99 ou 100 en performance selon la mesure, moins de 100 Ko au total.

## Lancer le site

```bash
npm install
npm run dev       # aperçu sur http://localhost:4321
npm run build     # fabrique le site dans dist/
npm run preview   # sert dist/ pour un dernier contrôle
```

Il faut Node 22.23.4 ou plus récent.

## Où changer quoi

| Besoin | Fichier |
| --- | --- |
| Nom, ville, mail, téléphone, lien de rendez-vous, LinkedIn, photo, SIRET, hébergeur, mesure d'audience | `src/config.ts` |
| Textes de la page d'accueil, questions, données structurées | `src/pages/index.astro` (les listes sont en haut du fichier) |
| Pictogrammes | `src/components/Icon.astro` |
| Mentions légales | `src/pages/mentions-legales.astro` |
| Couleurs, polices, mise en page | `src/styles/global.css` (les couleurs sont les variables en haut du fichier) |
| En-tête, pied de page, balises SEO communes | `src/layouts/Base.astro` |
| Articles | un fichier Markdown par article dans `src/content/articles/` |
| Domaine | `astro.config.mjs` |
| Serveur | `deploy/Caddyfile` et `scripts/deploy.sh` |

Pour ajouter un exemple, une offre ou une question, on ajoute une ligne à la liste qui correspond en haut de `src/pages/index.astro` (`demos`, `offres`, `faq`). Un exemple de la démonstration a un `onglet`, des messages `msgs` (`de: 'me'` pour le visiteur, `'ai'` pour l'assistant) et des `actions` qui se cochent après le message numéro `apres`. Les exemples livrés sont inventés, il faut les remplacer par les vôtres et garder la mention « noms inventés » tant qu'ils le sont.

Un pictogramme s'appelle par son nom : `<Icon name="horloge" />`.

La photo se dépose dans `public/portrait.jpg` (carrée, 800 px), puis on passe `hasPhoto` à `true`. Une citation de client s'ajoute dans `quote`.

## Écrire un article

1. Copier `src/content/articles/_modele.md` sous un nom sans accent ni espace, par exemple `relancer-ses-devis.md`. Ce nom devient l'adresse : `/articles/relancer-ses-devis/`.
2. Remplir l'en-tête : `title` (70 caractères au plus), `description` (170 au plus), `date`. Retirer `draft: true` pour publier.
3. `npm run build`, puis mettre en ligne.

Tant qu'aucun article n'est publié, la page `/articles/` n'existe pas et le lien « Articles » n'apparaît pas dans le menu. Dès le premier article, la liste, le lien, le sitemap et les données structurées se mettent à jour seuls. Les fichiers dont le nom commence par `_` sont ignorés. En attendant, la construction affiche un avertissement sur la collection vide, c'est normal.

## Typographie

`npm run build` passe chaque page dans `scripts/typo-fr.mjs` : espaces insécables avant `:` `;` `!` `?` et autour des guillemets, entre un nombre et son unité, apostrophes courbes. On écrit les textes normalement, avec des espaces et des apostrophes simples. `npm run dev` ne fait pas cette passe.

## Mise en ligne

Le dossier `dist/` contient tout le site, n'importe quel hébergement de fichiers statiques convient. Pour un serveur à soi avec [Caddy](https://caddyserver.com), le bloc à reprendre est dans `deploy/Caddyfile` (HTTPS automatique, cache long sur les fichiers d'Astro, en-têtes de sécurité, page 404), puis :

```bash
DEPLOY_TARGET=utilisateur@serveur:/srv/exemple.fr/ npm run deploy
```

Le script construit le site, refuse de partir s'il reste un champ « à compléter » dans les mentions légales, puis copie `dist/` par rsync. `DRY_RUN=1` montre ce qui serait copié sans rien toucher. Les fichiers du dossier distant qui ne sont plus dans `dist/` sont supprimés.

Les mentions légales sont écrites pour un micro-entrepreneur qui fait de la prospection par mail : à relire et adapter à sa situation.

## Mesure d'audience

Aucune par défaut. Pour brancher [Umami](https://umami.is), on remplit `umami` dans `src/config.ts`. Les boutons de contact envoient alors les événements `rdv-haut`, `rdv-menu`, `rdv-bas`, `rdv-article` et `mail`, et la phrase qui correspond apparaît dans les mentions légales.

## Image de partage

`public/og.png` est l'image affichée quand le site est partagé sur LinkedIn ou ailleurs. Elle reprend le nom de `src/config.ts` et se refabrique avec `npm run og` (il faut Playwright : `npm i -D playwright && npx playwright install chromium`).

Je m'appelle Yohan Bendavid, je fais de l'automatisation pour les PME (n8n, API, IA).

## Licence

MIT
