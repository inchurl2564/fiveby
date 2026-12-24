// Music's further grids. The shared 25 live in data.js.
// Albums: [title, artist, why, the song to start with, year]. The first five in a column are on the grid; the sixth waits its turn.

const ALBUM_GRIDS = {
  wide: [
    { name: "Before 1960", items: [
      ["Ella and Louis", "Ella Fitzgerald and Louis Armstrong", "Two friends making it sound easy.", "Cheek to Cheek", 1956],
      ["In the Wee Small Hours", "Frank Sinatra", "An early album built around one mood: wide awake at 3 a.m.", "Mood Indigo", 1955],
      ["Calypso", "Harry Belafonte", "Songs from the Caribbean that a whole country learned to sing.", "Day-O (The Banana Boat Song)", 1956],
      ["Lady in Satin", "Billie Holiday", "Her voice is worn, and every line lands harder for it.", "I'm a Fool to Want You", 1958],
      ["Dance Mania", "Tito Puente", "Big-band mambo that won't let you sit.", "El Cayuco", 1958],
      ["Johnny Cash with His Hot and Blue Guitar!", "Johnny Cash", "His first album, and that voice is already there.", "I Walk the Line", 1957]
    ] },
    { name: "Around the world", items: [
      ["Zombie", "Fela Kuti", "Nigerian funk aimed straight at the army.", "Zombie", 1976],
      ["Miss Perfumado", "Cesária Évora", "Homesickness from Cape Verde, sung barefoot.", "Sodade", 1992],
      ["Clandestino", "Manu Chao", "Four languages and one long journey.", "Clandestino", 1998],
      ["Mustt Mustt", "Nusrat Fateh Ali Khan", "A great Pakistani devotional singer meets modern production.", "Mustt Mustt", 1990],
      ["El Mal Querer", "Rosalía", "Flamenco, taken apart and rebuilt as pop.", "Malamente", 2018],
      ["Talking Timbuktu", "Ali Farka Touré and Ry Cooder", "Mali and the blues, recognizing each other.", "Ai Du", 1994]
    ] },
    { name: "Caught live", items: [
      ["MTV Unplugged in New York", "Nirvana", "The loud band goes quiet, and it hurts more.", "About a Girl", 1994],
      ["Stop Making Sense", "Talking Heads", "Starts with one man and a tape player, and keeps building.", "Psycho Killer", 1984],
      ["Amazing Grace", "Aretha Franklin", "Back in church, with a choir behind her.", "Amazing Grace", 1972],
      ["At Fillmore East", "The Allman Brothers Band", "Long jams that never lose the thread.", "Whipping Post", 1971],
      ["Homecoming: The Live Album", "Beyoncé", "A whole marching band and a career in one night.", "Formation", 2019],
      ["Live at Leeds", "The Who", "Four people making a frightening amount of noise.", "Young Man Blues", 1970]
    ] },
    { name: "The dance floor", items: [
      ["Trans-Europe Express", "Kraftwerk", "Train sounds that ended up in hip-hop and techno.", "Trans-Europe Express", 1977],
      ["Bad Girls", "Donna Summer", "Disco with a rock guitar and total confidence.", "Hot Stuff", 1979],
      ["Violator", "Depeche Mode", "Dark, sleek and impossible not to move to.", "Enjoy the Silence", 1990],
      ["Discovery", "Daft Punk", "Robots with a lot of heart.", "One More Time", 2001],
      ["Renaissance", "Beyoncé", "A love letter to the clubs that Black and queer dancers built.", "Cuff It", 2022],
      ["Since I Left You", "The Avalanches", "A holiday made from a huge pile of old records.", "Since I Left You", 2000]
    ] },
    { name: "Quiet and slow", items: [
      ["Pink Moon", "Nick Drake", "One voice, one guitar, under half an hour.", "Pink Moon", 1972],
      ["Tapestry", "Carole King", "Like a friend talking to you from the piano.", "It's Too Late", 1971],
      ["Ambient 1: Music for Airports", "Brian Eno", "Made to be noticed or ignored, as you like.", "1/1", 1978],
      ["The Köln Concert", "Keith Jarrett", "A poor piano, no plan, and an hour of magic.", "Part I", 1975],
      ["For Emma, Forever Ago", "Bon Iver", "A winter alone in a cabin, recorded.", "Skinny Love", 2007],
      ["Bach: The Goldberg Variations", "Glenn Gould", "The young pianist who made Bach sound brand new.", "Aria", 1956]
    ] }
  ],
  rock: layers([
    ["Elvis Presley", "Elvis Presley", "The first rock and roll album to top the US chart.", "Blue Suede Shoes", 1956],
    ["Here's Little Richard", "Little Richard", "Pure joy at full volume.", "Tutti Frutti", 1957],
    ["Chuck Berry Is on Top", "Chuck Berry", "Where rock guitar learned to tell a story.", "Johnny B. Goode", 1959],
    ["Pet Sounds", "The Beach Boys", "Teenage feelings with an orchestra's worth of ideas.", "God Only Knows", 1966],
    ["Are You Experienced", "The Jimi Hendrix Experience", "Nobody knew a guitar could do that.", "Foxey Lady", 1967],
    ["Buddy Holly", "Buddy Holly", "Two minutes at a time, and not one wasted.", "Peggy Sue", 1958]
  ], [
    ["The Velvet Underground & Nico", "The Velvet Underground and Nico", "Sold little at first, then changed everything after it.", "Sunday Morning", 1967],
    ["Led Zeppelin IV", "Led Zeppelin", "Heavy, folky and enormous.", "Stairway to Heaven", 1971],
    ["The Rise and Fall of Ziggy Stardust and the Spiders from Mars", "David Bowie", "He invented a rock star, then became one.", "Starman", 1972],
    ["Exile on Main St.", "The Rolling Stones", "A loose, sweaty double album that keeps getting better.", "Tumbling Dice", 1972],
    ["London Calling", "The Clash", "Punk that listened to everything else too.", "London Calling", 1979],
    ["Horses", "Patti Smith", "Poetry with the amps turned up.", "Gloria", 1975]
  ], [
    ["Os Mutantes", "Os Mutantes", "Brazil's wild answer to the Beatles.", "A Minha Menina", 1968],
    ["Kazemachi Roman", "Happy End", "The band that proved rock could be sung in Japanese.", "Kaze wo Atsumete", 1971],
    ["Ege Bamyasi", "Can", "German rock with a drummer you won't forget.", "Vitamin C", 1972],
    ["Canción Animal", "Soda Stereo", "The Argentine band that filled stadiums across Latin America.", "De Música Ligera", 1990],
    ["Aman Iman", "Tinariwen", "Desert guitars from the Sahara.", "Cler Achel", 2007],
    ["Re", "Café Tacvba", "Twenty songs from Mexico, and hardly two in the same style.", "El Baile y el Salón", 1994]
  ], [
    ["Elephant", "The White Stripes", "Two people and the riff every stadium sings.", "Seven Nation Army", 2003],
    ["Funeral", "Arcade Fire", "Grief you can shout along to.", "Wake Up", 2004],
    ["AM", "Arctic Monkeys", "Rock guitars, hip-hop swagger.", "Do I Wanna Know?", 2013],
    ["Lost in the Dream", "The War on Drugs", "Made for a long drive at dusk.", "Red Eyes", 2014],
    ["Punisher", "Phoebe Bridgers", "Quiet songs that sneak up on you.", "Kyoto", 2020],
    ["St. Vincent", "St. Vincent", "Sharp, strange and very good at guitar.", "Digital Witness", 2014]
  ], [
    ["Marquee Moon", "Television", "Two guitars in conversation, and a ten-minute title track.", "Marquee Moon", 1977],
    ["#1 Record", "Big Star", "Hardly sold. Other bands never stopped learning from it.", "Thirteen", 1972],
    ["Forever Changes", "Love", "Sunny Los Angeles strings with worry underneath.", "Alone Again Or", 1967],
    ["Cut", "The Slits", "Punk, reggae and no interest in the rules.", "Typical Girls", 1979],
    ["...For the Whole World to See", "Death", "Three Detroit brothers played punk early. It took over 30 years to come out.", "Politicians in My Eyes", 2009],
    ["Spiderland", "Slint", "Whispered stories that slowly turn into storms.", "Good Morning, Captain", 1991]
  ]),
  hiphop: layers([
    ["The Message", "Grandmaster Flash and the Furious Five", "The party stopped to tell the truth.", "The Message", 1982],
    ["Raising Hell", "Run-D.M.C.", "The album that took hip-hop everywhere.", "It's Tricky", 1986],
    ["Paid in Full", "Eric B. and Rakim", "Rakim made rapping smoother, and much harder to copy.", "Paid in Full", 1987],
    ["It Takes a Nation of Millions to Hold Us Back", "Public Enemy", "Sirens, politics and not a second of quiet.", "Don't Believe the Hype", 1988],
    ["Straight Outta Compton", "N.W.A", "Los Angeles as they saw it, and nobody asked first.", "Straight Outta Compton", 1988],
    ["Licensed to Ill", "Beastie Boys", "Loud, silly and everywhere at once.", "No Sleep Till Brooklyn", 1986]
  ], [
    ["Illmatic", "Nas", "Short, perfect and written by a 20-year-old.", "N.Y. State of Mind", 1994],
    ["Enter the Wu-Tang (36 Chambers)", "Wu-Tang Clan", "Nine voices, kung fu films and a dusty beat.", "C.R.E.A.M.", 1993],
    ["The Chronic", "Dr. Dre", "The sound of California with the windows down.", "Nuthin' but a \"G\" Thang", 1992],
    ["3 Feet High and Rising", "De La Soul", "Funny, colorful and full of surprises.", "Me Myself and I", 1989],
    ["Supa Dupa Fly", "Missy Elliott", "She sounded like the future, and still does.", "The Rain (Supa Dupa Fly)", 1997],
    ["The Infamous", "Mobb Deep", "Cold, tense New York nights.", "Shook Ones, Pt. II", 1995]
  ], [
    ["Prose combat", "MC Solaar", "France's smoothest storyteller.", "Nouveau western", 1994],
    ["A lo cubano", "Orishas", "Rap from Havana, with the old songs underneath.", "A lo cubano", 1999],
    ["Boy in da Corner", "Dizzee Rascal", "East London at 18, made of nerves and bass.", "I Luv U", 2003],
    ["Kala", "M.I.A.", "Recorded all over the world, and it sounds like it.", "Paper Planes", 2007],
    ["Sometimes I Might Be Introvert", "Little Simz", "A London rapper with an orchestra and plenty to say.", "Introvert", 2021],
    ["Modal Soul", "Nujabes", "Japanese jazz-rap that calms any room.", "Feather", 2005]
  ], [
    ["The Marshall Mathers LP", "Eminem", "Brilliant, nasty and very hard to look away from.", "Stan", 2000],
    ["Tha Carter III", "Lil Wayne", "A rapper having more fun with words than anyone.", "A Milli", 2008],
    ["To Pimp a Butterfly", "Kendrick Lamar", "Jazz, funk and a country arguing with itself.", "Alright", 2015],
    ["Flower Boy", "Tyler, the Creator", "The class clown opens up.", "See You Again", 2017],
    ["Invasion of Privacy", "Cardi B", "Big personality, bigger hits.", "I Like It", 2018],
    ["Run the Jewels 2", "Run the Jewels", "Two veterans, angrier and funnier than ever.", "Blockbuster Night, Pt. 1", 2014]
  ], [
    ["Madvillainy", "Madvillain", "Tiny songs with no choruses, and endlessly quotable.", "All Caps", 2004],
    ["Bizarre Ride II the Pharcyde", "The Pharcyde", "Four friends laughing at their own bad luck.", "Passin' Me By", 1992],
    ["All Hail the Queen", "Queen Latifah", "She was 19 and already in charge.", "Ladies First", 1989],
    ["Black on Both Sides", "Mos Def", "Curious about everything, preachy about nothing.", "Mathematics", 1999],
    ["Room 25", "Noname", "A poet with a live band and a dry sense of humor.", "Self", 2018],
    ["Blowout Comb", "Digable Planets", "Jazz-rap that sounds like a summer block.", "9th Wonder (Blackitolism)", 1994]
  ]),
  soul: layers([
    ["What'd I Say", "Ray Charles", "Church and the nightclub in the same song.", "What'd I Say", 1959],
    ["At Last!", "Etta James", "Tough and tender, sometimes in one breath.", "At Last", 1960],
    ["Live at the Apollo", "James Brown", "The crowd is half the show.", "I'll Go Crazy", 1963],
    ["Where Did Our Love Go", "The Supremes", "Motown at its most polished and catchy.", "Baby Love", 1964],
    ["Otis Blue: Otis Redding Sings Soul", "Otis Redding", "He wrote “Respect” before Aretha made it hers.", "Respect", 1965],
    ["Night Beat", "Sam Cooke", "A small band, late at night, and that voice.", "Lost and Lookin'", 1963]
  ], [
    ["Hot Buttered Soul", "Isaac Hayes", "Just four songs, and none of them in a hurry.", "Walk On By", 1969],
    ["There's a Riot Goin' On", "Sly and the Family Stone", "The party band wakes up to a darker day.", "Family Affair", 1971],
    ["Super Fly", "Curtis Mayfield", "A soundtrack that argues with its own movie.", "Pusherman", 1972],
    ["I'm Still in Love with You", "Al Green", "The softest voice in the room wins.", "Love and Happiness", 1972],
    ["Innervisions", "Stevie Wonder", "He played most of it himself.", "Higher Ground", 1973],
    ["Off the Wall", "Michael Jackson", "The joy that came before “Thriller”.", "Rock with You", 1979]
  ], [
    ["Diamond Life", "Sade", "London cool that has never gone out of style.", "Smooth Operator", 1984],
    ["Club Classics Vol. One", "Soul II Soul", "London's sound system culture goes worldwide.", "Back to Life (However Do You Want Me)", 1989],
    ["Princesses Nubiennes", "Les Nubians", "Two sisters from France, singing in French.", "Makeda", 1998],
    ["Tim Maia", "Tim Maia", "The man who brought soul home to Brazil.", "Azul da Cor do Mar", 1970],
    ["Choose Your Weapon", "Hiatus Kaiyote", "An Australian band that bends time.", "Breathing Underwater", 2015],
    ["Born in the Wild", "Tems", "A calm, commanding voice from Lagos.", "Love Me JeJe", 2024]
  ], [
    ["Channel Orange", "Frank Ocean", "Short stories about love that doesn't work out.", "Thinkin Bout You", 2012],
    ["A Seat at the Table", "Solange", "Quiet, proud and beautifully made.", "Cranes in the Sky", 2016],
    ["Ctrl", "SZA", "Honest in the way only a best friend is.", "The Weekend", 2017],
    ["Malibu", "Anderson .Paak", "Sunshine from a singer who's also the drummer.", "Come Down", 2016],
    ["The ArchAndroid", "Janelle Monáe", "An android love story with every style of music in it.", "Tightrope", 2010],
    ["An Evening with Silk Sonic", "Silk Sonic", "The seventies, polished until they shine.", "Leave the Door Open", 2021]
  ], [
    ["Inspiration Information", "Shuggie Otis", "Largely ignored at the time. Decades ahead.", "Inspiration Information", 1974],
    ["Come to My Garden", "Minnie Riperton", "Soul, strings and an extraordinary voice.", "Les Fleurs", 1970],
    ["They Say I'm Different", "Betty Davis", "Too bold for the radio, and exactly right now.", "They Say I'm Different", 1974],
    ["Live", "Donny Hathaway", "Listen to the audience take over the singing.", "The Ghetto", 1972],
    ["Just as I Am", "Bill Withers", "He was making airplane parts when he recorded it.", "Ain't No Sunshine", 1971],
    ["100 Days, 100 Nights", "Sharon Jones and the Dap-Kings", "She got her break in her forties, and earned every note.", "100 Days, 100 Nights", 2007]
  ]),
  jazz: layers([
    ["Louis Armstrong Plays W.C. Handy", "Louis Armstrong", "The man who taught jazz to sing.", "St. Louis Blues", 1954],
    ["Ellington at Newport", "Duke Ellington", "One long saxophone solo, and the crowd loses its mind.", "Diminuendo and Crescendo in Blue", 1956],
    ["Sarah Vaughan", "Sarah Vaughan", "A voice that moves like a horn.", "Lullaby of Birdland", 1955],
    ["Saxophone Colossus", "Sonny Rollins", "Big, friendly and full of ideas.", "St. Thomas", 1957],
    ["Birth of the Cool", "Miles Davis", "Where jazz learned to relax.", "Boplicity", 1957],
    ["Jazz at Massey Hall", "The Quintet", "Five giants of bebop, one night in Toronto.", "Salt Peanuts", 1953]
  ], [
    ["Time Out", "The Dave Brubeck Quartet", "Odd rhythms that somehow became a hit.", "Take Five", 1959],
    ["A Love Supreme", "John Coltrane", "A prayer in four parts.", "Acknowledgement", 1965],
    ["Mingus Ah Um", "Charles Mingus", "Gospel, blues and a bit of mischief.", "Goodbye Pork Pie Hat", 1959],
    ["Moanin'", "Art Blakey and the Jazz Messengers", "The one that gets your foot going.", "Moanin'", 1959],
    ["Head Hunters", "Herbie Hancock", "Jazz finds the funk.", "Chameleon", 1973],
    ["Waltz for Debby", "Bill Evans Trio", "You can hear the glasses clink.", "My Foolish Heart", 1962]
  ], [
    ["Getz/Gilberto", "Stan Getz and João Gilberto", "Brazil's bossa nova goes everywhere.", "The Girl from Ipanema", 1964],
    ["Mulatu of Ethiopia", "Mulatu Astatke", "Ethiopian scales, American groove.", "Mulatu", 1972],
    ["Scenery", "Ryo Fukui", "A self-taught pianist from Hokkaido, finally getting his due.", "Early Summer", 1976],
    ["Jazz på svenska", "Jan Johansson", "Swedish folk songs, for piano and bass.", "Visa från Utanmyra", 1964],
    ["Water from an Ancient Well", "Abdullah Ibrahim", "South Africa, remembered from exile.", "Mannenberg", 1985],
    ["Tango: Zero Hour", "Astor Piazzolla", "Tango for listening, not just dancing.", "Milonga del Ángel", 1986]
  ], [
    ["The Epic", "Kamasi Washington", "Nearly three hours, and it earns the name.", "Truth", 2015],
    ["Black Radio", "Robert Glasper Experiment", "Jazz, soul and hip-hop at the same table.", "Afro Blue", 2012],
    ["Chamber Music Society", "Esperanza Spalding", "Bass, voice and strings, light as air.", "Little Fly", 2010],
    ["Your Queen Is a Reptile", "Sons of Kemet", "Tuba, two drummers and nine alternative queens.", "My Queen Is Harriet Tubman", 2018],
    ["Promises", "Floating Points and Pharoah Sanders", "Seven notes, repeated, until you're somewhere else.", "Movement 1", 2021],
    ["For One to Love", "Cécile McLorin Salvant", "Old songs sung with a raised eyebrow.", "Wives and Lovers", 2015]
  ], [
    ["Journey in Satchidananda", "Alice Coltrane", "Harp, drone and a deep breath.", "Journey in Satchidananda", 1971],
    ["Afro-Harping", "Dorothy Ashby", "A harp has no business being this funky.", "Soul Vibrations", 1968],
    ["Money Jungle", "Duke Ellington", "Duke meets two younger players, and sparks fly.", "Fleurette Africaine", 1963],
    ["We Insist! Max Roach's Freedom Now Suite", "Max Roach", "The civil rights movement, set to drums.", "Driva' Man", 1960],
    ["Out to Lunch!", "Eric Dolphy", "Crooked, playful and like nothing else.", "Hat and Beard", 1964],
    ["Karma", "Pharoah Sanders", "Half an hour of peace, with some storms on the way.", "The Creator Has a Master Plan", 1969]
  ])
};

