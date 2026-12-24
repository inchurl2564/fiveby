// Food's two further grids, and the dinners that go with them. The core 25 live in data.js.
//
// Picks: [name, why, make it, buy it, tags, cheaper way, how long it keeps (if unusual)]
// Column order everywhere: sauces, stocks, spice blends, proteins, veggies.

// Well-rounded: each row is one place's kitchen. The same rows power "cook from somewhere you love".
const PLACES = {
  "Mexico": [
    ["Salsa roja", "Charred, bright and better than most jars.", "Char tomatoes, onion, garlic and a chile under the broiler, then blend with salt and lime.", "Look for a jar that lists tomatoes and chiles first.", "", "make"],
    ["Red chile broth", "Deep color, gentle heat and real depth.", "Toast dried ancho or guajillo chiles, soak in hot water, blend with onion and strain.", "A mild canned enchilada sauce, thinned with stock.", "", "make"],
    ["Adobo rub", "Smoky and warm. It loves pork, beans and squash.", "Mix ground ancho chile, cumin, oregano, garlic powder and a pinch of cinnamon.", "Check the label: some jars called adobo are mostly salt and garlic.", "", "make"],
    ["Pork shoulder", "One inexpensive cut, several dinners.", "Cut in large pieces, brown well, then simmer until it pulls apart, about 2½ hours.", "Pre-cooked carnitas, crisped in a hot pan.", "meat", "make"],
    ["Poblano peppers", "Mild, earthy and made for blistering.", "Char until black, rest under a bowl, then slip off the skins.", "Canned whole green chiles.", "", "make"]
  ],
  "Italy": [
    "Salsa verde",
    ["Parmesan rind stock", "Savory, rich and made from something you'd throw out.", "Simmer about 8 oz of rinds in 8 cups of water with onion, garlic and a bay leaf for 1 to 1½ hours. Stir now and then so they don't stick, and salt at the end.", "Drop two rinds into store-bought vegetable stock while it simmers.", "dairy meat", "make"],
    ["Fennel and chile", "Makes beans or greens taste like sausage.", "Crush fennel seed with red pepper flakes and a little black pepper.", "Buy both whole and crush as you go.", "", "make"],
    ["Anchovies", "They melt into oil and make everything taste better.", "Warm a few in olive oil with garlic until they dissolve.", "Jarred in olive oil. They keep for weeks in the fridge.", "fish", "buy"],
    ["Radicchio", "Bitter in a way you'll start to crave.", "Cut in wedges, sear hard, and finish with vinegar.", "Bagged mixes with radicchio in them.", "", "make"]
  ],
  "India": [
    ["Tamarind chutney", "Sweet, sour and good on anything crisp.", "Simmer tamarind concentrate with brown sugar, cumin, ginger and water until it coats a spoon.", "A bottle from the international aisle.", "", "buy"],
    ["Rasam-style broth", "Peppery, tangy and fixes a gray day.", "Simmer tomato, cumin, black pepper, garlic and a little tamarind for 15 minutes.", "Rasam powder, stirred into hot water with tomato.", "", "make"],
    "Garam masala",
    ["Paneer", "Cheese you can brown without it melting away.", "Heat a half gallon of whole milk to a bare boil, stir in lemon juice until it splits, then strain and press.", "A block from the cheese or freezer case.", "dairy", "buy"],
    ["Cauliflower", "Takes spice better than almost anything.", "Buy a whole head and roast it until the edges go dark.", "Frozen florets, roasted straight from the bag.", "", "make"]
  ],
  "Japan": [
    ["Ponzu", "Salty, citrusy and instantly refreshing.", "Mix soy sauce, lemon or lime juice and a splash of rice vinegar.", "A bottle near the soy sauce. Many contain fish.", "soy gluten", "make"],
    ["Kombu dashi", "Two ingredients, and one of them is water.", "Soak a piece of kombu in cold water for 30 minutes, warm it slowly, and lift it out before it boils.", "Instant dashi is quick, but most of it contains fish.", "", "make"],
    ["Shichimi togarashi", "Heat, citrus and crunch in one shake.", "Mix red pepper flakes, dried orange peel, sesame, crumbled nori and ginger.", "One small jar lasts for ages.", "sesame", "buy"],
    ["Silken tofu", "Soft as custard, and ready when you are.", "Warm it gently in broth so it stays whole.", "Straight from the pack, cold, with something sharp on top.", "soy", "buy"],
    ["Daikon", "Crisp when raw, sweet when simmered.", "Peel, cut in thick rounds and simmer until a knife slides through.", "Pre-shredded, for salads.", "", "make"]
  ],
  "Nigeria": [
    ["Obe ata", "A red pepper sauce with real fire behind it.", "Blend red bell peppers, tomatoes, onion and Scotch bonnet, then cook it down in oil until it darkens.", "Jarred obe ata or jollof base.", "", "make"],
    ["Smoked fish and crayfish stock", "The deep flavor under so many great stews.", "Simmer smoked fish with a spoonful of ground dried crayfish and onion for 20 minutes, then strain.", "Seafood stock with a little ground crayfish.", "fish shellfish", "buy"],
    ["Suya spice", "Nutty, smoky and hard to stop eating.", "Mix finely ground roasted peanuts with ginger, paprika, cayenne, garlic and onion powder.", "Look for yaji or suya pepper online.", "peanuts", "make", "Keeps about a month in a closed jar in the fridge."],
    ["Black-eyed peas", "Quick for a bean, and full of flavor.", "Simmer dried peas for 45 minutes to an hour. Soaking is optional.", "Canned and rinsed.", "", "make"],
    ["Okra", "Fast, green and it thickens a stew for you.", "Slice and add it for the last 8 minutes.", "Frozen, already sliced.", "", "buy"]
  ],
  "Lebanon": [
    "Tahini-lemon sauce",
    ["Chickpea broth", "The liquid you've been pouring down the sink.", "Simmer soaked chickpeas with onion and a bay leaf, then save every drop of the liquid.", "The liquid from a low-sodium can, thinned with water.", "", "make"],
    "Za'atar",
    ["Labneh", "Yogurt, thick enough to spread and call dinner.", "Salt plain whole yogurt and strain it through cloth overnight in the fridge.", "A tub from the yogurt case.", "dairy", "make"],
    ["Eggplant", "Give it heat and it turns to silk.", "Halve, score, oil well and roast at 425°F until it collapses.", "Jarred roasted eggplant.", "", "make"]
  ]
};

