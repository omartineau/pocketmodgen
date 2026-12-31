import type { Values } from './page'

export interface Goal {
  id: string
  name: string
  summary: string
  /** Les huit pages du livret, de la couverture au dos. */
  pages: (string | [id: string, values: Values])[]
  /** Autres pages à mettre en avant dans le catalogue pour cet objectif. */
  suggestions: string[]
}

export const GOALS: Goal[] = [
  {
    id: 'semaine',
    name: 'Piloter ma semaine',
    summary: 'Trois objectifs, un planning, des habitudes et un bilan.',
    pages: ['couverture', 'objectifs', 'semaine', 'taches', 'habitudes', 'notes-lignes', 'bilan', 'calendrier'],
    suggestions: ['rendez-vous', 'matrice', 'jours', 'dos'],
  },
  {
    id: 'agenda',
    name: 'Planifier chaque jour',
    summary: 'Un vrai agenda, avec de la place pour les sept jours.',
    pages: [
      'couverture',
      'objectifs',
      ['jours', { jours: 'lun-mar' }],
      ['jours', { jours: 'mer-jeu' }],
      ['jours', { jours: 'ven-dim' }],
      'taches',
      'notes-points',
      'dos',
    ],
    suggestions: ['journee', 'rendez-vous', 'matrice', 'calendrier'],
  },
  {
    id: 'projet',
    name: 'Avancer sur un projet',
    summary: 'Un seul cap, les prochaines actions et du temps protégé.',
    pages: [
      ['couverture-titre', { titre: 'Mon projet' }],
      'objectif-unique',
      'projet',
      'concentration',
      'reunion',
      'notes-carreaux',
      'bilan',
      'calendrier',
    ],
    suggestions: ['taches', 'matrice', 'relances', 'notes-points'],
  },
  {
    id: 'habitudes',
    name: 'Installer des habitudes',
    summary: 'Suivre chaque jour, comprendre ce qui aide, ajuster.',
    pages: [
      'couverture',
      ['objectif-unique', { titre: 'Mon cap' }],
      'habitudes',
      'humeur',
      'bons-moments',
      'notes-lignes',
      'bilan',
      'dos',
    ],
    suggestions: ['sante', 'objectifs', 'notes-points'],
  },
  {
    id: 'forme',
    name: 'Bouger et récupérer',
    summary: 'Séances, sommeil, menus et énergie sur la semaine.',
    pages: ['couverture', 'objectifs', 'seances', 'sante', 'repas', 'courses', 'humeur', 'bilan'],
    suggestions: ['habitudes', 'bons-moments', 'dos'],
  },
  {
    id: 'reunions',
    name: 'Suivre mes réunions',
    summary: 'Rendez-vous, comptes rendus et personnes à relancer.',
    pages: ['couverture', 'rendez-vous', 'relances', 'reunion', 'reunion', 'reunion', 'taches', 'calendrier'],
    suggestions: ['matrice', 'projet', 'notes-lignes', 'dos'],
  },
  {
    id: 'maison',
    name: 'Organiser la maison',
    summary: 'Menus, courses, tâches, dépenses et appels à passer.',
    pages: [
      'couverture',
      'semaine',
      'repas',
      'courses',
      ['taches', { titre: 'À la maison' }],
      'depenses',
      'relances',
      'calendrier',
    ],
    suggestions: ['notes-lignes', 'a-decouvrir', 'dos'],
  },
  {
    id: 'etudes',
    name: 'Réviser et apprendre',
    summary: 'Des blocs de travail et des notions à relire.',
    pages: ['couverture', 'objectifs', 'concentration', 'semaine', 'reviser', 'reviser', 'bilan', 'calendrier'],
    suggestions: ['notes-carreaux', 'notes-lignes', 'taches', 'a-decouvrir'],
  },
  {
    id: 'carnet',
    name: 'Prendre des notes',
    summary: 'Un carnet presque vide, avec trois trames différentes.',
    pages: [
      'couverture-titre',
      'notes-lignes',
      ['notes-lignes', { titre: '' }],
      'notes-points',
      'notes-points',
      'notes-carreaux',
      'a-decouvrir',
      'dos',
    ],
    suggestions: ['taches', 'reunion', 'reviser'],
  },
]

export const findGoal = (id: string | null) => GOALS.find((g) => g.id === id)
