/**
 * Le mode d'emploi pour les IA : comment composer un livret en écrivant un simple lien.
 * Il est tiré du catalogue, donc toujours à jour, et sert à trois endroits :
 * `llms.txt` et `catalog.json` (écrits à la publication, voir vite.config.ts), et le bouton « Remplir avec mon IA ».
 */
import { slotsOf, type Booklet } from './booklet'
import { CATALOG } from './catalog'
import { GOALS } from './goals'
import { isSource, LANGS, type Lang, type Localized, type Source } from './i18n'
import { INKS } from './ink'
import { readableHash } from './link'
import { CATEGORIES, type Category, type Field } from './page'
import { answerIn } from './prompt'
import { NAME, REPO, SITE_URL } from './site'
import { parseWeek, weekId, weekRange, type Week } from './week'

const EXAMPLE_WEEK = parseWeek('2027-W01')!

const EXAMPLE_VALUES: Record<Source, Record<string, Record<string, string>>> = {
  fr: {
    couverture: { intention: 'Finir ce que j’ai commencé' },
    objectifs: { objectifs: 'Envoyer le devis (mairie)\nCourir deux fois\nAppeler Léa' },
    taches: { elements: 'Acheter pain & lait\nRéserver le train' },
  },
  en: {
    couverture: { intention: 'Finish what I started' },
    objectifs: { objectifs: 'Send the quote (city hall)\nGo running twice\nCall Leah' },
    taches: { elements: 'Buy bread & milk\nBook the train' },
  },
}

/** Le lien donné en exemple : l'objectif « semaine », avec quelques textes. */
export function exampleBooklet(lang: Source): Booklet {
  const slots = slotsOf(GOALS[0]).map((slot) => ({ ...slot, values: EXAMPLE_VALUES[lang][slot.page] ?? slot.values }))
  return { ...plain, ink: 'bleu', slots }
}

function describeField(field: Field, lang: Source): string {
  const fr = lang === 'fr'
  if (field.kind === 'choice') {
    const options = field.options.map((o) => `${o.value} = ${o.label[lang]}`).join(', ')
    return fr ? `${field.key} (au choix : ${options} ; par défaut ${field.default})` : `${field.key} (one of: ${options}; default ${field.default})`
  }
  const chars = field.chars && (fr ? `${field.chars} caractères` : `${field.chars} characters`)
  const size =
    field.kind === 'list'
      ? [fr ? `liste, ${field.max} lignes` : `list, ${field.max} lines`, chars && (fr ? `${chars} par ligne` : `${chars} per line`)]
      : [fr ? 'texte' : 'text', chars]
  const preset = field.default && (fr ? `« ${field.default.fr} » par défaut` : `default "${field.default.en}"`)
  return `${field.key} (${[...size, preset].filter(Boolean).join(', ')})`
}

function describePages(lang: Source): string {
  const [label, separator] = lang === 'fr' ? ['Champs :', ' ; '] : ['Fields:', '; ']
  return (Object.keys(CATEGORIES) as Category[])
    .map((category) => {
      const pages = CATALOG.filter((p) => p.category === category).map((p) => {
        const fields = p.fields?.map((f) => describeField(f, lang)).join(separator)
        return `- ${p.id} — ${p.name[lang]}. ${p.summary[lang]}${fields ? ` ${label} ${fields}` : ''}`
      })
      return `### ${CATEGORIES[category][lang]}\n${pages.join('\n')}`
    })
    .join('\n\n')
}

const plain = { goal: null, ink: 'noir', marks: true, corners: false } as const

/** Chaque objectif avec le début de lien équivalent, réglages des pages compris. */
const describeGoals = (lang: Source) =>
  GOALS.map((g) => `- ${g.id} — ${g.name[lang]}. ${g.summary[lang]} ${readableHash({ ...plain, slots: slotsOf(g) }, lang)}`).join('\n')

const inkIds = Object.keys(INKS).join(', ')

