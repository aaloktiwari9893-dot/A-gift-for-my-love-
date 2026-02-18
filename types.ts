
export enum AppState {
  WELCOME = 'WELCOME',
  GAME = 'GAME',
  PROPOSAL = 'PROPOSAL',
  BIRTHDAY_CELEBRATION = 'BIRTHDAY_CELEBRATION',
  RESULT_YES = 'RESULT_YES',
  RESULT_NO = 'RESULT_NO',
  MEMORIES = 'MEMORIES'
}

export interface Memory {
  id: string;
  url: string;
}

export interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  delay: number;
}
