// The language this app teaches. Everything the engine (app.js) needs to know about Gujarati is here.
//
// The pronunciation guide is made here from the Gujarati letters, so there is nothing to keep in step by hand:
//   a is short, the a of about; aa is open, as in father; i, u, e and o have one length each;
//   h after a consonant is a puff of air: kh, gh, chh, th, dh, bh (th is never the th of think);
//   a capital is said with the tongue curled back: T, Th, D, Dh, N, L; ⁿ is a vowel said lightly through the nose;
//   æ is the a of cat, aw the o of coffee, both in words from English.
// The short a that every consonant carries is not said at the end of a word (ઘર ghar), nor in the middle of one
// between a vowel-consonant and a consonant-vowel (તમને tamne). An h after a vowel nearly melts away (બહેન ben):
// those words, and others that break the rules, are in SAID.
(function () {
  const VIRAMA = '\u0ACD', NUKTA = '\u0ABC', ANUSVARA = '\u0A82', CANDRA = '\u0A81', VISARGA = '\u0A83';
  // Consonants: the guide, and whether it is a labial (an anusvara before it is m).
  const CONS = {
    'ક': 'k', 'ખ': 'kh', 'ગ': 'g', 'ઘ': 'gh', 'ઙ': 'n',
    'ચ': 'ch', 'છ': 'chh', 'જ': 'j', 'ઝ': 'z', 'ઞ': 'n',
    'ટ': 'T', 'ઠ': 'Th', 'ડ': 'D', 'ઢ': 'Dh', 'ણ': 'N',
    'ત': 't', 'થ': 'th', 'દ': 'd', 'ધ': 'dh', 'ન': 'n',
    'પ': 'p', 'ફ': 'f', 'બ': 'b', 'ભ': 'bh', 'મ': 'm',
    'ય': 'y', 'ર': 'r', 'લ': 'l', 'વ': 'v', 'શ': 'sh', 'ષ': 'sh', 'સ': 's', 'હ': 'h', 'ળ': 'L',
  };
  // With a nukta (the dot below): sounds from Persian, Arabic and English, and the flapped ડ઼ ઢ઼.
  const NUKTA_CONS = { 'ક': 'q', 'ખ': 'kh', 'ગ': 'gh', 'જ': 'z', 'ફ': 'f', 'ડ': 'R', 'ઢ': 'Rh', 'ય': 'y' };
  const LABIAL = new Set(['પ', 'ફ', 'બ', 'ભ', 'મ']);
  // Vowels: the letter on its own, and the mark (matra) it is after a consonant.
  const VOWEL = { 'અ': 'a', 'આ': 'aa', 'ઇ': 'i', 'ઈ': 'i', 'ઉ': 'u', 'ઊ': 'u', 'ઋ': 'ru', 'એ': 'e', 'ઐ': 'ai', 'ઓ': 'o', 'ઔ': 'au', 'ઑ': 'aw', 'ઍ': 'æ',  };
  const MATRA = { 'ા': 'aa', 'િ': 'i', 'ી': 'i', 'ુ': 'u', 'ૂ': 'u', 'ૃ': 'ru', 'ે': 'e', 'ૈ': 'ai', 'ો': 'o', 'ૌ': 'au', 'ૉ': 'aw', 'ૅ': 'æ' };
  const LONG = new Set(['aa']);   // the open aa: what the page a and aa and its drill are about
  // Words not said the way the rule says, written as said (key: the word; value: the guide).
  const SAID = {
    'એટીએમ': 'e-Ti-em', 'એસી': 'e-si', 'બહેન': 'ben', 'બહેનો': 'beno', 'બહેનપણી': 'benpaNi', 'રિયાબહેન': 'riyaaben', 'રહેશો': 'rehsho', 'રહે': 'rahe', 'રહેવા': 'rehvaa',
    'કહેવાય': 'kehvaay', 'કહે': 'kahe', 'પહેલાં': 'pehlaaⁿ', 'પહેલી': 'pehli', 'શહેર': 'sheher', 'મહેલ': 'mehel', 'પહેરીને': 'pehrine',
    'મહત્ત્વ': 'mahattva', 'મહત્ત્વનું': 'mahattvanuⁿ', 'મહારાજ': 'mahaaraaj', 'જ્ઞાન': 'gnaan', 'પ્રાર્થના': 'praarthnaa', 'પરદુઃખે': 'pardukhe',
    'પાંચસો': 'paanchso', 'સીંગની': 'singni', 'બૅંકની': 'bænkni', 'ચર્ચમાં': 'charchmaaⁿ', 'રંગમાં': 'rangmaaⁿ', 'કચ્છથી': 'kachchhthi', 'વર્ષનો': 'varshno', 'વર્ષની': 'varshni', 'ક્યાંના': 'kyaaⁿnaa',
    'વૈષ્ણવ': 'vaishNav', 'સંગ્રહ': 'sangrah', 'હિમાલય': 'himaalay', 'જયભાઈ': 'jaybhaai',
  };
  const NFD = s => s.normalize('NFD');
  const isCons = c => c in CONS;

  // A word as a list of sounds: consonants and vowels, each with the Gujarati it comes from.
  //   { t: 'C', r: 'k', src } · { t: 'V', r: 'a', inherent, nasal, src }
  function segments(w) {
    const out = [], ch = [...NFD(w)];
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i];
      if (isCons(c)) {
        let r = CONS[c], src = c;
        if (ch[i + 1] === NUKTA) { r = NUKTA_CONS[c] || r; src += NUKTA; i++; }
        out.push({ t: 'C', r, src, base: c });
        const n = ch[i + 1];
        if (n === VIRAMA) { out[out.length - 1].src += VIRAMA; i++; }
        else if (n in MATRA) { out.push({ t: 'V', r: MATRA[n], src: n }); i++; }
        else out.push({ t: 'V', r: 'a', inherent: true, src: '' });
      } else if (c in VOWEL) out.push({ t: 'V', r: VOWEL[c], src: c, initial: true });
      else if (c === ANUSVARA || c === CANDRA) {
        const v = [...out].reverse().find(s => s.t === 'V');
        if (v) { v.nasal = c; v.src += c; }
      } else if (c === VISARGA) out.push({ t: 'C', r: 'h', src: c });
      else if (c === '-') out.push({ t: '-', r: '-', src: '-' });
    }
    // An anusvara before a consonant is that consonant's n (or m before p, b, m); elsewhere the vowel is nasal.
    out.forEach((s, i) => {
      if (s.t !== 'V' || !s.nasal) return;
      const next = out[i + 1], solid = next && next.t === 'C';
      s.ncons = s.nasal === ANUSVARA && solid;
      s.r2 = s.r + (s.ncons ? (LABIAL.has(next.base) ? 'm' : 'n') : 'ⁿ');
    });
    // The silent a. At the end of a word of two vowels or more (kept after two consonants ending in y, r or v:
    // મિત્ર mitra), then from the right, wherever it stands between a vowel and a consonant on one side and a
    // consonant and a vowel on the other.
    const V = out.filter(s => s.t === 'V');
    const last = out[out.length - 1];
    if (last && last.inherent && !last.nasal && V.length > 1) {
      const c1 = out[out.length - 2], c0 = out[out.length - 3];
      const cluster = c0 && c0.t === 'C' && c1 && c1.t === 'C';
      if (!(cluster && /^[yrv]$/.test(c1.r))) last.gone = true;
    }
    const live = s => s && s.t === 'V' && !s.gone;
    for (let i = out.length - 2; i >= 2; i--) {
      const s = out[i];
      if (!s.inherent || s.gone || s.nasal) continue;
      const j = i + 2;
      if (out[i - 1].t === 'C' && live(out[i - 2]) && !out[i - 2].ncons && out[i + 1]?.t === 'C' && live(out[j])) s.gone = true;
    }
    return out;
  }
  const said = s => (s.t === 'V' ? (s.gone ? '' : s.r2 || s.r) : s.r);

  // One word in the guide's letters.
  function word(w) {
    const key = NFD(w);
    if (SAID[key] != null) return SAID[key];
    // each part of a joined word on its own
    if (key.includes('-')) return key.split('-').map(p => (p ? word(p) : '')).join('-');
    const seg = segments(key);
    let out = '';
    seg.forEach((s, i) => {
      let r = said(s);
      // two vowels side by side are said one after the other: જઈએ jai-e, જાઓ jaa-o
      if (s.t === 'V' && s.initial && i > 0 && !/^[iu]/.test(r)) r = '-' + r;
      out += r;
    });
    return out;
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Gujarati, text in the guide).
  function syllables(w) {
    const seg = segments(w).filter(s => s.t !== '-');
    const sounds = seg.filter(s => s.t === 'C' || !s.gone);
    const vi = sounds.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    if (!vi.length) return [{ ch: w, text: word(w), long: false }];
    const groups = vi.map(() => []);
    // consonants between two vowels: one goes to the next syllable, the rest close the one before
    let k = 0;
    sounds.forEach((s, i) => {
      if (s.t === 'V') { groups[k].push(s); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(s); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null) { groups[k].push(s); return; }
      const run = nextV - prevV - 1, pos = i - prevV; // 1-based place in the run of consonants
      if (pos === run) groups[k].push(s); else groups[k - 1].push(s);
    });
    // The Gujarati of each syllable: each sound's own letters; the gone a's have none.
    const srcOf = new Map();
    seg.forEach(s => srcOf.set(s, s.src));
    return groups.map(g => {
      const v = g.find(s => s.t === 'V');
      return { ch: g.map(s => srcOf.get(s)).join(''), text: g.map(said).join(''), long: !!v && (LONG.has(v.r) || !!v.nasal && LONG.has(v.r)) };
    });
  }

  const LETTER = '\u0A80-\u0AE3\u0AF0-\u0AFF';
  const WORD = new RegExp(`[${LETTER}]+(?:-[${LETTER}]+)*`, 'g');

  const api = {
    code: 'gu',
    bcp47: 'gu-IN',
    name: 'Gujarati',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Niranjan and Dhwani, until native
    // recordings replace them).
    speakers: { male: 'Jay', female: 'Riya' },
    testPhrase: 'નમસ્તે! તમે કેમ છો?',
    // Anything that is not part of a word: Gujarati letters and marks are, and a hyphen inside a word.
    notLetters: new RegExp(`[^${LETTER}-]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without the dot below, the moon-dot, punctuation or spaces.
    speechNorm: s => NFD(s).replace(/\u0ABC/g, '').replace(/\u0A81/g, '\u0A82').replace(/[\s.,!?…'"“”:;()—–।-]/g, ''),
    syncUrl: 'https://learn-gujarati-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces (આ ા: the letter and its vowel mark).
    part(it, text) {
      const t = [...NFD(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NFD(it.th).replace(/\u25CC/g, '').split(/\s+/)).filter(Boolean).map(f => [...NFD(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) {
          // a consonant card does not light a consonant with a dot below , nor the dot alone
          if (f.length === 1 && isCons(f[0]) && t[i + 1] === NUKTA) continue;
          for (let j = 0; j < f.length; j++) marks[i + j] = true;
        }
      }
      return marks;
    },

    // The Letters tab: the Gujarati script.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'vowel', matra: 'vowel sign', cons: 'letter', breath: 'letter', curl: 'letter', dot: 'letter', join: 'letter group', mark: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Gujarati letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NFD(text).replace(WORD, word).replace(/।/g, '.').replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself (the script has no capitals).
    wordKey(text, from, to) {
      return NFD(text.slice(from, to)).replace(api.notLetters, '').replace(/^-+|-+$/g, '');
    },
    syllables,
    word,
    segments,

    // Gujarati changes for who is speaking and who is spoken to: હું થાકી ગયો છું / હું થાકી ગઈ છું (a man / a woman
    // says "I'm tired"). Strangers are called brother or sister: {>ભાઈ|બહેન}.
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
