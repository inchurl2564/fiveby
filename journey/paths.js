// The other seven traits, all the way down. Where each one starts comes from simple/picks.js;
// this file holds what those starts lead to. Curious is written out in full in curious.js.
//
// For each part of life:
//   next:  two ways on from each of the three starts
//   not:   which start to offer instead, for each of the three reasons in REASONS
//   habit, yours, pass: two choices for each of the last three steps
const D = (q, t, why, how, time, more) => [q, { t, why, how, time, ...more }]; // something to do
const F = (q, t, why, by = "") => [q, { t, by, why, how: "Give it 20 minutes. Check your library and the free streaming services first.", time: "An evening" }]; // a film
const M = (q, t, by, song, why) => [q, { t, by, song, why, how: `Start with one song: “${song}.” If you like it, let the rest play.`, time: "One song" }]; // an album
const B = (q, t, by, why, mid = "What’s stayed with you so far?") => [q, { t, by, why, mid, how: "Your library probably has it, and often the audiobook too.", time: "A week or two", slow: 1 }]; // a book

const JOURNEYS = {
  warm: {
    own: { t: "Your next welcome", row: "Your own ways", field: "Who could use some looking after?", stay: "Do it soon, and keep it small. They’ll remember it anyway." },
    cook: { time: ["1 hour", "45 minutes", "An hour and a half"], not: "102 120 102",
      next: [[
        D("What else could it become?", "Shakshuka", "Your sauce, some eggs, and everyone dipping bread in one pan.", "Simmer the sauce with cumin and chili. Make small wells, crack in eggs, and cover until they’re set.", "20 minutes"),
        D("Whose sauce is the best one?", "Someone else’s version", "Every family has a sauce, and most would love to be asked.", "Ask a relative or neighbor how they make theirs. Write it down as they say it.", "An afternoon")], [
        D("How do other people make it?", "Dal", "The same idea, and one of the world’s great comforts.", "Simmer red lentils with turmeric until soft. Fry cumin seeds and garlic in oil and pour it over the top.", "40 minutes"),
        D("Who could use a pot of this?", "A jar for a neighbor", "Soup travels well, and it’s an easy way to knock on a door.", "Let it cool, fill a clean jar, and add a note about how to warm it up.", "10 minutes")], [
        D("What do I do with the bones?", "Your own chicken stock", "Tomorrow’s soup, from what’s left of tonight.", "Cover the bones with water, add an onion and a carrot, and simmer gently for two or three hours. Strain and chill.", "3 hours, mostly waiting"),
        D("What if someone doesn’t eat meat?", "A whole roasted cauliflower", "Everyone deserves something worth carrying to the table.", "Rub it with oil, salt and paprika. Roast covered at 400°F for 30 minutes, then uncovered until it’s dark and tender.", "1 hour")]],
      habit: [["Always make one extra portion", "Somebody nearby would be glad of it.", "Freeze it if nobody turns up."], ["Ask what people can’t eat, before they tell you", "It’s a small question that says “I was thinking about you.”", "Keep a note on your phone so you only ask once."]],
      yours: [["The dish people come over for", "The one they hope you’re making.", "What is it?"], ["A standing invitation", "Same night, same pot, whoever’s around.", "What do you call it?"]],
      pass: [["Write out the recipe for someone", "By hand, with the mistakes left in."], ["Cook with someone who’s just moved out", "Let them do it. You keep them company."]] },
    wear: { not: "120 210 120",
      next: [[
        D("How do I keep it soft?", "Wash it by hand", "Ten minutes now, and years more of it.", "Cool water and a little gentle soap. Press the water out in a towel and dry it flat.", "10 minutes"),
        D("Why is this one so comfortable?", "Find out what it’s made of", "Once you know, you’ll spot the next one across a shop.", "Check the label, then feel five others and guess before you look.", "15 minutes")], [
        D("Could I make one?", "Knit one small square", "You’ll never look at a sweater the same way.", "Your library, a yarn shop or a video can show you. It’ll be crooked. Good.", "An evening"),
        D("Who wears one best?", "Ask someone older about theirs", "Cardigans tend to come with stories.", "Ask how long they’ve had it, and who gave it to them.", "A conversation")], [
        D("What goes under it?", "One shirt, three ways", "Open, buttoned, or over your shoulders.", "Wear it a different way three days running.", "Three ordinary days"),
        D("Can it take a beating?", "Mend a button", "Clothes for helping people should survive it.", "Needle, thread, five minutes. Loop it six times and knot it.", "10 minutes")]],
      habit: [["Keep a spare layer for guests", "Someone is always cold and too polite to say.", "A blanket on the chair counts."], ["Say the nice thing out loud", "If you like what someone’s wearing, tell them.", "Pick something they chose, not something they were born with."]],
      yours: [["The thing you always lend", "It smells like your house, and people like that.", "What is it?"], ["What you wear when people come over", "Comfortable enough that they relax too.", "What is it?"]],
      pass: [["Give something warm away", "A shelter or a coat drive will know who needs it."], ["Lend it, and don’t ask for it back", "It looks better on them anyway."]] },
    watch: { not: "102 120 120",
      next: [[
        F("What else did she write?", "You've Got Mail", "The same writer, Nora Ephron, and two people who can’t stand each other yet."),
        D("Are those couples on the sofa real?", "The couples between the scenes", "The stories came from real people. Actors told them.", "Look it up, then ask a couple you know how they met.", "15 minutes")], [
        F("How did he end up in London?", "Paddington", "How a family learned to make room for him.", "the first film"),
        F("Who else is this gentle?", "My Neighbor Totoro", "Two sisters, one new house and a very large friend.")], [
        F("Who told it before?", "Little Women", "The same house, a different sort of noise.", "the 1994 film"),
        F("What about another full house?", "Encanto", "What it costs to be the one who holds everybody together.")]],
      habit: [["Watch with someone, not just near them", "Phones in another room. Talk afterwards.", "Even once a week changes things."], ["Save someone a seat", "Each time you put on a film, ask one person along.", "They can say no. It still counts."]],
      yours: [["The film you put on for everybody", "It works on kids, grandparents and grumps.", "Which film?"], ["Your film night tradition", "The blanket, the snack, the argument about the ending.", "What do you call it?"]],
      pass: [["Show someone your favorite from childhood", "Then ask for theirs, and really watch it."], ["Host the people who’d be alone", "A holiday, a rainy Sunday, any excuse."]] },
    play: { not: "120 201 102",
      next: [[
        D("What were they going through?", "The story behind “Rumours”", "Nearly everybody in the band was breaking up with somebody else in it.", "Read about it, then play “Go Your Own Way” and picture the room.", "15 minutes"),
        M("Who else sings together like that?", "Fleet Foxes", "Fleet Foxes", "White Winter Hymnal", "Voices stacked up like firewood.")], [
        D("Who else sang her songs?", "The songs she wrote for other people", "You’ve known her work all your life.", "Look up who first sang “(You Make Me Feel Like) A Natural Woman” and “The Loco-Motion.”", "15 minutes"),
        M("Who else sounds like a good friend?", "Still Bill", "Bill Withers", "Lean on Me", "The kindest three words in music are the title.")], [
        M("What came before this?", "Talking Book", "Stevie Wonder", "You Are the Sunshine of My Life", "Four years earlier, and already glowing."),
        D("Who’s the baby on “Isn’t She Lovely”?", "The baby in the song", "It’s about a real little girl, his daughter Aisha.", "Look up her story, then listen again for the bath at the end.", "10 minutes")]],
      habit: [["Have something playing when people arrive", "Quiet enough to talk over.", "It fills the awkward first minute."], ["Ask each guest for one song", "Everybody hears a bit of home.", "No judging. Especially the odd ones."]],
      yours: [["Your dinner playlist", "It lasts as long as the evening does.", "What’s it called?"], ["The song people connect with you", "It comes on, and they think of your kitchen.", "Which song?"]],
      pass: [["Make a playlist for someone’s hard week", "Send it with no advice attached."], ["Sing with someone", "In the car, at the sink, badly."]] },
    read: { mid: ["Who have you misjudged so far?", "Who’s the Ove on your street?", "Halfway through? Say who you think did it."], not: "210 102 120",
      next: [[
        B("What else did she write?", "Persuasion", "Jane Austen", "A quieter one, about second chances.", "Who would you give a second chance?"),
        F("Which film gets it right?", "Pride & Prejudice", "Muddy hems, loud sisters and one very good hand.", "the 2005 film")], [
        B("What else did he write?", "Anxious People", "Fredrik Backman", "A bank robber, a flat viewing and a lot of forgiveness.", "Who’s turned out kinder than you thought?"),
        D("Who’s the Ove near me?", "Knock on one door", "The grumpy ones are often just alone.", "Bring something small, or ask to borrow something. People like to help.", "Ten minutes")], [
        B("What do they get into next?", "The Man Who Died Twice", "Richard Osman", "The same four friends, in deeper trouble.", "Say who you think did it."),
        D("Who are my Thursday people?", "Start a very small club", "Two people is enough. So is a bad excuse.", "Pick a day, a drink and one thing to talk about.", "One message")]],
      habit: [["Read to someone", "A page, a recipe, a silly headline.", "It’s not just for children."], ["Lend it as soon as you finish", "A book on a shelf isn’t talking to anyone.", "Say who it made you think of."]],
      yours: [["The shelf people can borrow from", "No list, no due dates.", "What’s the first book on it?"], ["The book you give people", "You’ve bought it more than once.", "Which book?"]],
      pass: [["Leave one for a stranger", "A little free library, a café, a waiting room."], ["Read to someone who can’t", "Ask at a hospital, a school or a care home."]] }
  },

  adventurous: {
    own: { t: "Your next adventure", row: "Your own adventures", field: "Where to next?", stay: "Take the first small step this week, before you feel ready." },
    cook: { time: ["30 minutes", "40 minutes", "20 minutes"], not: "201 021 012",
      next: [[
        D("What do the spices do on their own?", "Toast and grind your own", "The smell alone is worth it.", "Warm cumin and coriander seeds in a dry pan until they smell great, then crush them. Make the curry again.", "40 minutes"),
        D("What’s a curry somewhere else?", "Thai green curry", "Same word, entirely different trip.", "Fry a spoon or two of green curry paste, add coconut milk and vegetables, and simmer until tender. Finish with lime.", "30 minutes")], [
        D("How hot can I go?", "Three chiles, side by side", "They’re not just hotter. They taste different.", "Buy three kinds. Taste a sliver of each, mildest first, with yogurt or bread nearby. Wash your hands.", "15 minutes"),
        D("Could I make the tortillas?", "Corn tortillas", "Two ingredients and a hot pan.", "Mix masa harina with warm water until it feels like soft clay. Press thin, then cook in a dry pan about a minute a side.", "45 minutes")], [
        D("Can I make the kimchi?", "Quick cucumber kimchi", "All the punch, none of the waiting.", "Salt sliced cucumbers for 20 minutes and drain. Toss with Korean chili flakes, garlic, scallion and a little sugar.", "30 minutes"),
        D("What else does that shop sell?", "One aisle you’ve never walked down", "Every city has a grocery that feels like a trip abroad.", "Go to one, and buy three things you can’t explain.", "An hour")]],
      habit: [["Cook somewhere new each month", "Point at a map if you have to.", "One dish is enough."], ["Order the one you don’t recognize", "The safe choice will still be there next time.", "Ask how to eat it. People love that question."]],
      yours: [["Your farthest dish", "The one you never thought you’d cook at home.", "What is it?"], ["A dish with no recipe", "Three places you love, on one plate.", "What do you call it?"]],
      pass: [["Host a night from somewhere else", "One country, everyone brings something."], ["Take someone to a place you found", "Order for the table."]] },
    wear: { not: "120 210 210",
      next: [[
        D("Where will they take me?", "Walk somewhere you’ve never been", "It can be six streets away.", "Pick a direction and go for an hour. No map until you’re lost.", "An hour or two"),
        D("How long can they last?", "Look after the leather", "Good boots outlast the trips.", "Brush off the dirt, rub in conditioner, and leave them overnight.", "20 minutes")], [
        D("What goes with it?", "Wear it with its opposite", "Look at a color wheel. Then be brave.", "Blue with orange, green with pink. Keep one of them small.", "One day"),
        D("What else have I ruled out?", "Try on three things you’d never pick", "You don’t have to buy them. You do have to look.", "Let a friend choose one.", "An hour")], [
        D("How do I make it mine?", "Add one patch or pin", "A jacket should pick things up along the way.", "Something from a place you’ve really been.", "20 minutes"),
        D("What was it made for?", "Denim’s first job", "It was built for people doing hard, dirty work.", "Look up who first wore it, and why it has those rivets.", "15 minutes")]],
      habit: [["Wear the thing you’re saving", "Today is a good enough occasion.", "Start with whatever’s at the back."], ["Try one odd thing on every time", "Most won’t work. One will.", "The rack nobody’s at is the best one."]],
      yours: [["Your travel uniform", "You could leave in ten minutes.", "What’s the one thing it needs?"], ["The thing you brought back", "From somewhere, with a story attached.", "What is it?"]],
      pass: [["Swap something with a friend", "Wear each other’s for a week."], ["Dare someone into a color", "Lend them yours for the day."]] },
    watch: { not: "210 021 102",
      next: [[
        F("Where did heroes like this come from?", "The Adventures of Robin Hood", "Leaping, laughing and swinging from things.", "the 1938 film"),
        F("Who else goes looking for trouble?", "Romancing the Stone", "A novelist gets the adventure she’s been writing.")], [
        F("What else did they make?", "Swiss Army Man", "The same two directors, and somehow stranger."),
        F("What was that alley scene?", "In the Mood for Love", "That look was borrowed, with love, from here.")], [
        D("Did they really do that?", "How they did the stunts", "Far more of it is real than you’d think.", "Watch the behind-the-scenes footage, then the pole scene again.", "20 minutes"),
        F("Where had Max been?", "Mad Max 2: The Road Warrior", "The older chase that this one grew out of.")]],
      habit: [["Let someone else choose", "No veto. That’s the adventure.", "Take turns."], ["See something you know nothing about", "No trailer, no reviews.", "Pick by the poster."]],
      yours: [["Your kind of wild", "The sort of film nobody else you know has seen.", "What kind?"], ["The place a film made you want to go", "Now you have to.", "Where?"]],
      pass: [["Take someone in blind", "Tell them only the start time."], ["Trade picks", "Theirs tonight, yours next week."]] },
    play: { not: "210 201 120",
      next: [[
        M("What were they like before?", "ATLiens", "OutKast", "Elevators (Me & You)", "Two kids from Atlanta, already in space."),
        M("Who went even further out?", "The ArchAndroid", "Janelle Monáe", "Tightrope", "An android love story with every style of music in it.")], [
        D("Where was it recorded?", "Follow the record on a map", "She took the studio with her.", "Look up where “Kala” was made, and mark each place.", "15 minutes"),
        M("Who else mixes everything?", "Clandestino", "Manu Chao", "Clandestino", "Several languages and one long journey.")], [
        M("Who are those singers?", "Shaka Zulu", "Ladysmith Black Mambazo", "Hello My Baby", "The South African choir behind that sound, on their own."),
        D("Why were people upset?", "The argument about “Graceland”", "South Africa was under a cultural boycott. Not everybody forgave him.", "Read both sides, and decide what you think.", "20 minutes")]],
      habit: [["Play a country you’ve never heard", "Search its name and the word “classics.”", "Let the third song decide."], ["Go hear someone you’ve never heard of", "A bar, a park, a church, a basement.", "Stay for at least three songs."]],
      yours: [["Your own discovery", "You heard them before your friends did.", "Who is it?"], ["The soundtrack to a trip", "One you’ve taken, or one you will.", "What’s it called?"]],
      pass: [["Bring someone to a show", "Somebody neither of you knows."], ["Send one song from far away", "Say where it’s from, and nothing else."]] },
    read: { mid: ["Would you have opened the door?", "Which of his schemes would you have tried?", "Would you have turned back?"], not: "120 120 102",
      next: [[
        B("Where does the road go next?", "The Fellowship of the Ring", "J.R.R. Tolkien", "Bigger, darker, and it starts with a birthday party.", "Who would you want walking next to you?"),
        D("Where did he get those names?", "The dwarves’ real names", "He took most of them from an Old Norse poem.", "Look up the “Völuspá” and find Thorin.", "15 minutes")], [
        B("Who else grew up between worlds?", "Persepolis", "Marjane Satrapi", "A girl, a revolution and a denim jacket, in comics.", "What did she get away with?"),
        D("How did he learn all those languages?", "Learn ten words", "He used language to cross lines. So can you.", "Pick a language somebody near you speaks, and try them out.", "20 minutes")], [
        B("Who tells it differently?", "The Climb", "Anatoli Boukreev and G. Weston DeWalt", "Another man on the same mountain, on the same day.", "Whose version do you believe?"),
        B("What makes someone go alone?", "Into the Wild", "Jon Krakauer", "A young man walks into Alaska. People still argue about him.", "Brave, foolish or both?")]],
      habit: [["Read your way somewhere", "One book from each place you’re curious about.", "Start with a writer who lives there."], ["Pick by the cover", "They told you not to.", "Give it thirty pages."]],
      yours: [["The place you’ve read your way into", "You know its streets, and you’ve never been.", "Where?"], ["Your real list", "Not someday. The one with a date on it.", "What’s first on it?"]],
      pass: [["Give someone a book and a map", "Circle one place."], ["Tell the story of the time it went wrong", "Those are the ones people want."]] }
  },

  calm: {
    own: { t: "Your next slow thing", row: "Your own pace", field: "What deserves more of your time?", stay: "Give it a regular place in your week, and guard it." },
    cook: { time: ["45 minutes", "10 minutes", "20 minutes"], not: "120 201 021",
      next: [[
        D("What else gets better with time?", "Slow onions", "Forty-five minutes, and they turn to jam.", "Slice four onions. Cook them in oil and a pinch of salt over low heat, stirring now and then, until deep brown.", "1 hour"),
        D("What goes on top?", "Carrots with yogurt and herbs", "Warm, cold, sweet, sharp.", "Spoon thick yogurt onto a plate, pile on the carrots, and add lemon and any soft herb.", "10 minutes more")], [
        D("How are the misos different?", "White and red, side by side", "One is gentle, and one has been waiting longer.", "Stir a little of each into two cups of warm water. Sip slowly.", "10 minutes"),
        D("What else is this quiet?", "One pot of tea, done properly", "Loose leaves, warm pot, no phone.", "Let it steep, and do nothing until it’s ready.", "10 minutes")], [
        D("What else can simmer like this?", "Congee", "Rice that has let go of everything.", "One cup of rice to about nine of water or stock. Simmer low for an hour and a half, stirring sometimes. Top with ginger and scallion.", "An hour and a half"),
        D("What if mornings are the problem?", "Oats that make themselves", "Five minutes tonight, a slower morning tomorrow.", "Equal parts oats and milk in a jar, with fruit. Leave it in the fridge overnight.", "5 minutes")]],
      habit: [["Chop without hurrying", "It’s ten minutes either way. It just feels different.", "Put the board where there’s light."], ["Eat one meal with nothing else on", "No screen, no podcast. Just lunch.", "Notice when you’re full."]],
      yours: [["Your slow Sunday pot", "It’s on the stove, and nobody’s rushing it.", "What’s in it?"], ["Your ten-minute ritual", "The thing you’d miss if you skipped it.", "What is it?"]],
      pass: [["Make someone breakfast, slowly", "Let them sleep in first."], ["Do a dull job together", "Shell peas, fold dumplings, peel apples. Talk or don’t."]] },
    wear: { not: "210 120 210",
      next: [[
        D("What else pulls and pinches?", "Let one uncomfortable thing go", "You’ve been putting up with it for years.", "Find the piece you always take off first. Give it away.", "10 minutes"),
        D("Why do these fit?", "Measure your favorite pair", "Four numbers, and no more guessing in shops.", "Lay them flat. Note the waist, rise, thigh and length.", "10 minutes")], [
        D("What else can I stop ironing?", "Air-dry everything for a week", "Fewer chores, softer shirts.", "Shake each piece out hard, hang it up, and leave it alone.", "A week"),
        D("What is linen, anyway?", "From blue flowers to a shirt", "It starts as a field of flax.", "Watch how flax is turned into thread. It’s very soothing.", "15 minutes")], [
        D("Could I get by with less?", "Five things for five days", "Fewer choices, quieter mornings.", "Pick five pieces that all go together, and wear only those.", "Five days"),
        D("How do I make it last?", "Wash it cold, hang it up", "Heat is what ruins them.", "Turn it inside out, use cold water, and skip the dryer.", "One wash")]],
      habit: [["Choose tomorrow’s clothes tonight", "One less thing to decide while half asleep.", "Hang them where you’ll see them."], ["One in, one out", "The closet stays the same size, and so does the noise.", "Give it away the same day."]],
      yours: [["Your uniform", "You feel like yourself, and you didn’t have to think.", "What is it?"], ["What you change into at home", "The sign that the day is done.", "What is it?"]],
      pass: [["Pass on what you don’t wear", "Someone’s been looking for exactly that."], ["Help someone clear one drawer", "Just one. Then have tea."]] },
    watch: { not: "102 120 210",
      next: [[
        F("Where did that mood come from?", "The Long Goodbye", "Another drifting, rumpled hero in Los Angeles, twenty-five years earlier.", "the 1973 film"),
        F("Who else refuses to rush?", "The Straight Story", "A man crosses Iowa on a lawn mower to see his brother.")], [
        F("What else did he make?", "Kiki's Delivery Service", "A young witch gets tired, and it’s all right."),
        D("Is that forest real?", "Totoro’s forest", "Part of the place that inspired it has been protected.", "Look up the Sayama Hills, near Tokyo. Then find the oldest tree near you.", "15 minutes, and a walk")], [
        D("Could I write one of those?", "One small poem", "His are about matches and pie.", "Write down one ordinary thing you saw today. Six lines. No rhymes needed.", "10 minutes"),
        F("Who else finds a lot in a little?", "Perfect Days", "A man cleans toilets in Tokyo, and loves the light in the trees.")]],
      habit: [["One film, no phone", "Let yourself be a little bored. It passes.", "Leave it in another room."], ["Stay through the credits", "Sit with it before you say anything.", "See who did the music."]],
      yours: [["Your rainy-day film", "You know every scene, and that’s the point.", "Which film?"], ["Your place to sit and watch", "A bench, a window, a porch. No screen.", "Where?"]],
      pass: [["Watch something quiet with someone", "Let the silence be fine."], ["Take someone to your bench", "You don’t have to explain it."]] },
    play: { not: "120 102 120",
      next: [[
        M("Who’s that on piano?", "Waltz for Debby", "Bill Evans Trio", "My Foolish Heart", "He plays on most of “Kind of Blue.” Here you can hear the glasses clink."),
        D("How did they make it sound so easy?", "Two days in 1959", "That’s all the time it took to record.", "Read how little they’d been told beforehand, then listen again.", "15 minutes")], [
        M("Who sang like this before her?", "Ella and Louis", "Ella Fitzgerald and Louis Armstrong", "Cheek to Cheek", "Two friends with nowhere else to be."),
        M("What else lowers the lights?", "Moon Safari", "Air", "La femme d'argent", "Seven slow minutes to start, and no hurry after that.")], [
        M("What did he make before?", "Bryter Layter", "Nick Drake", "Northern Sky", "A little warmer, with company."),
        D("What’s underneath the music?", "Ten minutes of nothing playing", "It’s never really silent.", "Sit somewhere and count the sounds. Start with the nearest.", "10 minutes")]],
      habit: [["Listen to one album sitting down", "No dishes, no scrolling.", "The first two songs are the hard part."], ["Turn it off in the car sometimes", "You’ll think of something.", "Try the last ten minutes home."]],
      yours: [["Your end-of-the-day album", "By the second song your shoulders drop.", "Which one?"], ["The sound that settles you", "Rain, a fan, a certain voice.", "What is it?"]],
      pass: [["Send someone a quiet song", "Late, with no message."], ["Listen to a whole side with someone", "Nobody talks until it’s over."]] },
    read: { mid: ["What would you tell the robot you need?", "What would you go looking for?", "Read one page out loud. Hear it?"], not: "201 201 210",
      next: [[
        B("Where do they go next?", "A Prayer for the Crown-Shy", "Becky Chambers", "The monk and the robot, back on the road.", "What do you have enough of?"),
        D("What do I need?", "Answer the robot’s question", "It asks everyone what they need. Most people don’t know.", "Write your answer down. Look at it again next month.", "10 minutes")], [
        B("Who walked this path before?", "Siddhartha", "Hermann Hesse", "A man looks everywhere, then sits by a river.", "What has he had to unlearn?"),
        D("What would I go looking for?", "One line about what matters", "Not a plan. Just a line.", "Write it, fold it up, and keep it somewhere you’ll find by accident.", "10 minutes")], [
        B("Who else learned from the sea?", "Gift from the Sea", "Anne Morrow Lindbergh", "A short stay by the ocean, and what the shells told her.", "Which shell is yours?"),
        D("How does he say so much with so little?", "One page, out loud", "You can hear what he left out.", "Pick any page. Read it slowly, twice.", "10 minutes")]],
      habit: [["Ten pages before the phone", "Morning or night. Not both, unless you like.", "Leave the book on top of the phone."], ["One poem, most days", "They’re short on purpose.", "Read it twice before you decide."]],
      yours: [["Your reading spot", "A chair, a step, a corner of the bus.", "Where is it?"], ["The one you go back to", "It’s the same, and you’re not.", "Which book?"]],
      pass: [["Read next to someone", "Two books, one sofa, no talking."], ["Give someone a small book", "Small enough for a coat pocket."]] }
  },

  determined: {
    own: { t: "Your next goal", row: "Your own goals", field: "What are you working toward now?", stay: "Do a little of it on the days you don’t want to." },
    cook: { time: ["Overnight, then an hour", "Overnight, then two hours", "An hour and a half"], not: "210 210 120",
      next: [[
        D("What if I change one thing?", "The second loaf", "Bakers learn by making the same bread again.", "A longer rest, a different flour or a hotter oven. Change only one, and write it down.", "Overnight, then an hour"),
        D("How far does this go?", "A sourdough starter", "Flour, water, and showing up every day.", "Mix equal weights of flour and water. Each day, throw out half and feed it again. In a week or two it should be doubling.", "A week or two", { slow: 1, mid: "Did you feed it today? What does it smell like?" })], [
        D("What do I do with a whole pot?", "Three dinners from one pot", "Sunday’s patience pays all week.", "Beans on toast, beans in soup, beans mashed into tacos.", "Three evenings"),
        D("Which bean is next?", "A bean you’ve never cooked", "There are hundreds. Most cost next to nothing.", "Soak, boil hard for 10 minutes, then simmer until creamy. Compare it with the last one.", "Overnight, then two hours")], [
        D("How do I get more depth?", "Whole dried chiles", "This is the step that changes it.", "Toast them for a few seconds, soak in hot water for 20 minutes, blend, and use in place of chili powder.", "40 minutes more"),
        D("Is it as good as it could be?", "Version two", "The first one was only practice.", "Ask someone honest what’s missing. Fix that one thing.", "An hour and a half")]],
      habit: [["Cook the same dish until it’s right", "Three times teaches you more than three recipes.", "Keep notes on the back of the recipe."], ["Cook on the night you don’t feel like it", "Eggs count. Toast counts.", "It’s the showing up that sticks."]],
      yours: [["The dish that beat you at first", "And doesn’t any more.", "Which dish?"], ["Your recipe, version ten", "Covered in crossings-out.", "What is it?"]],
      pass: [["Show someone your failures", "The flat loaves, the burnt pot. Then the good one."], ["Feed someone who’s working hard", "Exams, a new baby, a double shift."]] },
    wear: { not: "102 201 021",
      next: [[
        D("How long can I keep them going?", "Patch them from the inside", "Stronger than before, and nobody has to know.", "Pin a scrap of denim behind the thin spot, and stitch back and forth in lines.", "An hour"),
        D("What do the faded parts say?", "Read the wear", "Knees, pockets, hems. It’s a record of what you do.", "Compare them with an old photo of you in them.", "10 minutes")], [
        D("How do they do that?", "Ask the cobbler", "Most are glad somebody’s interested.", "Ask what wears out first, and what’s worth saving.", "10 minutes"),
        D("Could I do some of it myself?", "Clean, condition, polish", "Half the job of repair is not needing one.", "Take out the laces, wipe, condition, wait, polish, brush.", "30 minutes")], [
        D("What does a tailor see?", "Ask what they’d change", "You’ll learn more in five minutes than in a year of mirrors.", "Bring the blazer. You don’t have to pay for all of it today.", "15 minutes"),
        D("When do I wear it?", "Wear it on a hard day", "Not the big day. The one before it.", "Notice how you stand.", "One day")]],
      habit: [["Get dressed for the day you want", "Even when nobody’s going to see it.", "Shoes help."], ["Fix it the week it breaks", "A button this week, or a lost shirt by spring.", "Keep the needle where you’ll see it."]],
      yours: [["What you’ve worn through everything", "It was there for the hard parts.", "What is it?"], ["What you wear when it counts", "You put it on, and you’re ready.", "What is it?"]],
      pass: [["Lend your interview outfit", "Tell them it’s lucky. It is now."], ["Teach someone to sew on a button", "It takes five minutes and lasts for life."]] },
    watch: { not: "120 120 210",
      next: [[
        D("Where did the story come from?", "Rita Hayworth and Shawshank Redemption", "The original story is by Stephen King, and it isn’t horror.", "It’s in a collection called Different Seasons.", "An evening or two", { by: "Stephen King" }),
        F("Did anyone really do that?", "Escape from Alcatraz", "Based on a real escape. Nobody’s sure how it ended.")], [
        F("Did anything like this happen?", "Apollo 13", "Real people, a real explosion, and a lot of tape."),
        D("Could I grow a potato?", "Grow one potato", "You have better soil than he did.", "Plant a sprouting potato in a deep pot. Water it, and cover the stem with soil as it climbs.", "Three months or so", { slow: 1, mid: "How tall is it now?" })], [
        F("What happens to Apollo’s son?", "Creed", "The next generation, with the same stairs."),
        D("How did it ever get made?", "The story behind Rocky", "He was nearly broke, and wouldn’t sell the script unless he could star.", "Read about it, then watch the steps scene again.", "15 minutes")]],
      habit: [["Find the moment they nearly quit", "Every good story has one.", "Ask what got them moving again."], ["Finish the hard one", "Slow, subtitled or three hours long. Split it over two nights.", "Unless you truly hate it. Then stop."]],
      yours: [["The film that keeps you going", "You’ve used it more than once.", "Which film?"], ["A real person you’ve followed", "You know what they went through.", "Who?"]],
      pass: [["Watch it with someone who’s struggling", "Don’t make a speech afterwards."], ["Tell someone about when you nearly quit", "They think it was easy for you."]] },
    play: { not: "120 120 210",
      next: [[
        D("How long did that song take?", "Six months on one song", "He worked on “Born to Run” until it was right.", "Read about it, then listen for how many instruments are in there.", "15 minutes"),
        M("What about when he got quiet?", "Nebraska", "Bruce Springsteen", "Atlantic City", "Recorded alone at home on a cheap machine, and he left it that way.")], [
        M("Whose shoulders is she on?", "I Never Loved a Man the Way I Love You", "Aretha Franklin", "Respect", "She took someone else’s song and made it a demand."),
        D("Is there more to it than songs?", "The film that goes with it", "The songs were only half the story.", "“Lemonade” was made as a film too. Watch it in order.", "About an hour")], [
        M("What was she doing before?", "The Score", "Fugees", "Ready or Not", "She was 20, and already the best thing in the room."),
        M("Who carried it on?", "A Seat at the Table", "Solange", "Cranes in the Sky", "Tired, proud and completely clear.")]],
      habit: [["Keep one song for the last mile", "Only play it when you need it.", "It wears out if you cheat."], ["Learn one song all the way through", "Words, chords or just the rhythm.", "A bit every day beats an hour on Sunday."]],
      yours: [["Your song for hard days", "It has a perfect record so far.", "Which song?"], ["The thing you’re learning to play", "Or sing, or drum on the table.", "What is it?"]],
      pass: [["Send someone their fight song", "The morning of. Not the night before."], ["Play what you’ve learned for someone", "Mistakes and all."]] },
    read: { mid: ["What would you try next, if you were stuck up there?", "What did she have to give up?", "What would yours be called?"], not: "021 201 210",
      next: [[
        B("What else did he write?", "The Martian", "Andy Weir", "One man, one planet and a lot of potatoes.", "What would you miss most?"),
        B("Who really went through this?", "Endurance", "Alfred Lansing", "Shackleton’s ship is crushed by ice. Then it gets hard.", "At what point would you have given up?")], [
        B("Who else taught himself?", "Narrative of the Life of Frederick Douglass", "Frederick Douglass", "He learned to read when it was forbidden, and it set him free.", "How did he get people to teach him?"),
        D("What did nobody teach me?", "Pick one gap", "Fractions, wine, taxes, the Civil War. Everyone has one.", "Find one free lesson, and do only the first one.", "Half an hour")], [
        B("Who told it before her?", "I Know Why the Caged Bird Sings", "Maya Angelou", "A girl stops speaking, then finds her voice. Parts of it are painful.", "Who helped her?"),
        D("How did they do it?", "Ask someone how they got here", "The real version, not the speech.", "Pick someone older whom you admire. Ask what almost stopped them.", "A conversation")]],
      habit: [["Ten pages, even on bad days", "That’s about a book a month.", "Bad days are the ones that count."], ["Keep a list of what you’ve finished", "Books, projects, hard conversations.", "Look at it when you feel stuck."]],
      yours: [["What you’re teaching yourself", "Nobody assigned it.", "What is it?"], ["The one that took you several tries", "You got there.", "Which book?"]],
      pass: [["Help someone learn something", "An hour a week is plenty."], ["Thank someone who didn’t give up on you", "In writing. They’ll keep it."]] }
  },

  romantic: {
    own: { t: "Your next gesture", row: "Your own gestures", field: "What would mean a lot to someone?", stay: "It doesn’t have to be big. It has to be about them." },
    cook: { time: ["40 minutes", "30 minutes", "20 minutes"], not: "120 120 102",
      next: [[
        D("What makes it feel special?", "Set the table properly", "Same food, different evening.", "Cloth or no cloth, two real glasses, low light, phones away.", "10 minutes"),
        D("What would it be in spring?", "Lemon and pea risotto", "Brighter, greener, just as slow.", "Make it the same way. Stir in peas for the last few minutes and finish with lemon.", "40 minutes")], [
        D("What else can chocolate do?", "Chocolate mousse", "It looks like you trained in Paris.", "Melt 4 ounces of dark chocolate and let it cool a little. Fold in a cup of cream, softly whipped. Chill for two hours.", "20 minutes, plus chilling"),
        D("What’s perfect right now?", "One perfect piece of fruit", "A ripe peach needs nothing from you.", "Ask at the market what’s best today. Share it over the sink.", "Half an hour")], [
        D("What are its cousins?", "Carbonara", "Three more ingredients, same leap of faith.", "Off the heat, toss hot spaghetti with egg yolks, Pecorino, crisp pancetta and a splash of its water, until silky.", "25 minutes"),
        D("Could I make the pasta?", "Fresh pasta for two", "Flour on the counter, sleeves rolled up.", "Knead 200 grams of flour with two eggs for 10 minutes. Rest it 30, roll it thin, and cut.", "An hour and a half")]],
      habit: [["Learn how they take it", "Coffee, eggs, toast. Anyone you love.", "Then just hand it to them."], ["Light a candle on a Tuesday", "Nothing to celebrate. That’s what’s nice about it.", "Works for one, too."]],
      yours: [["The meal that means something", "First date, bad day, every birthday.", "What is it?"], ["What you make just for you", "You’re worth the good plate.", "What is it?"]],
      pass: [["Teach someone to cook for someone", "They’re nervous. You remember."], ["Cook for a couple you love", "Then clear up, and leave them the table."]] },
    wear: { not: "210 201 120",
      next: [[
        D("Why did that color work?", "Find your two best colors", "Somebody has probably told you already.", "Hold up everything you own in daylight. Keep the two that make your face wake up.", "20 minutes"),
        D("What does it feel like?", "Choose by touch", "People hug you. It matters.", "Go through a rack with your eyes shut.", "15 minutes")], [
        D("What am I actually smelling?", "Learn three notes", "Citrus fades first. Wood stays the night.", "Look up what’s in it, and see how it changes over an evening.", "One evening"),
        D("What brings someone back?", "Three smells you’ll never forget", "Sunscreen. An old car. Somebody’s kitchen.", "Write yours down, and who each one belongs to.", "10 minutes")], [
        D("What else shows I care?", "Press one shirt", "Someone will notice, even if they can’t say what.", "Collar, cuffs, sleeves, then the body. Slightly damp is easier.", "10 minutes"),
        D("Where should they go?", "Take them dancing", "A lesson, a wedding, the kitchen floor.", "You only need one step, done with conviction.", "An evening")]],
      habit: [["Dress up for an ordinary evening", "The good shirt, a walk, home again.", "Nobody needs a reason."], ["Notice, and say so", "New haircut, old earrings, that color.", "Be specific."]],
      yours: [["What you wear to be remembered", "They’ll describe you in it.", "What is it?"], ["Your keepsake", "Small, worn every day, and not for sale.", "What is it?"]],
      pass: [["Hand on a keepsake", "Tell them whose it was."], ["Help someone get ready", "Zip, collar, “you look great,” door."]] },
    watch: { not: "120 102 210",
      next: [[
        D("Who was really on board?", "One passenger’s story", "Over two thousand people, and each had a story.", "Pick one name from the passenger list and find out what happened.", "20 minutes"),
        F("Who else loved across a line?", "Roman Holiday", "A princess, a reporter and one day off.")], [
        F("Do they meet again?", "Before Sunset", "Nine years later, in Paris, with less time."),
        D("Could I talk like that?", "A walk with no destination", "With someone you like. Any kind of like.", "Leave the phones, turn whenever you feel like it, and ask better questions.", "An hour or two")], [
        F("What else did he make?", "Chungking Express", "Two lonely policemen, one snack bar, a lot of pineapple."),
        F("Who learned from it?", "Moonlight", "A boy grows up, hardly saying what he feels. Its director loves this film.")]],
      habit: [["Ask what they thought, then listen", "Not what happened. What it did to them.", "Count to three before you answer."], ["Go back to one you loved young", "See who you side with now.", "It may not be the lovers."]],
      yours: [["Your film", "Yours together, or yours alone.", "Which film?"], ["The scene you never got over", "You could describe the light.", "Which scene?"]],
      pass: [["Show someone your favorite love story", "Admit why."], ["Ask an older couple how they met", "Ask them separately, for fun."]] },
    play: { not: "120 201 210",
      next: [[
        M("What else could she do?", "Tell Mama", "Etta James", "I'd Rather Go Blind", "Heartbreak without one false note."),
        M("Who sings heartbreak like that now?", "Back to Black", "Amy Winehouse", "Love Is a Losing Game", "Old soul, new wounds.")], [
        M("What came later?", "Love Deluxe", "Sade", "No Ordinary Love", "Deeper water."),
        M("What’s even softer?", "Getz/Gilberto", "Stan Getz and João Gilberto", "Corcovado", "Quiet nights, a guitar, and barely a whisper.")], [
        M("Who else could melt a room?", "Let's Get It On", "Marvin Gaye", "Let's Get It On", "Four notes, and everybody knows."),
        M("Who sings about love like that now?", "Channel Orange", "Frank Ocean", "Thinkin Bout You", "First love, remembered a little too well.")]],
      habit: [["One slow dance a week", "Kitchen, socks, whoever’s there.", "Alone with a wooden spoon is allowed."], ["Send a song instead of a text", "It says it better.", "Don’t explain it."]],
      yours: [["Your song", "It comes on, and you both look up. Or you do.", "Which song?"], ["Your mixtape", "In an order that means something.", "What’s it called?"]],
      pass: [["Ask an older couple for their song", "Then play it for them."], ["Make a mixtape for someone starting out", "A new home, a new baby, a new love."]] },
    read: { mid: ["What aren’t they telling each other?", "Would you have stayed?", "Would you have waited?"], not: "012 012 120",
      next: [[
        B("What else did she write?", "Beautiful World, Where Are You", "Sally Rooney", "Four friends, long emails and the same big questions.", "Who’s being honest?"),
        D("What am I not saying?", "Say one thing you’ve been holding back", "They lost years to things left unsaid.", "Something kind, to someone who doesn’t know. One sentence will do.", "One minute, after a week of thinking")], [
        B("Is there another side to it?", "Wide Sargasso Sea", "Jean Rhys", "A later writer gives the story back to someone it left out. Finish Jane Eyre first.", "Whose side are you on now?"),
        B("What did her sister write?", "Wuthering Heights", "Emily Brontë", "Love as weather. Nobody behaves well.", "Is this love?")], [
        B("What else did he write?", "One Hundred Years of Solitude", "Gabriel García Márquez", "One family, one town, and it rains for years.", "Have you lost track of the names? Everyone does."),
        D("Does anyone still write letters?", "Write one by hand", "Slower than a message, and kept for longer.", "One page. Say what you remember, not what’s new.", "Half an hour")]],
      habit: [["Read a few lines aloud to someone", "Poetry, or anything that made you stop.", "Then leave it alone."], ["Write it down when someone says something lovely", "You’ll want it later.", "One notebook, just for that."]],
      yours: [["The line you know by heart", "It turns up when you need it.", "What’s it from?"], ["The letter you keep adding to", "To someone, or to yourself.", "Who’s it for?"]],
      pass: [["Give a book with a note inside", "Mark the page that’s for them."], ["Write to someone who isn’t expecting it", "An old friend, a teacher, an ex you’re glad you knew."]] }
  },

  classic: {
    own: { t: "Your next simple thing", row: "Your own standards", field: "What do you want to do really well?", stay: "Do it plainly, do it often, and leave out whatever doesn’t help." },
    cook: { time: ["10 minutes", "10 minutes", "15 minutes"], not: "012 210 021",
      next: [[
        D("What else is that jar good for?", "Warm potato salad", "The same dressing, a different dinner.", "Boil small potatoes, halve them hot, and pour on the dressing while they steam.", "25 minutes"),
        D("What else can I stop buying?", "Croutons from old bread", "Yesterday’s loaf, doing better than ever.", "Tear it up, toss with oil and salt, and bake at 375°F for about 12 minutes.", "15 minutes")], [
        D("What else is only eggs?", "Slow scrambled eggs", "Low heat, and more patience than you’d think.", "Stir constantly in butter over low heat. Take them off just before they look done.", "10 minutes"),
        D("Is it the pan or me?", "Look after one good pan", "A bit of both.", "Wash it while warm, dry it right away, and keep metal out of a nonstick one.", "5 minutes")], [
        D("What does the pasta water do?", "Make it with and without", "You’ll never pour it all away again.", "Half the pasta gets a splash of its water, half doesn’t. Toss hard, then taste.", "20 minutes"),
        D("What if I add just one thing?", "One addition, chosen well", "Anchovy, lemon or parsley. Not all three.", "Add it, taste, and ask if the dish needed it.", "15 minutes")]],
      habit: [["Taste before you serve", "Salt? Lemon? Nothing? Ask every time.", "Use a clean spoon, and be honest."], ["Keep one knife sharp", "It’s safer, faster and more pleasant.", "A few strokes on a steel, or a sharpening twice a year."]],
      yours: [["The dish you don’t need a recipe for", "Your hands just know.", "What is it?"], ["Your house dressing", "People ask what’s in it.", "What’s the secret?"]],
      pass: [["Teach someone an omelet", "Let them ruin two."], ["Write down your ten basics", "For someone with a first kitchen."]] },
    wear: { not: "210 210 120",
      next: [[
        D("How should it fit?", "Have one shirt taken in", "It’s the difference people see and can’t name.", "Ask a tailor to take in the sides. It’s one of the cheaper jobs they do.", "15 minutes"),
        D("How do I keep it crisp?", "Iron it properly", "Collar, cuffs, sleeves, body. Always that order.", "Do it while the shirt’s a little damp.", "10 minutes")], [
        D("How do I keep them good?", "Rest them a day", "Leather needs to dry between wears.", "Put in shoe trees or crumpled paper, and brush them before they go away.", "5 minutes"),
        D("Who wore them first?", "Where loafers came from", "Norway, by way of some very practical people.", "Look up the Aurland shoe.", "15 minutes")], [
        D("Why navy? Why those buttons?", "The story of the blazer", "Boats come into it.", "Look up where the word comes from. There’s more than one answer.", "15 minutes"),
        D("What else can it do?", "One blazer, three outfits", "Over a tee, over a shirt, over a sweater.", "Lay them out tonight, and wear them this month.", "15 minutes")]],
      habit: [["Hang it up when you take it off", "Thirty seconds that save an ironing.", "Good hangers help."], ["Try it on twice before you buy", "If you still want it next week, it’s real.", "Leave it, walk away, see."]],
      yours: [["Your signature basic", "You own three of them, and you’re not sorry.", "What is it?"], ["The outfit that never fails", "You could dress in the dark.", "What’s in it?"]],
      pass: [["Teach someone to iron a shirt", "Before they need to know."], ["Take someone to your tailor", "Introduce them by name."]] },
    watch: { not: "120 120 210",
      next: [[
        F("What happened to his father?", "The Godfather Part II", "Father and son, side by side, thirty years apart."),
        D("Why does that opening work?", "The first scene, again", "One face, one favor, and a whole world.", "Watch how long it takes before you see who he’s talking to.", "10 minutes")], [
        F("Where else is Bogart this good?", "The Maltese Falcon", "Everyone’s lying, and he’s enjoying it."),
        D("Did they know how it would end?", "How the ending got written", "The script was being finished as they filmed.", "Look up what the actors were told.", "15 minutes")], [
        F("What else did he direct?", "Network", "Television goes mad. It’s aged a little too well."),
        F("What else happens in one room?", "Rear Window", "A broken leg, a window and too much time.")]],
      habit: [["Watch one from before you were born", "They had to tell the story without the tricks.", "Black and white stops mattering in ten minutes."], ["Watch a great scene twice", "The second time, turn the sound off.", "See what the camera’s doing."]],
      yours: [["Your number one", "You’ve thought it through, and you’ll defend it.", "Which film?"], ["The director you really know", "You could spot one of theirs in a minute.", "Who?"]],
      pass: [["Show someone their first old film", "Pick a short, funny or tense one."], ["Settle it over dinner", "Everybody brings a top three. No phones."]] },
    play: { not: "210 201 210",
      next: [[
        M("Which one do people argue for?", "Revolver", "The Beatles", "Eleanor Rigby", "Many would put it first. See what you think."),
        D("How does side two fit together?", "Side two, without stopping", "Scraps of songs, stitched into one.", "Start at “You Never Give Me Your Money” and don’t touch anything.", "20 minutes")], [
        D("Why did the label not want it?", "The fight to release it", "The head of Motown wasn’t keen. Marvin Gaye held out.", "Read what happened, then play the first song again.", "15 minutes"),
        M("Who else was singing about those times?", "Curtis", "Curtis Mayfield", "Move On Up", "Hope, with horns.")], [
        M("What was Ella like on her own?", "Ella Fitzgerald Sings the Cole Porter Song Book", "Ella Fitzgerald", "Night and Day", "Every word clear, every note in place."),
        M("What was Louis like on his own?", "Louis Armstrong Plays W.C. Handy", "Louis Armstrong", "St. Louis Blues", "The horn speaks first.")]],
      habit: [["Start at track one", "Somebody chose that order.", "Let it finish before you pick again."], ["Trade one playlist for an album", "Once a week, somebody else’s whole idea.", "The skipped songs are often the good ones."]],
      yours: [["The album you know by heart", "Including the gaps between songs.", "Which one?"], ["The record you’d save", "The house is on fire. Quick.", "Which one?"]],
      pass: [["Give someone an album", "A real one, that they can hold."], ["Play it for someone younger", "Say nothing. Watch what they notice."]] },
    read: { mid: ["What’s been left unsaid?", "What does he really want?", "Who’s the bravest person so far?"], not: "012 012 210",
      next: [[
        B("What’s his big one?", "The Grapes of Wrath", "John Steinbeck", "One family on the road west, with nothing left to lose.", "Who’s holding them together?"),
        D("How is it so short?", "Cut something in half", "He left out everything that didn’t work.", "Take an email or a note you’ve written. Halve it. Is anything missing?", "10 minutes")], [
        B("Who else wrote so cleanly?", "The Sun Also Rises", "Ernest Hemingway", "The same years, sadder people, shorter sentences.", "What’s nobody mentioning?"),
        D("Why does the last page work?", "Copy it out by hand", "You feel the sentences from the inside.", "Write out the last page slowly. Notice where he takes a breath.", "20 minutes")], [
        B("What does this look like today?", "Just Mercy", "Bryan Stevenson", "A real lawyer, in real Alabama.", "What would you have done?"),
        F("Is the film as good?", "To Kill a Mockingbird", "It might be. People have argued it for sixty years.", "the 1962 film")]],
      habit: [["Reread the line that stopped you", "It took someone a week to write.", "Keep a pencil in the book."], ["One old book for every new one", "They’re still around for a reason.", "Short ones count."]],
      yours: [["The book you’d defend", "To anyone, at any dinner.", "Which one?"], ["The line you’d put on the wall", "Plain, true, and yours now.", "What’s it from?"]],
      pass: [["Read along with a student", "Whatever they’ve been assigned. Finish it too."], ["Give away your own copy", "With your notes in the margins."]] }
  },

  funny: {
    own: { t: "Your next bit", row: "Your own material", field: "What’s been making you laugh?", stay: "Try it out on one person. If it dies, that’s funny too." },
    cook: { time: ["30 minutes", "40 minutes", "20 minutes"], not: "201 210 210",
      next: [[
        D("What shapes can I manage?", "Pancake portraits", "Everyone at the table, badly drawn in batter.", "Put batter in a squeeze bottle. Draw the lines first, wait a moment, then fill in.", "30 minutes"),
        D("What else is at the wrong time?", "Dessert first", "You’re an adult. Nobody can stop you.", "Serve it with a straight face, and don’t explain.", "One dinner")], [
        D("What’s the worst topping that works?", "One ridiculous topping each", "Someone will be proved right, and unbearable.", "Everybody brings one. Every slice must be tried.", "An evening"),
        D("Can I make the dough?", "Your own dough", "Flour will get everywhere. Good.", "3 cups flour, 1¼ cups warm water, and a teaspoon each of salt and instant yeast. Knead 8 minutes, and leave until doubled.", "2 hours, mostly waiting")], [
        D("How far can this go?", "A snack board with no rules", "Pickles by the chocolate. A single olive, displayed.", "Biggest board you have. Name every item on a little flag.", "20 minutes"),
        D("What do we drink with it?", "A drink with a terrible name", "Lemonade counts, if the name’s bad enough.", "Mix something simple. The name is the hard part.", "10 minutes")]],
      habit: [["Give everything you cook a name", "“Tuesday’s Regret” tastes better than leftovers.", "Announce it as you serve."], ["Laugh when you burn it", "They’re watching to see how you’ll take it.", "Then order something."]],
      yours: [["Your famous disaster", "They’ll never let you forget it.", "What happened?"], ["The house special", "Good dish, awful name.", "What’s it called?"]],
      pass: [["Hold a cook-off with bad ingredients", "One mystery can each."], ["Let a kid run the menu", "All of it. No edits."]] },
    wear: { not: "021 210 021",
      next: [[
        D("How mismatched can I go?", "Two different socks, on purpose", "See who’s brave enough to tell you.", "Keep score.", "One day"),
        D("Who’d laugh hardest?", "Get a pair for someone else", "Pick the most serious person you know.", "No occasion. No note.", "20 minutes")], [
        D("Where do loud shirts come from?", "The aloha shirt", "It has a better history than you’d expect.", "Look up who first made them, and out of what.", "15 minutes"),
        D("Could I go louder?", "The worst shirt contest", "Five dollars, one thrift store, no mercy.", "Winner has to wear it home.", "An afternoon")], [
        D("Who wore them best?", "Recreate a famous photo", "The less you look like them, the better.", "One friend, one phone, no budget.", "Half an hour"),
        D("What’s my look?", "Try on ten pairs", "One of them will be a character.", "Give each one a name and an accent.", "15 minutes")]],
      habit: [["One silly thing a day", "A pin, a sock, a hat indoors.", "Serious clothes make it funnier."], ["Compliment the weirdest thing", "They wore it hoping someone would.", "Mean it."]],
      yours: [["The costume people remember", "There are photos.", "What was it?"], ["The thing that makes people smile", "You wear it, and the room loosens up.", "What is it?"]],
      pass: [["Throw a party with a bad theme", "The more specific, the better."], ["Give someone a ridiculous hat", "Insist it suits them."]] },
    watch: { not: "120 012 201",
      next: [[
        F("Who else gets legends wrong?", "Monty Python and the Holy Grail", "King Arthur, coconuts and a very rude Frenchman."),
        D("Is the book as funny?", "The Princess Bride", "It may be funnier. He pretends he’s only cutting out the boring parts.", "Read the opening chapter. You’ll know.", "An evening, or a week", { by: "William Goldman", slow: 1, mid: "What’s he pretending not to tell you?" })], [
        F("What is it making fun of?", "Zero Hour!", "A serious film with nearly the same plot, and some of the same lines.", "the 1957 film"),
        F("What did they do next?", "The Naked Gun", "The same team, and a detective who should not be trusted with anything.")], [
        F("What else did he make?", "Hunt for the Wilderpeople", "A boy, a grump and the New Zealand bush. From one of its two directors."),
        F("Who does fake documentaries best?", "This Is Spinal Tap", "The world’s loudest band, being very sincere.")]],
      habit: [["Steal one line from everything", "Then use it at the wrong moment.", "Timing beats accuracy."], ["Go and see someone live", "Open mics are cheap, and sometimes awful. Both are good.", "Laugh generously."]],
      yours: [["Your comfort comedy", "You laugh before the joke arrives.", "Which one?"], ["The bit you always do", "Your friends can do it too now.", "What is it?"]],
      pass: [["Show someone what broke you at twelve", "See if it holds up. See if they do."], ["Host a quote-along", "Everyone picks a part, and overacts."]] },
    play: { not: "120 102 102",
      next: [[
        D("Where did all those sounds come from?", "Find three of the samples", "A French lesson is in there somewhere.", "Search for the songs behind the songs, and play three.", "20 minutes"),
        M("Who were their friends?", "People's Instinctive Travels and the Paths of Rhythm", "A Tribe Called Quest", "Bonita Applebum", "The same crowd, the same good mood.")], [
        M("What did they do later?", "Cosmic Thing", "The B-52's", "Love Shack", "You’ve shouted along at a wedding."),
        M("Who else is this odd?", "Q: Are We Not Men? A: We Are Devo!", "Devo", "Uncontrollable Urge", "Matching suits, and a theory about everything.")], [
        M("What came next?", "Labcabincalifornia", "The Pharcyde", "Runnin'", "A little older, and still ducking."),
        M("Who writes actual jokes?", "Flight of the Conchords", "Flight of the Conchords", "Business Time", "The least sexy sexy song ever written.")]],
      habit: [["Sing it wrong on purpose", "With total confidence.", "Commit to one bad lyric for a week."], ["Narrate your chores", "In song. To the tune of anything.", "The dishwasher deserves a ballad."]],
      yours: [["Your karaoke song", "You have moves for it.", "Which song?"], ["The song you made up", "About the cat, probably.", "What’s it called?"]],
      pass: [["Host a karaoke night", "You go first, so nobody else can be worse."], ["Start a band that only has a name", "Everyone gets an instrument they can’t play."]] },
    read: { mid: ["Do you know where your towel is?", "Which story would you steal?", "Whose side are you on?"], not: "120 012 120",
      next: [[
        B("What happens for dinner?", "The Restaurant at the End of the Universe", "Douglas Adams", "Same friends, worse parking.", "Which line have you repeated so far?"),
        D("How did it start?", "Hear the radio show", "It was on the BBC before it was a book.", "Find the first episode, from 1978.", "Half an hour")], [
        B("Who else is at that table?", "Yes Please", "Amy Poehler", "Her friend’s book, with just as many good stories.", "What’s the best advice so far?"),
        D("Could I do improv?", "Say “yes, and” for a day", "The first rule of improv. It works on people, too.", "Whatever anyone suggests, agree, and add one thing. Stay out of trouble.", "One day")], [
        B("Who else is funny and sad at once?", "Less", "Andrew Sean Greer", "A man flees his ex’s wedding by going around the world.", "What’s he really running from?"),
        D("What would my family sound like?", "Write up one family story", "The one that gets told every holiday.", "Tell it as emails, or as a police report.", "Half an hour")]],
      habit: [["Write down what made you laugh", "One line a day. You’ll forget otherwise.", "Notes app, back of hand, anywhere."], ["Read the funny part out loud", "Try to get through it with a straight face.", "You won’t."]],
      yours: [["The story you tell best", "You know where to pause.", "What’s it about?"], ["The running joke", "Nobody remembers how it started.", "What is it?"]],
      pass: [["Tell it at dinner", "Let someone else have the last line."], ["Give someone the book that made you snort", "Warn them about public transport."]] }
  }
};

