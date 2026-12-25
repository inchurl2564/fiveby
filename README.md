# Five by Life

Food, style, movies, music and books: five parts of life, five picks at a time.

A clickable prototype. A short intro explains the idea and asks who someone would
like to be. My story is home: the whole person as one five by five grid. Behind it
are the five facets, each with its own grid.

## Run it

Open `index.html` in a browser. There is nothing to install or build.

## Files

- `index.html`: page structure and the intro copy
- `data.js`: every pick. Edit this to change the content.
- `combos.js`: dishes and outfits, built from the food and style picks
- `app.js`: My story, the grids, swaps, filters, saved progress and the intro
- `food.js`: the further food grids, their dinners, and stamps
- `films.js`: the further movie grids and "seen this, try that"
- `threads.js`: what runs through all five facets
- `styles.css`: the look, for phone and desktop
- `simple/`: the one-screen version: pick a trait. Where each trait starts is in `simple/picks.js`
- `journey/`: one trait at a time, five steps deep (`journey/#calm`). Steps are in `journey/curious.js` and `journey/paths.js`
- `journey/typed.js`: journeys people find by typing the word
- `journey/words.js`: guesses which journey suits a word someone types themselves
- `curious/`: sends the old address to `journey/`
- `fonts/`: Archivo, under the SIL Open Font License

Progress is saved in the visitor's own browser. There are no accounts and nothing is sent anywhere.

## Not built yet

Well-rounded and Expert in training grids, stamps, the "Right now" picks,
culture swaps, and accounts. The picks are a first draft: recipes haven't been
test-cooked and the allergen tags haven't been professionally checked.

## Publishing a change

GitHub Pages serves `main`. Browsers keep files for 10 minutes, so when you change
a script or stylesheet, also change the `?v=` number beside it in `index.html`.
That makes visitors get the new version straight away.

## The through line

Decide who you'd like to be seen as, start with what you already have, take one
step, let people see it, then take the next. It never ends, and it always has a
purpose. New copy should fit that. The lines live in `STORY` and `SCENES` in `app.js`.

## One person, five facets

`threads.js` holds things people could say about someone, each shown once in every
facet. My story lays them out as a single five by five. When adding a facet pick,
think about which thread it belongs to.

## Levels

`food.js` holds the Well-rounded and Chef in training grids, their dinners and the
stamps, and `films.js` does the same for Movies. Where someone is now sets where they start; how they want to be seen sets
the grid. The recipes are untested drafts.
