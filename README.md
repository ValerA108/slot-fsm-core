# Slot FSM Core

Finite State Machine and pure win calculation for browser slot games.
Extracted from a commercial project for portfolio purposes.

- **`SpinMachine.js`** — FSM, 12 states, 17 transitions, **23 tests**
- **`evaluateWin.js`** — pure function for win calculation, **10 tests**
- **33 tests total**, zero runtime dependencies
- `onEnter(state, fn)` / `onExit(state, fn)` — optional hooks. Not used in this project,
  extension point for UI reactions (enable/disable buttons, play sounds on state change).

## Why

Boolean flags (`isFreeBonusGame`, `isBonusGame`, …) create 2ⁿ combinations — most invalid.
FSM makes **illegal states unrepresentable** (DDD). **12 explicit states** instead of 64 flag combinations (≈8 valid).

## Usage

```bash
npm install
npm test
