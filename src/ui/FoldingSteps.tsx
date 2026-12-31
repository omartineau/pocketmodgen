import type { ComponentChildren } from 'preact'

const Paper = (props: { x: number; y: number; width: number; height: number }) => <rect {...props} class="fold-paper" />
const Crease = ({ d }: { d: string }) => <path d={d} class="fold-crease" />
const Cut = ({ d }: { d: string }) => <path d={d} class="fold-cut" />
const Arrow = ({ d }: { d: string }) => <path d={d} class="fold-arrow" />

const STEPS: { text: string; drawing: ComponentChildren }[] = [
  {
    text: 'Imprime sur une seule face, en A4 paysage, à 100 %. Plie la feuille en huit, marque les plis, puis rouvre-la.',
    drawing: (
      <>
        <Paper x={12} y={8} width={96} height={68} />
        <Crease d="M36 8V76M60 8V76M84 8V76M12 42H108" />
      </>
    ),
  },
  {
    text: 'Plie-la en deux, petit côté contre petit côté. Coupe sur le pli du milieu, du bord plié jusqu’au pli suivant.',
    drawing: (
      <>
        <Paper x={36} y={8} width={48} height={68} />
        <Crease d="M60 8V76M60 42H84" />
        <path d="M36 8V76" class="fold-edge" />
        <Cut d="M36 42H60" />
        <g class="fold-scissors" transform="translate(29 42)">
          <circle cx={-8} cy={-4.5} r={3} />
          <circle cx={-8} cy={4.5} r={3} />
          <path d="M-5.4-3L5 3.4M-5.4 3L5-3.4" />
        </g>
      </>
    ),
  },
  {
    text: 'Rouvre la feuille et plie-la en deux dans la longueur, pages imprimées vers l’extérieur.',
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
    text: 'Pousse les deux bouts l’un vers l’autre : la fente s’ouvre, et vue de dessus la feuille forme une croix.',
    drawing: (
      <>
        <path d="M22 42H40L60 24L80 42H98M40 42L60 60L80 42" class="fold-strip" />
        <Arrow d="M4 42H15M11 38L15 42L11 46" />
        <Arrow d="M116 42H105M109 38L105 42L109 46" />
      </>
    ),
  },
  {
    text: 'Rabats les pages autour de la couverture, aplatis bien : le livret est prêt.',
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

export function FoldingSteps() {
  return (
    <section class="folding">
      <h2>Du papier à la poche</h2>
      <ol>
        {STEPS.map(({ text, drawing }, i) => (
          <li key={i}>
            <svg viewBox="0 0 120 84" aria-hidden="true">
              {drawing}
            </svg>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
