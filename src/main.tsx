import { render } from 'preact'
import { App } from './ui/App'
import { preferredLang } from './i18n'
import { prepareLang } from './language'
import './style.css'

const lang = preferredLang()
const start = () => render(<App initialLang={lang} />, document.getElementById('app')!)

// Les pages mesurent leurs textes : il faut les polices avant le premier affichage.
prepareLang(lang).then(start, (error) => {
  console.error('Langue ou polices non chargées, affichage avec ce qui est disponible.', error)
  start()
})
