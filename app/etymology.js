// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Gujarati builds words from pieces, many of them from Sanskrit, and borrows freely from Persian, Arabic,
// Portuguese and English: धन्य, blessed, and वाद, saying, give धन्यवाद, thank you; डाक, the post, and घर,
// a house, give डाकघर, a post office. Once you know the pieces, many long words come apart.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Gujarati or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones Gujarati teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "નમસ્તે": { en: "hello", parts: [["નમઃ", null, "Sanskrit: a bow"], ["તે", null, "to you"]], note: "A bow to you." },
  "આવજો": { en: "goodbye", parts: [["આવ", null, "come"], ["-જો", null, "please do, later"]], note: "Please do come. The same ending is in માફ કરજો, please forgive." },
  "મજામાં": { en: "fine (in answer to કેમ છો)", parts: [["મજા", null, "enjoyment, fun (Persian)"], ["-માં", null, "in"]], note: "In enjoyment." },
  "આનંદ": { en: "joy", parts: [["આ", null, "fully"], ["નંદ", null, "to be glad (Sanskrit)"]], note: "The town of Anand, where India's most famous milk comes from, has the same name." },
  "અમદાવાદ": { en: "Ahmedabad", parts: [["અહમદ", null, "Ahmad, the sultan who founded it in 1411"], ["આબાદ", null, "a settled place (Persian)"]], note: "The city of Ahmad. હૈદરાબાદ is made the same way." },
  "ગુજરાતી": { en: "Gujarati", parts: [["ગુજરાત", null, "Gujarat, the land of the Gurjars"], ["-ઈ", null, "of"]] },
  "સોમવાર": { en: "Monday", parts: [["સોમ", null, "the moon (Sanskrit)"], ["વાર", null, "a day of the week"]], note: "Moon-day, like English Monday." },
  "મંગળવાર": { en: "Tuesday", parts: [["મંગળ", null, "Mars"], ["વાર", null, "a day of the week"]], note: "Mars-day, as French mardi is." },
  "બુધવાર": { en: "Wednesday", parts: [["બુધ", null, "Mercury"], ["વાર", null, "a day of the week"]], note: "Mercury-day, as French mercredi is." },
  "ગુરુવાર": { en: "Thursday", parts: [["ગુરુ", null, "Jupiter; also: a teacher"], ["વાર", null, "a day of the week"]], note: "Jupiter-day, as French jeudi is. Jupiter is the teacher of the gods." },
  "શુક્રવાર": { en: "Friday", parts: [["શુક્ર", null, "Venus"], ["વાર", null, "a day of the week"]], note: "Venus-day, as French vendredi is." },
  "શનિવાર": { en: "Saturday", parts: [["શનિ", null, "Saturn"], ["વાર", null, "a day of the week"]], note: "Saturn-day, like English Saturday." },
  "રવિવાર": { en: "Sunday", parts: [["રવિ", null, "the sun"], ["વાર", null, "a day of the week"]], note: "Sun-day, like the English." },
  "અઠવાડિયું": { en: "a week", parts: [["આઠ", null, "eight"], ["વાર", null, "a day of the week"]], note: "From one Monday to the next is eight days, if you count both." },
  "શાકાહારી": { en: "vegetarian", parts: [["શાક", null, "greens, vegetables"], ["આહાર", null, "food, a diet"], ["-ઈ", null, "(one who)"]], note: "One whose food is greens." },
  "સંગ્રહાલય": { en: "a museum", parts: [["સંગ્રહ", null, "a collection"], ["આલય", null, "a house, a home"]], note: "A house of collections. આલય is in હિમાલય, the house of snow." },
  "વિદ્યાર્થી": { en: "a student (a man)", parts: [["વિદ્યા", null, "learning"], ["અર્થી", null, "one who seeks"]], note: "One who seeks learning. A woman is વિદ્યાર્થિની." },
  "દરિયાકિનારો": { en: "a beach", parts: [["દરિયો", null, "the sea (Persian)"], ["કિનારો", null, "an edge, a shore (Persian)"]], note: "The edge of the sea." },
  "રસોડું": { en: "a kitchen", parts: [["રસોઈ", null, "cooking"], ["-ડું", null, "its place"]], note: "From Sanskrit રસ, juice, taste." },
  "ઊંધિયું": { en: "undhiyu", parts: [["ઊંધું", null, "upside down"], ["-ઇયું", null, "(made that way)"]], note: "The clay pot is buried upside down, with a fire on top." },
  "વાદળી": { en: "blue", parts: [["વાદળ", null, "a cloud"], ["-ઈ", null, "of"]], note: "The colour behind the clouds." },
  "શુભેચ્છા": { en: "good wishes", parts: [["શુભ", null, "good, lucky"], ["ઇચ્છા", null, "a wish"]], note: "શુભ રાત્રી, good night, begins the same way." },
  "નાતાલ": { en: "Christmas", parts: [["natal", null, "Portuguese: Christmas"]], note: "Portugal held Diu and Daman, on Gujarat's coast, for more than four hundred years." },
  "ચાવી": { en: "a key", parts: [["chave", null, "Portuguese: a key"]], note: "From the Portuguese on the coast." },
  "મીઠાઈ": { en: "sweets", parts: [["મીઠું", null, "sweet"], ["-આઈ", null, "-ness"]], note: "મીઠું is also the word for salt: in Gujarat, salt is politely called the sweet thing." },
  "મીઠું": { en: "salt; sweet", parts: [["mishta", null, "Sanskrit: sweet"]], note: "One word for salt and for sweet. Nobody mixes them up at the table." },
  "વાવાઝોડું": { en: "a storm", parts: [["વા", null, "wind"], ["ઝોડું", null, "a blow, a gust"]] },
  "દિવાળી": { en: "Diwali", parts: [["દીવો", null, "a lamp"], ["આવલિ", null, "a row (Sanskrit)"]], note: "A row of lamps." },
  "મહત્ત્વનું": { en: "important", parts: [["મહત્ત્વ", null, "greatness, importance"], ["-નું", null, "of"]], note: "Of importance. The ending -નું makes 'of' in every such phrase: અમદાવાદનું, of Ahmedabad." },
  "વર્ષ": { en: "a year", parts: [["varsha", null, "Sanskrit: rain; a year"]], note: "One rainy season, one year. વરસાદ, rain, is its cousin." },
  "પપ્પા": { en: "dad", parts: [["papa", null, "English: papa"]], note: "The old word is બાપુજી." },
  "સાહેબ": { en: "sir, a boss", parts: [["sahib", null, "Arabic: a companion, a master"]] },
  "કિલો": { en: "a kilo", parts: [["chilioi", null, "Greek: a thousand"]], note: "A thousand grams." },
  "જોરદાર": { en: "super; forceful", parts: [["જોર", null, "force (Persian)"], ["-દાર", null, "having"]], note: "Having force." },
  "અમેરિકાથી": { en: "from America", parts: [["અમેરિકા", null, "America"], ["-થી", null, "from, by"]], note: "The same ending says by: ફોનથી, by phone." },
  "રાજા": { en: "a king", parts: [["raja", null, "Sanskrit: a king"]], note: "Latin rex and English royal are its cousins." },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "વાર", en: "a day of the week", words: [["સોમવાર", null, "Monday"], ["મંગળવાર", null, "Tuesday"], ["શુક્રવાર", null, "Friday"], ["રવિવાર", null, "Sunday"]] },
  { root: "-માં", en: "in", words: [["મજામાં", null, "fine: in enjoyment"], ["ઑફિસમાં", null, "in the office"], ["રસ્તામાં", null, "on the way"], ["કામમાં", null, "busy: in work"]] },
  { root: "-થી", en: "from, by", words: [["અમેરિકાથી", null, "from America"], ["ઘરેથી", null, "from home"], ["ફોનથી", null, "by phone"], ["મારાથી", null, "than me"]] },
  { root: "-નો", en: "of", words: [["જયનો", null, "Jay's"], ["વડોદરાનો", null, "of Vadodara"], ["ચાનો", null, "of tea"], ["વર્ષનો", null, "of … years"]] },
  { root: "આલય", en: "a house of", words: [["સંગ્રહાલય", null, "a museum"], ["વિદ્યાલય", null, "a school: a house of learning"], ["હિમાલય", null, "the Himalaya: the house of snow"]] },
  { root: "આળો", en: "a season", words: [["ઉનાળો", null, "summer"], ["શિયાળો", null, "winter"]] },
  { root: "શુભ", en: "good, lucky", words: [["શુભ રાત્રી", null, "good night"], ["શુભેચ્છા", null, "good wishes"], ["શુભ સવાર", null, "good morning"]] },
  { root: "સાડા", en: "and a half", words: [["સાડા ત્રણ", null, "three and a half"], ["સાડા ચાર", null, "four and a half"], ["સાડા છ", null, "six and a half"]] },
  { root: "જમ", en: "to eat a meal", words: [["જમ્યો", null, "ate (a man)"], ["જમવાનું", null, "food, a meal"], ["જમો", null, "please eat"], ["જમણ", null, "a feast"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
