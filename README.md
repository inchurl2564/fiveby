# Five by Life

Food, style, movies, music and books: five parts of life, five picks at a time.

A clickable prototype. It opens with a short story about why the five belong
together, asks one question, then opens on Tonight: a dish, an outfit, a film, an
album and a book to keep, swap or shuffle. Behind it are the five grids.

## Run it

Open `index.html` in a browser. There is nothing to install or build.

## Files

- `index.html`: page structure and the intro copy
- `data.js`: every pick. Edit this to change the content.
- `nights.js`: the dishes, outfits and occasions Tonight mixes together
- `app.js`: Tonight, the grids, swaps, filters and saved progress
- `food.js`: the further food grids, their dinners, and stamps
- `styles.css`: the look, for phone and desktop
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

## Food's levels

`food.js` holds the Well-rounded and Chef in training grids, their dinners and the
stamps. Where someone is now sets where they start; how they want to be seen sets
the grid. The recipes are untested drafts.
