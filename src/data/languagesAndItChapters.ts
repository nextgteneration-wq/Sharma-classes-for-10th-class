import { Chapter } from '../types';

const ALL_BOARDS: ('cbse' | 'up' | 'bihar' | 'mp' | 'rbse' | 'maharashtra')[] = [
  'cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra',
];

export const LANGUAGES_AND_IT_CHAPTERS: Chapter[] = [
  // ================= ENGLISH =================
  {
    id: 'eng-ch1',
    subjectId: 'english',
    branch: { en: 'First Flight — Prose', hi: 'प्रथम गद्य पाठ' },
    chapterNumber: 1,
    title: { en: 'A Letter to God (G.L. Fuentes)', hi: 'अ लेटर टू गॉड (जी.एल. फ्यूएंट्स)' },
    boards: ALL_BOARDS,
    estimatedMinutes: 25,
    summary: {
      en: 'Heartwarming story of Lencho, a poor hardworking farmer whose corn crop is destroyed by hailstones. Driven by unshakeable faith, he writes a letter asking God for 100 pesos; the kind postmaster collects 70 pesos, yet Lencho ironically suspects the post office staff of stealing the rest.',
      hi: 'लेंचो नामक निर्धन किसान की प्रेरक कथा जिसकी मक्के की फसल ओलावृष्टि से नष्ट हो जाती है। ईश्वर पर अटूट विश्वास के कारण वह भगवान को 100 पेसो माँगते हुए पत्र लिखता है। दयालु पोस्टमास्टर 70 पेसो एकत्र कर भेजता है, परंतु लेंचो विडंबनापूर्वक डाकघर कर्मियों पर ही संदेह कर बैठता है।',
    },
    detailedNotes: [
      {
        heading: { en: 'Character Sketch of Lencho & Irony of Ending', hi: 'लेंचो का चरित्र-चित्रण एवं कथा की विडंबना' },
        body: {
          en: 'Lencho is "an ox of a man" (extremely hardworking), simple-hearted, and possesses blind faith in God. The dramatic irony peaks at the end: the very post office employees who donated part of their own salary to preserve his faith are called "a bunch of crooks" by Lencho.',
          hi: 'लेंचो अत्यंत परिश्रमी, सरल हृदय और ईश्वर में अटूट आस्था रखने वाला किसान है। कहानी की सबसे बड़ी विडंबना यह है कि जिन डाकघर कर्मचारियों ने अपना वेतन मिलाकर उसकी सहायता की, लेंचो उन्हीं को "बेईमानों का झुंड" समझ लेता है।',
        },
        keyPoints: [
          { en: 'Word Meanings: Crest = top of a hill; Amiable = friendly and pleasant; Resolution = firm decision; Bunch of crooks = group of dishonest people.', hi: 'शब्दार्थ: Crest = पहाड़ी की चोटी; Amiable = मिलनसार; Resolution = दृढ़ संकल्प; Pesos = लैटिन अमेरिकी मुद्रा।' },
          { en: 'Metaphor used: Big raindrops compared to 10-cent pieces; hailstones compared to frozen pearls.', hi: 'रूपक अलंकार: बड़ी बूँदों की तुलना 10 सेंट के सिक्कों से और ओलों की तुलना जमे मोतियों से।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Themes', hi: 'मुख्य विषय' }, color: 'purple', points: [{ en: 'Unshakeable Faith in God', hi: 'ईश्वर में अटूट विश्वास' }, { en: 'Human Kindness & Dramatic Irony', hi: 'मानवीय करुणा व नाटकीय विडंबना' }] },
    ],
    definitions: [
      { term: { en: 'Dramatic Irony', hi: 'नाटकीय विडंबना' }, meaning: { en: 'A literary device where the reader knows the truth (the postmaster sent the money) while the character (Lencho) remains unaware.', hi: 'साहित्यिक युक्ति जहाँ पाठक सत्य जानता है किंतु पात्र अनजान रहता है।' } },
    ],
    questions: [
      {
        id: 'eng1-q1',
        qType: 'mcq',
        question: { en: 'How much money did the postmaster manage to collect and send to Lencho?', hi: 'पोस्टमास्टर लेंचो को भेजने के लिए कितने पेसो एकत्र कर सका?' },
        options: { en: ['50 pesos', '70 pesos', '100 pesos', '30 pesos'], hi: ['50 पेसो', '70 पेसो', '100 पेसो', '30 पेसो'] },
        correctIndex: 1,
        answer: { en: '70 pesos', hi: '70 पेसो' },
        explanation: { en: 'Lencho asked for 100 pesos, but the postmaster and colleagues could collect only 70 pesos.', hi: 'लेंचो ने 100 पेसो माँगे थे किंतु डाकघर में 70 पेसो ही जुटाए जा सके।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE / UP / MP PYQ',
      },
      {
        id: 'eng1-q2',
        qType: 'sa',
        question: { en: 'Why did the postmaster decide to answer Lencho’s letter?', hi: 'पोस्टमास्टर ने लेंचो के पत्र का उत्तर देने का निश्चय क्यों किया?' },
        answer: {
          en: 'The postmaster was deeply moved by Lencho’s immense faith in God. To ensure the writer’s faith was not shaken, he decided to answer the letter by collecting money from himself, his employees, and friends as an act of charity.',
          hi: 'पोस्टमास्टर लेंचो के ईश्वर के प्रति गहरे विश्वास से प्रभावित हो गया। उसका विश्वास न टूटे, इसलिए उसने अपने व सहकर्मियों के सहयोग से पैसे भेजने का निश्चय किया।',
        },
        marks: 3,
        isImportant: true,
      },
    ],
  },
  {
    id: 'eng-ch2',
    subjectId: 'english',
    branch: { en: 'Poetry', hi: 'काव्य खंड' },
    chapterNumber: 2,
    title: { en: 'Dust of Snow & Fire and Ice (Robert Frost)', hi: 'डस्ट ऑफ स्नो तथा फायर एंड आइस (रॉबर्ट फ्रॉस्ट)' },
    boards: ALL_BOARDS,
    estimatedMinutes: 25,
    summary: {
      en: 'Two symbolic poems by Robert Frost: Dust of Snow shows how a tiny natural moment (crow shaking hemlock snow) heals a gloomy mood; Fire and Ice warns how human Desire (Fire) and Hatred (Ice) can destroy the world.',
      hi: 'रॉबर्ट फ्रॉस्ट की दो प्रतीकात्मक कविताएँ: डस्ट ऑफ स्नो बताती है कि प्रकृति का छोटा-सा क्षण उदासी को आशा में बदल सकता है; फायर एंड आइस बताती है कि लोभ (आग) व घृणा (बर्फ) संसार का विनाश कर सकते हैं।',
    },
    detailedNotes: [
      {
        heading: { en: 'Stanza Explanation & Poetic Devices', hi: 'काव्यांश व्याख्या एवं अलंकार (Poetic Devices)' },
        body: {
          en: 'Frost deliberately chooses traditionally "inauspicious" symbols—a crow and a poisonous hemlock tree—to show that nature’s healing power does not depend on human superstitions.',
          hi: 'कवि ने कौआ और हेमलॉक वृक्ष जैसे पारंपरिक अशुभ प्रतीकों को चुनकर अंधविश्वासों को तोड़ा है और प्रकृति की सकारात्मक शक्ति को दर्शाया है।',
        },
        keyPoints: [
          { en: 'Dust of Snow Rhyme Scheme: ABAB CDCD; Alliteration: "Has given my heart", "saved some part".', hi: 'Dust of Snow तुकबंदी: ABAB CDCD; अनुप्रास (Alliteration): "saved some part"।' },
          { en: 'Fire and Ice Symbolism: Fire = Greed/Lust/Fury; Ice = Hatred/Cold indifference.', hi: 'Fire and Ice प्रतीक: Fire = असीम लालसा/क्रोध; Ice = घृणा व संवेदनहीनता।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Poetic Symbols', hi: 'काव्य प्रतीक' }, color: 'purple', points: [{ en: 'Crow + Hemlock = Joy from unexpected nature', hi: 'कौआ + हेमलॉक = अप्रत्याशित प्रसन्नता' }, { en: 'Fire = Desire | Ice = Hatred', hi: 'आग = लालसा | बर्फ = घृणा' }] },
    ],
    definitions: [
      { term: { en: 'Enjambment', hi: 'अविराम पंक्ति (Enjambment)' }, meaning: { en: 'Continuation of a sentence from one poetic line to the next without terminal punctuation, used throughout Dust of Snow.', hi: 'बिना विराम चिह्न के एक काव्य पंक्ति का अर्थ अगली पंक्ति में जारी रहना।' } },
    ],
    questions: [
      {
        id: 'eng2-q1',
        qType: 'mcq',
        question: { en: 'In the poem "Fire and Ice", what does "Ice" symbolize?', hi: '"फायर एंड आइस" कविता में "बर्फ (Ice)" किसका प्रतीक है?' },
        options: { en: ['Love', 'Desire', 'Hatred and indifference', 'Warmth'], hi: ['प्रेम', 'लालसा', 'घृणा एवं संवेदनहीनता', 'उत्साह'] },
        correctIndex: 2,
        answer: { en: 'Hatred and indifference', hi: 'घृणा एवं संवेदनहीनता' },
        explanation: { en: 'Robert Frost equates Fire with burning desire and Ice with cold hatred.', hi: 'कवि ने आग को असीम लालसा तथा बर्फ को शीतल घृणा का प्रतीक माना है।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'eng-ch3',
    subjectId: 'english',
    branch: { en: 'Grammar & Writing Skills', hi: 'व्याकरण एवं लेखन कौशल' },
    chapterNumber: 3,
    title: { en: 'Complete English Grammar, Formal Letters & Essays', hi: 'संपूर्ण अंग्रेज़ी व्याकरण, पत्र एवं निबंध लेखन' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Tenses, Subject-Verb Concord, Reported Speech (Narration), Modals, Determiners, Formal Letter to the Editor template, and Analytical Paragraph / Essay Writing.',
      hi: 'काल (Tenses), कर्ता-क्रिया अन्वय, प्रत्यक्ष-अप्रत्यक्ष कथन (Reported Speech), मॉडल्स, संपादक को औपचारिक पत्र प्रारूप एवं निबंध लेखन।',
    },
    detailedNotes: [
      {
        heading: { en: 'Key Grammar Rules & Formal Letter Format', hi: 'प्रमुख व्याकरण नियम एवं औपचारिक पत्र प्रारूप' },
        body: {
          en: 'Reported Speech shifts present tenses to past when reporting verb is in past (e.g., "I am reading" → He said that he was reading). Formal Letters follow strict block alignment: Sender’s Address → Date → Receiver’s Address → Subject → Salutation → 3-Paragraph Body → Subscription.',
          hi: 'यदि रिपोर्टिंग वर्ब भूतकाल में हो, तो वर्तमान काल भूतकाल में बदल जाता है। औपचारिक पत्र में प्रेषक का पता, दिनांक, प्राप्तकर्ता का पता, विषय, संबोधन और 3 अनुच्छेदों में मुख्य भाग स्पष्ट होना चाहिए।',
        },
        keyPoints: [
          { en: 'Subject-Verb Concord: "Either of the boys HAS won" (singular); "Bread and butter IS my breakfast" (single idea).', hi: 'Subject-Verb Concord: Each, Every, Neither, Either के साथ सदैव एकवचन क्रिया लगती है।' },
          { en: 'Modals: Must (strong obligation), Should (advice), Might (weak possibility), Can (ability).', hi: 'Modals: Must (अनिवार्यता), Should (सलाह), Might (कम संभावना), Can (क्षमता)।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Board Writing Format', hi: 'बोर्ड लेखन प्रारूप' }, color: 'blue', points: [{ en: 'Formal Letter: 5 Marks (Format 1 + Content 2 + Accuracy 2)', hi: 'औपचारिक पत्र: प्रारूप + विषयवस्तु + शुद्धता' }] },
    ],
    definitions: [
      { term: { en: 'Determiners', hi: 'निर्धारक (Determiners)' }, meaning: { en: 'Words placed before nouns to clarify quantity or specificity (a, an, the, some, any, much, many, each, every).', hi: 'संज्ञा से पहले प्रयुक्त शब्द जो मात्रा या निश्चितता दर्शाते हैं (a, an, the, some, many, each)।' } },
    ],
    questions: [
      {
        id: 'eng3-q1',
        qType: 'mcq',
        question: { en: 'Convert to Reported Speech: She said to me, "Do you like classical music?"', hi: 'अप्रत्यक्ष कथन (Reported Speech) में बदलें: She said to me, "Do you like classical music?"' },
        options: {
          en: ['She asked me if I liked classical music.', 'She told me that I like classical music.', 'She asked me did I like classical music.', 'She asks me if I liked classical music.'],
          hi: ['She asked me if I liked classical music.', 'She told me that I like classical music.', 'She asked me did I like classical music.', 'She asks me if I liked classical music.'],
        },
        correctIndex: 0,
        answer: { en: 'She asked me if I liked classical music.', hi: 'She asked me if I liked classical music.' },
        explanation: { en: 'Yes/No questions use "asked ... if/whether" and shift Simple Present to Simple Past.', hi: 'हाँ/न प्रश्नों में asked के साथ if/whether लगता है और Simple Present, Simple Past में बदलता है।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE / RBSE / UP PYQ',
      },
    ],
  },

  // ================= HINDI =================
  {
    id: 'hin-ch1',
    subjectId: 'hindi',
    branch: { en: 'Kshitij — Poetry (काव्य खंड)', hi: 'क्षितिज — काव्य खंड' },
    chapterNumber: 1,
    title: { en: 'Surdas ke Pad (सूरदास के पद)', hi: 'सूरदास के पद (भ्रमरगीत)' },
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: {
      en: 'Four celebrated Brajbhasha verses from Surdas’s Bhramargeet where the Gopis gently taunt Uddhav’s Nirgun Yoga message, comparing their devotion to Krishna to the Haril bird clinging to its wooden twig.',
      hi: 'सूरसागर के भ्रमरगीत से लिए गए चार ब्रजभाषा पदों में गोपियाँ उद्धव के निर्गुण योग संदेश पर व्यंग्य करती हैं और श्रीकृष्ण के प्रति अपने अनन्य प्रेम को हारिल पक्षी की लकड़ी के समान अडिग बताती हैं।',
    },
    detailedNotes: [
      {
        heading: { en: 'भावार्थ एवं प्रमुख काव्य-सौंदर्य (Meaning & Poetic Craft)', hi: 'भावार्थ, शब्दार्थ एवं काव्य-सौंदर्य' },
        body: {
          en: 'Gopis ironically call Uddhav "Ati Badbhagi" (very fortunate) because living right beside Krishna he remained untouched by love, just like a lotus leaf in water or an oil-coated pot that never absorbs water.',
          hi: 'गोपियाँ व्यंग्यपूर्वक उद्धव को "अति बड़भागी" कहती हैं कि वे प्रेम के धागे से वैसे ही अछूते रहे जैसे जल में रहकर भी कमल का पत्ता (पुरइनि पात) या तेल की गगरी जल से नहीं भीगती।',
        },
        keyPoints: [
          { en: 'शब्दार्थ: पुरइनि पात = कमल का पत्ता; दागी = धब्बा; हारिल = एक पक्षी जो सदैव लकड़ी थामे रहता है; राजधरम = राजा का कर्तव्य (प्रजा को न सताना)।', hi: 'शब्दार्थ: पुरइनि पात = कमल का पत्ता; अपरस = अछूता; हारिल = सदैव तिनका पकड़ने वाला पक्षी; राजधरम = प्रजा की रक्षा करना।' },
          { en: 'रस: वियोग शृंगार; भाषा: मधुर ब्रजभाषा; अलंकार: उपमा, दृष्टांत, अनुप्रास।', hi: 'रस: वियोग शृंगार; भाषा: साहित्यिक ब्रजभाषा; अलंकार: उपमा, उत्प्रेक्षा, दृष्टांत एवं अनुप्रास।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'गोपियों के तर्क', hi: 'गोपियों के प्रमुख तर्क' }, color: 'orange', points: [{ en: 'कमल का पत्ता व तेल की गगरी (उद्धव की तुलना)', hi: 'कमल का पत्ता व तेल की गगरी' }, { en: 'हारिल की लकड़ी (अटूट कृष्ण भक्ति)', hi: 'हारिल की लकड़ी (अनन्य भक्ति)' }] },
    ],
    definitions: [
      { term: { en: 'सगुण बनाम निर्गुण भक्ति', hi: 'सगुण बनाम निर्गुण भक्ति' }, meaning: { en: 'Sagun worships God with form & love (Gopis); Nirgun contemplates formless abstract meditation (Uddhav’s Yoga).', hi: 'सगुण भक्ति में ईश्वर के साकार रूप से प्रेम किया जाता है (गोपियाँ), जबकि निर्गुण में निराकार योग-साधना की जाती है (उद्धव)।' } },
    ],
    questions: [
      {
        id: 'hin1-q1',
        qType: 'mcq',
        question: { en: 'गोपियों ने अपने प्रेम की तुलना किस पक्षी से की है? (Which bird did Gopis compare themselves to?)', hi: 'गोपियों ने श्रीकृष्ण के प्रति अपने अनन्य प्रेम की तुलना किस पक्षी से की है?' },
        options: { en: ['मोर (Peacock)', 'हारिल (Haril)', 'कोयल (Cuckoo)', 'चकोर (Chakor)'], hi: ['मोर', 'हारिल', 'कोयल', 'चकोर'] },
        correctIndex: 1,
        answer: { en: 'हारिल (Haril bird)', hi: 'हारिल पक्षी' },
        explanation: { en: '"हमरें हरि हारिल की लकरी" — जैसे हारिल पक्षी सदैव लकड़ी पकड़े रहता है, वैसे ही गोपियाँ कृष्ण को हृदय में थामे रखती हैं।', hi: '"हमरें हरि हारिल की लकरी" — गोपियाँ कृष्ण को हारिल की लकड़ी के समान दृढ़ता से पकड़े रहती हैं।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE / UP / MP / RBSE PYQ',
      },
    ],
  },
  {
    id: 'hin-ch2',
    subjectId: 'hindi',
    branch: { en: 'Kshitij — Prose & Grammar', hi: 'क्षितिज गद्य एवं हिंदी व्याकरण' },
    chapterNumber: 2,
    title: { en: 'Netaji ka Chashma, Hindi Vyakaran & Lekhan', hi: 'नेताजी का चश्मा, हिंदी व्याकरण एवं लेखन कौशल' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Swayam Prakash’s patriotic story celebrating quiet everyday citizenship (Captain Chashmewala & Haldar Sahab), plus complete Class 10 Hindi Grammar (वाक्य भेद, वाच्य, अलंकार) and Formal Letter/Paragraph Writing.',
      hi: 'स्वयं प्रकाश की देशभक्ति कहानी "नेताजी का चश्मा" (हालदार साहब व कैप्टन चश्मेवाला का चरित्र) तथा संपूर्ण हिंदी व्याकरण (वाक्य भेद, वाच्य, पद-परिचय, अलंकार) व पत्र/अनुच्छेद लेखन।',
    },
    detailedNotes: [
      {
        heading: { en: 'रचना के आधार पर वाक्य भेद एवं वाच्य', hi: 'रचना के आधार पर वाक्य भेद, वाच्य एवं अलंकार' },
        body: {
          en: 'Three sentence structures in Hindi: सरल वाक्य (1 मुख्य क्रिया), संयुक्त वाक्य (और, किंतु, परंतु, इसलिए से जुड़े दो स्वतंत्र उपवाक्य), मिश्र वाक्य (कि, जो-सो, जब-तब, यदि-तो से आश्रित उपवाक्य)।',
          hi: 'सरल वाक्य में एक उद्देश्य व एक विधेय होता है; संयुक्त वाक्य में दो स्वतंत्र उपवाक्य समुच्चयबोधक से जुड़ते हैं; मिश्र वाक्य में एक प्रधान और एक आश्रित उपवाक्य होता है।',
        },
        keyPoints: [
          { en: 'वाच्य के 3 भेद: कर्तृवाच्य (राम पुस्तक पढ़ता है), कर्मवाच्य (राम द्वारा पुस्तक पढ़ी जाती है), भाववाच्य (मुझसे चला नहीं जाता)।', hi: 'वाच्य: कर्तृवाच्य, कर्मवाच्य (के द्वारा + सकर्मक), भाववाच्य (असमर्थता + अकर्मक)।' },
          { en: 'प्रमुख अलंकार: श्लेष (एक शब्द के अनेक अर्थ), उत्प्रेक्षा (मानो, जनु, जानो), अतिशयोक्ति, मानवीकरण।', hi: 'अलंकार: श्लेष, उत्प्रेक्षा (मनहुँ/मानो), अतिशयोक्ति व मानवीकरण।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'वाक्य एवं वाच्य', hi: 'व्याकरण सार' }, color: 'orange', points: [{ en: 'सरल | संयुक्त | मिश्र वाक्य', hi: 'सरल | संयुक्त | मिश्र वाक्य' }, { en: 'कर्तृ | कर्म | भाव वाच्य', hi: 'कर्तृ | कर्म | भाव वाच्य' }] },
    ],
    definitions: [
      { term: { en: 'कैप्टन चश्मेवाला का संदेश', hi: 'कैप्टन चश्मेवाला का संदेश' }, meaning: { en: 'Patriotism is not only about fighting on borders; even a poor physically challenged hawker placing spectacles on Netaji’s statue honors the nation.', hi: 'देशभक्ति केवल सीमा पर लड़ने तक सीमित नहीं; सामान्य नागरिक भी अपने छोटे सद्कार्यों से राष्ट्र के प्रति सम्मान व्यक्त कर सकते हैं।' } },
    ],
    questions: [
      {
        id: 'hin2-q1',
        qType: 'mcq',
        question: { en: '"दादी जी से चला नहीं जाता।" — इस वाक्य में कौन-सा वाच्य है?', hi: '"दादी जी से चला नहीं जाता।" — इस वाक्य में कौन-सा वाच्य है?' },
        options: { en: ['कर्तृवाच्य', 'कर्मवाच्य', 'भाववाच्य', 'इनमें से कोई नहीं'], hi: ['कर्तृवाच्य', 'कर्मवाच्य', 'भाववाच्य', 'इनमें से कोई नहीं'] },
        correctIndex: 2,
        answer: { en: 'भाववाच्य', hi: 'भाववाच्य' },
        explanation: { en: 'अकर्मक क्रिया (चलना) तथा असमर्थता का भाव होने के कारण यह भाववाच्य है।', hi: 'अकर्मक क्रिया के साथ भाव की प्रधानता होने से यह भाववाच्य है।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },

  // ================= SANSKRIT =================
  {
    id: 'san-ch1',
    subjectId: 'sanskrit',
    branch: { en: 'Shemushi Part 2 & Grammar', hi: 'शेमुषी भाग-2 एवं व्याकरणम्' },
    chapterNumber: 1,
    title: { en: 'Shuchiparyavaranam & Sanskrit Vyakaran (शुचिपर्यावरणम्)', hi: 'शुचिपर्यावरणम्, बुद्धिर्बलवती सदा एवं संस्कृत व्याकरणम्' },
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: {
      en: 'Prof. Haridutt Sharma’s environmental poem "Shuchiparyavaranam" with Shloka Anvay, bilingual translation, word meanings, plus core Class 10 Sanskrit Grammar (सन्धिः, समासः, प्रत्ययाः, अनुवाद).',
      hi: 'प्रो. हरिदत्त शर्मा रचित पर्यावरण गीत "शुचिपर्यावरणम्" के श्लोक अन्वय, सरल अर्थ, शब्दार्थ तथा कक्षा 10 संस्कृत व्याकरण (सन्धि, समास, प्रत्यय, अनुवाद अभ्यास)।',
    },
    detailedNotes: [
      {
        heading: { en: 'श्लोक व्याख्या एवं संस्कृत व्याकरण सूत्र', hi: 'श्लोक व्याख्या, सन्धि व समास परिचय' },
        body: {
          en: 'श्लोक 1: "दुर्वहमत्र जीवितं जातं प्रकृतिरेव शरणम्। शुचि-पर्यावरणम्।" — Life in polluted metropolitan cities has become difficult; pure nature alone is our true refuge.',
          hi: 'अर्थ: महानगरों के बढ़ते प्रदूषण में जीवन कठिन (दुर्वहम्) हो गया है, अतः अब शुद्ध प्रकृति ही एकमात्र शरण है। पर्यावरण शुद्ध होना चाहिए।',
        },
        keyPoints: [
          { en: 'व्यञ्जन सन्धिः: वाक् + ईशः = वागीशः (जश्त्व सन्धिः); सत् + चित्तम् = सच्चित्तम्।', hi: 'व्यञ्जन सन्धिः: वाक् + ईशः = वागीशः; जगत् + नाथः = जगन्नाथः।' },
          { en: 'समासः: मलेन सहितम् = समलम् (अव्ययीभाव); हरिताः च ये तरवः = हरिततरवः (कर्मधारय)।', hi: 'समासः: समलम् (अव्ययीभाव), काजलमिव मलिनम् = कज्जलमलिनम् (कर्मधारय)।' },
          { en: 'प्रत्ययाः: बल + मतुप् = बलवान्; महत् + त्व = महत्त्वम्; पठ् + क्त्वा = पठित्वा।', hi: 'प्रत्ययाः: बुद्धि + मतुप् = बुद्धिमती; गम् + तुमुन् = गन्तुम्।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'संस्कृत व्याकरण स्तंभ', hi: 'व्याकरण के 4 स्तंभ' }, color: 'purple', points: [{ en: 'सन्धिः (व्यञ्जन व विसर्ग)', hi: 'सन्धिः (व्यञ्जन व विसर्ग)' }, { en: 'समासः (तत्पुरुष, द्वन्द्व, अव्ययीभाव)', hi: 'समासः व प्रत्ययः (मतुप्, ठक्, त्व)' }] },
    ],
    definitions: [
      { term: { en: 'शब्दार्थ (शुचिपर्यावरणम्)', hi: 'प्रमुख शब्दार्थ' }, meaning: { en: 'दुर्वहम् = कठिन (difficult); अनिशम् = दिन-रात (day & night); कालायसचक्रम् = लोहे का पहिया (iron wheel); शरणम् = आश्रय (refuge).', hi: 'दुर्वहम् = कठिन; अनिशम् = दिन-रात; कालायसचक्रम् = लोहे का चक्र; भक्ष्यम् = खाद्य पदार्थ।' } },
    ],
    questions: [
      {
        id: 'san1-q1',
        qType: 'mcq',
        question: { en: '"प्रकृतिरेव" पदस्य सन्धि-विच्छेदः किम् अस्ति? (Sandhi splitting of प्रकृतिरेव)', hi: '"प्रकृतिरेव" पद का सही सन्धि-विच्छेद क्या है?' },
        options: { en: ['प्रकृति + रेव', 'प्रकृतिः + एव', 'प्रकृत् + इरेव', 'प्रकृतिर् + एव'], hi: ['प्रकृति + रेव', 'प्रकृतिः + एव', 'प्रकृत् + इरेव', 'प्रकृतिर् + एव'] },
        correctIndex: 1,
        answer: { en: 'प्रकृतिः + एव (रुत्व विसर्ग सन्धिः)', hi: 'प्रकृतिः + एव (रुत्व विसर्ग सन्धिः)' },
        explanation: { en: 'विसर्ग के पूर्व इ/उ स्वर और बाद में स्वर आने पर विसर्ग का "र्" हो जाता है (प्रकृतिः + एव = प्रकृतिरेव)।', hi: 'रुत्व विसर्ग सन्धि नियम से विसर्ग "र्" में परिवर्तित होकर प्रकृतिरेव बनता है।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE / UP / Bihar PYQ',
      },
    ],
  },

  // ================= INFORMATION TECHNOLOGY / COMPUTER =================
  {
    id: 'it-ch1',
    subjectId: 'it',
    branch: { en: 'Docs & Spreadsheets', hi: 'डॉक्यूमेंट्स व स्प्रेडशीट' },
    chapterNumber: 1,
    title: { en: 'Digital Documentation & Electronic Spreadsheets (Advanced)', hi: 'डिजिटल डॉक्यूमेंटेशन एवं एडवांस्ड स्प्रेडशीट' },
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: {
      en: 'LibreOffice Writer / MS Word Styles, Templates, Table of Contents, Mail Merge, plus Calc/Excel Data Consolidation, Subtotals, Goal Seek, Solver, and Macros.',
      hi: 'स्टाइल्स, टेम्पलेट्स, विषय-सूची (ToC), मेल मर्ज तथा स्प्रेडशीट में डेटा कंसोलिडेशन, सबटोटल, गोल सीक, सॉल्वर और मैक्रोज़।',
    },
    detailedNotes: [
      {
        heading: { en: 'Styles, Mail Merge & What-If Analysis Tools', hi: 'स्टाइल्स, मेल मर्ज एवं व्हाट-इफ विश्लेषण' },
        body: {
          en: 'Styles maintain consistent formatting across long documents (Page, Paragraph, Character, Frame, List). In Spreadsheets, Goal Seek works backward to find the exact input value needed to achieve a target formula output.',
          hi: 'स्टाइल्स दस्तावेज़ में एकसमान फ़ॉर्मेटिंग बनाए रखते हैं। स्प्रेडशीट में गोल सीक (Goal Seek) किसी लक्ष्य परिणाम को पाने के लिए आवश्यक इनपुट मान ज्ञात करता है।',
        },
        keyPoints: [
          { en: 'Mail Merge combines a Main Document with a Data Source to generate personalized letters/labels in bulk.', hi: 'मेल मर्ज मुख्य दस्तावेज़ और डेटा स्रोत को मिलाकर सैकड़ों व्यक्तिगत पत्र एक साथ तैयार करता है।' },
          { en: 'Macros record repetitive keyboard/mouse tasks into reusable automated scripts.', hi: 'मैक्रो (Macro) दोहराए जाने वाले कार्यों को रिकॉर्ड कर एक क्लिक में स्वचालित करता है।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Spreadsheet Tools', hi: 'स्प्रेडशीट उपकरण' }, color: 'blue', points: [{ en: 'Goal Seek (1 variable) vs Solver (Multi-variable)', hi: 'गोल सीक (1 चर) बनाम सॉल्वर (अनेक चर)' }] },
    ],
    definitions: [
      { term: { en: 'Template', hi: 'टेम्पलेट (Template)' }, meaning: { en: 'A pre-designed document model with preset styles, margins, and layout used to create new documents quickly.', hi: 'पूर्व-डिज़ाइन किया गया दस्तावेज़ मॉडल जिसका उपयोग नए दस्तावेज़ तुरंत बनाने में होता है।' } },
    ],
    questions: [
      {
        id: 'it1-q1',
        qType: 'mcq',
        question: { en: 'Which spreadsheet tool finds the required input value to reach a known target result?', hi: 'कौन-सा स्प्रेडशीट टूल किसी ज्ञात लक्ष्य परिणाम को पाने के लिए आवश्यक इनपुट मान निकालता है?' },
        options: { en: ['Subtotal', 'Goal Seek', 'Consolidate', 'Freeze Panes'], hi: ['सबटोटल', 'गोल सीक (Goal Seek)', 'कंसोलिडेट', 'फ्रीज़ पेन'] },
        correctIndex: 1,
        answer: { en: 'Goal Seek', hi: 'गोल सीक (Goal Seek)' },
        explanation: { en: 'Goal Seek performs reverse What-If calculation for a single input cell.', hi: 'गोल सीक किसी एक सेल का मान बदलकर वांछित सूत्र परिणाम प्राप्त करता है।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE IT-402 PYQ',
      },
    ],
  },
  {
    id: 'it-ch2',
    subjectId: 'it',
    branch: { en: 'RDBMS, SQL & Cyber Safety', hi: 'डेटाबेस (SQL) व साइबर सुरक्षा' },
    chapterNumber: 2,
    title: { en: 'Database Management Systems (SQL) & Web Security', hi: 'डेटाबेस प्रबंधन प्रणाली (SQL) एवं वेब सुरक्षा' },
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: {
      en: 'Relational Database concepts (Primary Key, Foreign Key, Candidate Key, Referential Integrity), DDL vs DML SQL commands (CREATE, SELECT, INSERT, UPDATE, DELETE), Networking, and Cyber Safety.',
      hi: 'रिलेशनल डेटाबेस (प्राइमरी की, फॉरेन की), SQL कमांड्स (CREATE, SELECT, INSERT, UPDATE, DELETE), कंप्यूटर नेटवर्क तथा साइबर सुरक्षा।',
    },
    detailedNotes: [
      {
        heading: { en: 'Essential SQL Commands & Database Keys', hi: 'प्रमुख SQL कमांड्स एवं डेटाबेस कुंजियाँ' },
        body: {
          en: 'A Primary Key uniquely identifies every record (tuple) in a table and CANNOT be NULL or duplicate. A Foreign Key links two tables together to enforce Referential Integrity.',
          hi: 'प्राइमरी की (Primary Key) किसी तालिका की प्रत्येक पंक्ति की अद्वितीय पहचान करती है और कभी NULL या डुप्लीकेट नहीं हो सकती।',
        },
        keyPoints: [
          { en: 'DDL (Structure): CREATE, ALTER, DROP | DML (Data): SELECT, INSERT, UPDATE, DELETE.', hi: 'DDL (संरचना): CREATE, ALTER, DROP | DML (डेटा): SELECT, INSERT, UPDATE, DELETE।' },
          { en: 'Example Query: SELECT Name, Marks FROM Students WHERE Marks >= 90 ORDER BY Marks DESC;', hi: 'उदाहरण: SELECT Name, Marks FROM Students WHERE Marks >= 90 ORDER BY Marks DESC;' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'SQL Split', hi: 'SQL विभाजन' }, color: 'blue', points: [{ en: 'DDL: CREATE / ALTER / DROP', hi: 'DDL: CREATE / ALTER / DROP' }, { en: 'DML: SELECT / INSERT / UPDATE / DELETE', hi: 'DML: SELECT / INSERT / UPDATE / DELETE' }] },
    ],
    definitions: [
      { term: { en: 'Referential Integrity', hi: 'रेफरेंशियल इंटीग्रिटी' }, meaning: { en: 'Rule ensuring every Foreign Key value in a child table matches an existing Primary Key in the parent table.', hi: 'यह नियम कि चाइल्ड टेबल की प्रत्येक फॉरेन की पैरेंट टेबल की वैध प्राइमरी की से मेल खाए।' } },
    ],
    formulas: [
      { label: { en: 'SQL Query Syntax', hi: 'SQL चयन सिंटैक्स' }, expression: 'SELECT cols FROM table WHERE condition ORDER BY col;' },
    ],
    questions: [
      {
        id: 'it2-q1',
        qType: 'mcq',
        question: { en: 'Which SQL command is used to retrieve records from a database table?', hi: 'डेटाबेस तालिका से रिकॉर्ड प्राप्त करने के लिए किस SQL कमांड का उपयोग होता है?' },
        options: { en: ['INSERT', 'SELECT', 'UPDATE', 'CREATE'], hi: ['INSERT', 'SELECT', 'UPDATE', 'CREATE'] },
        correctIndex: 1,
        answer: { en: 'SELECT', hi: 'SELECT' },
        explanation: { en: 'SELECT is the DML query command for reading/filtering rows from tables.', hi: 'SELECT कमांड का उपयोग तालिका से डेटा पढ़ने व फ़िल्टर करने के लिए होता है।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },

  // ================= BOARD-SPECIFIC PRACTICALS & MAP GUIDE =================
  {
    id: 'spec-ch1',
    subjectId: 'board_special',
    branch: { en: 'Lab Practicals & Board Blueprint', hi: 'विज्ञान प्रैक्टिकल व बोर्ड गाइड' },
    chapterNumber: 1,
    title: { en: 'Class 10 Science Practical Manual & State Board Syllabus Guide', hi: 'कक्षा 10 विज्ञान प्रयोगशाला मैनुअल एवं राज्य बोर्ड परीक्षा गाइड' },
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: {
      en: 'High-scoring Science Lab Experiments (pH Paper Testing, Ohm’s Law Verification, Leaf Peel Stomata Slide, Concave Mirror Focal Length) and distinct scoring strategies for CBSE, UP, Bihar, MP, RBSE, and Maharashtra Boards.',
      hi: 'प्रमुख विज्ञान प्रैक्टिकल प्रयोग (pH पेपर परीक्षण, ओम का नियम सत्यापन, पत्ती की झिल्ली में रंध्र, अवतल दर्पण की फोकस दूरी) एवं विभिन्न राज्य बोर्डों की सटीक परीक्षा रणनीति।',
    },
    practicalActivity: {
      title: { en: 'Board Lab Practical: Temporary Mount of Leaf Peel to Show Stomata', hi: 'बोर्ड प्रैक्टिकल: पत्ती की झिल्ली की अस्थायी स्लाइड में रंध्र का अवलोकन' },
      aim: { en: 'Prepare a stained temporary mount of a leaf peel and observe stomata under a compound microscope.', hi: 'पत्ती की निचली सतह की झिल्ली से अभिरंजित स्लाइड तैयार कर सूक्ष्मदर्शी में रंध्र (Stomata) देखना।' },
      procedure: [
        { en: 'Peel a thin transparent lower epidermis layer from a fresh Tradescantia or Lily leaf.', hi: 'ताज़ी लिली या ट्रेडेस्कैंशिया पत्ती की निचली सतह से पारदर्शी पतली झिल्ली निकालें।' },
        { en: 'Stain with 2 drops of Safranin for 1 minute, wash excess stain, and mount with 1 drop of Glycerine.', hi: 'सैफ़्रेनिन की 2 बूँदों से अभिरंजित करें, अतिरिक्त रंग धोएँ और ग्लिसरीन की 1 बूँद डालकर कवरस्लिप लगाएँ।' },
        { en: 'Observe under low (10×) then high (45×) power: kidney-shaped Guard Cells with chloroplasts surround each stomatal pore.', hi: 'सूक्ष्मदर्शी में सेम के बीज के आकार की द्वार कोशिकाएँ (Guard Cells) एवं रंध्र छिद्र स्पष्ट दिखाई देते हैं।' },
      ],
      observation: { en: 'Bean-shaped guard cells containing green chloroplasts enclose the stomatal pore; Glycerine prevents the slide from drying out.', hi: 'क्लोरोप्लास्ट युक्त द्वार कोशिकाएँ रंध्र को घेरे रहती हैं; ग्लिसरीन स्लाइड को सूखने से रोकता है।' },
    },
    detailedNotes: [
      {
        heading: { en: 'Board-Wise Distinctions & Answer Writing Tips', hi: 'बोर्ड-वार विशेष निर्देश एवं उत्तर लेखन रणनीति' },
        body: {
          en: 'CBSE rewards Competency Case-Studies and neat labelled diagrams; UP Board (20 OMR) & Bihar Board (50% OMR) reward rapid MCQ accuracy; MP Board emphasizes Fill-in-the-blanks & One-Word objectives; Maharashtra SSC divides Maths & Science into Part 1 & Part 2.',
          hi: 'CBSE में केस-स्टडी व नामांकित चित्रों पर अंक मिलते हैं; यूपी व बिहार बोर्ड में ओएमआर बहुविकल्पीय गति महत्वपूर्ण है; एमपी बोर्ड में रिक्त स्थान व सत्य/असत्य और महाराष्ट्र में भाग-1 व भाग-2 विभाजन का ध्यान रखें।',
        },
        keyPoints: [
          { en: 'Mathematics: Always write Given → Formula → Substitution → Final Answer with Units (earns step-marking!).', hi: 'गणित: सदैव दिया है → सूत्र → मान प्रतिस्थापन → मात्रक सहित उत्तर लिखें (स्टेप मार्किंग मिलती है)।' },
          { en: 'Science: Underline balanced equations and draw pencil diagrams with right-aligned neat labels.', hi: 'विज्ञान: संतुलित समीकरण रेखांकित करें और पेंसिल से स्वच्छ नामांकित चित्र बनाएँ।' },
          { en: 'Social Science: Answer 3-mark and 5-mark questions in crisp numbered bullet points with historical dates/examples.', hi: 'सामाजिक विज्ञान: 3 व 5 अंक के उत्तर तिथियों व उदाहरणों के साथ बिंदुवार लिखें।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Full Marks Formula', hi: 'पूर्ण अंक रणनीति' }, color: 'green', points: [{ en: 'Step Marking + Units + Pencil Diagrams', hi: 'चरणबद्ध हल + मात्रक + पेंसिल चित्र' }] },
    ],
    definitions: [
      { term: { en: 'Safranin & Glycerine (Lab Viva)', hi: 'सैफ़्रेनिन व ग्लिसरीन (प्रैक्टिकल वाइवा)' }, meaning: { en: 'Safranin stains plant cell walls pink for contrast; Glycerine keeps the biological mount moist and prevents air bubbles.', hi: 'सैफ़्रेनिन पादप कोशिकाओं को गुलाबी रंग देता है; ग्लिसरीन स्लाइड को सूखने से बचाता है।' } },
    ],
    questions: [
      {
        id: 'spec1-q1',
        qType: 'mcq',
        question: { en: 'Why is glycerine used while mounting a leaf peel slide to observe stomata?', hi: 'रंध्र देखने हेतु पत्ती की झिल्ली की स्लाइड बनाते समय ग्लिसरीन का उपयोग क्यों किया जाता है?' },
        options: { en: ['To stain chloroplasts red', 'To prevent the peel from drying out', 'To dissolve guard cells', 'To kill bacteria'], hi: ['क्लोरोप्लास्ट को रंगने के लिए', 'झिल्ली को सूखने से बचाने के लिए', 'द्वार कोशिकाएँ गलाने के लिए', 'जीवाणु मारने के लिए'] },
        correctIndex: 1,
        answer: { en: 'To prevent the peel from drying out', hi: 'झिल्ली को सूखने से बचाने के लिए' },
        explanation: { en: 'Glycerine is hygroscopic and prevents evaporation so cells retain their turgid shape under microscope light.', hi: 'ग्लिसरीन नमी बनाए रखता है जिससे कोशिकाएँ सूक्ष्मदर्शी के नीचे सूखती नहीं हैं।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'PRACTICAL VIVA & BOARD MCQ',
      },
    ],
  },
];
