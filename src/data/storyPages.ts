import { StoryPageData } from '../types';

export const STORY_PAGES: StoryPageData[] = [
  {
    id: 1,
    title: 'Le tapis bleu',
    paragraphs: [
      'C’est l’heure des jeux dans la classe des petits.',
      'Au milieu du tapis bleu, il y a un magnifique train rouge en bois.',
    ],
    touchCue: 'Touche le train rouge pour le faire avancer !',
    sceneKey: 'classroom_train',
    accentColor: '#D93829',
  },
  {
    id: 2,
    title: 'Léo arrive',
    paragraphs: ['Léo arrive en courant. Il attrape le train et dit très fort :'],
    dialogue: '« C’est à moi ! Touche pas ! »',
    touchCue: 'Touche Léo pour le voir attraper le train.',
    sceneKey: 'leo_grabs',
    accentColor: '#D93829',
  },
  {
    id: 3,
    title: 'Mia regarde le wagon',
    paragraphs: [
      'Mia s’approche doucement.',
      'Elle aimerait bien jouer avec le wagon jaune, juste derrière.',
    ],
    touchCue: 'Touche Mia pour la faire avancer doucement.',
    sceneKey: 'mia_approaches',
    accentColor: '#E09F1F',
  },
  {
    id: 4,
    title: 'Léo dit non',
    paragraphs: ['Léo fronce les sourcils et pousse Mia avec son épaule.'],
    dialogue: '« Non ! J’ai dit que c’est tout à moi ! Va-t’en ! »',
    touchCue: 'Touche la bulle de Léo pour voir sa réaction.',
    sceneKey: 'leo_pushes',
    accentColor: '#C53030',
  },
  {
    id: 5,
    title: 'Mia est triste',
    paragraphs: [
      'Mia recule. Ses yeux piquent et une grosse larme coule sur sa joue.',
      'Elle a le cœur tout serré et va s’asseoir toute seule dans un coin.',
    ],
    touchCue: 'Touche doucement la joue de Mia pour la consoler.',
    sceneKey: 'mia_cries',
    accentColor: '#2B6CB0',
  },
  {
    id: 6,
    title: 'Tout seul sur le tapis',
    paragraphs: [
      'Léo pousse son train tout seul. Tchou-tchou... Mais sans personne pour faire la gare ou le chef de train, le jeu n’est pas très drôle.',
      'Léo regarde Mia qui pleure. Il comprend qu’il lui a fait de la peine.',
    ],
    touchCue: 'Touche le train, puis regarde Mia avec Léo.',
    sceneKey: 'leo_alone',
    accentColor: '#4A5568',
  },
  {
    id: 7,
    title: 'Pardon Mia',
    paragraphs: [
      'Alors, Léo prend le petit wagon jaune dans sa main, se lève et marche vers Mia.',
    ],
    dialogue: '« Pardon Mia, dit Léo tout doucement. Tu veux jouer avec moi ? »',
    touchCue: 'Touche Léo pour l’aider à apporter le wagon jaune à Mia.',
    sceneKey: 'leo_apologizes',
    accentColor: '#2F855A',
  },
  {
    id: 8,
    title: 'Clic !',
    paragraphs: [
      'Mia essuie sa larme et fait un grand sourire.',
      'Elle prend le wagon jaune et l’accroche au train rouge. Clic !',
    ],
    touchCue: 'Touche ou glisse le wagon jaune sur le train rouge !',
    sceneKey: 'wagon_click',
    accentColor: '#E09F1F',
  },
  {
    id: 9,
    title: 'Tellement plus rigolo à deux !',
    paragraphs: [
      'Ensemble, Léo et Mia font rouler le grand train sur tout le tapis.',
      'Tchou-tchou ! C’est tellement plus rigolo à deux !',
    ],
    touchCue: 'Touche le grand train pour le faire rouler ensemble !',
    sceneKey: 'together_finale',
    accentColor: '#2F855A',
  },
];
