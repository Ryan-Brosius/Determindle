# Sound effects (optional)

Put short sound-effect files here (`.wav`, `.ogg` or `.mp3`, ideally under 50 KB each), then add their paths to `SFX_FILES` at the top of `js/sound.js`, for example `text: 'sfx/text.wav'`.
Any slot you leave empty uses the built-in synthesized blip.

| Key | When it plays |
|---|---|
| `text` | each letter of dialogue |
| `textSans`, `textPapyrus` | dialogue when the answer or the guess is Sans / Papyrus |
| `move` | hovering a menu button |
| `select` | menu confirm, correct guess |
| `hurt` | wrong guess |
| `heal` | close guess (4+ green) |
| `save` | win |
| `gaster` | the void easter egg |

Rules: short effects only, no songs. Credit each file in `CREDITS.md`.
