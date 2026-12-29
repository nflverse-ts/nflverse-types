import type { GAME_TYPES, HISTORICAL_TEAMS, NFL_TEAMS, POSITION_GROUPS } from './constants.js';

export type Season = number;

export type Week = number;

export type SeasonType = 'REG' | 'POST' | 'PRE';

export type GameType = (typeof GAME_TYPES)[number];

export type CurrentTeam = (typeof NFL_TEAMS)[number];

export type HistoricalTeam = (typeof HISTORICAL_TEAMS)[number];

export type AnyTeam = CurrentTeam | HistoricalTeam;

export type Team = string;

export type DateString = string;

export type Down = 1 | 2 | 3 | 4;

export type Conference = 'AFC' | 'NFC';

export type Division = 'East' | 'West' | 'North' | 'South';

export type PositionGroup = (typeof POSITION_GROUPS)[number];

export type Position =
  | 'QB'
  | 'RB'
  | 'FB'
  | 'WR'
  | 'TE'
  | 'OL'
  | 'OT'
  | 'OG'
  | 'G'
  | 'T'
  | 'C'
  | 'DL'
  | 'DE'
  | 'DT'
  | 'NT'
  | 'LB'
  | 'ILB'
  | 'OLB'
  | 'MLB'
  | 'DB'
  | 'CB'
  | 'S'
  | 'SS'
  | 'FS'
  | 'SAF'
  | 'K'
  | 'P'
  | 'LS'
  | 'PR'
  | 'KR';

export interface NflverseMetadata {
  readonly nflverseType?: string;
  readonly nflverseTimestamp?: string;
}
