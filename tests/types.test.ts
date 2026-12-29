import { describe, expectTypeOf, it } from 'vitest';
import type {
  AnyTeam,
  CurrentTeam,
  GameType,
  HistoricalTeam,
  NflverseMetadata,
  Position,
  PositionGroup,
  SeasonType,
  Team,
} from '../src/types.js';

describe('types', () => {
  it('keeps CurrentTeam and HistoricalTeam assignable to AnyTeam and Team', () => {
    expectTypeOf<CurrentTeam>().toMatchTypeOf<AnyTeam>();
    expectTypeOf<HistoricalTeam>().toMatchTypeOf<AnyTeam>();
    expectTypeOf<AnyTeam>().toMatchTypeOf<Team>();
  });

  it('includes live nflverse positions, position groups, and game types', () => {
    expectTypeOf<'G'>().toMatchTypeOf<Position>();
    expectTypeOf<'T'>().toMatchTypeOf<Position>();
    expectTypeOf<'SAF'>().toMatchTypeOf<Position>();
    expectTypeOf<'PR'>().toMatchTypeOf<Position>();
    expectTypeOf<'SPEC'>().toMatchTypeOf<PositionGroup>();
    expectTypeOf<'SB'>().toMatchTypeOf<GameType>();
    expectTypeOf<'REG'>().toMatchTypeOf<SeasonType>();
    expectTypeOf<{ nflverseType: string }>().toMatchTypeOf<NflverseMetadata>();
  });
});
