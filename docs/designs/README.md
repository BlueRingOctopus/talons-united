# Designs

The latest designs for Talons United, kept beside the code. Nothing in `docs` goes online with the site, but **this repository is public**, so anyone can read it.

| Folder | What's in it |
| --- | --- |
| `site-look/` | Mockups of every page for computer and phone, with the artwork and the scripts that make them |
| `activities/` | Mockups of connections, Dragonle, tribe sudoku and the book quizzes, with the dragon facts in `dragons.json` and the quiz questions in `quizzes.json` |
| `dragon-maker/` | Notes on how the dragon maker works, and the scripts that painted its places. The dragon maker itself is in `src/dragon-maker` |

## Reading the mockups
The `.dc.html` files in `pages/` are canvas pages from claude.ai. Opened on their own, they show no pictures and some parts don't work, so use them for layout, words, colors and logic. Pictures appear as `/_blob/<id>`, and `images.json` says which file in `art/` each id is. Six font samples on `Fonts.dc.html` have no file here.

## Making the mockups again
- **Site look:** in `site-look/`, run `python3 build.py`. It writes the files in `pages/`. `canvas.json` comes out in a different order, so only commit it if boards or notes changed.
- **Activities:** in `activities/`, run `python3 tools/apply.py` after changing `dragons.json`, and `python3 tools/quiz.py` after changing `quizzes.json`. `tools/check.py` checks the connections puzzles. Its lines about Darkstalker and the PoisonWings are false alarms.
- **Dragon pictures:** the flying dragons, heads and tribe page scenes are drawn by the dragon maker's own code. `site-look/painting/from-maker/run.sh` redraws them from a folder holding the maker's `engine.js`, `tribes.js` and `app.js`. Its folder paths need changing first, because they point at the machine that made them.
- **Artwork:** `site-look/painting/` and `dragon-maker/painting/` hold the drawing scripts for reference. Some still point at folders on the machine that made them.

## Saving a change
1. Commit a finished round of changes, not every small tweak. Every version of a picture stays in the history.
2. Replace the old file instead of adding a copy. Git keeps the old version.
3. Leave out real names, email addresses and anything else personal. Write "the designer" or "the site's owner".
4. Open a pull request.

The early page sketches and the first test site are not here.
