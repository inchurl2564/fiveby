// Curious, all the way down. Five parts of life across, five steps deep, and then their own questions.
// Step: { id, t: title, by, why, how, time, slow: takes days or weeks, mid: something for the middle of it,
//         times: how often before it's a habit, field: what to ask them to write, next: [[question, step], [question, step]] }
const STEPS = ["Try it", "Follow it", "Make it a habit", "Make it yours", "Pass it on"];

const PATH = {
  cook: {
    name: "Cook", did: "I’ve made it",
    start: [
      { id: "broth", t: "Mushroom broth with noodles", why: "Deep flavor from the stems most people throw out.", how: "Brown mushrooms and their stems well. Add water, garlic and soy sauce, simmer 30 minutes, and pour over noodles.", time: "45 minutes", next: [
        ["Why does it taste so deep?", { id: "dashi", t: "Dashi", why: "Two or three ingredients, and the same depth. It has a name: umami.", how: "Soak a piece of kombu (dried kelp) in water for 30 minutes. Warm it gently, take the kombu out before it boils, add dried shiitake or bonito flakes, and strain. Taste it next to your broth.", time: "1 hour" }],
        ["What else do we throw out?", { id: "scraps", t: "Stock from scraps", why: "Onion ends, carrot peels and herb stems turn out to be dinner.", how: "Keep a bag of vegetable scraps in the freezer. When it’s full, cover with water, simmer 45 minutes and strain.", time: "An hour, once the bag is full" }]] },
      { id: "pickles", t: "Quick pickles", why: "Kitchen science you can eat by tonight.", how: "Heat equal parts vinegar and water with a spoon each of salt and sugar. Pour over sliced cucumber or onion and chill for an hour.", time: "10 minutes, plus an hour to chill", next: [
        ["What if I leave out the vinegar?", { id: "kraut", t: "Sauerkraut", why: "Cabbage, salt and time. It makes its own sourness.", how: "Shred a cabbage and rub in 2% of its weight in salt. Pack it in a clean jar, keep it under its own liquid at room temperature, and taste it after a week. If you see mold or it smells wrong, throw it out.", time: "A week or more", slow: 1, mid: "Taste a little every couple of days. What’s changing?" }],
        ["What else could I pickle?", { id: "three", t: "Three pickles at once", why: "Same liquid, three vegetables, three different results.", how: "Try carrots, radishes and green beans. Guess which will be best before you taste.", time: "30 minutes" }]] },
      { id: "zaatar", t: "Za’atar flatbread", why: "One jar of herbs and sesame that raises questions.", how: "Mix za’atar with olive oil, spread it on flatbread, and bake until the edges are crisp.", time: "15 minutes", next: [
        ["What’s in that jar?", { id: "blend", t: "Your own za’atar", why: "Take it apart, then put it back together your way.", how: "Mix dried thyme, toasted sesame seeds, sumac and salt. Change one amount and taste again.", time: "15 minutes" }],
        ["Who else tops their bread?", { id: "breads", t: "A flatbread from somewhere else", why: "Nearly everyone has one. Find out what they put on it.", how: "Pick a country you’re curious about and look up its flatbread. Buy the bread if you like, and make the topping.", time: "An evening" }]] },
      { id: "apples", t: "Three apples, side by side", why: "No cooking. You’ve just never tasted them together.", how: "Buy three kinds. Taste each one slowly and find a word for it.", time: "10 minutes", next: [
        ["Why are they so different?", { id: "heat", t: "The same three, baked", why: "Heat changes each one in its own way.", how: "Bake all three at 375°F for about 40 minutes. Which one keeps its shape?", time: "1 hour" }],
        ["What else have I never compared?", { id: "compare", t: "Three of something you buy every week", why: "Butter, bread, tomatoes, coffee. You choose.", how: "Taste them without looking at the labels, then see which you liked.", time: "20 minutes" }]] }],
    not: [["Too much work", ["apples", "pickles", "zaatar"]], ["Not my flavors", ["apples", "zaatar", "pickles", "broth"]], ["I can’t eat that", ["apples", "pickles", "zaatar", "broth"]]],
    rest: "I’m just not a cook",
    one: [["One flavor", "Find one other dish built on that flavor, and make it."], ["How it’s made", "Make it again and change just one thing. See what happens."], ["Where it’s from", "Look up who first made it, and what else they cook."]],
    habit: [["Buy one thing you’ve never cooked", "Every so often, bring home a vegetable, spice or bean you can’t name yet.", "Ask someone at the shop what they’d do with it."], ["Taste before you salt, and after", "It’s how cooks learn what each thing is doing.", "Taste, add a little, taste again. Do it with lemon too."]],
    yours: [["A dish you worked out yourself", "No recipe. Just what you’ve noticed along the way.", "What do you call it?"], ["Crack a dish you love", "Something from a restaurant that you want to understand.", "Which dish?"]],
    pass: [["Teach someone to make it", "Hand them the spoon, and tell them what you noticed."], ["Cook for someone who’s never tried it", "Watch their face. Ask what they taste."]]
  },
  wear: {
    name: "Wear", did: "I’ve worn it",
    start: [
      { id: "old", t: "Something old with a story", why: "People will ask, and you’ll have an answer.", how: "Try a flea market or thrift store, or ask a relative what they’ve kept.", time: "An afternoon", next: [
        ["Where did it come from?", { id: "date", t: "Find out how old it is", why: "Labels, zippers and stitching all give it away.", how: "Look up the brand and how its labels changed over the years.", time: "Half an hour" }],
        ["Who wore it before me?", { id: "photo", t: "An old photo of someone wearing one", why: "How they wore it, and where they were going.", how: "Start with your own family’s albums, then try a library’s photo archive.", time: "Half an hour" }]] },
      { id: "watch", t: "A simple watch", why: "A small detail that people notice.", how: "Look for a used one with a plain face. A new strap makes it yours.", time: "An afternoon", next: [
        ["How does it keep time?", { id: "inside", t: "See inside one", why: "It’s either tiny gears or a crystal that never stops shaking.", how: "Watch a video of one being taken apart, or ask a repair shop if you can look.", time: "20 minutes" }],
        ["Why do they look like that?", { id: "purpose", t: "What it was made for", why: "Pilots, divers and nurses all needed something different.", how: "Find out who first wore the kind you have.", time: "20 minutes" }]] },
      { id: "scarf", t: "A patterned scarf", why: "The closer you look, the better it gets.", how: "Keep everything else plain and let it do the talking.", time: "One ordinary day", next: [
        ["What is that pattern?", { id: "pattern", t: "Name the pattern", why: "Paisley, ikat, tartan. Most have come a long way.", how: "Look it up and see where it started.", time: "20 minutes" }],
        ["Printed or woven?", { id: "weave", t: "Turn it over", why: "The back tells you how it was made.", how: "Compare the back of five things you own. Which have the pattern all the way through?", time: "15 minutes" }]] },
      { id: "labels", t: "Read the labels in your closet", why: "You already own the first clue.", how: "Take out five things you love. What are they made of, and where?", time: "10 minutes", next: [
        ["Why do I love those five?", { id: "common", t: "What they have in common", why: "It might be the cloth, the color or the fit. That’s your taste.", how: "Lay them out together and look until you see it.", time: "10 minutes" }],
        ["Who made them?", { id: "maker", t: "Follow one back", why: "Someone sewed it. See how far back you can get.", how: "Start with the brand and the country on the label.", time: "Half an hour" }]] }],
    not: [["Too expensive", ["labels", "scarf", "old"]], ["Not comfortable", ["labels", "watch", "scarf"]], ["Not me", ["labels", "watch", "scarf", "old"]]],
    rest: "I don’t care about clothes",
    one: [["The color", "Wear that color near your face three different ways. What changes?"], ["How it’s made", "Look up how that cloth is made, from the beginning."], ["Its history", "Find out who wore it first, and why."]],
    habit: [["Ask someone about what they’re wearing", "Most people have a story and rarely get asked.", "Try “Where did you find that?”"], ["Mend it before you replace it", "You’ll never look at a seam the same way.", "Start with a button. Then a hem."]],
    yours: [["Something you changed yourself", "Dyed, cut, patched or mended until it’s yours.", "What did you change?"], ["The piece with your story", "The one you’d explain to a stranger.", "Which piece?"]],
    pass: [["Hand something on, with its story", "Give away a piece you love, and tell them about it."], ["Take someone thrifting", "Teach them what to look for."]]
  },
  watch: {
    name: "Watch", did: "I’ve watched it",
    start: [
      { id: "matrix", t: "The Matrix", why: "It all starts with one good question.", how: "Give it 20 minutes. Check your library and the free streaming services first.", time: "An evening", next: [
        ["Where did it come from?", { id: "ghost", t: "Ghost in the Shell", by: "the 1995 film", why: "One of the films that inspired it. See what they borrowed.", how: "It’s animated, short, and not for kids.", time: "Under an hour and a half" }],
        ["What if none of this is real?", { id: "truman", t: "The Truman Show", why: "The same question, with a much nicer lawn.", how: "Look up Plato’s cave first. It takes five minutes.", time: "An evening" }]] },
      { id: "knives", t: "Knives Out", why: "Everything you need is in plain sight.", how: "Give it 20 minutes, and trust nobody.", time: "An evening", next: [
        ["How did they hide it?", { id: "rewatch", t: "Knives Out, again", why: "Now that you know, watch the faces.", how: "Look for three clues you walked right past.", time: "An evening" }],
        ["Who did this first?", { id: "orient", t: "Murder on the Orient Express", by: "the 1974 film", why: "A snowbound train, and everyone has a reason.", how: "Write down your guess before the end.", time: "An evening" }]] },
      { id: "arrival", t: "Arrival", why: "A linguist listens when everyone else panics.", how: "Give it 20 minutes. It’s quiet on purpose.", time: "An evening", next: [
        ["Can a language change how you think?", { id: "chiang", t: "Story of Your Life", by: "Ted Chiang", why: "The short story it’s based on. It explains more, and hurts more.", how: "It’s in a collection called Stories of Your Life and Others.", time: "About two hours" }],
        ["What if they really came?", { id: "contact", t: "Contact", why: "A more hopeful answer to the same question.", how: "Give it 20 minutes.", time: "An evening" }]] },
      { id: "octopus", t: "My Octopus Teacher", why: "A man visits the same octopus for the better part of a year.", how: "A gentle one. No villains, though nature isn’t always kind.", time: "Under an hour and a half", next: [
        ["What else is down there?", { id: "blue", t: "Blue Planet II, one episode", why: "Start with “The Deep.” Almost nobody has been there.", how: "Look up one creature you didn’t believe.", time: "An hour" }],
        ["How do you film that?", { id: "making", t: "How they filmed it", why: "Holding your breath turns out to be part of the job.", how: "Look for an interview with the filmmaker, Craig Foster.", time: "20 minutes" }]] }],
    not: [["Too slow", ["knives", "matrix", "octopus"]], ["Too dark or violent", ["octopus", "knives", "arrival"]], ["Overhyped", ["arrival", "octopus", "knives", "matrix"]]],
    rest: "I don’t really watch things",
    one: [["How it looked", "Find out who shot it, and look up one other film they made."], ["The idea", "Look up where the idea came from. There’s nearly always something older."], ["The music", "Listen to the score by itself. Can you see the scenes?"]],
    habit: [["After a film, look up one thing", "One thing you wondered about while you watched.", "Keep it to five minutes. The rabbit hole is optional."], ["Watch from a new country", "Somewhere you’ve never seen a film from.", "Subtitles stop being work after about ten minutes."]],
    yours: [["Explore someone on your own", "A director, a country or a kind of film that you keep coming back to.", "Who or what?"], ["Your own double bill", "Two films that explain each other. Only you’d think of it.", "Which two?"]],
    pass: [["Show someone a film they’d never pick", "Tell them one thing to look for, then say nothing."], ["Host a film night with a question", "Ask it before you press play. Talk about it after."]]
  },
  play: {
    name: "Play", did: "I’ve played it",
    start: [
      { id: "dark", t: "The Dark Side of the Moon", by: "Pink Floyd", song: "Time", why: "There’s something new in it every time.", how: "Start with one song: “Time.” If you like it, let the rest play.", time: "One song", next: [
        ["What were they listening to?", { id: "blue", t: "Kind of Blue", by: "Miles Davis", song: "So What", why: "Pink Floyd’s keyboard player loved Miles Davis. See if you can hear it.", how: "Start with “So What.”", time: "One song" }],
        ["How did they make those clocks?", { id: "clocks", t: "How “Time” was recorded", why: "Somebody had to go and record all those clocks.", how: "Look it up, then play the song again on headphones.", time: "15 minutes" }]] },
      { id: "head", t: "Head Hunters", by: "Herbie Hancock", song: "Chameleon", why: "Jazz finds the funk. Follow one instrument at a time.", how: "Start with one song: “Chameleon.” Follow only the bass.", time: "One song, a long one", next: [
        ["Where did that funk come from?", { id: "riot", t: "There's a Riot Goin' On", by: "Sly and the Family Stone", song: "Family Affair", why: "Herbie Hancock named a song after Sly. Hear why.", how: "Start with “Family Affair.”", time: "One song" }],
        ["Who’s that on drums?", { id: "drums", t: "Follow the drummer", why: "Players move around. Follow one and a whole world opens.", how: "Look up who drums on “Chameleon,” and find another record they’re on.", time: "20 minutes" }]] },
      { id: "okc", t: "OK Computer", by: "Radiohead", song: "Karma Police", why: "Worried about technology before the rest of us.", how: "Start with one song: “Karma Police.”", time: "One song", next: [
        ["What did they do next?", { id: "kida", t: "Kid A", by: "Radiohead", song: "Everything in Its Right Place", why: "They could have repeated themselves. They did the opposite.", how: "Start with “Everything in Its Right Place.”", time: "One song" }],
        ["What was it so worried about?", { id: "words", t: "Read the words", why: "It came out in 1997. See what still sounds true.", how: "Read the lyrics to “Fitter Happier” before you play it.", time: "10 minutes" }]] },
      { id: "since", t: "Since I Left You", by: "The Avalanches", song: "Since I Left You", why: "A sunny song built from pieces of old records.", how: "Start with the title song. How many pieces can you hear?", time: "One song", next: [
        ["What are all those pieces?", { id: "samples", t: "Find three of the originals", why: "Somebody dug those out of a bargain bin.", how: "Search for the song’s samples and play three.", time: "20 minutes" }],
        ["Who else works like this?", { id: "shadow", t: "Endtroducing.....", by: "DJ Shadow", song: "Midnight in a Perfect World", why: "A whole mood made from other people’s records.", how: "Start with “Midnight in a Perfect World.”", time: "One song" }]] }],
    not: [["Not my sound", ["since", "head", "okc", "dark"]], ["Too gloomy", ["since", "head"]], ["Too long", ["since", "okc"]]],
    rest: "Music isn’t my thing",
    one: [["One instrument", "Play it again and follow only that. Then find out who’s playing."], ["The words", "Read the lyrics without the music. What’s it really about?"], ["The mood", "Find one other song, from another decade, that feels the same."]],
    habit: [["Play someone you’ve never heard", "Not a playlist that knows you. A real stranger.", "Ask a friend what they’d play, then let it finish."], ["One song, three times", "Drums the first time, bass the second, words the third.", "It’s a different song by the end."]],
    yours: [["A sound you’ve followed on your own", "A style, a city or a player that you keep digging into.", "Who or what?"], ["A playlist that tells a story", "How one song led you to the next.", "What’s it called?"]],
    pass: [["Play someone the song that started it", "Tell them what to listen for."], ["Swap one album with a friend", "Each of you listens properly, then you talk."]]
  },
  read: {
    name: "Read", did: "I’ve read it",
    start: [
      { id: "none", t: "And Then There Were None", by: "Agatha Christie", why: "The clues are right in front of you.", how: "Your library probably has it, and often the audiobook too.", time: "A week or two", slow: 1, mid: "Halfway through? Write down who you think did it.", next: [
        ["Could I solve the next one?", { id: "ackroyd", t: "The Murder of Roger Ackroyd", by: "Agatha Christie", why: "Readers have argued about this one since 1926.", how: "Don’t look anything up. Really.", time: "A week or two", slow: 1, mid: "Stop before the last few chapters and name your suspect." }],
        ["How did she fool me?", { id: "first", t: "Read the first chapter again", why: "She told you more than you noticed.", how: "Now that you know, underline what you missed.", time: "20 minutes" }]] },
      { id: "sapiens", t: "Sapiens", by: "Yuval Noah Harari", why: "Big questions about how we all got here.", how: "Read it in any order. Each chapter mostly stands alone.", time: "A few weeks", slow: 1, mid: "Pick one claim you doubt, and look it up.", next: [
        ["Is he right?", { id: "dawn", t: "The Dawn of Everything", by: "David Graeber and David Wengrow", why: "Two scholars who tell the story very differently.", how: "It’s long. Read the first chapter and see.", time: "A few weeks, or one chapter", slow: 1, mid: "Where do the two books disagree?" }],
        ["What about one small thing?", { id: "salt", t: "Salt", by: "Mark Kurlansky", why: "The whole world, through one thing on your table.", how: "Dip in anywhere.", time: "A few weeks", slow: 1, mid: "Tell someone the strangest fact so far." }]] },
      { id: "hound", t: "The Hound of the Baskervilles", by: "Arthur Conan Doyle", why: "The most famous noticer of all.", how: "It’s free online, because it’s old enough.", time: "A week", slow: 1, mid: "Halfway through? Write down who you think did it.", next: [
        ["How does he notice so much?", { id: "scarlet", t: "A Study in Scarlet", by: "Arthur Conan Doyle", why: "Where Watson meets Holmes, and gets read like a book.", how: "Then try it on a stranger on the bus. Quietly.", time: "A week", slow: 1, mid: "What have you noticed about someone today?" }],
        ["Is that moor real?", { id: "moor", t: "Look up Dartmoor", why: "It’s real, and so are some of the legends.", how: "Search for the ghost dog stories that came first.", time: "20 minutes" }]] },
      { id: "lottery", t: "The Lottery", by: "Shirley Jackson", why: "A short story. One sunny morning in a small town.", how: "Don’t read anything about it first.", time: "20 minutes", next: [
        ["Why were people so angry?", { id: "letters", t: "The letters she got", why: "Readers wrote in by the hundreds. Many were furious.", how: "Search for what happened after The New Yorker printed it in 1948.", time: "15 minutes" }],
        ["What else did she write?", { id: "castle", t: "We Have Always Lived in the Castle", by: "Shirley Jackson", why: "Two sisters, one big house, and something you notice slowly.", how: "It’s short.", time: "A week", slow: 1, mid: "Who do you trust so far?" }]] }],
    not: [["Too slow", ["lottery", "hound", "none"]], ["Too long", ["lottery", "none"]], ["Not my kind of story", ["sapiens", "hound", "lottery", "none"]]],
    rest: "I’m just not a reader",
    one: [["A character", "Find out if they were based on someone real."], ["Where it’s set", "Look up the place. What’s it like now?"], ["One idea", "Read one article by someone who sees it differently."]],
    habit: [["Read about something you know nothing about", "One article, one chapter, anything.", "Take the odd one off the library’s new shelf."], ["Write down one question as you read", "Not a summary. Just what you’d ask the author.", "Keep them all in one place."]],
    yours: [["A question you keep reading about", "The one that follows you from book to book.", "What’s your question?"], ["Your own small shelf", "Three things that belong together, and only you know why.", "What’s the shelf called?"]],
    pass: [["Give someone the one that changed your mind", "Write inside it what it changed."], ["Read the same thing as a friend", "Meet when you’re both done. Or when you’ve both given up."]]
  }
};