const SOUNDS = { rock: "Rock", hiphop: "Hip-hop", soul: "Soul and R&B", jazz: "Jazz" };

// Follow what you love: know this, try that.
const ALBUM_LEADS = {
  "Rumours": "Tapestry", "Abbey Road": "Pet Sounds", "The Dark Side of the Moon": "Journey in Satchidananda", "Born to Run": "Lost in the Dream",
  "Nevermind": "MTV Unplugged in New York", "OK Computer": "Ege Bamyasi", "Is This It": "Marquee Moon",
  "Thriller": "Off the Wall", "Purple Rain": "The ArchAndroid", "Like a Prayer": "Violator", "21": "At Last!", "1989": "Punisher",
  "Future Nostalgia": "Bad Girls", "Body Talk": "Discovery",
  "The Miseducation of Lauryn Hill": "A Seat at the Table", "Ready to Die": "Illmatic", "All Eyez on Me": "The Chronic", "Stankonia": "Bizarre Ride II the Pharcyde",
  "good kid, m.A.A.d city": "To Pimp a Butterfly", "The Low End Theory": "Blowout Comb", "The Blueprint": "Madvillainy",
  "What's Going On": "Super Fly", "Songs in the Key of Life": "Innervisions", "I Never Loved a Man the Way I Love You": "Amazing Grace",
  "Back to Black": "100 Days, 100 Nights", "Lemonade": "Renaissance", "Voodoo": "Inspiration Information", "Baduizm": "Black Radio",
  "Kind of Blue": "A Love Supreme", "At Folsom Prison": "Johnny Cash with His Hot and Blue Guitar!", "Blue": "Pink Moon", "Highway 61 Revisited": "Horses",
  "Legend": "Zombie", "Buena Vista Social Club": "Miss Perfumado", "Come Away with Me": "Ella and Louis",
  "A Love Supreme": "Karma", "To Pimp a Butterfly": "The Epic", "Pet Sounds": "Forever Changes", "Super Fly": "They Say I'm Different",
  "Time Out": "Scenery", "Zombie": "Mulatu of Ethiopia", "Discovery": "Trans-Europe Express"
};

STAMPS.push(
  ["ears", "All Ears", "Know every one of the 25 that change a room", s => FACETS.find(f => f.id === "music").categories.every(c => madeMine(s, "music", c.items.slice(0, 5)) === 5), "music"],
  ["borders", "No Borders", "Know five albums from around the world", s => madeMine(s, "music", [...ALBUM_GRIDS.wide[1].items, ...Object.keys(SOUNDS).flatMap(g => ALBUM_GRIDS[g][2].items)]) >= 5, "music"],
  ["source", "At the Source", "Know five albums that started something", s => madeMine(s, "music", [...ALBUM_GRIDS.wide[0].items, ...Object.keys(SOUNDS).flatMap(g => ALBUM_GRIDS[g][0].items)]) >= 5, "music"],
  ["scene", "Regular on the Scene", "Know ten albums in one style", s => Object.keys(SOUNDS).some(g => madeMine(s, "music", ALBUM_GRIDS[g].flatMap(c => c.items)) >= 10), "music"],
  ["crate", "Crate Digger", "Know one that most people missed", s => Object.keys(SOUNDS).some(g => madeMine(s, "music", ALBUM_GRIDS[g][4].items) > 0), "music"]
);
