import type { GAME_TYPES, POSITION_GROUPS } from './constants.js';

export type Season = number;

export type Week = number;

export type SeasonType = 'REG' | 'POST' | 'PRE';

export type GameType = (typeof GAME_TYPES)[number];

export type CurrentTeam =
  | 'BUF'
  | 'MIA'
  | 'NE'
  | 'NYJ'
  | 'BAL'
  | 'CIN'
  | 'CLE'
  | 'PIT'
  | 'HOU'
  | 'IND'
  | 'JAX'
  | 'TEN'
  | 'DEN'
  | 'KC'
  | 'LV'
  | 'LAC'
  | 'DAL'
  | 'NYG'
  | 'PHI'
  | 'WAS'
  | 'CHI'
  | 'DET'
  | 'GB'
  | 'MIN'
  | 'ATL'
  | 'CAR'
  | 'NO'
  | 'TB'
  | 'ARI'
  | 'LA'
  | 'SF'
  | 'SEA';

export type HistoricalTeam = 'SD' | 'STL' | 'OAK';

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
