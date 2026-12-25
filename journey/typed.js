// Journeys people find by typing the word. They aren't on the front page until someone begins one.
// The same shape as picks.js and paths.js, kept together here: how each part starts, then where it leads.
const TYPED = {
  creative: { word: "Creative", says: "You make things that weren’t there before.",
    near: "creativ artis inventive imaginat original maker crafty innovative talented musical",
    own: { t: "Your next idea", row: "Your own ideas", field: "What do you want to make?", stay: "Make a rough one first. You can’t improve something that isn’t there yet." },
    cook: { not: "102 120 210", time: ["40 minutes", "20 minutes", "1 hour"],
      start: [
        ["Soup from whatever’s left", "", "The fridge decides, and you make it work.", "Soften an onion, add any vegetables that need using, cover with stock, and simmer until soft. Blend it, taste it, and finish with something sharp like lemon."],
        ["Fried rice with whatever’s there", "", "It takes almost anything you throw at it.", "Fry chopped vegetables in a hot pan. Add cold cooked rice, press it down until it crisps, then stir in an egg and some soy sauce."],
        ["A fruit crumble", "", "Any fruit, any topping, no rules to break.", "Fill a baking dish with sliced fruit and a spoonful of sugar. Rub together a cup of flour, half a cup each of oats and sugar, and a stick of butter. Scatter it over and bake at 375°F for 40 minutes."]],
      next: [[
        D("What if I only had five things?", "The five-ingredient game", "Limits are where ideas come from.", "Pick five things from the kitchen without thinking too hard. Salt and oil are free. Now make dinner.", "One dinner"),
        D("Could it look as good as it tastes?", "Draw on your dinner", "Restaurants do it with a spoon and some nerve.", "Swirl yogurt, oil or herbs over the top before anyone starts.", "5 minutes")], [
        D("What shouldn’t work, but might?", "One strange pairing", "Somebody had to be the first to salt caramel.", "Taste two things you’ve never put together, a small spoonful at a time. Write down the winners.", "15 minutes"),
        D("How would someone else do it?", "Three recipes, one dish", "Every cook solves it differently.", "Find three recipes for the same dish. Take one idea from each.", "45 minutes")], [
        D("What else could go on top?", "Invent a topping", "It only has to be crunchy.", "Swap the oats for nuts, coconut, crushed cereal or stale cookies.", "10 minutes"),
        D("Could I make the bowl, too?", "Shape something out of clay", "It’ll be lopsided, and you’ll love it.", "Air-dry clay is fine for a fruit bowl, but not for wet food.", "An afternoon")]],
      habit: [["Change one thing every time", "The spice, the shape, the order.", "Keep the changes you like."], ["Keep an ideas list on the fridge", "Half of them will be terrible.", "Try one a week."]],
      yours: [["The dish only you would make", "People ask what’s in it, and don’t believe you.", "What is it?"], ["Your secret ingredient", "It’s in more things than people realize.", "What is it?"]],
      pass: [["Hold a mystery-ingredient dinner", "Everyone brings one thing, and nobody tells."], ["Let someone else invent dinner", "You shop for whatever they dream up."]] },
    wear: { not: "021 102 120", time: ["Whenever you find it", "Whenever you find it", "Whenever you find it"],
      start: [
        ["Something plain you can change", "", "A blank tee or tote, ready to become yours.", "Thrift stores have plenty. Natural fabrics like cotton take paint and dye best."],
        ["Plain canvas shoes", "", "A pair you’re allowed to draw on.", "White ones are easiest. A used pair is even better, since you won’t be precious about it."],
        ["Three colors you’ve borrowed", "", "Take them from a bird, a painting or a cereal box.", "Find one thing in each color, even if one of them is only socks."]],
      next: [[
        D("What could I put on it?", "Stitch or paint one small thing", "It doesn’t have to be good. It has to be yours.", "Use fabric paint or a simple running stitch. Start near the hem.", "An evening"),
        D("What if I ruin it?", "Turn a mistake into the design", "There’s a Japanese style of mending, sashiko, that shows off every stitch.", "Cover a stain or a hole with something bright.", "1 hour")], [
        D("What about the laces?", "Dye them in the kitchen", "You can get a lot of color out of tea.", "Soak white cotton laces in strong tea or beet juice for an hour. Rinse and dry.", "1 hour"),
        D("Who does this for a living?", "Meet someone who makes clothes", "They’re usually happy to talk about it.", "Try a craft market or a fabric shop. Ask what they’re working on.", "A conversation")], [
        D("Where else could I borrow from?", "Dress like a painting", "Somebody already worked out the colors for you.", "Pick one you love and match it from your closet. No costumes.", "20 minutes"),
        D("What’s outside my door?", "Photograph five colors", "Rust, moss, a parked car, the sky at six.", "Take a walk and collect them. Look at them side by side when you’re home.", "20 minutes")]],
      habit: [["Wear something you made", "Once a week, even the wonky one.", "Tell people if they ask."], ["Notice one good color pair a day", "On a bus, a bird, a stranger.", "Take a photo if you can."]],
      yours: [["Your making clothes", "They’ve got the marks to prove it.", "What’s on them?"], ["The thing people ask about", "“Where did you get that?” You made it.", "What is it?"]],
      pass: [["Host a swap-and-change night", "Old clothes, scissors, paint and snacks."], ["Make something for someone to wear", "Even if it’s only a button."]] },
    watch: { not: "120 012 120",
      start: [
        ["Be Kind Rewind", "", "Two friends remake famous films with cardboard and nerve.", ""],
        ["Spider-Man: Into the Spider-Verse", "", "It didn’t look like anything before it. Neither does its hero.", ""],
        ["tick, tick... BOOM!", "", "He’s nearly 30, with a musical nobody’s asked for.", ""]],
      next: [[
        D("Could we do that?", "Remake one scene", "The worse the props, the better.", "One phone, two friends, whatever’s in the recycling.", "1 hour"),
        F("What else did he direct?", "Eternal Sunshine of the Spotless Mind", "A memory falls apart while you’re inside it.")], [
        F("Who else draws whole worlds?", "Spirited Away", "A girl, a bathhouse for spirits, and a new idea every minute."),
        D("Could I draw one?", "One page of a comic", "Stick figures are allowed.", "Six boxes. Something ordinary that happened to you today.", "30 minutes")], [
        F("What if someone else has the gift?", "Amadeus", "One man is a genius. The other has to watch."),
        D("What am I putting off?", "Give yourself a deadline", "He has one, and it’s the only reason the song gets written.", "Pick a date. Tell one person what you’ll show them.", "One message")]],
      habit: [["Pause on one beautiful shot", "Work out why it’s beautiful.", "The light, the color, where people are standing."], ["Watch one short film a week", "Five minutes can hold a lot.", "Plenty are free online."]],
      yours: [["The film that makes you want to make things", "You’re always up late afterwards.", "Which film?"], ["Your own short film", "One minute is plenty.", "What’s it about?"]],
      pass: [["Make something with a kid and a phone", "They direct."], ["Show someone the film behind your idea", "Then show them the idea."]] },
    play: { not: "120 012 201",
      start: [
        ["Pet Sounds", "The Beach Boys", "Bicycle bells and barking dogs, all turned into music.", "Wouldn't It Be Nice"],
        ["Remain in Light", "Talking Heads", "They started with the grooves and found the songs later.", "Once in a Lifetime"],
        ["Hounds of Love", "Kate Bush", "She built her own studio and took her time.", "Running Up That Hill (A Deal with God)"]],
      next: [[
        D("What’s in my kitchen?", "Make a beat from what’s there", "Pans, jars, a drawer that sticks.", "Record four sounds on your phone and tap out a rhythm.", "15 minutes"),
        M("Who heard it and tried to top it?", "Sgt. Pepper's Lonely Hearts Club Band", "The Beatles", "A Day in the Life", "Paul McCartney has said how much “Pet Sounds” pushed them.")], [
        M("Who was helping them?", "Another Green World", "Brian Eno", "St. Elmo's Fire", "Their producer, building small strange worlds of his own."),
        D("What do they do when they’re stuck?", "Draw a card", "Brian Eno helped make a deck of odd instructions for stuck artists.", "Look up “Oblique Strategies.” Take the first one you see, and do it.", "10 minutes")], [
        M("Who else invents her own world?", "Post", "Björk", "Hyperballad", "A love song that starts at the edge of a cliff."),
        D("Could I write one?", "Write four lines", "Don’t rhyme unless it happens.", "Start with something you saw today. Hum it if you dare.", "15 minutes")]],
      habit: [["Make something while it plays", "A drawing, a list, a mess.", "Stop when the album does."], ["Record one small sound a day", "A gate, a kettle, rain on something.", "You’ll have an album by summer."]],
      yours: [["Your working playlist", "You put it on, and your hands start moving.", "What’s on it?"], ["A tune of your own", "Nobody else has it.", "What’s it called?"]],
      pass: [["Make music with someone who says they can’t", "Spoons count."], ["Send someone a song you made up", "Voice memo, no apology."]] },
    read: { not: "120 120 201", mid: ["What would you make if nobody ever saw it?", "Who have you been stealing from?", "Where would your tollbooth lead?"],
      start: [
        ["Big Magic", "Elizabeth Gilbert", "On making things without waiting until you’re ready.", ""],
        ["Steal Like an Artist", "Austin Kleon", "Everything comes from something. A quick one, with pictures.", ""],
        ["The Phantom Tollbooth", "Norton Juster", "A bored boy drives into a land where words get taken literally.", ""]],
      next: [[
        D("What if it’s terrible?", "Make one bad thing on purpose", "It takes the fear right out.", "Ten minutes: the worst poem, the ugliest drawing. Keep it.", "10 minutes"),
        B("How do people actually finish?", "Bird by Bird", "Anne Lamott", "On doing it badly first, then better.", "What’s your one small piece for today?")], [
        D("Who made me like this?", "Draw your creative family tree", "You at the bottom, your heroes above you, theirs above them.", "Look up who inspired one of them.", "20 minutes"),
        B("Who else thinks about this?", "The Creative Act", "Rick Rubin", "A record producer on noticing things. You can open it anywhere.", "Which page did you stop on?")], [
        B("Who else invents places?", "Invisible Cities", "Italo Calvino", "Marco Polo describes cities that couldn’t exist.", "Which city would you move to?"),
        D("What place could I invent?", "Draw a map of nowhere", "Give it one odd law.", "Coastline first, then names.", "20 minutes")]],
      habit: [["Write one page a day", "Nobody has to read it.", "By hand, if you can."], ["Copy out a sentence you wish you’d written", "Then write one of your own like it.", "Keep them together."]],
      yours: [["Your ideas notebook", "It goes everywhere you do.", "What’s the best thing in it?"], ["Something you’ve finished", "Not perfect. Finished.", "What is it?"]],
      pass: [["Make a small book for someone", "Eight pages, folded paper, one copy."], ["Give someone a blank notebook", "Write the first line for them."]] } },
  dependable: { word: "Dependable", says: "People know you’ll be there.",
    near: "dependab reliable rely loyal responsib consisten trustworth punctual steadfast organized",
    own: { t: "Your next promise", row: "Your own promises", field: "Who’s counting on you?", stay: "Promise a little less than you can do. Then do all of it." },
    cook: { not: "210 120 201", time: ["An hour and a half", "30 minutes", "15 minutes"],
      start: [
        ["Meatloaf, or a lentil one", "", "Nobody’s excited until it’s on the table.", "Mix a pound and a half of ground beef with an egg, a cup of breadcrumbs and a grated onion. Shape it, brush with ketchup, and bake at 350°F for about an hour, until it reads 160°F. For lentil, swap in three cups of cooked lentils and a second egg."],
        ["Rice, right every time", "", "Get this one thing right and dinner’s half done.", "Rinse a cup of white rice. Add a cup and a half of water, bring to a boil, cover, and cook on low for 15 minutes. Leave the lid on 10 more."],
        ["Overnight breakfast for the week", "", "Five mornings, already handled.", "In each of five jars, mix half a cup of oats with half a cup of milk and a spoonful of yogurt. Add fruit in the morning."]],
      next: [[
        D("What about tomorrow?", "The best sandwich of the week", "Some dinners are really about the next day.", "Cold slices, good bread, mustard, something crunchy.", "5 minutes"),
        D("What goes with it every time?", "Mashed potatoes you can count on", "Hot milk is the whole trick.", "Boil and drain the potatoes, let them steam dry, then mash with butter and hot milk.", "30 minutes")], [
        D("What can I put on it?", "Three toppings you always have", "An egg, a can of beans, last night’s vegetables.", "Write your three on the cupboard door.", "10 minutes"),
        D("What else should I have down?", "Eggs, timed properly", "Six minutes for runny, ten for firm.", "Lower them into boiling water, set a timer, then cool them under the tap.", "15 minutes")], [
        D("What else could be ready?", "A Sunday hour", "One hour now, and the week gets quieter.", "Wash the greens, cook some grains, make one sauce.", "1 hour"),
        D("Who else has hard mornings?", "Make one for somebody else", "A jar, a lid, a spoon.", "Hand it over without making a speech about it.", "5 minutes")]],
      habit: [["Do the dishes before bed", "Tomorrow you says thanks.", "Even if it’s only the pans."], ["Write the week’s dinners down", "Five words on the fridge.", "Leave one night blank."]],
      yours: [["The dinner that never fails", "You could make it half asleep.", "What is it?"], ["What you always have in", "Nobody leaves your house hungry.", "What’s on the list?"]],
      pass: [["Take over someone’s worst night", "“I do Tuesdays now.”"], ["Teach a teenager three dinners", "That’s enough to leave home on."]] },
    wear: { not: "120 201 210", time: ["Whenever you find it", "Whenever you find it", "Whenever you find it"],
      start: [
        ["A bag that’s always packed", "", "Keys, charger, umbrella. You’re never the one who forgot.", "Use one you own. Put it by the door and put it back there."],
        ["A rain jacket that works", "", "You said you’d come, and it’s raining.", "Used outdoor shops are good for these. Pour a little water on the shoulder and see if it beads."],
        ["Socks that match", "", "It’s a small thing. That’s the point.", "Buy six pairs of the same kind, and never sort socks again."]],
      next: [[
        D("What do I always forget?", "A list by the door", "You only have to remember it once.", "Write the five things. Tape it at eye level.", "5 minutes"),
        D("What if the car breaks down?", "Pack a small kit for the car", "You’ll be somebody’s hero in the rain.", "Flashlight, blanket, water, jumper cables, a snack.", "20 minutes")], [
        D("Can I fix an old one?", "Make it waterproof again", "It usually needs a wash more than a replacement.", "Use a wash-in or spray-on waterproofer, and follow the label.", "1 hour"),
        D("When did I last cancel over the weather?", "Go anyway", "Most rain is only a bit of rain.", "Next wet day, keep the plan.", "One outing")], [
        D("What else could I stop thinking about?", "Pick one everyday outfit", "Fewer decisions, more keeping your word.", "Buy or find two of the one thing you always reach for.", "20 minutes"),
        D("What else is one sock short?", "Finish three small jobs", "The button, the bulb, the squeaky hinge.", "Set a timer for half an hour.", "30 minutes")]],
      habit: [["Put things back where they live", "Keys, glasses, scissors.", "It takes four seconds."], ["Be five minutes early", "It says you were thinking about them.", "Set your watch, not your alarm."]],
      yours: [["What people borrow from you, and return", "They learned it from you.", "What is it?"], ["What you wear to help someone move", "It’s seen a lot of couches.", "What is it?"]],
      pass: [["Pack a bag for someone starting out", "A new job, a new baby, a new town."], ["Teach someone to change a tire", "In daylight, before they need to."]] },
    watch: { not: "210 120 210",
      start: [
        ["The Lord of the Rings: The Fellowship of the Ring", "", "Watch Sam. He says he won’t leave, and he doesn’t.", ""],
        ["Spotlight", "", "Reporters who check, and check again, because it matters.", ""],
        ["Sully", "", "He had 208 seconds, and then he counted the passengers.", ""]],
      next: [[
        F("Does he keep his word?", "The Lord of the Rings: The Two Towers", "It gets harder. He keeps walking."),
        D("Who’s my Sam?", "Tell them", "They probably think nobody noticed.", "One message about one time they stayed.", "5 minutes")], [
        F("Who else wouldn’t let go?", "All the President's Men", "Two reporters, a lot of phone calls and one very big story."),
        D("Do I check before I share?", "Trace one story back", "It takes two minutes, and people start to trust you.", "Take something you nearly passed on. Find where it first came from.", "10 minutes")], [
        D("What did they say up there?", "Read the real words", "The whole conversation is shorter than most text threads.", "Look up the transcript of Flight 1549. Notice how calm they are.", "10 minutes"),
        F("Who else kept his head?", "Captain Phillips", "A quiet man on a very bad day.")]],
      habit: [["Finish what you start watching together", "No going ahead without them.", "Not even one episode."], ["Turn up for the boring part", "The setup, the credits, the cleanup.", "Somebody has to stack the chairs."]],
      yours: [["The one you watch every year", "Same week, same seat.", "Which film?"], ["The character you’d call at 3 a.m.", "You know why, too.", "Who is it?"]],
      pass: [["Drive someone home afterwards", "All the way to the door."], ["Start a film night that never gets canceled", "Two people is enough."]] },
    play: { not: "210 120 120",
      start: [
        ["Green Onions", "Booker T. & the M.G.'s", "The band behind the singers, out front for once.", "Green Onions"],
        ["Cosmo's Factory", "Creedence Clearwater Revival", "They practiced so often that they called the place the factory.", "Lookin' Out My Back Door"],
        ["Let It Bleed", "The Rolling Stones", "Everyone watches the singer. Charlie Watts keeps the time.", "Gimme Shelter"]],
      next: [[
        M("Who did they play for?", "Otis Blue", "Otis Redding", "I've Been Loving You Too Long", "Same players, standing one step back."),
        D("Who’s holding it together?", "Find the one who isn’t showing off", "Take that player out, and the song falls over.", "Play any song you love and listen only for the steady part.", "5 minutes")], [
        M("What else did they turn out?", "Willy and the Poor Boys", "Creedence Clearwater Revival", "Down on the Corner", "They made three albums that year."),
        D("What could I practice daily?", "Ten minutes, same time", "It adds up to an hour a week.", "Pick one small thing. Tie it to something you do already, like coffee.", "10 minutes")], [
        M("What came next?", "Sticky Fingers", "The Rolling Stones", "Wild Horses", "A promise, sung very tired."),
        D("Could I keep time?", "Tap along without speeding up", "Harder than it sounds.", "Use one song and one hand. Start over whenever you rush.", "5 minutes")]],
      habit: [["Learn the names of the band", "Not only the singer.", "One new name a week."], ["Bring the speaker, the charger and the cable", "Every time.", "Now it’s your thing."]],
      yours: [["The song you can always put on", "It’s never once been wrong.", "Which song?"], ["Your part", "Harmony, tambourine, turning the pages.", "What do you do?"]],
      pass: [["Go to every one of their shows", "Even the one with nine people."], ["Drive the band", "Or carry one end of the amp."]] },
    read: { not: "120 120 201", mid: ["What would go on your list?", "What has Charlotte promised so far?", "What isn’t he telling you?"],
      start: [
        ["The Checklist Manifesto", "Atul Gawande", "How a short list keeps very smart people from forgetting.", ""],
        ["Charlotte’s Web", "E. B. White", "Charlotte says she’ll save him, and then she does the work.", ""],
        ["The Remains of the Day", "Kazuo Ishiguro", "A butler who never let anyone down starts to count the cost.", ""]],
      next: [[
        D("What do I keep getting wrong?", "Make one checklist", "Five lines at most.", "Packing, closing up, the school run. Use it three times, then fix it.", "15 minutes"),
        B("What else did he write?", "Being Mortal", "Atul Gawande", "On being there for people at the end, and asking what they want.", "Who should you ask?")], [
        D("Who have I promised something?", "Keep the oldest promise on the list", "They remember, even if they’ve stopped asking.", "Write down what you’ve said you’d do. Start at the top.", "This week"),
        B("What else did he write?", "The Trumpet of the Swan", "E. B. White", "A swan with no voice sets out to pay back what he owes.", "What does Louis owe, and to whom?")], [
        F("Is there a film?", "The Remains of the Day", "Anthony Hopkins and Emma Thompson, not saying it.", "the 1993 film"),
        B("What else did he write?", "Never Let Me Go", "Kazuo Ishiguro", "Three friends, one school, and something nobody explains.", "What do you think is going on?")]],
      habit: [["Return books when you said you would", "Library or friend.", "Put the date on your phone."], ["Do the reading", "For the club, the class, the meeting.", "You’ll be the one who did."]],
      yours: [["The people you never let down", "It’s a short list, and that’s fine.", "Who’s on it?"], ["What you’re the person for", "Passwords, jumper cables, bad news at midnight.", "What do people call you about?"]],
      pass: [["Read the same bedtime story again", "Yes, again. Do the voices."], ["Be somebody’s reference", "Write it well, and send it early."]] } },
  stylish: { word: "Stylish", says: "You notice the details.",
    near: "stylish fashion well-dressed chic trendy cool-looking good-looking put-together-looking glamorous style",
    own: { t: "Your next look", row: "Your own looks", field: "What do you want to try on?", stay: "Take something off before you add anything else." },
    cook: { not: "201 120 120", time: ["1 hour", "10 minutes", "30 minutes"],
      start: [
        ["A rustic fruit tart", "", "It’s supposed to look a bit undone.", "Lay store-bought pie dough flat, pile sliced fruit and a little sugar in the middle, and fold the edges over. Bake at 400°F for about 40 minutes, until browned and bubbling."],
        ["Sliced oranges with olive oil and salt", "", "Three things, and it looks like you planned it.", "Cut the peel off with a knife and slice across. Add good oil, flaky salt and black pepper."],
        ["Deviled eggs", "", "An old party trick that still disappears first.", "Boil six eggs for 10 minutes, cool and halve them. Mash the yolks with mayo, mustard and a little vinegar, and spoon it back."]],
      next: [[
        D("Could the dough be mine?", "Your own pie dough", "Cold butter, cold hands, and stop early.", "Rub a stick of cold butter into a cup and a quarter of flour until it’s like coarse crumbs. Add just enough ice water to hold it together, then chill it.", "20 minutes, then an hour in the fridge"),
        D("Does it work for dinner?", "A tomato one", "Same fold, no sugar.", "Spread mustard on the dough, add sliced tomatoes and cheese, and salt it at the end.", "1 hour")], [
        D("What else needs almost nothing?", "One ingredient, dressed up", "A tomato, a cucumber, a ripe pear.", "Slice it well, put it on your nicest plate, and add salt, oil and one herb.", "5 minutes"),
        D("What’s on my plates?", "Find one good plate secondhand", "Dinner looks better already.", "Thrift stores sell singles for very little. Pick plain, or pick wild.", "30 minutes")], [
        D("What goes on top?", "Three finishes", "Paprika, a fried caper, one tiny leaf.", "Do two of each and see which goes first.", "10 minutes"),
        D("What would I serve them with?", "Set a table with what you have", "Odd glasses look better when nothing matches.", "One cloth, one candle, something green from outside.", "15 minutes")]],
      habit: [["Finish every plate with one small thing", "A squeeze, a leaf, a crack of pepper.", "It takes three seconds."], ["Eat off the good plates", "There isn’t a better day coming.", "Even toast."]],
      yours: [["The thing you bring to parties", "People look for it when you walk in.", "What is it?"], ["Your table", "They’d know it was yours from a photo.", "What’s always on it?"]],
      pass: [["Bring flowers from the side of the road", "In a jam jar. Check they’re fine to pick."], ["Help someone set up their first kitchen", "One good pan, one good knife, one good plate."]] },
    wear: { not: "102 210 021", time: ["Whenever you find it", "Whenever you find it", "Whenever you find it"],
      start: [
        ["One great secondhand find", "", "The best-dressed people you know probably didn’t pay full price.", "Go for fabric first, with your hands, before you look at the label or the size. Then check seams and armpits."],
        ["A belt you actually like", "", "One small thing that pulls the rest together.", "Thrift stores keep a rack of old leather ones. Look for a solid buckle."],
        ["An all-black outfit", "", "Nothing to match, and everything to notice.", "You probably own it already. Mix textures, like denim with wool, so it doesn’t fall flat."]],
      next: [[
        D("How do I spot a good one?", "Turn five things inside out", "Neat seams and patterns that line up are good signs.", "Compare something cheap with something well made. You’ll see it quickly.", "20 minutes"),
        D("What if it nearly fits?", "Pin it before you pay", "You’ll know if a tailor could save it.", "Pinch the extra cloth in a mirror. Shoulders are hard to fix, sides and hems aren’t.", "5 minutes")], [
        D("What else does that job?", "Tuck, cuff or roll", "It’s free, and it changes the whole shape.", "Try one outfit three ways in front of a mirror and take photos.", "10 minutes"),
        D("Can I save a tired one?", "Bring the leather back", "Ten minutes of cloth and conditioner.", "Wipe it, rub in a little conditioner, leave it overnight, then buff it.", "10 minutes")], [
        D("What’s the one bright thing?", "Add a single accent", "A sock, a lip, a ring.", "Only one. Then leave the house.", "5 minutes"),
        D("Why do some of my blacks look brown?", "Sort them by a window", "Black fades in different directions.", "Put the ones that match together. Dye the tired ones.", "20 minutes")]],
      habit: [["Take a photo before you go out", "You’ll see what the mirror misses.", "Keep the ones that worked."], ["Steam or press it", "Two minutes beats a new shirt.", "A hot shower does a little, too."]],
      yours: [["Your shape", "You know which one, and you’ve stopped arguing.", "What is it?"], ["Your finishing touch", "You feel undressed without it.", "What is it?"]],
      pass: [["Shop someone else’s closet with them", "They own more than they think."], ["Lend someone the thing they keep looking at", "For one good night."]] },
    watch: { not: "021 021 120",
      start: [
        ["The Devil Wears Prada", "", "Watch her clothes change, and watch what she gives up.", ""],
        ["The Grand Budapest Hotel", "", "Every color was chosen by someone who cared a lot.", ""],
        ["Phantom Thread", "", "A dressmaker who can’t bear noise meets someone who won’t be quiet.", ""]],
      next: [[
        D("Is the blue sweater speech true?", "Trace one thing you’re wearing", "Somebody chose that color before you did.", "Pick one item. Look up when that shape or color last came around.", "15 minutes"),
        F("What’s the real place like?", "The September Issue", "A documentary about making one very thick magazine.")], [
        F("What else did he make?", "The Royal Tenenbaums", "A family where everyone has a uniform."),
        D("What’s my palette?", "Style one corner of a room", "One lamp, one object, one color.", "Clear everything off first. Put back only what you love.", "20 minutes")], [
        F("Who dresses for the joy of it?", "Bill Cunningham New York", "He rode a bicycle around the city and photographed what people really wore."),
        D("What are people wearing here?", "Sit and watch for ten minutes", "Every street is a show.", "Pick a busy corner. Decide who’s having the most fun.", "10 minutes")]],
      habit: [["Notice the clothes", "They were all chosen to tell you something.", "One character per film."], ["Steal one detail", "A collar, a rolled sleeve, a scarf.", "Wear it that week."]],
      yours: [["The best-dressed character ever", "You’ll argue about this.", "Who is it?"], ["The look you took from a film", "Nobody’s guessed yet.", "Which film?"]],
      pass: [["Hold a film night with a dress code", "Nothing bought. Closets only."], ["Ask someone stylish what they watched growing up", "It’s all in there."]] },
    play: { not: "120 120 210",
      start: [
        ["Avalon", "Roxy Music", "Not a hair out of place.", "More Than This"],
        ["The Rise and Fall of Ziggy Stardust and the Spiders from Mars", "David Bowie", "He invented someone else, and wore him beautifully.", "Starman"],
        ["Nightclubbing", "Grace Jones", "Nobody has ever stood in a doorway like her.", "Pull Up to the Bumper"]],
      next: [[
        M("Were they always so smooth?", "For Your Pleasure", "Roxy Music", "Do the Strand", "Nine years earlier, with feathers."),
        D("What does a room sound like?", "Pick the music before the guests come", "It’s the first thing people notice.", "Choose one album that fits the light.", "5 minutes")], [
        M("Who did he become next?", "Let's Dance", "David Bowie", "Modern Love", "A sharp suit, a new haircut and Nile Rodgers on guitar."),
        D("Who made the clothes?", "Look up Kansai Yamamoto", "You’ll know the striped one when you see it.", "Find his costumes for Bowie. Then see what else he made.", "10 minutes")], [
        D("How did she stand like that?", "Look at the cover for a full minute", "One jacket, one stare.", "Work out what’s been left out.", "1 minute"),
        M("Who else dresses the part?", "Random Access Memories", "Daft Punk", "Get Lucky", "Two men in helmets, and one of the best-dressed grooves around.")]],
      habit: [["Look at the cover while it plays", "Somebody argued about that photo for weeks.", "One album a week."], ["Get dressed to music", "It changes what you pick.", "Try it with two very different songs."]],
      yours: [["Your entrance music", "You can hear it even when nobody else can.", "What is it?"], ["The album that matches your clothes", "Same mood, same edges.", "Which one?"]],
      pass: [["Make someone a getting-ready playlist", "Six songs. Build slowly."], ["Take someone somewhere with a good jukebox", "You get the first pick."]] },
    read: { not: "201 210 120", mid: ["What’s happened to the picture so far?", "What do you think she’s running from?", "What would yours be?"],
      start: [
        ["The Picture of Dorian Gray", "Oscar Wilde", "A man keeps his looks and hides the bill in the attic.", ""],
        ["Breakfast at Tiffany's", "Truman Capote", "Holly Golightly invents herself every morning. It’s very short.", ""],
        ["Worn Stories", "Emily Spivack", "People tell the story of one thing they can’t throw away.", ""]],
      next: [[
        B("Was he funny, too?", "The Importance of Being Earnest", "Oscar Wilde", "A play full of lines you’ll want to steal.", "Which line are you stealing?"),
        D("Could I write one line that good?", "Sharpen one sentence", "Style is mostly taking words out.", "Take a message you’re about to send. Cut it in half.", "5 minutes")], [
        F("Is the film the same?", "Breakfast at Tiffany's", "Softer than the book, with that dress. One character is a cruel stereotype, so be ready.", "the 1961 film"),
        D("Who made that dress?", "Look up Givenchy and Audrey Hepburn", "They worked together for decades.", "Find three things he made for her.", "15 minutes")], [
        D("What’s my worn story?", "Write yours in a page", "Not the nicest thing you own. The one you’d save.", "Say where you got it and what it’s been through.", "20 minutes"),
        B("Who else asks about clothes?", "Women in Clothes", "Sheila Heti, Heidi Julavits and Leanne Shapton", "Hundreds of people answer questions about what they wear.", "Which question would you ask a friend?")]],
      habit: [["Read about the person, not the trend", "Trends are over by Friday.", "One designer or photographer a month."], ["Cut one word from everything you write", "Then one more.", "It’s the same as taking off a necklace."]],
      yours: [["Your one-line description", "You, on a good day.", "What does it say?"], ["Your folder of pictures", "Doorways, shoes, one perfect chair.", "What’s in it most?"]],
      pass: [["Give someone a beautiful old magazine", "Secondhand shops have stacks."], ["Write to someone on good paper", "The envelope is half of it."]] } },
  wise: { word: "Wise", says: "You take the long view.",
    near: "wise wisdom sage mature-minded thoughtful-advice philosoph sensible perspective old-soul advice judgment",
    own: { t: "Your next question to live with", row: "Your own long thoughts", field: "What would you tell someone younger?", stay: "Sleep on it first. The answer’s usually better in the morning." },
    cook: { not: "021 102 021", time: ["3 hours, mostly waiting", "1 hour", "15 minutes, then a month"],
      start: [
        ["A braise that’s better tomorrow", "", "Some things can’t be rushed, and shouldn’t be.", "Brown chunks of beef chuck or big mushrooms. Add onions, carrots, stock and a spoonful of tomato paste, cover, and cook at 300°F until tender: about three hours for beef, one for mushrooms. Chill it overnight and reheat until steaming."],
        ["Minestrone", "", "It was invented to waste nothing.", "Soften onion, carrot and celery. Add canned tomatoes, a can of beans, chopped vegetables and stock, and simmer 30 minutes. Add small pasta for the last 10."],
        ["Preserved lemons", "", "Make them today, and thank yourself in a month.", "Pack quartered lemons into a very clean jar with plenty of salt, about a tablespoon per lemon. Press until they’re covered in juice. Keep in the fridge and turn it now and then."]],
      next: [[
        D("Why is it better the next day?", "Taste it twice", "You can’t hurry it, but you can notice it.", "Have a spoonful tonight and another tomorrow. Say what changed.", "Two days"),
        D("What else gets better with time?", "Put something away for later", "A cheese, a bottle, a jar of something.", "Write today’s date on it, and the date you’ll open it.", "5 minutes")], [
        D("What’s the rind for?", "Drop in a parmesan rind", "The part most people throw away has the most to say.", "Simmer it in the soup, then fish it out before serving.", "1 minute"),
        D("How did people get by?", "Cook something from hard times", "Every family has one.", "Ask an older relative what they ate when money was short. Make it.", "An evening")], [
        D("What do I do while I wait?", "Make a list for next month", "It arrives whether you plan it or not.", "Write three small things you’ll be glad you did by then.", "5 minutes"),
        D("What are they good on?", "Use one a week", "The rind, rinsed and chopped, wakes up almost anything.", "Try it in beans, on fish, or stirred into yogurt.", "5 minutes")]],
      habit: [["Wait ten minutes before a second helping", "You might still want it. Fine.", "You’ll know, though."], ["Ask one older cook how they do it", "Everyone’s shortcut took years.", "Write it down."]],
      yours: [["The recipe that’s older than you", "You keep it going.", "What is it?"], ["What you’ve stopped bothering with", "And dinner’s no worse.", "What is it?"]],
      pass: [["Teach the version with no measurements", "“Until it looks right.” Then show them right."], ["Feed someone who has a decision to make", "Don’t mention the decision."]] },
    wear: { not: "120 201 210", time: ["An afternoon", "Whenever you find it", "Whenever you find it"],
      start: [
        ["What you already own", "", "You have more than enough, and now you know.", "Put everything on the bed. Keep what you’ve worn this year, and look at the rest honestly."],
        ["A good coat, bought used", "", "You’ll wear it for ten winters.", "Shop for coats in spring, when nobody wants one. Check the lining, the pockets and the cuffs."],
        ["A hat for the sun", "", "Nobody over sixty regrets wearing one.", "Wide brim, comfortable, and one you won’t mind being seen in."]],
      next: [[
        D("What did I really pay?", "Work out the cost per wear", "The cheap thing you wore once was expensive.", "Divide the price by the times you’ve worn it. Do your best and your worst.", "10 minutes"),
        D("What do I keep buying?", "Find your repeat mistake", "Everyone has one. Four gray sweaters, say.", "Name it. Write it on a note in your wallet.", "5 minutes")], [
        D("How do I make it last?", "Brush it and hang it well", "Most of the wear happens in the closet.", "Use a wide hanger and a clothes brush. Leave room around it.", "10 minutes"),
        D("Who had it before?", "Check the pockets and labels", "Somebody loved it, or never did.", "Look up the maker. See if you can guess the decade.", "15 minutes")], [
        D("What else will I thank myself for?", "One small kindness to your future self", "Sunscreen, a check-up, a form you’ve been avoiding.", "Pick the one that takes under ten minutes.", "10 minutes"),
        D("Who wears one well?", "Find someone stylish and seventy", "They’ve had time to work it out.", "Tell them so. Ask what they’ve stopped caring about.", "A conversation")]],
      habit: [["Wait a week before you buy it", "If you still want it, it’s a yes.", "Most things don’t survive Wednesday."], ["Care for it before it needs it", "Shoes, coats, people.", "Ten minutes on a Sunday."]],
      yours: [["What you’ve had the longest", "It’s been to everything.", "What is it?"], ["What you no longer wear for anyone else", "And good riddance.", "What is it?"]],
      pass: [["Give a young person one really good thing", "Not five. One."], ["Tell someone it’s all right to stop wearing it", "They’ve been waiting to hear that."]] },
    watch: { not: "120 120 021",
      start: [
        ["Ikiru", "in Japanese", "A man learns he’s dying, and finally does something useful.", ""],
        ["Groundhog Day", "", "He gets the same day until he works out what it’s for.", ""],
        ["The Farewell", "", "A family decides not to tell Grandma. You’ll argue about it afterwards.", ""]],
      next: [[
        F("Has anyone told it again?", "Living", "The same story in 1950s London, with Bill Nighy."),
        D("What would I do with less time?", "Write down one thing", "Then ask why it’s waiting.", "One thing you’d be sorry to have left. Take the first step this week.", "15 minutes")], [
        D("What would I do differently?", "Live one ordinary day again", "Tomorrow will look a lot like today. That’s your chance.", "Pick the moment you’d redo. Tomorrow, do.", "One day"),
        F("Who else gets another try?", "About Time", "A man who can go back finds out he doesn’t need to.")], [
        D("What does my family not say?", "Ask the gentle version", "Everyone knows. Nobody mentions it.", "“I’ve always wondered about…” is a good way in.", "A conversation"),
        F("Who else asks what we owe the old?", "Tokyo Story", "Parents visit their busy children. Very little happens, and it’ll stay with you.", "in Japanese")]],
      habit: [["Argue the other side", "For one minute, and mean it.", "Then see if you’ve moved."], ["Ask what the villain wanted", "It’s rarely nothing.", "Then ask what the hero got wrong."]],
      yours: [["The film that changed as you got older", "It didn’t change.", "Which film?"], ["What you know now that you didn’t at twenty", "Fit it in one sentence.", "What is it?"]],
      pass: [["Watch one with someone fifty years older", "Or younger. Compare notes."], ["Leave the last word to someone else", "They’ll remember that longer."]] },
    play: { not: "201 210 120",
      start: [
        ["You Want It Darker", "Leonard Cohen", "He was 82, and it came out weeks before he died.", "You Want It Darker"],
        ["Blue", "Joni Mitchell", "She was 27, and already knew all this.", "A Case of You"],
        ["American IV: The Man Comes Around", "Johnny Cash", "An old man takes a young man’s song and makes it about a whole life.", "Hurt"]],
      next: [[
        M("How did he start?", "Songs of Leonard Cohen", "Leonard Cohen", "Suzanne", "Nearly fifty years earlier, and already in no hurry."),
        D("Can I write to someone I’ve lost touch with?", "Send the letter while you can", "He wrote one to Marianne, right at the end.", "Look up that letter. Then write your own, three lines long.", "20 minutes")], [
        M("How did she sound later?", "Both Sides Now", "Joni Mitchell", "Both Sides Now", "She wrote the song in her twenties, and sang it again in her fifties."),
        D("What sounds different to me now?", "Play something you loved at fifteen", "One of you has changed.", "Listen all the way through. Notice which line hits this time.", "5 minutes")], [
        D("What did he look like singing it?", "Watch the video", "June is there, looking at him.", "Find the video for “Hurt.” Then sit for a minute.", "5 minutes"),
        M("What was he like when he was young?", "At Folsom Prison", "Johnny Cash", "Folsom Prison Blues", "A man in black, in a room full of inmates.")]],
      habit: [["Listen to one album older than you", "Somebody your age loved it.", "Try to hear why."], ["Let the silence after it last", "Don’t press play again right away.", "Ten seconds is long."]],
      yours: [["The song you understand better now", "You sang it for years first.", "Which song?"], ["The music you want at the end", "Everyone should tell somebody.", "What’s on the list?"]],
      pass: [["Ask an older person to play you one record", "Then don’t say a word until it’s over."], ["Give a young person the album you needed", "At the age you needed it."]] },
    read: { not: "120 120 021", mid: ["Which line did he write for you by accident?", "What did you underline?", "What would you put in a letter like that?"],
      start: [
        ["Meditations", "Marcus Aurelius", "An emperor’s notes to himself, never meant for you.", ""],
        ["Man's Search for Meaning", "Viktor E. Frankl", "A psychiatrist who lived through the camps, on what kept people going.", ""],
        ["Gilead", "Marilynne Robinson", "An old preacher writes to the son he won’t see grow up.", ""]],
      next: [[
        D("What do I need reminding of?", "Write a note to yourself", "He told himself the same things over and over.", "Three lines, starting “Remember.” Put it where you’ll see it.", "10 minutes"),
        B("Who else thought like that?", "Letters from a Stoic", "Seneca", "Short letters to a friend, about nearly everything.", "Which letter should you send on?")], [
        B("Who else came back to tell it?", "Night", "Elie Wiesel", "Very short, and very hard. Take your time.", "Who should be reading this with you?"),
        D("What’s mine for?", "Name what gets you up", "It doesn’t have to be grand.", "Write down three things you did this week that mattered to someone.", "10 minutes")], [
        D("Who would I write to?", "A letter to open later", "In ten years, it’ll be the best thing they own.", "Write to a child, a friend or yourself. Date it, seal it, and tell someone where it is.", "30 minutes"),
        B("What did the others think?", "Home", "Marilynne Robinson", "The same months, seen from the house next door.", "Who were you wrong about?")]],
      habit: [["Read slowly on purpose", "One page, twice.", "Some books aren’t for finishing."], ["Write down one thing you changed your mind about", "It’s a good sign.", "Once a month is plenty."]],
      yours: [["The question you keep coming back to", "You’re not after an answer any more.", "What is it?"], ["Your rules, so far", "Five at most. In pencil.", "What’s the first one?"]],
      pass: [["Give advice only when asked", "Then give half of it."], ["Hand your marked-up copy to someone", "Notes in the margins and all."]] } },
  brave: { word: "Brave", says: "You do it scared.",
    near: "brave courag fearless daring gutsy heroic warrior unafraid hero strong-willed stand-up",
    own: { t: "Your next brave thing", row: "Your own brave things", field: "What have you been avoiding?", stay: "Do the first ten seconds. The rest is usually easier." },
    cook: { not: "120 102 210", time: ["35 minutes", "2 hours", "25 minutes"],
      start: [
        ["A whole roasted fish", "", "It looks back at you. Dinner’s easier than you think.", "Ask the counter to clean it. Salt it, tuck in lemon and herbs, and roast at 425°F for about 20 minutes, until it flakes and reads 145°F."],
        ["A pie from scratch", "", "People are scared of pastry. It’s only flour and butter.", "Rub two sticks of cold butter into two and a half cups of flour with a pinch of salt. Add ice water until it holds, chill, roll, and fill with apples and sugar. Bake at 400°F for about 50 minutes."],
        ["Mussels in garlic and wine", "", "Cheap, fast, and slightly alarming the first time.", "Scrub two pounds, and throw out any that stay open when tapped. Steam them with garlic, butter and a glass of wine or stock for about 5 minutes. Don’t eat any that stay shut."]],
      next: [[
        D("How do I get it off the bone?", "Take it apart at the table", "People will be impressed. Don’t tell them it’s simple.", "Lift the top half off in pieces, then pull the tail and the whole spine comes away.", "5 minutes"),
        D("What else have I been avoiding at the counter?", "Ask for the thing you can’t pronounce", "They’ve been asked worse.", "“How would you cook this?” is all you need.", "5 minutes")], [
        D("What if it cracks?", "Patch it and carry on", "Nobody has ever sent back a pie.", "Press a bit of spare dough over the hole with a wet finger.", "1 minute"),
        D("Could I enter it somewhere?", "Put one in front of strangers", "A bake sale, a potluck, a county fair.", "Sign up before you feel ready.", "One message")], [
        D("What do I do with the broth?", "Bread, and no manners", "It’s the best part.", "Toast some thick slices and get in there with your hands.", "5 minutes"),
        D("What was I scared of at ten?", "Eat your childhood enemy", "Olives, blue cheese, beets.", "Try one good version, cooked by someone who loves it.", "One bite, or three")]],
      habit: [["Try one bite of anything", "You can always stop at one.", "“Not for me” is a fine answer."], ["Cook for people before you’ve practiced", "Tell them it’s an experiment.", "They’ll come back."]],
      yours: [["The dish that used to scare you", "Now it’s a Wednesday.", "What is it?"], ["What you’ll eat anywhere", "They dared you once.", "What is it?"]],
      pass: [["Let a child use the real knife", "Small one, sharp, with you right there."], ["Order for the table", "Including one nobody’s sure about."]] },
    wear: { not: "012 120 210", time: ["One appointment", "Whenever you find it", "Whenever you find it"],
      start: [
        ["The haircut you keep thinking about", "", "It grows back. That’s the whole safety net.", "Save three photos. Show them to someone who cuts hair, and ask what would suit you."],
        ["A swimsuit, worn in public", "", "Nobody’s looking. They’re all worried about their own.", "Get the one you can move in. Then get in the water before you think about it."],
        ["Something you loved before you worried", "", "You at nine had taste.", "Think of what you wore until it fell apart. Find the grown-up version, or don’t bother growing it up."]],
      next: [[
        D("What if I hate it?", "Give it a week", "Day one is always strange.", "Don’t decide anything until you’ve washed it twice.", "One week"),
        D("What else have I been thinking about for years?", "Say it to one person", "It gets smaller once it’s out.", "Start with “I’ve been thinking about…”", "A conversation")], [
        D("Can I go in when it’s cold?", "Go in up to your knees", "It’s a good kind of awful.", "Go with a friend, stay close to shore, and get out while it still feels fine.", "5 minutes"),
        D("Who’s the most relaxed person here?", "Find them and copy them", "It’s usually somebody’s grandmother.", "Watch how they walk to the water. Do that.", "10 minutes")], [
        D("What else did I do then?", "Do one thing you did at nine", "Climb it, draw it, ride it.", "No photos and no reason.", "30 minutes"),
        D("When did I stop?", "Work out who told you", "There’s often one sentence.", "Write it down. Decide if they were right.", "10 minutes")]],
      habit: [["Wear it the day you’re nervous", "Not the safe one.", "It helps to have company."], ["Go bare one day a week", "No makeup, no hat, no hiding.", "Whatever yours is."]],
      yours: [["Your armor", "You put it on, and your shoulders drop.", "What is it?"], ["The scar, the gray, the thing you stopped covering", "It’s yours.", "What is it?"]],
      pass: [["Go with someone to their big haircut", "Hold the coffee. Say it’s great."], ["Cheer for the kid in the cape", "Loudly, from across the street."]] },
    watch: { not: "120 012 120",
      start: [
        ["Free Solo", "", "He climbs it without a rope. You’ll hold on to the couch.", ""],
        ["The Wizard of Oz", "", "The lion thinks he has no courage. Count how often he uses it.", ""],
        ["Selma", "", "Ordinary people cross a bridge, knowing what’s on the other side.", ""]],
      next: [[
        F("Who else did something that high?", "Man on Wire", "A man, a wire, and the space between two towers."),
        D("What’s my small version?", "Do one thing that makes your hands sweat", "Yours can be a phone call.", "Pick it now, before the credits have worn off.", "10 minutes")], [
        F("Who else goes in alone?", "Coraline", "A girl goes back through a very small door for her parents."),
        D("When was I braver than I felt?", "Give yourself a medal", "He got one.", "Draw it. Write what it’s for on the back.", "10 minutes")], [
        D("Who else was on the bridge?", "Read about one marcher", "The film only has time for a few of them, briefly.", "Look up Amelia Boynton Robinson, or John Lewis, who was 25.", "15 minutes"),
        F("Who said it plainly?", "I Am Not Your Negro", "James Baldwin’s words, over pictures you know.")]],
      habit: [["Watch the scene you usually look away from", "Once, with someone there.", "Then you’ve seen it."], ["Say what you really thought first", "Before you know what they think.", "You can still change your mind."]],
      yours: [["The scene that gives you courage", "You could act it out.", "Which scene?"], ["The bravest person you know", "They’d be surprised to hear it.", "Who is it?"]],
      pass: [["Watch something scary with someone scared", "You bring the blanket."], ["Tell someone you saw them be brave", "They thought nobody did."]] },
    play: { not: "120 012 012",
      start: [
        ["Tracy Chapman", "Tracy Chapman", "One voice, one guitar, a whole stadium gone quiet.", "Fast Car"],
        ["Highway 61 Revisited", "Bob Dylan", "Half his fans were furious that summer.", "Like a Rolling Stone"],
        ["To Pimp a Butterfly", "Kendrick Lamar", "Jazz, fury and doubt, when he could’ve played it safe.", "Alright"]],
      next: [[
        D("Did that really happen?", "Watch her at Wembley", "It’s 1988, and most people there had never heard of her.", "Look up Tracy Chapman at the Nelson Mandela birthday concert.", "5 minutes"),
        M("Who else sang what others wouldn’t?", "In Concert", "Nina Simone", "Mississippi Goddam", "She calls it a show tune. It isn’t.")], [
        D("What made them so angry?", "The night he plugged in", "People booed, and he came back out and sang.", "Read about Newport, 1965. Decide whose side you’re on.", "15 minutes"),
        M("Who went out on the road with him?", "Music from Big Pink", "The Band", "The Weight", "Then they went home and made this, very quietly.")], [
        M("What came before?", "good kid, m.A.A.d city", "Kendrick Lamar", "Swimming Pools (Drank)", "One day in Compton, told like a film."),
        D("What’s he saying?", "Read one verse slowly", "There’s more in there than you caught.", "Look up the words to “Alright.” Then play it again.", "10 minutes")]],
      habit: [["Sing in front of one person", "Once a week. The dog is a start.", "Look at them."], ["Ask someone to dance", "They can say no. You’ll live.", "Go early, while the floor’s empty."]],
      yours: [["The song you play before you knock", "One hand on the door.", "Which song?"], ["What you’d sing if you had to", "Right now, no warning.", "Which song?"]],
      pass: [["Clap first", "Someone always has to."], ["Sign up with someone who’s scared to go alone", "Open mic, choir, lesson one."]] },
    read: { not: "201 120 012", mid: ["What would you have done?", "What’s in her pack that she should leave behind?", "What does she complain about that you do, too?"],
      start: [
        ["I Am Malala", "Malala Yousafzai", "She wanted to go to school, and wouldn’t say otherwise.", ""],
        ["Wild", "Cheryl Strayed", "She’d never been backpacking. She walked 1,100 miles.", ""],
        ["The Diary of a Young Girl", "Anne Frank", "She’s funny, cross and hopeful, in a place she can’t leave.", ""]],
      next: [[
        D("What would I speak up about?", "Write to someone in charge", "School, council, landlord.", "Say what’s wrong and what you’d like instead. Five sentences.", "20 minutes"),
        B("Who else says it in a few pages?", "We Should All Be Feminists", "Chimamanda Ngozi Adichie", "You can finish it over one coffee.", "Who would you hand it to?")], [
        F("Is there a film?", "Wild", "Reese Witherspoon and a very large backpack.", "the 2014 film"),
        B("What else did she write?", "Tiny Beautiful Things", "Cheryl Strayed", "She answers strangers’ letters, and never once flinches.", "What would you write to her?")], [
        D("Could I be that honest?", "Keep a diary for one week", "For nobody else.", "Five lines a night. Include something you’d never say.", "5 minutes a night"),
        B("Who helped people hide?", "Number the Stars", "Lois Lowry", "A girl in Copenhagen, her best friend and one long night.", "What would you have carried in the basket?")]],
      habit: [["Read what you’re afraid of", "The letter, the bill, the test result.", "Open it. Then you know."], ["Ask the question everyone’s avoiding", "Kindly.", "Someone will thank you in the hallway."]],
      yours: [["The sentence you finally said", "You’d practiced it for years.", "What was it?"], ["The story you don’t usually tell", "You know who you’d tell.", "What’s it about?"]],
      pass: [["Tell someone about a time you were scared", "Leave in the scared part."], ["Stand next to someone", "You don’t have to say anything."]] } },
  friend: { word: "A good friend", says: "You show up.",
    near: "friend good-friend best-friend buddy pal friendship mate sister brother",
    own: { t: "Your next kindness", row: "Your own ways of showing up", field: "Who’s been on your mind?", stay: "Don’t say “let me know if you need anything.” Pick something and do it." },
    cook: { not: "210 201 120", time: ["40 minutes", "30 minutes", "20 minutes"],
      start: [
        ["Noodle soup for someone who’s sick", "", "You don’t have to cure them. You have to knock.", "Soften onion, carrot and celery. Add stock and shredded cooked chicken or chickpeas, simmer 15 minutes, and cook the noodles separately so they don’t go soft."],
        ["Cookie dough in the freezer", "", "Someone’s always one bad day away from needing one.", "Make a batch of chocolate chip cookie dough and freeze it in balls. Bake them from frozen at 350°F for about 14 minutes."],
        ["Sandwiches for two, eaten outside", "", "Better than a restaurant, and nobody rushes you.", "Good bread, something soft, something crunchy, something sharp. Wrap them tightly in paper and cut them through it."]],
      next: [[
        D("What else would help?", "Do one job while you’re there", "Dishes, trash, the dog.", "Don’t ask which. Just start on the dishes.", "15 minutes"),
        D("What if they don’t want company?", "Leave it and go", "That’s a visit, too.", "Text them from the car: “Soup’s on the step. No need to answer.”", "5 minutes")], [
        D("Who’s it for?", "Bake two and take them over", "Two is the right number.", "Go without a reason. Stay for one cookie.", "30 minutes"),
        D("What’s their favorite?", "Learn one friend’s order by heart", "You’ll be the one who remembered.", "Ask once. Write it in their contact card.", "1 minute")], [
        D("Where should we go?", "Find your bench", "Every friendship needs a spot.", "Try three. Choose the one with something to look at.", "An afternoon"),
        D("What if we made it monthly?", "Put it on the calendar", "“We must do this again” isn’t a plan.", "Pick the first Saturday. Send the invite now.", "2 minutes")]],
      habit: [["Text when you think of them", "Not later. Now.", "“Saw this and thought of you” is enough."], ["Cook with a friend on the phone", "Two kitchens, one conversation.", "Same day every week."]],
      yours: [["The meal you two always have", "Neither of you needs the menu.", "What is it?"], ["What your friends know you’ll bring", "They’ve stopped asking.", "What is it?"]],
      pass: [["Introduce two friends over dinner", "Then go do the dishes for a while."], ["Start a supper that rotates", "Everyone cooks once. Nobody cooks twice."]] },
    wear: { not: "012 210 120", time: ["30 minutes", "Whenever you find it", "Whenever you find it"],
      start: [
        ["A friendship bracelet", "", "You’re never too old, and it costs a dollar.", "Get embroidery thread in three colors. Knot the ends, tape them to a table, and braid."],
        ["Something you found for them", "", "You saw it and knew. That’s the present.", "Keep a short list of friends’ sizes and favorite colors on your phone. Check it when you’re thrifting."],
        ["The shirt from that trip", "", "The one only you two understand.", "It’s in a drawer somewhere. Wear it next time you see them."]],
      next: [[
        D("Could I do a fancier one?", "Learn the striped knot", "Every summer camp kid knows it.", "Search for a “candy stripe” bracelet and follow along with a video.", "1 hour"),
        D("Who had one of mine?", "Message someone from back then", "They probably remember yours, too.", "“Do you still have…” is a perfect first line.", "2 minutes")], [
        D("What have they mentioned?", "Listen for one hint", "People say what they’d like all the time.", "Write it down when they’ve gone.", "One week"),
        D("Does it have to be a birthday?", "Give it on a Tuesday", "It counts double.", "No wrapping, no speech.", "1 minute")], [
        D("Do we have a photo?", "Print one picture", "It’ll outlast the phone.", "A drugstore can do it in an hour. Write the date and the joke on the back.", "1 hour"),
        D("Where next?", "Plan one small trip", "A day counts.", "One of you picks the place, the other picks the food.", "15 minutes")]],
      habit: [["Tell them the truth in the fitting room", "Kindly, and before they pay.", "They’d do it for you."], ["Notice when they look different", "New hair, tired eyes.", "Then ask."]],
      yours: [["What you’ve borrowed for years", "You both know.", "What is it?"], ["What you’d lend them without asking why", "Car, couch, black dress.", "What is it?"]],
      pass: [["Be the one who zips them up", "Then walk in together."], ["Make bracelets with a kid", "Wear the one they give you."]] },
    watch: { not: "120 120 021",
      start: [
        ["Stand by Me", "", "Four boys go looking for one thing, and find another.", ""],
        ["Toy Story", "", "Two who can’t stand each other, until they have to.", ""],
        ["Thelma & Louise", "", "Two friends, one car, no going back.", ""]],
      next: [[
        D("Who did I know at twelve?", "Look one of them up", "They’re wondering about you, too.", "One message: a memory, and “how are you?”", "10 minutes"),
        F("Who else goes on an adventure?", "The Goonies", "A map, a cave and a lot of shouting.")], [
        F("Does it last?", "Toy Story 2", "What if you had to choose between them and forever?"),
        D("Who did I get wrong?", "Give someone a second look", "Your best friend might be somebody who annoyed you.", "Have one proper conversation with a person you’ve written off.", "15 minutes")], [
        F("Who’s that loyal now?", "Booksmart", "Two best friends try to fit four years of fun into one night."),
        D("Could we just drive?", "Take a road trip with no plan", "An hour out, an hour back.", "One of you drives, the other picks the turns.", "An afternoon")]],
      habit: [["Watch the same thing in different houses", "Press play together, then text through it.", "It’s nearly as good."], ["Let them tell you the plot", "The whole thing, badly.", "Ask questions."]],
      yours: [["Your film, as a pair", "You’ve got a bit you both do.", "Which film?"], ["Which one you are", "They’ve told you.", "Who are you, and who are they?"]],
      pass: [["Bring a third seat", "Someone who doesn’t have a pair."], ["Go with them to the film nobody else will see", "Don’t complain until the car."]] },
    play: { not: "120 021 120",
      start: [
        ["Traveling Wilburys, Vol. 1", "Traveling Wilburys", "Five famous friends, making a record for fun.", "Handle with Care"],
        ["the record", "boygenius", "Three friends who were each doing fine alone, and sound better together.", "Not Strong Enough"],
        ["A Night at the Opera", "Queen", "The quiet bass player wrote it for his wife.", "You're My Best Friend"]],
      next: [[
        M("What did one of them do on his own?", "Full Moon Fever", "Tom Petty", "Free Fallin'", "A couple of the others drop in, naturally."),
        D("What would our band be called?", "Name your group", "They all took fake names.", "Everyone gets a new first name. Use them all evening.", "10 minutes")], [
        M("Who else could do that?", "Crosby, Stills & Nash", "Crosby, Stills & Nash", "Helplessly Hoping", "Three voices that sound like one person."),
        D("Could we sing in harmony?", "Try one line together", "Somebody holds the tune, and somebody goes looking.", "Start with “Row, Row, Row Your Boat.” Really.", "10 minutes")], [
        M("What else were they up to?", "Sheer Heart Attack", "Queen", "Killer Queen", "One year earlier, and already showing off."),
        D("What’s our song?", "Pick one for each friend", "You’ll think of them whenever it’s on.", "Three friends, three songs. Tell them which is theirs.", "15 minutes")]],
      habit: [["Send one song, no explanation", "They’ll work it out.", "Friday’s a good day for it."], ["Sing on their voicemail", "Birthdays only, or any time at all.", "Badly is better."]],
      yours: [["The song that’s about you two", "It came on once, and that was that.", "Which song?"], ["Your shared playlist", "Neither of you ever takes anything off.", "What’s it called?"]],
      pass: [["Go to their thing", "The gig, the recital, the terrible open mic."], ["Dance first so they don’t have to", "Then hold out a hand."]] },
    read: { not: "120 021 120", mid: ["Are you Frog or Toad?", "Which of them would tell it differently?", "Where would you have drawn the line?"],
      start: [
        ["Frog and Toad Are Friends", "Arnold Lobel", "Five tiny stories. It takes ten minutes, and it’s all in there.", ""],
        ["My Brilliant Friend", "Elena Ferrante", "Two girls in Naples, always watching each other.", ""],
        ["Truth & Beauty", "Ann Patchett", "Two writers, a long friendship, and what it asked of them.", ""]],
      next: [[
        D("Who’s waiting for a letter?", "Send one by snail", "Frog does, and it takes four days.", "A real stamp. Say you’re glad they’re your friend.", "15 minutes"),
        B("Is there another?", "Frog and Toad Together", "Arnold Lobel", "Look out for the one about the cookies.", "Who do you know who’d need the string and the ladder?")], [
        B("What happens to them?", "The Story of a New Name", "Elena Ferrante", "It carries straight on, and so will you.", "Whose side are you on now?"),
        D("Who pushed me?", "Tell a friend what they started", "The class, the move, the haircut.", "“I’d never have done it without you.” Say which thing.", "5 minutes")], [
        B("What did her friend say?", "Autobiography of a Face", "Lucy Grealy", "Lucy’s own book, in her own words.", "What did you see that Ann left out?"),
        D("Is it even?", "Work out who usually calls", "It’s all right if it isn’t.", "If it’s always them, call. If it’s always you, call anyway.", "1 minute")]],
      habit: [["Remember the date", "The surgery, the interview, the anniversary of the hard thing.", "Put it in your phone for next year, too."], ["Ask the second question", "“Fine” is only the first answer.", "Then wait."]],
      yours: [["Your longest friendship", "You’ve both been several people.", "Who is it?"], ["What you two never have to explain", "One word does it.", "What’s the word?"]],
      pass: [["Write down how you met", "Both versions. They won’t match."], ["Say it out loud", "“I’m glad we’re friends.” It gets easier."]] } },
  parent: { word: "A good parent", says: "Someone’s learning from you.",
    near: "parent mother father mom dad mum stepdad stepmom grandparent grandma grandpa role-model",
    own: { t: "Your next memory to make", row: "Your own family things", field: "What do you hope they’ll remember?", stay: "It’ll be the small thing you did a hundred times." },
    cook: { not: "120 120 210", time: ["25 minutes", "30 minutes", "40 minutes"],
      start: [
        ["Saturday pancakes", "", "They’ll remember this longer than any present.", "Whisk a cup of flour, two teaspoons of baking powder, a spoonful of sugar, an egg, and a cup of milk. Cook in a little butter until bubbles pop, then flip."],
        ["Mac and cheese, not from a box", "", "One pot, and they’ll want to know how you did it.", "Boil half a pound of macaroni and drain. Melt two tablespoons each of butter and flour together, whisk in two cups of milk until thick, and stir in two cups of grated cheese."],
        ["Muffins they can stir", "", "Lumpy batter is what you want, so they can’t get it wrong.", "Mix two cups of flour, half a cup of sugar and a tablespoon of baking powder. Stir in an egg, a cup of milk, ⅓ cup of oil and a cup of berries. Bake at 375°F for 20 minutes."]],
      next: [[
        D("Who’s in charge?", "Give them one real job", "Cracking eggs is worth the shell.", "Pick a job that’s theirs every week.", "5 minutes"),
        D("What shape is that?", "Pancake weather", "Clouds, storms, one sun.", "They call the shape, and you do your best.", "15 minutes")], [
        D("Could something green go in?", "Peas, and no comment", "Don’t announce them.", "Stir in a cup of frozen peas. Say nothing either way.", "2 minutes"),
        D("What did I eat at their age?", "Make your childhood dinner", "Tell them who used to cook it.", "Get as close as you can. The wrong bowl is part of it.", "An evening")], [
        D("What if they chose?", "Let them pick what goes in", "Within reason. Mostly.", "Put out three good options. Any of them works.", "5 minutes"),
        D("Who gets the extra ones?", "Deliver them together", "They carry the plate.", "A neighbor, a teacher, the bus driver. Ask about allergies first.", "20 minutes")]],
      habit: [["One meal a day at a table", "Breakfast counts. So does cereal.", "No phones, yours included."], ["Ask for one good and one hard thing", "Everyone answers, you too.", "Don’t fix the hard one right away."]],
      yours: [["Your family’s Sunday thing", "They’ll do it with their own kids.", "What is it?"], ["What you put in their lunch", "A note, a joke, a cut-out star.", "What is it?"]],
      pass: [["Cook for another tired parent", "Deliver, don’t stay."], ["Hand them the recipe when they leave home", "In your writing."]] },
    wear: { not: "012 012 120", time: ["Whenever you find it", "Whenever you find it", "Whenever you find it"],
      start: [
        ["Clothes that can get dirty", "", "So you can say yes to the puddle.", "You already own them. Put them where you can reach them."],
        ["A dress-up box", "", "Hats, scarves, one terrible wig.", "Fill a box from the thrift store. Keep out anything with long cords or small loose parts if they’re little."],
        ["Something with big pockets", "", "For the rocks, the tissue and half a cracker.", "A roomy overshirt or a jacket. Check that the pockets close."]],
      next: [[
        D("What’s the best puddle nearby?", "Go out in the rain", "They were going to get wet anyway.", "Boots, no umbrella, towels by the door.", "30 minutes"),
        D("What did they find?", "Keep one thing from the walk", "A stick is a treasure if you say so.", "Put it on a shelf with the date.", "1 minute")], [
        D("Who am I today?", "Let them dress you", "All of it, including the hat.", "Wear it for at least an hour. Extra points for the mailbox.", "1 hour"),
        D("Could we put on a show?", "One act, one audience", "You’re the audience.", "Sit down, put the phone away, and clap at the end.", "20 minutes")], [
        D("What’s in there?", "Empty your pockets together", "It’s a museum of the week.", "Lay it all out. They’re the guide.", "10 minutes"),
        D("What do they need in theirs?", "Give them one thing to look after", "A key, a coin, a small flashlight.", "Tell them it’s an important job. Mean it.", "1 minute")]],
      habit: [["Let them choose their own clothes", "Yes, with the rain boots.", "Save your no for the weather."], ["Get down on the floor", "Knees will forgive you.", "Ten minutes, their game, their rules."]],
      yours: [["What they’ll remember you in", "It isn’t what you’d have picked.", "What is it?"], ["What you’ve kept of theirs", "It’s so small.", "What is it?"]],
      pass: [["Pass the good coat to the next family", "With a mitten in the pocket."], ["Tell a new parent they’re doing well", "They look tired. They are."]] },
    watch: { not: "120 120 012",
      start: [
        ["Finding Nemo", "", "He’ll cross an ocean. Learning to let go is harder.", ""],
        ["Inside Out", "", "What if sadness is the one who helps?", ""],
        ["Boyhood", "", "Filmed over 12 years, with the same boy. He grows up while you watch.", ""]],
      next: [[
        D("What could I let them do?", "Let them go first", "Down the slide, to the counter, across the street with you behind.", "One thing you usually do for them. Bite your tongue.", "5 minutes"),
        F("Which family’s most like ours?", "The Incredibles", "Two parents, three kids and one very long dinner.")], [
        D("Which one’s driving?", "Name the feeling", "Once it has a name, it’s smaller.", "“It looks like anger’s driving.” Then say who’s driving you.", "1 minute"),
        F("Who else gets it right?", "Up", "The first ten minutes, and then a small boy who won’t stop talking.")], [
        D("What will I forget?", "Take the same photo every year", "Same doorway, same day.", "Take the first one today. Be in it.", "5 minutes"),
        F("What’s it like from their side?", "Lady Bird", "A mother and daughter who love each other, loudly.")]],
      habit: [["Watch what they love, properly", "Learn the names of all the dinosaurs.", "Ask who’s the best one and why."], ["Stop it to talk", "“What would you have done?”", "One pause per film. More is a lesson."]],
      yours: [["Your family film", "Everyone does the voices.", "Which film?"], ["The line your family says", "Nobody else would get it.", "What is it?"]],
      pass: [["Take someone else’s kid along", "Their parents will sleep."], ["Show them you at their age", "There’s a tape somewhere."]] },
    play: { not: "210 201 120",
      start: [
        ["Singable Songs for the Very Young", "Raffi", "You’ll know it by Thursday. So will the neighbors.", "Down by the Bay"],
        ["Free to Be... You and Me", "Marlo Thomas and Friends", "It’s from 1972, and still ahead of some people.", "It's All Right to Cry"],
        ["Here Come the ABCs", "They Might Be Giants", "A kids’ record that won’t make you hide the speaker.", "Alphabet of Nations"]],
      next: [[
        D("Could we make up a verse?", "Rhyme something ridiculous", "A llama eating pajamas.", "Take turns. The worst one wins.", "10 minutes"),
        D("What did my parents sing?", "Find the song you were sung", "Someone in your family remembers.", "Ask. Get them to sing it down the phone, and record it.", "10 minutes")], [
        D("When did they last see me cry?", "Say how you feel, out loud", "“I’m sad today, and I’ll be all right.”", "It gives them the words for later.", "1 minute"),
        M("Who else sings to them like people?", "You'll Sing a Song and I'll Sing a Song", "Ella Jenkins", "You'll Sing a Song and I'll Sing a Song", "She sings a line, and you sing it back.")], [
        M("What do they sound like for grown-ups?", "Flood", "They Might Be Giants", "Birdhouse in Your Soul", "It’s sung by a night-light, so they’ll like it, too."),
        D("What do they want to hear?", "Hand over the music", "One whole car ride.", "No comments, no skipping. Ask what they like about it.", "One drive")]],
      habit: [["Sing the same song at bedtime", "You don’t need a good voice.", "They think yours is the best there is."], ["Dance in the kitchen while it cooks", "One song.", "Embarrassing them is fine, too."]],
      yours: [["The song that’s theirs", "You’ve sung it a thousand times.", "Which song?"], ["Your car song", "Everyone has a part.", "Which song?"]],
      pass: [["Sing it to someone else’s baby", "It works on them, too."], ["Go to the school concert and wave", "Both arms."]] },
    read: { not: "012 012 120", mid: ["Who’s the wild thing at your house?", "Which book are you trying first?", "What would today’s page say?"],
      start: [
        ["Where the Wild Things Are", "Maurice Sendak", "Max gets furious, goes away, and comes home. Supper’s still hot.", ""],
        ["The Read-Aloud Handbook", "Jim Trelease", "Why it matters, and what to read. Dip in anywhere.", ""],
        ["Operating Instructions", "Anne Lamott", "A new mother’s diary, very tired and very funny.", ""]],
      next: [[
        D("What do I do when they’re furious?", "Leave supper out", "He comes back when it’s safe to.", "After the next storm, say less. Put a plate down.", "One evening"),
        B("What else did he write?", "In the Night Kitchen", "Maurice Sendak", "Mickey falls into the batter. It makes perfect sense at bedtime.", "What would you bake in the night?")], [
        D("When do they stop wanting it?", "Read to a big kid", "Later than you’d think.", "Pick something funny. Start while they’re eating.", "10 minutes"),
        B("Does it work on grown-ups?", "The Enchanted Hour", "Meghan Cox Gurdon", "On reading out loud at every age.", "Who could you read to besides them?")], [
        D("What happened today?", "One line a day", "You think you’ll remember. You won’t.", "Something they said, word for word, and the date.", "1 minute"),
        B("Is it like this for everyone?", "All Joy and No Fun", "Jennifer Senior", "What children do to parents, for once.", "What surprised you?")]],
      habit: [["Read the same one again", "It’s the hundredth time for you.", "Let them turn the page."], ["Let them see you reading", "Not only your phone.", "Laugh out loud at least once."]],
      yours: [["The book that’s falling apart", "You could recite it.", "Which one?"], ["What you hope they heard", "You said it often enough.", "What is it?"]],
      pass: [["Read to the whole class", "Ask the teacher. They’ll say yes."], ["Save one book for their kids", "Write in the front of it."]] } },
  interesting: { word: "Interesting", says: "People want the seat next to yours.",
    near: "interesting fascinat unusual unique different mysterious eccentric quirky-interesting well-rounded conversational colorful",
    own: { t: "Your next odd thing", row: "Your own strange interests", field: "What can’t you stop telling people about?", stay: "Follow it past the point where it’s useful. That’s where it gets good." },
    cook: { not: "120 201 210", time: ["15 minutes", "10 minutes, then two days", "45 minutes"],
      start: [
        ["Welsh rarebit", "", "Cheese on toast with a 300-year-old joke in its name.", "Melt a tablespoon each of butter and flour, whisk in ⅓ cup of beer or milk, then a cup and a half of sharp cheddar, mustard and Worcestershire sauce. Spread on toast and broil until it bubbles."],
        ["Homemade mustard", "", "Almost nobody knows it’s this easy.", "Cover half a cup of mustard seeds with ¼ cup each of vinegar and water. Leave it for two days in the fridge, then blend with salt and a little brown sugar. It mellows after a few days."],
        ["Peanut stew", "", "Cooked all over West Africa, and never quite the same twice.", "Soften onion, garlic and ginger. Add canned tomatoes, chopped sweet potato, stock and half a cup of peanut butter. Simmer 30 minutes and finish with greens. Check nobody has a nut allergy."]],
      next: [[
        D("What’s the joke?", "Look up why it’s called that", "There was never any rabbit.", "Find out, then look up one more dish with a misleading name.", "10 minutes"),
        D("What did people really eat back then?", "Cook something from an old cookbook", "The instructions are half the fun. “A quantity of butter.”", "Your library or an online archive has plenty. Pick one from before 1920.", "An evening")], [
        D("What else do people always buy?", "Make one more thing from the fridge door", "Mayonnaise, ketchup, hot sauce.", "Pick the one you use most. Taste the two side by side.", "30 minutes"),
        D("What gives it the kick?", "Taste it every day for a week", "It’s fierce, then it isn’t.", "A tiny spoonful each day. Write one word for each.", "One week")], [
        D("Where’s it from?", "Follow the peanut", "It’s traveled farther than most people.", "Look up how it got from South America to West Africa, and then to North America.", "15 minutes"),
        D("Who makes the real one?", "Eat it where it’s someone’s home cooking", "Ask what they’d never put in it.", "Look for a Senegalese, Gambian or Ghanaian restaurant or market.", "An evening")]],
      habit: [["Learn one fact about your dinner", "Where it’s from, who named it.", "Share it only if it’s good."], ["Ask the person at the counter what they’d get", "They know.", "Then get that."]],
      yours: [["Your party ingredient", "You’ve got a story to go with it.", "What is it?"], ["The dish with the best story", "You’ve stopped exaggerating. Mostly.", "What is it?"]],
      pass: [["Hold a dinner where every dish has a story", "One each. True ones only."], ["Give someone a jar of something odd", "With instructions."]] },
    wear: { not: "210 021 102", time: ["Whenever you find it", "Whenever you find it", "Whenever you find it"],
      start: [
        ["A vintage pin", "", "Somebody wore it for something.", "Look in the glass case at thrift stores and flea markets. The strange ones are often the cheapest."],
        ["A chore coat", "", "Made for French workers, and borrowed by everyone since.", "Look for “bleu de travail,” or any boxy cotton work jacket. Faded is better."],
        ["A hat with a point of view", "", "It starts more conversations than you will.", "Try ten on. One of them will make you stand differently."]],
      next: [[
        D("What was it for?", "Work out what it means", "A union, a club, a race in 1961.", "Check the back for a maker’s name, then search the words on the front.", "15 minutes"),
        D("Who had it before me?", "Ask the person selling it", "They always know more than the label says.", "“What’s the story with this one?”", "A conversation")], [
        D("What are all the pockets for?", "Look up who wore it", "Every pocket had a job.", "Find one old photo of someone working in one.", "10 minutes"),
        D("What should live in them?", "Carry three odd things", "A pencil, a magnifying glass, a very small notebook.", "See which one you reach for first.", "One day")], [
        D("Where do hats like this come from?", "Learn the name of its shape", "Fedora, beret, bucket, boater.", "Look it up, along with who wore it first.", "10 minutes"),
        D("Can I keep it on all day?", "Wear it past the point of feeling silly", "It takes about two hours.", "Count the comments.", "One day")]],
      habit: [["Wear one thing with a question in it", "People can’t help asking.", "Have the short answer ready."], ["Look up what you’re wearing", "Tweed, seersucker, flannel.", "One word a week."]],
      yours: [["The thing strangers mention", "On trains, in lines, at the bank.", "What is it?"], ["Your strangest thing", "It has a drawer of its own.", "What is it?"]],
      pass: [["Give away the pin and its story", "Both, or it doesn’t count."], ["Ask someone about their tattoo", "The one they’d like to be asked about."]] },
    watch: { not: "201 120 210",
      start: [
        ["Searching for Sugar Man", "", "A singer nobody bought was a star in South Africa, and nobody told him.", ""],
        ["Being John Malkovich", "", "There’s a small door in an office, and it leads into an actor’s head.", ""],
        ["Parasite", "in Korean", "Watch the stairs. Everyone’s always going up or down.", ""]],
      next: [[
        D("Is that the whole story?", "Read what the film left out", "He’d had some fans in Australia, too.", "Look it up. Decide if you mind.", "15 minutes"),
        F("Who else sounds made up?", "Three Identical Strangers", "Three brothers meet by accident. Then it gets stranger.")], [
        F("What did they do next?", "Adaptation.", "A man can’t write a film about orchids, so he writes this."),
        D("Whose head would I pick?", "Spend 15 minutes as someone else", "That’s how long they get.", "Pick a person in your life. Walk through their morning in your mind.", "15 minutes")], [
        F("What else did he make?", "Memories of Murder", "Two detectives, one case and a last shot you won’t shake off.", "in Korean"),
        D("How did he plan it?", "See the drawings", "He drew the film before he shot it.", "Search for the “Parasite” storyboards, and compare one with the scene.", "10 minutes")]],
      habit: [["Watch the documentary about the odd thing", "Fonts, truffles, competitive anything.", "Ten minutes is a fair trial."], ["Ask people what they’re obsessed with", "Then let them go on.", "Everybody has something."]],
      yours: [["The film nobody you know has seen", "Your eyes light up.", "Which film?"], ["Your subject", "You could go on about it for an hour.", "What is it?"]],
      pass: [["Show someone the strangest one", "Say nothing first except “trust me.”"], ["Hold a five-minute talk night", "Everyone teaches one odd thing."]] },
    play: { not: "120 120 012",
      start: [
        ["The Velvet Underground & Nico", "The Velvet Underground & Nico", "Hardly anyone bought it at first. It went on to change everything.", "Sunday Morning"],
        ["Éthiopiques, Vol. 4", "Mulatu Astatke", "Ethiopian jazz that sounds like a detective film on another planet.", "Yèkèrmo Sèw"],
        ["Swordfishtrombones", "Tom Waits", "It sounds like a junkyard that learned to sing.", "16 Shells from a Thirty-Ought-Six"]],
      next: [[
        D("What’s the banana for?", "Look up the cover", "On the early ones, you could peel it.", "Andy Warhol made it. Find out what was underneath.", "5 minutes"),
        M("What happened to the singer?", "Transformer", "Lou Reed", "Walk on the Wild Side", "True stories about real people, sung very calmly.")], [
        D("What makes it sound like that?", "Hear the five notes", "Much Ethiopian music uses scales of five.", "Look up “tizita” and listen to one minute of it.", "5 minutes"),
        M("Who else was that good then?", "Expensive Shit", "Fela Kuti", "Water No Get Enemy", "From Lagos in 1975. Look up the title, too.")], [
        M("Where did he go from there?", "Rain Dogs", "Tom Waits", "Downtown Train", "The same junkyard, with better weather."),
        D("What’s he hitting?", "Find a sound in the garage", "Pipes, a brake drum, an old chair.", "Hit five things. Keep the best one.", "10 minutes")]],
      habit: [["Ask where a sound comes from", "That’s not a guitar. So what is it?", "Look it up while it’s still playing."], ["Listen to a radio station from somewhere else", "Plenty stream for free.", "Ten minutes, any language."]],
      yours: [["The album you’re always explaining", "You’ve got it down to one sentence.", "Which one?"], ["Your strange little genre", "It has about nine fans.", "What’s it called?"]],
      pass: [["Play someone the one they’ll hate at first", "Then again in a month."], ["Take over the music for an hour", "Nobody should recognize anything."]] },
    read: { not: "120 120 201", mid: ["Which patient would you like to have met?", "What have you already told someone about?", "Who were you broke with?"],
      start: [
        ["The Man Who Mistook His Wife for a Hat", "Oliver Sacks", "True stories about brains, told by a very kind doctor.", ""],
        ["Stiff", "Mary Roach", "What happens to bodies left to science. Funnier than it should be.", ""],
        ["Just Kids", "Patti Smith", "Two young artists with no money, in a New York that’s gone.", ""]],
      next: [[
        B("What about music?", "Musicophilia", "Oliver Sacks", "A man is struck by lightning and wakes up wanting a piano.", "What song is stuck in your head?"),
        D("What does my brain get wrong?", "Find your blind spot", "Everybody has one in each eye.", "Search for a “blind spot test.” All it takes is a dot and a cross.", "5 minutes")], [
        B("What else did she ask about?", "Packing for Mars", "Mary Roach", "Every question you were too polite to ask an astronaut.", "What would you miss most up there?"),
        D("What have I always wondered?", "Ask the embarrassing question", "Somebody has studied it.", "Write yours down. Then ask a librarian, who’s heard worse.", "15 minutes")], [
        B("What did she write next?", "M Train", "Patti Smith", "Coffee, detectives and long journeys to see small things.", "What would you travel that far to look at?"),
        D("Who was Robert?", "See his picture of her", "A white shirt, one jacket, some light on a wall.", "Look up Robert Mapplethorpe’s photo for “Horses.” It’s her on the cover.", "5 minutes")]],
      habit: [["Fall down one hole a week", "Click the link in the article in the link.", "Stop when you find something you’ll repeat."], ["Talk to one stranger", "About anything but the weather.", "“What’s that you’re reading?” never fails."]],
      yours: [["The story you get asked to tell again", "You know when to slow down.", "What’s it about?"], ["The three things you know a lot about", "They shouldn’t go together.", "What are they?"]],
      pass: [["Lend the odd one", "You’ll find out who your people are."], ["Make someone else the interesting one", "Ask the question that gets their best story."]] } },
  wellread: { word: "Well-read", says: "There’s always a book in your bag.",
    near: "well-read bookish literary literate reader bookworm scholar educated-reader",
    own: { t: "Your next book to chase", row: "Your own reading trails", field: "What do you want to read next, and why?", stay: "Start it tonight. Two pages is a start." },
    cook: { not: "201 210 120", time: ["45 minutes", "45 minutes", "40 minutes"],
      start: [
        ["Chowder, as in “Moby-Dick”", "", "There’s a whole chapter about it.", "Soften onion, celery and potatoes in butter. Cover with stock and simmer until tender. Add corn, or clams or white fish until just cooked, then a cup of milk. Warm it, but don’t boil it."],
        ["Sausages and peppers, all on one tray", "", "It cooks itself for half an hour. That’s a chapter.", "Toss sliced peppers and onions with oil and salt, lay sausages on top, and roast at 400°F for about 35 minutes, until pork reads 160°F. Chickpeas work instead."],
        ["Small cakes and tea, as in Proust", "", "One bite, and he remembers his whole childhood.", "Madeleines need their own pan, but the batter bakes in a muffin tin: two eggs, half a cup of sugar, ⅔ cup of flour, half a teaspoon of baking powder, some lemon zest and ⅓ cup of melted butter. 375°F for about 12 minutes."]],
      next: [[
        D("Does he really go on about it?", "Read chapter 15", "It’s called “Chowder,” and it’s very short.", "It’s free online. Read it while the pot’s on.", "10 minutes"),
        D("What else have they eaten in books?", "Cook one meal you’ve read about", "Somebody’s breakfast, somebody’s last supper.", "Pick a scene you remember. Get close enough.", "An evening")], [
        D("What else leaves my hands free?", "A dinner that only needs an oven", "Baked potatoes ask nothing of you.", "Prick, oil and salt four potatoes. Bake at 400°F for an hour. Read.", "An hour and ten minutes"),
        D("What do I read while it cooks?", "Keep a kitchen book", "Short things, with splashes on.", "Essays, poems, a food writer. Leave it by the salt.", "5 minutes")], [
        D("What would bring mine back?", "Find your own madeleine", "A cereal, a soup, one brand of cookie.", "Eat it slowly. Write down whatever turns up.", "15 minutes"),
        D("What did he actually say?", "Read just that page", "It’s near the start, luckily.", "Search for “Proust madeleine passage.” One very long sentence at a time.", "10 minutes")]],
      habit: [["Read the introduction to the cookbook", "That’s where the good writing is.", "One chapter with breakfast."], ["Prop a book up at lunch", "Table manners are off if you’re alone.", "Use a clothespin."]],
      yours: [["Your reading snack", "It doesn’t leave marks. Or it does.", "What is it?"], ["The dish you know from a book", "You’d never have made it otherwise.", "Which book?"]],
      pass: [["Cook dinner from the book your friend’s reading", "Don’t say why. See if they notice."], ["Put a cookbook in someone’s bedside pile", "They’re stories, too."]] },
    wear: { not: "210 021 120", time: ["Whenever you find it", "Whenever you find it", "Whenever you find it"],
      start: [
        ["A coat with a book-sized pocket", "", "You’re never stuck waiting again.", "Take a paperback to the shop and try it. Inside pockets count."],
        ["Thick reading socks", "", "Cold feet have ended more books than bad endings.", "Wool, or a wool mix. Buy them for the couch, not for show."],
        ["A tote from a bookshop or library", "", "People will ask about the shop, then the book.", "Many cost only a few dollars, and the money goes to the right place."]],
      next: [[
        D("What fits?", "Find a pocket-sized edition", "They used to print them for exactly this.", "Look for small old paperbacks at a used bookshop. Often a dollar or two.", "30 minutes"),
        D("Where do I lose ten minutes?", "Read in one line this week", "The bank, the bus, the school gate.", "Phone in the bag, book in the hand.", "10 minutes")], [
        D("Where do I read best?", "Set up one chair", "A light, a blanket, somewhere for the cup.", "Move the lamp first. It’s nearly always the lamp.", "15 minutes"),
        D("What else gets in the way?", "Leave your phone in the kitchen", "Not on silent. In the kitchen.", "Try one hour.", "1 hour")], [
        D("What’s in the bag?", "Choose this week’s three", "One you should, one you want, one you grabbed.", "Go to the library with no list. Ten minutes, three books.", "10 minutes"),
        D("Where’s the good bookshop?", "Find one you’ve never been in", "Ask what the staff are reading.", "Look for a handwritten card on the shelf. Take that one.", "An hour")]],
      habit: [["Never leave without a book", "Even to the dentist.", "Especially to the dentist."], ["Use anything as a bookmark", "Receipts, feathers, boarding passes.", "Leave it in there when you’re done."]],
      yours: [["What you read in", "Nobody’s meant to see it.", "What is it?"], ["What’s always in your bag", "Besides the book.", "What is it?"]],
      pass: [["Leave a good bookmark in a library book", "With one line for the next person."], ["Give someone your old bag", "With the first book in it."]] },
    watch: { not: "120 210 021",
      start: [
        ["Dead Poets Society", "", "He tells them to stand on the desk. You’ll want to.", ""],
        ["84 Charing Cross Road", "", "A New York writer and a London bookshop send letters for 20 years.", ""],
        ["Can You Ever Forgive Me?", "", "A broke writer starts faking letters from famous ones. She’s very good at it.", ""]],
      next: [[
        F("What about a real poet?", "Bright Star", "John Keats, the girl next door, and almost no time."),
        D("What’s the poem?", "Read “O Me! O Life!”", "It’s the one about what you’ll add.", "It’s by Walt Whitman, free online, and shorter than a text thread.", "5 minutes")], [
        B("Were they real?", "84, Charing Cross Road", "Helene Hanff", "The actual letters. You’ll finish it in an evening.", "What would you have ordered?"),
        D("Is there a shop like that near me?", "Write to a bookseller", "They love a difficult question.", "Tell them three books you loved. Ask for a fourth.", "10 minutes")], [
        D("Could I fake one?", "Write in someone else’s voice", "It’s the fastest way to see how they do it.", "One paragraph about your morning, as your favorite author.", "15 minutes"),
        F("Who else stole a story?", "The Talented Mr. Ripley", "He’d rather be a fake somebody than a real nobody.")]],
      habit: [["Read it first", "Or after. Just do both.", "Then argue about the ending."], ["Stay for “based on the book by”", "Write the name down.", "That’s your next one."]],
      yours: [["The film that beat the book", "Say it quietly.", "Which film?"], ["The book you’d never let them film", "You’ve cast it anyway.", "Which book?"]],
      pass: [["Run a book-then-film night", "Nobody’s in trouble if they only did one."], ["Find the book for someone who loved the film", "They’ll say they’re not a reader. Watch."]] },
    play: { not: "021 120 120",
      start: [
        ["Blood on the Tracks", "Bob Dylan", "Ten songs, most of them short stories. He won a Nobel Prize for this sort of thing.", "Tangled Up in Blue"],
        ["The Kick Inside", "Kate Bush", "She was a teenager when she wrote it, as the ghost at the window.", "Wuthering Heights"],
        ["Hadestown", "Anaïs Mitchell", "An old Greek story, set somewhere hot and hard up.", "Wait for Me"]],
      next: [[
        D("Is it literature?", "Hear his side", "He talks about three books he read at school.", "Look up his Nobel lecture. Decide for yourself.", "30 minutes"),
        M("Who else sings like a novel?", "Astral Weeks", "Van Morrison", "Sweet Thing", "Nobody’s sure what it’s about, including him.")], [
        D("Does she get it right?", "Read the window scene", "It’s in chapter 3, and it’s scarier than you remember.", "It’s free online. Play the song again straight after.", "15 minutes"),
        M("Who else brings up poets?", "The Queen Is Dead", "The Smiths", "Cemetry Gates", "Keats and Yeats take one side, Wilde takes the other.")], [
        D("What’s the old story?", "Read about Orpheus", "One rule: don’t look back.", "Find any short telling. Then listen for where she changes it.", "10 minutes"),
        M("Who else did the reading first?", "Let England Shake", "PJ Harvey", "The Words That Maketh Murder", "She spent years on books and letters about war before she wrote it.")]],
      habit: [["Read the words like a page", "No music.", "See which ones stand up on their own."], ["Try an audiobook on a walk", "It counts. Anyone who says it doesn’t is wrong.", "Start with one read by the author."]],
      yours: [["The best line in any song", "You’d put it in a book.", "What is it?"], ["What you play while you read", "No words, or words you don’t know.", "What is it?"]],
      pass: [["Give someone a song and the book it came from", "In that order."], ["Read a poem to someone in the car", "At a red light, or when you’re parked."]] },
    read: { not: "201 120 102", mid: ["Do you trust him yet?", "Which one did you want to keep going?", "Who do you think she is?"],
      start: [
        ["The Odyssey", "Homer, translated by Emily Wilson", "A long way home, in plain, quick English.", ""],
        ["Interpreter of Maladies", "Jhumpa Lahiri", "Nine short stories. You can read one before bed.", ""],
        ["Beloved", "Toni Morrison", "A house has a ghost in it, and the ghost has a reason. It’s hard going, and worth it.", ""]],
      next: [[
        B("What did she think of him?", "Circe", "Madeline Miller", "The witch gets her own book, and it’s about time.", "Who else in the story deserves one?"),
        D("How different can it be?", "Compare three first lines", "Everyone has to choose what to call him.", "Find the opening in three translations. Say which man you’d follow.", "15 minutes")], [
        B("Did she write a long one?", "The Namesake", "Jhumpa Lahiri", "A boy is named after a Russian writer, and never quite forgives it.", "What do you know about your own name?"),
        D("Who’s he named after?", "Read “The Overcoat”", "A small man saves up for a coat.", "It’s by Nikolai Gogol, short, and free online.", "45 minutes")], [
        B("Where else can I start with her?", "Song of Solomon", "Toni Morrison", "A man goes looking for gold and finds his family.", "What have you found out about yours?"),
        D("Was it based on someone?", "Read about Margaret Garner", "Morrison found her in an old newspaper story.", "Look her up when you’ve finished, not before.", "15 minutes")]],
      habit: [["Keep one going at all times", "One in the bag, one by the bed.", "They can be very different."], ["Follow the trail", "The book the book mentions.", "That’s how it’s really done."]],
      yours: [["The three you’d make everyone read", "You’ve thought about this.", "Which three?"], ["The big one you still mean to read", "Everybody has one.", "Which one?"]],
      pass: [["Take someone to get a library card", "Any age. It’s still free."], ["Start a book club with one rule", "You can come if you haven’t finished."]] } },
  healthy: { word: "Healthy", says: "You look after yourself.",
    near: "healthy health fit athletic energetic active vibrant well-rested in-shape glowing sporty",
    own: { t: "Your next good habit", row: "Your own good habits", field: "What would feel good tomorrow?", stay: "Small and often beats big and once. If something hurts or worries you, ask a doctor." },
    cook: { not: "210 021 120", time: ["35 minutes", "20 minutes", "15 minutes"],
      start: [
        ["A tray of vegetables, roasted hard", "", "If you don’t like vegetables, you may have only met them boiled.", "Cut broccoli, carrots or cauliflower small. Toss with oil and salt, spread out with space between, and roast at 425°F for 25 minutes, until the edges are dark."],
        ["A bowl with everything in it", "", "A grain, a bean, something green, something crunchy.", "Start with cooked rice or barley and a can of beans. Add raw or leftover vegetables, a handful of nuts or seeds, and plenty of dressing."],
        ["Salmon and greens in one pan", "", "Fifteen minutes, one thing to wash.", "Cook a bunch of chopped greens with garlic and oil until soft. Lay the fish on top, cover, and cook gently for about 8 minutes, until it reads 145°F. White beans work instead."]],
      next: [[
        D("What can I put on them?", "One sauce that goes on everything", "You’ll eat more of anything with a sauce on it.", "Stir tahini with lemon, garlic, salt and water until it pours.", "5 minutes"),
        D("What’s good right now?", "Buy what’s in season", "It’s cheaper, and it tastes of something.", "Ask at a market or check what’s piled highest. Roast that.", "20 minutes")], [
        D("What’s my dressing?", "Shake one in a jar", "Three parts oil, one part something sharp.", "Add mustard and salt, close the lid, and make some noise.", "3 minutes"),
        D("What haven’t I eaten this week?", "Eat five colors in a day", "It’s a game, not a rule.", "Count as you go. Orange chips don’t count.", "One day")], [
        D("Is there a cheaper fish?", "Open a good can", "Sardines, mackerel, canned salmon.", "Mash it on hot toast with lemon and black pepper.", "5 minutes"),
        D("What else likes greens?", "Put a handful in something you already make", "Soup, eggs, pasta, beans.", "Stir it in for the last two minutes.", "2 minutes")]],
      habit: [["Add something before you take anything away", "A piece of fruit, a glass of water.", "It’s kinder, and it lasts."], ["Eat sitting down", "Off a plate, not over the sink.", "It takes the same time."]],
      yours: [["The good thing you actually crave", "Nobody made you.", "What is it?"], ["Your busy-night dinner", "It’s faster than ordering in.", "What is it?"]],
      pass: [["Cook a pot of something good for a new parent", "They haven’t had a vegetable in days."], ["Grow one thing with someone", "A pot of basil counts."]] },
    wear: { not: "120 012 201", time: ["Whenever you find it", "Whenever you find it", "Whenever you find it"],
      start: [
        ["Shoes you’ll want to move in", "", "The right ones make you look for the stairs.", "Go by comfort, not looks. A running shop will often watch you walk for free."],
        ["Something you can stretch in", "", "You won’t do it in stiff jeans.", "Old sweatpants are perfect. Leave them where you’ll trip over them."],
        ["Pajamas you’re glad to get into", "", "They tell your brain the day’s over.", "Soft and loose, and not the shirt from the marathon you didn’t run."]],
      next: [[
        D("How far is it, really?", "Walk somewhere you usually drive", "It’s nearly always closer than you think.", "Pick one errand under a mile.", "30 minutes"),
        D("When’s my best time?", "Try morning, noon and evening", "One of them will feel easy.", "Ten minutes each, on three days.", "Three days")], [
        D("What feels stiff?", "Five minutes on the floor", "You’ll find out what your back’s been putting up with.", "Move slowly, and stop before it hurts. A free beginner’s video helps.", "5 minutes"),
        D("Can I stand on one leg?", "Balance while you brush your teeth", "It’s harder than it looks.", "One leg for the top, the other for the bottom. Stay near the sink.", "2 minutes")], [
        D("What keeps me up?", "Put the phone to bed first", "Somewhere that isn’t your room.", "A cheap alarm clock solves the only good excuse.", "One night"),
        D("How much do I need?", "Go to bed at the same time for a week", "Then see when you wake up by yourself.", "Pick a time you can keep. Weekends, too.", "One week")]],
      habit: [["Lay your walking things by the door", "Then it’s already decided.", "Shoes facing out."], ["Go outside before noon", "Ten minutes of daylight.", "Coffee can come, too."]],
      yours: [["What you move in", "It’s falling apart, and you love it.", "What is it?"], ["What you change into to switch off", "The day comes off with the shoes.", "What is it?"]],
      pass: [["Get someone out for a walk", "“I’m outside” works better than “we should.”"], ["Pass on the gear you didn’t use", "Someone’s about to start."]] },
    watch: { not: "210 120 021",
      start: [
        ["Chef", "", "He gets his joy back, one sandwich at a time. Don’t watch it hungry.", ""],
        ["Chariots of Fire", "", "Two men who run for very different reasons.", ""],
        ["The Biggest Little Farm", "", "Two people, tired soil and a lot of ducks.", ""]],
      next: [[
        F("Who else cooks like that?", "Big Night", "Two brothers, one restaurant and one enormous meal."),
        D("Could I make the grilled cheese?", "Make one like it matters", "He does, and it’s only for his son.", "Butter the outside, low heat, more patience than you think.", "15 minutes")], [
        D("Why do I move?", "Find your reason", "“I should” runs out by February.", "Finish the sentence: “I feel better when I…”", "5 minutes"),
        F("Who else just turned up and tried?", "Cool Runnings", "A bobsled team from somewhere with no snow.")], [
        D("Where does mine come from?", "Meet someone who grew your food", "They’ll tell you how to cook it, too.", "Find a farmers’ market. Ask what’s been good this week.", "30 minutes"),
        F("Who else lives by the land?", "Honeyland", "A beekeeper takes half and leaves half for the bees.", "in Turkish")]],
      habit: [["Stretch during the credits", "You’ve been sitting for two hours.", "Everyone, on the floor."], ["One episode, then bed", "The next one will still be there.", "Turn off the thing that plays it for you."]],
      yours: [["What you watch to feel better", "Doctor’s orders, if the doctor were you.", "What is it?"], ["The scene that makes you want to run", "Out the door, tonight.", "Which scene?"]],
      pass: [["Have a walk-and-talk instead of a film", "The review happens on the way."], ["Cook what they cooked", "Then watch it again with someone."]] },
    play: { not: "120 120 210",
      start: [
        ["Discovery", "Daft Punk", "Try standing still. You can’t.", "One More Time"],
        ["Ambient 1: Music for Airports", "Brian Eno", "Seventeen minutes that slow everything down.", "1/1"],
        ["Exodus", "Bob Marley & The Wailers", "You’ll believe him, for three minutes at least.", "Three Little Birds"]],
      next: [[
        M("Where did they start?", "Homework", "Daft Punk", "Around the World", "Three words, a hundred and some times."),
        D("Does dancing count?", "Three songs, all out", "It counts.", "Shut the curtains if it helps. Stop when you’re grinning.", "12 minutes")], [
        D("Could I breathe like that?", "Breathe out for longer than you breathe in", "Your shoulders will drop by themselves.", "In for four, out for six, for as long as it’s comfortable.", "3 minutes"),
        M("Who else takes their time?", "Promises", "Floating Points, Pharoah Sanders & The London Symphony Orchestra", "Movement 1", "Seven notes, coming back again and again.")], [
        M("What came earlier?", "Catch a Fire", "Bob Marley & The Wailers", "Stir It Up", "The one that took them around the world."),
        D("What am I worrying about?", "Write it down and close the book", "It’ll keep until morning.", "Everything on your mind, one line each. Then put the pen away.", "5 minutes")]],
      habit: [["Walk for one album side", "Out for half of it, back for the rest.", "No headphones near traffic."], ["Turn it down an hour before bed", "The lights, too.", "Same three songs, if you like."]],
      yours: [["The song that gets you moving", "By the second beat.", "Which song?"], ["What you fall asleep to", "You’ve never heard the end.", "What is it?"]],
      pass: [["Make someone a walking playlist", "Start slow, end slow."], ["Take a friend to a class", "Neither of you knows the steps."]] },
    read: { not: "201 120 012", mid: ["Which rule is your grandmother’s?", "Who would you have run beside?", "What are you resting from?"],
      start: [
        ["Food Rules", "Michael Pollan", "Very short, very sensible, and you can read it standing up.", ""],
        ["Born to Run", "Christopher McDougall", "A man asks why his foot hurts, and ends up in a race in a canyon.", ""],
        ["Wintering", "Katherine May", "On resting when life goes cold, and not feeling guilty.", ""]],
      next: [[
        D("What would my rules be?", "Write three of your own", "They should make you smile, not feel bad.", "“Nothing eaten in the car” is a good one. Put them on the fridge.", "10 minutes"),
        B("Where does it all come from?", "The Omnivore’s Dilemma", "Michael Pollan", "He follows four meals back to where they began.", "Which meal is closest to yours?")], [
        B("Who else runs and writes?", "What I Talk About When I Talk About Running", "Haruki Murakami", "A novelist explains why he goes out every day.", "What do you do every day?"),
        D("Could I run for one minute?", "Run one, walk two", "Slow enough to talk.", "Repeat for 15 minutes. If you’ve been unwell or it’s been years, check with a doctor first.", "15 minutes")], [
        D("What does rest look like for me?", "Do nothing for ten minutes", "Not scrolling. Nothing.", "Lie down or look out of a window.", "10 minutes"),
        B("Who else goes outside to feel better?", "The Outrun", "Amy Liptrot", "A woman comes home from the city to an island, and gets sober.", "What does she notice now that she missed before?")]],
      habit: [["Read in bed, not a screen", "You’ll be out in ten pages.", "Lose your place. It’s fine."], ["Write down one good thing your body did", "Climbed, carried, slept.", "One line a night."]],
      yours: [["What rest means to you", "It took you years to work out.", "What is it?"], ["The habit that stuck", "You don’t even think about it now.", "What is it?"]],
      pass: [["Ask someone how they’re sleeping", "It’s a better question than “how are you?”"], ["Go with someone to the appointment", "Sit in the waiting room. Bring a book."]] } }
};
for (const [id, J] of Object.entries(TYPED)) {
  TRAITS.push({ id, word: J.word, says: J.says, typed: true, picks: Object.fromEntries(Object.keys(PATH).map(f => [f, J[f].start])) });
  NEAR[id] = J.near;
  build(id, J);
}
