// What the Tonight page mixes together. Everything here is built from data.js.
//
// Dishes:  [name, why, how, parts from the food grid, extra tags (pasta, bread...)]
// Outfits: [name, why, parts from the style grid]

const DISHES = [
  ["Chickpea spinach curry", "Pantry to table in about 25 minutes.", "Warm the curry blend in oil, add tomato sauce, stock and chickpeas, simmer, then stir in the spinach. Serve over rice.", ["Tomato sauce", "Vegetable stock", "Curry blend", "Chickpeas", "Spinach"], ""],
  ["Mushroom rice", "Cozy, savory and hard to mess up.", "Brown the mushrooms well, stir in rice and the Italian blend, add hot stock and cover until tender. Finish with lemon.", ["Mushroom stock", "Italian blend", "Mushrooms"], ""],
  ["Warm chickpea salad", "Crisp, bright and nearly no dishes.", "Roast chickpeas and peppers with the chili blend, then toss with spinach and vinaigrette while hot.", ["Dijon vinaigrette", "Chili blend", "Chickpeas", "Bell peppers", "Spinach"], ""],
  ["Black bean tacos", "Put everything out and let people build their own.", "Warm the beans with the chili blend, pile into corn tortillas with shredded cabbage and salsa verde.", ["Salsa verde", "Chili blend", "Black beans", "Cabbage"], ""],
  ["Lentil and carrot soup", "Better tomorrow, so make extra.", "Soften carrots with the curry blend, add lentils and stock, simmer until tender.", ["Vegetable stock", "Curry blend", "Lentils", "Carrots"], ""],
  ["Loaded sweet potatoes", "The oven does nearly everything.", "Roast the potatoes whole. Split, fill with seasoned black beans, spoon chimichurri over.", ["Chimichurri", "All-purpose blend", "Black beans", "Sweet potatoes"], ""],
  ["White beans on toast", "Humble food that feels like a treat.", "Brown the mushrooms, add beans, stock and the Italian blend, simmer until creamy, spoon over toast.", ["Roasted onion stock", "Italian blend", "White beans", "Mushrooms"], "gluten"],
  ["Peanut noodles with tofu", "Slurpy, fast and good cold.", "Loosen the peanut sauce with hot stock, toss with noodles, crisp tofu and shaved carrot.", ["Peanut sauce", "Vegetable stock", "Tofu", "Carrots"], "gluten"],
  ["Roast chicken and carrots", "Smells like you've been cooking all day.", "Season the chicken, roast on a tray of carrots until it reaches 165°F, then dress with vinaigrette.", ["Dijon vinaigrette", "Italian blend", "Chicken thighs", "Carrots"], ""],
  ["Weeknight chili", "One pot that feeds everyone.", "Brown the beef and peppers with the chili blend, add tomato sauce and stock, simmer 30 minutes.", ["Tomato sauce", "Beef stock", "Chili blend", "Ground beef", "Bell peppers"], ""],
  ["Bolognese-style pasta", "Nobody has ever been sad to see it.", "Brown the beef with finely chopped carrots and mushrooms, add tomato sauce and stock, simmer until thick.", ["Tomato sauce", "Beef stock", "Italian blend", "Ground beef", "Carrots", "Mushrooms"], "gluten"],
  ["Chicken broccoli stir-fry", "Faster than delivery.", "Sear the chicken until cooked through, add broccoli and a splash of stock, finish with the sauce.", ["Stir-fry sauce", "Chicken stock", "Chicken thighs", "Broccoli"], ""],
  ["Pesto chicken pasta", "Looks impressive, takes half an hour.", "Cook the chicken through, loosen the pesto with stock, toss with pasta and spinach.", ["Pesto", "Chicken stock", "Chicken thighs", "Spinach"], "gluten"],
  ["Cajun shrimp and rice", "A little showy, in a good way.", "Simmer peppers, tomato sauce and stock with the Cajun blend, then add shrimp for the last few minutes.", ["Tomato sauce", "Shrimp shell stock", "Cajun blend", "Shrimp", "Bell peppers"], ""]
];

