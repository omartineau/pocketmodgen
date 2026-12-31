/** Identité du site. À changer en premier dans une copie du projet. */
export const NAME = 'Pocket Gen'
export const TAGLINE = 'Pocketmod Generator'
export const REPO_SLUG = 'omartineau/pocketmodgen'
export const REPO = `https://github.com/${REPO_SLUG}`
const [owner, repo] = REPO_SLUG.split('/')
/** Adresse publique, écrite dans llms.txt. À remplacer si le site a son propre domaine. */
export const SITE_URL = `https://${owner}.github.io/${repo}/`
/** Les auteurs du site d'origine, et la page personnelle d'Olivier. */
export const AUTHORS = ['Olivier Martineau', 'Claude'] as const
export const AUTHOR_URL = 'https://olivier.cigogne.net/'
