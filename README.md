# Learn Gujarati by Ear

*સાંભળીને ગુજરાતી શીખો*

A free, audio-first course in **spoken Gujarati**, the everyday language of Ahmedabad, Vadodara and Gujarati families
all over the world, learned **by listening and speaking, with no reading required at the start**. **Every phrase comes
with a pronunciation guide in English letters**: *મારું નામ* is *maaruⁿ naam*. *a* is the a of about, *aa* the a of father,
and capitals are said with the tongue curled back (*T*, *D*, *N*, *L*).

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Gujarati.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The Gujarati script, a group of letters at a time, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the Gujarati letters by `app/lang.js`, so there is nothing to keep in step by
  hand. The rules know the silent *a* (*તમને* tamne) and the dot that is n, m or through the nose (*અંદર* andar, *હું*
  huⁿ). Words that break the rules, and the ones where the *h* melts away (*બહેન* ben), are listed in `SAID`.
- **a and aa** matter: *મન* man is the mind, *માન* maan respect. **Letters › a and aa** shows where the open aa is in a
  word, pairs that differ only by it, and the sounds that surprise a beginner; **Listen › a or aa** trains the ear.
- **Letters** ([app/letters.js](app/letters.js)): 51 cards in 7 groups: the vowels with their signs, the
  consonants, the ones with a puff of air, the curled-back ones, and letters that join. **Read** shows phrases you
  know by ear in Gujarati letters.
- **Listen › Tricky sounds:** 15 pairs one sound apart: a puff of air or none (*બાર* / *ભાર*), *t d n* or *T D N* (*દાળ* /
  *ડાળ*), *l* or *L* (*માલ* / *માળ*), *a* or *aa* (*કર* / *કાર*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Gujarati → English) and *How do you say…?* (English → Gujarati).
- **Polite and friendly.** With people you don't know, *તમે*; with friends and children, *તું*. Each meaning says
  which one a phrase is.
- **A man and a woman** say some things differently (*હું થાકી ગયો છું*, *હું થાકી ગઈ છું*). You learn the forms of the voice
  you pick, and hear both. Strangers are *ભાઈ*, brother, or *બહેન*, sister.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word families and stories** (Words › Families): *વાર*, a day of the week, in the days named for the moon, the sun
  and the planets; *-માં*, in; *-થી*, from or by; *જમ*, to eat a meal.
- **Songs:** a chant of a and aa, the rain rhyme *આવ રે વરસાદ*, the cat rhyme *મેં એક બિલાડી પાળી છે*, the opening of
  Narsinh Mehta's *વૈષ્ણવ જન તો* (15th century), and Psalm 23:1–2 in plain Gujarati, written for this course.

### The voices

Microsoft's Gujarati neural voices, Niranjan (called Jay here) and Dhwani (Riya), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 523 phrases, 36 conversations, 144 new sentences for
  listening, 5 songs, 51 letter cards, 15 sound pairs, 36 word stories and 9 word families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Gujarati the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Letters tab
app/tones.js            a and aa, the sound cards and the pairs for Tricky sounds
app/drills.js           new sentences for Listen › New sentences
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/gu.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('i-want-tea', 'I want tea', 'મારે ચા જોઈએ છે.', 'Literally: to me, tea is wanted.'),
I('tired', "I'm tired", 'હું થાકી {ગયો|ગઈ} છું.'),   // a man | a woman
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
