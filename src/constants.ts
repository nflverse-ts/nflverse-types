import type { SeasonType } from './types.js';

export const MIN_SEASON = 1999;

export const MAX_REGULAR_SEASON_WEEK = 18;

export const MAX_PLAYOFF_WEEK = 22;

export const NFLVERSE_DATA_TIMEZONE = 'America/New_York' as const;

export const SEASON_TYPES: readonly SeasonType[] = ['REG', 'POST', 'PRE'] as const;

export const GAME_TYPES = ['REG', 'WC', 'DIV', 'CON', 'SB'] as const;

export const POSITION_GROUPS = ['DB', 'DL', 'LB', 'OL', 'QB', 'RB', 'SPEC', 'TE', 'WR'] as const;

export const NFL_TEAMS = [
  'BUF',
  'MIA',
  'NE',
  'NYJ',
  'BAL',
  'CIN',
  'CLE',
  'PIT',
  'HOU',
  'IND',
  'JAX',
  'TEN',
  'DEN',
  'KC',
  'LV',
  'LAC',
  'DAL',
  'NYG',
  'PHI',
  'WAS',
  'CHI',
  'DET',
  'GB',
  'MIN',
  'ATL',
  'CAR',
  'NO',
  'TB',
  'ARI',
  'LA',
  'SF',
  'SEA',
] as const;

export const HISTORICAL_TEAMS = ['SD', 'STL', 'OAK'] as const;

export const ALL_TEAMS = [...NFL_TEAMS, ...HISTORICAL_TEAMS] as const;
