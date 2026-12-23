// All picks live here. In every category the first five items are the core,
// the first one is the "Just the basics" pick, and the rest are the bench
// that swaps draw from.
//
// Food:   [title, why, make, buy, tags, cheaper way]
//         tags: meat fish shellfish dairy eggs nuts peanuts soy gluten sesame, plus "pricey"
// Style:  [title, why, how it fits]
// Movies: [title, year, why, just know it]
// Music:  [title, artist, why, start with]
// Books:  [title, author, why, just know it]

const FACETS = [
  {
    id: "food",
    name: "Food",
    promise: "can cook something great without a recipe",
    title: "25 things that make dinner easy",
    about: "Mix one from each column and dinner is mostly decided. Tap what you already have or make. The rest is where to go next.",
    reasons: [["taste", "Don't like it"], ["effort", "Too much work"], ["cost", "Costs too much"]],
    categories: [
      {
        name: "Sauces",
        keeps: "Keeps about 4 days in the fridge.",
        items: [
          ["Tomato sauce", "The most useful sauce there is: pasta, chili, curry, eggs.", "Soften garlic in olive oil, add a can of tomatoes, simmer 20 minutes, salt to taste.", "Jarred marinara with a short ingredient list.", "", "make"],
          ["Pesto", "Makes plain pasta, chicken or beans taste like you tried.", "Blend basil, nuts, parmesan, garlic and olive oil.", "A refrigerated tub usually tastes fresher than a jar.", "dairy nuts", "buy"],
          ["Stir-fry sauce", "Turns whatever is in the fridge into dinner.", "Whisk soy sauce, stock, a little vinegar and brown sugar, and a spoonful of cornstarch.", "Any bottled stir-fry sauce. Taste before you add salt.", "soy gluten", "make"],
          ["Peanut sauce", "Great on noodles, tofu, cabbage or a cold salad.", "Whisk peanut butter, soy sauce, lime and warm water until it pours.", "Look for peanuts near the top of the ingredient list.", "peanuts soy gluten", "make"],
          ["Dijon vinaigrette", "Learn this one and you can make twenty.", "Shake three parts olive oil, one part vinegar, a spoonful of Dijon and salt in a jar.", "A bottled Dijon dressing from the fridge section.", "", "make"],
          ["Salsa verde", "Bright, green and good on nearly everything.", "Chop parsley, capers and garlic, then loosen with olive oil and lemon.", "Look for the Italian herb kind, or a tomatillo salsa for a different spin.", "", "make"],
          ["Chimichurri", "Wakes up anything roasted or grilled.", "Chop parsley, oregano, garlic and chile, then stir in oil and vinegar.", "Jarred works; add fresh parsley if you have it.", "", "make"],
          ["Roasted pepper sauce", "Sweet, smoky and very forgiving.", "Blend a jar of roasted peppers with garlic, olive oil and a splash of vinegar.", "Jarred roasted pepper spread, thinned with water.", "", "make"],
          ["Tahini-lemon sauce", "Creamy without any cream.", "Whisk tahini, lemon, garlic and cold water until pale.", "Bottled tahini dressing.", "sesame", "make"]
        ]
      },
      {
        name: "Stocks",
        keeps: "Keeps 3 to 4 days in the fridge, or about 3 months in the freezer.",
        items: [
          ["Vegetable stock", "Stands in for almost any other stock.", "Simmer onion, carrot, celery and herb stems for 45 minutes. Strain.", "Bouillon paste goes further than cartons.", "", "make"],
          ["Chicken stock", "The backbone of soup, rice and pan sauces.", "Cover leftover bones and vegetable scraps with water. Simmer gently for 2 to 3 hours.", "Low-sodium carton or bouillon paste.", "meat", "make"],
          ["Beef stock", "Gives chili and stews their depth.", "Roast beef bones until dark, then simmer 4 hours or more with onion and carrot.", "Low-sodium carton or bouillon paste.", "meat", "buy"],
          ["Mushroom stock", "A deep, savory flavor with no meat at all.", "Save stems, add a few dried mushrooms, simmer 30 minutes.", "Mushroom broth, or a dried mushroom steeped in vegetable stock.", "", "make"],
          ["Shrimp shell stock", "Made from the part most people throw away.", "Toast shells in a little oil, cover with water, simmer 20 minutes.", "Seafood stock, or bottled clam juice with water.", "shellfish pricey", "make"],
          ["Roasted onion stock", "Tastes like far more effort than it is.", "Roast onions until dark at the edges, then simmer 40 minutes.", "Onion bouillon.", "", "make"],
          ["Ginger-scallion broth", "Light, warming and ready in no time.", "Simmer sliced ginger and scallions for 20 minutes.", "Vegetable stock with fresh ginger dropped in.", "", "make"],
          ["Corn cob stock", "Sweet, summery and almost free.", "Simmer bare cobs for 45 minutes.", "Vegetable stock simmered with frozen corn.", "", "make"]
        ]
      },
      {
        name: "Spice blends",
        keeps: "Keeps about 6 months in a closed jar.",
        items: [
          ["Curry blend", "One jar turns a can of chickpeas into dinner.", "Mix ground coriander, cumin, turmeric, ginger and a little chile.", "Any curry powder you like the smell of.", "", "make"],
          ["Italian blend", "Pasta, roast chicken, vegetables, beans.", "Mix dried oregano, basil, thyme and rosemary.", "Store brand is fine.", "", "buy"],
          ["Chili blend", "For chili, tacos and roasted vegetables.", "Mix ground chile, cumin, paprika, garlic powder and oregano.", "Check whether salt is already in it.", "", "make"],
          ["Cajun blend", "Heat with some depth behind it.", "Mix paprika, garlic powder, onion powder, thyme, oregano and cayenne.", "Often salty, so taste before you season.", "", "make"],
          ["All-purpose blend", "The one you reach for when you have no plan.", "Mix garlic powder, onion powder, paprika and black pepper.", "Any salt-free house seasoning.", "", "make"],
          ["Garam masala", "Warm and fragrant. Stir it in at the end.", "Toast and grind cumin, coriander, cardamom, cinnamon and clove.", "Buy small jars; it fades.", "", "buy"],
          ["Five-spice", "Strong and sweet. A little changes everything.", "Grind star anise, clove, cinnamon, Sichuan pepper and fennel.", "One small jar lasts a long time.", "", "buy"],
          ["Za'atar", "Shake it over eggs, bread or roasted vegetables.", "Mix dried thyme, sumac and toasted sesame.", "Look for sumac and sesame on the label.", "sesame", "buy"]
        ]
      },
      {
        name: "Proteins",
        items: [
          ["Chickpeas", "Cheap, filling and always in the cupboard.", "Soak dried chickpeas overnight, then simmer until soft.", "Canned is just as good here.", "", "make"],
          ["Chicken thighs", "More flavor than breasts, and harder to overcook.", "Buy bone-in and save the bones for stock.", "Boneless when you're short on time.", "meat", "make"],
          ["Ground beef", "Chili, pasta sauce, tacos, burgers.", "Buy a larger pack and freeze it in flat, dinner-size portions.", "One small pack, used this week.", "meat", "make"],
          ["Tofu", "Takes on whatever flavor you give it.", "Press it, cube it and roast until crisp.", "Pre-baked tofu is ready to eat.", "soy", "make"],
          ["Shrimp", "From freezer to plate in 15 minutes.", "Buy frozen with shells on and save the shells for stock.", "Frozen and already peeled.", "shellfish pricey", "make"],
          ["Black beans", "Tacos, rice bowls, soup.", "Simmer dried beans with onion and garlic.", "Canned and rinsed.", "", "make"],
          ["Lentils", "No soaking, and done in under half an hour.", "Simmer dried lentils for 20 to 25 minutes.", "Canned or vacuum-packed.", "", "make"],
          ["White beans", "Creamy enough to thicken a soup by themselves.", "Soak overnight, then simmer until soft.", "Canned and rinsed.", "", "make"],
          ["Split peas", "They cook down into soup by themselves.", "Simmer 45 minutes with onion and carrot.", "Canned split pea soup.", "", "make"],
          ["Canned tuna", "Pasta, salads and rice bowls with no cooking.", "Mix it with olive oil, lemon and capers.", "Packed in olive oil if you can.", "fish", "buy"]
        ],
        ways: ["More hands-on", "Quick"]
      },
      {
        name: "Veggies",
        items: [
          ["Spinach", "Stir it into anything hot and it's done.", "A fresh bunch, washed and wilted in a minute.", "Frozen, squeezed dry.", "", "buy"],
          ["Carrots", "They last for weeks and improve most dishes.", "Buy whole. Save the peels for stock.", "Pre-cut sticks.", "", "make"],
          ["Bell peppers", "Sweet, crisp and good raw or cooked.", "Buy whole. Green ones often cost less.", "Frozen strips.", "", "buy"],
          ["Mushrooms", "Brown them properly and they taste like a treat.", "Buy whole. Save the stems for stock.", "Pre-sliced.", "", "make"],
          ["Broccoli", "Roast it hot. That's the whole trick.", "Buy a head and use the stalk too.", "Frozen florets.", "", "buy"],
          ["Cabbage", "One head feeds you for days.", "Cut into wedges and roast until dark at the edges.", "Bagged slaw mix.", "", "make"],
          ["Sweet potatoes", "Dinner with almost no effort.", "Roast whole until soft.", "Frozen cubes.", "", "make"],
          ["Green beans", "Quick to cook and easy to like.", "Fresh, blistered in a hot pan.", "Frozen.", "", "buy"],
          ["Zucchini", "Soaks up any sauce you've got.", "Slice, salt and sear.", "Pre-cut spirals.", "", "make"]
        ],
        ways: ["More hands-on", "Quick"]
      }
    ]
  },
  {
    id: "style",
    name: "Style",
    promise: "always looks put together",
    title: "25 pieces that all work together",
    about: "Stick to navy, white, gray and tan, plus one color you love, and you can get dressed for almost anything. Tap what’s already in your closet.",
    reasons: [["taste", "Not me"], ["life", "Wrong for my life"], ["effort", "Costs too much"]],
    categories: [
      {
        name: "Tops",
        thrift: "Check collars, cuffs and underarms first. Shirts are some of the best thrift finds.",
        fresh: "Spend less here. Basics wear out and get replaced.",
        items: [
          ["White button-up", "Works for interviews, dinners and weekends.", "Shoulder seams sit at the edge of your shoulders."],
          ["Plain tee", "The base under half of what you'll wear.", "Skims the body without clinging."],
          ["Fine-knit sweater", "Dresses up jeans in one move.", "Thin enough to fit under a blazer."],
          ["Striped long-sleeve", "A pattern that still goes with everything.", "Sleeves end at the wrist bone."],
          ["Knit polo", "Smarter than a tee, easier than a shirt.", "Close at the shoulder, easy at the waist."],
          ["Chambray shirt", "A button-up that never looks stiff.", "Roomy enough to wear open."],
          ["Henley", "A tee with slightly more to say.", "Close at the shoulder and easy through the body."]
        ]
      },
      {
        name: "Bottoms",
        thrift: "Ignore the size on the label and try things on. Hemming costs little and changes everything.",
        fresh: "Buy for the waist and hips, then have the length fixed.",
        items: [
          ["Dark jeans", "Casual enough for errands, sharp enough for dinner.", "Comfortable at the waist without a belt."],
          ["Tailored trousers", "They make a plain tee look deliberate.", "They fall straight, with little bunching at the shoe."],
          ["Chinos", "The easy middle ground for work.", "Room to sit down comfortably."],
          ["Relaxed jeans", "For travel, weekends and long days.", "Loose in the leg, fitted at the waist."],
          ["Shorts or skirt", "For when it's too hot to think.", "A length you never have to adjust."],
          ["Corduroys", "Texture does the work for you.", "Same fit as your favorite jeans."],
          ["Linen trousers", "Cool, and wrinkles are part of the look.", "Easy through the leg."]
        ]
      },
      {
        name: "Shoes",
        thrift: "Look for even soles and leather uppers. Skip anything already shaped to someone else's foot.",
        fresh: "If you spend more anywhere, spend it here.",
        items: [
          ["Loafers", "Dressy or casual, depending on everything else.", "Snug at the heel, no pinching at the toe."],
          ["White sneakers", "They go with nearly everything here.", "Keep them clean. That's most of it."],
          ["Ankle boots", "They finish a cold-weather outfit.", "Space for a thick sock."],
          ["Sandals", "A considered pair beats old flip-flops.", "Your foot stays inside the edges."],
          ["Dressy pair", "For weddings, interviews and big nights.", "Walk around in them before the day."],
          ["Desert boots", "Softer than boots, sharper than sneakers.", "Snug at first; suede gives."],
          ["Canvas sneakers", "Inexpensive and hard to get wrong.", "A thumb's width at the toe."]
        ]
      },
      {
        name: "Layers",
        thrift: "The best category to thrift: coats and blazers were often made better years ago.",
        fresh: "Check the shoulders first. They're the hardest part to alter.",
        items: [
          ["Blazer", "Makes almost anything look intentional.", "Shoulders fit first. A tailor can fix the rest."],
          ["Overshirt", "A jacket when you want one, a shirt when you don't.", "Room for a sweater underneath."],
          ["Cardigan", "Soft, warm and office-proof.", "Buttons close without pulling."],
          ["Denim jacket", "Gets better every year you own it.", "Ends around the waist or hip."],
          ["Long coat", "Hides whatever is underneath, in a good way.", "Fits over a blazer."],
          ["Bomber jacket", "Sporty without looking like gym clothes.", "Sits at the waist."],
          ["Rain jacket", "Being dry is a style choice.", "Room for a layer below."]
        ]
      },
      {
        name: "Accessories",
        thrift: "Leather belts, bags and scarves age well and turn up often.",
        fresh: "Pick one you'll use every day over three you won't.",
        items: [
          ["Belt", "A small thing people notice when it's missing.", "Fastens on the middle hole."],
          ["Watch", "The simplest finishing touch.", "Sits flat and slides very slightly."],
          ["Everyday bag", "Carries your day and holds its shape.", "Fits what you actually carry."],
          ["Sunglasses", "They pull a hot-day outfit together.", "Roughly as wide as your face."],
          ["Scarf", "Color, warmth and texture in one piece.", "Long enough to loop once."],
          ["Simple ring or chain", "One detail that's always yours.", "Comfortable enough to forget."],
          ["Cap or beanie", "Handles bad weather and bad hair.", "Snug, not tight."]
        ]
      }
    ]
  },
  {
    id: "movies",
    name: "Movies",
    promise: "gets every movie reference",
    title: "25 movies everyone’s always talking about",
    about: "They’re behind the quotes and jokes other people seem to get. Tap the ones you’ve seen. The rest is your watchlist.",
    reasons: [["taste", "Not my taste"], ["hype", "Overhyped"], ["effort", "Won't sit through it"]],
    categories: [
      {
        name: "Everyone quotes it",
        items: [
          ["The Princess Bride", "1987", "A fairy tale that's in on the joke.", "When someone says \"inconceivable!\" or introduces themselves as Inigo Montoya, it's this."],
          ["Forrest Gump", "1994", "One man wanders through decades of American history.", "\"Life is like a box of chocolates\" and \"Run, Forrest, run!\" both live here."],
          ["Ferris Bueller's Day Off", "1986", "The best sick day ever taken.", "A repeated, flat \"Bueller?\" means nobody is answering."],
          ["The Big Lebowski", "1998", "A very relaxed man has a very bad week over a rug.", "\"The Dude abides\" and the rug that tied the room together."],
          ["Mean Girls", "2004", "High school as a nature documentary.", "\"On Wednesdays we wear pink,\" and trying to make \"fetch\" happen."],
          ["Airplane!", "1980", "A joke every few seconds, and most of them land.", "\"Don't call me Shirley.\""],
          ["Anchorman", "2004", "A 1970s newsman meets his match.", "\"I'm kind of a big deal.\""]
        ]
      },
      {
        name: "Worlds people live in",
        items: [
          ["Star Wars", "1977", "A farm boy, a princess and a very good villain.", "The Force, lightsabers and Darth Vader all start here."],
          ["The Fellowship of the Ring", "2001", "A small person is handed an enormous job.", "\"You shall not pass!\" and \"One does not simply walk into Mordor.\""],
          ["Harry Potter and the Sorcerer's Stone", "2001", "An ordinary boy gets an extraordinary letter.", "When people ask which house you are, they mean this school."],
          ["The Matrix", "1999", "What if none of this is real?", "Red pill or blue pill: learn the truth, or stay comfortable."],
          ["Back to the Future", "1985", "Close to a perfect script.", "A DeLorean, 88 miles per hour, and a very awkward time with his parents."],
          ["E.T. the Extra-Terrestrial", "1982", "A boy and his alien.", "\"E.T. phone home,\" and a bicycle crossing the moon."],
          ["Avatar", "2009", "Go for the world more than the plot.", "Tall blue people defending their moon from miners."]
        ]
      },
      {
        name: "Edge of your seat",
        items: [
          ["Jaws", "1975", "You barely see the shark. That's why it works.", "\"You're gonna need a bigger boat,\" plus two very famous notes."],
          ["Jurassic Park", "1993", "Dinosaurs that still look real.", "\"Life finds a way,\" and ripples in a glass of water."],
          ["Raiders of the Lost Ark", "1981", "Adventure with no wasted minutes.", "The hat, the whip and the giant rolling boulder."],
          ["The Silence of the Lambs", "1991", "Two people talking has never been tenser.", "Hannibal Lecter, fava beans and a nice Chianti."],
          ["The Dark Knight", "2008", "A crime film that happens to have Batman in it.", "Heath Ledger's Joker: \"Why so serious?\""],
          ["Die Hard", "1988", "One man, one building, no shoes.", "The annual argument over whether it's a Christmas movie."],
          ["Speed", "1994", "Exactly as simple as it sounds.", "The bus that can't go slower than 50."]
        ]
      },
      {
        name: "Crime stories",
        items: [
          ["The Godfather", "1972", "A family story that happens to be about the mob.", "\"An offer he can't refuse,\" and the horse's head."],
          ["Pulp Fiction", "1994", "Told out of order, and impossible to stop quoting.", "The dance contest, the briefcase and the Royale with Cheese."],
          ["Goodfellas", "1990", "The rise is thrilling. The fall is better.", "\"Funny how? Funny like a clown?\""],
          ["The Shawshank Redemption", "1994", "Hope, patience and an extremely good ending.", "\"Get busy living, or get busy dying.\""],
          ["Fight Club", "1999", "Angry, funny, and often misread.", "The first rule is that you don't talk about it. There's also a twist."],
          ["The Departed", "2006", "Two moles, each hunting the other.", "Everyone in Boston is lying to everyone else."],
          ["Heat", "1995", "The thief and the detective are the same man.", "Pacino and De Niro, finally across a table."]
        ]
      },
      {
        name: "All heart",
        items: [
          ["The Wizard of Oz", "1939", "Still magical when the color arrives.", "\"We're not in Kansas anymore\" and \"There's no place like home.\""],
          ["Titanic", "1997", "Romance first, disaster second.", "\"I'm the king of the world!\" and the debate about room on the door."],
          ["When Harry Met Sally...", "1989", "Can friends just be friends?", "\"I'll have what she's having,\" from the deli scene."],
          ["The Lion King", "1994", "Hamlet, with better songs.", "Holding anything up to the sky like a newborn cub."],
          ["Toy Story", "1995", "It changed animation, and it's still funny.", "\"To infinity and beyond!\""],
          ["Dirty Dancing", "1987", "One summer, one lift.", "\"Nobody puts Baby in a corner.\""],
          ["Up", "2009", "The first ten minutes are the reason.", "A house carried off by balloons, and everybody crying early."]
        ]
      }
    ]
  },
  {
    id: "music",
    name: "Music",
    promise: "puts on the right music",
    title: "25 albums people keep coming back to",
    about: "A few from every corner, so there’s always something right to put on. Tap the ones you know. One song is enough to start on the rest.",
    reasons: [["taste", "Not my sound"], ["hype", "Overhyped"], ["effort", "Too long"]],
    categories: [
      {
        name: "Rock",
        items: [
          ["Rumours", "Fleetwood Mac", "Breakups, set to perfect harmonies.", "Dreams"],
          ["Abbey Road", "The Beatles", "Side two is one long, beautiful run.", "Here Comes the Sun"],
          ["The Dark Side of the Moon", "Pink Floyd", "Put it on, lie down, do nothing.", "Time"],
          ["Born to Run", "Bruce Springsteen", "Every song is trying to leave town.", "Thunder Road"],
          ["Nevermind", "Nirvana", "Loud, catchy and hugely influential.", "Come as You Are"],
          ["OK Computer", "Radiohead", "Anxious about technology before it was common.", "Karma Police"],
          ["Is This It", "The Strokes", "Short, cool and never tries too hard.", "Someday"]
        ]
      },
      {
        name: "Pop",
        items: [
          ["Thriller", "Michael Jackson", "Nearly every track was a hit.", "Billie Jean"],
          ["Purple Rain", "Prince", "Rock, funk and drama all at once.", "When Doves Cry"],
          ["Like a Prayer", "Madonna", "Where the pop star got personal.", "Like a Prayer"],
          ["21", "Adele", "Heartbreak with a voice to match.", "Rolling in the Deep"],
          ["1989", "Taylor Swift", "Her full turn into pop.", "Style"],
          ["Future Nostalgia", "Dua Lipa", "Cleaning the kitchen has never gone faster.", "Levitating"],
          ["Body Talk", "Robyn", "Dancing and crying at the same time.", "Dancing On My Own"]
        ]
      },
      {
        name: "Hip-hop",
        items: [
          ["The Miseducation of Lauryn Hill", "Lauryn Hill", "Rapping and singing, both at the top level.", "Ex-Factor"],
          ["Ready to Die", "The Notorious B.I.G.", "A storyteller with effortless flow.", "Juicy"],
          ["All Eyez on Me", "2Pac", "Big, confident and full of hits.", "California Love"],
          ["Stankonia", "OutKast", "Wild, funny and ahead of its time.", "Ms. Jackson"],
          ["good kid, m.A.A.d city", "Kendrick Lamar", "Plays like a film about one day in Compton.", "Money Trees"],
          ["The Low End Theory", "A Tribe Called Quest", "Jazz, bass and good company.", "Check the Rhime"],
          ["The Blueprint", "Jay-Z", "Soul samples and total confidence.", "Izzo (H.O.V.A.)"]
        ]
      },
      {
        name: "Soul and R&B",
        items: [
          ["What's Going On", "Marvin Gaye", "Gentle music about hard questions.", "What's Going On"],
          ["Songs in the Key of Life", "Stevie Wonder", "Joy, at double-album length.", "Sir Duke"],
          ["I Never Loved a Man the Way I Love You", "Aretha Franklin", "The moment she became the Queen of Soul.", "Respect"],
          ["Back to Black", "Amy Winehouse", "Vintage sound, brutally honest words.", "Back to Black"],
          ["Lemonade", "Beyoncé", "A marriage, a reckoning, a dozen styles.", "Sorry"],
          ["Voodoo", "D'Angelo", "Slow, loose and perfect after dark.", "Untitled (How Does It Feel)"],
          ["Baduizm", "Erykah Badu", "Warm, sly and unhurried.", "On & On"]
        ]
      },
      {
        name: "Roots and jazz",
        items: [
          ["Kind of Blue", "Miles Davis", "The easiest way into jazz, and still one of the best.", "So What"],
          ["At Folsom Prison", "Johnny Cash", "You can hear the room.", "Folsom Prison Blues"],
          ["Blue", "Joni Mitchell", "So honest it can feel like eavesdropping.", "A Case of You"],
          ["Highway 61 Revisited", "Bob Dylan", "Folk goes electric and gets funny.", "Like a Rolling Stone"],
          ["Legend", "Bob Marley and the Wailers", "The hits, and one reason everyone knows them.", "Could You Be Loved"],
          ["Buena Vista Social Club", "Buena Vista Social Club", "Havana veterans, playing as if no time had passed.", "Chan Chan"],
          ["Come Away with Me", "Norah Jones", "Makes any dinner calmer.", "Don't Know Why"]
        ]
      }
    ]
  },
  {
    id: "books",
    name: "Books",
    promise: "always has a good book going",
    title: "25 books that keep coming up",
    about: "The ones people mention, recommend and argue about. Tap what you’ve read. Listening counts.",
    reasons: [["taste", "Not my thing"], ["hype", "Overhyped"], ["effort", "Too long"]],
    categories: [
      {
        name: "Classics",
        items: [
          ["Of Mice and Men", "John Steinbeck", "Very short, and it stays with you.", "Two drifting ranch hands share a dream of their own farm. It doesn't go to plan."],
          ["Pride and Prejudice", "Jane Austen", "Funnier than people expect.", "Elizabeth and Mr. Darcy misjudge each other. Most romantic comedies owe it something."],
          ["To Kill a Mockingbird", "Harper Lee", "Injustice, seen through a child's eyes.", "Atticus Finch is shorthand for a lawyer who does the right thing."],
          ["The Great Gatsby", "F. Scott Fitzgerald", "A glamorous party with a sad host.", "Shorthand for lavish parties, and for chasing a past you can't get back."],
          ["1984", "George Orwell", "Still uncomfortably current.", "Big Brother, doublethink and the idea of being watched all come from here."],
          ["Frankenstein", "Mary Shelley", "The monster is the one you'll feel for.", "Frankenstein is the scientist, not the creature. People will bring this up."],
          ["Jane Eyre", "Charlotte Brontë", "A quiet heroine who won't be pushed around.", "A governess, a brooding employer, and a secret in the attic."]
        ]
      },
      {
        name: "Modern novels",
        items: [
          ["The Kite Runner", "Khaled Hosseini", "Friendship, guilt and making amends. Gripping but heavy: it includes sexual violence.", "A boy in Kabul betrays his friend and spends his life trying to put it right."],
          ["Beloved", "Toni Morrison", "Demanding and unforgettable. It deals with slavery and the death of a child.", "A woman who escaped slavery is haunted, literally, by what she did to stay free."],
          ["Life of Pi", "Yann Martel", "A boy, a lifeboat, a tiger.", "It ends by asking which version of a story you'd rather believe."],
          ["The Alchemist", "Paulo Coelho", "Short and hopeful. People love it or roll their eyes.", "A shepherd follows a dream of treasure. \"Personal legend\" means your calling."],
          ["Normal People", "Sally Rooney", "Two people who keep nearly getting it right.", "Connell and Marianne, on and off from school through college."],
          ["Pachinko", "Min Jin Lee", "Four generations you'll miss when it's over.", "A Korean family builds a life in Japan, where they're treated as outsiders."],
          ["A Man Called Ove", "Fredrik Backman", "A grump, his neighbors and a slow thaw. It touches on suicide.", "A bitter widower is pulled back into life by the family next door."]
        ]
      },
      {
        name: "Mystery and suspense",
        items: [
          ["And Then There Were None", "Agatha Christie", "Fast, clever and very hard to guess.", "Ten strangers on an island die one by one. Countless stories have borrowed it."],
          ["Gone Girl", "Gillian Flynn", "Two narrators, and you can't trust either.", "A wife vanishes and the husband looks guilty. Halfway through, everything flips."],
          ["The Girl with the Dragon Tattoo", "Stieg Larsson", "A cold case with a brilliant, furious heroine. It includes sexual violence.", "Lisbeth Salander, the hacker, is who everyone remembers."],
          ["The Da Vinci Code", "Dan Brown", "Short chapters built to keep you up.", "A symbologist chases a church secret through Paris and London."],
          ["Rebecca", "Daphne du Maurier", "All atmosphere, and a perfect opening line.", "A new wife lives in the shadow of the first one, at a house called Manderley."],
          ["The Hound of the Baskervilles", "Arthur Conan Doyle", "The best place to start with Sherlock Holmes.", "A family curse, a foggy moor and a very large dog."],
          ["The Thursday Murder Club", "Richard Osman", "Warm, funny and surprisingly sharp.", "Four retirees solve cold cases, then get a fresh one."]
        ]
      },
      {
        name: "Other worlds",
        items: [
          ["Project Hail Mary", "Andy Weir", "Problem-solving in space, with a lot of heart.", "A science teacher wakes up alone on a spaceship and has to save Earth."],
          ["The Hobbit", "J.R.R. Tolkien", "A cozy way into Middle-earth.", "Bilbo leaves home, meets a dragon and finds a certain ring."],
          ["Dune", "Frank Herbert", "Politics, religion and giant sandworms.", "Whoever controls the spice controls everything. It's also a warning about heroes."],
          ["The Handmaid's Tale", "Margaret Atwood", "Frightening because it feels possible. It includes sexual violence.", "The red cloaks and white bonnets have become a protest symbol."],
          ["The Hitchhiker's Guide to the Galaxy", "Douglas Adams", "Very silly, very smart.", "The answer to everything is 42. Always know where your towel is."],
          ["Fahrenheit 451", "Ray Bradbury", "Short, fast and about books themselves.", "Firemen who burn books, and one who starts reading them."],
          ["Station Eleven", "Emily St. John Mandel", "The end of the world, told gently.", "After a pandemic, a troupe of actors keeps Shakespeare going."]
        ]
      },
      {
        name: "True stories",
        items: [
          ["Born a Crime", "Trevor Noah", "Funny and moving, and even better on audio.", "Growing up mixed-race under apartheid, when his parents' relationship was illegal."],
          ["The Diary of a Young Girl", "Anne Frank", "A sharp, funny teenager you won't forget.", "Written in hiding from the Nazis in Amsterdam. She did not survive the war."],
          ["Educated", "Tara Westover", "Nearly impossible to put down. It describes family abuse.", "Raised by survivalists with no schooling, she ends up with a PhD."],
          ["Into Thin Air", "Jon Krakauer", "You'll feel cold reading it.", "A firsthand account of the 1996 Everest disaster."],
          ["Sapiens", "Yuval Noah Harari", "All of human history in one confident sweep.", "The big idea: humans rule because we believe in shared stories, like money."],
          ["Just Kids", "Patti Smith", "Two broke artists in New York.", "Smith and Robert Mapplethorpe, before either was famous."],
          ["Kitchen Confidential", "Anthony Bourdain", "What really goes on behind the pass.", "The book that made Bourdain famous. It's why some people skip fish on Mondays."]
        ]
      }
    ]
  }
];

// Step one of Food. [name, what to use instead if they can't have it, tags]
const STAPLES = [
  { name: "Fridge", items: [["Butter", "Coconut oil", "dairy"], ["Eggs", "Canned coconut milk", "eggs"], ["Milk", "A plant milk that suits you", "dairy"]] },
  { name: "Fresh", items: [["Onions", "", ""], ["Garlic", "", ""], ["Lemons", "", ""]] },
  { name: "Cupboard", items: [["Rice", "", ""], ["Pasta", "Rice noodles", "gluten"], ["Flour", "Cornstarch", "gluten"]] },
  { name: "Jars and cans", items: [["Canned tomatoes", "", ""], ["Dijon mustard", "", ""], ["Soy sauce", "Coconut aminos", "soy gluten"]] },
  { name: "Seasoning", items: [["Olive oil", "", ""], ["Salt and pepper", "", ""], ["Vinegar", "", ""]] }
];
