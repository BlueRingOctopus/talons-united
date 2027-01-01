# talons-united
Website for Wings of Fire fans, Talons United

An unofficial fan site. It is not run or approved by Tui T. Sutherland or Scholastic, and Wings of Fire belongs to them. The dragon pictures were made for this site and are not from the books.

## What's here
This first version has no accounts, and visitors can't post anything. Everything a visitor does is saved in their own browser.

The website is in the `src` folder, and only that folder goes online. The paths below are inside `src`.

| Page | What it does |
| --- | --- |
| `index.html` | Front page |
| `books.html` | Say how far you've read, which hides spoilers on every page |
| `knowledge-base.html` | Look up books, dragons, humans, places, events, things and animus-touched objects. Each has its own page |
| `tribes.html`, `tribe.html` | The dragon tribes. Opened from the knowledge base |
| `dragon-maker/` | Make a dragon and save the picture |
| `games.html` | Links to the games: `connections.html`, `dragonle.html`, `sudoku.html` |
| `quizzes.html` | Quizzes and past results |
| `grown-ups.html` | What the site saves and who owns what |

## Try it on your computer
There is nothing to install or build. In this folder, run `python3 -m http.server --directory src` and open http://localhost:8000.

## Put it online
In the repository's **Settings > Pages**, set **Source** to **GitHub Actions**. After that, every change to `main` goes online by itself, using `.github/workflows/publish.yml`. The **Actions** tab shows whether it worked.

## Change things
- **Add a quiz:** `js/quizzes.js`. The top of the file explains how.
- **Fix or add a book, place or thing in the knowledge base:** `js/catalogue.js`. Longer pages for them, and the events, humans and animus-touched objects, are in `js/details.js`. What each dragon did, book by book, is in `js/stories.js`. The steps of each book, and each tribe's part in it, are in `js/scenes.js`. Family and friends are in `js/relations.js`, and the timeline is in `js/timeline.js`. The scrolls and maps are in `js/scrolls.js`, and the names on our own drawn maps are in `js/maps.js`. The picture guide to Aquatic is in `js/aquatic.js`. The top of each file explains how. Run `node --test tests/knowledge-base.test.js` after. It checks that nothing is told too early.
- **Change how the knowledge base's search works:** `js/search.js`. Run `node --test tests/search.test.js` after.
- **Fix a dragon fact:** `js/dragons.js`. A `?` means nobody has found out yet.
- **Change a tribe's words or colors:** the words are in `js/tribes.js`, and the colors are in `js/tribes.js` and at the top of `css/site.css`.
- **Change the dragon maker:** the dragons are drawn in `dragon-maker/engine.js`, and the choices are in `dragon-maker/app.js`. Afterwards, run `node tests/wingbuds.test.js` from the top folder. It checks that dragons with wingbuds, ripped wings or no wings never fly, and that saved dragons still open.
- **Spoilers:** `js/progress.js` remembers the last book finished. SilkWings, HiveWings and LeafWings stay hidden until book 11.

The designs, including pages that aren't built yet, are in `docs/designs`.

Each page has its own script, named `js/page-….js`. Shared helpers are in `js/ui.js`.

Please keep real names and other personal details out of this repository.

The fonts, Almendra and Atkinson Hyperlegible, are under the SIL Open Font License. Their licenses are in `fonts/`.
