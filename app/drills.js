// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Gujarati, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["નમસ્તે! તું મજામાં છે?", "Hello! Are you well?"], ["મારું નામ સુરેશ છે.", "My name is Suresh."], ["આભાર, હું મજામાં છું.", "Thank you, I'm fine."], ["શુભ રાત્રી, મમ્મી.", "Good night, mum."]),
  S("getting-by", ["મને અંગ્રેજી આવડે છે.", "I know English."], ["મને ગુજરાતી નથી આવડતું.", "I don't know Gujarati."], ["ધીમે ધીમે ફરીથી કહો.", "Please say it again slowly."], ["તમને સમજાયું?", "Did you understand?"]),
  S("numbers", ["હું વીસ {વર્ષનો|વર્ષની} છું.", "I'm twenty."], ["કેટલા? પાંચ?", "How many? Five?"], ["ત્રણ અને ચાર સાત.", "Three and four is seven."], ["એકસો એક.", "A hundred and one."]),
  S("money", ["આ બહુ સસ્તું છે.", "This is very cheap."], ["મારી પાસે કાર્ડ નથી.", "I don't have a card."], ["પચાસ રૂપિયા આપો.", "Give me fifty rupees, please."], ["પેલું કેટલાનું છે?", "How much is that?"]),
  S("want-have-can", ["મારે કૉફી નથી જોઈતી.", "I don't want coffee."], ["તારી પાસે સમય છે?", "Do you have time?"], ["મારે હમણાં જવું પડશે.", "I have to go now."], ["મને ચા ગમે છે.", "I like tea."]),
  S("question-words", ["તે ક્યાં છે?", "Where is he?"], ["પેલું શું છે?", "What is that?"], ["તું કેમ જાય છે?", "Why are you going?"], ["તું ક્યારે આવીશ?", "When are you coming?"]),
  S("cafe", ["બે કૉફી આપો.", "Two coffees, please."], ["કૉફી ઠંડી છે.", "The coffee is cold."], ["ખાંડ નહીં, આભાર.", "No sugar, thank you."], ["ચા બહુ સરસ છે.", "The tea is very good."]),
  S("food", ["હું ભાત નથી {ખાતો|ખાતી}.", "I don't eat rice."], ["માછલી બહુ સરસ છે.", "The fish is very good."], ["થોડી વધારે દાળ આપો.", "A little more dal, please."], ["મને મીઠાઈ ગમે છે.", "I like sweets."]),
  S("market", ["ટામેટાં કેટલાનાં છે?", "How much are the tomatoes?"], ["લાલ રંગ છે?", "Do you have the colour red?"], ["હું પેલું લઉં છું.", "I'll take that one."], ["કાલે દુકાન ખુલ્લી છે?", "Is the shop open tomorrow?"]),
  S("directions", ["મંદિર નજીકમાં જ છે.", "The temple is nearby."], ["જમણી બાજુ વળો, પછી સીધા જાઓ.", "Turn right, then go straight."], ["સ્ટેશન બહુ દૂર છે.", "The station is very far."], ["ત્યાં નહીં, અહીં.", "Not there: here."]),
  S("transport", ["આ બસ વડોદરા જાય છે?", "Does this bus go to Vadodara?"], ["ટ્રેન ક્યારે આવશે?", "When will the train come?"], ["રિક્ષામાં દસ મિનિટ.", "Ten minutes by rickshaw."], ["ત્યાં ઊભા રાખો, ભાઈ.", "Stop there, please, brother."]),
  S("airport", ["મારી ફ્લાઇટ કાલે છે.", "My flight is tomorrow."], ["હું અહીં એક અઠવાડિયું રહીશ.", "I'll stay here a week."], ["મારી બૅગ ક્યાં છે?", "Where is my bag?"], ["હું કામ માટે નથી {આવ્યો|આવી}.", "I haven't come for work."]),
  S("hotel", ["રૂમ બહુ નાનો છે.", "The room is very small."], ["ચાવી ક્યાં છે?", "Where is the key?"], ["ગરમ પાણી છે?", "Is there hot water?"], ["બે રાત માટે રૂમ જોઈએ છે.", "I want a room for two nights."]),
  S("about-you", ["હું અમદાવાદમાં રહું છું.", "I live in Ahmedabad."], ["તું {>વિદ્યાર્થી|વિદ્યાર્થિની} છે?", "Are you a student?"], ["મને ગુજરાતી બહુ ગમે છે.", "I like Gujarati very much."], ["તમારાં લગ્ન થઈ ગયાં છે?", "Are you married?"]),
  S("family", ["મારા પપ્પા ડૉક્ટર છે.", "My dad is a doctor."], ["મારે બહેન નથી.", "I don't have a sister."], ["આ મારો નાનો ભાઈ.", "This is my younger brother."], ["દાદી ક્યાં છે?", "Where is grandma?"]),
  S("free-time", ["હું રોજ ફરવા જાઉં છું.", "I go for a walk every day."], ["તને તરતાં આવડે છે?", "Do you know how to swim?"], ["મને ક્રિકેટ નથી ગમતું.", "I don't like cricket."], ["ગીતો સાંભળીએ?", "Shall we listen to some songs?"]),
  S("days", ["આજે શુક્રવાર છે.", "Today is Friday."], ["કાલે રજા નથી.", "Tomorrow isn't a holiday."], ["હું સવારે કામ કરું છું.", "I work in the morning."], ["પરમ દિવસે મળીએ.", "See you the day after tomorrow."]),
  S("telling-time", ["હમણાં બે વાગ્યા.", "It's two o'clock now."], ["ટ્રેન સાડા ચાર વાગ્યે છે.", "The train is at half past four."], ["હું દસ મિનિટમાં આવું છું.", "I'm coming in ten minutes."], ["મોડું થઈ ગયું, ચાલો.", "It's late, let's go."]),
  S("weather", ["ગઈ કાલે બહુ ઠંડી હતી.", "It was very cold yesterday."], ["કાલે ઠંડી હશે.", "It will be cold tomorrow."], ["હમણાં તડકો નથી.", "There's no sun now."], ["મને વરસાદ ગમે છે.", "I like the rain."]),
  S("feelings", ["તું થાકી {>ગયો|ગઈ} છે?", "Are you tired?"], ["આજે હું કામમાં નથી.", "I'm not busy today."], ["મને બહુ બીક લાગે છે.", "I'm very scared."], ["મમ્મીને ઊંઘ આવે છે.", "Mum is sleepy."]),
  S("health", ["મારું પેટ નથી દુખતું.", "My stomach doesn't hurt."], ["ડૉક્ટર ક્યાં છે?", "Where is the doctor?"], ["મારે હૉસ્પિટલ જવું છે.", "I want to go to the hospital."], ["તને તાવ છે?", "Do you have a fever?"]),
  S("phone", ["મારો ફોન નંબર લખો.", "Write down my phone number."], ["હું પછી મેસેજ મોકલીશ.", "I'll send a message later."], ["તમારો અવાજ નથી સંભળાતો.", "I can't hear your voice."], ["કોણ છે? સુરેશ?", "Who is it? Suresh?"]),
  S("city", ["મંદિર ક્યાં છે?", "Where is the temple?"], ["અમદાવાદ બહુ સુંદર શહેર છે.", "Ahmedabad is a very beautiful city."], ["બજાર નજીકમાં જ છે.", "The market is nearby."], ["અહીં ફોટા ના પાડશો.", "Please don't take photos here."]),
  S("faith", ["મમ્મીને ભગવાનમાં વિશ્વાસ છે.", "Mum believes in God."], ["કાલે નાતાલ છે.", "Tomorrow is Christmas."], ["આ મંદિર બહુ સુંદર છે.", "This temple is very beautiful."], ["અમે ચર્ચમાં જઈએ છીએ.", "We're going to church."]),
  S("reactions", ["ખરેખર? જોરદાર!", "Really? Super!"], ["એવું નથી.", "It's not like that."], ["હે ભગવાન, શું થયું?", "Oh no, what happened?"], ["કદાચ કાલે.", "Maybe it's tomorrow."]),
  S("home", ["રસોડું ક્યાં છે?", "Where is the kitchen?"], ["જમવાનું બહુ સરસ છે.", "The food is very good."], ["મારું ઘર નાનું છે.", "My house is small."], ["કૉફી તૈયાર છે!", "The coffee is ready!"]),
  S("problems", ["મારી બૅગ ખોવાઈ ગઈ.", "My bag is lost."], ["પોલીસને બોલાવો!", "Call the police!"], ["ફોન નથી ચાલતો.", "The phone isn't working."], ["અહીં લાઇટ નથી.", "There's no power here."]),
  S("opinions", ["મને તે ના ગમ્યું.", "I didn't like that."], ["ગુજરાતી અઘરું નથી.", "Gujarati isn't difficult."], ["તમારી વાત ખોટી છે.", "You're wrong."], ["આ બહુ મહત્ત્વનું છે.", "This is very important."]),
  S("work", ["કામ આઠ વાગ્યે શરૂ થાય છે.", "Work starts at eight."], ["આજે કામ નથી.", "There's no work today."], ["બે વાગ્યે મીટિંગ છે.", "There's a meeting at two."], ["મારા સાહેબ બહુ સારા છે.", "My boss is very nice."]),
  S("describing", ["આ રૂમ બહુ મોટો છે.", "This room is very big."], ["મારી ગાડી જૂની છે.", "My car is old."], ["પાણી ઠંડું છે.", "The water is cold."], ["ઘર ચોખ્ખું છે.", "The house is clean."]),
  S("past", ["ગઈ કાલે હું બજારમાં {ગયો|ગઈ}.", "Yesterday I went to the market."], ["અમે માછલી ખાધી.", "We ate fish."], ["તું ક્યાં {>હતો|હતી}?", "Where were you?"], ["મેં એક પુસ્તક વાંચ્યું.", "I read a book."]),
  S("future", ["હું કાલે ફોન કરીશ.", "I'll call tomorrow."], ["શનિવારે જઈએ.", "Let's go on Saturday."], ["તું નહીં આવે?", "Won't you come?"], ["આવતા વર્ષે હું અમદાવાદમાં હોઈશ.", "Next year I'll be in Ahmedabad."]),
  S("doing-now", ["મમ્મી શું કરે છે?", "What is mum doing?"], ["હું ગીતો સાંભળું છું.", "I'm listening to songs."], ["બાળકો રમે છે.", "The children are playing."], ["તે ઊંઘે છે.", "He's sleeping."]),
  S("comparing", ["આ એનાથી સસ્તું છે.", "This is cheaper than that."], ["અમદાવાદ મોટું છે.", "Ahmedabad is big."], ["મારો ભાઈ મારાથી ઊંચો છે.", "My brother is taller than me."], ["બંને સરખાં છે.", "The two are the same."]),
  S("connectors", ["હું થાકી {ગયો|ગઈ} છું, પણ ખુશ છું.", "I'm tired, but I'm happy."], ["વરસાદ પડે છે, એટલે હું ઘરે છું.", "It's raining, so I'm at home."], ["સમય હોય તો ફિલ્મ જોઈએ.", "If there's time, let's see a film."], ["તેઓ પણ આવે છે.", "They're coming too."]),
  S("story", ["એક દિવસ એક છોકરો દુકાને ગયો.", "One day a boy went to the shop."], ["અચાનક લાઇટ ગઈ.", "Suddenly the power went."], ["છેલ્લે બધું સારું થયું.", "In the end everything was fine."], ["પછી તે ઘરે આવ્યો.", "Then he came home."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
