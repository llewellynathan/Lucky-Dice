# Lucky Dice Battle - Game Rules & Functionality Reference

## Game Overview
Lucky Dice Battle is a two-player dice game where players take turns rolling two six-sided dice to accumulate points. The first player to reach 50 points wins. The game includes special scoring combinations that add excitement and unpredictability.

## Basic Game Rules

### Setup
- 2 players (Player 1 and Player 2)
- 2 six-sided dice
- Starting score: 0 points each
- Win condition: First to reach 50+ points

### Turn Structure
1. Active player clicks "Roll Dice" button
2. Two dice are rolled (random values 1-6 each)
3. Points are calculated based on dice combination
4. Score is updated
5. Turn passes to other player (unless Lucky 7)

## Scoring System

### Regular Roll
- **Points**: Sum of both dice
- **Example**: Roll 3 + 5 = 8 points

### Special Combinations

#### Doubles (Matching Numbers)
- **Condition**: Both dice show the same number
- **Points**: Triple the dice value (sum Ã— 3)
- **Examples**:
  - Roll 2 + 2 = 12 points (4 Ã— 3)
  - Roll 5 + 5 = 30 points (10 Ã— 3)
  - Roll 6 + 6 = 36 points (12 Ã— 3)

#### Lucky 7
- **Condition**: Dice sum equals exactly 7
- **Points**: 15 points (flat rate)
- **Special**: Player gets an EXTRA TURN
- **Possible rolls**: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1

#### Snake Eyes
- **Condition**: Both dice show 1
- **Effect**: LOSE TEN POINTS
- **Note**: This overrides the doubles rule

## Game Flow

### Starting State
```
Player 1: 0 points (active - golden border)
Player 2: 0 points
Dice: Show "?"
Message: "Player 1's turn - Click to roll!"
```

### During Play
1. **Active player indication**: Golden border around current player's panel
2. **Roll animation**: Dice briefly animate when rolled
3. **Message updates**: Shows roll result and special combinations
4. **Score updates**: Immediately after each roll
5. **Turn counter**: Tracks number of turns per player

### End Game
- Game ends when any player reaches 50+ points
- Winner announcement displayed
- Roll button becomes disabled
- Final scores remain visible

## User Interface Elements

### Visual Layout (Flexbox)
```
[Header: Game Title]
[Player 1 Panel] [Dice Display] [Player 2 Panel]
[Roll Button & Messages]
[Roll History]
[Scoring Rules]
```

### Player Panels
- **Background colors**: 
  - Player 1: Light blue (#e3f2fd)
  - Player 2: Light pink (#fce4ec)
- **Active player**: Golden 4px border
- **Display elements**: Name, score, turns played

### Dice Display
- **Size**: 60px Ã— 60px squares
- **Style**: White background, black border
- **Font**: 24px bold for numbers

### Interactive Elements
- **Roll Button**: Green, changes shade on hover
- **Disabled state**: Gray when game ends

## Technical Functionality

### Data Tracking
- **Player Objects**: Store name, score, turns played, active status
- **Game State**: Current player, game active flag
- **Roll History**: Array of last 5 rolls (newest first)

### Core Functions

#### `rollSingleDie()`
- Returns: Random integer 1-6
- Uses: `Math.floor(Math.random() * 6) + 1`

#### `calculatePoints(die1, die2)`
- Input: Two die values
- Returns: Points earned (or -9999 for snake eyes)
- Logic flow:
  1. Check for snake eyes (1,1) â†’ return -9999
  2. Check for doubles â†’ return sum Ã— 3
  3. Check for sum = 7 â†’ return 15
  4. Otherwise â†’ return sum

#### `checkForWinner()`
- Returns: Winning player object or null
- Checks: If either player has score â‰¥ 50

#### `handleRoll()`
- Main game function
- Sequence:
  1. Check if game is active
  2. Roll both dice
  3. Display dice values
  4. Calculate points
  5. Update scores
  6. Check for winner
  7. Switch players (unless Lucky 7)
  8. Update all displays

### Console Debugging
- Game state logging on each roll
- Debug function: `debugGameState()` shows complete game state
- Test functions available in console

## Roll History Feature
- Displays last 5 rolls
- Format: "[Player Name]: rolled [die1] + [die2] = [points] points"
- Most recent roll highlighted in green
- Updates after each roll

## Game Statistics Tracked
- Individual turn count per player
- Complete roll history
- Current scores
- Game active status

## Edge Cases Handled
1. **Game Over Prevention**: Cannot roll after winner declared
2. **Score Floor**: Scores cannot go below 0
3. **Lucky 7 Turn Handling**: Proper message for extra turn
4. **Animation Timing**: 500ms dice animation doesn't interfere with game logic
5. **History Limit**: Maximum 5 entries to prevent overflow

## Probability Reference
- **Any specific number**: 16.67% (1/6)
- **Doubles**: 16.67% (6/36 combinations)
- **Lucky 7**: 16.67% (6/36 combinations)
- **Snake Eyes**: 2.78% (1/36 combinations)
- **Regular roll** (no special): 63.89%

## Victory Conditions
- **Immediate Win**: Score reaches exactly 50
- **Overflow Win**: Score exceeds 50 (e.g., 48 + 5 = 53 wins)
- **No Sudden Death**: Game continues until someone reaches 50

## Messages & Feedback
- **Turn announcements**: "[Player]'s turn - Click to roll!"
- **Regular rolls**: "[Player] rolled X + Y = Z points"
- **Special rolls**: Emphasized with color and larger text
- **Winner announcement**: "ðŸŽ‰ [Player] WINS with [score] points! ðŸŽ‰"

---

*This document represents the game in its current state without any strategic modifications discussed in our conversation.*