/* ---------- put together ---------- */

const REASONS = {
  cook: ["Too much work", "Not my flavors", "I can’t eat that"],
  wear: ["Too expensive", "Not comfortable", "Not me"],
  watch: ["Too slow", "Too dark or violent", "Overhyped"],
  play: ["Not my sound", "Too gloomy", "Too long"],
  read: ["Too slow", "Too long", "Not my kind of story"]
};
const HOW = {
  cook: i => ({ how: i[3] }),
  wear: i => ({ how: i[3], time: "Whenever you find it" }),
  watch: () => ({ how: "Give it 20 minutes. Check your library and the free streaming services first.", time: "An evening" }),
  play: i => ({ how: `Start with one song: “${i[3]}.” If you like it, let the rest play.`, song: i[3], time: "One song" }),
  read: () => ({ how: "Your library probably has it, and often the audiobook too.", time: "A week or two", slow: 1 })
};

// PATH is Curious, from curious.js. The others share its names, buttons and "liked one thing" steps.
const PATHS = { curious: PATH };
const OWN = { curious: { t: "Your next question", row: "Your own questions", field: "What are you wondering about now?", stay: "Stay with it until you have an answer, or a better question." } };
for (const [id, J] of Object.entries(JOURNEYS)) {
  const picks = TRAITS.find(t => t.id === id).picks;
  OWN[id] = J.own;
  PATHS[id] = Object.fromEntries(Object.keys(PATH).map(f => {
    const P = J[f], order = P.not.split(" ");
    return [f, {
      name: PATH[f].name, did: PATH[f].did, rest: PATH[f].rest, one: PATH[f].one,
      start: picks[f].map((i, n) => ({
        id: "s" + n, t: i[0], by: i[1], why: i[2], ...HOW[f](i), ...(P.time ? { time: P.time[n] } : {}), ...(P.mid ? { mid: P.mid[n] } : {}),
        next: P.next[n].map(([q, s], k) => [q, { id: `n${n}${k}`, ...s }])
      })),
      not: REASONS[f].map((r, n) => [r, [...order[n]].map(d => "s" + d)]),
      habit: P.habit, yours: P.yours, pass: P.pass
    }];
  }));
}