// Chef in training: technique first. One list per column.
const CHEF = [
  [
    ["Béchamel", "The white sauce behind mac and cheese and lasagna.", "Cook equal parts butter and flour for 2 minutes without browning, whisk in warm milk, and simmer until it coats a spoon.", "A jarred white sauce will get you through a weeknight.", "dairy gluten", "make"],
    ["Velouté", "Turns stock into something silky.", "Start like béchamel, but whisk in warm stock instead of milk. Simmer for 20 minutes.", "Good canned gravy is a distant cousin.", "dairy gluten", "make"],
    ["Slow tomato sauce", "The mother sauce you already half know.", "Soften onion and carrot in olive oil, add whole canned tomatoes, simmer low for 90 minutes, then blend.", "Jarred passata, reduced by a third.", "", "make"],
    ["Hollandaise", "Nerve-racking once, then yours for good.", "Whisk yolks and lemon over barely simmering water until thick, then whisk in melted butter a little at a time. Use pasteurized eggs.", "A packet mix, brightened with fresh lemon.", "dairy eggs", "make", "Make it just before you serve it."],
    ["Espagnole", "The deep brown sauce behind great steakhouse plates.", "Brown butter and flour slowly, add browned vegetables, tomato paste and beef stock, simmer for an hour, then strain.", "Demi-glace concentrate, thinned with stock.", "dairy gluten meat", "buy"],
    ["Pan sauce", "Turns what's stuck to the pan into dinner.", "Pour off the fat, soften a shallot, add stock and scrape, reduce by half, then swirl in cold butter.", "No bottle does this one, but a good stock concentrate gets you close.", "dairy", "make", "Make it just before you serve it."],
    ["Mushroom gravy", "All the depth of a meat sauce, with none of the meat.", "Cook mushrooms until very dark, stir in flour, then mushroom stock, and simmer until glossy.", "Canned mushroom gravy, with a splash of vinegar.", "gluten", "make"]
  ],
  [
    ["Brown chicken stock", "Roast the bones first and everything changes.", "Roast bones at 425°F until dark, then simmer gently for 4 hours with onion, carrot and celery. Never let it boil hard.", "Unsalted carton stock, simmered with a roasted onion.", "meat", "make"],
    ["Roasted vegetable stock", "Proof that depth doesn't need meat.", "Roast onions, carrots, mushrooms and tomato paste until dark, then simmer for 45 minutes.", "Vegetable bouillon paste with a little tomato paste.", "", "make"],
    ["Fish fumet", "Restaurant flavor in half an hour.", "Soften onion and fennel, add rinsed white-fish bones, cover with water, simmer for 20 minutes, then strain.", "Frozen fish stock from a fish counter.", "fish", "make"],
    ["Demi-glace", "Hours of work in one spoonful.", "Reduce rich beef stock until it coats a spoon, then freeze it in an ice cube tray.", "A small tub of concentrate.", "meat pricey", "buy"],
    ["Court bouillon", "A quick bath that seasons fish and vegetables.", "Simmer water with vinegar, lemon, onion, bay and peppercorns for 20 minutes.", "Vegetable stock with lemon and a bay leaf.", "", "make"]
  ],
  [
    ["Bouquet garni", "Flavors the whole pot, then lifts right out.", "Tie thyme, parsley stems and a bay leaf together with string.", "Dried sachets, sold with the spices.", "", "make", "Use it within a few days."],
    ["Gremolata", "Wakes up anything rich or slow-cooked.", "Chop parsley, lemon zest and garlic together, right before serving.", "Frozen chopped parsley with fresh zest.", "", "make", "Make it just before you serve it."],
    ["Toasted whole spices", "The same spices, twice the flavor.", "Toast cumin and coriander seeds in a dry pan until fragrant, then grind.", "The smallest, freshest jars you can find.", "", "make", "Best within a month."],
    ["Dry brine", "Salt early, and meat seasons itself all the way through.", "Salt it the day before and leave it uncovered in the fridge.", "Some meat is sold already brined. Check, so you don't salt it twice.", "meat", "make", "Salt it one day ahead."],
    ["Herbes de Provence", "Summer, in a jar.", "Mix dried thyme, rosemary, savory and marjoram.", "Easy to find, and one jar goes far.", "", "buy"],
    ["Quatre épices", "The quiet warmth in French braises.", "Mix white pepper with a little nutmeg, clove and ginger.", "Look in a spice shop or online.", "", "make"]
  ],
  [
    ["Spatchcocked chicken", "A whole roast bird in under an hour.", "Cut out the backbone, press the bird flat and roast at 425°F until the thigh reaches 165°F. Save the backbone for stock.", "Many butchers will flatten it for you.", "meat", "make"],
    ["French omelet", "The test chefs give each other.", "Stir eggs in butter over medium heat, stop as they set, then roll onto the plate.", "No shortcut here, but a carton of eggs is a cheap way to practice.", "eggs dairy", "make"],
    ["Slow-cooked white beans", "Patience, turned into something creamy.", "Soak overnight and drain. Boil hard for 10 minutes, then simmer gently with herbs until soft.", "Canned, simmered in good stock for 15 minutes.", "", "make"],
    ["Crisp-skinned fish", "The sound of it tells you you've got it.", "Dry the skin well, start it skin-side down in a hot pan, press gently, and cook to 145°F.", "Frozen skin-on fillets, thawed and dried.", "fish", "buy"],
    ["Braised beef chuck", "A tough, cheaper cut made tender.", "Brown it well, add onion, stock and herbs, cover, and cook at 300°F until a fork slides through, about 3 hours.", "Pre-cut stew meat, browned in small batches.", "meat", "make"],
    ["Hard-seared tofu", "Learn to leave it alone.", "Press it, dry it well, and don't touch it until it lets go of the pan.", "Extra-firm vacuum-packed tofu needs no pressing.", "soy", "make"]
  ],
  [
    ["Perfect onion dice", "The knife skill you'll use every day.", "Halve through the root, slice toward it without cutting through, then cut across. Even pieces cook evenly.", "Pre-diced onion, when you just need dinner.", "", "make"],
    ["Caramelized onions", "Forty-five minutes that improve everything.", "Cook sliced onions low and slow, adding a splash of water whenever they stick.", "Jarred onion jam, used lightly.", "", "make"],
    ["Blanched green beans", "Why restaurant vegetables stay so green.", "Boil in well-salted water for 3 minutes, then go straight into ice water.", "Frozen beans are already blanched.", "", "make"],
    ["Glazed carrots", "One pan, and they shine.", "Simmer in a little water with butter and a pinch of sugar until the water is gone.", "Pre-cut carrots, cooked the same way.", "dairy", "make"],
    ["Potato purée", "Silkier than mash, with no lumps to hide.", "Push boiled potatoes through a sieve, then beat in warm milk and butter.", "Frozen mash, loosened with warm milk.", "dairy", "make"],
    ["Braised leeks", "Humble, sweet and very French.", "Halve, wash between the layers, brown the cut sides, then simmer in stock until soft.", "Frozen sliced leeks, for soups.", "", "make"],
    ["Duxelles", "Mushrooms, cooked down to pure flavor.", "Chop mushrooms very finely and cook with shallot until completely dry.", "Pre-sliced mushrooms save some of the chopping.", "", "make"]
  ]
];

