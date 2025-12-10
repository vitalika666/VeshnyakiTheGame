export enum HeroId {
  VITALIK = 'vitalik',
  SHAPA = 'shapa',
  KOSTYA = 'kostya',
  NIKITA = 'nikita',
  BORIS = 'boris',
  DIMA = 'dima',
  TSOKER = 'tsoker',
  ILIK = 'ilik',
  TRO = 'tro',
  SMETANA = 'smetana',
  LYOHA = 'lyoha',
  OLEG = 'oleg',
  TOLYAN = 'tolyan',
  MISHA = 'misha'
}

export interface Hero {
  id: HeroId;
  name: string;
  description: string;
  avatar: string; // Path to image
  traits: string[];
}

export interface GameState {
  currentSceneId: string;
  hero: Hero | null;
  history: string[]; // List of visited scene IDs
  inventory: {
    beer: number;
    money: number;
    hasCamera: boolean;
    drunkLevel: number;
  };
  isGameOver: boolean;
  gameMessage: string | null; // Temporary overlay message
}

export interface Choice {
  text: string;
  nextSceneId: string;
  condition?: (state: GameState) => boolean;
  action?: (state: GameState) => Partial<GameState>; // State mutation
  style?: 'default' | 'danger' | 'success';
}

export type SceneType = 'story' | 'game_over' | 'win';

export interface Scene {
  id: string;
  type?: SceneType;
  text: string; // The main story text
  image: string; // Background/Location image
  locationName: string;
  choices: Choice[];
}
