import { isSource, LANG_NAMES, type Lang } from './i18n'
import { NAME, REPO, REPO_SLUG } from './site'

/** Le message à coller dans une IA pour obtenir sa propre version du site, publiée. */
export function buildPrompt(wish: string, lang: Lang): string {
  return lang === 'fr' ? french(wish.trim()) : english(wish.trim()) + answerIn(lang)
}

/** Les prompts sont écrits en français et en anglais. Dans les autres langues, l'IA lit l'anglais et répond dans la bonne. */
export const answerIn = (lang: Lang) => (isSource(lang) ? '' : `\n\nMy language is ${LANG_NAMES[lang]} (${lang}). Write everything you say to me in that language.`)

const REPO_NAME = REPO_SLUG.split('/')[1]

const french = (wish: string) => `Aide-moi à créer et à publier ma propre version de ${NAME}, un site qui compose un livret de poche de 8 pages à imprimer sur une feuille A4.

Le projet d'origine : ${REPO} (licence MIT, je peux le copier et le modifier).

Ce que je veux changer :
${wish || 'Demande-moi d’abord ce que je veux changer, avec quelques exemples : nouvelles pages, autres objectifs, couleurs, textes, nom du site.'}

Je ne sais pas coder. Fais la partie technique toi-même, explique-moi en mots simples, et ne me sollicite que pour les choix à faire ou pour ce qui demande mon intervention, comme la connexion à GitHub. Si tu ne peux pas exécuter de commandes, guide-moi clic par clic sur le site de GitHub.

Procède dans cet ordre :
1. Vérifie que j'ai un compte GitHub et que tu y as accès (\`gh auth status\`). Sinon, aide-moi à le créer et à me connecter.
2. Fais un fork du projet sur mon compte, puis récupère-le : \`gh repo fork ${REPO_SLUG} --clone\`.
3. Lis README.md, puis src/pages/ (un fichier par page), src/kit.tsx (les briques de dessin) et src/goals.ts (les objectifs).
4. Fais mes changements en suivant les règles du README : tout texte existe en français et en anglais (une langue de src/locales/ sans traduction affiche l'anglais), les mesures sont en millimètres, le dessin reste dans les marges.
5. Dans src/site.ts, mets le nom de mon site, l'adresse de mon fork et l'adresse publique de mon site (celle de l'étape 8). Garde le fichier LICENSE.
6. Lance \`npm install\`, \`npm test\` et \`npm run build\`, corrige ce qui échoue, puis montre-moi le résultat avec \`npm run dev\`. Attends mon accord avant de publier.
7. Publie : active GitHub Actions sur le fork (onglet Actions, désactivé par défaut sur une copie), puis GitHub Pages avec la source « GitHub Actions » (\`gh api -X POST repos/MON-COMPTE/${REPO_NAME}/pages -f build_type=workflow\`), et envoie les changements sur la branche main.
8. Attends la fin de la publication, vérifie que le site s'ouvre et donne-moi son adresse : https://MON-COMPTE.github.io/${REPO_NAME}/

Si un de mes changements peut servir à tout le monde, propose-moi de l'envoyer au projet d'origine par une pull request, mais ne le fais pas sans mon accord.`

const english = (wish: string) => `Help me create and publish my own version of ${NAME}, a website that builds an 8-page pocket booklet to print on one A4 sheet.

The original project: ${REPO} (MIT license, I am allowed to copy and change it).

What I want to change:
${wish || 'Ask me first what I want to change, with a few examples: new pages, other goals, colors, wording, the name of the site.'}

I am not a developer. Do the technical part yourself, explain things in plain words, and only ask me for decisions or for what only I can do, such as signing in to GitHub. If you cannot run commands, guide me click by click on the GitHub website.

Work in this order:
1. Check that I have a GitHub account and that you can use it (\`gh auth status\`). If not, help me create one and sign in.
2. Fork the project to my account and download it: \`gh repo fork ${REPO_SLUG} --clone\`.
3. Read README.md, then src/pages/ (one file per page), src/kit.tsx (the drawing blocks) and src/goals.ts (the goals).
4. Make my changes following the rules in the README: every text exists in French and English (a language in src/locales/ without a translation shows the English), measurements are in millimeters, the drawing stays within the margins.
5. In src/site.ts, put the name of my site, the address of my fork and the public address of my site (the one in step 8). Keep the LICENSE file.
6. Run \`npm install\`, \`npm test\` and \`npm run build\`, fix anything that fails, then show me the result with \`npm run dev\`. Wait for my approval before publishing.
7. Publish: turn on GitHub Actions on the fork (Actions tab, off by default on a copy), then GitHub Pages with "GitHub Actions" as the source (\`gh api -X POST repos/MY-ACCOUNT/${REPO_NAME}/pages -f build_type=workflow\`), and push the changes to the main branch.
8. Wait until it is published, check that the site opens and give me its address: https://MY-ACCOUNT.github.io/${REPO_NAME}/

If one of my changes could be useful to everyone, offer to send it to the original project as a pull request, but do not do it without my approval.`
