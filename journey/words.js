// When someone types their own word, this guesses which journey to build it on.
// Beginnings of words, so "generous" also catches "generosity". The person always has the last say.
const NEAR = {
  warm: "friendly warm welcom kind caring care hospit gentle nurtur approach lovable loving neighbo host compassion nice sweet cozy",
  adventurous: "adventur bold spontan wild free explor travel worldly fun exciting open-mind edgy risk rebel cool",
  curious: "curious smart intellig clever knowledg cultur insight thinker nerd intellect observ deep learn witty-smart educated interested",
  calm: "calm peace patient relaxed chill zen ground steady quiet gentle-soul serene mindful balanced easygoing easy-going laid-back content present centered",
  determined: "determin strong driven ambitio resilien disciplin hardwork hard-work tough success focus relentless tenac persever capable independent motivated",
  romantic: "romantic passion sensual sexy tender love lover charming affection sentimental dreamy poetic flirt attractive beautiful alluring husband wife partner",
  classic: "classic elegan sophisticat timeless polished refined tasteful classy graceful put-together gentleman lady professional minimal simple honest respected mature",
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
// Journeys they've opened by typing the word, so the front page can keep showing them
const found = () => { try { return JSON.parse(localStorage.getItem("fiveby-found")) || []; } catch (e) { return []; } };
const saveFound = list => { try { localStorage.setItem("fiveby-found", JSON.stringify([...new Set(list)])); } catch (e) { /* it'll show once they've done something */ } };
