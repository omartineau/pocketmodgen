# pocketmodgen

Compose un livret de poche de 8 pages, imprime-le sur **une seule feuille A4**, plie-le et glisse-le dans ta poche. Un livret par semaine, avec les bonnes dates déjà dessus.

**[Ouvrir l'outil](https://omartineau.github.io/pocketmodgen/)**

![L'outil : objectifs et catalogue à gauche, livret au centre, réglages de la page à droite](docs/apercu.png)

_In English: build an 8-page pocket booklet from a catalog of planner pages and print it on a single A4 sheet. Runs entirely in the browser. The interface and the pages are in French._

## Utilisation

1. Choisis ton objectif : il remplit le livret avec huit pages adaptées.
2. Remplace les pages qui ne te vont pas depuis le catalogue, et déplace-les par glisser-déposer.
3. Remplis ce que tu connais déjà (objectifs, habitudes, tâches) ou laisse vide pour écrire à la main.
4. Imprime en A4 paysage, à 100 %, sur une seule face, ou télécharge le PDF.
5. Plie et coupe en suivant les cinq étapes affichées sous le livret.

La semaine suivante, rouvre l'outil : ta composition est gardée et les dates sont à jour.

## Tout reste dans ton navigateur

Il n'y a ni serveur, ni compte, ni mesure d'audience. Le livret est enregistré dans le stockage local du navigateur et le PDF est créé sur ta machine. « Copier le lien » met le livret entier, textes compris, dans l'ancre de l'adresse, que le navigateur n'envoie pas au serveur : toute personne qui reçoit le lien peut lire ces textes.

## Le montage

![La feuille A4 avec les huit pages en place](docs/feuille.png)

```
┌─────┬─────┬─────┬─────┐
│  8  │  1  │  2  │  3  │   à l'endroit
├─────┼─ ─ ─┴─ ─ ─┼─────┤   ─ ─ : la coupe
│  7  │  6  │  5  │  4  │   tête en bas
└─────┴─────┴─────┴─────┘
```

La page 1 est la couverture, la page 8 le dos. Chaque page mesure 74,25 × 105 mm.

## Ajouter une page au catalogue

Une page est un fichier dans `src/pages/`. Il est détecté tout seul, sans liste à tenir à jour.

```tsx
import { definePage } from '../page'
import { BOTTOM, Heading, Rules } from '../kit'

export default definePage({
  id: 'idees',              // stable : il figure dans les liens partagés
  name: 'Idées',
  category: 'Notes',
  summary: 'Pour ne rien laisser filer.',
  order: 6,
  fields: [{ key: 'titre', label: 'Titre', kind: 'text', default: 'Idées' }],
  Page({ week, values }) {
    return (
      <>
        <Heading week={week}>{values.titre}</Heading>
        <Rules from={23.4} to={BOTTOM} />
      </>
    )
  },
})
```

- L'unité est le millimètre, l'origine le coin haut gauche de la page.
- Reste entre `LEFT`, `RIGHT`, `TOP` et `BOTTOM` : les imprimantes domestiques laissent un bord blanc.
- Dessine avec les briques de `src/kit.tsx` et des attributs SVG, sans classe CSS. Le même dessin sert à l'écran, à l'impression et au PDF.

Pour proposer un nouvel objectif, ajoute une entrée dans `src/goals.ts`.

## Développement

Node 22 ou plus récent.

```bash
npm install
npm run dev      # serveur local
npm test         # semaines, montage, livrets et liens
npm run build    # site statique dans dist/
```

Chaque envoi sur `main` lance les tests puis publie le site sur GitHub Pages.

## Licence

Code sous licence [MIT](LICENSE). Les polices [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) et [Instrument Sans](https://github.com/Instrument/instrument-sans) sont sous licence SIL Open Font License (textes dans `src/fonts/`).

Le principe du livret plié à partir d'une feuille vient du [PocketMod](https://pocketmod.com). Ce projet n'y est pas affilié.
