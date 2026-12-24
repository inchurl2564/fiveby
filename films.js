// Movies' further grids. The shared 25 live in data.js.
// Films: [title, year, why, the two-line version]. The first five in a column are on the grid; the sixth waits its turn.

const layers = (...lists) => ["Where it began", "The classics", "Around the world", "Modern favorites", "The overlooked"].map((name, i) => ({ name, items: lists[i] }));

const FILM_GRIDS = {
  wide: [
    { name: "Before 1960", items: [
      ["Casablanca", "1942", "Romance, sacrifice and the best last line going.", "\"Here's looking at you, kid.\" A bar owner has to choose between love and doing right."],
      ["Singin' in the Rain", "1952", "Pure joy, with a very wet lamppost.", "Hollywood panics as silent films learn to talk."],
      ["12 Angry Men", "1957", "One room, twelve men, no wasted words.", "A lone juror asks everyone else to slow down and think."],
      ["It's a Wonderful Life", "1946", "Darker than its reputation, and better for it.", "A man at the end of his rope sees the town without him in it."],
      ["City Lights", "1931", "No dialogue, and an ending that still gets everyone.", "Chaplin's tramp falls for a blind flower seller who thinks he's rich."],
      ["All About Eve", "1950", "The sharpest insults ever filmed.", "\"Fasten your seat belts, it's going to be a bumpy night.\""]
    ] },
    { name: "True stories", items: [
      ["Hoop Dreams", "1994", "Five years of two boys' lives, and you'll feel every one.", "Two Chicago teenagers chase professional basketball."],
      ["Man on Wire", "2008", "A documentary that plays like a heist.", "A man walks a cable between the Twin Towers in 1974."],
      ["Won't You Be My Neighbor?", "2018", "Kindness, taken seriously.", "The life and work of Mister Rogers. Bring tissues."],
      ["Summer of Soul", "2021", "A legendary concert almost nobody got to see.", "The 1969 Harlem Cultural Festival, from footage that sat unseen for decades."],
      ["Free Solo", "2018", "Your palms will sweat, even though you know how it ends.", "Alex Honnold climbs El Capitan without a rope."],
      ["My Octopus Teacher", "2020", "You'll never look at an octopus the same way.", "A diver visits the same wild octopus nearly every day for a year."]
    ] },
    { name: "Around the world", items: [
      ["Wild Tales", "2014", "Six stories of people pushed one step too far.", "Dark, funny and furious, from Argentina."],
      ["Parasite", "2019", "Funny, until it very much isn't.", "A poor family cons its way into a rich one's home. The first film not in English to win Best Picture."],
      ["Amélie", "2001", "Paris, but sweeter and stranger.", "A shy waitress secretly fixes other people's lives."],
      ["Cinema Paradiso", "1988", "For anyone who fell in love with the movies.", "A boy and a projectionist in a small Sicilian town."],
      ["In the Mood for Love", "2000", "Longing has never looked this good.", "Two neighbors realize their spouses are having an affair."],
      ["Tokyo Story", "1953", "Quiet, and then devastating.", "Aging parents visit children who are too busy for them."]
    ] },
    { name: "Animated", items: [
      ["Spirited Away", "2001", "Like walking around inside someone's dream.", "A girl works in a bathhouse for spirits to save her parents."],
      ["The Iron Giant", "1999", "The robot will make you cry.", "\"You are who you choose to be.\""],
      ["Spider-Man: Into the Spider-Verse", "2018", "It made every other superhero film look plain.", "Miles Morales learns that anyone can wear the mask."],
      ["Persepolis", "2007", "Growing up during a revolution, in black and white.", "A sharp, funny girl comes of age in Iran."],
      ["Fantastic Mr. Fox", "2009", "Dry, handmade and full of corduroy.", "A retired thief can't resist one last job."],
      ["Coco", "2017", "A party that turns into a very good cry.", "A boy crosses into the Land of the Dead to find his family's music."]
    ] },
    { name: "Small and human", items: [
      ["Lady Bird", "2017", "Every fight you had with your mom, and why it mattered.", "A Sacramento senior wants to be anywhere else."],
      ["Moonlight", "2016", "Three chapters of one life, beautifully told.", "A boy in Miami grows up and finds out who he is."],
      ["Lost in Translation", "2003", "Loneliness, but good company.", "Two strangers drift through a Tokyo hotel. Nobody's sure what he whispers."],
      ["The Straight Story", "1999", "The gentlest road movie there is.", "An old man drives a lawn mower across Iowa to see his brother. It really happened."],
      ["Paterson", "2016", "A week where very little happens, and it's lovely.", "A bus driver writes poems between stops."],
      ["Past Lives", "2023", "The ones that got away, and why that's all right.", "Childhood sweethearts from Seoul meet again in New York."]
    ] }
  ],
  crime: layers([
    ["Double Indemnity", "1944", "The blueprint for every bad idea two people ever had.", "An insurance man and a wife plan the perfect murder."],
    ["The Maltese Falcon", "1941", "The detective all the others are copying.", "\"The stuff that dreams are made of.\""],
    ["The Asphalt Jungle", "1950", "The heist film starts here.", "A careful plan meets ordinary human weakness."],
    ["The Killing", "1956", "Told out of order, decades before it was cool.", "Kubrick robs a racetrack."],
    ["M", "1931", "Early sound, and it already knew how to scare you with a whistle.", "Police and criminals both hunt a child killer in Berlin."],
    ["The Third Man", "1949", "Great entrance, great zither, great sewer.", "A writer looks into a friend's death in postwar Vienna."]
  ], [
    ["Chinatown", "1974", "The deeper he digs, the worse it gets.", "\"Forget it, Jake. It's Chinatown.\""],
    ["Dog Day Afternoon", "1975", "A bank robbery that turns into a street party.", "\"Attica! Attica!\""],
    ["The French Connection", "1971", "That car chase, under that train.", "A rough New York cop chases a heroin shipment."],
    ["Thief", "1981", "Cool, precise and quietly sad.", "A safecracker tries to buy a normal life."],
    ["The Sting", "1973", "A con this fun is played on you, too.", "Newman and Redford swindle a mob boss to a ragtime tune."],
    ["Bonnie and Clyde", "1967", "It changed how American films handled violence.", "Two bank robbers become celebrities, then targets."]
  ], [
    ["Rififi", "1955", "Half an hour of burglary, and nobody says a word.", "The Paris jewel heist every other heist film borrows from."],
    ["City of God", "2002", "Fast, furious and unforgettable.", "Two boys in Rio pick different ways out."],
    ["Memories of Murder", "2003", "The last shot will stay with you.", "Korean detectives fumble a case that haunts them. From the director of Parasite."],
    ["Infernal Affairs", "2002", "The Hong Kong original behind The Departed.", "A cop inside the mob, and a mobster inside the police."],
    ["Le Cercle Rouge", "1970", "Trench coats, silence and perfect timing.", "Three men, one jewelry store, very little talking."],
    ["A Prophet", "2009", "A gangster's education, one lesson at a time.", "A young man enters a French prison with nothing and learns fast."]
  ], [
    ["No Country for Old Men", "2007", "A coin toss has never been so frightening.", "A man finds a case of money. Someone terrible wants it back."],
    ["Fargo", "1996", "Murder, manners and a very pregnant police chief.", "A kidnapping goes wrong in the snow. Yes, there's a wood chipper."],
    ["Ocean's Eleven", "2001", "The most fun you can have robbing three casinos.", "Eleven charming people, one impossible vault."],
    ["Hell or High Water", "2016", "A modern Western with bank robbers you'll root for.", "Two brothers rob the bank that's taking their ranch."],
    ["L.A. Confidential", "1997", "Three cops, one conspiracy, not a loose end.", "\"Rollo Tomasi.\""],
    ["Zodiac", "2007", "Obsession, one filing cabinet at a time.", "The hunt for a real killer takes over three men's lives."]
  ], [
    ["Blue Ruin", "2013", "Revenge, by someone who's bad at it.", "A quiet drifter sets out to settle a score and makes a mess."],
    ["Kiss Kiss Bang Bang", "2005", "Fast talk, bad detectives, great company.", "A thief posing as an actor stumbles into a murder."],
    ["A Simple Plan", "1998", "Good people, one bag of money, no good choices.", "Three men find four million dollars in the snow."],
    ["Devil in a Blue Dress", "1995", "Denzel Washington as the detective who deserved a series.", "Los Angeles, 1948: find the woman, mind the lies."],
    ["The Friends of Eddie Coyle", "1973", "Crime as a tired, badly paid job.", "A small-time gunrunner in Boston runs out of friends."],
    ["Blood Simple", "1984", "The Coen brothers, already great on day one.", "A jealous husband hires the wrong man."]
  ]),
  scifi: layers([
    ["Metropolis", "1927", "Almost every movie city of the future owes it something.", "Workers below, the rich above, and one famous robot."],
    ["The Day the Earth Stood Still", "1951", "An alien arrives to tell us to behave.", "\"Klaatu barada nikto.\""],
    ["Forbidden Planet", "1956", "Shakespeare in space, with a very polite robot.", "A crew finds a scientist, his daughter and something invisible."],
    ["Invasion of the Body Snatchers", "1956", "Why \"pod people\" means what it means.", "Your neighbors look the same, but they aren't."],
    ["A Trip to the Moon", "1902", "Fourteen minutes or so, and it started everything.", "The one with the rocket in the moon's eye."],
    ["Godzilla", "1954", "Far sadder and more serious than you'd expect.", "A monster woken by atomic tests walks into Tokyo."]
  ], [
    ["2001: A Space Odyssey", "1968", "Let it wash over you. Everyone's a little confused.", "\"I'm sorry, Dave. I'm afraid I can't do that.\""],
    ["Alien", "1979", "A haunted house, in space.", "\"In space no one can hear you scream.\" Dinner goes badly."],
    ["Blade Runner", "1982", "Rain, neon and the question of who counts as human.", "\"Tears in rain.\" People still argue about Deckard."],
    ["Close Encounters of the Third Kind", "1977", "Aliens as something to hope for.", "Five musical notes and a mountain of mashed potatoes."],
    ["Planet of the Apes", "1968", "One of the great endings, even if you know it.", "Astronauts land where apes are in charge."],
    ["The Terminator", "1984", "Lean, mean and still running.", "\"I'll be back.\""]
  ], [
    ["Akira", "1988", "The film that carried anime around the world.", "A biker gang, a secret project and a very famous motorcycle slide."],
    ["Solaris", "1972", "Space as a place to meet your regrets.", "A planet sends visitors made from memory."],
    ["Timecrimes", "2007", "A small, clever trap that keeps closing.", "A man in Spain goes back in time by about an hour. It's plenty."],
    ["Stalker", "1979", "Slow, strange and impossible to shake.", "Three men walk toward a room that grants your deepest wish."],
    ["The Host", "2006", "A monster film about a family that can't get along.", "Something climbs out of the Han River and takes a girl."],
    ["La Jetée", "1962", "Under half an hour, and nearly all still photographs.", "A man is sent through time by one memory. It inspired 12 Monkeys."]
  ], [
    ["Arrival", "2016", "First contact, as a language lesson.", "A linguist learns to read alien writing, and time changes shape."],
    ["Children of Men", "2006", "You'll forget to breathe during the long takes.", "No babies for 18 years. Then there's one."],
    ["Ex Machina", "2014", "Three people, one house. Who's testing whom?", "A programmer interviews a robot. And yes, there's a dance."],
    ["The Martian", "2015", "Problem-solving as pure entertainment.", "An astronaut stuck on Mars grows potatoes and gets home."],
    ["Interstellar", "2014", "Big, loud and really about a dad.", "One hour on that planet is seven years back home."],
    ["District 9", "2009", "Looks like the news, hits like a hammer.", "Stranded aliens are kept in a camp in Johannesburg."]
  ], [
    ["Moon", "2009", "One man, one base, one very good performance.", "A lone worker nears the end of his contract and finds he isn't alone."],
    ["Gattaca", "1997", "Quiet, elegant and more relevant every year.", "A man borrows someone else's genes to reach space."],
    ["Coherence", "2013", "A dinner party that comes apart beautifully.", "A comet passes, the lights go out, and the house next door looks familiar."],
    ["Dark City", "1998", "It got to some of The Matrix's ideas first.", "A man wakes with no memory in a city where it's always night."],
    ["Primer", "2004", "Made for about $7,000, and you'll need a chart.", "Two engineers build a time machine by accident."],
    ["Safety Not Guaranteed", "2012", "Sweet, odd and possibly about time travel.", "A classified ad seeks a partner for a trip to the past."]
  ]),
  comedy: layers([
    ["The General", "1926", "Buster Keaton did all of that for real.", "A man, his train and one very expensive bridge."],
    ["It Happened One Night", "1934", "Every romantic comedy starts here.", "An heiress, a reporter, a long bus ride and a blanket on a rope."],
    ["His Girl Friday", "1940", "People talk this fast nowhere else.", "An editor tries to stop his ex-wife, and best reporter, from leaving."],
    ["Duck Soup", "1933", "Seventy minutes of total nonsense, perfectly timed.", "The Marx Brothers run a country. Watch for the mirror."],
    ["Modern Times", "1936", "Chaplin against the machines.", "He gets swallowed by the gears of a factory."],
    ["Some Like It Hot", "1959", "The best closing line in comedy.", "\"Well, nobody's perfect.\""]
  ], [
    ["Young Frankenstein", "1974", "A loving joke that looks just like the real thing.", "\"It's pronounced Fronkensteen.\""],
    ["Monty Python and the Holy Grail", "1975", "The knights, the rabbit, the coconuts.", "\"It's just a flesh wound.\""],
    ["This Is Spinal Tap", "1984", "Musicians say it's too accurate.", "\"These go to eleven.\""],
    ["Tootsie", "1982", "A farce with something to say.", "An actor nobody will hire gets famous as a woman."],
    ["Groundhog Day", "1993", "A joke that turns into philosophy.", "The same day again, until he gets it right."],
    ["Coming to America", "1988", "Eddie Murphy, several times over.", "A prince looks for love in Queens."]
  ], [
    ["Kung Fu Hustle", "2004", "A live-action cartoon with real kung fu.", "A slum full of secret masters takes on the Axe Gang."],
    ["Women on the Verge of a Nervous Breakdown", "1988", "Bright, frantic and very Almodóvar.", "A breakup, a bed on fire and some spiked gazpacho."],
    ["Tampopo", "1985", "You'll need ramen immediately afterward.", "A truck driver helps a widow perfect her noodle shop."],
    ["What We Do in the Shadows", "2014", "Vampires who can't agree on the dishes.", "A New Zealand flat share, several centuries in."],
    ["Playtime", "1967", "A huge set, tiny jokes, all of them everywhere.", "Monsieur Hulot gets lost in a very modern Paris."],
    ["Toni Erdmann", "2016", "Long, awkward and suddenly wonderful.", "A father follows his serious daughter to work in false teeth."]
  ], [
    ["Bridesmaids", "2011", "Funny because the friendship is real.", "The dress fitting. You'll know when you get there."],
    ["Superbad", "2007", "Filthy, and oddly sweet about friendship.", "\"I am McLovin.\""],
    ["Shaun of the Dead", "2004", "Every joke is planted before it pays off.", "The plan: go to the pub and wait for all this to blow over."],
    ["The Grand Budapest Hotel", "2014", "A cake box with a sad little heart.", "A concierge, a lobby boy and a stolen painting."],
    ["Knives Out", "2019", "A murder mystery that likes you.", "A donut hole in the donut's hole, and one great sweater."],
    ["Game Night", "2018", "Much smarter than it needed to be.", "A murder-mystery party turns into an actual kidnapping."]
  ], [
    ["In Bruges", "2008", "Two hit men on holiday, very funny and very sad.", "One loves the old town. The other would rather be anywhere else."],
    ["Galaxy Quest", "1999", "A spoof that fans of the real thing adore.", "\"Never give up, never surrender!\""],
    ["Best in Show", "2000", "The dogs are the normal ones.", "Dog owners compete, mostly with themselves."],
    ["Hunt for the Wilderpeople", "2016", "A big adventure with a very good kid in it.", "A boy and a grump go on the run in the New Zealand bush."],
    ["Palm Springs", "2020", "A time loop, but now there are two of them.", "Two wedding guests are stuck in the same day."],
    ["Living in Oblivion", "1995", "Everything that can go wrong on a film set does.", "Steve Buscemi tries to shoot a small movie."]
  ]),
  horror: layers([
    ["Nosferatu", "1922", "A hundred years old, and that shadow still works.", "Dracula with the names changed."],
    ["Frankenstein", "1931", "The monster you picture is this one.", "\"It's alive!\""],
    ["Cat People", "1942", "It scares you with what you can't see.", "A woman fears she'll turn into a panther. The bus scene invented a trick."],
    ["Psycho", "1960", "The shower scene is only the start.", "A woman on the run stops at the wrong motel."],
    ["Bride of Frankenstein", "1935", "The rare sequel that beats the original.", "\"We belong dead.\" She has the hair."],
    ["Diabolique", "1955", "Its makers begged people not to give away the ending.", "A wife and a mistress team up. Then the body goes missing."]
  ], [
    ["The Exorcist", "1973", "Serious, patient and still upsetting.", "A mother, a priest and a very sick girl."],
    ["Halloween", "1978", "Simple, stylish and copied forever.", "The mask, the piano and the babysitter."],
    ["The Shining", "1980", "The hotel is the scariest character.", "\"Here's Johnny!\" and all work and no play."],
    ["The Thing", "1982", "Nobody trusts anybody, and they're right.", "Something in Antarctica can look like any of them."],
    ["Rosemary's Baby", "1968", "Dread, with very nosy neighbors.", "A pregnant woman suspects everyone around her."],
    ["Night of the Living Dead", "1968", "The modern zombie starts here.", "Strangers hide in a farmhouse and can't agree."]
  ], [
    ["Let the Right One In", "2008", "Tender, snowy and frightening.", "A bullied boy in Sweden befriends the girl next door, who isn't quite a girl."],
    ["Suspiria", "1977", "Horror as a stained-glass window.", "A ballet school with a secret, and that color."],
    ["Train to Busan", "2016", "Zombies, a fast train and a proper cry.", "A distracted father has to get his daughter home."],
    ["Ringu", "1998", "It made people nervous about their televisions.", "Watch the tape, and you have seven days."],
    ["The Devil's Backbone", "2001", "A ghost story where the living are worse.", "An orphanage in the Spanish Civil War, from Guillermo del Toro."],
    ["Audition", "1999", "Starts like a romance. Does not stay one.", "A widower holds fake auditions to find a wife."]
  ], [
    ["Get Out", "2017", "A social nightmare with a sense of humor.", "Meeting her parents goes badly. \"The sunken place.\""],
    ["The Babadook", "2014", "Grief, dressed up as a monster.", "A pop-up book that won't stay thrown away."],
    ["A Quiet Place", "2018", "You'll stop chewing your popcorn.", "Make a sound, and they come."],
    ["It Follows", "2014", "It's walking, it's slow, and it won't stop.", "A curse passed from person to person."],
    ["The Blair Witch Project", "1999", "Three people, one camera, no monster in sight.", "Student filmmakers get lost in the woods."],
    ["Hereditary", "2018", "A family drama that curdles.", "After a funeral, things get much worse."]
  ], [
    ["The Others", "2001", "A candlelit ghost story with a proper turn.", "A mother keeps the curtains closed for her children's sake."],
    ["The Changeling", "1980", "A bouncing ball has never been worse news.", "A grieving composer rents a very large house."],
    ["Tremors", "1990", "More fun than it has any right to be.", "Giant worms under a tiny desert town."],
    ["The Orphanage", "2007", "Scary first, heartbreaking second.", "A woman returns to her childhood home, and her son makes a new friend."],
    ["Lake Mungo", "2008", "A fake documentary that feels far too real.", "A family looks for answers after their daughter drowns."],
    ["Near Dark", "1987", "Vampires as a dusty outlaw gang.", "A farm boy falls for the wrong girl."]
  ])
};

