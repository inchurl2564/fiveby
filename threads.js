// What makes five facets one person. Each thread is something people could say about you,
// shown five ways. My story lays them out as a five by five: facets across, threads down.
// Every pick here comes from the first 25 of its facet.
const THREADS = [
  { id: "home", says: "You make people feel at home", picks: {
    food: ["Tomato sauce", "A pot big enough for whoever shows up."],
    style: ["Fine-knit sweater", "Soft, relaxed and easy to be around."],
    movies: ["When Harry Met Sally...", "Two people who could talk all night."],
    music: ["Rumours", "Everyone in the room knows the words."],
    books: ["Pride and Prejudice", "Dinners, dances and plenty to discuss."] } },
  { id: "open", says: "You’re up for anything", picks: {
    food: ["Curry blend", "One jar, and dinner goes somewhere new."],
    style: ["Ankle boots", "Ready for wherever the day ends up."],
    movies: ["Raiders of the Lost Ark", "He’s making it up as he goes, too."],
    music: ["Stankonia", "It never does what you expect next."],
    books: ["The Hobbit", "He’d rather stay home, and he goes anyway."] } },
  { id: "keep", says: "You don’t give up", picks: {
    food: ["Chickpeas", "Soak, simmer, wait. Patience pays."],
    style: ["Dark jeans", "Better every year you wear them."],
    movies: ["The Shawshank Redemption", "Hope, for as long as it takes."],
    music: ["Born to Run", "Everything bet on getting out."],
    books: ["Project Hail Mary", "Solve one problem, then the next one."] } },
  { id: "classic", says: "You do the simple things well", picks: {
    food: ["Dijon vinaigrette", "Oil, vinegar, mustard, and you’ve got it for life."],
    style: ["White button-up", "Nothing to it, and it’s always right."],
    movies: ["The Godfather", "Every scene does exactly its job."],
    music: ["Abbey Road", "Four people who made it sound easy."],
    books: ["Of Mice and Men", "A short book without one spare word."] } },
  { id: "curious", says: "You see what others miss", picks: {
    food: ["Mushroom stock", "Made from the stems most people throw out."],
    style: ["Watch", "A small detail that people notice."],
    movies: ["The Matrix", "It all starts with one good question."],
    music: ["The Dark Side of the Moon", "There’s something new in it every time."],
    books: ["And Then There Were None", "The clues are right in front of you."] } },
  { id: "honest", says: "You say what you mean", picks: {
    food: ["Chili blend", "It doesn’t pretend to be mild."],
    style: ["Denim jacket", "It never tries to be anything else."],
    movies: ["Goodfellas", "He tells you everything, right from the start."],
    music: ["The Miseducation of Lauryn Hill", "Honest about love, and about herself."],
    books: ["Educated", "A hard story, told plainly."] } },
  { id: "heart", says: "You lead with your heart", picks: {
    food: ["Vegetable stock", "Nothing says “I’m looking after you” like soup."],
    style: ["Scarf", "The one you’d take off and lend."],
    movies: ["Titanic", "All in, from the first look."],
    music: ["Songs in the Key of Life", "Joy, and plenty of it to share."],
    books: ["The Kite Runner", "About making things right with someone you love."] } },
  { id: "calm", says: "You take your time", picks: {
    food: ["Carrots", "Give them an hour in the oven and see."],
    style: ["Cardigan", "Made for staying a while."],
    movies: ["The Big Lebowski", "The Dude is in no hurry at all."],
    music: ["Kind of Blue", "The quiet parts matter as much as the notes."],
    books: ["Beloved", "Worth reading slowly, and then again."] } }
];

// The signature stamp: only possible because the five belong together.
STAMPS.unshift(["whole", "The Whole You", "Finish a thread that runs through all five", s =>
  THREADS.some(t => FACETS.every(f => s.status[f.id + ":" + t.picks[f.id][0]] === "mine"))]);
