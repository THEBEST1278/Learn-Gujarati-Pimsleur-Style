# Checking the Gujarati: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Gujarati: *તમે* with strangers, *તું* with friends, and the English words people really use. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*મારું નામ* → *maaruⁿ naam*). It is made by rules in [app/lang.js](../app/lang.js): if a word comes out wrong, add it to the `SAID` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Letters tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `nice-to-meet` | *તમને મળીને આનંદ થયો*: natural when meeting someone? |
| `goodbye-reply` | *ચાલો, આવજો*: what the one who leaves says? |
| `excuse-me` | *સાંભળો ને, ભાઈ!* to a stranger in the street: polite enough? |
| `speak-english` | *અંગ્રેજી આવડે છે?* with *ગુજરાતી આવડે છે*, not *આવડતું*? |
| `keep-change` | *છુટ્ટા રાખો*: what you would say to a driver? |
| `reservation` | *રૂમ* as a he word (*રૂમ બુક કર્યો છે*)? |
| `grandmother` | *મારાં દાદી વડોદરાનાં છે*: the respectful plural? |
| `sad` | *હું ઉદાસ છું*: everyday enough? |
| `leave-me` | *મને એકલો રહેવા દો*: strong enough to a stranger? |
| `super` | *જોરદાર!*: fine for a beginner to say? |
| `ganpati` | *જય માતાજી!*: explained rightly as a greeting of Navratri? |
| `god-willing`, `god-bless`, `thank-god` | The faith unit: *ભગવાનની ઇચ્છા હશે તો*, *ભગવાન તમારું ભલું કરે*, *ભગવાનની કૃપા!* Is it fair to everyone, and is it what believers say? |
| `story-over` | *ખાધું, પીધું ને રાજ કર્યું*: explained rightly? |
| the melted *h* in the guide | *ben*, *sheher*, *pehlaaⁿ*: any wrong or missing? See `SAID` in app/lang.js. |
| `varsad`, `billi` (songs) | The rhymes: the words as children sing them? There are several versions. |
| `vaishnav` (song) | The four lines of Narsinh Mehta, as they are printed? |
| `psalm23` | Psalm 23 in our own plain words, not from a printed Bible: is it natural and faithful? |
