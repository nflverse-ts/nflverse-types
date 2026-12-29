import { describe, expect, it } from 'vitest';
import {
  ALL_TEAMS,
  GAME_TYPES,
  HISTORICAL_TEAMS,
  MAX_PLAYOFF_WEEK,
  MAX_REGULAR_SEASON_WEEK,
  MIN_SEASON,
  NFL_TEAMS,
  NFLVERSE_DATA_TIMEZONE,
  POSITION_GROUPS,
  SEASON_TYPES,
} from '../src/constants.js';

describe('constants', () => {
  it('defines season and week bounds', () => {
    expect(MIN_SEASON).toBe(1999);
    expect(MAX_REGULAR_SEASON_WEEK).toBe(18);
    expect(MAX_PLAYOFF_WEEK).toBe(22);
    expect(NFLVERSE_DATA_TIMEZONE).toBe('America/New_York');
  });

  it('defines season types, game types, and position groups without duplicates', () => {
    expect(SEASON_TYPES).toEqual(['REG', 'POST', 'PRE']);
    expect(GAME_TYPES).toEqual(['REG', 'WC', 'DIV', 'CON', 'SB']);
    expect(new Set(POSITION_GROUPS).size).toBe(POSITION_GROUPS.length);
    expect(POSITION_GROUPS).toContain('SPEC');
  });

  it('has 32 unique current franchises disjoint from historical franchises', () => {
    expect(NFL_TEAMS).toHaveLength(32);
    expect(new Set(NFL_TEAMS).size).toBe(32);
    expect(NFL_TEAMS).toContain('LA');
    expect(NFL_TEAMS).toContain('LV');
    expect(NFL_TEAMS).toContain('LAC');

    const currentSet = new Set<string>(NFL_TEAMS);
    for (const historical of HISTORICAL_TEAMS) {
      expect(currentSet.has(historical)).toBe(false);
    }
    expect(HISTORICAL_TEAMS).toEqual(['SD', 'STL', 'OAK']);
    expect(ALL_TEAMS).toEqual([...NFL_TEAMS, ...HISTORICAL_TEAMS]);
  });
});
