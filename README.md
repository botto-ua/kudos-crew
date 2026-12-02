# Kudos Crew

A hype person for your LUNA session. Pick an illustrated character (Spike the punk rocker, Thrash the metal hesher,
Dusty the country singer, Juniper the indie rocker, Kicks the beatmaker, Smokey the jazz cat, Nova the pop star or Vivo the conductor) and click them for kudos
in their own voice.

It opens in LUNA's right-hand panel (Add Ons > Browsers > Kudos Crew) on the Timeline and Mixer pages. It makes no sound, so it
never gets in the way of what you're recording.

## Files

| File | What it is |
|---|---|
| `manifest.json` | The Add On: `html` entry, `target: browser` (right-hand panel), icon, category |
| `index.html` | The panel: stage, speech bubble, session clock, kudos count, character picker |
| `characters.js` | The crew: each character's SVG drawing and kudos lines (`{time}` becomes the session length) |
| `icon.png` | 512×512 icon |

The chosen character is remembered across launches (`localStorage`). The session clock and kudos count last while the
panel's page stays open (`sessionStorage`).

## Add a character

Add an entry to `CHARACTERS` in `characters.js`: `id`, `name`, `vibe`, `accent` colour, `sparks` (the glyphs that fly
out on a click), an optional `move` (`bang`, `twirl` or `sway`; `pop` by default), `colors` (skin, shirt, brows, cheeks), a `draw()` that calls `base()` with its `back`, `outfit`,
`front` and `face` layers, and 6 to 10 `lines`.

## Try it, ship it

With LUNA Builder Tools (`uaudio-labs/luna-builder-sdk`):

```bash
# develop: link this folder into LUNA's Add Ons folder (LUNA rescans; no restart)
node ~/luna-builder-sdk/dist/cli.js install .

# ship: one file people double-click to install
node ~/luna-builder-sdk/dist/cli.js pack . --out "Kudos Crew.lunaaddon"
```

Or just open `index.html` in a browser.

To list it on UA Universe, publish a GitHub Release with the `.lunaaddon` attached, then submit it from LUNA (SUBMIT)
so it can be reviewed for the marketplace index.
