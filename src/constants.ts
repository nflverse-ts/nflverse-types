import type { CurrentTeam, HistoricalTeam, SeasonType, Team } from './types.js';

export const MIN_SEASON = 1999;

export const MAX_REGULAR_SEASON_WEEK = 18;

export const MAX_PLAYOFF_WEEK = 22;

export const NFLVERSE_DATA_TIMEZONE = 'America/New_York' as const;

export const SEASON_TYPES: readonly SeasonType[] = ['REG', 'POST', 'PRE'] as const;

export const GAME_TYPES = ['REG', 'WC', 'DIV', 'CON', 'SB'] as const;

export const POSITION_GROUPS = ['DB', 'DL', 'LB', 'OL', 'QB', 'RB', 'SPEC', 'TE', 'WR'] as const;

const CURRENT_TEAMS: readonly CurrentTeam[] = [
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
];

const HISTORICAL_TEAM_LIST: readonly HistoricalTeam[] = ['SD', 'STL', 'OAK'];

export const NFL_TEAMS: readonly Team[] = CURRENT_TEAMS;

export const HISTORICAL_TEAMS: readonly string[] = HISTORICAL_TEAM_LIST;

export const ALL_TEAMS: readonly string[] = [...CURRENT_TEAMS, ...HISTORICAL_TEAM_LIST];
