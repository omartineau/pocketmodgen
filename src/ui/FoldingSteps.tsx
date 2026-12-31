import type { ComponentChildren } from 'preact'
import { useT, type Localized } from '../i18n'

const Paper = (props: { x: number; y: number; width: number; height: number }) => <rect {...props} class="fold-paper" />
const Crease = ({ d }: { d: string }) => <path d={d} class="fold-crease" />
const Cut = ({ d }: { d: string }) => <path d={d} class="fold-cut" />
const Arrow = ({ d }: { d: string }) => <path d={d} class="fold-arrow" />

interface Step {
  text: Localized
  drawing: ComponentChildren
}

const Scissors = ({ x, y, angle = 0 }: { x: number; y: number; angle?: number }) => (
  <g class="fold-scissors" transform={`translate(${x} ${y}) rotate(${angle})`}>
    <circle cx={-8} cy={-4.5} r={3} />
    <circle cx={-8} cy={4.5} r={3} />
    <path d="M-5.4-3L5 3.4M-5.4 3L5-3.4" />
  </g>
)

const STEPS: Step[] = [
  {
    text: {
      fr: 'Imprime sur une seule face, en A4 paysage, à 100 %. Plie la feuille en huit, marque les plis, puis rouvre-la.',
      en: 'Print on one side only, A4 landscape, at 100%. Fold the sheet into eight, crease well, then open it again.',
    },
    drawing: (
      <>
        <Paper x={12} y={8} width={96} height={68} />
        <Crease d="M36 8V76M60 8V76M84 8V76M12 42H108" />
      </>
    ),
  },
  {
    text: {
      fr: 'Plie-la en deux, petit côté contre petit côté. Coupe sur le pli du milieu, du bord plié jusqu’au pli suivant.',
      en: 'Fold it in half, short edge to short edge. Cut along the middle crease, from the folded edge to the next crease.',
    },
    drawing: (
      <>
        <Paper x={36} y={8} width={48} height={68} />
        <Crease d="M60 8V76M60 42H84" />
        <path d="M36 8V76" class="fold-edge" />
        <Cut d="M36 42H60" />
        <Scissors x={29} y={42} />
      </>
    ),
  },
  {
    text: {
      fr: 'Rouvre la feuille et plie-la en deux dans la longueur, pages imprimées vers l’extérieur.',
      en: 'Open the sheet and fold it in half lengthwise, with the printed pages on the outside.',
    },
    drawing: (
      <>
        <Paper x={12} y={26} width={96} height={34} />
        <Crease d="M36 26V60M60 26V60M84 26V60" />
        <path d="M12 26H36M84 26H108" class="fold-edge" />
        <Cut d="M36 26H84" />
      </>
    ),
  },
  {
    text: {
      fr: 'Pousse les deux bouts l’un vers l’autre : la fente s’ouvre, et vue de dessus la feuille forme une croix.',
      en: 'Push the two ends toward each other: the slit opens and, seen from above, the sheet forms a cross.',
    },
    drawing: (
      <>
        <path d="M22 42H40L60 24L80 42H98M40 42L60 60L80 42" class="fold-strip" />
        <Arrow d="M4 42H15M11 38L15 42L11 46" />
        <Arrow d="M116 42H105M109 38L105 42L109 46" />
      </>
    ),
  },
  {
    text: {
      fr: 'Rabats les pages autour de la couverture, aplatis bien : le livret est prêt.',
      en: 'Wrap the pages around so the cover is on top and press flat: your booklet is ready.',
    },
    drawing: (
      <>
        <path d="M48 16L84 12V68L48 72Z" class="fold-paper" />
        <path d="M44 14H79V70H44Z" class="fold-paper" />
        <path d="M44 14V70" class="fold-edge" />
        <text x={61.5} y={50} class="fold-number">
          1
        </text>
      </>
    ),
  },
]

const CORNERS: Step = {
  text: {
    fr: 'Arrondis les deux coins extérieurs de chaque feuillet en suivant les pointillés. S’il en manque en bas, une pièce de 1 centime donne le même arrondi.',
    en: 'Round the two outer corners of each leaf along the dotted line. If part of it is missing at the bottom, a 1-cent euro coin has the same curve.',
  },
  drawing: (
    <>
      <path d="M42 14H70A7 7 0 0 1 77 21V63A7 7 0 0 1 70 70H42Z" class="fold-paper" />
      <path d="M42 14V70" class="fold-edge" />
      <Cut d="M70 14A7 7 0 0 1 77 21M77 63A7 7 0 0 1 70 70" />
      <text x={59.5} y={50} class="fold-number">
        1
      </text>
      <Scissors x={91} y={17} angle={180} />
    </>
  ),
}

export function FoldingSteps({ corners }: { corners: boolean }) {
  const t = useT()
  const steps = corners ? [...STEPS, CORNERS] : STEPS
  return (
    <section class="folding">
      <h2>{t({ fr: 'Du papier à la poche', en: 'From paper to pocket' })}</h2>
      <ol class={corners ? 'six' : undefined}>
        {steps.map(({ text, drawing }, i) => (
          <li key={i}>
            <svg viewBox="0 0 120 84" aria-hidden="true">
              {drawing}
            </svg>
            <p>{t(text)}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
