import { definePage } from '../page'
import { BOTTOM, Column, Heading, Label, LEFT, Rules } from '../kit'

export default definePage({
  id: 'rendez-vous',
  name: 'Rendez-vous',
  category: 'Planning',
  summary: 'Jour, heure et sujet de chaque rendez-vous ou échéance.',
  order: 5,
  Page({ week }) {
    return (
      <>
        <Heading week={week}>Rendez-vous</Heading>
        <Label x={LEFT} y={19.6}>
          Jour
        </Label>
        <Label x={LEFT + 13} y={19.6}>
          Heure
        </Label>
        <Label x={LEFT + 26} y={19.6}>
          Avec qui, où, pour quoi
        </Label>
        <Rules from={28} to={BOTTOM} step={7.1} />
        <Column x={LEFT + 11.5} y1={17} y2={BOTTOM} />
        <Column x={LEFT + 24.5} y1={17} y2={BOTTOM} />
      </>
    )
  },
})
