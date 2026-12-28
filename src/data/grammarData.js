export const GRAMMAR_LESSONS = [
  // ===================== BASICS (9 Lessons) =====================
  {
    id: 'alphabet-sounds',
    order: 1,
    cefr: 'A0',
    category: 'basics',
    title: 'Alphabet & Sounds',
    urduTitle: 'Huroof-e-Tahajji aur Sahi Awaazein',
    romanUrduExplanation:
      'English mein kul 26 letters (huroof) hote hain: 5 Vowels (A, E, I, O, U) aur 21 Consonants (baqi sab). Sabse zaroori baat yeh hai ke English mein letter ka NAAM aur uski AWAAZ alag ho sakti hai — jaise "C" kabhi "K" ki awaaz deta hai (Cat) aur kabhi "S" ki (City). Isi tarah kuch letters khamosh (silent) bhi rehte hain (jaise Knife mein K silent hai).',
    researchTip:
      'Urdu ki tarah English phonetic nahi hoti (jaisa likha ho waisa hamesha nahi parha jata). Isliye sirf spelling yaad na karen — hamesha Audio sun kar awaaz (sound) ke saath yaad rakhen.',
    formulas: {
      affirmative: 'Vowels (5): A, E, I, O, U  |  Consonants: 21 baqi letters',
      negative: 'Silent Letters: K (knife), H (honest), W (write), B (doubt)',
      question: 'CH = "ch" (chair), SH = "sh" (shoe), PH = "f" (phone), TH = "th" (think / this)',
    },
    examples: [
      { en: 'Cat / City — "C" sounds like K or S.', ur: 'Cat mein C ki awaaz "K" hai, City mein "S" hai.' },
      { en: 'Phone — "PH" makes an "F" sound.', ur: 'Phone mein PH mil kar "F" ki awaaz deta hai (Fone).' },
      { en: 'Knife — The letter "K" is silent.', ur: 'Knife mein K nahi parha jata, sirf "naif" bolte hain.' },
      { en: 'Honest — The letter "H" is silent.', ur: 'Honest mein H silent hai, isay "aa-nist" bolte hain.' },
      { en: 'Think vs. This — Two "TH" sounds.', ur: 'Think mein naram "th" (تھ) aur This mein bhari "d" (د) jaisi awaaz hoti hai.' },
    ],
    commonMistakes: [
      {
        wrong: 'Ka-nife / Wa-rite',
        right: 'Naif (Knife) / Rait (Write)',
        whyUr: 'Urdu speakers aksar har likhe hue letter ko parh dete hain, jabke English mein shuru ka K ya W aksar silent hota hai.',
      },
      {
        wrong: 'Iskool / Istation',
        right: 'School / Station',
        whyUr: 'S se shuru hone wale alfaaz se pehle "i" ki izafi awaaz na lagayen. Seedha "Sss-kool" bolne ki practice karen.',
      },
    ],
    summaryPoints: [
      '26 letters: 5 vowels (A, E, I, O, U) aur 21 consonants.',
      'Letter ke naam se zyada uski "sound" (awaaz) ahem hai.',
      'PH = F, SH = sh, aur kai alfaaz mein K, H, W, B silent hote hain.',
      'S+consonant (school, start, smart) se pehle "i" na bolein.',
    ],
    quiz: [
      {
        question: 'In mein se kis lafz mein "K" silent hai?',
        options: ['King', 'Knife', 'Kitchen', 'Keep'],
        answerIndex: 1,
        explanationUr: '"Knife" mein K silent hota hai aur isay "naif" parhte hain.',
      },
      {
        question: 'English mein "PH" mil kar kis letter ki awaaz deta hai?',
        options: ['P', 'H', 'F', 'B'],
        answerIndex: 2,
        explanationUr: 'Phone, Photo aur Elephant mein PH mil kar "F" ki awaaz deta hai.',
      },
      {
        question: '"School" ka sahi pronunciation shuru se kaise hota hai?',
        options: ['Is-kool', 'S-kool (bina "i" ke)', 'Es-ka-hool', 'Si-kool'],
        answerIndex: 1,
        explanationUr: 'Shuru mein extra "i" lagane se bachein — seedha "skool" bolein.',
      },
    ],
  },
  {
    id: 'nouns',
    order: 2,
    cefr: 'A0',
    category: 'basics',
    title: 'Nouns (Names)',
    urduTitle: 'Ism — Log, Jagah, Cheezein',
    romanUrduExplanation:
      'Noun kisi bhi shakhs (Ali, teacher), jagah (Karachi, park), cheez (book, phone), ya khayal (love, honesty) ke naam ko kehte hain. Nouns do tarah ke hote hain: Countable (jinhein gin sakte hain: 1 book, 2 books) aur Uncountable (jinhein directly nahi gin sakte: water, money, advice, information).',
    researchTip:
      'Urdu mein hum "ek mashwara / do mashware" ya "bohat saari maloomat" keh dete hain, isliye learners English mein ghalti se "informations" ya "advices" bol dete hain. Uncountable nouns ke saath kabhi "-s" nahi lagta!',
    formulas: {
      affirmative: 'Countable: a/an + singular  |  2, 3, many + plural (-s/-es)',
      negative: 'Uncountable: NO "a/an" and NO "-s" (water, milk, advice, news)',
      question: 'How many + countable plural?  |  How much + uncountable?',
    },
    examples: [
      { en: 'I bought two books today.', ur: 'Maine aaj do kitabein khareedein. (Book countable hai)' },
      { en: 'She gave me good advice.', ur: 'Us ne mujhe achha mashwara diya. ("an advice" ghalat hai)' },
      { en: 'I need some information about the course.', ur: 'Mujhe course ke bare mein kuch maloomat chahiye.' },
      { en: 'The furniture in this room is new.', ur: 'Is kamre ka furniture naya hai. (Furniture singular verb leta hai)' },
      { en: 'How much water do you drink daily?', ur: 'Aap rozana kitna paani peete hain?' },
    ],
    commonMistakes: [
      {
        wrong: 'I have many informations / advices.',
        right: 'I have a lot of information / advice.',
        whyUr: 'Information, advice, furniture, luggage aur news uncountable hain — inke aakhir mein kabhi "s" nahi lagta.',
      },
      {
        wrong: 'My hairs are black.',
        right: 'My hair is black.',
        whyUr: 'Pooray sar ke baalon ke liye "hair" hamesha singular aur uncountable hota hai.',
      },
    ],
    summaryPoints: [
      'Noun = kisi shakhs, jagah, cheez ya khayal ka naam.',
      'Countable nouns ko gin sakte hain (chair → chairs).',
      'Uncountable nouns (water, advice, information, news, furniture) ke saath "s" ya "a/an" na lagayen.',
      'Gin saken to "How many", na gin saken to "How much" poochein.',
    ],
    quiz: [
      {
        question: 'Sahi jumla chunein:',
        options: [
          'He gave me some good advices.',
          'He gave me some good advice.',
          'He gave me a good advice.',
          'He gave me many advices.',
        ],
        answerIndex: 1,
        explanationUr: '"Advice" uncountable noun hai, iske saath "a" ya "-s" nahi lagta.',
      },
      {
        question: '___ water is in the bottle?',
        options: ['How many', 'How much', 'How several', 'How few'],
        answerIndex: 1,
        explanationUr: 'Water uncountable hai, isliye "How much" istemal hoga.',
      },
      {
        question: 'Sahi jumla chunein:',
        options: ['The news are good.', 'The news is good.', 'A news is good.', 'These news are good.'],
        answerIndex: 1,
        explanationUr: '"News" dekhne mein plural lagta hai magar grammatically singular hai, isliye "is" lagta hai.',
      },
    ],
  },
  {
    id: 'pronouns',
    order: 3,
    cefr: 'A0',
    category: 'basics',
    title: 'Pronouns (I, He, She...)',
    urduTitle: 'Zameer — Naam ki jagah aane wale alfaaz',
    romanUrduExplanation:
      'Baar baar naam lene ke bajaye hum Pronouns use karte hain: I (main), You (tum/aap), He (woh — mard), She (woh — aurat), It (woh — cheez/jaanwar/waqt), We (hum), They (woh sab). Urdu mein "woh" mard aur aurat dono ke liye ek hi hai, magar English mein He aur She bilkul alag rakhne padte hain.',
    researchTip:
      'Urdu-to-English interference research ke mutabiq beginners aksar larki ke liye "he" ya larke ke liye "she" keh dete hain kyunki Urdu mein pronoun gender-neutral ("woh") hota hai. Shuru mein jaan bujh kar "He = boy, She = girl" ki zehni practice karen.',
    formulas: {
      affirmative: 'Subject: I, You, He, She, It, We, They',
      negative: 'Object (verb ke baad): me, you, him, her, it, us, them',
      question: 'Possessive (mera/uska): my, your, his, her, its, our, their',
    },
    examples: [
      { en: 'Ali is tired. He needs rest.', ur: 'Ali thaka hua hai. Usay aaram ki zaroorat hai. (Larka = He)' },
      { en: 'Sara is smart. She speaks clearly.', ur: 'Sara zaheen hai. Woh saaf bolti hai. (Larki = She)' },
      { en: 'This is my phone. It is very fast.', ur: 'Yeh mera phone hai. Yeh bohat tez hai. (Cheez = It)' },
      { en: 'Please call me later.', ur: 'Baraye meherbani mujhe baad mein call karen. (Object = me)' },
      { en: 'We respect our teachers. They help us.', ur: 'Hum apne ustadon ki izzat karte hain. Woh hamari madad karte hain.' },
    ],
    commonMistakes: [
      {
        wrong: 'My sister is a doctor. He works in Lahore.',
        right: 'My sister is a doctor. She works in Lahore.',
        whyUr: 'Sister (aurat) ke liye hamesha "She" aur "her" use karen.',
      },
      {
        wrong: 'Me and Ali went to the market.',
        right: 'Ali and I went to the market.',
        whyUr: 'Jab aap subject (kaam karne wale) hon to "me" nahi "I" aata hai, aur doosre ka naam pehle rakhte hain.',
      },
    ],
    summaryPoints: [
      'He = mard/larka, She = aurat/larki, It = cheez/jaanwar/waqt/mausam.',
      'Verb se pehle Subject (I, he, she, we, they) aur verb ke baad Object (me, him, her, us, them).',
      'Malkiyat (possession) ke liye: my, your, his, her, its, our, their.',
    ],
    quiz: [
      {
        question: 'Ayesha is my friend. ___ lives in Islamabad.',
        options: ['He', 'She', 'It', 'Him'],
        answerIndex: 1,
        explanationUr: 'Ayesha female subject hai, isliye "She" sahi hai.',
      },
      {
        question: 'Can you help ___ with this bag?',
        options: ['I', 'my', 'me', 'mine'],
        answerIndex: 2,
        explanationUr: 'Verb "help" ke baad object pronoun "me" aata hai.',
      },
      {
        question: 'Sahi jumla chunein:',
        options: [
          'Me and my brother play cricket.',
          'My brother and I play cricket.',
          'My brother and me play cricket.',
          'I and me play cricket.',
        ],
        answerIndex: 1,
        explanationUr: 'Polite aur sahi grammar rule: pehle doosra shakhs, phir "I".',
      },
    ],
  },
  {
    id: 'verbs',
    order: 4,
    cefr: 'A0',
    category: 'basics',
    title: 'Verbs (Action & State)',
    urduTitle: 'Fe\'l — Kaam aur Haalat wale alfaaz',
    romanUrduExplanation:
      'Verb jumle ka dil hota hai — iske baghair English jumla adhoora hota hai. Verb do kaam karta hai: Action (kaam dikhana: eat, go, work) ya State (haalat dikhana: know, like, be). Har English verb ki 3 basic forms hoti hain: V1 (Base: go), V2 (Past: went), V3 (Past Participle: gone).',
    researchTip:
      'High-frequency verbs mein se aksar irregular hote hain (go-went-gone, eat-ate-eaten, see-saw-seen, buy-bought-bought). Shuru mein sirf top 50 irregular verbs yaad kar lein — rozana ki 80% baat cheet cover ho jati hai!',
    formulas: {
      affirmative: 'Regular Verbs (+ed): work → worked → worked  |  play → played → played',
      negative: 'Irregular Verbs: go → went → gone  |  eat → ate → eaten  |  take → took → taken',
      question: 'V1-ing: going, eating, working (Continuous tenses ke liye)',
    },
    examples: [
      { en: 'I drink tea every morning.', ur: 'Main roz subah chai peeta hoon. (V1 = drink)' },
      { en: 'Yesterday I drank coffee.', ur: 'Kal maine coffee pi. (V2 = drank)' },
      { en: 'She has written a nice email.', ur: 'Us ne ek achha email likha hai. (V3 = written)' },
      { en: 'They worked hard last week.', ur: 'Unhon ne pichhle hafte mehnat ki. (Regular +ed)' },
      { en: 'I know the answer.', ur: 'Mujhe jawab pata hai. (State verb)' },
    ],
    commonMistakes: [
      {
        wrong: 'I buyed a new shirt yesterday.',
        right: 'I bought a new shirt yesterday.',
        whyUr: 'Buy irregular verb hai — iske saath "-ed" nahi lagta. Forms: buy → bought → bought.',
      },
      {
        wrong: 'He very good. (Verb missing!)',
        right: 'He is very good.',
        whyUr: 'Urdu mein "woh bohat achha" ke saath kabhi verb miss ho jata hai, magar English mein "is/am/are" zaroori hai.',
      },
    ],
    summaryPoints: [
      'Har English jumle mein kam az kam ek verb zaroor hota hai.',
      'Regular verbs past mein "-ed" lete hain (worked, cleaned).',
      'Irregular verbs ki spelling badalti hai (go→went→gone, do→did→done).',
      'V1 = Present, V2 = Past Simple, V3 = Perfect tenses.',
    ],
    quiz: [
      {
        question: '"Eat" ki V2 (Past) form kya hai?',
        options: ['Eated', 'Ate', 'Eaten', 'Eating'],
        answerIndex: 1,
        explanationUr: 'Eat irregular verb hai: eat (V1) → ate (V2) → eaten (V3).',
      },
      {
        question: 'Sahi jumla chunein:',
        options: ['She wented home.', 'She goed home.', 'She went home.', 'She gone home.'],
        answerIndex: 2,
        explanationUr: 'Past simple affirmative mein V2 (went) use hota hai.',
      },
      {
        question: 'In mein se konsa jumla mukammal aur sahi hai?',
        options: ['My phone very old.', 'My phone is very old.', 'Phone old very.', 'Is very my phone.'],
        answerIndex: 1,
        explanationUr: 'State dikhane ke liye "is" verb lagana laazmi hai.',
      },
    ],
  },
  {
    id: 'adjectives-adverbs',
    order: 5,
    cefr: 'A1',
    category: 'basics',
    title: 'Adjectives & Adverbs',
    urduTitle: 'Sifat aur Mutalliq-e-Fe\'l',
    romanUrduExplanation:
      'Adjective kisi Noun (naam) ki khoobi ya khami batata hai (e.g. a GOOD student, a FAST car). Adverb kisi Verb (kaam) ka tareeka batata hai ke kaam KAISE hua (e.g. He speaks WELL, She drives FAST/CAREFULLY). Aksar adjective ke aakhir mein "-ly" lagane se adverb banta hai (quick → quickly).',
    researchTip:
      ' Urdu speakers sabse zyada "good" aur "well" ko mix karte hain. Yaad rakhen: "good" cheez/shakhs ke liye hai, "well" kaam karne ke tareeke (verb) ke liye hai!',
    formulas: {
      affirmative: 'Adjective + Noun  →  a smart boy, a cold drink',
      negative: 'Verb + Adverb  →  runs slowly, speaks politely',
      question: 'Special: good → well  |  fast → fast (fastly GHALAT hai!)',
    },
    examples: [
      { en: 'She is a good singer.', ur: 'Woh ek achhi gaane wali hai. (singer = noun → good)' },
      { en: 'She sings very well.', ur: 'Woh bohat achha gaati hai. (sings = verb → well)' },
      { en: 'Please drive carefully.', ur: 'Baraye meherbani ehtiyat se drive karen.' },
      { en: 'He answered quickly.', ur: 'Us ne jaldi se jawab diya.' },
      { en: 'This is a fast train.', ur: 'Yeh ek tez train hai. (Fast adj aur adverb dono hai)' },
    ],
    commonMistakes: [
      {
        wrong: 'You speak English very good.',
        right: 'You speak English very well.',
        whyUr: 'Yahan bolne (speak = verb) ka tareeka bataya ja raha hai, isliye "well" aayega.',
      },
      {
        wrong: 'He runs very fastly.',
        right: 'He runs very fast.',
        whyUr: '"Fastly" English mein koi lafz nahi hai — fast khud adverb hai.',
      },
    ],
    summaryPoints: [
      'Adjective noun ki tareef karta hai (a happy child).',
      'Adverb verb ka tareeka batata hai (smiled happily).',
      'Good (adjective) → Well (adverb).',
      '"Fastly" nahi hota, hamesha "fast" bolein.',
    ],
    quiz: [
      {
        question: 'My team played ___ yesterday.',
        options: ['good', 'well', 'goodly', 'betterly'],
        answerIndex: 1,
        explanationUr: 'Verb "played" ke tareeke ke liye adverb "well" use hota hai.',
      },
      {
        question: 'Please speak ___ so everyone can understand.',
        options: ['clear', 'clearly', 'clearness', 'cleared'],
        answerIndex: 1,
        explanationUr: 'Bolne (speak) ka tareeka batane ke liye adverb "clearly" lagta hai.',
      },
      {
        question: 'Sahi jumla chunein:',
        options: ['He drives fastly.', 'He drives fast.', 'He is a fastly driver.', 'He drives very fastly.'],
        answerIndex: 1,
        explanationUr: '"Fast" adjective aur adverb dono hai; "fastly" ghalat lafz hai.',
      },
    ],
  },
  {
    id: 'sentence-structure',
    order: 6,
    cefr: 'A1',
    category: 'basics',
    title: 'Sentence Structure (SVO)',
    urduTitle: 'Jumla Banane ka Sahi Formula (SVO vs SOV)',
    romanUrduExplanation:
      'Yeh poori English seekhne ka sabse bada raaz hai! Urdu ka order SOV hota hai: "Main (S) chai (O) peeta hoon (V)." Lekin English ka order hamesha SVO hota hai: "I (S) drink (V) tea (O)." Verb ko hamesha aakhir se utha kar Subject ke bilkul baad rakhein!',
    researchTip:
      'SLA research mein Word Order transfer sabse common ghalti hai. Jab bhi Urdu mein jumla sochein, usay bolte waqt teen hisson mein torein: (1) Kaun? (2) Kya karta hai? (3) Kis par/kisko?',
    formulas: {
      affirmative: 'Subject + Verb + Object  (+ Place + Time)',
      negative: 'Subject + Helping Verb + not + Verb + Object',
      question: 'Helping Verb + Subject + Verb + Object?',
    },
    examples: [
      { en: 'I drink tea every morning.', ur: 'Main (S) peeta hoon (V) chai (O) har subah (Time).' },
      { en: 'She reads books at home.', ur: 'Woh parhti hai kitabein ghar par.' },
      { en: 'We met our friends yesterday.', ur: 'Hum mile apne doston se kal.' },
      { en: 'He works in a bank.', ur: 'Woh kaam karta hai ek bank mein.' },
      { en: 'They will visit Lahore next week.', ur: 'Woh jayenge Lahore agle hafte.' },
    ],
    commonMistakes: [
      {
        wrong: 'I every day tea drink. (Urdu order!)',
        right: 'I drink tea every day.',
        whyUr: 'English mein Verb (drink) ko Subject (I) ke foran baad rakhna zaroori hai.',
      },
      {
        wrong: 'Yesterday I went to office.',
        right: 'I went to the office yesterday. (Place pehle, Time baad mein)',
        whyUr: 'Natural order mein Place (office) pehle aur Time (yesterday) aakhir mein zyada smooth lagta hai.',
      },
    ],
    summaryPoints: [
      'Urdu = SOV (Subject + Object + Verb) | English = SVO (Subject + Verb + Object).',
      'Formula: Kaun + Kaam + Cheez + Jagah + Waqt.',
      'Time (yesterday, every day) aakhir mein rakhein.',
      'Sawal mein Helping Verb (do/does/is/are/did) sabse pehle le aayen.',
    ],
    quiz: [
      {
        question: '"Main rozana English seekhta hoon" ka sahi English order kya hai?',
        options: [
          'I daily English learn.',
          'I learn English daily.',
          'English I learn daily.',
          'Daily learn I English.',
        ],
        answerIndex: 1,
        explanationUr: 'SVO formula: I (S) + learn (V) + English (O) + daily (Time).',
      },
      {
        question: 'Sahi tarteeb chunein (Place aur Time):',
        options: [
          'She works every day at home.',
          'She works at home every day.',
          'At home she every day works.',
          'She at home works every day.',
        ],
        answerIndex: 1,
        explanationUr: 'Natural English rule: Verb + Place (at home) + Time (every day).',
      },
      {
        question: 'Sawal banane ke liye Helping Verb kahan aata hai?',
        options: ['Jumle ke bilkul aakhir mein', 'Subject se pehle', 'Object ke baad', 'Kahien bhi'],
        answerIndex: 1,
        explanationUr: 'Yes/No sawal mein Helping Verb (Do, Does, Is, Are, Did) Subject se pehle aata hai.',
      },
    ],
  },
  {
    id: 'articles',
    order: 7,
    cefr: 'A1',
    category: 'basics',
    title: 'Articles (a, an, the)',
    urduTitle: 'A, An, aur The ka Sahi Istemal',
    romanUrduExplanation:
      'Urdu mein "a/an/the" jaisa koi lazmi lafz nahi hota, isliye hum aksar inhein chhor dete hain! "a" aur "an" kisi ek aam cheez (singular countable) ke liye lagte hain. Faisla letter se nahi balkay AWAAZ (sound) se hota hai: vowel sound = "an", consonant sound = "a". "The" kisi khaas (specific) ya pehle se maloom cheez ke liye lagta hai.',
    researchTip:
      'Trick yaad rakhen: "an" letter dekh kar nahi, AWAAZ sun kar lagayen! "Hour" ka H silent hai (awaaz "aao-ar" = vowel) isliye "an hour". "University" ki awaaz "YOO" (consonant) hai isliye "a university".',
    formulas: {
      affirmative: 'a + consonant sound (a book, a university, a car)',
      negative: 'an + vowel sound (an apple, an hour, an honest man)',
      question: 'the + specific/unique thing (the sun, the door, the boss)',
    },
    examples: [
      { en: 'I need a pen to write.', ur: 'Mujhe likhne ke liye ek pen chahiye. (Koi bhi pen)' },
      { en: 'Please wait for an hour.', ur: 'Baraye meherbani ek ghanta intezar karen. (H silent → an)' },
      { en: 'She studies at a university.', ur: 'Woh ek university mein parhti hai. ("Yoo" sound → a)' },
      { en: 'Please close the door.', ur: 'Baraye meherbani darwaza band karen. (Khaas darwaza)' },
      { en: 'I love music. (No "the" for general things!)', ur: 'Mujhe music pasand hai. (Aam cheezon se pehle "the" nahi)' },
    ],
    commonMistakes: [
      {
        wrong: 'He is teacher. (Article missing!)',
        right: 'He is a teacher.',
        whyUr: 'Pesha (job/profession) batate waqt hamesha "a" ya "an" lagana zaroori hota hai.',
      },
      {
        wrong: 'It takes a hour. / She is a honest girl.',
        right: 'It takes an hour. / She is an honest girl.',
        whyUr: 'Dono alfaaz mein H silent hai aur awaaz vowel se shuru hoti hai, isliye "an" lagta hai.',
      },
    ],
    summaryPoints: [
      'A/An = sirf singular countable noun ke liye (awaaz dekhein, spelling nahi).',
      'An hour, an honest person, an umbrella (vowel sound) | A university, a euro ("y" sound).',
      'Job/profession se pehle hamesha a/an (a doctor, an engineer).',
      'The = jab sunne wale ko bhi pata ho konsi khaas cheez hai (the sky, the kitchen).',
    ],
    quiz: [
      {
        question: 'My brother is ___ honest man.',
        options: ['a', 'an', 'the', 'no article'],
        answerIndex: 1,
        explanationUr: '"Honest" mein H silent hai, awaaz "o/a" (vowel) se shuru hoti hai isliye "an" aayega.',
      },
      {
        question: 'She wants to buy ___ umbrella.',
        options: ['a', 'an', 'the', 'no article'],
        answerIndex: 1,
        explanationUr: '"Umbrella" vowel sound "uh" se shuru hota hai → an umbrella.',
      },
      {
        question: 'Sahi jumla chunein:',
        options: ['I am engineer.', 'I am a engineer.', 'I am an engineer.', 'I am the engineer.'],
        answerIndex: 2,
        explanationUr: 'Profession se pehle article zaroori hai aur "engineer" vowel sound se shuru hota hai.',
      },
    ],
  },
  {
    id: 'prepositions',
    order: 8,
    cefr: 'A1',
    category: 'basics',
    title: 'Prepositions (in, on, at, to, for)',
    urduTitle: 'Harf-e-Jaar — Waqt aur Jagah ke Lafz',
    romanUrduExplanation:
      'Prepositions batate hain ke koi cheez kab (time) ya kahan (place) hai. Sabse aasan pyramid rule yaad rakhen: IN (bada waqt/jagah: saal, mahina, shehar, kamra), ON (din/date/satah: Monday, 5 May, table), AT (exact time/chhoti jagah: 7:00 PM, bus stop, home).',
    researchTip:
      'Urdu mein hum "se shaadi" ya "ke bare mein baat" soch kar ghalti se "married with" ya "discuss about" bolte hain! English mein sahi jori yaad rakhen: married TO, discuss (no about!), wait FOR, listen TO.',
    formulas: {
      affirmative: 'TIME: IN (2026, June, morning) → ON (Monday, May 5) → AT (8 PM, night)',
      negative: 'PLACE: IN (room, Karachi, car) → ON (table, bus, road) → AT (door, school, home)',
      question: 'COMMON PAIRS: listen TO, wait FOR, good AT, married TO, depend ON',
    },
    examples: [
      { en: 'I wake up at 6 AM.', ur: 'Main subah 6 baje uthta hoon. (Exact time = at)' },
      { en: 'The meeting is on Monday.', ur: 'Meeting Peer ko hai. (Din = on)' },
      { en: 'She was born in July.', ur: 'Woh July mein paida hui. (Mahina = in)' },
      { en: 'I am waiting for the bus.', ur: 'Main bus ka intezar kar raha hoon. (wait for)' },
      { en: 'Let us discuss this plan.', ur: 'Aayen is plan par baat karen. ("discuss about" ghalat hai)' },
    ],
    commonMistakes: [
      {
        wrong: 'We will discuss about the problem.',
        right: 'We will discuss the problem.',
        whyUr: '"Discuss" ke andar hi "about" ka matlab shamil hai, isliye dobara about nahi lagate.',
      },
      {
        wrong: 'She is married with a doctor.',
        right: 'She is married to a doctor.',
        whyUr: 'Urdu "ke saath shaadi" ka tarjuma na karen — English mein hamesha "married to" hota hai.',
      },
    ],
    summaryPoints: [
      'IN = saal/mahina/shehar/band jagah. ON = din/date/surface. AT = exact ghari ka waqt/point.',
      'Listen TO music, wait FOR me, good AT English, depend ON you.',
      'Discuss, answer, aur order ke baad "about/for" nahi lagate.',
    ],
    quiz: [
      {
        question: 'My class starts ___ 9:30 AM.',
        options: ['in', 'on', 'at', 'to'],
        answerIndex: 2,
        explanationUr: 'Ghari ke exact time se pehle hamesha "at" lagta hai.',
      },
      {
        question: 'I will see you ___ Friday.',
        options: ['in', 'on', 'at', 'for'],
        answerIndex: 1,
        explanationUr: 'Hafte ke dinon (Monday–Sunday) se pehle "on" aata hai.',
      },
      {
        question: 'Sahi jumla chunein:',
        options: [
          'He is good in English.',
          'He is good at English.',
          'He is good on English.',
          'He is good with English.',
        ],
        answerIndex: 1,
        explanationUr: 'Kisi skill mein maharat batane ke liye "good at" use hota hai.',
      },
    ],
  },
  {
    id: 'conjunctions',
    order: 9,
    cefr: 'A2',
    category: 'basics',
    title: 'Conjunctions (Linking Words)',
    urduTitle: 'Jumlon ko Jorne wale Alfaaz',
    romanUrduExplanation:
      'Conjunctions do chhote jumlon ko jod kar aap ki English ko natural aur fluent banate hain: and (aur), but (lekin), because (kyunki), so (isliye), although (halaanke), if (agar), while (jabke / ke dauran).',
    researchTip:
      'Pakistan/India ke learners aksar "Although... but..." ek saath bol dete hain (halaanke... lekin...). English mein ya to "Although" lagayen YA "but" — dono kabhi ek saath nahi aate!',
    formulas: {
      affirmative: 'Reason: Clause + because + reason  |  Result: Reason + so + result',
      negative: 'Contrast: Although + A, B  (NO "but" inside!)',
      question: 'Condition: If + present simple, will + V1',
    },
    examples: [
      { en: 'I am tired, so I will sleep early.', ur: 'Main thaka hoon, isliye jaldi so jaunga.' },
      { en: 'I stayed home because it was raining.', ur: 'Main ghar par ruka kyunki baarish ho rahi thi.' },
      { en: 'Although he is rich, he is humble.', ur: 'Halaanke woh ameer hai, woh aajiz hai. (No "but"!)' },
      { en: 'Call me if you need any help.', ur: 'Mujhe call karna agar madad chahiye ho.' },
      { en: 'I drink tea while I read the news.', ur: 'Main khabrein parhte waqt chai peeta hoon.' },
    ],
    commonMistakes: [
      {
        wrong: 'Although it rained, but we played.',
        right: 'Although it rained, we played.',
        whyUr: '"Although" aur "but" ek hi jumle mein saath nahi lag sakte.',
      },
      {
        wrong: 'Because I was sick, so I did not go.',
        right: 'Because I was sick, I did not go.',
        whyUr: '"Because" aur "so" bhi ek saath nahi aate — dono mein se sirf ek chunein.',
      },
    ],
    summaryPoints: [
      'and = aur | but = lekin | or = ya.',
      'because = wajah (kyunki) | so = nateeja (isliye).',
      'Ek jumle mein "although + but" ya "because + so" saath kabhi na lagayen.',
    ],
    quiz: [
      {
        question: 'I studied hard, ___ I passed the test.',
        options: ['because', 'but', 'so', 'although'],
        answerIndex: 2,
        explanationUr: 'Nateeja (result) batane ke liye "so" (isliye) use hota hai.',
      },
      {
        question: 'Sahi jumla chunein:',
        options: [
          'Although she was tired, but she finished her work.',
          'Although she was tired, she finished her work.',
          'Because she was tired, so she slept.',
          'Although she tired, but worked.',
        ],
        answerIndex: 1,
        explanationUr: '"Although" ke saath "but" nahi lagta.',
      },
      {
        question: 'We took a taxi ___ we were late.',
        options: ['so', 'because', 'or', 'although'],
        answerIndex: 1,
        explanationUr: 'Wajah (reason) batane ke liye "because" (kyunki) sahi hai.',
      },
    ],
  },

  // ===================== ALL 12 TENSES =====================
  {
    id: 'present-simple',
    order: 10,
    cefr: 'A1',
    category: 'tenses',
    title: 'Present Simple Tense',
    urduTitle: 'Rozmarra ki Aadatein aur Haqeeqat (Ta hai / Ti hai)',
    romanUrduExplanation:
      'Yeh sabse zyada istemal hone wala tense hai! Isay hum roz ki aadaton (habits), routine, pasand/napasand, aur hamesha sach rehne wali baaton ke liye use karte hain. Urdu mein aakhir mein "ta hai, ti hai, te hain" aata hai. Yaad rakhen: He/She/It ke saath verb mein "-s/-es" lagta hai!',
    researchTip:
      'Bahut se learners "Do/Does" aur "-s" ko saath laga dete hain (e.g. "Does she likes?"). Jab "does/doesn\'t" aa jaye to verb se "-s" hata dein — kyunke "-s" pehle hi "does" mein chala gaya!',
    formulas: {
      affirmative: 'I/You/We/They + V1  |  He/She/It + V1(+s/es)',
      negative: 'I/You/We/They + do not (don\'t) + V1  |  He/She/It + does not (doesn\'t) + V1',
      question: 'Do + I/you/we/they + V1?  |  Does + he/she/it + V1?',
    },
    examples: [
      { en: 'I wake up at 7 AM every day.', ur: 'Main roz subah 7 baje uthta hoon.' },
      { en: 'She works in an office.', ur: 'Woh ek office mein kaam karti hai.' },
      { en: 'We don\'t eat fast food often.', ur: 'Hum aksar fast food nahi khate.' },
      { en: 'He doesn\'t drink coffee.', ur: 'Woh coffee nahi peeta. (drink, NOT drinks)' },
      { en: 'Do you speak Urdu?', ur: 'Kya aap Urdu bolte hain?' },
    ],
    commonMistakes: [
      {
        wrong: 'She work in a school.',
        right: 'She works in a school.',
        whyUr: 'He/She/It ke saath affirmative jumle mein "-s" lagana zaroori hai.',
      },
      {
        wrong: 'Does he knows your name?',
        right: 'Does he know your name?',
        whyUr: 'Jab "does" aa jaye to verb apni asli form (V1 = know) mein rehta hai.',
      },
    ],
    summaryPoints: [
      'Aadat, daily routine, aur facts ke liye Present Simple use karen.',
      'He/She/It → verb ke saath -s/-es (goes, eats, works).',
      'Negative/Question mein do/does + V1 (no -s on verb).',
    ],
    quiz: [
      {
        question: 'My father ___ tea every morning.',
        options: ['drink', 'drinks', 'drinking', 'drank'],
        answerIndex: 1,
        explanationUr: 'My father = He (singular), isliye Present Simple mein "drinks" aayega.',
      },
      {
        question: 'She ___ not like spicy food.',
        options: ['do', 'does', 'is', 'has'],
        answerIndex: 1,
        explanationUr: 'He/She/It ke saath negative mein "does not" lagta hai.',
      },
      {
        question: '___ you live in Lahore?',
        options: ['Is', 'Are', 'Do', 'Does'],
        answerIndex: 2,
        explanationUr: 'You ke saath action verb (live) ka sawal "Do" se banta hai.',
      },
    ],
  },
  {
    id: 'present-continuous',
    order: 11,
    cefr: 'A1',
    category: 'tenses',
    title: 'Present Continuous Tense',
    urduTitle: 'Jo Kaam Abhi Ho Raha Hai (Raha hai / Rahi hai)',
    romanUrduExplanation:
      'Jo kaam isi waqt (right now) ya aaj kal chal raha ho, uske liye Present Continuous use hota hai. Urdu mein "raha hai, rahi hai, rahe hain" aata hai. Formula bohat aasan hai: is/am/are + verb-ing.',
    researchTip:
      'Kuch "Stative Verbs" (ehsaas, soch ya malkiyat wale verbs) ke saath "-ing" NAHI lagta! Jaise know, like, love, want, need, understand, believe. "I am knowing" nahi balkay "I know" bolein.',
    formulas: {
      affirmative: 'Subject + am/is/are + V1-ing + Object',
      negative: 'Subject + am/is/are + not + V1-ing + Object',
      question: 'Am/Is/Are + Subject + V1-ing + Object?',
    },
    examples: [
      { en: 'I am learning English right now.', ur: 'Main is waqt English seekh raha hoon.' },
      { en: 'She is cooking dinner.', ur: 'Woh raat ka khana bana rahi hai.' },
      { en: 'They are playing outside.', ur: 'Woh bahar khel rahe hain.' },
      { en: 'I am not watching TV.', ur: 'Main TV nahi dekh raha hoon.' },
      { en: 'Are you coming with us?', ur: 'Kya aap hamare saath aa rahe hain?' },
    ],
    commonMistakes: [
      {
        wrong: 'I am knowing the truth.',
        right: 'I know the truth.',
        whyUr: 'Know, want, like, understand stative verbs hain — inke saath "-ing" nahi lagta.',
      },
      {
        wrong: 'She is go to market.',
        right: 'She is going to the market.',
        whyUr: 'Is/am/are ke baad continuous action mein verb ke saath "-ing" laazmi hai.',
      },
    ],
    summaryPoints: [
      'I → am, He/She/It → is, You/We/They → are (+ V-ing).',
      'Abhi ho rahe kaam ke liye (now, at the moment, today).',
      'Stative verbs (know, want, love, understand, need) ke saath -ing na lagayen.',
    ],
    quiz: [
      {
        question: 'Listen! The baby ___.',
        options: ['cry', 'cries', 'is crying', 'crying'],
        answerIndex: 2,
        explanationUr: 'Baat karte waqt kaam ho raha hai, isliye "is crying" sahi hai.',
      },
      {
        question: 'Sahi jumla chunein:',
        options: [
          'I am understanding this lesson.',
          'I understand this lesson.',
          'I understanding this lesson.',
          'I am understand this lesson.',
        ],
        answerIndex: 1,
        explanationUr: '"Understand" stative verb hai, isay Present Simple mein bolte hain.',
      },
      {
        question: 'What ___ you doing right now?',
        options: ['is', 'do', 'are', 'am'],
        answerIndex: 2,
        explanationUr: '"You" ke saath continuous question mein "are" lagta hai.',
      },
    ],
  },
  {
    id: 'past-simple',
    order: 12,
    cefr: 'A1',
    category: 'tenses',
    title: 'Past Simple Tense',
    urduTitle: 'Guzra Hua Kal / Khatam Kaam (Kiya / Gaya / Aaya)',
    romanUrduExplanation:
      'Jo kaam maazi (past) mein shuru hua aur khatam bhi ho gaya (yesterday, last week, 2 days ago), uske liye Past Simple use hota hai. Affirmative mein V2 (2nd form) lagta hai. Lekin Negative aur Question mein "did" aata hai — aur "did" ke saath hamesha V1 (1st form) aata hai!',
    researchTip:
      'Urdu speakers ki #1 Past Simple ghalti: "I didn\'t went" ya "Did you saw?"! Yaad rakhen: "DID" ne pehle hi past ka bojh utha liya hai, isliye dobara V2 nahi lagate!',
    formulas: {
      affirmative: 'Subject + V2 (past form) + Object',
      negative: 'Subject + did not (didn\'t) + V1 + Object',
      question: 'Did + Subject + V1 + Object?',
    },
    examples: [
      { en: 'I visited my uncle yesterday.', ur: 'Main kal apne chacha se milne gaya.' },
      { en: 'She bought a new phone last week.', ur: 'Us ne pichhle hafte naya phone khareeda.' },
      { en: 'We didn\'t go to the party.', ur: 'Hum party mein nahi gaye. (go, NOT went!)' },
      { en: 'Did you sleep well last night?', ur: 'Kya aap kal raat achhi neend soye?' },
      { en: 'He finished his work an hour ago.', ur: 'Us ne ek ghanta pehle apna kaam khatam kiya.' },
    ],
    commonMistakes: [
      {
        wrong: 'I didn\'t went to office yesterday.',
        right: 'I didn\'t go to the office yesterday.',
        whyUr: 'Didn\'t ke baad hamesha V1 (go) aata hai, V2 (went) nahi.',
      },
      {
        wrong: 'Did she called you?',
        right: 'Did she call you?',
        whyUr: 'Did ke saath verb ki 1st form (call) istemal hoti hai.',
      },
    ],
    summaryPoints: [
      'Khatam shuda past action (yesterday, last night, ago).',
      'Positive: Subject + V2 (ate, went, watched).',
      'Negative/Question: did / didn\'t + V1 (NO V2 with did!).',
    ],
    quiz: [
      {
        question: 'I ___ a movie last night.',
        options: ['watch', 'watched', 'watching', 'have watch'],
        answerIndex: 1,
        explanationUr: '"Last night" khatam past time hai, isliye V2 "watched" aayega.',
      },
      {
        question: 'They didn\'t ___ the message.',
        options: ['saw', 'seen', 'see', 'seeing'],
        answerIndex: 2,
        explanationUr: 'Didn\'t ke baad hamesha V1 (see) lagta hai.',
      },
      {
        question: '___ you finish your homework?',
        options: ['Do', 'Did', 'Were', 'Have'],
        answerIndex: 1,
        explanationUr: 'Action verb (finish) ke past sawal ke liye "Did" use hota hai.',
      },
    ],
  },
  {
    id: 'past-continuous',
    order: 13,
    cefr: 'A2',
    category: 'tenses',
    title: 'Past Continuous Tense',
    urduTitle: 'Maazi mein Chalta Hua Kaam (Raha tha / Rahi thi)',
    romanUrduExplanation:
      'Jab hum batayen ke guzre hue kisi khaas waqt par koi kaam jaari tha (raha tha, rahi thi, rahe the), ya jab koi ek kaam ho raha tha aur darmiyan mein doosra chhota kaam hua, to Past Continuous use hota hai.',
    researchTip:
      'Storytelling mein "when" (Past Simple) aur "while" (Past Continuous) ki jori bohat kaam aati hai: "I was sleeping WHEN the phone rang."',
    formulas: {
      affirmative: 'I/He/She/It + was + V-ing  |  You/We/They + were + V-ing',
      negative: 'Subject + was/were + not + V-ing',
      question: 'Was/Were + Subject + V-ing?',
    },
    examples: [
      { en: 'I was studying at 9 PM last night.', ur: 'Main kal raat 9 baje parh raha tha.' },
      { en: 'They were playing cricket when it rained.', ur: 'Woh cricket khel rahe the jab baarish shuru hui.' },
      { en: 'She wasn\'t listening to the news.', ur: 'Woh khabrein nahi sun rahi thi.' },
      { en: 'Were you driving when I called?', ur: 'Kya aap drive kar rahe the jab maine call ki?' },
      { en: 'We were having dinner together.', ur: 'Hum mil kar raat ka khana kha rahe the.' },
    ],
    commonMistakes: [
      {
        wrong: 'They was watching a match.',
        right: 'They were watching a match.',
        whyUr: 'You, We, They ke saath "were" lagta hai; "was" sirf I/He/She/It ke liye hai.',
      },
      {
        wrong: 'I was read a book when he came.',
        right: 'I was reading a book when he came.',
        whyUr: 'Was/were ke baad action continuous mein ho to "-ing" lagana zaroori hai.',
      },
    ],
    summaryPoints: [
      'I/He/She/It → was + V-ing | You/We/They → were + V-ing.',
      'Maazi ke kisi khaas waqt par jaari kaam.',
      'Lamba kaam (was/were + ing) + bech mein chhota kaam (when + V2).',
    ],
    quiz: [
      {
        question: 'I ___ dinner when you arrived.',
        options: ['cooked', 'was cooking', 'were cooking', 'am cooking'],
        answerIndex: 1,
        explanationUr: 'I ke saath jaari past action ke liye "was cooking" lagta hai.',
      },
      {
        question: 'What ___ they doing at 5 PM yesterday?',
        options: ['was', 'did', 'were', 'are'],
        answerIndex: 2,
        explanationUr: '"They" ke saath "were" istemal hota hai.',
      },
      {
        question: 'It was raining ___ I left home.',
        options: ['when', 'during', 'was', 'since'],
        answerIndex: 0,
        explanationUr: 'Chhote interrupted past action (I left) ko "when" se jodte hain.',
      },
    ],
  },
  {
    id: 'future-simple',
    order: 14,
    cefr: 'A2',
    category: 'tenses',
    title: 'Future Simple (will & going to)',
    urduTitle: 'Aane Wala Waqt (Ga / Ge / Gi)',
    romanUrduExplanation:
      'Future ke liye English mein do mashhoor tareeqe hain: (1) "will + V1" — jab aap foran koi faisla (instant decision), waada (promise), ya andaza (prediction) batayen. (2) "is/am/are + going to + V1" — jab aap ne pehle se plan bana liya ho.',
    researchTip:
      'Bolne mein "will" aksar shorten ho kar "\'ll" ban jata hai (I\'ll, she\'ll, we\'ll) aur "will not" ban jata hai "won\'t" (pronunciation: woh-nt — want se alag!).',
    formulas: {
      affirmative: 'Subject + will + V1  |  OR  Subject + is/am/are + going to + V1',
      negative: 'Subject + will not (won\'t) + V1',
      question: 'Will + Subject + V1?  |  Are you going to + V1?',
    },
    examples: [
      { en: 'I will call you tonight.', ur: 'Main aaj raat aap ko call karunga. (Promise)' },
      { en: 'It\'s hot — I\'ll open the window.', ur: 'Garmi hai — main khirki khol deta hoon. (Instant decision)' },
      { en: 'I am going to start a gym next month.', ur: 'Main agle mahine gym shuru karne wala hoon. (Pehle ka plan)' },
      { en: 'She won\'t forget your birthday.', ur: 'Woh aap ki salgirah nahi bhoolegi.' },
      { en: 'Will you help me with this?', ur: 'Kya aap is mein meri madad karenge?' },
    ],
    commonMistakes: [
      {
        wrong: 'I will to go to Karachi tomorrow.',
        right: 'I will go to Karachi tomorrow.',
        whyUr: 'Will ke baad kabhi "to" nahi lagta — seedha V1 (go) aata hai.',
      },
      {
        wrong: 'He will comes tomorrow.',
        right: 'He will come tomorrow.',
        whyUr: 'Will ke baad He/She/It hone par bhi verb mein "-s" nahi lagta.',
      },
    ],
    summaryPoints: [
      'Will = fori faisla, waada, ya offer. Going to = pehle se socha hua plan.',
      'Will ke baad hamesha simple V1 (no "to", no "-s", no "-ing").',
      'Will not = won\'t (pronounce: "wohnt").',
    ],
    quiz: [
      {
        question: 'The phone is ringing! I ___ answer it.',
        options: ['will', 'am going', 'will to', 'was'],
        answerIndex: 0,
        explanationUr: 'Foran liye gaye faisle (instant decision) ke liye "will" use hota hai.',
      },
      {
        question: 'She ___ visit her parents next weekend.',
        options: ['will to', 'will visits', 'will', 'wills'],
        answerIndex: 2,
        explanationUr: '"Will" ke baad seedha V1 (visit) lagta hai.',
      },
      {
        question: '"Will not" ki short form (contraction) kya hai?',
        options: ['willn\'t', 'won\'t', 'want', 'wouldn\'t'],
        answerIndex: 1,
        explanationUr: 'Will not ki sahi contraction "won\'t" hoti hai.',
      },
    ],
  },
  {
    id: 'future-continuous',
    order: 15,
    cefr: 'A2',
    category: 'tenses',
    title: 'Future Continuous Tense',
    urduTitle: 'Mustaqbil mein Chalta Hua Kaam (Raha hoga)',
    romanUrduExplanation:
      'Jab aap batana chahein ke kal ya mustaqbil ke kisi khaas waqt par koi kaam jaari (in progress) hoga — Urdu mein "raha hoga, rahi hogi, rahe honge" — to Future Continuous use hota hai.',
    researchTip:
      'Polite sawal poochne ke liye bhi native speakers yeh tense use karte hain: "Will you be coming to the meeting?" yeh "Will you come?" se zyada naram lagta hai.',
    formulas: {
      affirmative: 'Subject + will be + V1-ing + Object',
      negative: 'Subject + will not (won\'t) be + V1-ing',
      question: 'Will + Subject + be + V1-ing?',
    },
    examples: [
      { en: 'At 8 PM tonight, I will be having dinner.', ur: 'Aaj raat 8 baje main dinner kar raha hounga.' },
      { en: 'This time tomorrow, she will be flying to Dubai.', ur: 'Kal is waqt woh Dubai ke liye flight mein hogi.' },
      { en: 'They won\'t be working on Sunday.', ur: 'Woh Itwar ko kaam nahi kar rahe honge.' },
      { en: 'Will you be staying here for long?', ur: 'Kya aap yahan zyada der rukenge?' },
      { en: 'Don\'t call at 10; I will be sleeping.', ur: '10 baje call na karna; main so raha hounga.' },
    ],
    commonMistakes: [
      {
        wrong: 'I will sleeping at 11 PM.',
        right: 'I will be sleeping at 11 PM.',
        whyUr: 'Continuous meaning ke liye "will" aur "V-ing" ke darmiyan "be" laazmi hai.',
      },
      {
        wrong: 'She will be go to office.',
        right: 'She will be going to the office.',
        whyUr: '"Will be" ke baad hamesha V-ing form lagti hai.',
      },
    ],
    summaryPoints: [
      'Formula: Subject + will be + V-ing.',
      'Future ke kisi fixed time par chalta hua kaam (e.g. tomorrow at 9 AM).',
      '"Will be" mein se "be" kabhi skip na karen.',
    ],
    quiz: [
      {
        question: 'Tomorrow at 10 AM, I ___ giving my exam.',
        options: ['will', 'will be', 'am be', 'will being'],
        answerIndex: 1,
        explanationUr: 'Future mein kisi waqt par jaari kaam ke liye "will be + V-ing" aata hai.',
      },
      {
        question: 'She will be ___ us at the airport.',
        options: ['meet', 'met', 'meeting', 'meets'],
        answerIndex: 2,
        explanationUr: '"Will be" ke baad verb mein "-ing" lagta hai.',
      },
      {
        question: 'Negative mein "will be" kya banta hai?',
        options: ['will not be', 'will be not', 'don\'t will be', 'not will be'],
        answerIndex: 0,
        explanationUr: 'Negative mein "not" hamesha pehle helping verb (will) ke foran baad aata hai.',
      },
    ],
  },
  {
    id: 'present-perfect',
    order: 16,
    cefr: 'A2',
    category: 'tenses',
    title: 'Present Perfect Tense',
    urduTitle: 'Jo Kaam Ho Chuka Hai (Chuka hai / Liya hai)',
    romanUrduExplanation:
      'Present Perfect past aur present ke darmiyan pul (bridge) hai. Jab koi kaam abhi khatam hua ho, ya zindagi ka tajurba (experience) ho, ya uska asar abhi maujood ho — aur waqt fix na ho — tab has/have + V3 lagta hai.',
    researchTip:
      'Sabse ahem farq: agar specific past time (yesterday, last year, in 2020) batayen to Present Perfect GHALAT hai — wahan Past Simple lagayen! ("I saw him yesterday", NOT "I have seen him yesterday".)',
    formulas: {
      affirmative: 'I/You/We/They + have + V3  |  He/She/It + has + V3',
      negative: 'Subject + have/has + not + V3',
      question: 'Have/Has + Subject + V3?',
    },
    examples: [
      { en: 'I have finished my work.', ur: 'Main apna kaam khatam kar chuka hoon / kar liya hai.' },
      { en: 'She has never visited Lahore.', ur: 'Woh kabhi Lahore nahi gayi hai. (Life experience)' },
      { en: 'Have you eaten lunch yet?', ur: 'Kya aap ne abhi tak dopahar ka khana khaya hai?' },
      { en: 'I have already sent the email.', ur: 'Maine pehle hi email bhej diya hai.' },
      { en: 'They have lived here since 2020.', ur: 'Woh 2020 se yahan reh rahe hain. (since = starting point)' },
    ],
    commonMistakes: [
      {
        wrong: 'I have seen him yesterday.',
        right: 'I saw him yesterday.',
        whyUr: 'Jab "yesterday / last week / ago" jaisa khatam waqt aa jaye to Past Simple lagta hai.',
      },
      {
        wrong: 'She have completed the task.',
        right: 'She has completed the task.',
        whyUr: 'He/She/It ke saath "has" aata hai, "have" nahi.',
      },
    ],
    summaryPoints: [
      'I/You/We/They → have + V3 | He/She/It → has + V3.',
      'Time unknown/recent result/experience ke liye use karen (ever, never, already, yet, just).',
      'Since = shuru ka waqt (since Monday, since 2021) | For = muddat (for 2 hours, for 3 years).',
    ],
    quiz: [
      {
        question: '___ you ever tried sushi?',
        options: ['Did', 'Do', 'Have', 'Has'],
        answerIndex: 2,
        explanationUr: 'Zindagi ke tajurbe (ever) ke liye "Have you ever + V3" use hota hai.',
      },
      {
        question: 'She ___ already left the office.',
        options: ['have', 'has', 'is', 'did'],
        answerIndex: 1,
        explanationUr: '"She" ke saath "has + V3 (left)" aata hai.',
      },
      {
        question: 'Sahi jumla chunein:',
        options: [
          'I have met him yesterday.',
          'I met him yesterday.',
          'I have meet him yesterday.',
          'I has met him yesterday.',
        ],
        answerIndex: 1,
        explanationUr: '"Yesterday" fixed past time hai isliye Past Simple (met) lagta hai.',
      },
    ],
  },
  {
    id: 'present-perfect-continuous',
    order: 17,
    cefr: 'B1',
    category: 'tenses',
    title: 'Present Perfect Continuous',
    urduTitle: 'Waqt se Chalta Hua Kaam (2 ghante se raha hai)',
    romanUrduExplanation:
      'Jab koi kaam past mein shuru hua aur ABHI TAK jaari hai — aur aap muddat (for) ya shuruaati waqt (since) batana chahte hon — tab "has/have been + V-ing" use hota hai.',
    researchTip:
      'Urdu-to-English ki sabse famous ghalti: "I am living here since 2019." ya "It is raining from 2 hours."! Yaad rakhen: jaise hi SINCE ya FOR aaye, "is/am/are" chhor kar "has/have been + V-ing" lagayen!',
    formulas: {
      affirmative: 'Subject + have/has + been + V1-ing + since/for',
      negative: 'Subject + have/has + not been + V1-ing + since/for',
      question: 'Have/Has + Subject + been + V1-ing?',
    },
    examples: [
      { en: 'I have been studying English for two months.', ur: 'Main do mahine se English seekh raha hoon.' },
      { en: 'It has been raining since morning.', ur: 'Subah se baarish ho rahi hai.' },
      { en: 'She has been waiting for you since 3 PM.', ur: 'Woh 3 baje se aap ka intezar kar rahi hai.' },
      { en: 'How long have you been working here?', ur: 'Aap kitne arse se yahan kaam kar rahe hain?' },
      { en: 'They haven\'t been sleeping well lately.', ur: 'Woh aaj kal theek se nahi so rahe hain.' },
    ],
    commonMistakes: [
      {
        wrong: 'I am studying since 2 hours.',
        right: 'I have been studying for 2 hours.',
        whyUr: 'Do ghaltiyan: (1) since ke bajaye "for" (muddat), (2) am ke bajaye "have been".',
      },
      {
        wrong: 'He has been working from Monday.',
        right: 'He has been working since Monday.',
        whyUr: 'Point of time (Monday, 9 AM, 2020) ke liye "from" nahi "since" lagta hai.',
      },
    ],
    summaryPoints: [
      'Past mein shuru + abhi tak jaari + duration = have/has been + V-ing.',
      'FOR = muddat (2 hours, 5 days, 3 years).',
      'SINCE = start point (morning, Monday, 2020, 6 PM).',
    ],
    quiz: [
      {
        question: 'I have been learning English ___ six months.',
        options: ['since', 'for', 'from', 'in'],
        answerIndex: 1,
        explanationUr: '"Six months" ek muddat (duration) hai, isliye "for" aayega.',
      },
      {
        question: 'Sahi jumla chunein:',
        options: [
          'She is working here since 2022.',
          'She has been working here since 2022.',
          'She worked here since 2022.',
          'She has working here since 2022.',
        ],
        answerIndex: 1,
        explanationUr: '"Since 2022" ke saath Present Perfect Continuous (has been working) sahi hai.',
      },
      {
        question: 'It has been snowing ___ yesterday.',
        options: ['for', 'from', 'since', 'by'],
        answerIndex: 2,
        explanationUr: '"Yesterday" shuru hone ka point hai, isliye "since" use hota hai.',
      },
    ],
  },
  {
    id: 'past-perfect',
    order: 18,
    cefr: 'B1',
    category: 'tenses',
    title: 'Past Perfect Tense',
    urduTitle: 'Past se Pehle ka Kaam (Chuka tha / Chuki thi)',
    romanUrduExplanation:
      'Jab maazi (past) mein DO kaam hue hon aur aap batana chahein ke konsa kaam PEHLE khatam ho chuka tha, to pehle wale kaam ke liye Past Perfect (had + V3) aur baad wale ke liye Past Simple (V2) lagta hai.',
    researchTip:
      'Simple yaad rakhen: Past Perfect hamesha "past ka past" hai. Jaise: "Station pohanchne se pehle train chhoot chuki thi" → Train pehle gayi (had left), main baad mein pohancha (reached).',
    formulas: {
      affirmative: 'Subject + had + V3  (before + Subject + V2)',
      negative: 'Subject + had not (hadn\'t) + V3',
      question: 'Had + Subject + V3?',
    },
    examples: [
      { en: 'The train had left before we reached the station.', ur: 'Hamare station pohanchne se pehle train ja chuki thi.' },
      { en: 'She had already eaten when I arrived.', ur: 'Mere pohanchne tak woh pehle hi kha chuki thi.' },
      { en: 'I hadn\'t seen that movie before.', ur: 'Maine woh film pehle kabhi nahi dekhi thi.' },
      { en: 'Had you finished the report before the meeting?', ur: 'Kya meeting se pehle aap report khatam kar chuke the?' },
      { en: 'He was happy because he had passed.', ur: 'Woh khush tha kyunki woh pass ho chuka tha.' },
    ],
    commonMistakes: [
      {
        wrong: 'The train left before I had reached.',
        right: 'The train had left before I reached.',
        whyUr: 'Jo kaam PEHLE hua (train ka jana), usay "had + V3" mein rakhte hain.',
      },
      {
        wrong: 'I had went home.',
        right: 'I had gone home.',
        whyUr: '"Had" ke baad hamesha V3 (gone) aata hai, V2 (went) nahi.',
      },
    ],
    summaryPoints: [
      'Sab subjects (I, He, She, They) ke saath sirf "had + V3".',
      'Pehla past kaam = had + V3 | Doosra past kaam = V2.',
      'Chote single past kaam ke liye simple Past (V2) hi kaafi hota hai.',
    ],
    quiz: [
      {
        question: 'When I got home, my family ___ already eaten.',
        options: ['have', 'has', 'had', 'was'],
        answerIndex: 2,
        explanationUr: 'Khana ghar pohanchne se pehle khatam hua, isliye "had already eaten".',
      },
      {
        question: 'She had ___ the letter before noon.',
        options: ['write', 'wrote', 'written', 'writing'],
        answerIndex: 2,
        explanationUr: '"Had" ke baad hamesha V3 (written) lagta hai.',
      },
      {
        question: 'Sahi jori chunein:',
        options: [
          'By the time we arrived, the show had started.',
          'By the time we had arrived, the show started.',
          'By the time we arrive, the show had start.',
          'By the time we arrived, the show have started.',
        ],
        answerIndex: 0,
        explanationUr: 'Show pehle shuru hua (had started), hum baad mein pohanche (arrived).',
      },
    ],
  },
  {
    id: 'past-perfect-continuous',
    order: 19,
    cefr: 'B1',
    category: 'tenses',
    title: 'Past Perfect Continuous',
    urduTitle: 'Maazi mein Muddat se Jaari Kaam (2 ghante se raha tha)',
    romanUrduExplanation:
      'Jab maazi mein koi kaam kisi doosre past waqia se pehle kuch arse se lagatar chal raha tha, tab "had been + V-ing" use hota hai. Yeh Present Perfect Continuous ka past version hai.',
    researchTip:
      'Is tense mein hamesha "duration" (for 2 hours) ya "nateeja" (he was tired because...) nazar aata hai.',
    formulas: {
      affirmative: 'Subject + had been + V1-ing + for/since',
      negative: 'Subject + had not been + V1-ing',
      question: 'Had + Subject + been + V1-ing?',
    },
    examples: [
      { en: 'He was tired because he had been running for an hour.', ur: 'Woh thaka hua tha kyunki woh ek ghante se daur raha tha.' },
      { en: 'We had been waiting for 40 minutes before the bus came.', ur: 'Bus aane se pehle hum 40 minute se intezar kar rahe the.' },
      { en: 'She had been living there since 2015.', ur: 'Woh 2015 se wahan reh rahi thi.' },
      { en: 'Had it been raining all night?', ur: 'Kya saari raat baarish ho rahi thi?' },
      { en: 'They hadn\'t been practicing enough.', ur: 'Woh kaafi practice nahi kar rahe the.' },
    ],
    commonMistakes: [
      {
        wrong: 'I was waiting for 2 hours when he arrived.',
        right: 'I had been waiting for 2 hours when he arrived.',
        whyUr: 'Past mein duration ("for 2 hours") dikhane ke liye "had been + V-ing" behtar aur accurate hai.',
      },
    ],
    summaryPoints: [
      'Sab subjects ke saath "had been + V-ing".',
      'Past ke kisi event se pehle kitni der se kaam chal raha tha.',
    ],
    quiz: [
      {
        question: 'She was sleepy because she ___ studying all night.',
        options: ['has been', 'had been', 'is', 'was been'],
        answerIndex: 1,
        explanationUr: 'Past result (was sleepy) ki ongoing past wajah ke liye "had been studying".',
      },
      {
        question: 'They had been ___ for an hour before dinner.',
        options: ['play', 'played', 'playing', 'plays'],
        answerIndex: 2,
        explanationUr: '"Had been" ke baad hamesha V-ing form lagti hai.',
      },
      {
        question: 'Sahi jumla chunein:',
        options: [
          'He had been work there for years.',
          'He had been working there for years.',
          'He have been working there since years.',
          'He was been working there for years.',
        ],
        answerIndex: 1,
        explanationUr: 'Correct structure: Subject + had been + V-ing + for/since.',
      },
    ],
  },
  {
    id: 'future-perfect',
    order: 20,
    cefr: 'B2',
    category: 'tenses',
    title: 'Future Perfect Tense',
    urduTitle: 'Mustaqbil mein Khatam Ho Chuka Kaam (Chuka hoga)',
    romanUrduExplanation:
      'Jab aap batana chahein ke future ke kisi khaas waqt (by 5 PM, by next month, by 2027) tak koi kaam mukammal ho chuka hoga, tab "will have + V3" use hota hai.',
    researchTip:
      'Is tense ka sabse bada clue lafz "BY" hai — jaise "by tomorrow" (kal tak), "by 8 PM" (8 baje tak), "by next year" (agle saal tak).',
    formulas: {
      affirmative: 'Subject + will have + V3 + by [future time]',
      negative: 'Subject + won\'t have + V3 + by [future time]',
      question: 'Will + Subject + have + V3 + by [future time]?',
    },
    examples: [
      { en: 'I will have finished this project by Friday.', ur: 'Main Jumme tak yeh project khatam kar chuka hounga.' },
      { en: 'By 2028, she will have graduated.', ur: '2028 tak woh graduate ho chuki hogi.' },
      { en: 'They will have arrived by 9 PM.', ur: 'Woh raat 9 baje tak pohanch chuke honge.' },
      { en: 'We won\'t have saved enough by June.', ur: 'Hum June tak kaafi paise jama nahi kar chuke honge.' },
      { en: 'Will you have completed the course by May?', ur: 'Kya aap May tak course mukammal kar chuke honge?' },
    ],
    commonMistakes: [
      {
        wrong: 'I will finish the work by tomorrow morning (less exact) / I will has finished.',
        right: 'I will have finished the work by tomorrow morning.',
        whyUr: 'He/She/It ho ya I/We, "will" ke baad hamesha "have" aata hai, "has" kabhi nahi!',
      },
    ],
    summaryPoints: [
      'Formula: Subject + will have + V3 (kabhi "will has" nahi!).',
      'Deadline word "by" (by tomorrow, by 6 PM) is tense ki pehchan hai.',
    ],
    quiz: [
      {
        question: 'By next month, I ___ saved enough money.',
        options: ['will', 'will have', 'will has', 'have'],
        answerIndex: 1,
        explanationUr: 'Deadline "by next month" + V3 (saved) → "will have".',
      },
      {
        question: 'She will have ___ the book by Sunday.',
        options: ['read', 'reading', 'reads', 'to read'],
        answerIndex: 0,
        explanationUr: 'Read ki V3 form "read" (pronounced red) hai.',
      },
      {
        question: 'Sahi form chunein:',
        options: ['He will has arrived.', 'He will have arrived.', 'He will had arrived.', 'He will have arrive.'],
        answerIndex: 1,
        explanationUr: '"Will" ke baad hamesha base "have" aur phir V3 (arrived) lagta hai.',
      },
    ],
  },
  {
    id: 'future-perfect-continuous',
    order: 21,
    cefr: 'B2',
    category: 'tenses',
    title: 'Future Perfect Continuous',
    urduTitle: 'Future mein Muddat se Jaari Kaam',
    romanUrduExplanation:
      'Yeh 12th aur aakhri tense hai! Jab hum future ke kisi point par khade ho kar dekhein ke koi kaam kitni der se lagatar chal raha hoga (e.g. "Agle saal mujhe yahan kaam karte hue 5 saal ho chuke honge"), tab "will have been + V-ing" use hota hai.',
    researchTip:
      'Bolchaal mein yeh tense kam use hota hai, magar milestones, anniversaries aur career interviews mein bolne se aap ki English B2-level professional lagti hai.',
    formulas: {
      affirmative: 'Subject + will have been + V1-ing + for [duration]',
      negative: 'Subject + won\'t have been + V1-ing',
      question: 'Will + Subject + have been + V1-ing?',
    },
    examples: [
      { en: 'By July, I will have been living here for 3 years.', ur: 'July tak mujhe yahan rehte hue 3 saal ho chuke honge.' },
      { en: 'At 5 PM, she will have been driving for six hours.', ur: '5 baje tak woh 6 ghante se driving kar rahi hogi.' },
      { en: 'Next week, we will have been learning English for 2 months.', ur: 'Agle hafte humein English seekhte hue 2 mahine ho jayenge.' },
      { en: 'Will you have been working there for a decade?', ur: 'Kya aap ko wahan kaam karte hue das saal ho chuke honge?' },
      { en: 'He won\'t have been waiting for long.', ur: 'Woh zyada der se intezar nahi kar raha hoga.' },
    ],
    commonMistakes: [
      {
        wrong: 'By 6 PM, I will have studying for 4 hours.',
        right: 'By 6 PM, I will have been studying for 4 hours.',
        whyUr: 'Continuous meaning ke liye "been" lagana laazmi hai.',
      },
    ],
    summaryPoints: [
      'Formula: Subject + will have been + V-ing + for [muddat].',
      'Future ke kisi waqt par mukammal hone wali duration batata hai.',
    ],
    quiz: [
      {
        question: 'By December, he ___ teaching here for ten years.',
        options: ['will be', 'will have been', 'has been', 'will had been'],
        answerIndex: 1,
        explanationUr: 'Future point (by December) + duration (for ten years) → will have been.',
      },
      {
        question: 'She will have been ___ for three hours by noon.',
        options: ['study', 'studied', 'studying', 'studies'],
        answerIndex: 2,
        explanationUr: '"Will have been" ke baad V-ing form lagti hai.',
      },
      {
        question: 'Is tense mein aam taur par konsa time word aata hai?',
        options: ['yesterday', 'ago', 'for + duration', 'last night'],
        answerIndex: 2,
        explanationUr: 'Yeh tense muddat dikhane ke liye "for + duration" ke saath aata hai.',
      },
    ],
  },
];
