# Pocket Gen

**Pocketmod Generator.** Build an 8-page pocket booklet, print it on **a single A4 sheet**, fold it and slip it into your pocket. One booklet a week, with the right dates already on it.

**[Open the tool](https://pocketgen.cigogne.net/)** · [Lire en français](README.fr.md)

![The tool: goals and catalog on the left, booklet in the middle, page settings on the right](docs/preview.png)

## What is a pocketmod?

A tiny 8-page booklet made from one sheet of paper: a few folds, one cut, no glue, no staples. You plan your week in it by hand, and it stays in your pocket.

[![Two pages of an open pocketmod on a cutting mat](docs/pocketmod.jpg)](https://pocketgen.cigogne.net/)

The [site](https://pocketgen.cigogne.net/) shows a 30-second video of the folding on your first visit; the "?" button brings it back.

## How to use it

1. Pick your goal: it fills the booklet with eight matching pages.
2. Swap the pages you don't want for others from the catalog, and reorder them by drag and drop.
3. Fill in what you already know (goals, habits, tasks) or leave it empty to write by hand.
4. Print in A4 landscape, at 100%, on one side only, or download the PDF.
5. Fold and cut by following the steps shown under the booklet.

Want a softer booklet? Tick "Rounded corners": light dotted lines show where to cut the outer corners once it is folded.

Want to protect it? At the bottom of the site, "A cover for my booklet" gives you a full-size template (PDF, in French or English) for a cover made from a thin plastic folder and a cord. You can still write on every page, and the cover is reused from week to week.

Next week, open the tool again: your booklet is still there and the dates are up to date.

The interface and the pages come in 28 languages: the 24 official languages of the European Union, Norwegian, Icelandic, Ukrainian and Brazilian Portuguese. The tool follows your browser's language; the menu at the top right switches it, and your choice is remembered.

## Fill it with your AI

Click "Fill it with my AI", describe your week, copy the prompt and paste it into the AI you already use (Claude, ChatGPT, Gemini…). It picks the pages, fills them in and replies with a link that opens your booklet, ready to check and print.

There is no server or API behind this: the whole booklet fits in a link that anyone, or any AI, can write.

```
https://pocketgen.cigogne.net/#pages=couverture,objectifs,semaine,taches,habitudes,notes-lignes,bilan,dos&p2.objectifs=Go%20running%20twice%7CCall%20Leah&week=2027-W01
```

- `pages`: eight page ids, from the front cover to the back cover.
- `pN.field`: the text of a field on page N. `%7C` separates the lines of a list.
- `week`, `ink`, `corners=1`: optional settings.

Two files, rebuilt from the catalog each time the site is published, give AIs the full rules and every page: [llms.txt](https://pocketgen.cigogne.net/llms.txt) and [catalog.json](https://pocketgen.cigogne.net/catalog.json).

## Everything stays in your browser

There is no server, no account and no analytics. The booklet is saved in your browser's local storage and the PDF is made on your machine. "Copy link" puts the whole booklet, including your text, in the address fragment, which browsers do not send to the server: anyone who receives the link can read that text. If you use the AI prompt, the AI you paste it into reads your text too.

## The layout

![The A4 sheet with all eight pages in place](docs/sheet.png)

```
┌─────┬─────┬─────┬─────┐
│  7  │  6  │  5  │  4  │   upside down
├─────┼─ ─ ─┴─ ─ ─┼─────┤   ─ ─ : the cut
│  8  │  1  │  2  │  3  │   upright
└─────┴─────┴─────┴─────┘
```

Page 1 is the front cover, page 8 the back cover. The top of every page starts at the middle fold, so the finished booklet is closed at the top and opens at the bottom. Each page measures 74.25 × 105 mm.

## Make your own version

You don't need to code. At the bottom of the [site](https://pocketgen.cigogne.net/), under "Make my own version", say what you want to change and copy the prompt. Paste it into your AI (Claude Code, Codex, Cursor…): it forks the project, makes the changes and publishes your site.

By hand:

1. [Fork the project](https://github.com/omartineau/pocketmodgen/fork).
2. In `src/site.ts`, put your site's name, the address of your fork and the public address of your site (`https://YOUR-ACCOUNT.github.io/pocketmodgen/`).
3. In your fork, turn on Actions (Actions tab), then GitHub Pages (Settings → Pages → Source: GitHub Actions).
4. Every push to `main` publishes your site.

The code is under the MIT license. Could a page or a fix help others? Open a pull request.

## Add a page to the catalog

A page is one file in `src/pages/`. It is picked up automatically, with no list to maintain.

```tsx
import { definePage } from '../page'
import { BOTTOM, Heading, Label, LEFT, Rules } from '../kit'

export default definePage({
  id: 'idees',              // stable: it is part of shared links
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

- Every text exists in French and English: the build fails if one is missing. The other languages show the English until someone translates it.
- The unit is the millimeter, the origin the top left corner of the page.
- Stay within `LEFT`, `RIGHT`, `TOP` and `BOTTOM`: home printers leave a blank edge.
- `chars` is the length that fits without being cut off. It is optional and tells AIs how much they can write.
- Draw with the building blocks in `src/kit.tsx` and SVG attributes, without CSS classes. The same drawing is used on screen, in print and in the PDF.

To suggest a new goal, add an entry to `src/goals.ts`.

## Fix or add a language

French and English are written in the code. Each other language is one file in `src/locales/`, where the English text is the key:

```json
"My week": "Meine Woche",
"Week {n}": "Woche {n}"
```

These translations were written by an AI and have not been reviewed by native speakers. If something sounds off in your language, edit the file on GitHub and open a pull request: no other change is needed.

To add a language, put its name in `src/i18n.ts`, its days, months and date format in `src/dates.ts`, and its texts in `src/locales/`. `node tools/translations.mjs` lists what is missing or no longer used. For an alphabet other than Latin, Greek or Cyrillic, the fonts need work too, see `tools/fonts/build.sh`.

## Development

Node 22 or later.

```bash
npm install
npm run dev      # local server
npm test         # weeks, layout, booklets, links, languages, AI guide and prompts
npm run build    # static site in dist/
```

Every push to `main` runs the tests. The site itself is built and hosted with Coolify; in a fork, the same workflow publishes it to GitHub Pages once Pages is turned on. The demo video is drawn by code, see [tools/video](tools/video/README.md).

## License

Code under the [MIT](LICENSE) license. The [Bricolage Grotesque](https://github.com/ateliertriay/bricolage), [Instrument Sans](https://github.com/Instrument/instrument-sans) and [Geologica](https://github.com/googlefonts/geologica) fonts are under the SIL Open Font License (texts in `src/fonts/`).

The idea of a booklet folded from one sheet comes from [PocketMod](https://pocketmod.com). This project is not affiliated with it.
