# Pocket Gen

**Pocketmod Generator.** Compose un livret de poche de 8 pages, imprime-le sur **une seule feuille A4**, plie-le et glisse-le dans ta poche. Un livret par semaine, avec les bonnes dates déjà dessus.

**[Ouvrir l'outil](https://pocketgen.cigogne.net/)** · [Read this in English](README.md)

![L'outil : objectifs et catalogue à gauche, livret au centre, réglages de la page à droite](docs/apercu.png)

## C'est quoi, un pocketmod ?

Un mini-livret de 8 pages fait avec une seule feuille de papier : quelques plis, un coup de ciseaux, ni colle ni agrafe. Tu y notes ta semaine à la main, et il reste dans ta poche.

[![Deux pages d'un pocketmod ouvert sur un tapis de découpe](docs/pocketmod.jpg)](https://pocketgen.cigogne.net/)

Le [site](https://pocketgen.cigogne.net/) montre le pliage en 30 secondes de vidéo à la première visite ; le bouton « ? » la fait revenir.

## Utilisation

1. Choisis ton objectif : il remplit le livret avec huit pages adaptées.
2. Remplace les pages qui ne te vont pas depuis le catalogue, et déplace-les par glisser-déposer.
3. Remplis ce que tu connais déjà (objectifs, habitudes, tâches) ou laisse vide pour écrire à la main.
4. Imprime en A4 paysage, à 100 %, sur une seule face, ou télécharge le PDF.
5. Plie et coupe en suivant les étapes affichées sous le livret.

Envie d'un livret plus doux ? Coche « Coins arrondis » : de légers pointillés montrent où couper les coins extérieurs une fois le livret plié.

Envie de le protéger ? En bas du site, « Une couverture pour mon livret » donne un patron à taille réelle (PDF, en français ou en anglais) pour une couverture faite d'une pochette plastique fine et d'un cordon. Tu peux toujours écrire sur toutes les pages, et la couverture ressert d'une semaine à l'autre.

La semaine suivante, rouvre l'outil : ta composition est gardée et les dates sont à jour.

L'interface et les pages existent en 28 langues : les 24 langues officielles de l'Union européenne, le norvégien, l'islandais, l'ukrainien et le portugais du Brésil. L'outil suit la langue du navigateur ; le menu en haut à droite permet d'en changer, et ce choix est retenu.

## Le remplir avec ton IA

Clique sur « Remplir avec mon IA », raconte ta semaine, copie le prompt et colle-le dans l'IA que tu utilises déjà (Claude, ChatGPT, Gemini…). Elle choisit les pages, les remplit et te répond avec un lien qui ouvre ton livret, prêt à relire et à imprimer.

Il n'y a ni serveur ni API derrière : le livret entier tient dans un lien que n'importe qui, ou n'importe quelle IA, peut écrire.

```
https://pocketgen.cigogne.net/#pages=couverture,objectifs,semaine,taches,habitudes,notes-lignes,bilan,dos&p2.objectifs=Courir%20deux%20fois%7CAppeler%20Léa&week=2027-W01
```

- `pages` : huit identifiants de pages, de la couverture au dos.
- `pN.champ` : le texte d'un champ de la page N. `%7C` sépare les lignes d'une liste.
- `week`, `ink`, `corners=1` : réglages facultatifs.

Deux fichiers, refaits à partir du catalogue à chaque publication du site, donnent aux IA toutes les règles et toutes les pages : [llms.txt](https://pocketgen.cigogne.net/llms.txt) et [catalog.json](https://pocketgen.cigogne.net/catalog.json).

## Tout reste dans ton navigateur

Il n'y a ni serveur, ni compte, ni mesure d'audience. Le livret est enregistré dans le stockage local du navigateur et le PDF est créé sur ta machine. « Copier le lien » met le livret entier, textes compris, dans l'ancre de l'adresse, que le navigateur n'envoie pas au serveur : toute personne qui reçoit le lien peut lire ces textes. Si tu utilises le prompt pour IA, l'IA où tu le colles les lit aussi.

## Le montage

![La feuille A4 avec les huit pages en place](docs/feuille.png)

```
┌─────┬─────┬─────┬─────┐
│  7  │  6  │  5  │  4  │   tête en bas
├─────┼─ ─ ─┴─ ─ ─┼─────┤   ─ ─ : la coupe
│  8  │  1  │  2  │  3  │   à l'endroit
└─────┴─────┴─────┴─────┘
```

La page 1 est la couverture, la page 8 le dos. Le haut de chaque page part du pli central : une fois plié, le livret est fermé en haut et s'ouvre vers le bas. Chaque page mesure 74,25 × 105 mm.

## Faire ta propre version

Pas besoin de savoir coder. En bas du [site](https://pocketgen.cigogne.net/), dans « Faire ma propre version », dis ce que tu veux changer et copie le prompt. Colle-le dans ton IA (Claude Code, Codex, Cursor…) : elle fait un fork du projet, applique les changements et publie ton site.

À la main :

1. [Fais un fork du projet](https://github.com/omartineau/pocketmodgen/fork).
2. Dans `src/site.ts`, mets le nom de ton site, l'adresse de ton fork et l'adresse publique de ton site (`https://TON-COMPTE.github.io/pocketmodgen/`).
3. Dans ton fork, active Actions (onglet Actions), puis GitHub Pages (Settings → Pages → Source : GitHub Actions).
4. Chaque envoi sur `main` publie ton site.

Le code est sous licence MIT. Une page ou une correction peut servir à d'autres ? Ouvre une pull request.

## Ajouter une page au catalogue

Une page est un fichier dans `src/pages/`. Il est détecté tout seul, sans liste à tenir à jour.

```tsx
import { definePage } from '../page'
import { BOTTOM, Heading, Label, LEFT, Rules } from '../kit'

export default definePage({
  id: 'idees',              // stable : il figure dans les liens partagés
  name: { fr: 'Idées', en: 'Ideas' },
  category: 'notes',
  summary: { fr: 'Pour ne rien laisser filer.', en: 'So nothing slips away.' },
  order: 6,
  fields: [{ key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', chars: 24, default: { fr: 'Idées', en: 'Ideas' } }],
  Page({ week, values, t }) {
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        <Label x={LEFT} y={20}>{t({ fr: 'À creuser', en: 'To explore' })}</Label>
        <Rules from={27} to={BOTTOM} />
      </>
    )
  },
})
```

- Chaque texte existe en français et en anglais : la compilation échoue s'il en manque un. Les autres langues affichent l'anglais tant que personne ne l'a traduit.
- L'unité est le millimètre, l'origine le coin haut gauche de la page.
- Reste entre `LEFT`, `RIGHT`, `TOP` et `BOTTOM` : les imprimantes domestiques laissent un bord blanc.
- `chars` est la longueur qui tient sans être coupée. Facultatif, il indique aux IA combien elles peuvent écrire.
- Dessine avec les briques de `src/kit.tsx` et des attributs SVG, sans classe CSS. Le même dessin sert à l'écran, à l'impression et au PDF.

Pour proposer un nouvel objectif, ajoute une entrée dans `src/goals.ts`.

## Corriger ou ajouter une langue

Le français et l'anglais sont écrits dans le code. Chaque autre langue est un fichier de `src/locales/`, où le texte anglais sert de clé :

```json
"My week": "Meine Woche",
"Week {n}": "Woche {n}"
```

Ces traductions ont été écrites par une IA et n'ont pas été relues par des personnes dont c'est la langue. Si une phrase sonne faux dans la tienne, modifie le fichier sur GitHub et ouvre une pull request : il n'y a rien d'autre à changer.

Pour ajouter une langue, mets son nom dans `src/i18n.ts`, ses jours, ses mois et son format de date dans `src/dates.ts`, et ses textes dans `src/locales/`. `node tools/translations.mjs` liste ce qui manque ou ne sert plus. Pour un alphabet autre que latin, grec ou cyrillique, il faut aussi compléter les polices, voir `tools/fonts/build.sh`.

## Développement

Node 22 ou plus récent.

```bash
npm install
npm run dev      # serveur local
npm test         # semaines, montage, livrets, liens, langues, guide et prompts pour IA
npm run build    # site statique dans dist/
```

Chaque envoi sur `main` lance les tests. Le site lui-même est construit et hébergé avec Coolify ; dans un fork, le même workflow le publie sur GitHub Pages dès que Pages est activé. La vidéo de démonstration est dessinée par du code, voir [tools/video](tools/video/README.md).

## Licence

Code sous licence [MIT](LICENSE). Les polices [Bricolage Grotesque](https://github.com/ateliertriay/bricolage), [Instrument Sans](https://github.com/Instrument/instrument-sans) et [Geologica](https://github.com/googlefonts/geologica) sont sous licence SIL Open Font License (textes dans `src/fonts/`).

Le principe du livret plié à partir d'une feuille vient du [PocketMod](https://pocketmod.com). Ce projet n'y est pas affilié.