const GENRES = { crime: "Crime", scifi: "Sci-fi", comedy: "Comedy", horror: "Horror" };

// Follow what you love: seen this, try that.
const FILM_LEADS = {
  "The Princess Bride": "Monty Python and the Holy Grail", "Forrest Gump": "The Straight Story", "Ferris Bueller's Day Off": "Superbad",
  "The Big Lebowski": "Kiss Kiss Bang Bang", "Mean Girls": "Lady Bird", "Airplane!": "Young Frankenstein", "Anchorman": "Best in Show",
  "Star Wars": "Forbidden Planet", "The Fellowship of the Ring": "Spirited Away", "Harry Potter and the Sorcerer's Stone": "Hunt for the Wilderpeople",
  "The Matrix": "Dark City", "Back to the Future": "Safety Not Guaranteed", "E.T. the Extra-Terrestrial": "The Iron Giant", "Avatar": "District 9",
  "Jaws": "Tremors", "Jurassic Park": "The Host", "Raiders of the Lost Ark": "The General", "The Silence of the Lambs": "Memories of Murder",
  "The Dark Knight": "Thief", "Die Hard": "Train to Busan", "Speed": "The French Connection",
  "The Godfather": "A Prophet", "Pulp Fiction": "Wild Tales", "Goodfellas": "City of God", "The Shawshank Redemption": "12 Angry Men",
  "Fight Club": "A Simple Plan", "The Departed": "Infernal Affairs", "Heat": "Le Cercle Rouge",
  "The Wizard of Oz": "Singin' in the Rain", "Titanic": "Casablanca", "When Harry Met Sally...": "It Happened One Night",
  "The Lion King": "Coco", "Toy Story": "Fantastic Mr. Fox", "Dirty Dancing": "Amélie", "Up": "Paterson",
  "Parasite": "Memories of Murder", "The Martian": "Moon", "Get Out": "Rosemary's Baby", "Knives Out": "In Bruges", "Ocean's Eleven": "Rififi",
  "Alien": "The Thing", "Rififi": "The Asphalt Jungle", "Groundhog Day": "Palm Springs", "Arrival": "Solaris", "Casablanca": "The Third Man"
};

