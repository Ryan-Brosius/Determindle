# Determindle

A daily guessing game for UNDERTALE and DELTARUNE characters (chapters 1-4), in the style of Wordle and Loldle. Play it at **https://ryanbrosius.com/Determindle/**.

Guess a character and each attribute (game, debut, species, home, role, colour, what they fight with) turns green, yellow or red. A new character arrives every day at local midnight. It runs on the same structure as [ReZerodle](https://ryanbrosius.com/ReZerodle/).

## Rules this project keeps
- **Fan-made and non-commercial: no ads, no donations, no paid features.** Toby Fox's published fan policy bans crowdfunding and selling through big online stores. Ryan confirmed no ads on this game.
- **Character sprites** are official in-game sprites from the Undertale/Deltarune wikis, saved locally (not hotlinked) and credited in `CREDITS.md`.
- **Fonts** are self-hosted: Determination Mono/Sans (a fan recreation, CC BY-NC-ND, used unmodified) and Pixel Operator (CC0).
- **Sound** is off by default. The built-in blips are synthesized; optional short SFX files can go in `sfx/` (see `sfx/README.md`). No music.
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
- `js/sound.js`: sound (off by default; optional files in `sfx/`)
- `js/portraits.js`, `img/chars/`: character sprites (see `CREDITS.md`)
- `DATA-NOTES.md`: how each column is decided, and entries worth checking

## Daily answer
Puzzle #1 is 3 Dec 2026. The roster is shuffled with a fixed seed for each pass through it, so there are no repeats until every character has been used. **Adding or renaming a character changes the order**, so make roster changes at the start of a new cycle or accept a one-day reshuffle.

UNDERTALE and DELTARUNE are © Toby Fox. This project is not affiliated with or endorsed by Toby Fox or his team.

## Visitor count
`js/visit.js` adds one anonymous +1 per browser per day to the visitor counter on [Ryan's game shelf](https://ryanbrosius.com/webgames/) (settings in `site-config.js` in the [webgames repo](https://github.com/Ryan-Brosius/webgames)). No ads, no personal data. See `privacy.html`.
