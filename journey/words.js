// When someone types their own word, this guesses which journey to build it on.
// Beginnings of words, so "generous" also catches "generosity". The person always has the last say.
const NEAR = {
  warm: "warm welcom kind caring care friend hospit gentle nurtur approach lovable loving mother father parent neighbo host compassion nice sweet cozy",
  adventurous: "adventur bold brave daring fearless spontan wild free explor travel worldly fun exciting open-mind edgy risk rebel cool interesting",
  curious: "curious smart intellig clever wise well-read knowledg cultur insight thinker nerd intellect creative artis inventive observ deep learn witty-smart educated interested",
  calm: "calm peace patient relaxed chill zen ground steady quiet gentle-soul serene mindful balanced easygoing easy-going laid-back content present centered healthy",
  determined: "determin strong driven ambitio resilien disciplin hardwork hard-work tough success focus relentless reliable depend tenac persever capable independent athletic fit motivated",
  romantic: "romantic passion sensual sexy tender love lover charming affection sentimental dreamy poetic flirt attractive beautiful alluring husband wife partner",
  classic: "classic elegan sophisticat stylish timeless polished refined tasteful classy graceful put-together well-dressed gentleman lady professional minimal simple chic trustworthy honest respected mature",
  funny: "funny humor hilarious witty silly playful goofy joker comic entertain light-hearted lighthearted quirky weird laugh",
  generous: "generous generosity giving giver gives charit selfless unselfish thoughtful helpful helper volunteer",
  confident: "confiden self-assured assured assertive leader unapologetic fierce powerful proud charismatic secure outspoken comfortable-in",
  listener: "listen attentive empath understanding supportive confidant trusted present-for there-for"
};
function nearest(text) {
  const t = " " + text.toLowerCase().replace(/[^a-z -]/g, " ");
  // "not boring" or "less serious" says what they don't want, so don't guess from it
  if (/ (not|less|never|no|non) /.test(t + " ")) return null;
  let best = null, length = 0;
  for (const [id, words] of Object.entries(NEAR)) for (const w of words.split(" "))
    if (w.length > length && t.includes(" " + w)) { best = id; length = w.length; }
  return best;
}
// The words people have added: [{ id, word, base }]
const ownWords = () => { try { return JSON.parse(localStorage.getItem("fiveby-words")) || []; } catch (e) { return []; } };
const saveWords = list => { try { localStorage.setItem("fiveby-words", JSON.stringify(list)); return true; } catch (e) { return false; } };