// [name, why, how, parts, extra tags, level, moments, place]
const MORE_DISHES = [
  ["Suya roasted cauliflower", "Smoky, nutty and gone in minutes.", "Toss florets with oil and suya spice, roast at 425°F until charred, and finish with lemon and raw onion.", ["Suya spice", "Cauliflower"], "", "wide", ["friends", "in", "solo"], "Nigeria"],
  ["Black-eyed peas in obe ata", "One pot with a proper kick.", "Warm cooked peas in the sauce, add okra for the last 8 minutes, and serve over rice.", ["Obe ata", "Black-eyed peas", "Okra"], "", "wide", ["friends", "in"], "Nigeria"],
  ["Adobo pork tacos", "The one people ask you to make again.", "Rub the pork, brown it, simmer in the broth until it shreds, then pile into corn tortillas with salsa.", ["Salsa roja", "Red chile broth", "Adobo rub", "Pork shoulder"], "", "wide", ["friends"], "Mexico"],
  ["Za'atar eggplant with tahini", "Looks like a restaurant, costs like a Tuesday.", "Roast the eggplant until it collapses, spoon the sauce over, and shake za'atar on top.", ["Tahini-lemon sauce", "Za'atar", "Eggplant"], "", "wide", ["in", "date", "solo"], "Lebanon"],
  ["Cauliflower and paneer masala", "Warm, golden and very hard to share.", "Brown the paneer and set it aside. Cook cauliflower with garam masala and a little broth until tender, then fold the paneer back in.", ["Rasam-style broth", "Garam masala", "Paneer", "Cauliflower"], "", "wide", ["in", "date", "friends"], "India"],
  ["Dashi with tofu and daikon", "Quiet, clean and restoring.", "Simmer daikon in the dashi until tender, slide in the tofu to warm, and finish with ponzu.", ["Ponzu", "Kombu dashi", "Silken tofu", "Daikon"], "", "wide", ["solo", "in"], "Japan"],
  ["Parmesan rind beans and greens", "Scraps, turned into the best thing you ate all week.", "Simmer white beans in the stock with fennel and chile, fold in torn radicchio, and spoon salsa verde on top.", ["Salsa verde", "Parmesan rind stock", "Fennel and chile", "White beans", "Radicchio"], "", "wide", ["in", "date", "solo"], "Italy"],
  ["Roast chicken with velouté", "Sunday dinner, any day you like.", "Roast the chicken, turn its stock into velouté, and serve both with the carrots.", ["Velouté", "Brown chicken stock", "Spatchcocked chicken", "Glazed carrots"], "", "deep", ["friends", "date"]],
  ["Braised beef and potato purée", "The house will smell incredible for hours.", "Braise the beef with the bouquet garni, reduce the liquid until glossy, and spoon it over the purée.", ["Bouquet garni", "Braised beef chuck", "Potato purée"], "", "deep", ["friends", "in"]],
  ["Crisp fish with green beans", "Twenty minutes, and every one of them counts.", "Cook the fish skin-side down, rewarm the beans in the same pan, and scatter gremolata over both.", ["Gremolata", "Crisp-skinned fish", "Blanched green beans"], "", "deep", ["date", "solo"]],
  ["Omelet with caramelized onions", "A late supper worth staying up for.", "Make the onions ahead. Roll them into the omelet just as it sets.", ["French omelet", "Caramelized onions"], "", "deep", ["solo", "in"]],
  ["Leek and mushroom gratin", "Bubbling, golden and gone.", "Layer the leeks and mushrooms, cover with béchamel, and bake at 400°F until browned.", ["Béchamel", "Braised leeks", "Duxelles"], "", "deep", ["in", "friends"]],
  ["White beans with gremolata", "Three simple things done properly.", "Cook the beans in the stock with the bouquet garni, reduce until creamy, and finish with gremolata.", ["Roasted vegetable stock", "Bouquet garni", "Gremolata", "Slow-cooked white beans"], "", "deep", ["friends", "in", "date", "solo"]],
  ["Seared tofu with mushroom gravy", "Even the skeptics go back for more.", "Sear the tofu until it lets go of the pan, soften the onion beside it, and pour the hot gravy over.", ["Mushroom gravy", "Hard-seared tofu", "Perfect onion dice"], "", "deep", ["in", "date", "solo"]]
];

