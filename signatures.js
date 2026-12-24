// Something to aspire to: one thing in each facet that most people don't know, and that they can bring to the table.
// It is in view from the start and opens once they have the foundations.
// [title, who or what, why it matters, how to begin, tags (food only)]
const SIGNATURES = {
  food: {
    ask: "A dish people ask you to make", verb: "I’ve made it for someone", noun: "dish",
    list: [
      ["Mole poblano", "Mexico", "Chiles, nuts, seeds, spices and a little chocolate. Families guard their versions.", "Make the sauce on its own first. It keeps, and it only gets better.", ["meat", "nuts", "peanuts", "sesame", "gluten"]],
      ["Layered vegetable biryani", "South Asia", "Rice, spiced vegetables and saffron, sealed in one pot and opened at the table.", "Practice cooking the rice part of the way. That’s the whole trick.", ["dairy"]],
      ["Hand-cut pasta and your own sauce", "Italy", "Flour, eggs and your hands. Nobody forgets who made it.", "Make the noodles on a quiet Sunday, just for you, before you make them for guests.", ["eggs", "gluten"]],
      ["Dosa with coconut chutney", "South India", "A crisp, lacy pancake from a batter that ferments overnight.", "Expect the first few to tear. Everyone’s do.", []],
      ["Cassoulet", "Southwest France", "White beans and meat, baked slowly until there’s a crust to crack.", "Start with the beans. Get those right and the rest is patience.", ["meat"]],
      ["Hand-folded dumplings", "Across Asia", "Get people folding with you and dinner makes itself.", "Buy the wrappers, and put your effort into the filling.", ["gluten", "soy"]]
    ]
  },
  style: {
    ask: "The piece people know you by", verb: "It’s mine now", noun: "piece",
    list: [
      ["A jacket tailored to you", "Fit", "Fit is the thing people notice and can’t name.", "Thrift one that fits in the shoulders, then have a tailor do the rest."],
      ["Something handed down", "Family", "It comes with a story nobody else can tell.", "Ask an older relative what they’ve kept, and why."],
      ["A piece from your own culture", "Roots", "Worn your way, with everyday clothes, it says where you come from.", "Start with one small thing: a scarf, a shirt, a piece of jewelry."],
      ["Visible mending", "Craft", "Repairs you’re proud of. Japanese sashiko made an art of it.", "Practice on jeans. Straight lines of thread are all it takes."],
      ["Something from a local maker", "Community", "When someone asks where it’s from, you know the person.", "Look at a craft market before you look online."]
    ]
  },
  movies: {
    ask: "The film you get to show people", verb: "I’ve seen it", noun: "film",
    list: [
      ["Killer of Sheep", "Charles Burnett, 1978", "Everyday life in Watts, made for very little. Music rights kept it out of theaters for decades.", "Don’t wait for a plot. Watch it like a photo album."],
      ["Daughters of the Dust", "Julie Dash, 1991", "The first feature directed by a Black American woman to reach theaters across the US.", "Let the language wash over you. It gets clearer as it goes."],
      ["Touki Bouki", "Djibril Diop Mambéty, 1973", "Two young lovers in Dakar dream of Paris. A landmark of African film.", "It jumps around on purpose. Go with it."],
      ["Man with a Movie Camera", "Dziga Vertov, 1929", "One city, no story, and nearly every editing trick films still use.", "It’s silent and just over an hour. Pick a version with music you like."],
      ["Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles", "Chantal Akerman, 1975", "Three days of one woman’s chores. Critics voted it the greatest film ever made in 2022.", "It’s over three hours. Notice the first time her routine slips."]
    ]
  },
  music: {
    ask: "The album you get to play people", verb: "I know it well", noun: "album",
    list: [
      ["Gospel Train", "Sister Rosetta Tharpe, 1956", "She was playing electric guitar this way before rock and roll had a name.", "Then look up film of her playing. You’ll see it straight away."],
      ["Just Another Diamond Day", "Vashti Bunyan, 1970", "It hardly sold, so she gave up music. Thirty years later, people found it.", "Play it on a slow morning."],
      ["Pastel Blues", "Nina Simone, 1965", "Ends with ten minutes of “Sinnerman” that have been borrowed ever since.", "Start at the end, with “Sinnerman”."],
      ["World of Echo", "Arthur Russell, 1986", "A cello, a voice and a lot of space. He died before most people heard him.", "Use headphones, at night."],
      ["Silver Apples", "Silver Apples, 1968", "Two people and a homemade electronic machine, years ahead of everyone.", "Play “Oscillations” first, then tell someone it’s from 1968."]
    ]
  },
  books: {
    ask: "The book you get to lend people", verb: "I’ve read it", noun: "book",
    list: [
      ["Their Eyes Were Watching God", "Zora Neale Hurston, 1937", "Went out of print for years, until other writers, Alice Walker among them, brought her back.", "Read a page aloud. The voices are written to be heard."],
      ["Pedro Páramo", "Juan Rulfo, 1955", "A short ghost story that helped Gabriel García Márquez find his way.", "If you’re unsure who’s alive, you’re reading it right."],
      ["Stoner", "John Williams, 1965", "An ordinary life, told so well that it found its readers decades late.", "Nothing much happens. Give it fifty pages."],
      ["Season of Migration to the North", "Tayeb Salih, 1966", "A man comes home to Sudan and meets a stranger with secrets. A classic of Arabic fiction.", "It’s short enough for a weekend, and you’ll want to talk about it."],
      ["Kindred", "Octavia E. Butler, 1979", "A modern woman is pulled back in time to the plantation of her ancestors.", "It moves fast. Start it when you have an evening free."]
    ]
  }
};

STAMPS.unshift(["known", "Known For", "Make one signature your own", s => Object.values(s.sig || {}).some(x => x.done)]);
