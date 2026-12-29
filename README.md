# @nflverse/types

Shared TypeScript types and constants for the nflverse TypeScript packages.

## Install

```bash
npm install @nflverse/types
```

## Usage

```typescript
import type { CurrentTeam, GameType, Position, Season, SeasonType, Week } from '@nflverse/types';
import { GAME_TYPES, MIN_SEASON, NFL_TEAMS, NFLVERSE_DATA_TIMEZONE } from '@nflverse/types';
```

## Exports

Types:
- `Season`, `Week`, `DateString`, `Down`, `Conference`, `Division`
- `SeasonType` (`'REG' | 'POST' | 'PRE'`)
- `GameType` (`'REG' | 'WC' | 'DIV' | 'CON' | 'SB'`)
- `CurrentTeam`, `HistoricalTeam`, `AnyTeam`, `Team`
- `Position`, `PositionGroup`
- `NflverseMetadata`

Constants:
- `MIN_SEASON` (`1999`), `MAX_REGULAR_SEASON_WEEK` (`18`), `MAX_PLAYOFF_WEEK` (`22`)
- `NFLVERSE_DATA_TIMEZONE` (`'America/New_York'`)
- `SEASON_TYPES`, `GAME_TYPES`, `POSITION_GROUPS`
- `NFL_TEAMS` (32 current abbreviations), `HISTORICAL_TEAMS` (`SD`, `STL`, `OAK`), `ALL_TEAMS`

## Development

```bash
npm install
npm run validate
npm run build
```

## License

MIT