/** La partie commune à `llms.txt` et au prompt : format du lien, conseils, catalogue. */
function manual(site: string, lang: Source): string {
  const example = site + readableHash(exampleBooklet(lang), lang, EXAMPLE_WEEK)
  return lang === 'fr'
    ? `## Écrire le lien

${site}#pages=ID1,ID2,…,ID8&pN.CHAMP=TEXTE&week=SEMAINE

- pages : huit identifiants du catalogue ci-dessous, dans l'ordre, séparés par des virgules. La page 1 est la couverture, la page 8 le dos. Une même page peut servir plusieurs fois.
- pN.CHAMP : le texte d'un champ de la page N (de 1 à 8). Dans une liste, sépare les lignes par %7C.
- week : la semaine du livret, sous la forme 2027-W01, ou l'un de ses jours, sous la forme 2027-01-04. Sans ce réglage, le site prend la semaine en cours, ou la suivante à partir du vendredi.
- ink (facultatif) : ${inkIds}.
- corners=1 (facultatif) : coins arrondis à découper.
- goal=ID : remplace « pages » pour partir d'un objectif tout prêt.

Encode les textes : espace %20, & %26, # %23, % %25, + %2B, apostrophe droite %27, parenthèses %28 et %29, guillemets %22. Les lettres accentuées peuvent rester telles quelles.

Exemple :
${example}

## Bien composer

- Choisis les pages d'après ce que la personne raconte, pas pour montrer tout le catalogue. Les pages 2-3, 4-5 et 6-7 se font face.
- N'utilise que les identifiants et les champs listés ici.
- Écris court : au-delà de la longueur indiquée, le texte est coupé à l'impression, et les lignes en trop d'une liste ne sont pas imprimées.
- N'invente rien. Ce que tu ne sais pas, ne le mets pas dans le lien : un champ absent laisse de la place pour écrire à la main, et c'est l'intérêt du livret.
- Réponds avec un seul lien cliquable et complet, puis une ou deux phrases sur les pages choisies. Propose d'ajuster.
- Les textes restent dans l'adresse, après le #, que le navigateur n'envoie pas au site. Toute personne qui reçoit le lien peut les lire.

## Objectifs tout prêts

${describeGoals(lang)}

## Catalogue des pages

${describePages(lang)}`
    : `## Write the link

${site}#pages=ID1,ID2,…,ID8&pN.FIELD=TEXT&week=WEEK

- pages: eight ids from the catalog below, in order, separated by commas. Page 1 is the front cover, page 8 the back cover. The same page can be used more than once.
- pN.FIELD: the text for one field of page N (1 to 8). In a list, separate the lines with %7C.
- week: the week of the booklet, written 2027-W01, or any day in it, written 2027-01-04. Without it, the site uses the current week, or the next one from Friday on.
- ink (optional): ${inkIds} (black, blue, red, green).
- corners=1 (optional): rounded corners to cut out.
- goal=ID: use instead of "pages" to start from a ready-made goal.

Encode the texts: space %20, & %26, # %23, % %25, + %2B, straight apostrophe %27, parentheses %28 and %29, double quotes %22. Accented letters can stay as they are.

Example:
${example}

## Compose it well

- Pick pages from what the person tells you, not to show off the whole catalog. Pages 2-3, 4-5 and 6-7 face each other.
- Only use the ids and fields listed here. They are in French because they are stable identifiers; the printed pages follow the language of the reader's browser (${LANGS.length} languages). Write your texts in the person's language.
- Keep it short: beyond the length given, text is cut off in print, and extra lines in a list are not printed.
- Do not invent anything. Leave out what you do not know: a missing field leaves room to write by hand, which is the point of the booklet.
- Reply with one complete, clickable link, then one or two sentences about the pages you chose. Offer to adjust.
- The texts stay in the address, after the #, which browsers do not send to the site. Anyone who receives the link can read them.

## Ready-made goals

${describeGoals(lang)}

## Page catalog

${describePages(lang)}`
}

/** `llms.txt`, en anglais comme le veut l'usage. */
export const llmsTxt = () => `# ${NAME}

> ${NAME} is a free website that builds a pocketmod: an 8-page pocket booklet for one week (goals, planning, habits, notes), printed on a single A4 sheet, then folded. You can prepare a booklet for someone by writing a link. There is no API, no account and nothing to install.

The person opens the link, checks the booklet, changes it if they like and prints it from ${SITE_URL}

${manual(SITE_URL, 'en')}

## More

- [catalog.json](${SITE_URL}catalog.json): the same catalog as data, in French and English
- [Source code](${REPO}): MIT license
`

/** `catalog.json` : le catalogue sous forme de données. */
export const catalogData = () => ({
  name: NAME,
  site: SITE_URL,
  guide: `${SITE_URL}llms.txt`,
  example: SITE_URL + readableHash(exampleBooklet('en'), 'en', EXAMPLE_WEEK),
  inks: Object.entries(INKS).map(([id, { label }]) => ({ id, label })),
  goals: GOALS.map(({ id, name, summary, pages, suggestions }) => ({
    id,
    name,
    summary,
    pages: pages.map((p) => (typeof p === 'string' ? { id: p } : { id: p[0], values: p[1] })),
    suggestions,
  })),
  pages: CATALOG.map(({ id, name, category, summary, fields = [] }) => ({ id, name, category, summary, fields })),
})

interface FillRequest {
  /** Ce que la personne raconte de sa semaine. */
  wish: string
  site: string
  booklet: Booklet
  week: Week
}

/** Le message à coller dans une IA pour qu'elle remplisse le livret. Il se suffit à lui-même : l'IA n'a pas besoin du web. */
export function fillPrompt({ wish, site, booklet, week }: FillRequest, lang: Lang): string {
  const current = site + readableHash(booklet, lang, week)
  const text: Localized = {
    fr: `Prépare mon livret de poche avec ${NAME} (${site}), un site qui place 8 petites pages sur une feuille A4 à imprimer et à plier. Tu n'as rien à installer ni à ouvrir : tu écris un lien, je l'ouvre et j'imprime.

Ma demande :
${wish.trim() || 'Demande-moi d’abord, en une seule question, ce que j’ai de prévu cette semaine et ce qui compte le plus pour moi.'}

La semaine du livret : ${weekRange(week, lang)} (week=${weekId(week)}).
Mon livret actuel, à reprendre comme base si ses pages conviennent à ma demande :
${current}

${manual(site, 'fr')}`,
    en: `Prepare my pocket booklet with ${NAME} (${site}), a website that places 8 small pages on one A4 sheet to print and fold. You have nothing to install or open: you write a link, I open it and print.

My request:
${wish.trim() || 'Ask me first, in a single question, what I have planned this week and what matters most to me.'}

The week of the booklet: ${weekRange(week, lang)} (week=${weekId(week)}).
My current booklet, to start from if its pages suit my request:
${current}

${manual(site, 'en')}`,
  }
  if (isSource(lang)) return text[lang]
  return `${text.en}${answerIn(lang)} Write the texts of the booklet in that language too.`
}
