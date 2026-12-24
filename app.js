(() => {
  const KEY = "life5x5";
  const $ = id => document.getElementById(id);
  const facet = id => FACETS.find(f => f.id === id);

  // Food's two questions. Where you are sets where you start; how you want to be seen sets the grid.
  const NOW = { new: "Just starting", some: "I cook a little", lots: "I cook all the time" };
  const GOALS = {
    own: ["Can hold their own", "25 things that make good dinners easy, any night of the week."],
    wide: ["Well-rounded cook", "Range: at home in kitchens from five different places."],
    deep: ["Chef in training", "Depth: the techniques everything else is built on."]
  };
  const LEVELS = { basics: "Just the basics (5)", own: "Hold my own (25)" };
  const DIETS = {
    all: ["Anything goes", ""],
    pesc: ["Pescatarian", "meat"],
    veg: ["Vegetarian", "meat fish shellfish"],
    vegan: ["Vegan", "meat fish shellfish dairy eggs"]
  };
  const AVOID = ["dairy", "eggs", "fish", "shellfish", "nuts", "peanuts", "soy", "gluten", "sesame"];
  const WAYS = {
    food: ["Make it", "Buy it"],
    style: ["Thrift it", "Buy it new"],
    movies: ["Watch it", "Just know it"],
    music: ["One song", "Whole album"],
    books: ["Read it", "Listen", "Just know it"]
  };
  const EASY = { food: 1, style: 0, movies: 1, music: 0, books: 2 };
  const EASY_LABEL = { food: "the quick version", style: "the thrifted version", movies: "the two-line version", music: "one song", books: "the two-line version" };

  const fresh = () => ({
    seen: false, first: null, level: {}, budget: { food: "mid", style: "mid" }, time: "some",
    diet: "all", avoid: [], foodAsked: false, status: {}, ways: {}, no: {}, slots: {},
    moment: "friends", picks: {}, keep: {}, nights: [], tap: "mark", step: "staples", look: "basics", have: {},
    now: null, goal: "own", path: "", places: [], made: {}, done: {}, stamps: {}, turned: false
  });
  let state = fresh();
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* private mode: keep it in memory */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  let page = "intro";
  let tab = "mix";
  let sel = null;       // { f, c, r }
  let mode = null;      // "reason" | "needs" | null: what the card is asking
  let notice = "";
  let openDish = null;  // the recipe showing its details
  let openBand = null;  // the band showing its details
  let rolled = [];      // bands that just changed, so they can animate

  /* ---------- picks ---------- */

  const key = (f, item) => f + ":" + item[0];

  function allowed(f, item) {
    if (state.no[key(f, item)]) return false;
    if (f !== "food") return true;
    return edible(item[4].split(" "));
  }
  function edible(tags) {
    const out = DIETS[state.diet][1].split(" ").concat(state.avoid);
    if (state.budget.food === "tight") out.push("pricey");
    return !tags.some(t => t && out.includes(t));
  }

  // The order food picks are offered in: this grid first, then what lies beyond it.
  // Places someone asked for get a spot in every grid.
  function foodOrder(c, level) {
    const all = facet("food").categories[c].items.map(i => i[0]);
    const row = p => { const x = PLACES[p][c]; return Array.isArray(x) ? x[0] : x; };
    const loved = state.places.map(row), core = all.slice(0, CORE_COUNT[c]);
    const wide = [...loved, ...Object.keys(PLACES).filter(p => !state.places.includes(p)).map(row)];
    const deep = CHEF[c].map(i => i[0]);
    const lead = list => [...list.slice(0, 5 - Math.min(2, loved.length)), ...loved.slice(0, 2), ...list];
    return [...new Set(level === "wide" ? [...wide, ...core, ...deep] : level === "deep" ? [...lead(deep), ...wide, ...core] : [...lead(core), ...wide, ...deep])];
  }

  // Five slots per category. A slot keeps its pick until it stops fitting,
  // so one swap never moves anything else.
  function slots(f, c) {
    const food = f === "food";
    const id = food ? `food.${levelOf(f)}.${c}` : f + "." + c;
    let items = facet(f).categories[c].items;
    if (food) { // anything moved to the record waits at the back of the line
      const list = foodOrder(c, levelOf(f)).map(n => items.find(i => i[0] === n));
      items = [...list.filter(i => !state.done[key(f, i)]), ...list.filter(i => state.done[key(f, i)])];
    }
    // Well-rounded keeps its rows lined up by place; elsewhere, what suits them best comes first.
    const start = food && levelOf(f) !== "wide" ? items.filter(i => allowed(f, i)) : items;
    const now = state.slots[id] || start.slice(0, 5).map(i => i[0]);
    const keep = now.map(t => { const i = items.find(x => x[0] === t); return i && allowed(f, i) ? i : null; });
    const result = keep.map((item, r) => {
      if (item) return item;
      const next = items.find(i => allowed(f, i) && !keep.includes(i)) || null;
      keep[r] = next;
      return next;
    });
    state.slots[id] = result.map(i => i ? i[0] : "");
    return result;
  }

  const levelOf = f => f === "style" || (f === "food" && !GOALS[state.level.food]) ? "own" : state.level[f] || "own"; // Style has its own Basics step
  const order = () => state.first
    ? [facet(state.first), ...FACETS.filter(f => f.id !== state.first)] : FACETS;

  function columns() {
    if (tab === "mix") return [];
    const rows = levelOf(tab) === "basics" ? 1 : 5;
    return facet(tab).categories.map((cat, c) => ({
      name: cat.name, f: tab, cells: Array.from({ length: rows }, (_, r) => ({ f: tab, c, r }))
    }));
  }
  const itemAt = s => slots(s.f, s.c)[s.r];
  const same = (a, b) => a && b && a.f === b.f && a.c === b.c && a.r === b.r;

  function wayOf(f, item) {
    const chosen = state.ways[key(f, item)];
    if (chosen !== undefined) return chosen;
    if (f === "food") {
      if (state.time === "little") return 1;
      if (state.budget.food === "tight") return item[5] === "buy" ? 1 : 0;
      return 0;
    }
    if (f === "style") return state.budget.style === "flex" ? 1 : 0;
    return 0;
  }

  function wayText(s, item, way) {
    const cat = facet(s.f).categories[s.c];
    if (s.f === "food") {
      const cheap = (item[5] === "buy" ? 1 : 0) === way ? "Usually the cheaper way. " : "";
      const keeps = way === 0 ? item[6] || cat.keeps || "" : "";
      return [way ? item[3] : item[2], cheap + keeps];
    }
    if (s.f === "style") return [way ? cat.fresh : cat.thrift, "The right fit: " + item[2]];
    if (s.f === "movies") return way ? [item[3], ""] : ["Check your library and the free streaming services first.", ""];
    if (s.f === "music") return way ? ["Front to back, in order, while you cook or walk.", ""] : ["Start with “" + item[3] + ".”", ""];
    return [["Your library probably has it.", ""], ["Many libraries lend audiobooks free through an app.", ""], [item[3], ""]][way];
  }

  /* ---------- tonight ---------- */

  const VERBS = { food: "Cook", style: "Wear", movies: "Watch", music: "Play", books: "Read" };
  const moment = () => MOMENTS.find(m => m.id === state.moment);
  const find = (f, title) => {
    const cats = facet(f).categories;
    for (let c = 0; c < cats.length; c++) { const i = cats[c].items.find(x => x[0] === title); if (i) return { c, item: i }; }
  };
  const dish = t => DISHES.find(d => d[0] === t);
  const outfit = t => OUTFITS.find(o => o[0] === t);
  const dishTags = d => d[4].split(" ").concat(...d[3].map(p => find("food", p).item[4].split(" "))).filter(Boolean);

  function fits(f, title) {
    if (state.no[f + ":" + title]) return false;
    if (f !== "food") return true;
    const d = dish(title);
    // Until we know what someone eats, only offer dishes free of everything on the list.
    return state.foodAsked ? edible(dishTags(d)) : !dishTags(d).length;
  }
  function options(f) {
    let list = moment()[f].filter(t => fits(f, t));
    if (f === "food" && levelOf(f) !== "own") { // lead with dinners from the grid they're on
      const own = DISHES.filter(d => d[5] === levelOf(f) && d[6].includes(state.moment) && fits(f, d[0])).map(d => d[0]);
      list = own.length > 1 ? own : [...own, ...list];
    }
    // If this moment has run dry, borrow from the others.
    if (list.length < 2) list = [...new Set([...list, ...MOMENTS.flatMap(m => m[f]).filter(t => fits(f, t))])];
    // Skip films and books they already know, unless that's all there is.
    const unseen = f === "movies" || f === "books" ? list.filter(t => state.status[f + ":" + t] !== "mine") : list;
    return unseen.length ? unseen : list;
  }
  function roll(f) {
    const list = options(f), now = state.picks[f];
    const others = list.filter(t => t !== now);
    const from = others.length ? others : list;
    state.picks[f] = from.length ? from[Math.floor(Math.random() * from.length)] : null;
    rolled.push(f);
  }
  function settle() { // fill gaps and drop anything that no longer fits
    for (const { id } of FACETS) {
      const t = state.picks[id];
      if (!t || !fits(id, t)) { delete state.keep[id]; const l = options(id); state.picks[id] = l[0] || null; }
    }
  }
  function about(f, title) {
    if (f === "food") { const d = dish(title); return { by: "", why: d[1], more: d[2], parts: d[3] }; }
    if (f === "style") { const o = outfit(title); return { by: "", why: o[1], more: "Swap in whatever you already own that's close.", parts: o[2] }; }
    const { item } = find(f, title);
    return { by: item[1], why: item[2], more: f === "music" ? `Start with “${item[3]}.”` : item[3], parts: [] };
  }

  function drawMix() {
    settle();
    const bands = order().map(({ id: f }) => {
      const t = state.picks[f];
      const verb = moment().say[f] || VERBS[f];
      if (!t) return `<section class="band" data-f="${f}"><p class="verb">${verb}</p><h2>Nothing left that fits</h2></section>`;
      const a = about(f, t), open = openBand === f, kept = state.keep[f];
      return `<section class="band ${open ? "open" : ""} ${kept ? "kept" : ""} ${rolled.includes(f) ? "roll" : ""}" data-f="${f}" data-band="${f}">
        <button class="face" data-act="band" data-v="${f}" aria-expanded="${open}"><span class="verb">${verb}</span><span class="name">${t}</span>${a.by ? `<span class="by">${a.by}</span>` : ""}<span class="why">${a.why}</span></button>
        ${open ? `<div class="inside"><p>${a.more}</p>${a.parts.length ? `<p class="parts">${f === "food" ? "Uses" : "The full look:"} ${low(a.parts.join(", "))}.</p>` : ""}
          ${f === "food" ? btn("needs", state.foodAsked ? foodSummary() : "Plant-based for now. Tell it what you eat", 'class="link"') : ""}
          ${btn("never", "Never show me this", `class="link" data-v="${f}"`)}</div>` : ""}
        <div class="tools">${btn("keep", kept ? "Kept" : "Keep", `data-v="${f}" ${pressed(kept)} aria-label="Keep ${t.replace(/"/g, "&quot;")}"`)}${btn("reroll", "Swap", `data-v="${f}" aria-label="Swap ${t.replace(/"/g, "&quot;")}"`)}</div>
      </section>`;
    }).join("");
    $("mix").innerHTML = mode === "needs-page" ? needsForm(false) : `
      <header class="what"><h2>Try it on tonight</h2><p>Be someone who ${promise()}. Keep what you like, shuffle the rest.<span class="hint"> Tap any pick for more.</span></p></header>
      <div class="moments" role="group" aria-label="What's the occasion?">${MOMENTS.map(m => btn("moment", m.name, `data-v="${m.id}" ${pressed(m.id === state.moment)}`)).join("")}</div>
      <div class="bands">${bands}</div>
      <div class="deal">${btn("shuffle", "Shuffle", 'class="btn big"')}${btn("save", savedNow() ? "Saved" : "Save this one", `class="btn quiet" ${savedNow() ? "disabled" : ""}`)}</div>`;
    rolled = [];
  }
  const savedNow = () => state.nights.some(n => FACETS.every(f => n.picks[f.id] === state.picks[f.id]));

  /* ---------- drawing ---------- */

  const btn = (act, label, extra = "") => `<button data-act="${act}" ${extra}>${label}</button>`;
  const pressed = on => `aria-pressed="${!!on}"`;
  const select = (act, label, value, options) =>
    `<label class="pick"><span>${label}</span><select data-change="${act}">${options.map(([v, t, off]) =>
      `<option value="${v}" ${v === value ? "selected" : ""} ${off ? "disabled" : ""}>${t}</option>`).join("")}</select></label>`;

  function drawNav() {
    const n = state.nights.length + Object.values(state.status).filter(v => v === "want").length;
    $("nav").innerHTML = page === "intro"
      ? btn("skip", "Skip the intro", 'class="link"')
      : btn("list", n ? `My story (${n})` : "My story", 'class="link"') + btn("intro", "Why five?", 'class="link"');
  }

  // New stamps get one quiet line at the bottom of the screen.
  let toastTimer = 0;
  function checkStamps() {
    const won = STAMPS.filter(([id, , , test]) => !state.stamps[id] && test(state));
    if (!won.length) return;
    won.forEach(([id]) => { state.stamps[id] = true; });
    $("toast").textContent = `New stamp${won.length > 1 ? "s" : ""}: ${won.map(w => w[1]).join(", ")}`;
    $("toast").classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").classList.remove("on"), 3500);
  }

  function drawTabs() {
    $("tabs").innerHTML = [["mix", "Tonight"], ...FACETS.map(f => [f.id, f.name])]
      .map(([id, n]) => btn("tab", n, `data-f="${id}" data-v="${id}" aria-current="${id === tab}"`)).join("");
  }

  function drawBar() {
    const f = facet(tab);
    if (mode === "needs-page") {
      $("bar").innerHTML = `<header class="what">${aim()}<h2>Who do you want to be in the kitchen?</h2><p>Your answers build your grid. Change them any time.</p></header>`;
      return;
    }
    const coach = coached() ? (tab === "food" && state.step === "pantry" ? GRID_COACH[levelOf("food")] : COACH[stepNow()]) : [levelOf(tab) === "own" ? f.title : f.title.replace("25", "5"), f.about];
    const what = (coached() ? stepper() : "") + `<header class="what">${aim()}<h2>${coach[0]}</h2><p>${coach[1]}</p></header>`;
    if (tab === "style" && !onGrid()) { $("bar").innerHTML = what; return; }
    if (tab === "food" && !onGrid()) {
      $("bar").innerHTML = what + btn("needs", "Change my answers", 'class="pick"') +
        (state.step === "recipes" ? select("budget", "Budget", state.budget.food, BUDGETS) : "");
      return;
    }
    const tune = tab === "food" || tab === "style"
      ? select("budget", "Budget", state.budget[tab], BUDGETS) : "";
    $("bar").innerHTML = what + `<div class="ways">${btn("tapmode", TAP[tab], `data-v="mark" ${pressed(state.tap === "mark")}`)}${btn("tapmode", "Tell me more", `data-v="read" ${pressed(state.tap === "read")}`)}</div>` +
      (tab === "style" ? "" : tab === "food" ? select("level", "Seen as", levelOf(tab), Object.entries(GOALS).map(([id, g]) => [id, g[0]])) : select("level", "Seen as", levelOf(tab), [["basics", LEVELS.basics], ["own", LEVELS.own], ["wide", "Well-rounded (soon)", 1], ["deep", "Expert in training (soon)", 1]])) +
      (state.tap === "read" ? tune + (tab === "food" ? select("time", "Time", state.time, [["little", "Not much"], ["some", "I like to cook"]]) : "") : "") +
      (tab === "food" ? btn("needs", "Change my answers", 'class="pick"') : "");
  }
  const BUDGETS = [["tight", "Keep it cheap"], ["mid", "Balanced"], ["flex", "Happy to spend"]];

  /* ---------- food and style, step by step ---------- */

  const GRID_STEP = { food: "pantry", style: "closet" }; // the step that shows the full grid
  const coached = () => tab in GRID_STEP;
  const stepNow = () => tab === "food" ? state.step : state.look;
  const onGrid = () => !coached() || stepNow() === GRID_STEP[tab];

  const COACH = {
    staples: ["First, get the kitchen ready", "Cooking feels easy when the basics are already there. Tap what you have, and pick up the rest as you need it."],
    recipes: ["Now feed somebody", "This is where people see it. The dinners you’re closest to come first, and each one leads to another."],
    basics: ["You’re closer than you think", "These ten pieces do most of the work. Tap what’s already in your closet. Close enough counts."],
    closet: ["Now make it look like you", "Stick to navy, white, gray and tan, plus one color you love. Tap what you own, and I’ll tell you what to add next."],
    outfits: ["Now wear it like it’s yours", "The outfits you’re closest to come first. Something similar works just as well."]
  };
  const GRID_COACH = {
    own: ["25 things that make dinner easy", "Sauces, stocks and blends you can make or buy, plus what goes with them. Tap what you have, and I’ll tell you what’s next."],
    wide: ["25 ways to cook the world", "Flavors from kitchens around the world, one step at a time. Tap what you have or can make, and I’ll tell you what’s next."],
    deep: ["25 things chefs learn first", "The sauces, stocks and techniques everything else is built on. Tap what you can already do, and I’ll tell you what’s next."]
  };
  const staple = i => i[2] && !edible(i[2].split(" ")) ? i[1] : i[0];
  const staples = () => STAPLES.flatMap(g => g.items.map(staple));
  const got = t => state.status["food:" + t] === "mine";
  const stocks = () => facet("food").categories[1].items.slice(0, CORE_COUNT[1]).map(i => i[0]);
  // Any everyday stock can stand in for any other.
  const hasPart = p => got(p) || (stocks().includes(p) && stocks().some(got));
  const missing = d => d[3].filter(p => !hasPart(p));
  // Dinners from the grid they're on come first. The other levels stay out of the way.
  const dishes = () => DISHES.filter(d => fits("food", d[0]) && (!d[5] || d[5] === levelOf("food") || state.places.includes(d[7]) || state.made[d[0]]))
    .map(d => ({ d, lead: (d[5] || "own") === levelOf("food") || state.places.includes(d[7]) ? 0 : 1, need: missing(d).map(p => stocks().includes(p) ? "Vegetable stock" : p) })) // the one stock that covers them all
    .sort((a, b) => a.lead - b.lead || a.need.length / a.d[3].length - b.need.length / b.d[3].length);
  const low = t => t.toLowerCase().replace(/italian|cajun|dijon|parmesan|french|provence/g, w => w[0].toUpperCase() + w.slice(1));

  const stepsHtml = steps => `<div class="stepper" role="group" aria-label="Steps">${steps.map(([id, n, sub], i) =>
    btn("step", `<b>${i + 1}. ${n}</b><small>${sub}</small>`, `data-f="${tab}" data-v="${id}" aria-current="${stepNow() === id ? "step" : "false"}"`)).join("")}</div>`;

  function stepper() {
    if (tab === "style") {
      const all = columns().flatMap(c => c.cells).map(itemAt).filter(Boolean);
      return stepsHtml([
        ["basics", "Basics", `${basics().filter(i => owns(i[0])).length} of ${basics().length}`],
        ["closet", "Closet", `${all.filter(i => owns(i[0])).length} of ${all.length}`],
        ["outfits", "Outfits", `${readyLooks()} ready`]
      ]);
    }
    const ready = dishes().filter(x => !x.need.length).length, list = staples();
    const pantry = ownedFood();
    return stepsHtml([
      ["staples", "Staples", `${list.filter(n => state.have[n]).length} of ${list.length}`],
      ["pantry", levelOf("food") === "deep" ? "Skills" : "Pantry", `${pantry} so far`],
      ["recipes", "Dinners", `${ready} ready`]
    ]);
  }

  // The most useful thing to add: whatever is missing from the dinner they're closest to.
  const ownedFood = () => facet("food").categories.flatMap(c => c.items).filter(i => got(i[0])).length;
  function nextBuy() {
    const shown = columns().flatMap(c => c.cells).map(itemAt).filter(Boolean).map(i => i[0]);
    const open = dishes().filter(x => x.need.some(p => shown.includes(p)));
    const close = open.find(x => x.need.every(p => shown.includes(p) || stocks().includes(p))) || open[0];
    if (!close) return null;
    return { dish: close.d[0], left: close.need.length, item: close.need.find(p => shown.includes(p)) };
  }

  function drawStaples() {
    const rows = [0, 1, 2];
    $("board").innerHTML = `<div class="grid">${STAPLES.map(g => `<h3>${g.name}</h3>`).join("")}${rows.map(r => STAPLES.map(g => {
      const n = staple(g.items[r]);
      return btn("have", `<b>${n}</b>`, `class="tile ${state.have[n] ? "mine" : ""}" data-f="food" data-v="${n}" ${pressed(state.have[n])}`);
    }).join("")).join("")}</div>`;
    const list = staples(), n = list.filter(x => state.have[x]).length, left = list.length - n;
    const line = !n ? "Most kitchens have a few of these already." : !left ? "Fully stocked. On to the good part." :
      left <= 4 ? `Only ${left} to pick up: ${list.filter(x => !state.have[x]).join(", ").toLowerCase().replace("dijon", "Dijon")}.` : "Good start. You can move on any time.";
    coachCard(`<p class="score"><b>${n}</b> of ${list.length}</p><p class="why">${line}</p>${btn("step", "Next: build your pantry", 'class="btn" data-v="pantry"')}`);
  }

  // Everything in the grid they've mastered. Five is enough to trade for something new.
  const mastered = () => columns().flatMap(c => c.cells).filter(c => itemAt(c) && got(itemAt(c)[0]));
  // Ready for the grid they said they were aiming at?
  const canMoveUp = () => levelOf("food") === "own" && state.goal !== "own" &&
    (mastered().length >= 10 || dishes().filter(x => !x.need.length).length >= 2);

  function drawPantryCoach() {
    const n = mastered().length, ready = dishes().filter(x => !x.need.length).length, nb = nextBuy(), up = canMoveUp();
    const line = notice || (up ? `You’ve got the core. <b>${GOALS[state.goal][0]}</b> is next.` :
      nb ? `${levelOf("food") === "own" ? "Add" : "Try"} <b>${low(nb.item)}</b> next. ${nb.left === 1 ? "It’s all you need for" : `You’re ${nb.left} away from`} ${low(nb.dish)}.` :
      "These are all yours. Bring in what’s next.");
    coachCard(`<p class="score"><b>${n}</b> of 25</p><p class="why">${line}</p>
      ${up ? btn("moveup", "Show me my next grid", 'class="btn"') : btn("step", ready ? `Next: cook ${ready === 1 ? "a dinner" : `one of ${ready} dinners`}` : "See the dinners", 'class="btn" data-v="recipes"')}
      ${n >= 5 ? btn("graduate", `Keep my ${n} and bring in new ones`, 'class="link"') : ""}`);
  }
  function coachCard(html) {
    const card = $("card");
    card.hidden = false; card.dataset.f = tab; card.classList.add("tally"); card.innerHTML = html;
  }

  function drawRecipes() {
    const groups = [["Ready to cook", x => !x.need.length], ["Almost there", x => x.need.length > 0 && x.need.length <= 2], ["For later", x => x.need.length > 2]];
    const all = dishes();
    $("card").hidden = true;
    $("board").innerHTML = groups.map(([name, test]) => {
      const list = all.filter(test);
      return list.length ? `<h3 class="group">${name}</h3><div class="dishes">${list.map(({ d, need }) => {
        const open = openDish === d[0];
        return `<section class="dish ${need.length ? "" : "ready"} ${open ? "open" : ""}" data-f="food">
          <button class="dishface" data-act="dish" data-v="${d[0]}" aria-expanded="${open}"><span class="name">${d[0]}</span><span>${state.made[d[0]] ? "You’ve made this. " : ""}${need.length ? "Needs " + low(need.join(", ")) : d[1]}</span></button>
          ${open ? `<div class="dishin"><p>${d[2]}</p><p class="note">Tap what you have:</p><div class="opts">${d[3].map(p => btn("part", p + (!got(p) && hasPart(p) ? " (your stock works)" : ""), `data-f="food" data-v="${p}" ${pressed(hasPart(p))}`)).join("")}</div>${btn("cook", "Put it in tonight’s plan", `class="btn" data-f="food" data-v="${d[0]}"`)}${btn("made", state.made[d[0]] ? "Made it" : "I made this", `class="btn quiet" data-v="${d[0]}" ${pressed(state.made[d[0]])}`)}</div>` : ""}
        </section>`;
      }).join("")}</div>` : "";
    }).join("") || "<p>No dish fits those filters yet. Try loosening one.</p>";
  }

  /* Style: the first two rows of the grid are the basics. */

  const owns = t => state.status["style:" + t] === "mine";
  const basicRows = () => [0, 1].map(r => facet("style").categories.map((_, c) => slots("style", c)[r]));
  const basics = () => basicRows().flat().filter(Boolean);
  // Layers and accessories an outfit isn't named for are finishing touches: nice, never required.
  const extra = (o, p) => find("style", p).c > 2 && !o[0].toLowerCase().includes(p.toLowerCase());
  const looks = () => OUTFITS
    .filter(o => fits("style", o[0]) && !o[2].some(p => state.no["style:" + p] && !extra(o, p)))
    .map(o => ({ o, need: o[2].filter(p => !extra(o, p) && !owns(p)), finish: o[2].filter(p => extra(o, p) && !state.no["style:" + p]) }))
    .sort((a, b) => a.need.length - b.need.length);
  const readyLooks = () => looks().filter(x => !x.need.length).length;

  // Of the outfits they're closest to, the missing piece that turns up in the most others.
  function nextPiece() {
    const open = looks().filter(x => x.need.length);
    if (!open.length) return null;
    const uses = p => open.filter(x => x.need.includes(p)).length;
    const [item, look] = open.filter(x => x.need.length === open[0].need.length)
      .flatMap(x => x.need.map(p => [p, x])).sort((a, b) => uses(b[0]) - uses(a[0]))[0];
    return { item, look };
  }
  const outfitsNext = n => btn("step", n ? `Next: wear ${n === 1 ? "your first outfit" : `one of ${n} outfits`}` : "See the outfits", 'class="btn" data-f="style" data-v="outfits"');

  function drawBasics() {
    $("board").innerHTML = `<div class="grid">${facet("style").categories.map(c => `<h3>${c.name}</h3>`).join("")}${basicRows().flat().map(i => i
      ? btn("part", `<b>${i[0]}</b>`, `class="tile ${owns(i[0]) ? "mine" : ""}" data-f="style" data-v="${i[0]}" ${pressed(owns(i[0]))}`)
      : '<div class="empty">Nothing left that fits</div>').join("")}</div>`;
    const list = basics(), n = list.filter(i => owns(i[0])).length, ready = readyLooks();
    const line = !n ? "You probably own a few of these already." : ready ? `You already have ${ready === 1 ? "a full outfit" : `${ready} full outfits`}.` : "Good start. You can move on any time.";
    coachCard(`<p class="score"><b>${n}</b> of ${list.length}</p><p class="why">${line}</p>${btn("step", "Next: fill the gaps", 'class="btn" data-f="style" data-v="closet"')}`);
  }

  function drawClosetCoach() {
    const n = columns().flatMap(c => c.cells).map(itemAt).filter(i => i && owns(i[0])).length, np = nextPiece();
    const line = np ? `Add <b>${low(np.item)}</b> next. ${np.look.need.length === 1 ? "It completes" : "One step closer to"} “${np.look.o[0]}.”` : looks().length ? "You can wear every outfit here." : "No outfits left that fit. Bring a piece back from My story.";
    const cat = np && facet("style").categories[find("style", np.item).c];
    coachCard(`<p class="score"><b>${n}</b> in your closet</p><p class="why">${line}</p>
      ${cat ? `<p class="note">${state.budget.style === "flex" ? cat.fresh : "If you thrift it: " + cat.thrift[0].toLowerCase() + cat.thrift.slice(1)}</p>` : ""}${outfitsNext(readyLooks())}`);
  }

  function drawOutfits() {
    const groups = [["Ready to wear", x => !x.need.length], ["One piece away", x => x.need.length === 1], ["For later", x => x.need.length > 1]];
    const all = looks();
    $("card").hidden = true;
    $("board").innerHTML = groups.map(([name, test]) => {
      const list = all.filter(test);
      return list.length ? `<h3 class="group">${name}</h3><div class="dishes">${list.map(({ o, need, finish }) => {
        const open = openDish === o[0], parts = o[2].filter(p => !finish.includes(p) && !state.no["style:" + p]);
        const chips = l => `<div class="opts">${l.map(p => btn("part", p, `data-f="style" data-v="${p}" ${pressed(owns(p))}`)).join("")}</div>`;
        const good = MOMENTS.filter(m => m.style.includes(o[0])).map(m => m.name.toLowerCase());
        return `<section class="dish ${need.length ? "" : "ready"} ${open ? "open" : ""}" data-f="style">
          <button class="dishface" data-act="dish" data-v="${o[0]}" aria-expanded="${open}"><span class="name">${o[0]}</span><span>${need.length ? "Needs " + low(need.join(", ")) : o[1]}</span></button>
          ${open ? `<div class="dishin"><p>${need.length ? o[1] + " " : ""}Good for: ${good.join(", ")}.</p><p class="note">Tap what you own:</p>${chips(parts)}${finish.length ? `<p class="note">Nice to finish it, but not needed:</p>${chips(finish)}` : ""}${btn("cook", "Put it in tonight’s plan", `class="btn" data-f="style" data-v="${o[0]}"`)}</div>` : ""}
        </section>`;
      }).join("")}</div>` : "";
    }).join("") || "<p>No outfits left that fit. Bring a piece back from My story to see some.</p>";
  }

  /* ---------- the story: choose who to be, start with what you have, take a step, repeat ---------- */

  // Why each facet matters (the intro says it too), and what to call going there next. It's a loop: books leads back to food.
  const STORY = {
    food: ["The dinner you make says you’re glad they came.", "what you cook", "style"],
    style: ["The outfit you choose speaks before you do.", "what you wear", "movies"],
    movies: ["A film you both love makes strangers friends.", "what you watch", "music"],
    music: ["The song you put on changes the room.", "what you play", "books"],
    books: ["The book you bring up starts the conversation.", "what you read", "food"]
  };
  const aim = () => `<p class="aim">${STORY[tab][0]}</p>`;
  const promise = () => state.first ? facet(state.first).promise : "brings a bit of all five";

  function drawOnward() {
    const to = STORY[tab][2], [begun, line] = chapter(tab);
    $("onward").hidden = mode === "needs-page";
    $("onward").innerHTML = `<p>${begun ? line : "One small step here counts."} There’s always a next one.</p><div>${btn("onward", `On to ${STORY[to][1]}`, `class="btn" data-f="${to}" data-v="${to}"`)}${btn("onward", "See it all together", 'class="link" data-v="mix"')}</div>`;
  }

  // Where each part of the story stands. [has it started, the line]
  function chapter(f) {
    const n = facet(f).categories.flatMap(c => c.items).filter(i => state.status[key(f, i)] === "mine").length;
    const many = (k, one, more) => k === 1 ? one : more.replace("#", k);
    if (f === "food") {
      const ready = dishes().filter(x => !x.need.length).length, made = Object.keys(state.made).length;
      if (made) return [1, many(made, "You’ve cooked your first dinner.", "You’ve cooked # different dinners.")];
      if (ready) return [1, many(ready, "You can cook a dinner from what’s in your kitchen.", "You can cook # dinners from what’s in your kitchen.")];
      return n || staples().some(x => state.have[x]) ? [1, "Your kitchen’s coming together. Your first dinner is next."] : [0, "Start with what’s already in your kitchen."];
    }
    if (f === "style") {
      const ready = readyLooks();
      if (ready) return [1, many(ready, "You have an outfit ready to go.", "You have # outfits ready to go.")];
      return n ? [1, "Your closet’s coming together. Your first outfit is next."] : [0, "Start with what’s already in your closet."];
    }
    return n ? [1, {
      movies: many(n, "You can join in on 1 movie.", "You can join in on # movies."),
      music: many(n, "You know 1 album that changes a room.", "You know # albums that change a room."),
      books: many(n, "You have 1 book worth bringing up.", "You have # books worth bringing up.")
    }[f]] : [0, { movies: "Start with the ones you’ve seen.", music: "Start with the ones you know.", books: "Start with the ones you’ve read." }[f]];
  }
  function storySoFar() {
    const all = order().map(f => ({ f, c: chapter(f.id) })), begun = all.filter(x => x.c[0]).length;
    const line = !begun ? "It starts with what you already have, know and love." :
      begun < 5 ? "Here’s what people already get to see. There’s no finish, just what’s next." : "All five are underway. There’s no finish, just what’s next.";
    return `<h2>You’re becoming someone who ${promise()}.</h2><p class="lead">${line}</p>
      <div class="chapters">${all.map(({ f, c }) => btn("onward", `<b>${f.name}</b><span>${c[1]}</span>`, `class="${c[0] ? "begun" : ""}" data-f="${f.id}" data-v="${f.id}"`)).join("")}</div>
      ${btn("direction", "Change direction", 'class="link"')}
      <h3>Stamps</h3><p class="note">For what you can do now. They never expire. Food has the first set.</p>
      <div class="stamps">${STAMPS.map(([id, name, what]) => `<div class="stamp ${state.stamps[id] ? "got" : ""}"><b>${name}</b><span>${what}</span>${state.stamps[id] ? '<span class="sr">Earned</span>' : ""}</div>`).join("")}</div>`;
  }

  const TAP = { food: "I've got this", style: "I own this", movies: "I've seen it", music: "I know it", books: "I've read it" };
  const LEFT = { movies: "Tap everything you've seen.", music: "Tap every album you know.", books: "Tap everything you've read." };
  const foodSummary = () => DIETS[state.diet][0] + (state.avoid.length ? ", no " + state.avoid.join(", ") : "");

  function needsForm(swapping) {
    return `<div class="${swapping ? "" : "ask"}" data-f="food">
      ${swapping || tab === "mix" ? `<h2>${swapping ? "Before I swap it: anything you don’t eat?" : "Anything you don’t eat?"}</h2>` : `
      <h3>Where are you now?</h3><div class="opts">${Object.entries(NOW).map(([id, t]) => btn("now", t, `data-v="${id}" ${pressed((state.now || "new") === id)}`)).join("")}</div>
      <h3>How would you like to be seen?</h3><div class="opts tight">${Object.entries(GOALS).map(([id, g]) => btn("goal", g[0], `data-v="${id}" ${pressed(state.goal === id)}`)).join("")}</div><p class="note goal">${GOALS[state.goal][1]}</p>`}
      <h3>I eat</h3><div class="opts">${Object.entries(DIETS).map(([id, d]) => btn("diet", d[0], `data-v="${id}" ${pressed(state.diet === id)}`)).join("")}</div>
      <h3>Leave out</h3><div class="opts">${AVOID.map(a => btn("avoid", a[0].toUpperCase() + a.slice(1), `data-v="${a}" ${pressed(state.avoid.includes(a))}`)).join("")}</div>
      ${swapping || tab === "mix" ? "" : `<h3>Somewhere you’d love to cook from? (optional)</h3><div class="opts">${Object.keys(PLACES).map(p => btn("place", p, `data-v="${p}" ${pressed(state.places.includes(p))}`)).join("")}</div>`}
      ${btn("needsdone", swapping ? "Swap it" : tab === "mix" ? "Show my food" : "Build my grid", 'class="btn"')}
      <small class="note">This is a starting filter, not a safety check. If you have an allergy, always read the label.</small></div>`;
  }

  function drawBoard() {
    if (mode === "needs-page") { $("board").innerHTML = needsForm(false); return; }
    $("facet").classList.toggle("wide", coached() && ["recipes", "outfits"].includes(stepNow()));
    if (tab === "food" && state.step === "staples") return drawStaples();
    if (tab === "food" && state.step === "recipes") return drawRecipes();
    if (tab === "style" && state.look === "basics") return drawBasics();
    if (tab === "style" && state.look === "outfits") return drawOutfits();
    const cols = columns(), rows = cols[0].cells.length, reading = state.tap === "read";
    let html = cols.map(c => `<h3>${c.name}</h3>`).join("");
    for (let r = 0; r < rows; r++) for (const col of cols) {
      const s = col.cells[r], item = itemAt(s);
      if (!item) { html += '<div class="empty">Nothing left that fits</div>'; continue; }
      const st = state.status[key(s.f, item)];
      html += btn("open", `<b>${item[0]}</b>${st === "want" ? "<em>★<span> Intrigued</span></em>" : ""}`,
        `class="tile ${st || ""} ${reading && same(s, sel) ? "sel" : ""}" data-f="${s.f}" data-c="${s.c}" data-r="${s.r}" ${pressed(reading ? same(s, sel) : st === "mine")}`);
    }
    $("board").innerHTML = `<div class="grid">${html}</div>`;
  }

  function drawScore() {
    const cells = columns().flatMap(c => c.cells).filter(c => itemAt(c));
    const n = cells.filter(c => state.status[key(c.f, itemAt(c))] === "mine").length, left = cells.length - n;
    const line = !n ? LEFT[tab] : !left ? "All of them. Nothing gets past you." : left <= 5 ? `So close. Just ${left} left.` :
      n < cells.length / 3 ? "You've got some great firsts ahead of you." : "You know your stuff.";
    $("card").innerHTML = `<p class="score"><b>${n}</b> of ${cells.length}</p><p class="why">${line}</p>
      ${n && left ? btn("gap", "Show me one I'm missing", 'class="btn"') : ""}
      ${tab === "movies" || tab === "books" ? '<p class="note">Tonight will skip the ones you tap.</p>' : ""}`;
  }

  function drawCard() {
    const card = $("card");
    if (!onGrid() && !mode) return; // those steps draw their own
    const hide = mode === "needs-page" || !sel || !itemAt(sel);
    card.hidden = hide;
    if (hide) return;
    card.dataset.f = sel.f;
    card.classList.toggle("tally", state.tap === "mark" && mode !== "needs");
    if (state.tap === "mark" && mode !== "needs") { if (tab === "food") drawPantryCoach(); else if (tab === "style") drawClosetCoach(); else drawScore(); return; }
    if (mode === "needs") { card.innerHTML = needsForm(true); return; }
    const f = facet(sel.f), cat = f.categories[sel.c], item = itemAt(sel), k = key(sel.f, item);
    const way = wayOf(sel.f, item), [text, small] = wayText(sel, item, way);
    const media = sel.f !== "food" && sel.f !== "style";
    const labels = cat.ways || WAYS[sel.f];
    const why = media ? item[2] : item[1];
    const react = mode === "reason"
      ? `<p><b>What put you off?</b></p>` + f.reasons.map(([id, t]) => btn("reason", t, `data-v="${id}"`)).join("") + btn("cancel", "Never mind", 'class="link" style="border:0"')
      : btn("mine", sel.f === "food" ? "Already do this" : media ? "Already know it" : "Already own it", pressed(state.status[k] === "mine")) +
        btn("want", "Intrigued", pressed(state.status[k] === "want")) + btn("no", "Not for me");
    card.innerHTML = `
      ${notice ? `<p class="note" style="margin:0 0 10px">${notice}</p>` : ""}
      <p class="kind">${cat.name}${sel.f === "food" && placeOf[item[0]] ? `, from ${placeOf[item[0]]}` : ""}</p>
      <h2>${item[0]}</h2>${media ? `<p class="by">${item[1]}</p>` : ""}
      <p class="why">${why}</p>
      <div class="ways">${labels.map((l, i) => btn("way", l, `data-v="${i}" ${pressed(i === way)}`)).join("")}</div>
      <div class="how"><p>${text}</p>${small ? `<small>${small}</small>` : ""}</div>
      <div class="react" ${mode === "reason" ? 'style="grid-template-columns:1fr"' : ""}>${react}</div>
      <div class="steprow">${btn("prev", "Previous", 'class="link"')}${btn("next", "Next", 'class="link"')}</div>`;
  }

  function drawList() {
    const rows = want => FACETS.flatMap(f => f.categories.flatMap(c => c.items
      .filter(i => want === "no" ? state.no[key(f.id, i)] : state.status[key(f.id, i)] === want)
      .map(i => ({ f, c, i }))));
    const nights = state.nights.length ? `<h3>Saved</h3><div class="nights">${state.nights.map((n, i) => `<div><p><b>${MOMENTS.find(m => m.id === n.moment).name}</b></p>${FACETS.map(f => n.picks[f.id] ? `<p data-f="${f.id}">${n.picks[f.id]}</p>` : "").join("")}${btn("again", "Open", `class="link" data-v="${i}"`)}${btn("forget", "Remove", `class="link" data-v="${i}"`)}</div>`).join("")}</div>` : "";
    const group = (title, want, act, hint) => {
      const r = rows(want);
      return r.length ? `<h3>${title}</h3><ul>${r.map(({ f, c, i }) => `<li>${btn(act,
        `<span>${i[0]}<small>${f.name}, ${c.name.toLowerCase()}${hint}</small></span>`,
        `class="tile ${want === "mine" ? "mine" : ""}" data-f="${f.id}" data-v="${i[0].replace(/"/g, "&quot;")}"`)}</li>`).join("")}</ul>` : "";
    };
    const body = nights + group("Want to try", "want", "goto", "") + group("Your record", "mine", "goto", "") + group("Not for you", "no", "restore", ". Tap to bring it back") + hidden();
    function hidden() { // dishes and outfits aren't in the grids, so list them on their own
      const r = [["food", DISHES], ["style", OUTFITS]].flatMap(([f, l]) => l.filter(i => state.no[f + ":" + i[0]]).map(i => [f, i[0]]));
      return r.length ? `<h3>Hidden from Tonight</h3><ul>${r.map(([f, t]) => `<li>${btn("restore", `<span>${t}<small>Tap to bring it back</small></span>`, `class="tile" data-f="${f}" data-v="${t}"`)}</li>`).join("")}</ul>` : "";
    }
    $("list").innerHTML = `${storySoFar()}${body}
      <footer><p class="note">Saved in this browser only.</p>${btn("back", "Back", 'class="btn" style="margin:12px 12px 0 0"')}${btn("reset", "Start over", 'class="link"')}</footer>`;
  }

  function draw() {
    const active = document.activeElement;
    const sig = active && active.dataset && active.dataset.act
      ? [active.dataset.act, active.dataset.v, active.dataset.f, active.dataset.c, active.dataset.r].join("|") : null;
    const change = active && active.dataset ? active.dataset.change : null;
    for (const p of ["intro", "app", "list"]) $(p).hidden = p !== page;
    drawNav();
    if (page === "app") {
      $("mix").hidden = tab !== "mix";
      $("facet").hidden = tab === "mix";
      drawTabs();
      if (tab === "mix") drawMix(); else {
      const cells = columns().flatMap(c => c.cells);
      if (!sel || !cells.some(c => same(c, sel)) || !itemAt(sel)) sel = cells.find(c => itemAt(c)) || null;
      drawBar(); drawBoard(); drawCard(); drawOnward();
      }
    }
    checkStamps();
    if (page === "list") drawList();
    save();
    if (sig) { // redrawing replaces the buttons, so hand keyboard focus back
      const again = [...document.querySelectorAll("[data-act]")].find(b =>
        [b.dataset.act, b.dataset.v, b.dataset.f, b.dataset.c, b.dataset.r].join("|") === sig);
      if (again) again.focus({ preventScroll: true });
      else if (page === "app" && tab !== "mix") { const b = $("card").querySelector("button"); if (b) b.focus({ preventScroll: true }); }
    } else if (change) { const s = document.querySelector(`[data-change="${change}"]`); if (s) s.focus({ preventScroll: true }); }
  }

  /* ---------- actions ---------- */

  function show(p) { page = p; notice = ""; mode = null; draw(); if (p === "intro") play(); else stop(); window.scrollTo({ top: 0, behavior: "instant" }); }
  function openTab(t) {
    tab = t; sel = null; notice = "";
    mode = t === "food" && !state.now ? "needs-page" : null; openBand = null;
  }
  function start(choice) {
    state.seen = true;
    if (choice) {
      const first = choice === "all" ? null : choice;
      if (state.chosen && first !== state.first) state.turned = true;
      state.first = first; state.chosen = true;
    }
    if (choice === "food" && !state.now) return acts.onward({ dataset: { v: "food" } });
    tab = "mix"; sel = null; rolled = FACETS.map(f => f.id);
    show("app");
  }
  function swapOut() {
    const old = itemAt(sel);
    state.no[key(sel.f, old)] = true;
    delete state.status[key(sel.f, old)];
    const next = itemAt(sel);
    mode = null;
    notice = next ? `${old[0]} is out. How about this instead?` : "";
  }
  function step(d) {
    const cols = columns(), cells = cols[0].cells.flatMap((_, r) => cols.map(c => c.cells[r])).filter(c => itemAt(c));
    sel = cells[(cells.findIndex(c => same(c, sel)) + d + cells.length) % cells.length];
    mode = null; notice = "";
  }
  function mark(v) {
    const k = key(sel.f, itemAt(sel));
    if (state.status[k] === v) delete state.status[k]; else state.status[k] = v;
    notice = "";
  }

  const acts = {
    home: () => show(state.seen ? "app" : "intro"),
    intro: () => { show("intro"); },
    skip: () => start(null),
    list: () => show("list"),
    back: () => show("app"),
    choose: b => start(b.dataset.v),
    tab: b => { openTab(b.dataset.v); draw(); },
    onward: b => { openTab(b.dataset.v); const m = mode; show("app"); mode = m; draw(); },
    direction: () => { show("intro"); stop(); playing = false; settled = true; scene = LAST; drawScene(true); },
    moment: b => {
      state.moment = b.dataset.v; state.keep = {}; openBand = null;
      FACETS.forEach(f => roll(f.id)); draw();
    },
    shuffle: () => { openBand = null; FACETS.forEach(f => { if (!state.keep[f.id]) roll(f.id); }); draw(); },
    reroll: b => { delete state.keep[b.dataset.v]; roll(b.dataset.v); draw(); },
    keep: b => { const f = b.dataset.v; if (state.keep[f]) delete state.keep[f]; else state.keep[f] = true; draw(); },
    band: b => { openBand = openBand === b.dataset.v ? null : b.dataset.v; draw(); },
    never: b => { const f = b.dataset.v; state.no[f + ":" + state.picks[f]] = true; delete state.keep[f]; roll(f); draw(); },
    save: () => { state.nights.unshift({ moment: state.moment, picks: { ...state.picks } }); draw(); },
    again: b => {
      const n = state.nights[+b.dataset.v]; state.moment = n.moment; state.picks = { ...n.picks }; state.keep = {};
      openTab("mix"); show("app");
    },
    forget: b => { state.nights.splice(+b.dataset.v, 1); draw(); },
    step: b => { state[tab === "food" ? "step" : "look"] = b.dataset.v; state.tap = "mark"; mode = null; openDish = null; draw(); window.scrollTo({ top: 0, behavior: "instant" }); },
    have: b => { const n = b.dataset.v; if (state.have[n]) delete state.have[n]; else state.have[n] = true; draw(); },
    dish: b => { openDish = openDish === b.dataset.v ? null : b.dataset.v; draw(); },
    part: b => { const k = b.dataset.f + ":" + b.dataset.v; if (state.status[k] === "mine") delete state.status[k]; else state.status[k] = "mine"; draw(); },
    cook: b => { state.picks[b.dataset.f] = b.dataset.v; state.keep[b.dataset.f] = true; openTab("mix"); show("app"); },
    tapmode: b => { state.tap = b.dataset.v; mode = null; notice = ""; draw(); },
    gap: () => {
      const open = columns().flatMap(c => c.cells).filter(c => itemAt(c) && state.status[key(c.f, itemAt(c))] !== "mine");
      sel = open[Math.floor(Math.random() * open.length)]; state.tap = "read"; draw();
    },
    open: b => {
      sel = { f: b.dataset.f, c: +b.dataset.c, r: +b.dataset.r }; mode = null; notice = "";
      if (state.tap === "mark") mark("mine");
      draw();
    },
    prev: () => { step(-1); draw(); },
    next: () => { step(1); draw(); },
    way: b => { state.ways[key(sel.f, itemAt(sel))] = +b.dataset.v; draw(); },
    mine: () => { mark("mine"); draw(); },
    want: () => { mark("want"); draw(); },
    no: () => { mode = "reason"; notice = ""; draw(); },
    cancel: () => { mode = null; draw(); },
    reason: b => {
      const k = key(sel.f, itemAt(sel));
      const easy = EASY[sel.f];
      // "Too much work" doesn't mean "I don't want it": offer the easy way first.
      if (b.dataset.v === "effort" && wayOf(sel.f, itemAt(sel)) !== easy) {
        state.ways[k] = easy; mode = null; notice = `Kept it, but switched to ${EASY_LABEL[sel.f]}.`;
      } else if (sel.f === "food" && !state.foodAsked) mode = "needs";
      else swapOut();
      draw();
    },
    needs: () => { mode = "needs-page"; draw(); },
    diet: b => { state.diet = b.dataset.v; state.slots = dropFood(); draw(); },
    avoid: b => {
      const a = b.dataset.v;
      state.avoid = state.avoid.includes(a) ? state.avoid.filter(x => x !== a) : [...state.avoid, a];
      state.slots = dropFood(); draw();
    },
    now: b => { state.now = b.dataset.v; draw(); },
    goal: b => { state.goal = b.dataset.v; draw(); },
    place: b => {
      const p = b.dataset.v;
      state.places = state.places.includes(p) ? state.places.filter(x => x !== p) : [...state.places, p];
      state.slots = dropFood(); draw();
    },
    needsdone: () => {
      state.foodAsked = true;
      if (mode === "needs") swapOut();
      else {
        mode = null; notice = "";
        if (tab === "food") {
          state.now = state.now || "new";
          const path = state.now + ">" + state.goal;
          if (path !== state.path) { // a new answer means a new starting point
            if (state.path && !state.path.endsWith(">" + state.goal)) state.turned = true;
            state.path = path; state.tap = "mark";
            state.level.food = state.now === "new" ? "own" : state.goal;
            state.step = state.now === "new" ? "staples" : "pantry";
            delete state.picks.food; delete state.keep.food;
          }
        }
      }
      draw(); if (tab === "food") window.scrollTo({ top: 0, behavior: "instant" });
    },
    moveup: () => { state.level.food = state.goal; state.tap = "mark"; delete state.picks.food; notice = ""; draw(); window.scrollTo({ top: 0, behavior: "instant" }); },
    graduate: () => {
      const cells = mastered(), level = levelOf("food");
      cells.forEach(c => { state.done[key("food", itemAt(c))] = true; });
      let fresh = 0;
      facet("food").categories.forEach((cat, c) => {
        const id = `food.${level}.${c}`, now = state.slots[id];
        const next = foodOrder(c, level).filter(n => !now.includes(n) && !got(n) && !state.done["food:" + n] && allowed("food", cat.items.find(i => i[0] === n)));
        state.slots[id] = now.map(n => state.done["food:" + n] && next.length ? (fresh++, next.shift()) : n);
      });
      notice = fresh ? `${fresh} new ${fresh === 1 ? "pick is" : "picks are"} in. The rest are on your record.` : "You’ve outgrown everything here. Try a different direction.";
      draw(); notice = "";
    },
    made: b => { const n = b.dataset.v; if (state.made[n]) delete state.made[n]; else state.made[n] = true; draw(); },
    restore: b => { delete state.no[b.dataset.f + ":" + b.dataset.v]; draw(); },
    goto: b => {
      const f = b.dataset.f; openTab(f); if (f !== "food") state.level[f] = "own"; state.tap = "read"; if (f === "food") { state.step = "pantry"; state.now = state.now || "some"; mode = null; } if (f === "style") state.look = "closet";
      const spot = () => facet(f).categories.forEach((_, c) => slots(f, c).forEach((i, r) => { if (i && i[0] === b.dataset.v) sel = { f, c, r }; }));
      spot();
      if (!sel) { // it left the grid a while ago, so give it a seat again
        const { c } = find(f, b.dataset.v), id = f === "food" ? `food.${levelOf(f)}.${c}` : f + "." + c;
        delete state.done[f + ":" + b.dataset.v]; state.slots[id][4] = b.dataset.v; spot();
      }
      const m = mode; show("app"); mode = m; draw();
    },
    reset: b => {
      if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "Tap again to clear everything"; return; }
      state = fresh(); sel = null; tab = "mix"; openBand = null; show("intro");
    }
  };
  // Filters changed, so refill food from the core rather than from old swaps.
  function dropFood() { return Object.fromEntries(Object.entries(state.slots).filter(([k]) => !k.startsWith("food."))); }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-act]");
    if (b && acts[b.dataset.act]) acts[b.dataset.act](b);
  });
  document.addEventListener("change", e => {
    const c = e.target.dataset.change, v = e.target.value;
    if (!c) return;
    if (c === "level") state.level[tab] = v;
    if (c === "budget") { state.budget[tab] = v; if (tab === "food") state.slots = dropFood(); }
    if (c === "time") state.time = v;
    draw();
  });

  // Swipe between cards on a phone.
  let x0 = null, y0 = 0;
  $("card").addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  $("card").addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy) && !mode && state.tap === "read") { step(dx < 0 ? 1 : -1); draw(); }
  });

  // Swipe a band sideways to swap it.
  let band = null;
  $("mix").addEventListener("touchstart", e => { const b = e.target.closest("[data-band]"); band = b && { f: b.dataset.band, x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
  $("mix").addEventListener("touchend", e => {
    if (!band) return;
    const dx = e.changedTouches[0].clientX - band.x, dy = e.changedTouches[0].clientY - band.y, f = band.f;
    band = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) { e.preventDefault(); delete state.keep[f]; roll(f); draw(); }
  });

  /* ---------- intro ---------- */

  // One screen that plays itself. A slash is a fixed line break.
  // Each scene: [line, line under it, columns lit, seconds to hold once it is all there].
  const u = (f, word) => `<b class="${f}">${word}</b>`;
  const SCENES = [
    ["Become / the person / you’d like / to be seen as.", "", 0, 2.2],
    ["People get / to know you / in small ways.", "What you cook, wear, watch, play and read.", 0, 2.1],
    [`The ${u("food", "dinner")} you make.`, "It says you’re glad they came.", 1, 1.5],
    [`The ${u("style", "outfit")} you choose.`, "It speaks before you do.", 2, 1.5],
    [`The ${u("movies", "film")} you both love.`, "It turns strangers into friends.", 3, 1.5],
    [`The ${u("music", "song")} you put on.`, "It changes the room.", 4, 1.5],
    [`The ${u("books", "book")} you bring up.`, "It starts the conversation.", 5, 1.5],
    ["Good taste isn’t / the same as / spending more.", "Start with what you already have. Add one thing at a time.", 5, 2.4],
    ["And you’re / never finished.", "There’s always a next dish, a next song, a next you.", 5, 2.4],
    ["I’d like to be someone who…", "Pick one to lead with. You’ll get all five.", 5, 0]
  ];
  const LAST = SCENES.length - 1;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let scene = 0, playing = false, timer = 0, speaking = 0;
  let settled = false;       // has the opening line shrunk into place yet?
  let complete = () => {};   // shows the rest of the line at once

  $("mosaic").innerHTML = FACETS.map((f, c) => f.categories.map((cat, r) =>
    `<i data-f="${f.id}" data-col="${c}" style="--r:${4 - r};--d:${c + r}">${cat.items[0][0]}</i>`).join("")).join("");
  $("choices").innerHTML = FACETS.map((f, i) => btn("choose", f.promise, `data-f="${f.id}" data-v="${f.id}" style="--r:${i}"`)).join("") +
    btn("choose", "does a bit of all of it", 'data-v="all" style="--r:5"');

  const ROW_MS = 400; // between rows of text

  function drawScene(instant = calm.matches) {
    stop();
    const [line, under, lit, secs] = SCENES[scene], end = scene === LAST;
    const big = scene === 0 && !settled;
    $("intro").classList.toggle("opening", big);
    $("mosaic").classList.remove("arrive");
    const h = $("line"), light = n => { for (const t of $("mosaic").children) t.classList.toggle("lit", +t.dataset.col < n); };
    // Lay the whole line out first, unseen, so nothing moves as it fades in.
    // Screen readers get it in one piece.
    const words = line.match(/(?:<[^>]+>|[^\s<])+/g);
    h.innerHTML = `<span class="sr">${line.replace(/<[^>]+>| \/(?= )/g, "")}</span><span aria-hidden="true">${
      words.map(w => w === "/" ? "<br>" : `<span class="w">${w}</span>`).join(" ")}</span>`;
    $("under").textContent = under;
    $("under").classList.remove("on");
    $("mosaic").hidden = end;
    $("choices").hidden = true;
    light(scene ? SCENES[scene - 1][2] : 0);
    drawReel();

    // Words that sit on the same row appear together, however the line has wrapped.
    const rows = [];
    let top = null;
    for (const w of h.querySelectorAll(".w")) {
      if (w.offsetTop !== top) { rows.push([]); top = w.offsetTop; }
      rows[rows.length - 1].push(w);
    }
    const key = rows.find(row => row.some(w => w.querySelector("b"))) || rows[rows.length - 1];
    let n = 0;
    const next = () => {
      const row = rows[n++];
      row.forEach(w => w.classList.add("on"));
      if (row === key) light(lit); // the column lands with the word it belongs to
      if (n < rows.length) return;
      clearInterval(speaking);
      $("under").classList.add("on");
      $("choices").hidden = !end;
      if (playing) schedule();
    };
    complete = () => { while (n < rows.length) next(); };
    if (instant) complete(); else { next(); if (n < rows.length) speaking = setInterval(next, big ? 520 : ROW_MS); }
  }

  function schedule() {
    clearTimeout(timer);
    if (scene === LAST) return;
    timer = scene === 0 && !settled ? setTimeout(shrinkLine, 900) : setTimeout(advance, SCENES[scene][3] * 1000);
  }

  // Shrink the opening line into its place while the grid appears beside it.
  function shrinkLine() {
    stop(); complete(); stop();
    settled = true;
    const words = [...$("line").querySelectorAll(".w")];
    const from = words.map(w => w.getBoundingClientRect());
    $("intro").classList.remove("opening");
    $("mosaic").classList.add("arrive");
    words.forEach((w, i) => {
      const to = w.getBoundingClientRect(), a = from[i];
      w.animate([
        { transform: `translate(${a.left - to.left}px, ${a.top - to.top}px) scale(${a.height / to.height})` },
        { transform: "none" }
      ], { duration: 1000, easing: "cubic-bezier(.65,0,.2,1)" });
    });
    if (playing) schedule();
  }
  function drawReel() {
    $("reel").innerHTML = scene === LAST ? btn("replay", "Play it again", 'class="link"')
      : btn("advance", "Next", 'class="btn"') + btn("pause", playing ? "Pause" : "Play", 'class="link"');
  }
  function play() { scene = 0; playing = !calm.matches; settled = calm.matches; drawScene(); }
  function stop() { clearTimeout(timer); clearInterval(speaking); }
  function advance() { if (scene === 0 && !settled) shrinkLine(); else if (scene < LAST) { scene++; drawScene(); } }

  acts.replay = play;
  acts.advance = () => { advance(); const b = $("reel").querySelector("[data-act=advance]") || $("reel").querySelector("button"); b.focus({ preventScroll: true }); };
  acts.pause = () => { playing = !playing; stop(); if (playing) schedule(); else complete(); drawReel(); $("reel").querySelector("[data-act=pause]").focus(); };
  $("intro").addEventListener("click", e => { if (!e.target.closest("button")) advance(); });
  document.addEventListener("visibilitychange", () => {
    if (page !== "intro") return;
    if (document.hidden) { stop(); complete(); stop(); } else if (playing) schedule();
  });

  page = state.seen ? "app" : "intro";
  draw();
  if (page === "intro") play();
})();
