// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Gujarati), en (meaning), gloss: [English, Gujarati] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "length",
    title: "કર, કાર",
    titleEn: "The a and aa chant",
    artist: "A chant · written for this app",
    source: '',
    video: '',
    about: "Gujarati's short a is the quick a of about; the open aa is the a of father. Clap once for the short one and hold your hands open for the other.",
    sections: [
      { name: "Chant", lines: [
        { th: "કર, કાર", en: "do, car", gloss: [["do", "કર"], ["car", "કાર"]] },
        { th: "મન, માન", en: "mind, respect", gloss: [["mind", "મન"], ["respect", "માન"]] },
        { th: "વર, વાર", en: "bridegroom, day", gloss: [["bridegroom", "વર"], ["day", "વાર"]] },
        { th: "દસ, દાસ", en: "ten, servant", gloss: [["ten", "દસ"], ["servant", "દાસ"]] },
      ] },
    ],
    words: [
      { id: "song-kaar", en: "a car (in English words)", th: "કાર" },
      { id: "song-maan", en: "respect", th: "માન" },
    ],
  },
  {
    id: "varsad",
    title: "આવ રે વરસાદ",
    titleEn: "Come, rain",
    artist: "Nursery rhyme · traditional",
    source: yt("આવ રે વરસાદ ઘેબરિયો પરસાદ બાળગીત"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Every child in Gujarat sings it when the first clouds of the monsoon come up. The rain is offered a hot flat bread and a bitter gourd to eat with it.",
    sections: [
      { name: "Verse", lines: [
        { th: "આવ રે વરસાદ,", en: "Come, oh rain,", gloss: [["Come", "આવ"], ["oh", "રે"], ["rain", "વરસાદ"]] },
        { th: "ઘેબરિયો પરસાદ,", en: "sweet offering,", gloss: [["sweet", "ઘેબરિયો"], ["offering", "પરસાદ"]] },
        { th: "ઊની ઊની રોટલી", en: "hot, hot flat bread", gloss: [["hot", "ઊની"], ["flat bread", "રોટલી"]] },
        { th: "ને કારેલાંનું શાક!", en: "and a curry of bitter gourds!", gloss: [["and", "ને"], ["of bitter gourds", "કારેલાંનું"], ["curry", "શાક"]] },
      ] },
    ],
    words: [
      { id: "song-aav-re", en: "come! (to a child or a friend)", th: "આવ!" },
      { id: "song-hot", en: "hot (of food)", th: "ઊની" },
    ],
  },
  {
    id: "billi",
    title: "મેં એક બિલાડી પાળી છે",
    titleEn: "I have a pet cat",
    artist: "Nursery rhyme · traditional",
    source: yt("મેં એક બિલાડી પાળી છે બાળગીત"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "One of the first rhymes a Gujarati child learns: a cat with beautiful colours who drinks milk without a sound.",
    sections: [
      { name: "Verse", lines: [
        { th: "મેં એક બિલાડી પાળી છે,", en: "I have a pet cat,", gloss: [["I", "મેં"], ["cat", "બિલાડી"], ["pet", "પાળી"]] },
        { th: "તે રંગે બહુ રૂપાળી છે.", en: "she is very pretty in colour.", gloss: [["she", "તે"], ["very", "બહુ"], ["pretty", "રૂપાળી"], ["colour", "રંગે"]] },
        { th: "તે હળવે હળવે ચાલે છે,", en: "She walks softly, softly,", gloss: [["She", "તે"], ["softly", "હળવે"], ["walks", "ચાલે"]] },
        { th: "ને અંધારામાં ભાળે છે.", en: "and she sees in the dark.", gloss: [["and", "ને"], ["in the dark", "અંધારામાં"], ["sees", "ભાળે"]] },
      ] },
    ],
    words: [
      { id: "song-cat", en: "a cat", th: "બિલાડી" },
      { id: "song-pretty", en: "pretty (a she thing)", th: "રૂપાળી" },
    ],
  },
  {
    id: "vaishnav",
    title: "વૈષ્ણવ જન તો",
    titleEn: "A true person of God",
    artist: "Narsinh Mehta · 15th century",
    source: yt("વૈષ્ણવ જન તો તેને રે કહીએ નરસિંહ મહેતા"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The hymn Gandhi loved best, sung every day at his ashram in Ahmedabad. Narsinh Mehta wrote it more than five hundred years ago. It says who is truly a person of God: one who feels the pain of others.",
    sections: [
      { name: "Verse", lines: [
        { th: "વૈષ્ણવ જન તો તેને રે કહીએ,", en: "We call only that one a person of God,", gloss: [["We call", "કહીએ"], ["that one", "તેને"], ["a person", "જન"], ["of God", "વૈષ્ણવ"]] },
        { th: "જે પીડ પરાઈ જાણે રે,", en: "who knows the pain of others;", gloss: [["who", "જે"], ["knows", "જાણે"], ["pain", "પીડ"], ["of others", "પરાઈ"]] },
        { th: "પરદુઃખે ઉપકાર કરે તોયે", en: "who helps others in their pain, and even then", gloss: [["helps", "ઉપકાર કરે"], ["others in their pain", "પરદુઃખે"], ["even then", "તોયે"]] },
        { th: "મન અભિમાન ન આણે રે.", en: "does not let pride into the mind.", gloss: [["not", "ન"], ["let", "આણે"], ["pride", "અભિમાન"], ["mind", "મન"]] },
      ] },
    ],
    words: [
      { id: "song-pain", en: "pain (in poems)", th: "પીડ" },
      { id: "song-pride", en: "pride", th: "અભિમાન" },
    ],
  },
  {
    id: "psalm23",
    title: "પ્રભુ મારા પાળક છે",
    titleEn: "The Lord is my shepherd (Psalm 23)",
    artist: "From the Psalms · in plain Gujarati, for this course",
    source: yt("ગીતશાસ્ત્ર 23 ગુજરાતી પ્રભુ મારા પાળક છે"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The first two verses of the Psalm, in simple words of our own. Printed Bibles say it a little differently.",
    sections: [
      { name: "Verse", lines: [
        { th: "પ્રભુ મારા પાળક છે,", en: "The Lord is my shepherd,", gloss: [["The Lord", "પ્રભુ"], ["is", "છે"], ["my", "મારા"], ["shepherd", "પાળક"]] },
        { th: "મને કશાની ખોટ નહીં પડે.", en: "I shall not lack anything.", gloss: [["I", "મને"], ["not", "નહીં"], ["shall", "પડે"], ["lack", "ખોટ"], ["anything", "કશાની"]] },
        { th: "તે મને લીલાં મેદાનમાં સુવડાવે છે,", en: "He lets me lie down in green fields,", gloss: [["He", "તે"], ["me", "મને"], ["green", "લીલાં"], ["fields", "મેદાનમાં"], ["lie down", "સુવડાવે"]] },
        { th: "તે મને શાંત પાણીની પાસે દોરી જાય છે.", en: "he leads me beside quiet waters.", gloss: [["he", "તે"], ["me", "મને"], ["quiet", "શાંત"], ["waters", "પાણીની"], ["beside", "પાસે"], ["leads", "દોરી જાય"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "પ્રભુ" },
      { id: "song-shepherd", en: "a shepherd", th: "ભરવાડ" },
      { id: "song-quiet", en: "quiet, calm", th: "શાંત" },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
