import { render } from 'preact'
import { App } from './ui/App'
import { loadFonts } from './fonts'
import './style.css'

const start = () => render(<App />, document.getElementById('app')!)

// Les pages mesurent leurs textes : il faut les polices avant le premier affichage.
loadFonts().then(start, (error) => {
  console.error('Polices non chargées, affichage avec celles du système.', error)
  start()
})
