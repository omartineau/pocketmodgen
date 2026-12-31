import type { Localized } from './i18n'
import type { Values } from './page'

export interface Goal {
  id: string
  name: Localized
  summary: Localized
  /** Les huit pages du livret, de la couverture au dos. */
  pages: (string | [id: string, values: Values])[]
  /** Autres pages à mettre en avant dans le catalogue pour cet objectif. */
  suggestions: string[]
}

export const GOALS: Goal[] = [
  {
    id: 'semaine',
    name: { fr: 'Piloter ma semaine', en: 'Run my week' },
    summary: { fr: 'Trois objectifs, un planning, des habitudes et un bilan.', en: 'Three goals, a plan, habits and a review.' },
    pages: ['couverture', 'objectifs', 'semaine', 'taches', 'habitudes', 'notes-lignes', 'bilan', 'calendrier'],
    suggestions: ['rendez-vous', 'matrice', 'jours', 'dos'],
  },
  {
    id: 'agenda',
    name: { fr: 'Planifier chaque jour', en: 'Plan every day' },
    summary: { fr: 'Un vrai agenda, avec de la place pour les sept jours.', en: 'A real planner, with room for all seven days.' },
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
    name: { fr: 'Avancer sur un projet', en: 'Move a project forward' },
    summary: { fr: 'Un seul cap, les prochaines actions et du temps protégé.', en: 'One direction, the next actions and protected time.' },
    pages: [
      ['couverture-titre', { titre: { fr: 'Mon projet', en: 'My project' } }],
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
    name: { fr: 'Installer des habitudes', en: 'Build habits' },
    summary: { fr: 'Suivre chaque jour, comprendre ce qui aide, ajuster.', en: 'Track each day, see what helps, adjust.' },
    pages: [
      'couverture',
      ['objectif-unique', { titre: { fr: 'Mon cap', en: 'My direction' } }],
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
    name: { fr: 'Bouger et récupérer', en: 'Move and recover' },
    summary: { fr: 'Séances, sommeil, menus et énergie sur la semaine.', en: 'Workouts, sleep, meals and energy over the week.' },
    pages: ['couverture', 'objectifs', 'seances', 'sante', 'repas', 'courses', 'humeur', 'bilan'],
    suggestions: ['habitudes', 'bons-moments', 'dos'],
  },
  {
    id: 'reunions',
    name: { fr: 'Suivre mes réunions', en: 'Track my meetings' },
    summary: { fr: 'Rendez-vous, comptes rendus et personnes à relancer.', en: 'Appointments, meeting notes and people to follow up with.' },
    pages: ['couverture', 'rendez-vous', 'relances', 'reunion', 'reunion', 'reunion', 'taches', 'calendrier'],
    suggestions: ['matrice', 'projet', 'notes-lignes', 'dos'],
  },
  {
    id: 'maison',
    name: { fr: 'Organiser la maison', en: 'Run the household' },
    summary: { fr: 'Menus, courses, tâches, dépenses et appels à passer.', en: 'Meals, shopping, chores, expenses and calls to make.' },
    pages: [
      'couverture',
      'semaine',
      'repas',
      'courses',
      ['taches', { titre: { fr: 'À la maison', en: 'Around the house' } }],
      'depenses',
      'relances',
      'calendrier',
    ],
    suggestions: ['notes-lignes', 'a-decouvrir', 'dos'],
  },
  {
    id: 'etudes',
    name: { fr: 'Réviser et apprendre', en: 'Study and learn' },
    summary: { fr: 'Des blocs de travail et des notions à relire.', en: 'Focused work blocks and ideas to review.' },
    pages: ['couverture', 'objectifs', 'concentration', 'semaine', 'reviser', 'reviser', 'bilan', 'calendrier'],
    suggestions: ['notes-carreaux', 'notes-lignes', 'taches', 'a-decouvrir'],
  },
  {
    id: 'carnet',
    name: { fr: 'Prendre des notes', en: 'Take notes' },
    summary: { fr: 'Un carnet presque vide, avec trois trames différentes.', en: 'A nearly blank notebook with three kinds of paper.' },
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