const FILM_CORE = FACETS.find(f => f.id === "movies").categories;
const madeMine = (s, f, items) => items.filter(i => s.status[f + ":" + i[0]] === "mine").length;
const seenIn = (s, items) => madeMine(s, "movies", items);
const abroad = Object.values(FILM_GRIDS).flatMap(g => g[2].items);
STAMPS.push(
  ["fluent", "Fluent", "Get every one of the 25 everyone quotes", s => FILM_CORE.every(c => seenIn(s, c.items.slice(0, 5)) === 5), "movies"],
  ["world", "Subtitles On", "See five films from around the world", s => seenIn(s, abroad) >= 5, "movies"],
  ["roots", "Before My Time", "See five films made before 1960", s => seenIn(s, [...FILM_CORE, ...Object.values(FILM_GRIDS).flat()].flatMap(c => c.items).filter(i => +i[1] < 1960)) >= 5, "movies"],
  ["genre", "Front Row", "See ten films in one genre", s => Object.keys(GENRES).some(g => seenIn(s, FILM_GRIDS[g].flatMap(c => c.items)) >= 10), "movies"],
  ["deepcut", "Deep Cut", "See one that most people missed", s => Object.keys(GENRES).some(g => seenIn(s, FILM_GRIDS[g][4].items) > 0), "movies"]
);
