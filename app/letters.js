// The Gujarati script (ગુજરાતી લિપિ), for the Letters tab. It is written left to right, like Devanagari but without
// the line along the top. Each consonant letter carries a short a (ક is ka); any other vowel after a consonant is
// a sign around it: કા kaa, કિ ki, કે ke, કુ ku. A vowel at the start of a word or syllable has its own letter
// (આ, ઇ, એ…).
//
// Each item is one letter, or one vowel with its letter and its sign.
//   th      – the letter (and its sign), shown big on screen; its forms are separated by a space
//   name    – what the Gujarati voice says for it
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons', 'breath', 'curl', 'dot', 'join' or 'mark'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels1", title: "Letters 1 · a, aa, i, u",
        items: [
          S("vowel", "અ", "અ", "a", "અ is a short a, the a of about. Every consonant letter already carries it, so after a consonant it has no sign", ex("અને", "and")),
          S("vowel", "આ ા", "આ", "aa", "આ is an open aa, as in father. After a consonant it is the sign ા, a standing line: કા kaa", ex("આભાર", "thank you")),
          S("vowel", "ઇ િ", "ઇ", "i", "ઇ is i, as in machine but short. Its sign િ is written before the consonant but said after it: કિ ki", ex("દિવસ", "a day")),
          S("vowel", "ઈ ી", "ઈ", "i", "ઈ is the other i. Books call it long, but people say both the same. Its sign ી comes after the consonant: કી ki", ex("પાણી", "water")),
          S("vowel", "ઉ ુ", "ઉ", "u", "ઉ is u, as in put. Its sign ુ hangs below: કુ ku", ex("દુકાન", "a shop")),
          S("vowel", "ઊ ૂ", "ઊ", "u", "ઊ is the other u, said the same. Its sign ૂ hangs below too: કૂ ku", ex("દૂધ", "milk")),
        ],
      },
      {
        key: "vowels2", title: "Letters 2 · e, ai, o, au and the dot",
        items: [
          S("vowel", "એ ે", "એ", "e", "એ is e, as in bed or as in they. Its sign ે sits on top: કે ke", ex("એક", "one")),
          S("vowel", "ઐ ૈ", "ઐ", "ai", "ઐ is ai, a quick a and i. Its sign ૈ has two strokes on top: કૈ kai", ex("પૈસા", "money")),
          S("vowel", "ઓ ો", "ઓ", "o", "ઓ is o, as in go without the glide to w. Its sign ો is the aa line with a stroke on top: કો ko", ex("ઓછું", "less")),
          S("vowel", "ઔ ૌ", "ઔ", "au", "ઔ is au, a quick a and u. Its sign ૌ is the aa line with two strokes: કૌ kau", ex("સૌથી", "of all")),
          S("mark", "ં", "અનુસ્વાર", "n, m or ⁿ", "The dot ં has two jobs. In the middle of a word it is the n or m of the next consonant: અંદર andar, inside. At the end of a word it sends the vowel lightly through the nose: હું huⁿ, I", ex("હું", "I")),
          S("vowel", "ઋ ૃ", "ઋ", "ru", "ઋ is said ru. It is found in words from Sanskrit: કૃપા krupaa, grace", ex("કૃપા", "grace")),
          S("vowel", "ૅ ૉ", "ૅ", "æ, aw", "Two signs for English vowels. The little moon ૅ is the a of cat: બૅગ bæg, a bag. On the aa line, ૉ is the o of coffee: કૉફી kawfi", ex("બૅગ", "a bag")),
        ],
      },
      {
        key: "cons1", title: "Letters 3 · First consonants",
        items: [
          S("cons", "ક", "ક", "k", "ક is k, without the puff of air English puts after it. On its own it is ka", ex("કામ", "work")),
          S("cons", "ગ", "ગ", "g", "ગ is g, as in go", ex("ગાડી", "a car")),
          S("cons", "ત", "ત", "t", "ત is t with the tongue against the back of the top teeth, softer than English t", ex("તમે", "you (politely)")),
          S("cons", "દ", "દ", "d", "દ is d with the tongue against the back of the top teeth", ex("દસ", "ten")),
          S("cons", "ન", "ન", "n", "ન is n", ex("નામ", "a name")),
          S("cons", "મ", "મ", "m", "મ is m", ex("મદદ", "help")),
          S("cons", "પ", "પ", "p", "પ is p, without a puff of air", ex("પાણી", "water")),
          S("cons", "બ", "બ", "b", "બ is b", ex("બસ", "a bus; enough")),
        ],
      },
      {
        key: "cons2", title: "Letters 4 · More consonants",
        items: [
          S("cons", "ચ", "ચ", "ch", "ચ is ch, as in church", ex("ચા", "tea")),
          S("cons", "જ", "જ", "j", "જ is j, as in jam", ex("જમવાનું", "food, a meal")),
          S("cons", "ય", "ય", "y", "ય is y, as in yes", ex("યાદ", "a memory")),
          S("cons", "ર", "ર", "r", "ર is r, a quick tap of the tongue tip, as in Spanish pero. It looks like the number 2", ex("રાત", "night")),
          S("cons", "લ", "લ", "l", "લ is l, with the tongue tip forward, as in leaf", ex("લાલ", "red")),
          S("cons", "વ", "વ", "v", "વ is between v and w, with the lips nearly touching", ex("વરસાદ", "rain")),
          S("cons", "સ", "સ", "s", "સ is s", ex("સાત", "seven")),
          S("cons", "શ ષ", "શ", "sh", "શ is sh, as in shop. ષ is said the same; it is found in words from Sanskrit", ex("શું", "what")),
          S("cons", "હ", "હ", "h", "હ is h, said a little breathier than in English. After a vowel it nearly melts away: બહેન is said ben", ex("હા", "yes")),
        ],
      },
      {
        key: "breath", title: "Letters 5 · With a puff of air",
        items: [
          S("breath", "ખ", "ખ", "kh", "ખ is k with a puff of air: kh. Not the ch of loch", ex("ખાંડ", "sugar")),
          S("breath", "ઘ", "ઘ", "gh", "ઘ is g with a breathy puff: gh", ex("ઘર", "a house, home")),
          S("breath", "છ", "છ", "chh", "છ is ch with a puff of air: chh. You will hear it in nearly every sentence", ex("છે", "is")),
          S("breath", "ઝ", "ઝ", "z", "ઝ is j with a breathy puff in the books, jh, but most people say z, and the guide writes z", ex("ઝાડ", "a tree")),
          S("breath", "થ", "થ", "th", "થ is the soft t with a puff of air: th. Never the th of think", ex("થોડું", "a little")),
          S("breath", "ધ", "ધ", "dh", "ધ is the soft d with a breathy puff: dh. Never the th of this", ex("ધીમે", "slowly")),
          S("breath", "ફ", "ફ", "f", "ફ is p with a puff of air in the books, but most people simply say f, and the guide writes f", ex("ફળ", "a fruit")),
          S("breath", "ભ", "ભ", "bh", "ભ is b with a breathy puff: bh", ex("ભાઈ", "a brother")),
        ],
      },
      {
        key: "curl", title: "Letters 6 · Tongue curled back",
        items: [
          S("curl", "ટ", "ટ", "T", "ટ is t with the tongue tip curled back to the roof of the mouth. The guide writes it T", ex("ટિકિટ", "a ticket")),
          S("curl", "ઠ", "ઠ", "Th", "ઠ is the curled-back T with a puff of air: Th", ex("આઠ", "eight")),
          S("curl", "ડ", "ડ", "D", "ડ is d with the tongue tip curled back: D. Between vowels it is a quick flap, like the tt of American butter", ex("સાડી", "a saree")),
          S("curl", "ઢ", "ઢ", "Dh", "ઢ is the curled-back D with a breathy puff: Dh", ex("ઢોકળાં", "dhokla")),
          S("curl", "ણ", "ણ", "N", "ણ is n with the tongue curled back: N", ex("ત્રણ", "three")),
          S("curl", "ળ", "ળ", "L", "ળ is l with the tongue curled back: L", ex("ફળ", "a fruit")),
        ],
      },
      {
        key: "join", title: "Letters 7 · Letters that join",
        items: [
          S("mark", "્", "ખોડો", "no a", "The sign ્ under a letter takes its a away, so it joins the next letter. Most often a letter simply loses its upright line and leans on the next: સ્ત st, ન્ય ny", ex("નમસ્તે", "hello")),
          S("join", "ક્ષ", "ક્ષ", "ksh", "ક્ષ is k and sh joined: ksh", ex("રિક્ષા", "a rickshaw")),
          S("join", "ત્ર", "ત્ર", "tr", "ત્ર is t and r joined: tr. An r after a letter is a small slanting stroke at its foot", ex("મિત્ર", "a friend")),
          S("join", "જ્ઞ", "જ્ઞ", "gn", "જ્ઞ is said gn: જ્ઞાન gnaan, knowledge", ex("જ્ઞાન", "knowledge")),
          S("join", "શ્ર", "શ્ર", "shr", "શ્ર is sh and r joined: shr", ex("આશ્રમ", "an ashram")),
          S("join", "દ્ય", "દ્ય", "dy", "દ્ય is d and y joined: dy", ex("વિદ્યાર્થી", "a student (a man)")),
          S("join", "ર્", "ર્", "r", "An r before another letter is a little hook on top of that letter: કાર્ડ kaarD, a card", ex("વર્ષ", "a year")),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
