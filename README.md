# Determindle

A daily guessing game for UNDERTALE and DELTARUNE characters (chapters 1-4), in the style of Wordle and Loldle. Play it at **https://ryanbrosius.com/Determindle/**.

Guess a character and each attribute (game, debut, species, home, role, colour, what they fight with) turns green, yellow or red. A new character arrives every day at local midnight. It runs on the same structure as [ReZerodle](https://ryanbrosius.com/ReZerodle/).

## Rules this project keeps
- **Fan-made and non-commercial. No ads.** Toby Fox's published policy covers merch and music. It bans crowdfunding and selling through big online stores, and it says nothing that allows monetised fan games, so this game carries no ads, donations or paid features.
- **No official assets.** There are no ripped sprites, music, sounds or official fonts. Portraits are colour blocks with monograms, sounds are WebAudio square-wave blips, and the fonts are Pixelify Sans and VT323 (both SIL Open Font License, from Google Fonts).
- The name avoids the trademarked game titles.

## Run locally
```
python -m http.server 5519
```
Then open http://localhost:5519/.

## Files
- `index.html`: the page
- `css/style.css`: black void, white pixel borders, orange battle menu, SOUL heart cursor
- `js/data.js`: the character roster and the answer quips
- `js/app.js`: game logic, daily answer, stats, sharing
- `js/eggs.js`: secrets (please don't spoil them in public)
- `js/sound.js`: text blips
- `DATA-NOTES.md`: how each column is decided, and entries worth checking

## Daily answer
Puzzle #1 is 3 Dec 2026. The roster is shuffled with a fixed seed for each pass through it, so there are no repeats until every character has been used. **Adding or renaming a character changes the order**, so make roster changes at the start of a new cycle or accept a one-day reshuffle.

UNDERTALE and DELTARUNE are © Toby Fox. This project is not affiliated with or endorsed by Toby Fox or his team.
