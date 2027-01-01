# Dragon maker: how it works

The code is in `src/dragon-maker`, the pictures are in `src/art` and the test is `tests/wingbuds.test.js`, run from the top folder.

## Steps
1. **Tribe:** one tribe, or a mix of two. In a mix, the first tribe gives scales, face and body; the second gives wings, horns and tail.
   SilkWings, HiveWings, LeafWings and their places and the features that come from them only show once the fan picks Book 11 or later as the last book finished (the designer's rule, changed from book 15 on Dec 31).
   So do the features that come from them: butterfly and see-through wings, feelers, twisty horns, leaf veins, leaf tail, dark back, gold scales, dark belly line (the designer asked; which features count is our pick, see LATELOOK in app.js).
2. **Age:** hatchling, dragonet, grown-up, elder. Age changes head, eye, snout, horn and wing size.
3. **Pose:** flying, standing, sitting up, swooping, sniffing around.
4. **Customize:** colors, scale patterns, head, wings, body, extras.
5. **Finish:** name, place, save the picture, keep on the shelf.

The order of steps 1 to 4 is the designer's. The two-tribe mix split and step 5 are Claude's guesses.

## Parts
- `tribes.js`: what each tribe starts with. Change a tribe here.
- `names.js`: name ideas, the same list as the Sign in page (from `../site-look/names.json`).
- `engine.js`: draws the dragon in the browser from a list of choices. It follows the site's `real.py` drawing style. No picture is stored for each combination.
- `app.js`: steps, buttons, undo, shelf, saving.
- `index.html`: layout and look. `src/art/`: places, tribe heads, logo.

## What is saved
One dragon is a short list of choices, about 30 words and colors. The newest dragon and the shelf (up to 24) stay in the visitor's own browser. Nothing is sent anywhere and no account is needed.

## Later, if the site's owner decides
Accounts could keep the same short list so dragons follow a fan between devices. Showing dragons to other fans is not built and needs the owner's decision.

## The designer's changes, Dec 30
- Hatchlings and dragonets with butterfly wings have wingbuds instead (small, curled-up beginnings of wings).
- New scale patterns: paint splotches (two colors) and color sections (spine, back, sides, belly, legs, each with its own color).
- RainWings start with an extra long tail that curls like a monkey's. Any dragon can pick it.
- Dragons with wingbuds can't use the flying or swooping poses. They stand instead (Dec 31).

## Added Dec 31

- **Places and times:** cave, icy ocean and oasis are new. Every place has sunrise, day, sunset and night pictures (`src/art/t-<place>-<time>.webp`). The scripts that painted them are in `painting/`.
- **Wings:** whole, ripped or none. Ripped wings have a few rips; no wings leaves short ragged stumps, with no blood. Dragons with wingbuds, ripped wings or no wings can't fly or swoop. Check it with `node tests/wingbuds.test.js`.
- **RainWings:** pink, dark blue and yellow to match the site; one-color wings, wing bones in their own color, and the "jewel dots" pattern: ringed dots with beads, looping lines and bead rows. Heads and legs never get stripes or zigzags, whatever pattern is picked (the designer's rule, in `patternFn` in `engine.js`).
- **New patterns:** spine dots, rings, zigzags, big splotches. **New color:** wing bones, for every tribe.
- **LeafWings:** only a few lines on the wings.
- **Colors:** 104 to pick from, 13 rows from dark to light, plus any other color.
- **Plain head:** a scale pattern can be left off the head (`plainHead`).

## Added Jan 1

- **Extra colors:** any dragon that is part or all RainWing or SilkWing can also color its inner wings, wing tips, wing edges, lower wings, frill, back, face and tail tip (`MANY` in `app.js`).
- **MudWing:** slightly raised nose at the nostrils. **SandWing:** small spike on the end of the snout (also a choice under Head). **HiveWing:** horns, not antennae.
- **IceWing:** the tail is a long thin whip with a bunch of icicles at the end (`whip` in `engine.js`).

**Expressions:** 12 to pick from under Head. **SandWing:** the snout spike is shorter.
**Scars:** pick any number under Customize > Scars: either eye, snout, jaw, talonprints (face, body, leg), claw marks, lightning bolt, bite marks, leg and tail scratches. Healed lines only, no blood. The dragon can face right or left, because each eye's scar shows only on its own side.
