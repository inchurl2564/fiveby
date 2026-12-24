// The whole site in one list. Each trait has three picks for each part of life:
// the first is offered first, the others are the swaps.
// [title, by, why it fits, how to start]
const TRAITS = [
  { id: "warm", word: "Warm", says: "You make people feel at home.", picks: {
    cook: [
      ["Slow tomato sauce", "", "A pot big enough for whoever shows up.", "Soften an onion in olive oil. Add garlic and two cans of whole tomatoes, simmer 40 minutes, and toss with pasta."],
      ["Lentil soup", "", "It costs very little and feeds everyone.", "Soften onion, carrot and garlic. Add a cup of brown lentils, some cumin and six cups of stock. Simmer 35 minutes and finish with lemon."],
      ["Roast chicken and potatoes", "", "The smell does the welcoming for you.", "Salt the chicken and set it on chopped potatoes. Roast at 425°F for an hour or more, until the thickest part reads 165°F."]],
    wear: [
      ["A soft sweater", "", "Relaxed, and easy to be around.", "Look for wool or cotton at a thrift store. If it feels good in your hand, it’ll feel good all night."],
      ["A cardigan", "", "It says you’re staying a while.", "Thrift stores are full of them. Check the buttons and elbows."],
      ["A soft overshirt", "", "Relaxed, with your sleeves rolled up to help.", "Wear it open over a plain tee. One size up is fine."]],
    watch: [
      ["When Harry Met Sally...", "", "Two people who could talk all night.", ""],
      ["Paddington 2", "", "A small bear who sees the best in everyone.", ""],
      ["Little Women", "Greta Gerwig’s version", "A full, noisy house you’ll want to live in.", ""]],
    play: [
      ["Rumours", "Fleetwood Mac", "Everyone in the room knows the words.", "Dreams"],
      ["Tapestry", "Carole King", "Like a friend talking to you from the piano.", "So Far Away"],
      ["Songs in the Key of Life", "Stevie Wonder", "Joy, and plenty of it to share.", "Isn't She Lovely"]],
    read: [
      ["Pride and Prejudice", "Jane Austen", "Dinners, dances and plenty to discuss.", ""],
      ["A Man Called Ove", "Fredrik Backman", "The grumpiest man on the street gets taken in.", ""],
      ["The Thursday Murder Club", "Richard Osman", "Four friends you’ll wish were your neighbors.", ""]] } },
  { id: "adventurous", word: "Adventurous", says: "You’re up for anything.", picks: {
    cook: [
      ["Chickpea spinach curry", "", "A few spices, and dinner goes somewhere new.", "Fry onion, garlic, ginger and curry powder. Add a can each of tomatoes and chickpeas, simmer 15 minutes, and stir in spinach."],
      ["Black bean tacos with your own salsa", "", "Char it, blend it, and never buy the jar again.", "Char tomatoes, onion, garlic and a chile in a dry pan, then blend with lime and salt. Spoon over warm beans and tortillas."],
      ["Kimchi fried rice", "", "Loud, quick and hard to stop eating.", "Fry chopped kimchi until it browns, add cold cooked rice and a little of the juice, and top with a fried egg."]],
    wear: [
      ["Ankle boots", "", "Ready for wherever the day ends up.", "Check the soles and heels on a used pair. A cobbler can fix most of the rest."],
      ["A color you’ve never worn", "", "The smallest adventure there is.", "Start with one thing: a tee, a hat or a scarf. Wear it on an ordinary day."],
      ["A denim jacket", "", "Goes anywhere, and looks better for it.", "Older ones are often better made. It should close without pulling."]],
    watch: [
      ["Raiders of the Lost Ark", "", "He’s making it up as he goes, too.", ""],
      ["Everything Everywhere All at Once", "", "A laundromat owner tries every life at once.", ""],
      ["Mad Max: Fury Road", "", "One long chase that never lets up.", ""]],
    play: [
      ["Stankonia", "OutKast", "It never does what you expect next.", "Ms. Jackson"],
      ["Kala", "M.I.A.", "Recorded all over the world, and it sounds like it.", "Paper Planes"],
      ["Graceland", "Paul Simon", "What happens when you go and listen somewhere new.", "You Can Call Me Al"]],
    read: [
      ["The Hobbit", "J.R.R. Tolkien", "He’d rather stay home, and he goes anyway.", ""],
      ["Born a Crime", "Trevor Noah", "A childhood spent talking his way out of trouble.", ""],
      ["Into Thin Air", "Jon Krakauer", "Everest, and what it costs.", ""]] } },
  { id: "curious", word: "Curious", says: "You see what others miss.", picks: {
    cook: [
      ["Mushroom broth with noodles", "", "Deep flavor from the stems most people throw out.", "Brown mushrooms and their stems well, add water, garlic and soy sauce, simmer 30 minutes, and pour over noodles."],
      ["Quick pickles", "", "Kitchen science you can eat by tonight.", "Heat equal parts vinegar and water with a spoon each of salt and sugar. Pour over sliced cucumber or onion and chill for an hour."],
      ["Za’atar flatbread", "", "One jar of herbs and sesame that raises questions.", "Mix za’atar with olive oil, spread it on flatbread, and bake until the edges are crisp."]],
    wear: [
      ["Something old with a story", "", "People will ask, and you’ll have an answer.", "Try a flea market, or ask a relative what they’ve kept."],
      ["A simple watch", "", "A small detail that people notice.", "Look for a used one with a plain face. A new strap makes it yours."],
      ["A patterned scarf", "", "The closer you look, the better it gets.", "Keep everything else plain and let it do the talking."]],
    watch: [
      ["The Matrix", "", "It all starts with one good question.", ""],
      ["Knives Out", "", "Everything you need is in plain sight.", ""],
      ["Arrival", "", "A linguist listens when everyone else panics.", ""]],
    play: [
      ["The Dark Side of the Moon", "Pink Floyd", "There’s something new in it every time.", "Time"],
      ["Head Hunters", "Herbie Hancock", "Jazz finds the funk. Follow one instrument at a time.", "Chameleon"],
      ["OK Computer", "Radiohead", "Worried about technology before the rest of us.", "Karma Police"]],
    read: [
      ["And Then There Were None", "Agatha Christie", "The clues are right in front of you.", ""],
      ["Sapiens", "Yuval Noah Harari", "Big questions about how we all got here.", ""],
      ["The Hound of the Baskervilles", "Arthur Conan Doyle", "The most famous noticer of all.", ""]] } },
  { id: "calm", word: "Calm", says: "You take your time.", picks: {
    cook: [
      ["Roasted carrots", "", "Give them time in the oven and see.", "Toss with oil and salt. Roast at 400°F for about 40 minutes, until the edges go dark and sweet."],
      ["Miso soup with tofu", "", "Ten quiet minutes, and you feel looked after.", "Warm some stock, take it off the heat, and stir in a spoon of miso. Add tofu and scallions."],
      ["A slow pot of oats", "", "The best argument for getting up early.", "One part oats, three parts water or milk, a pinch of salt. Low heat, and stir while you wake up."]],
    wear: [
      ["Relaxed jeans", "", "Nothing pulling, nothing to fix all day.", "They should sit at your waist without a belt. Try the size up."],
      ["A linen shirt", "", "It’s meant to be wrinkled. So relax.", "Any plain color works. Hang it up damp and skip the iron."],
      ["A plain, heavy tee", "", "One less thing to think about.", "Look for thick cotton. If it holds its shape on the hanger, it will on you."]],
    watch: [
      ["The Big Lebowski", "", "The Dude is in no hurry at all.", ""],
      ["My Neighbor Totoro", "", "Nothing much goes wrong, and it’s wonderful.", ""],
      ["Paterson", "", "A bus driver writes poems, and that’s enough.", ""]],
    play: [
      ["Kind of Blue", "Miles Davis", "The quiet parts matter as much as the notes.", "So What"],
      ["Come Away with Me", "Norah Jones", "It lowers the lights by itself.", "Don't Know Why"],
      ["Pink Moon", "Nick Drake", "One voice, one guitar, under half an hour.", "Pink Moon"]],
    read: [
      ["A Psalm for the Wild-Built", "Becky Chambers", "A monk, a robot and a lot of tea.", ""],
      ["The Alchemist", "Paulo Coelho", "A short walk toward what matters.", ""],
      ["The Old Man and the Sea", "Ernest Hemingway", "One man, one fish and all the time in the world.", ""]] } },
  { id: "determined", word: "Determined", says: "You don’t give up.", picks: {
    cook: [
      ["No-knead bread", "", "Hardly any work. You just have to see it through.", "Mix 3 cups flour, 1½ cups water, salt and a pinch of yeast. Leave it overnight, then bake in a hot covered pot at 450°F for about 45 minutes."],
      ["Beans from scratch", "", "Soak, simmer, wait. Patience pays.", "Soak overnight. Boil hard for 10 minutes, then simmer with garlic and a bay leaf until they’re creamy, an hour or more."],
      ["A big pot of chili", "", "Better after an hour, and better again tomorrow.", "Brown onion, peppers and chili powder. Add beans and tomatoes, with or without ground meat, and simmer for an hour."]],
    wear: [
      ["Dark jeans", "", "Better every year you wear them.", "Buy them snug at the waist. Wash them rarely, and inside out."],
      ["Shoes you’ve had repaired", "", "You kept going, and so did they.", "Take a worn pair you love to a cobbler. It’s often cheaper than new."],
      ["A blazer that fits", "", "Stand up straight. You’ve earned it.", "Get the shoulders right first. A tailor can fix the rest."]],
    watch: [
      ["The Shawshank Redemption", "", "Hope, for as long as it takes.", ""],
      ["The Martian", "", "Solve one problem, then the next one.", ""],
      ["Rocky", "", "He only wants to go the distance.", ""]],
    play: [
      ["Born to Run", "Bruce Springsteen", "Everything bet on getting out.", "Thunder Road"],
      ["Lemonade", "Beyoncé", "Hurt, furious and still standing at the end.", "Freedom"],
      ["The Miseducation of Lauryn Hill", "Lauryn Hill", "She did it her way, and it lasted.", "Everything Is Everything"]],
    read: [
      ["Project Hail Mary", "Andy Weir", "Alone, far from home, and he keeps working.", ""],
      ["Educated", "Tara Westover", "She never went to school, then earned a PhD.", ""],
      ["Becoming", "Michelle Obama", "From the South Side of Chicago to the White House.", ""]] } },
  { id: "romantic", word: "Romantic", says: "You lead with your heart.", picks: {
    cook: [
      ["Mushroom risotto", "", "Twenty minutes of stirring says plenty.", "Brown mushrooms and set aside. Toast rice in butter, add hot stock a ladle at a time, and finish with the mushrooms and Parmesan."],
      ["Chocolate-dipped strawberries", "", "Two ingredients, and nobody has ever said no.", "Melt dark chocolate gently. Dip dry strawberries and chill for 20 minutes."],
      ["Cacio e pepe", "", "Pasta for two, from almost nothing.", "Toast black pepper. Off the heat, toss hot spaghetti with Pecorino and a splash of its cooking water until it turns glossy."]],
    wear: [
      ["A knit in a deep color", "", "Green, wine or navy. Someone will lean in.", "Hold it up to your face in daylight. You’ll know."],
      ["A scent of your own", "", "People will remember you by it.", "Try samples on your skin and wait an hour. One light spray is enough."],
      ["Your good shoes, polished", "", "It shows you were looking forward to this.", "Brush, polish, wait ten minutes, brush again."]],
    watch: [
      ["Titanic", "", "All in, from the first look.", ""],
      ["Before Sunrise", "", "One night, one city, one long conversation.", ""],
      ["In the Mood for Love", "", "Everything they don’t say out loud.", ""]],
    play: [
      ["At Last!", "Etta James", "Tough and tender, sometimes in one breath.", "At Last"],
      ["Diamond Life", "Sade", "Cool that has never gone out of style.", "Your Love Is King"],
      ["I'm Still in Love with You", "Al Green", "The softest voice in the room wins.", "Love and Happiness"]],
    read: [
      ["Normal People", "Sally Rooney", "Two people who keep finding each other.", ""],
      ["Jane Eyre", "Charlotte Brontë", "She wants love, but not at any price.", ""],
      ["Love in the Time of Cholera", "Gabriel García Márquez", "He waits more than fifty years.", ""]] } },
  { id: "classic", word: "Classic", says: "You do the simple things well.", picks: {
    cook: [
      ["A good green salad", "", "Make your own dressing once and you’ve got it for life.", "Shake three parts olive oil, one part vinegar, a spoon of Dijon and salt in a jar. Dress the leaves right before you eat."],
      ["A French omelet", "", "Three eggs, two minutes, a lot of respect.", "Medium-low heat and plenty of butter. Stir until barely set, then roll it out of the pan."],
      ["Spaghetti with garlic and oil", "", "Four ingredients with nowhere to hide.", "Warm sliced garlic and chili flakes in olive oil until golden. Toss with spaghetti and a splash of its cooking water."]],
    wear: [
      ["A white button-up", "", "Nothing to it, and it’s always right.", "The shoulder seam should sit at your shoulder. Roll the sleeves twice."],
      ["Loafers", "", "Dressed up or down, they just work.", "Brown or black leather. Used ones are already broken in."],
      ["A navy blazer", "", "It makes anything look like you meant it.", "Thrift one that fits in the shoulders, and spend the savings on a tailor."]],
    watch: [
      ["The Godfather", "", "Every scene does exactly its job.", ""],
      ["Casablanca", "", "You already know half the lines.", ""],
      ["12 Angry Men", "", "One room, twelve men, no wasted words.", ""]],
    play: [
      ["Abbey Road", "The Beatles", "Four people who made it sound easy.", "Here Comes the Sun"],
      ["What's Going On", "Marvin Gaye", "Smooth on top, serious underneath.", "What's Going On"],
      ["Ella and Louis", "Ella Fitzgerald and Louis Armstrong", "Two friends who never have to try too hard.", "Cheek to Cheek"]],
    read: [
      ["Of Mice and Men", "John Steinbeck", "A short book without one spare word.", ""],
      ["The Great Gatsby", "F. Scott Fitzgerald", "Under 200 pages, and every line shines.", ""],
      ["To Kill a Mockingbird", "Harper Lee", "Doing the right thing, plainly told.", ""]] } },
  { id: "funny", word: "Funny", says: "You make the room laugh.", picks: {
    cook: [
      ["Breakfast for dinner", "", "Nobody can be serious over pancakes.", "One cup each of flour and milk, one egg, a spoon of baking powder and one of sugar. Flip them when the bubbles pop."],
      ["Pizza in the wrong shape", "", "The worse it looks, the better the night.", "Buy the dough. Stretch it into anything at all, top it lightly, and bake as hot as your oven goes."],
      ["A giant tray of nachos", "", "No plates, no manners.", "Layer chips and beans, twice, with cheese if you like. Bake until hot, then add salsa and avocado."]],
    wear: [
      ["Ridiculous socks", "", "A small joke for whoever spots it.", "Keep everything else plain, so they’re a surprise."],
      ["A loud shirt", "", "It breaks the ice before you’ve said a word.", "Thrift stores have the best ones. Wear it like you mean it."],
      ["Sunglasses with some nerve", "", "Being cool is funnier when you overdo it.", "Cheap is fine, as long as the label says UV protection."]],
    watch: [
      ["The Princess Bride", "", "You’ll be quoting it by the end of the night.", ""],
      ["Airplane!", "", "A joke every few seconds, and don’t call me Shirley.", ""],
      ["What We Do in the Shadows", "the 2014 film", "Vampire roommates argue about the dishes.", ""]],
    play: [
      ["3 Feet High and Rising", "De La Soul", "Bright, silly and smarter than it lets on.", "Me Myself and I"],
      ["The B-52's", "The B-52’s", "A beach party from another planet.", "Rock Lobster"],
      ["Bizarre Ride II the Pharcyde", "The Pharcyde", "Four friends laughing at their own bad luck.", "Passin' Me By"]],
    read: [
      ["The Hitchhiker's Guide to the Galaxy", "Douglas Adams", "The world ends on page thirty or so. It’s hilarious.", ""],
      ["Bossypants", "Tina Fey", "Like having the funniest person at the table.", ""],
      ["Where'd You Go, Bernadette", "Maria Semple", "A genius mother walks out on the school run.", ""]] } },
  { id: "generous", word: "Generous", says: "You give before you’re asked.", picks: {
    cook: [
      ["Two loaves of banana bread", "", "One for you, one for the first person you think of.", "Mash six ripe bananas with two eggs, a cup and a half of sugar and ⅔ cup of oil. Stir in three cups of flour, two teaspoons of baking soda and a little salt. Split between two loaf pans and bake at 350°F for about an hour, until a toothpick comes out clean."],
      ["A tray of baked pasta", "", "It makes plenty, so somebody else gets dinner too.", "Boil a pound of short pasta two minutes less than the packet says. Mix with a jar of tomato sauce and a tub of ricotta, top with mozzarella, and bake at 375°F for 30 minutes."],
      ["A big batch of granola", "", "Cheap to make, and it looks like a present in a jar.", "Toss four cups of oats and a cup of nuts or seeds with ⅓ cup each of oil and honey and a pinch of salt. Bake at 325°F for 25 minutes, stirring once."]],
    wear: [
      ["The jacket you’d lend", "", "Warm, tough, and no worry if it never comes back.", "Thrift and army surplus stores are good for these. Roomy is better, so it fits other people too."],
      ["A big scarf", "", "Long enough to share, and easy to give away.", "Look for wool or fleece. Thrift stores often have a whole bin of them."],
      ["A bag that holds everything", "", "You’re the one with a snack, a tissue and a bandage.", "Canvas, with a flat bottom and straps that fit over a coat. You may already own one."]],
    watch: [
      ["It’s a Wonderful Life", "", "One man finds out what his small kindnesses added up to.", ""],
      ["Klaus", "", "A selfish postman finds out that one kind act starts another.", ""],
      ["Lars and the Real Girl", "", "A whole town decides to be kind to one very odd man.", ""]],
    play: [
      ["Bridge over Troubled Water", "Simon & Garfunkel", "The title song is a promise to show up.", "Bridge over Troubled Water"],
      ["Live", "Donny Hathaway", "The crowd starts singing, and he lets them have the song.", "You've Got a Friend"],
      ["Coat of Many Colors", "Dolly Parton", "A mother with no money sews love into every stitch.", "Coat of Many Colors"]],
    read: [
      ["A Christmas Carol", "Charles Dickens", "A short one about learning to give very late, and very well.", ""],
      ["The Boy, the Mole, the Fox and the Horse", "Charlie Mackesy", "You can read it in an evening, then hand it to someone.", ""],
      ["Small Things Like These", "Claire Keegan", "A coal merchant has to decide whether to help. It’s very short.", ""]] } },
  { id: "confident", word: "Confident", says: "You don’t need to be anyone else.", picks: {
    cook: [
      ["Crispy chicken thighs", "", "Leave them alone in the pan. Trusting it is the whole skill.", "Dry and salt four thighs with the skin on. Start them skin side down in a cold pan over medium heat, and don’t move them for 15 minutes. Flip and cook about 10 more, until the thickest part reads 165°F."],
      ["Garlic and chili spaghetti", "", "So few ingredients that there’s nowhere to hide.", "While half a pound of spaghetti boils, gently cook sliced garlic and chili flakes in plenty of olive oil until just golden. Toss with the pasta and a splash of its water."],
      ["Smash burgers", "", "High heat, one firm press, no second-guessing.", "Press a loose ball of ground beef flat in a very hot pan. Leave it until the edges are brown and crisp, flip once, add cheese, and cook to 160°F."]],
    wear: [
      ["The thing you keep not wearing", "", "You bought it because you liked it. Wear it to get groceries.", "It’s at the back of the closet. If it still fits, it goes out today."],
      ["Shoes you can stride in", "", "You stand differently when your feet don’t hurt.", "Try them on late in the day, when your feet are at their biggest, and walk around the shop."],
      ["Something red", "", "You can’t hide in it, which is the idea.", "Start small, with socks or a hat. Many thrift stores sort by color."]],
    watch: [
      ["Legally Blonde", "", "She gets taken seriously without turning into someone else.", ""],
      ["Hidden Figures", "", "Three women who knew they were right, and had the math to prove it.", ""],
      ["Strictly Ballroom", "", "He’d rather lose with his own steps than win with theirs.", ""]],
    play: [
      ["Here’s Little Richard", "Little Richard", "He never once holds back.", "Tutti Frutti"],
      ["Jagged Little Pill", "Alanis Morissette", "She says exactly what she thinks, at full volume.", "You Oughta Know"],
      ["Private Dancer", "Tina Turner", "She started over in her forties, and got bigger than ever.", "What's Love Got to Do with It"]],
    read: [
      ["Year of Yes", "Shonda Rhimes", "She spent a year saying yes to what scared her.", ""],
      ["True Grit", "Charles Portis", "Mattie Ross is fourteen, and nobody talks her out of anything.", ""],
      ["Quiet", "Susan Cain", "You can be sure of yourself without being loud.", ""]] } },
  { id: "listener", word: "A good listener", says: "You make people feel heard.", picks: {
    cook: [
      ["Dumplings, folded with a friend", "", "It’s easier to talk when your hands are busy.", "Mix ground pork or chopped mushrooms with cabbage, ginger, garlic and soy sauce. Spoon into store-bought wrappers and wet the edges to seal. Fry until golden, add a splash of water, and cover for about 6 minutes, until cooked through."],
      ["Shortbread and a pot of tea", "", "A good excuse for someone to stay another hour.", "Mix a cup of soft butter, half a cup of sugar and two cups of flour. Press into a pan, prick it with a fork, and bake at 325°F for about 35 minutes."],
      ["Slow-cooked white beans", "", "They look after themselves, so you can sit down with people.", "Soak a pound of white beans overnight, then drain. Cover with fresh water and boil hard for 10 minutes. Add garlic, sage and olive oil, and simmer until creamy, an hour or two. Salt them near the end."]],
    wear: [
      ["Clothes you can forget about", "", "If you’re not tugging at your sleeves, you’re paying attention.", "Soft, with nothing that scratches. Sit down in it before you buy it."],
      ["A plain watch", "", "You can check the time without picking up your phone.", "A cheap one is fine. Look for big, clear numbers."],
      ["Good walking shoes", "", "People say more when you’re side by side.", "Comfortable enough that you’d say yes to another lap."]],
    watch: [
      ["A Beautiful Day in the Neighborhood", "", "A journalist comes to question Mister Rogers, and ends up being heard.", ""],
      ["CODA", "", "She’s been speaking for her family for years. Now it’s her turn.", ""],
      ["Good Will Hunting", "", "Someone finally gets through to him, mostly by waiting.", ""]],
    play: [
      ["Bookends", "Simon & Garfunkel", "One track is just older people talking.", "America"],
      ["Buena Vista Social Club", "Buena Vista Social Club", "Great old musicians in Havana, finally asked to play again.", "Chan Chan"],
      ["Sunday at the Village Vanguard", "Bill Evans Trio", "Three players in a small club, listening to each other.", "Gloria's Step"]],
    read: [
      ["Momo", "Michael Ende", "A girl listens so well that people work out their own troubles.", ""],
      ["You’re Not Listening", "Kate Murphy", "How we got so bad at it, and how to get better.", ""],
      ["Our Souls at Night", "Kent Haruf", "Two older neighbors meet at night, just to talk.", ""]] } }
];