// Add everything to the shared lists, remembering where the core ends.
const FOOD = FACETS.find(f => f.id === "food").categories;
const CORE_COUNT = FOOD.map(c => c.items.length);
const placeOf = {};
for (const [place, picks] of Object.entries(PLACES)) picks.forEach((p, c) => {
  if (Array.isArray(p)) FOOD[c].items.push(p);
  placeOf[Array.isArray(p) ? p[0] : p] = place;
});
CHEF.forEach((list, c) => FOOD[c].items.push(...list));
DISHES.push(...MORE_DISHES);

// What someone can now do. Never a streak, never a count for its own sake.
// [id, name, what it means, test]
const STAMPS = [
  ["desert", "Out of the Desert", "Cook your first dinner", s => Object.keys(s.made).length >= 1],
  ["stocked", "Stocked", "Have something of yours in every column", s => FOOD.every(c => c.items.some(i => s.status["food:" + i[0]] === "mine"))],
  ["regular", "House Regular", "Cook five different dinners", s => Object.keys(s.made).length >= 5],
  ["moving", "Moving Up", "Move picks to your record and make room for what’s next", s => Object.keys(s.done).length > 0],
  ["traveled", "Well Traveled", "Cook dinners from three places", s => new Set(DISHES.filter(d => s.made[d[0]] && d[7]).map(d => d[7])).size >= 3],
  ["sauces", "Mother Lode", "Make all five mother sauces", s => CHEF[0].slice(0, 5).every(i => s.status["food:" + i[0]] === "mine")],
  ["opinion", "Not For Me", "Pass on a pick, because taste means having opinions", s => Object.keys(s.no).some(k => k.startsWith("food:"))],
  ["chapter", "New Chapter", "Change direction", s => s.turned]
];
