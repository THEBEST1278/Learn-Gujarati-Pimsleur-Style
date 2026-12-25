// a and aa, and the tricky sounds of Gujarati, for the page a and aa (Letters › a and aa), Listen › a or aa, and
// Listen › Tricky sounds.
//
// Gujarati has a short a (the a of about) and an open aa (the a of father), and the difference makes the word:
// મન man is the mind, માન maan respect. i and u have two letters each, but one sound. The pages here draw a word
// syllable by syllable with its aa raised; a word with exactly one aa goes into the ear drill, which asks where
// it is. (In the code, "long" means: has the open aa.)
//
//   check(word)        a word's syllables, which have aa, and where the aa is (if only one)
//   CHART              words of two and three syllables, by where their one aa is
//   CONTRASTS          pairs that differ only in a or aa, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'aa 1st', 2: 'aa 2nd', 3: 'aa 3rd', 4: 'aa 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable has the open aa', 2: 'the second syllable has the open aa', 3: 'the third syllable has the open aa', 4: 'the fourth syllable has the open aa' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^\u0A80-\u0AE3\u0AF0-\u0AFF]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with the open aa' : 'without aa'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), none with aa: said ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, has the open aa. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} have the open aa. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'aa first' },
      { key: '2', label: '2nd', sub: 'aa second' },
      { key: '3', label: '3rd', sub: 'aa third' },
    ],
    rows: {
      '2 syllables': { 1: [W('પાણી', null, 'water'), W('ચાવી', null, 'a key')], 2: [W('મકાન', null, 'a building'), W('નિશાળ', null, 'a school')], 3: [] },
      '3 syllables': { 1: [W('ટામેટું', null, 'a tomato'), W('નારિયેળ', null, 'a coconut')], 2: [W('ઉનાળો', null, 'summer'), W('શિયાળો', null, 'winter')], 3: [W('રવિવાર', null, 'Sunday'), W('પરિવાર', null, 'a family')] },
    },
  };

  // Words that differ only in the length of one vowel. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'man', title: 'મન, માન', note: 'man, with a quick a: the mind. maan, with the a of father: respect.', words: [W('મન', null, 'the mind, the heart'), W('માન', null, 'respect')] },
    { key: 'kar', title: 'કર, કાર', note: 'kar, do!; kaar, a car.', words: [W('કર', null, 'do! (to a friend)'), W('કાર', null, 'a car')] },
    { key: 'das', title: 'દસ, દાસ', note: 'das, ten; daas, a servant, as in many old names.', words: [W('દસ', null, 'ten'), W('દાસ', null, 'a servant')] },
    { key: 'var', title: 'વર, વાર', note: 'var, a bridegroom; vaar, a day of the week, as in સોમવાર.', words: [W('વર', null, 'a bridegroom'), W('વાર', null, 'a day of the week')] },
    { key: 'bhar', title: 'ભર, ભાર', note: 'bhar, fill!; bhaar, a load.', words: [W('ભર', null, 'fill! (to a friend)'), W('ભાર', null, 'a weight, a load')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the a and aa page, one card each.
  const CHANGES = [
    { key: 'end-a', title: 'No a at the end', note: 'Every consonant letter carries a short a, but at the end of a word it is not said: ઘર is ghar, not ghara; નામ is naam.',
      words: [W('ઘર', null, 'a house, home'), W('નામ', null, 'a name'), W('સરસ', null, 'nice, lovely'), W('વરસાદ', null, 'rain')] },
    { key: 'mid-a', title: 'No a in the middle, either', note: 'In the middle of a word the short a drops too, when a vowel and a consonant come before it and a consonant and a vowel after: તમને is tamne, જમણી jamNi.',
      words: [W('તમને', null, 'to you (politely)'), W('જમણી', null, 'right (the side)'), W('શરદી', null, 'a cold'), W('ગુજરાતી', null, 'Gujarati')] },
    { key: 'nose', title: 'A dot at the end: through the nose', note: 'A dot on the last vowel sends it lightly through the nose. It is in nearly every sentence: હું huⁿ, I; છું chhuⁿ, am; શું shuⁿ, what. Say it with a loose nose, not a full n.',
      words: [W('હું', null, 'I'), W('છું', null, 'am'), W('શું', null, 'what'), W('ક્યાં', null, 'where'), W('પાણીમાં', null, 'in the water')] },
    { key: 'ii', title: 'One i, one u', note: 'Gujarati writes two i’s, ઇ and ઈ, and two u’s, ઉ and ઊ, but says them the same. You only need to know which one when you write.',
      words: [W('દિવસ', null, 'a day'), W('વીસ', null, 'twenty'), W('દુકાન', null, 'a shop'), W('દૂધ', null, 'milk')] },
    { key: 'h', title: 'The h that melts', note: 'An h after a vowel nearly disappears and leaves a breathy vowel: બહેન, a sister, is said ben, and શહેર, a city, nearly sher.',
      words: [W('બહેન', null, 'a sister'), W('શહેર', null, 'a city'), W('પહેલાં', null, 'before, first'), W('કહેવાય', null, 'is called')] },
    { key: 'puff', title: 'h after a letter is a puff of air', note: 'kh, gh, chh, th, dh and bh are single sounds with a puff of breath: hold your hand in front of your mouth and feel it. th is never the th of think.',
      words: [W('ખાંડ', null, 'sugar'), W('ઘર', null, 'a house'), W('છે', null, 'is'), W('થોડું', null, 'a little'), W('ભાઈ', null, 'a brother')] },
    { key: 'fz', title: 'ફ is f and ઝ is z', note: 'In the books they are p and j with a puff of air, but most people today say a plain f and z.',
      words: [W('ફોન', null, 'a phone'), W('ફળ', null, 'a fruit'), W('ઝાડ', null, 'a tree'), W('વાવાઝોડું', null, 'a storm')] },
    { key: 'curl', title: 'Two kinds of t, d and n', note: 'ત, દ and ન (t, d, n) touch the back of the top teeth. ટ, ડ and ણ (T, D, N) curl the tongue back to the roof of the mouth: the guide writes them as capitals.',
      words: [W('તાવ', null, 'a fever'), W('ટિકિટ', null, 'a ticket'), W('દસ', null, 'ten'), W('ડાબી', null, 'left (the side)'), W('ત્રણ', null, 'three')] },
    { key: 'l', title: 'ળ: the curled-back l', note: 'Curl the tongue back and flap it forward: ળ, written L in the guide. કાલ kaal is about yesterday and tomorrow, કાળ kaaL is time.',
      words: [W('ફળ', null, 'a fruit'), W('દાળ', null, 'dal'), W('મંગળવાર', null, 'Tuesday'), W('ઢોકળાં', null, 'dhokla')] },
    { key: 'ae', title: 'Two vowels from English', note: 'The little moon ૅ is the a of cat, and ૉ the o of coffee: બૅગ bæg, કૉફી kawfi. They are only in borrowed words.',
      words: [W('બૅગ', null, 'a bag'), W('બૅંક', null, 'a bank'), W('કૉફી', null, 'coffee'), W('ડૉક્ટર', null, 'a doctor')] },
    { key: 'v', title: 'વ is between v and w', note: 'Gujarati has one sound for English v and w, said with the lips nearly touching: વીસ vis, twenty; સવારે savaare, in the morning.',
      words: [W('વીસ', null, 'twenty'), W('સવારે', null, 'in the morning'), W('આવજો', null, 'goodbye'), W('વાર', null, 'a day of the week')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'gor', kind: 'breath', title: 'ગોળ or ઘોળ', words: [W('ગોળ', null, 'round; jaggery'), W('ઘોળ', null, 'mix! dissolve!')] },
    { key: 'baar', kind: 'breath', title: 'બાર or ભાર', words: [W('બાર', null, 'twelve'), W('ભાર', null, 'a weight')] },
    { key: 'pal', kind: 'breath', title: 'પળ or ફળ', words: [W('પળ', null, 'a moment'), W('ફળ', null, 'a fruit')] },
    { key: 'daan', kind: 'breath', title: 'દાન or ધાન', words: [W('દાન', null, 'a gift, alms'), W('ધાન', null, 'grain')] },
    { key: 'taali', kind: 'breath', title: 'તાળી or થાળી', words: [W('તાળી', null, 'a clap'), W('થાળી', null, 'a big plate, a meal')] },
    { key: 'chaal', kind: 'breath', title: 'ચાલ or છાલ', words: [W('ચાલ', null, 'let’s go!'), W('છાલ', null, 'a peel, bark')] },
    { key: 'kaat', kind: 'breath', title: 'કાટ or ખાટ', words: [W('કાટ', null, 'rust'), W('ખાટ', null, 'a swinging bed')] },
    { key: 'daal', kind: 'curl', title: 'દાળ or ડાળ', words: [W('દાળ', null, 'dal'), W('ડાળ', null, 'a branch')] },
    { key: 'taal', kind: 'curl', title: 'તાલ or ટાલ', words: [W('તાલ', null, 'a beat, a rhythm'), W('ટાલ', null, 'a bald head')] },
    { key: 'man', kind: 'curl', title: 'મન or મણ', words: [W('મન', null, 'the mind'), W('મણ', null, 'twenty kilos')] },
    { key: 'kaal', kind: 'lat', title: 'કાલ or કાળ', words: [W('કાલ', null, 'yesterday; tomorrow'), W('કાળ', null, 'time, an age')] },
    { key: 'maal', kind: 'lat', title: 'માલ or માળ', words: [W('માલ', null, 'goods'), W('માળ', null, 'a floor of a building')] },
    { key: 'laal', kind: 'lat', title: 'લાલ or લાળ', words: [W('લાલ', null, 'red'), W('લાળ', null, 'dribble')] },
    { key: 'kar', kind: 'aa', title: 'કર or કાર', words: [W('કર', null, 'do!'), W('કાર', null, 'a car')] },
    { key: 'das', kind: 'aa', title: 'દસ or દાસ', words: [W('દસ', null, 'ten'), W('દાસ', null, 'a servant')] },
  ];
  const KINDS = { breath: 'puff or no puff', curl: 't d n or T D N', lat: 'l or L', aa: 'a or aa' };

  // A word with no single aa: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'aa' : 'no aa';
    return longs ? `${longs} aa` : 'no aa';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