const OUTFITS = [
  ["Fine knit, dark jeans, boots", "Good in low light, easy to sit in.", ["Fine-knit sweater", "Dark jeans", "Ankle boots", "Blazer", "Watch"]],
  ["Tee, dark jeans, overshirt", "Relaxed, but clearly on purpose.", ["Plain tee", "Dark jeans", "White sneakers", "Overshirt", "Watch"]],
  ["White button-up, dark jeans, loafers", "It works nearly everywhere.", ["White button-up", "Dark jeans", "Loafers", "Belt"]],
  ["Knit polo and trousers", "Dressed up without a jacket.", ["Knit polo", "Tailored trousers", "Loafers", "Watch"]],
  ["Stripes and chinos", "Cheerful with no effort.", ["Striped long-sleeve", "Chinos", "White sneakers", "Denim jacket"]],
  ["Tee, trousers, blazer", "Sharp on top, comfortable underneath.", ["Plain tee", "Tailored trousers", "Loafers", "Blazer"]],
  ["Cardigan and relaxed jeans", "A blanket, but presentable.", ["Plain tee", "Relaxed jeans", "White sneakers", "Cardigan"]],
  ["Big sweater, long coat, scarf", "Made for a long walk.", ["Fine-knit sweater", "Relaxed jeans", "Ankle boots", "Long coat", "Scarf"]]
];

const MOMENTS = [
  {
    id: "friends", name: "Friends over", say: { books: "Bring up" },
    food: ["Black bean tacos", "Weeknight chili", "Cajun shrimp and rice", "Chickpea spinach curry", "Bolognese-style pasta", "Loaded sweet potatoes"],
    style: ["Tee, dark jeans, overshirt", "Stripes and chinos", "White button-up, dark jeans, loafers", "Knit polo and trousers"],
    movies: ["The Princess Bride", "Airplane!", "Mean Girls", "Back to the Future", "Raiders of the Lost Ark", "Jurassic Park", "Die Hard", "The Big Lebowski", "Anchorman"],
    music: ["Rumours", "Thriller", "Stankonia", "Future Nostalgia", "Songs in the Key of Life", "The Low End Theory", "Purple Rain", "Legend"],
    books: ["Born a Crime", "Kitchen Confidential", "Sapiens", "The Thursday Murder Club", "The Hitchhiker's Guide to the Galaxy", "Gone Girl"]
  },
  {
    id: "in", name: "Night in", say: {},
    food: ["Mushroom rice", "White beans on toast", "Lentil and carrot soup", "Peanut noodles with tofu", "Chicken broccoli stir-fry", "Chickpea spinach curry"],
    style: ["Cardigan and relaxed jeans", "Tee, dark jeans, overshirt"],
    movies: ["The Fellowship of the Ring", "The Matrix", "The Godfather", "The Shawshank Redemption", "The Silence of the Lambs", "The Dark Knight", "Toy Story", "Star Wars", "Jaws"],
    music: ["Kind of Blue", "Blue", "OK Computer", "The Dark Side of the Moon", "Baduizm", "Come Away with Me"],
    books: ["And Then There Were None", "The Hobbit", "Rebecca", "Project Hail Mary", "The Hound of the Baskervilles", "Frankenstein"]
  },
  {
    id: "date", name: "Date night", say: { books: "Talk about" },
    food: ["Pesto chicken pasta", "Mushroom rice", "Roast chicken and carrots", "Cajun shrimp and rice", "Loaded sweet potatoes", "Warm chickpea salad"],
    style: ["Fine knit, dark jeans, boots", "Tee, trousers, blazer", "Knit polo and trousers", "White button-up, dark jeans, loafers"],
    movies: ["When Harry Met Sally...", "Dirty Dancing", "Titanic", "The Princess Bride", "Speed", "Up"],
    music: ["Voodoo", "Back to Black", "What's Going On", "Buena Vista Social Club", "Come Away with Me", "Kind of Blue"],
    books: ["Normal People", "Just Kids", "Pride and Prejudice", "The Alchemist", "Jane Eyre"]
  },
  {
    id: "solo", name: "Day to myself", say: {},
    food: ["Warm chickpea salad", "Lentil and carrot soup", "Peanut noodles with tofu", "White beans on toast", "Loaded sweet potatoes"],
    style: ["Big sweater, long coat, scarf", "Cardigan and relaxed jeans", "Stripes and chinos"],
    movies: ["Ferris Bueller's Day Off", "Goodfellas", "Forrest Gump", "Heat", "The Wizard of Oz", "E.T. the Extra-Terrestrial", "The Lion King"],
    music: ["Abbey Road", "The Miseducation of Lauryn Hill", "Lemonade", "good kid, m.A.A.d city", "Born to Run", "Highway 61 Revisited", "Body Talk"],
    books: ["Of Mice and Men", "Pachinko", "Station Eleven", "Into Thin Air", "Educated", "Life of Pi", "Dune"]
  }
];
