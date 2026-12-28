export const COMMUNICATION_TOPICS = [
  {
    id: 'greetings',
    title: 'Greetings & Introductions',
    urduTitle: 'Salam Dua aur Apna Taaruf',
    cefr: 'A0',
    explanationUr:
      'Kisi bhi conversation ka pehla impression greetings se banta hai. Formal jagahon (office, interview) par "Hello / Good morning / Nice to meet you" use karen. Doston ke saath "Hi / Hey / How\'s it going?" zyada natural lagta hai.',
    researchTipUr:
      'Aksar beginners "Myself Ali" bolte hain — yeh Urdu influence hai aur grammatically ghalat hai! Hamesha "My name is Ali" ya "I\'m Ali" bolein.',
    templates: [
      {
        template: 'Hi, my name is [Name]. Nice to meet you!',
        exampleEn: 'Hi, my name is Hamza. Nice to meet you!',
        exampleUr: 'Hi, mera naam Hamza hai. Aap se mil kar khushi hui!',
        whenUr: 'Kisi se pehli dafa milte waqt.',
      },
      {
        template: "I'm from [City], and I work as a [Job] / I'm a student.",
        exampleEn: "I'm from Lahore, and I'm learning web development.",
        exampleUr: 'Main Lahore se hoon aur web development seekh raha hoon.',
        whenUr: 'Chhota taaruf (introduction) dete waqt.',
      },
      {
        template: "I'm doing well, thanks! How about you?",
        exampleEn: "I'm doing well, thanks! How about you?",
        exampleUr: 'Main theek hoon, shukriya! Aap kaise hain?',
        whenUr: 'Jab koi pooche "How are you?" — sirf "Fine" par baat khatam na karen!',
      },
    ],
    textbookVsReal: [
      {
        textbook: 'Myself Usman. I belong to Karachi.',
        realLife: "I'm Usman. I'm from Karachi.",
        whyUr: 'Native speakers kabhi "Myself..." ya "I belong to..." nahi bolte.',
      },
      {
        textbook: 'What is your good name?',
        realLife: "May I know your name? / What's your name?",
        whyUr: '"Good name" Urdu "ism-e-girami / shubh naam" ka direct tarjuma hai.',
      },
    ],
  },
  {
    id: 'polite-requests',
    title: 'Polite Requests & Questions',
    urduTitle: 'Naram aur Mohazzab Guzarish',
    cefr: 'A1',
    explanationUr:
      'English mein seedha hukam (imperative) jaise "Give me water" ya "Repeat" bolna rude (badtameez) lag sakta hai. "Could you...", "Would you mind...", aur "please" lagane se wahi baat bohat polite aur professional lagti hai.',
    researchTipUr:
      'Politeness formula: "Could you + V1 + please?" sabse easy aur safe hai. Agar "Would you mind" lagayen to uske baad hamesha V-ing aata hai (Would you mind WAIT-ING?).',
    templates: [
      {
        template: 'Could you please [verb] ...?',
        exampleEn: 'Could you please speak a little slower?',
        exampleUr: 'Kya aap baraye meherbani thora aahista bol sakte hain?',
        whenUr: 'Jab kisi se madad ya cheez mangni ho.',
      },
      {
        template: 'Would you mind [verb-ing] ...?',
        exampleEn: 'Would you mind helping me for a second?',
        exampleUr: 'Kya aap ek second meri madad kar denge?',
        whenUr: 'Extra polite request (office, elders, strangers).',
      },
      {
        template: 'Excuse me, could I ask a quick question?',
        exampleEn: 'Excuse me, could I ask a quick question?',
        exampleUr: 'Maaf kijiyega, kya main ek chhota sa sawal pooch sakta hoon?',
        whenUr: 'Kisi ajnabi ya busy insaan se baat shuru karne ke liye.',
      },
    ],
    textbookVsReal: [
      {
        textbook: 'Give me one glass of water.',
        realLife: 'Could I have a glass of water, please?',
        whyUr: '"Give me" doston mein chal sakta hai magar public jagah par "Could I have..." polite hai.',
      },
      {
        textbook: 'Tell me the time.',
        realLife: 'Excuse me, do you have the time?',
        whyUr: 'Ajnabiyon se baat "Excuse me" se shuru karen.',
      },
    ],
  },
  {
    id: 'agree-disagree',
    title: 'Agreeing & Disagreeing Politely',
    urduTitle: 'Ittifaq aur Ikhtilaf Karne ka Sahi Tareeqa',
    cefr: 'A2',
    explanationUr:
      'Kisi ki baat se sehmat na hone ka matlab yeh nahi ke aap "You are wrong!" bol dein. Professional aur respectful English mein pehle doosre ki baat ko acknowledge karke phir narmi se apni rai rakhte hain.',
    researchTipUr:
      'Sabse badi ghalti: "I am agree." ❌ — "Agree" khud ek verb hai! Iske saath "am" kabhi nahi lagta. Hamesha "I agree" ya "I don\'t agree" bolein.',
    templates: [
      {
        template: 'I totally agree with you.',
        exampleEn: 'I totally agree with you — daily practice is key.',
        exampleUr: 'Main aap se poori tarah mutafiq hoon — roz ki practice ahem hai.',
        whenUr: 'Jab aap kisi ki baat se 100% sehmat hon.',
      },
      {
        template: "That's a good point, and I also think...",
        exampleEn: "That's a good point, and I also think we should start early.",
        exampleUr: 'Yeh achhi baat hai, aur mera bhi khayal hai ke humein jaldi shuru karna chahiye.',
        whenUr: 'Discussion mein apni rai jorne ke liye.',
      },
      {
        template: 'I see your point, but I think...',
        exampleEn: 'I see your point, but I think another option is better.',
        exampleUr: 'Main aap ki baat samajhta hoon, magar mera khayal hai doosra option behtar hai.',
        whenUr: 'Bina larai ya rude lage ikhtilaf karne ke liye.',
      },
    ],
    textbookVsReal: [
      {
        textbook: 'I am agree with you. / No, you are wrong.',
        realLife: "I agree with you. / I'm not sure about that.",
        whyUr: '"Agree" ke saath "am" nahi lagta, aur "not sure about that" polite disagreement hai.',
      },
      {
        textbook: 'Yes, same same.',
        realLife: 'Same here! / I feel the same way.',
        whyUr: '"Same here" natural aur friendly reply hai.',
      },
    ],
  },
  {
    id: 'apologize-thanks',
    title: 'Apologizing & Saying Thank You',
    urduTitle: 'Maafi Mangna aur Shukriya Ada Karna',
    cefr: 'A1',
    explanationUr:
      'Chhoti si baat par "Sorry" aur madad milne par dil se "Thank you" bolna English culture ka ahem hissa hai. Lekin sirf "Sorry" ya "Thanks" ke bajaye wajah (reason) jod dein to aap ki baat aur asar-daar lagti hai.',
    researchTipUr:
      '"Sorry" ka reply aksar beginners ko nahi aata — natural jawab yeh hain: "No worries!", "It\'s totally fine!", ya "Don\'t worry about it."',
    templates: [
      {
        template: "I'm really sorry for [reason / verb-ing].",
        exampleEn: "I'm really sorry for the delay in replying.",
        exampleUr: 'Jawab dene mein der ke liye mujhe waqai maazrat hai.',
        whenUr: 'Late hone ya kisi ghalti par.',
      },
      {
        template: 'Thank you so much for [noun / verb-ing].',
        exampleEn: 'Thank you so much for taking the time to help me.',
        exampleUr: 'Meri madad ke liye waqt nikalne ka bohat bohat shukriya.',
        whenUr: 'Kisi ki madad par dil se shukriya kehte waqt.',
      },
      {
        template: 'No worries! / Happy to help.',
        exampleEn: 'No worries at all — happy to help!',
        exampleUr: 'Koi baat nahi — madad karke khushi hui!',
        whenUr: 'Jab koi aap ko sorry ya thank you kahe.',
      },
    ],
    textbookVsReal: [
      {
        textbook: 'Mention not.',
        realLife: "You're welcome! / Anytime! / No problem.",
        whyUr: 'Native English mein "Mention not" use nahi hota — "You\'re welcome" ya "No worries" bolein.',
      },
      {
        textbook: 'Sorry, please repeat.',
        realLife: "Sorry, I didn't catch that. Could you say it again?",
        whyUr: 'Sunne mein mushkil ho to "didn\'t catch that" sabse natural phrase hai.',
      },
    ],
  },
  {
    id: 'small-talk',
    title: 'Small Talk & Conversation Flow',
    urduTitle: 'Chhoti Guftagu se Baat Jaari Rakhna',
    cefr: 'A2',
    explanationUr:
      'Aksar hum "Hi, how are you?" ke baad chup ho jate hain! Small talk halka-phulka zikr hota hai — mausam, din kaisa guzra, weekend plan, ya aas-paas ki cheezein. Formula: Answer + Add 1 Detail + Ask Back!',
    researchTipUr:
      'Rule of 3 (A-D-A): Sirf "Fine" mat kahein. Jawab dein + ek chhoti detail add karen + wapis sawal poochein. Is se conversation kabhi band nahi hoti.',
    templates: [
      {
        template: 'How has your day been so far?',
        exampleEn: 'How has your day been so far?',
        exampleUr: 'Aap ka aaj ka din ab tak kaisa guzra hai?',
        whenUr: 'Colleagues ya doston ke saath baat shuru karne ke liye.',
      },
      {
        template: 'Nice weather today, isn’t it?',
        exampleEn: "It's so pleasant today, isn't it?",
        exampleUr: 'Aaj mausam kitna khushgawar hai, hai na?',
        whenUr: 'Lift, cafe, ya bus stop par.',
      },
      {
        template: 'Oh really? That sounds [interesting/great/tough]!',
        exampleEn: 'Oh really? That sounds really interesting!',
        exampleUr: 'Achha waqai? Yeh to bohat dilchasp lag raha hai!',
        whenUr: 'Doosre ko dikhane ke liye ke aap ghaur se sun rahe hain.',
      },
    ],
    textbookVsReal: [
      {
        textbook: 'How are you? — Fine. Thank you.',
        realLife: "Pretty good, just a bit busy today! How's your week going?",
        whyUr: 'Detail aur sawal add karne se baat cheet dostana aur lambi hoti hai.',
      },
      {
        textbook: 'Okay, bye.',
        realLife: 'It was great chatting with you! Catch you later.',
        whyUr: 'Baat ko pyaar se khatam karne ka natural tareeqa.',
      },
    ],
  },
  {
    id: 'formal-informal',
    title: 'Formal vs. Informal & Contractions',
    urduTitle: 'Official vs. Dostana Lehja aur Short Forms',
    cefr: 'B1',
    explanationUr:
      'Real English mein log "I am going to" nahi balkay "I\'m gonna", aur "do not" nahi balkay "don\'t" bolte hain! Formal (emails, boss, interview) mein poori aur saaf forms use karen; Informal (dost, family, daily speech) mein contractions use karen taake aap robotic na lagein.',
    researchTipUr:
      'Contractions (I\'m, don\'t, can\'t, we\'ll, wouldn\'t) bolna aap ko fluent sunata hai AND doosron ko samajhne mein madad deta hai! Lekin official email mein "gonna/wanna" na likhein.',
    templates: [
      {
        template: "Formal: I would like to...  |  Informal: I'd like to / I wanna...",
        exampleEn: "I'm going to call him. (Spoken: I'm gonna call him.)",
        exampleUr: 'Main usay call karne wala hoon. (Spoken mein "gonna" sirf samajhne/casual ke liye)',
        whenUr: 'Formal aur casual tone mein farq rakhne ke liye.',
      },
      {
        template: 'Formal: Could you confirm?  |  Informal: Can you let me know?',
        exampleEn: 'Can you let me know when you are free?',
        exampleUr: 'Jab aap free hon to mujhe bata sakte hain?',
        whenUr: 'Doston aur qareebi saathiyon ke liye.',
      },
      {
        template: 'Common Contractions: I\'m, you\'re, didn\'t, won\'t, I\'ve, she\'s',
        exampleEn: "I've been busy, so I didn't call. I'll call tomorrow.",
        exampleUr: 'Main masroof tha isliye call nahi ki. Kal call karunga.',
        whenUr: 'Har roz ki boli jane wali English mein.',
      },
    ],
    textbookVsReal: [
      {
        textbook: 'I do not know what I am going to do.',
        realLife: "I don't know what I'm gonna do.",
        whyUr: 'Fast natural speech mein "do not" = "don\'t", aur "going to" = "gonna" sunai deta hai.',
      },
      {
        textbook: 'Please revert back at the earliest.',
        realLife: 'Please reply when you get a chance.',
        whyUr: '"Revert back" redundant hai; simple aur clear "reply" ya "get back to me" bolein.',
      },
    ],
  },
];
