# Pocket Gen

**Pocketmod Generator.** Compose un livret de poche de 8 pages, imprime-le sur **une seule feuille A4**, plie-le et glisse-le dans ta poche. Un livret par semaine, avec les bonnes dates déjà dessus.

**[Ouvrir l'outil](https://omartineau.github.io/pocketmodgen/)** · [Read this in English](README.md)

![L'outil : objectifs et catalogue à gauche, livret au centre, réglages de la page à droite](docs/apercu.png)

## C'est quoi, un pocketmod ?

Un mini-livret de 8 pages fait avec une seule feuille de papier : quelques plis, un coup de ciseaux, ni colle ni agrafe. Tu y notes ta semaine à la main, et il reste dans ta poche.

[![Deux pages d'un pocketmod ouvert sur un tapis de découpe](docs/pocketmod.jpg)](https://omartineau.github.io/pocketmodgen/)

Le [site](https://omartineau.github.io/pocketmodgen/) montre le pliage en 30 secondes de vidéo à la première visite ; le bouton « ? » la fait revenir.

## Utilisation

1. Choisis ton objectif : il remplit le livret avec huit pages adaptées.
2. Remplace les pages qui ne te vont pas depuis le catalogue, et déplace-les par glisser-déposer.
3. Remplis ce que tu connais déjà (objectifs, habitudes, tâches) ou laisse vide pour écrire à la main.
4. Imprime en A4 paysage, à 100 %, sur une seule face, ou télécharge le PDF.
5. Plie et coupe en suivant les cinq étapes affichées sous le livret.

La semaine suivante, rouvre l'outil : ta composition est gardée et les dates sont à jour.

L'interface et les pages existent en français et en anglais. L'outil suit la langue du navigateur ; le bouton en haut à droite permet d'en changer, et ce choix est retenu.

## Tout reste dans ton navigateur

Il n'y a ni serveur, ni compte, ni mesure d'audience. Le livret est enregistré dans le stockage local du navigateur et le PDF est créé sur ta machine. « Copier le lien » met le livret entier, textes compris, dans l'ancre de l'adresse, que le navigateur n'envoie pas au serveur : toute personne qui reçoit le lien peut lire ces textes.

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

Pas besoin de savoir coder. En bas du [site](https://omartineau.github.io/pocketmodgen/), dans « Faire ma propre version », dis ce que tu veux changer et copie le prompt. Colle-le dans ton IA (Claude Code, Codex, Cursor…) : elle fait un fork du projet, applique les changements et publie ton site.

À la main :

1. [Fais un fork du projet](https://github.com/omartineau/pocketmodgen/fork).
2. Mets le nom de ton site et l'adresse de ton fork dans `src/site.ts`.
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
  fields: [{ key: 'titre', label: { fr: 'Titre', en: 'Title' }, kind: 'text', default: { fr: 'Idées', en: 'Ideas' } }],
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

- Chaque texte existe en français et en anglais : la compilation échoue s'il en manque un.
- L'unité est le millimètre, l'origine le coin haut gauche de la page.
- Reste entre `LEFT`, `RIGHT`, `TOP` et `BOTTOM` : les imprimantes domestiques laissent un bord blanc.
- Dessine avec les briques de `src/kit.tsx` et des attributs SVG, sans classe CSS. Le même dessin sert à l'écran, à l'impression et au PDF.

Pour proposer un nouvel objectif, ajoute une entrée dans `src/goals.ts`.

## Développement

Node 22 ou plus récent.

```bash
npm install
npm run dev      # serveur local
npm test         # semaines, montage, livrets, liens, langues, prompt
npm run build    # site statique dans dist/
```

Chaque envoi sur `main` lance les tests puis publie le site sur GitHub Pages. La vidéo de démonstration est dessinée par du code, voir [tools/video](tools/video/README.md).

## Licence

Code sous licence [MIT](LICENSE). Les polices [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) et [Instrument Sans](https://github.com/Instrument/instrument-sans) sont sous licence SIL Open Font License (textes dans `src/fonts/`).

Le principe du livret plié à partir d'une feuille vient du [PocketMod](https://pocketmod.com). Ce projet n'y est pas affilié.
