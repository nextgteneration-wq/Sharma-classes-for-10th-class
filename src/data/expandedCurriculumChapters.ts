import { Chapter } from '../types';

const ALL_BOARDS: ('cbse' | 'up' | 'bihar' | 'mp' | 'rbse' | 'maharashtra')[] = [
  'cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra',
];

type CompactSeed = {
  id: string;
  subjectId: string;
  bookId: string;
  branch: { en: string; hi: string };
  chapterNumber: number;
  title: { en: string; hi: string };
  summary: { en: string; hi: string };
  shortNotes: { en: string; hi: string }[];
  noteHeading: { en: string; hi: string };
  noteBody: { en: string; hi: string };
  keyPoints: { en: string; hi: string }[];
  defTerm: { en: string; hi: string };
  defMeaning: { en: string; hi: string };
  mcqQ: { en: string; hi: string };
  mcqOpts: { en: string[]; hi: string[] };
  mcqAnsIdx: number;
  mcqExp: { en: string; hi: string };
  saQ: { en: string; hi: string };
  saA: { en: string; hi: string };
  laQ?: { en: string; hi: string };
  laA?: { en: string; hi: string };
  accent: 'blue' | 'green' | 'orange' | 'purple';
};

function buildChapter(seed: CompactSeed): Chapter {
  const qs: Chapter['questions'] = [
    {
      id: `${seed.id}-mcq1`,
      qType: 'mcq',
      question: seed.mcqQ,
      options: seed.mcqOpts,
      correctIndex: seed.mcqAnsIdx,
      answer: {
        en: seed.mcqOpts.en[seed.mcqAnsIdx],
        hi: seed.mcqOpts.hi[seed.mcqAnsIdx],
      },
      explanation: seed.mcqExp,
      marks: 1,
      isPYQ: true,
      boardTag: 'CBSE / UP / State Board PYQ',
    },
    {
      id: `${seed.id}-sa1`,
      qType: 'sa',
      question: seed.saQ,
      answer: seed.saA,
      marks: 3,
      isImportant: true,
    },
  ];

  if (seed.laQ && seed.laA) {
    qs.push({
      id: `${seed.id}-la1`,
      qType: 'la',
      question: seed.laQ,
      answer: seed.laA,
      marks: 5,
      isImportant: true,
      boardTag: '5-Mark Board Exam Focus',
    });
  }

  return {
    id: seed.id,
    subjectId: seed.subjectId,
    bookId: seed.bookId,
    branch: seed.branch,
    chapterNumber: seed.chapterNumber,
    title: seed.title,
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: seed.summary,
    shortNotes: seed.shortNotes,
    detailedNotes: [
      {
        heading: seed.noteHeading,
        body: seed.noteBody,
        keyPoints: seed.keyPoints,
      },
    ],
    mindMap: [
      {
        heading: seed.noteHeading,
        color: seed.accent,
        points: seed.keyPoints.slice(0, 3),
      },
      {
        heading: { en: 'Quick Board Revision', hi: 'त्वरित बोर्ड पुनरावृत्ति' },
        color: 'blue',
        points: seed.shortNotes.slice(0, 3),
      },
    ],
    definitions: [
      {
        term: seed.defTerm,
        meaning: seed.defMeaning,
      },
    ],
    questions: qs,
  };
}

const EXPANDED_SEEDS: CompactSeed[] = [
  // =========================================================================
  // SOCIAL SCIENCE — REMAINING FULL TEXTBOOK CHAPTERS (ALL 4 NCERT BOOKS)
  // =========================================================================
  {
    id: 'sst-his-3',
    subjectId: 'sst',
    bookId: 'book-sst-history',
    branch: { en: 'History', hi: 'इतिहास' },
    chapterNumber: 7,
    title: { en: 'The Making of a Global World', hi: 'भूमंडलीकृत विश्व का बनना' },
    summary: {
      en: 'Ancient Silk Routes, food travels (potatoes, maize, chillies), conquest and disease in Americas, 19th-century indentured labour, Great Depression (1929), and Bretton Woods institutions.',
      hi: 'प्राचीन रेशम मार्ग (Silk Routes), भोजन की यात्रा (आलू, मक्का, मिर्च), अमेरिका विजय, गिरमिटिया मजदूर, 1929 की महामंदी एवं ब्रेटन वुड्स संस्थान।',
    },
    shortNotes: [
      { en: 'Silk Routes connected Asia with Europe and Northern Africa since before the Christian Era.', hi: 'रेशम मार्ग ईसा पूर्व से एशिया को यूरोप और उत्तरी अफ्रीका से जोड़ते थे।' },
      { en: 'Bretton Woods Conference (1944) established IMF and World Bank.', hi: '1944 के ब्रेटन वुड्स सम्मेलन ने IMF तथा विश्व बैंक की स्थापना की।' },
    ],
    noteHeading: { en: 'Silk Routes, Food Exchange & Global Trade', hi: 'रेशम मार्ग, खाद्य आदान-प्रदान एवं वैश्विक व्यापार' },
    noteBody: {
      en: 'Long before modern globalisation, Silk Routes linked China, India, Southeast Asia, and Europe through trade in silk, spices, textiles, precious metals, and cultural ideas like Buddhism. After Columbus reached the Americas, crops like potatoes, tomatoes, groundnuts, and maize transformed Asian and European diets.',
      hi: 'आधुनिक वैश्वीकरण से सदियों पहले रेशम मार्गों ने भारत, चीन और यूरोप को रेशम, मसालों, सूती वस्त्र और बौद्ध धर्म जैसे विचारों के माध्यम से जोड़ा। अमेरिका की खोज के बाद आलू, टमाटर, मूँगफली और मक्का विश्व भर में पहुँचे।',
    },
    keyPoints: [
      { en: 'Irish Potato Famine (1845–1849): Crop failure caused over 1 million deaths when poor peasants depended solely on potatoes.', hi: 'आयरलैंड का आलू अकाल (1845–49): आलू की फसल नष्ट होने से लाखों लोग भुखमरी के शिकार हुए।' },
      { en: 'Smallpox germs carried by Spanish conquerors proved more deadly than weapons in America.', hi: 'स्पेनिश विजेताओं के साथ पहुँचे चेचक के कीटाणु अमेरिका में हथियारों से अधिक घातक सिद्ध हुए।' },
    ],
    defTerm: { en: 'Silk Routes', hi: 'रेशम मार्ग (Silk Routes)' },
    defMeaning: { en: 'Ancient land and sea trade networks linking Asia with Europe and Africa for silk, spices, pottery, and cultural exchange.', hi: 'प्राचीन थल व जल व्यापारिक मार्ग जो एशिया को यूरोप और अफ्रीका से जोड़ते थे।' },
    mcqQ: { en: 'Which deadly disease helped Spanish conquerors colonise the Americas in the 16th century?', hi: '16वीं सदी में किस बीमारी ने स्पेनिश विजेताओं को अमेरिका पर कब्ज़ा करने में सहायता की?' },
    mcqOpts: { en: ['Malaria', 'Smallpox', 'Cholera', 'Typhoid'], hi: ['मलेरिया', 'चेचक (Smallpox)', 'हैजा', 'टाइफाइड'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'Indigenous Americans had no biological immunity against European smallpox germs.', hi: 'अमेरिका के मूल निवासियों में यूरोपीय चेचक के विरुद्ध रोग-प्रतिरोधक क्षमता नहीं थी।' },
    saQ: { en: 'How did the Silk Routes represent vibrant pre-modern trade and cultural links?', hi: 'रेशम मार्ग पूर्व-आधुनिक युग के व्यापारिक व सांस्कृतिक संबंधों के जीवंत उदाहरण कैसे थे?' },
    saA: { en: 'Chinese silk, Indian textiles & spices flowed westward while European gold & silver flowed to Asia. Along the same routes, Buddhist monks, Christian missionaries, and Muslim preachers spread ideas across continents.', hi: 'इन मार्गों से चीनी रेशम व भारतीय मसाले-कपड़े पश्चिम जाते थे और बदले में सोना-चाँदी एशिया आता था। इन्हीं मार्गों से बौद्ध भिक्षुओं व प्रचारकों ने सांस्कृतिक विचार फैलाए।' },
    accent: 'orange',
  },
  {
    id: 'sst-his-4',
    subjectId: 'sst',
    bookId: 'book-sst-history',
    branch: { en: 'History', hi: 'इतिहास' },
    chapterNumber: 8,
    title: { en: 'The Age of Industrialisation', hi: 'औद्योगीकरण का युग' },
    summary: {
      en: 'Proto-industrialisation before factories, Spinning Jenny, decline of Indian handloom weavers under East India Company Gomasthas, rise of early Indian entrepreneurs, and Swadeshi advertisements.',
      hi: 'आदि-औद्योगीकरण, स्पिनिंग जेनी, ईस्ट इंडिया कंपनी के गुमाश्तों द्वारा भारतीय बुनकरों का शोषण, प्रारंभिक भारतीय उद्यमी एवं स्वदेशी विज्ञापन।',
    },
    shortNotes: [
      { en: 'Proto-industrialisation: Large-scale rural production for international markets before factories.', hi: 'आदि-औद्योगीकरण: कारखानों से पूर्व ग्रामीण परिवारों द्वारा अंतर्राष्ट्रीय बाजार हेतु उत्पादन।' },
      { en: 'First cotton mill in India opened in Bombay (1854); first jute mill in Bengal (1855).', hi: 'भारत की पहली सूती कपड़ा मिल बंबई (1854) तथा पहली जूट मिल बंगाल (1855) में लगी।' },
    ],
    noteHeading: { en: 'Gomasthas, Weavers & Indian Industrialists', hi: 'गुमाश्ता व्यवस्था, बुनकर और भारतीय उद्योगपति' },
    noteBody: {
      en: 'To control Indian cloth trade, the East India Company appointed paid servants called Gomasthas to supervise weavers, collect supplies, and enforce advance-loan contracts. Later, Indian entrepreneurs like Dwarkanath Tagore, Jamsetjee Nusserwanjee Tata, and Seth Hukumchand built India’s first modern factories.',
      hi: 'ईस्ट इंडिया कंपनी ने बुनकरों पर प्रत्यक्ष नियंत्रण हेतु वेतनभोगी ‘गुमाश्ता’ नियुक्त किए। बाद में द्वारकानाथ टैगोर, जमशेदजी टाटा और सेठ हुकुमचंद ने भारत में आधुनिक उद्योगों की नींव रखी।',
    },
    keyPoints: [
      { en: 'James Hargreaves invented the Spinning Jenny (1764) to speed up spinning.', hi: 'जेम्स हरग्रीव्स ने 1764 में स्पिनिंग जेनी का आविष्कार किया।' },
      { en: 'Jobbers were trusted senior workers hired by mill owners to recruit village workers.', hi: 'जॉबर (Jobber) मिल मालिकों के विश्वस्त कर्मचारी होते थे जो गाँवों से मजदूर लाते थे।' },
    ],
    defTerm: { en: 'Gomastha', hi: 'गुमाश्ता (Gomastha)' },
    defMeaning: { en: 'Paid servant appointed by the East India Company to supervise Indian weavers, check cloth quality, and prevent them from selling to rival buyers.', hi: 'ईस्ट इंडिया कंपनी द्वारा नियुक्त वेतनभोगी कर्मचारी जो बुनकरों पर निगरानी रखता था।' },
    mcqQ: { en: 'Where was the first Indian cotton textile mill established in 1854?', hi: '1854 में भारत की पहली सूती वस्त्र मिल कहाँ स्थापित हुई थी?' },
    mcqOpts: { en: ['Calcutta', 'Bombay', 'Madras', 'Kanpur'], hi: ['कलकत्ता', 'बंबई (मुंबई)', 'मद्रास', 'कानपुर'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'Bombay’s first cotton mill was set up in 1854 and began production in 1856.', hi: 'बंबई में 1854 में पहली सूती कपड़ा मिल लगी थी।' },
    saQ: { en: 'Why did clashes frequently occur between Indian weavers and Company Gomasthas?', hi: 'भारतीय बुनकरों और कंपनी के गुमाश्तों के बीच टकराव क्यों होते थे?' },
    saA: { en: 'Gomasthas were outsiders with no village ties; they marched in with sepoys, punished weavers for delays, and forced them to sell exclusively to the Company at miserably low prices.', hi: 'गुमाश्ते बाहरी लोग थे जो सिपाहियों के साथ आकर देरी पर बुनकरों को दंडित करते थे और बहुत कम दाम पर कपड़ा देने को बाध्य करते थे।' },
    accent: 'orange',
  },
  {
    id: 'sst-his-5',
    subjectId: 'sst',
    bookId: 'book-sst-history',
    branch: { en: 'History', hi: 'इतिहास' },
    chapterNumber: 9,
    title: { en: 'Print Culture and the Modern World', hi: 'मुद्रण संस्कृति और आधुनिक दुनिया' },
    summary: {
      en: 'Woodblock printing in China & Japan, Johann Gutenberg’s movable-type printing press (1448), Martin Luther’s Reformation, print in India (Bengal Gazette, Vernacular Press Act 1878), and women’s literacy.',
      hi: 'चीन व जापान में वुडब्लॉक मुद्रण, योहान गुटेनबर्ग की प्रिंटिंग प्रेस (1448), भारत में मुद्रण (बंगाल गज़ट, वर्नाक्युलर प्रेस एक्ट 1878) तथा महिला शिक्षा।',
    },
    shortNotes: [
      { en: 'Diamond Sutra (868 AD) is the oldest surviving printed Japanese book.', hi: 'डायमंड सूत्र (868 ई.) जापान की सबसे पुरानी मुद्रित पुस्तक है।' },
      { en: 'Gutenberg printed the 42-line Bible using olive-press mechanics and lead metal moulds.', hi: 'गुटेनबर्ग ने जैतून प्रेस के मॉडल पर पहली प्रिंटिंग प्रेस बनाकर बाइबिल छापी।' },
    ],
    noteHeading: { en: 'Gutenberg Press & Indian Print Awakening', hi: 'गुटेनबर्ग प्रेस एवं भारत में मुद्रण क्रांति' },
    noteBody: {
      en: 'Printing first entered Goa with Portuguese missionaries in the mid-16th century. James Augustus Hickey began the Bengal Gazette (1780). Social reformers like Raja Rammohun Roy (Sambad Kaumudi) and Jyotiba Phule (Gulamgiri) used print to challenge caste oppression and promote women’s education.',
      hi: 'भारत में प्रिंटिंग प्रेस 16वीं सदी में पुर्तगाली धर्मप्रचारकों के साथ गोवा आई। राजा राममोहन राय ने ‘संवाद कौमुदी’ और ज्योतिबा फुले ने ‘गुलामगिरी’ द्वारा समाज सुधार एवं शिक्षा का प्रचार किया।',
    },
    keyPoints: [
      { en: 'Vernacular Press Act (1878) empowered British officials to censor seditious Indian-language newspapers.', hi: 'वर्नाक्युलर प्रेस एक्ट (1878) ने अंग्रेजों को भारतीय भाषाओं के अखबारों पर सेंसर लगाने का अधिकार दिया।' },
      { en: 'Rashsundari Debi wrote Amar Jiban (1876) — the first full-length autobiography in Bengali.', hi: 'रससुंदरी देवी ने 1876 में बंगाली भाषा की पहली आत्मकथा ‘आमार जीवन’ लिखी।' },
    ],
    defTerm: { en: 'Vernacular Press Act (1878)', hi: 'वर्नाक्युलर प्रेस एक्ट (1878)' },
    defMeaning: { en: 'Colonial law modeled on Irish Press Laws allowing British government to warn and confiscate Indian-language printing presses publishing nationalist criticism.', hi: '1878 का ब्रिटिश कानून जिसके तहत देशी भाषाई अखबारों की प्रेस जब्त की जा सकती थी।' },
    mcqQ: { en: 'Who wrote the famous Marathi book "Gulamgiri" (1871) against caste injustice?', hi: 'जाति प्रथा के अन्याय के विरुद्ध प्रसिद्ध पुस्तक "गुलामगिरी" (1871) किसने लिखी?' },
    mcqOpts: { en: ['B.R. Ambedkar', 'Jyotiba Phule', 'Raja Rammohun Roy', 'Bal Gangadhar Tilak'], hi: ['बी.आर. आंबेडकर', 'ज्योतिबा फुले', 'राजा राममोहन राय', 'बाल गंगाधर तिलक'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'Jyotiba Phule published Gulamgiri in 1871 critiquing caste inequalities.', hi: 'ज्योतिबा फुले ने 1871 में जातिगत भेदभाव पर ‘गुलामगिरी’ लिखी।' },
    saQ: { en: 'Explain Martin Luther’s remark: "Printing is the ultimate gift of God and the greatest one."', hi: 'मार्टिन लूथर ने क्यों कहा: "मुद्रण ईश्वर की दी हुई महानतम देन है"? ' },
    saA: { en: 'Luther’s Ninety-Five Theses printed in 1517 spread rapidly across Europe within weeks, sparking the Protestant Reformation and enabling ordinary people to read scriptures and question religious corruption.', hi: '1517 में लूथर की 95 स्थापनाएँ छपकर कुछ ही सप्ताह में पूरे यूरोप में फैल गईं, जिससे प्रोटेस्टेंट धर्मसुधार आंदोलन प्रारंभ हुआ।' },
    accent: 'orange',
  },
  {
    id: 'sst-geo-3',
    subjectId: 'sst',
    bookId: 'book-sst-geo',
    branch: { en: 'Geography', hi: 'भूगोल' },
    chapterNumber: 10,
    title: { en: 'Forest and Wildlife Resources & Biodiversity Conservation', hi: 'वन एवं वन्यजीव संसाधन तथा जैव विविधता संरक्षण' },
    summary: {
      en: 'Indian Wildlife Protection Act (1972), Project Tiger (1973), Reserved/Protected/Unclassed Forests, Chipko Movement, Beej Bachao Andolan, and Joint Forest Management (JFM).',
      hi: 'भारतीय वन्यजीव संरक्षण अधिनियम (1972), प्रोजेक्ट टाइगर (1973), आरक्षित/रक्षित/अवर्गीकृत वन, चिपको आंदोलन, बीज बचाओ आंदोलन एवं संयुक्त वन प्रबंधन (JFM)।',
    },
    shortNotes: [
      { en: 'Project Tiger launched in 1973 — key reserves: Corbett (UK), Sundarbans (WB), Bandhavgarh (MP), Sariska (RJ).', hi: 'प्रोजेक्ट टाइगर 1973 में शुरू — प्रमुख अभयारण्य: कॉर्बेट, सुंदरबन, बांधवगढ़, सरिस्का।' },
      { en: 'Madhya Pradesh has the largest area under permanent forests in India.', hi: 'भारत में स्थायी वनों का सर्वाधिक क्षेत्रफल मध्य प्रदेश में है।' },
    ],
    noteHeading: { en: 'Forest Categories & Community Conservation', hi: 'वनों का वर्गीकरण एवं सामुदायिक संरक्षण' },
    noteBody: {
      en: 'More than half of India’s forest land is declared Reserved Forests (most valuable for wildlife conservation). Community-led movements like the Himalayan Chipko Movement and Sacred Groves (देवस्थान / Devrai) prove that local participation is vital for ecological balance.',
      hi: 'भारत की आधी से अधिक वन भूमि ‘आरक्षित वन’ घोषित है। हिमालय का चिपको आंदोलन, राजस्थान में भैरोदेव डाकव सोंचुरी और पवित्र उपवन सिद्ध करते हैं कि जन-सहभागिता से ही वन संरक्षण सफल होता है।',
    },
    keyPoints: [
      { en: 'Reserved Forests (>50%), Protected Forests (~1/3rd), Unclassed Forests (NE India & parts of Gujarat).', hi: 'आरक्षित वन (>50%), रक्षित वन (लगभग एक-तिहाई), अवर्गीकृत वन (पूर्वोत्तर व गुजरात)।' },
      { en: 'Joint Forest Management (JFM) began formally in Odisha in 1988.', hi: 'संयुक्त वन प्रबंधन (JFM) का पहला औपचारिक प्रस्ताव 1988 में ओडिशा में पारित हुआ।' },
    ],
    defTerm: { en: 'Biodiversity', hi: 'जैव विविधता (Biodiversity)' },
    defMeaning: { en: 'Rich variety of flora, fauna, and microorganisms living together in an interdependent ecological system.', hi: 'पृथ्वी पर पाए जाने वाले पेड़-पौधों, जीव-जंतुओं व सूक्ष्मजीवों की परस्पर निर्भर विविधता।' },
    mcqQ: { en: 'In which year was the Indian Wildlife (Protection) Act implemented?', hi: 'भारतीय वन्यजीव (संरक्षण) अधिनियम किस वर्ष लागू किया गया था?' },
    mcqOpts: { en: ['1952', '1972', '1986', '1992'], hi: ['1952', '1972', '1986', '1992'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'The Wildlife Protection Act was enacted in 1972 to ban hunting and protect habitats.', hi: 'वन्यजीवों के शिकार पर रोक और आवास संरक्षण हेतु यह अधिनियम 1972 में लागू हुआ।' },
    saQ: { en: 'How have local Indian communities contributed to forest and wildlife conservation?', hi: 'भारतीय स्थानीय समुदायों ने वन और वन्यजीव संरक्षण में कैसे योगदान दिया है?' },
    saA: { en: 'Villagers in Sariska fought against mining; Alwar residents created the 1,200-hectare Bhairodev Dakav Sonchuri; Chipko activists hugged trees in Uttarakhand; and Bishnoi communities protect blackbucks and peacocks.', hi: 'सरिस्का में खनन विरोध, अलवर में भैरोदेव डाकव सोंचुरी, उत्तराखंड में चिपको आंदोलन और राजस्थान में बिश्नोई समाज द्वारा काले हिरण व नीलगाय की रक्षा इसके उत्कृष्ट उदाहरण हैं।' },
    accent: 'green',
  },
  {
    id: 'sst-geo-4',
    subjectId: 'sst',
    bookId: 'book-sst-geo',
    branch: { en: 'Geography', hi: 'भूगोल' },
    chapterNumber: 11,
    title: { en: 'Lifelines of National Economy (Transport, Ports & Trade)', hi: 'राष्ट्रीय अर्थव्यवस्था की जीवन रेखाएँ (परिवहन, बंदरगाह व व्यापार)' },
    summary: {
      en: 'Golden Quadrilateral Super Highways, National/State Highways, Indian Railways, Pipelines, Major Seaports (Kandla, Mumbai, Kochi, Vishakhapatnam, Paradip), Airways, and International Trade.',
      hi: 'स्वर्णिम चतुर्भुज महामार्ग, राष्ट्रीय राजमार्ग, भारतीय रेल, पाइपलाइन परिवहन, प्रमुख समुद्री बंदरगाह (कांडला, मुंबई, कोच्चि, विशाखापत्तनम, पारादीप) एवं अंतर्राष्ट्रीय व्यापार।',
    },
    shortNotes: [
      { en: 'Golden Quadrilateral connects Delhi–Kolkata–Chennai–Mumbai via 6-lane super highways (NHAI).', hi: 'स्वर्णिम चतुर्भुज दिल्ली–कोलकाता–चेन्नई–मुंबई को 6-लेन महामार्ग से जोड़ता है।' },
      { en: 'Kandla (Gujarat) was the first port developed after Independence; Vishakhapatnam is the deepest landlocked port.', hi: 'कांडला स्वतंत्रता के बाद विकसित पहला बंदरगाह तथा विशाखापत्तनम सबसे गहरा स्थलरुद्ध बंदरगाह है।' },
    ],
    noteHeading: { en: 'Roadways, Seaports & International Trade', hi: 'सड़क परिवहन, समुद्री पत्तन एवं अंतर्राष्ट्रीय व्यापार' },
    noteBody: {
      en: 'Roadways offer door-to-door service, lower construction costs, and can traverse hilly terrain better than railways. India’s 7,516.6 km coastline is served by 12 major seaports handling 95% of foreign trade by volume.',
      hi: 'सड़क परिवहन घर-घर सेवा देता है और पहाड़ी क्षेत्रों में भी निर्माण संभव है। भारत की 7,516.6 km लंबी तटरेखा पर 12 प्रमुख बंदरगाह देश का 95% विदेशी व्यापार सँभालते हैं।',
    },
    keyPoints: [
      { en: 'Border Roads Organisation (BRO, est. 1960) builds strategic roads in northern & north-eastern border zones.', hi: 'सीमा सड़क संगठन (BRO, 1960) सीमावर्ती दुर्गम क्षेत्रों में सामरिक सड़कें बनाता है।' },
      { en: 'Favourable Balance of Trade = Exports exceed Imports.', hi: 'अनुकूल व्यापार संतुलन = निर्यात का मूल्य आयात से अधिक होना।' },
    ],
    defTerm: { en: 'Golden Quadrilateral', hi: 'स्वर्णिम चतुर्भुज महामार्ग' },
    defMeaning: { en: 'Six-lane highway network maintained by NHAI linking Delhi, Kolkata, Chennai, and Mumbai along with North-South (Srinagar–Kanyakumari) and East-West (Silchar–Porbandar) corridors.', hi: 'NHAI द्वारा निर्मित 6-लेन महामार्ग जो दिल्ली, मुंबई, चेन्नई और कोलकाता को जोड़ता है।' },
    mcqQ: { en: 'Which is the deepest landlocked and well-protected seaport along India’s east coast?', hi: 'भारत के पूर्वी तट पर स्थित सबसे गहरा स्थलरुद्ध और सुरक्षित बंदरगाह कौन-सा है?' },
    mcqOpts: { en: ['Kandla', 'Mumbai', 'Vishakhapatnam', 'Marmagao'], hi: ['कांडला', 'मुंबई', 'विशाखापत्तनम', 'मारमागाओ'] },
    mcqAnsIdx: 2,
    mcqExp: { en: 'Vishakhapatnam (Andhra Pradesh) is India’s deepest landlocked port.', hi: 'विशाखापत्तनम (आंध्र प्रदेश) भारत का सबसे गहरा स्थलरुद्ध पत्तन है।' },
    saQ: { en: 'Give three reasons why Roadways still have an edge over Railways in India.', hi: 'भारत में रेल परिवहन की अपेक्षा सड़क परिवहन का महत्व क्यों अधिक है? तीन कारण लिखिए।' },
    saA: { en: '1. Construction cost of roads is much lower. 2. Roads can negotiate steep slopes and Himalayan mountains. 3. Roads provide economical door-to-door transport and act as feeder links to railway stations and ports.', hi: '1. सड़कों के निर्माण की लागत कम है। 2. ऊबड़-खाबड़ व पहाड़ी क्षेत्रों में सड़कें आसानी से बनती हैं। 3. यह घर-घर सेवा देती हैं और रेलवे स्टेशनों व बंदरगाहों को जोड़ती हैं।' },
    accent: 'blue',
  },
  {
    id: 'sst-civ-2',
    subjectId: 'sst',
    bookId: 'book-sst-civics',
    branch: { en: 'Political Science', hi: 'नागरिक शास्त्र' },
    chapterNumber: 12,
    title: { en: 'Gender, Religion and Caste & Political Parties', hi: 'जाति, धर्म और लैंगिक मसले एवं राजनीतिक दल' },
    summary: {
      en: 'Sexual division of labour, women’s political representation (33% Panchayati Raj & Nari Shakti Vandan), Secularism in India, Caste in politics, National vs State Political Parties, and Party Reforms.',
      hi: 'श्रम का लैंगिक विभाजन, महिलाओं का राजनीतिक प्रतिनिधित्व, भारतीय धर्मनिरपेक्षता, राजनीति में जाति, राष्ट्रीय व क्षेत्रीय राजनीतिक दल तथा दलीय सुधार।',
    },
    shortNotes: [
      { en: 'India is a Secular State: No official religion; Article 25 guarantees freedom to profess any religion.', hi: 'भारत एक धर्मनिरपेक्ष राज्य है — इसका कोई राजकीय धर्म नहीं है।' },
      { en: 'Anti-Defection Law prevents elected MLAs/MPs from switching parties after winning elections.', hi: 'दलबदल विरोधी कानून निर्वाचित प्रतिनिधियों को दल बदलने से रोकता है।' },
    ],
    noteHeading: { en: 'Secularism, Party System & Democratic Reforms', hi: 'धर्मनिरपेक्षता, दलीय प्रणाली एवं लोकतांत्रिक सुधार' },
    noteBody: {
      en: 'India follows a Multi-Party System to represent its vast social and geographical diversity. Political parties face four major challenges: lack of internal democracy, dynastic succession, money and muscle power, and lack of meaningful ideological choice.',
      hi: 'भारत की सामाजिक विविधता को प्रतिनिधित्व देने हेतु बहुदलीय व्यवस्था अपनाई गई है। राजनीतिक दलों के समक्ष आंतरिक लोकतंत्र का अभाव, वंशवाद, धन-बल का बढ़ता प्रभाव एवं विकल्पहीनता जैसी चार प्रमुख चुनौतियाँ हैं।',
    },
    keyPoints: [
      { en: 'Equal Remuneration Act (1976) mandates equal wages for equal work regardless of gender.', hi: 'समान पारिश्रमिक अधिनियम (1976) समान कार्य हेतु स्त्री-पुरुष को समान वेतन सुनिश्चित करता है।' },
      { en: 'Election Commission mandates mandatory asset & criminal affidavit filing by every candidate.', hi: 'चुनाव आयोग ने प्रत्येक उम्मीदवार के लिए संपत्ति व आपराधिक मामलों का शपथ-पत्र अनिवार्य किया है।' },
    ],
    defTerm: { en: 'Secular State', hi: 'धर्मनिरपेक्ष राज्य' },
    defMeaning: { en: 'A state that has no official religion, treats all religions equally, and prohibits discrimination on religious grounds.', hi: 'ऐसा राज्य जिसका कोई राजकीय धर्म न हो और सभी नागरिकों को धार्मिक स्वतंत्रता प्राप्त हो।' },
    mcqQ: { en: 'What fraction of seats are constitutionally reserved for women in local Panchayati Raj bodies in India?', hi: 'भारत के पंचायती राज निकायों में महिलाओं के लिए कितनी सीटें आरक्षित हैं?' },
    mcqOpts: { en: ['One-fourth', 'One-third', 'Half', 'One-fifth'], hi: ['एक-चौथाई', 'एक-तिहाई', 'आधी', 'एक-पाँचवीं'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'The 73rd/74th Constitutional Amendments reserved at least one-third (33%) of seats for women in local bodies.', hi: 'संविधान संशोधन द्वारा स्थानीय निकायों में कम से कम एक-तिहाई सीटें महिलाओं हेतु आरक्षित हैं।' },
    saQ: { en: 'State any three constitutional provisions that make India a Secular State.', hi: 'भारतीय संविधान के वे तीन प्रावधान लिखिए जो भारत को धर्मनिरपेक्ष राज्य बनाते हैं।' },
    saA: { en: '1. No official state religion. 2. Freedom for every citizen to profess, practice, and propagate any religion. 3. Prohibition of discrimination on grounds of religion while allowing state intervention to abolish social evils like untouchability.', hi: '1. भारत का कोई राजकीय धर्म नहीं है। 2. सभी नागरिकों को किसी भी धर्म को मानने व प्रचार की स्वतंत्रता। 3. धर्म के आधार पर भेदभाव का निषेध।' },
    accent: 'purple',
  },
  {
    id: 'sst-civ-3',
    subjectId: 'sst',
    bookId: 'book-sst-civics',
    branch: { en: 'Political Science', hi: 'नागरिक शास्त्र' },
    chapterNumber: 13,
    title: { en: 'Outcomes of Democracy', hi: 'लोकतंत्र के परिणाम' },
    summary: {
      en: 'Accountable, responsive and legitimate government, transparency (Right to Information), economic growth vs inequality, accommodation of social diversity, and dignity & freedom of citizens.',
      hi: 'उत्तरदायी, ज़िम्मेदार और वैध शासन, पारदर्शिता (सूचना का अधिकार), आर्थिक संवृद्धि व असमानता, सामाजिक विविधताओं में सामंजस्य तथा नागरिकों की गरिमा एवं आज़ादी।',
    },
    shortNotes: [
      { en: 'Transparency means citizens have the right and means to examine how government decisions were made.', hi: 'पारदर्शिता का अर्थ है कि नागरिक निर्णय-प्रक्रिया के नियम व कारणों की जाँच कर सकते हैं।' },
      { en: 'Democracy is superior to dictatorship in promoting human dignity and peaceful conflict resolution.', hi: 'नागरिकों की गरिमा और शांतिपूर्ण समाधान में लोकतंत्र किसी भी तानाशाही से श्रेष्ठ है।' },
    ],
    noteHeading: { en: 'Accountable, Responsive & Legitimate Government', hi: 'उत्तरदायी, ज़िम्मेदार एवं वैध सरकार' },
    noteBody: {
      en: 'Democratic decision-making may take slightly more time because it follows deliberation, debate, and constitutional procedures — yet those decisions are far more acceptable, transparent, and durable than arbitrary decrees of a dictatorship.',
      hi: 'लोकतांत्रिक निर्णय विचार-विमर्श व संवैधानिक प्रक्रिया के कारण थोड़ा समय अवश्य लेते हैं, परंतु वे अधिक पारदर्शी, जन-स्वीकार्य और स्थायी होते हैं।',
    },
    keyPoints: [
      { en: 'Legitimate Government: Elected by the people’s own vote in regular free and fair elections.', hi: 'वैध शासन: नियमित, स्वतंत्र व निष्पक्ष चुनावों द्वारा जनता की अपनी चुनी हुई सरकार।' },
      { en: 'Majority rule in democracy never means rule by a single religious or linguistic majority community.', hi: 'लोकतंत्र में बहुमत का अर्थ किसी धर्म या जाति का वर्चस्व नहीं, बल्कि हर फैसले में विभिन्न समूहों का सहमति-आधारित बहुमत है।' },
    ],
    defTerm: { en: 'Transparency', hi: 'पारदर्शिता (Transparency)' },
    defMeaning: { en: 'A citizen’s right to examine whether governmental decisions were taken through correct constitutional procedures.', hi: 'नागरिकों को यह जानने का अधिकार कि सरकारी फैसले सही प्रक्रिया से लिए गए हैं या नहीं।' },
    mcqQ: { en: 'Which is the most basic outcome of a democracy?', hi: 'लोकतंत्र का सबसे बुनियादी परिणाम क्या है?' },
    mcqOpts: { en: ['Fastest military decisions', 'Accountable and responsive government to citizens', 'Single-party rule', 'Zero taxes'], hi: ['तीव्र सैन्य निर्णय', 'नागरिकों के प्रति उत्तरदायी व ज़िम्मेदार सरकार', 'एकदलीय शासन', 'शून्य कर'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'Producing an accountable, responsive, and legitimate government is democracy’s foundational outcome.', hi: 'नागरिकों के प्रति उत्तरदायी और वैध शासन देना लोकतंत्र का मूल परिणाम है।' },
    saQ: { en: 'How does democracy stand much superior to any other form of government in promoting dignity and freedom of the individual?', hi: 'लोकतंत्र व्यक्ति की गरिमा और स्वतंत्रता को बढ़ावा देने में अन्य शासन व्यवस्थाओं से श्रेष्ठ कैसे है?' },
    saA: { en: 'Democracy constitutionally recognizes equality for historically disadvantaged groups (women and marginalised castes), giving them legal and moral force to fight discrimination — something impossible in non-democratic regimes.', hi: 'लोकतंत्र महिलाओं और वंचित वर्गों को संवैधानिक समानता व कानूनी अधिकार प्रदान करता है जिससे वे भेदभाव के विरुद्ध संघर्ष कर सकते हैं।' },
    accent: 'blue',
  },
  {
    id: 'sst-eco-2',
    subjectId: 'sst',
    bookId: 'book-sst-eco',
    branch: { en: 'Economics', hi: 'अर्थशास्त्र' },
    chapterNumber: 14,
    title: { en: 'Globalisation and the Indian Economy', hi: 'वैश्वीकरण और भारतीय अर्थव्यवस्था' },
    summary: {
      en: 'Multinational Corporations (MNCs), Foreign Investment, Trade Barriers & 1991 Economic Liberalisation in India, Role of WTO, Rapid Technology & IT impact, and Fair Globalisation.',
      hi: 'बहुराष्ट्रीय कंपनियाँ (MNCs), विदेशी निवेश, व्यापार अवरोधक व 1991 का आर्थिक उदारीकरण, WTO की भूमिका, सूचना प्रौद्योगिकी का प्रभाव तथा न्यायसंगत वैश्वीकरण।',
    },
    shortNotes: [
      { en: 'Globalisation = Rapid integration and interconnection between countries via trade, investment & technology.', hi: 'वैश्वीकरण = विभिन्न देशों के बीच व्यापार, निवेश व तकनीक द्वारा तीव्र एकीकरण।' },
      { en: '1991 Liberalisation: India removed import barriers so domestic firms could compete globally.', hi: '1991 उदारीकरण: भारत ने व्यापार अवरोधक हटाकर वैश्विक प्रतिस्पर्धा के द्वार खोले।' },
    ],
    noteHeading: { en: 'MNCs, Liberalisation (1991) & Information Technology', hi: 'बहुराष्ट्रीय कंपनियाँ, उदारीकरण एवं सूचना प्रौद्योगिकी' },
    noteBody: {
      en: 'MNCs set up factories where skilled labour, raw materials, and proximity to markets minimize costs. Rapid improvements in containerised shipping and Internet/IT communications have made India a global hub for software, engineering, and business services.',
      hi: 'बहुराष्ट्रीय कंपनियाँ सस्ते कुशल श्रम और बाज़ार की निकटता वाले देशों में उत्पादन करती हैं। कंटेनर परिवहन व इंटरनेट क्रांति ने भारत को आईटी व सेवाओं का वैश्विक केंद्र बनाया है।',
    },
    keyPoints: [
      { en: 'Trade Barrier example: Tax on imports (used to protect domestic industries initially).', hi: 'व्यापार अवरोधक का उदाहरण: आयात पर कर।' },
      { en: 'World Trade Organisation (WTO) aims to liberalise international trade.', hi: 'विश्व व्यापार संगठन (WTO) का उद्देश्य अंतर्राष्ट्रीय व्यापार को उदार बनाना है।' },
    ],
    defTerm: { en: 'Liberalisation', hi: 'उदारीकरण (Liberalisation)' },
    defMeaning: { en: 'Removing government-imposed trade barriers or restrictions on foreign trade and foreign investment.', hi: 'सरकार द्वारा विदेशी व्यापार और निवेश पर लगाए गए अवरोधों व प्रतिबंधों को हटाने की प्रक्रिया।' },
    mcqQ: { en: 'In which year did the Indian government adopt major economic liberalisation reforms removing trade barriers?', hi: 'भारत सरकार ने व्यापार अवरोधक हटाकर आर्थिक उदारीकरण नीति किस वर्ष प्रारंभ की?' },
    mcqOpts: { en: ['1947', '1975', '1991', '2005'], hi: ['1947', '1975', '1991', '2005'] },
    mcqAnsIdx: 2,
    mcqExp: { en: 'Starting around 1991, India removed most import barriers to boost quality and global integration.', hi: '1991 से भारत में उदारीकरण के तहत विदेशी व्यापार व निवेश के प्रतिबंध हटाए गए।' },
    saQ: { en: 'How has Information and Communication Technology (ICT) stimulated globalisation?', hi: 'सूचना एवं संचार प्रौद्योगिकी (ICT) ने वैश्वीकरण की प्रक्रिया को कैसे तीव्र किया है?' },
    saA: { en: 'Telecommunications, internet, satellites, and instant digital payments allow firms to coordinate design, customer support, and manufacturing across continents instantaneously at negligible cost.', hi: 'इंटरनेट, उपग्रह संचार और ई-बैंकिंग ने विभिन्न देशों के बीच डिज़ाइन, सेवाओं और उत्पादन समन्वय को तुरंत व अत्यंत सस्ता बना दिया है।' },
    accent: 'green',
  },

  // =========================================================================
  // ENGLISH — COMPLETE FIRST FLIGHT & FOOTPRINTS CHAPTERS
  // =========================================================================
  {
    id: 'eng-ch4',
    subjectId: 'english',
    bookId: 'book-eng-firstflight',
    branch: { en: 'First Flight — Prose', hi: 'प्रथम गद्य पाठ' },
    chapterNumber: 4,
    title: { en: 'Nelson Mandela: Long Walk to Freedom', hi: 'नेल्सन मंडेला: लॉन्ग वॉक टू फ़्रीडम' },
    summary: {
      en: 'Historic 10 May 1994 inauguration of South Africa’s first democratic non-racial government, apartheid trauma, definition of true courage, and twin obligations of every human being.',
      hi: '10 मई 1994 को दक्षिण अफ्रीका की प्रथम लोकतांत्रिक गैर-नस्लीय सरकार का शपथ-ग्रहण, रंगभेद (Apartheid) का अंत, सच्चे साहस की परिभाषा एवं दोहरे कर्तव्य।',
    },
    shortNotes: [
      { en: 'Courage is not the absence of fear, but the triumph over it.', hi: 'साहस भय का अभाव नहीं, बल्कि भय पर विजय प्राप्त करना है।' },
      { en: 'Both the oppressor and the oppressed are robbed of their humanity.', hi: 'अत्याचारी और अत्याचार सहने वाला दोनों अपनी मानवता खो देते हैं।' },
    ],
    noteHeading: { en: 'Inauguration at Pretoria & Mandela’s Ideals', hi: 'प्रिटोरिया शपथ-ग्रहण एवं मंडेला के आदर्श' },
    noteBody: {
      en: 'At the Union Buildings Amphitheatre in Pretoria, Nelson Mandela took oath as South Africa’s first Black President after 300 years of white rule. He declared that his country’s greatest wealth is not its minerals and gems, but its brave people.',
      hi: 'प्रिटोरिया के यूनियन बिल्डिंग्स में नेल्सन मंडेला ने दक्षिण अफ्रीका के पहले अश्वेत राष्ट्रपति के रूप में शपथ ली। उन्होंने कहा कि देश की सच्ची संपत्ति हीरे-खनिज नहीं, बल्कि उसके साहसी नागरिक हैं।',
    },
    keyPoints: [
      { en: 'Two National Anthems were sung to symbolise racial harmony ("Nkosi Sikelel -iAfrika" & "Die Stem").', hi: 'नस्लीय एकता के प्रतीक स्वरूप दो राष्ट्रगान गाए गए।' },
      { en: 'Twin Obligations: One to family/parents, second to one’s community and country.', hi: 'दोहरे कर्तव्य: पहला परिवार के प्रति, दूसरा अपने समाज व देश के प्रति।' },
    ],
    defTerm: { en: 'Apartheid', hi: 'रंगभेद (Apartheid)' },
    defMeaning: { en: 'Political system in South Africa that legally segregated and discriminated against people based on race.', hi: 'दक्षिण अफ्रीका की राजनीतिक प्रणाली जो नस्ल/रंग के आधार पर लोगों को अलग करती थी।' },
    mcqQ: { en: 'On which date did Nelson Mandela take oath as President of democratic South Africa?', hi: 'नेल्सन मंडेला ने लोकतांत्रिक दक्षिण अफ्रीका के राष्ट्रपति की शपथ किस तिथि को ली?' },
    mcqOpts: { en: ['15 August 1994', '10 May 1994', '26 January 1995', '2 October 1993'], hi: ['15 अगस्त 1994', '10 मई 1994', '26 जनवरी 1995', '2 अक्टूबर 1993'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'The historic inauguration took place on 10 May 1994 in Pretoria.', hi: 'ऐतिहासिक शपथ-ग्रहण समारोह 10 मई 1994 को प्रिटोरिया में हुआ था।' },
    saQ: { en: 'What does courage mean to Nelson Mandela?', hi: 'नेल्सन मंडेला के अनुसार साहस (Courage) का क्या अर्थ है?' },
    saA: { en: 'Mandela learned from his comrades that courage does not mean the absence of fear, but the triumph over fear. A brave person is not one who never feels afraid, but one who conquers that fear.', hi: 'मंडेला के अनुसार साहस डर का न होना नहीं, बल्कि डर पर विजय पाना है। बहादुर व्यक्ति वह है जो भय पर जीत हासिल करता है।' },
    accent: 'purple',
  },
  {
    id: 'eng-ch5',
    subjectId: 'english',
    bookId: 'book-eng-firstflight',
    branch: { en: 'First Flight — Prose', hi: 'प्रथम गद्य पाठ' },
    chapterNumber: 5,
    title: { en: 'From the Diary of Anne Frank & Two Stories About Flying', hi: 'फ्रॉम द डायरी ऑफ ऐन फ्रैंक एवं टू स्टोरीज़ अबाउट फ्लाइंग' },
    summary: {
      en: 'Young seagull overcoming fear of flying; mysterious Black Aeroplane guiding a Dakota pilot; and Anne Frank naming her diary "Kitty" ("Paper has more patience than people") and outwitting Mr. Keesing.',
      hi: 'नन्हे सीगल द्वारा उड़ने के भय पर विजय, रहस्यमयी ब्लैक एयरोप्लेन, तथा ऐन फ्रैंक की डायरी "किट्टी" ("कागज़ में लोगों से अधिक धैर्य होता है") व मिस्टर कीसिंग का प्रसंग।',
    },
    shortNotes: [
      { en: 'Anne Frank wrote "Paper has more patience than people" and named her diary Kitty.', hi: 'ऐन फ्रैंक ने अपनी डायरी को ‘किट्टी’ नाम दिया और लिखा कि कागज़ में लोगों से अधिक धैर्य है।' },
      { en: 'Hunger pushed the young seagull to dive off the ledge and discover his wings could fly.', hi: 'भूख ने नन्हे सीगल को चट्टान से छलाँग लगाने के लिए प्रेरित किया और उसने उड़ना सीख लिया।' },
    ],
    noteHeading: { en: 'Anne Frank’s Wit & Overcoming Self-Doubt', hi: 'ऐन फ्रैंक की हाज़िरजवाबी एवं आत्मविश्वास' },
    noteBody: {
      en: 'Because Anne talked incessantly in maths class, Mr. Keesing assigned three extra essays ("A Chatterbox", "An Incorrigible Chatterbox", and "Quack, Quack, Quack"). Anne responded with a clever humorous poem about ducklings, winning Mr. Keesing’s laughter and permission to talk.',
      hi: 'गणित कक्षा में अधिक बोलने पर मिस्टर कीसिंग ने ऐन को तीन निबंध दिए। तीसरे निबंध में ऐन ने बत्तख के बच्चों पर व्यंग्यात्मक कविता लिखी जिसे पढ़कर शिक्षक हँस पड़े और उसे कक्षा में बोलने की अनुमति मिल गई।',
    },
    keyPoints: [
      { en: 'Young Seagull theme: Self-belief conquers fear once we take the first bold leap.', hi: 'नन्हा सीगल संदेश: पहला साहसी कदम उठाते ही डर समाप्त हो जाता है।' },
      { en: 'Black Aeroplane theme: Unexplained faith and calm presence of mind in crisis.', hi: 'ब्लैक एयरोप्लेन संदेश: संकट में धैर्य और आशा ही मार्ग दिखाती है।' },
    ],
    defTerm: { en: 'Autobiographical Diary', hi: 'आत्मकथात्मक डायरी' },
    defMeaning: { en: 'First-person personal record of daily thoughts and historical reality, exemplified by Anne Frank’s wartime diary.', hi: 'दैनिक अनुभवों और विचारों का प्रथम-पुरुष व्यक्तिगत अभिलेख।' },
    mcqQ: { en: 'What name did Anne Frank give to her diary?', hi: 'ऐन फ्रैंक ने अपनी डायरी को क्या नाम दिया था?' },
    mcqOpts: { en: ['Margot', 'Kitty', 'Betty', 'Rosy'], hi: ['मार्गोट', 'किट्टी (Kitty)', 'बेट्टी', 'रोज़ी'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'Anne treated her diary as a true friend and lovingly named it Kitty.', hi: 'ऐन ने अपनी डायरी को सच्ची सहेली मानकर ‘किट्टी’ नाम दिया।' },
    saQ: { en: 'Why did Anne Frank say "Paper has more patience than people"?', hi: 'ऐन फ्रैंक ने क्यों कहा कि "कागज़ में लोगों से अधिक धैर्य होता है"?' },
    saA: { en: 'Anne felt people often grow impatient or judgmental when listening to others’ inner worries, whereas a diary listens silently without interrupting or revealing secrets.', hi: 'लोग दूसरों की भावनाएँ सुनते हुए जल्दी ऊब जाते हैं या आलोचना करते हैं, जबकि कागज़ बिना टोके व रहस्य खोले सब कुछ धैर्य से संजोता है।' },
    accent: 'purple',
  },
  {
    id: 'eng-ch6',
    subjectId: 'english',
    bookId: 'book-eng-firstflight',
    branch: { en: 'First Flight — Prose', hi: 'प्रथम गद्य पाठ' },
    chapterNumber: 6,
    title: { en: 'Glimpses of India, Madam Rides the Bus & The Sermon at Benares', hi: 'ग्लिम्प्सेज़ ऑफ इंडिया, मैडम राइड्स द बस एवं द सरमन एट बनारस' },
    summary: {
      en: 'Goa’s Pader bakers, Coorg’s coffee estates & Kodavu warriors, Assam’s tea gardens; 8-year-old Valli’s independent bus journey; and Gautama Buddha’s sermon to Kisa Gotami on mortality.',
      hi: 'गोवा के बेकर (पादेर), कुर्ग के कॉफी बागान, असम के चाय बागान; आठ वर्षीय वल्ली की बस यात्रा; तथा किसा गौतमी को गौतम बुद्ध का उपदेश।',
    },
    shortNotes: [
      { en: 'Goan baker’s traditional dress: Kabai (single-piece long frock); bread bangles = Bol.', hi: 'गोवा के बेकर की पारंपरिक पोशाक को ‘कबाई’ कहते थे।' },
      { en: 'Valli saved 60 paise by resisting toys and rides to travel 6 miles to town and back.', hi: 'वल्ली ने 60 पैसे बचाकर शहर तक अकेले बस यात्रा का सपना पूरा किया।' },
    ],
    noteHeading: { en: 'Cultural Heritage, Curiosity & Spiritual Wisdom', hi: 'सांस्कृतिक विरासत, जिज्ञासा एवं आध्यात्मिक सत्य' },
    noteBody: {
      en: 'Glimpses of India showcases regional vibrancy from Goa to Assam. In "Madam Rides the Bus", Valli’s excitement turns sobering when she sees a cheerful young cow lying dead on the road — introducing her to the fragility of life, a theme deepened in Buddha’s Sermon at Benares.',
      hi: '‘ग्लिम्प्सेज़ ऑफ इंडिया’ गोवा से असम तक भारत की सांस्कृतिक समृद्धि दिखाता है। वल्ली की बस यात्रा में सड़क पर मृत गाय को देखना उसे जीवन की क्षणभंगुरता का अनुभव कराता है, जिसे बुद्ध का बनारस उपदेश दार्शनिक गहराई देता है।',
    },
    keyPoints: [
      { en: 'Coorg (Kodagu) is Karnataka’s smallest district; River Kaveri originates in its hills.', hi: 'कुर्ग कर्नाटक का सबसे छोटा जिला है और कावेरी नदी यहीं से निकलती है।' },
      { en: 'Buddha’s lesson: Like ripe fruits or earthen vessels, all mortals eventually perish; peace comes from letting go of selfish sorrow.', hi: 'बुद्ध का संदेश: पके फल और मिट्टी के घड़ों की भाँति सभी नश्वर हैं; शोक त्यागकर ही शांति मिलती है।' },
    ],
    defTerm: { en: 'Sermon', hi: 'उपदेश (Sermon)' },
    defMeaning: { en: 'A moral or spiritual discourse delivering universal life wisdom, such as Buddha’s first sermon at Benares.', hi: 'जीवन के शाश्वत नैतिक या आध्यात्मिक सत्य को स्पष्ट करने वाला प्रवचन।' },
    mcqQ: { en: 'How much money did Valli save in total for her two-way bus journey?', hi: 'वल्ली ने अपनी आने-जाने की बस यात्रा के लिए कुल कितने पैसे बचाए थे?' },
    mcqOpts: { en: ['30 paise', '60 paise', '80 paise', '1 rupee'], hi: ['30 पैसे', '60 पैसे', '80 पैसे', '1 रुपया'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'One-way fare was 30 paise, so Valli carefully saved 60 paise for both ways.', hi: 'एक तरफ का किराया 30 पैसे था, अतः वल्ली ने कुल 60 पैसे बचाए थे।' },
    saQ: { en: 'What did Kisa Gotami learn when she went door to door for mustard seeds?', hi: 'घर-घर सरसों के दाने माँगने पर किसा गौतमी ने क्या सीखा?' },
    saA: { en: 'She realized no household was untouched by death. This ended her selfish grief and taught her that mortality is a universal law of nature.', hi: 'उसे समझ आया कि कोई भी घर मृत्यु से अछूता नहीं है; मृत्यु प्रकृति का शाश्वत नियम है।' },
    accent: 'purple',
  },
  {
    id: 'eng-ch7',
    subjectId: 'english',
    bookId: 'book-eng-footprints',
    branch: { en: 'Footprints Without Feet', hi: 'फ़ुटप्रिंट्स विदाउट फ़ीट' },
    chapterNumber: 7,
    title: { en: 'A Triumph of Surgery, The Thief’s Story & Bholi', hi: 'अ ट्रायम्फ ऑफ सर्जरी, द थीफ़्स स्टोरी एवं भोली' },
    summary: {
      en: 'Dr. Herriot curing pampered dog Tricki with diet & exercise; Anil’s silent trust reforming 15-year-old thief Hari Singh; Matilda’s vanity in The Necklace; and education empowering Bholi.',
      hi: 'डॉ. हेरियट द्वारा बिना सर्जरी ट्रिकी का उपचार, अनिल के विश्वास से चोर हरि सिंह का हृदय परिवर्तन, द नेकलेस में मटिल्डा का अहंकार, तथा शिक्षा द्वारा भोली का सशक्तिकरण।',
    },
    shortNotes: [
      { en: 'Tricki needed no medicine — only 2 days of water, regular exercise, and balanced meals.', hi: 'ट्रिकी को किसी दवा की नहीं, केवल संतुलित आहार और व्यायाम की आवश्यकता थी।' },
      { en: 'Hari Singh returned the stolen ₹600 because he valued Anil’s trust and learning to read & write.', hi: 'हरि सिंह ने शिक्षा और अनिल के विश्वास के महत्व को समझकर चुराए गए 600 रुपये लौटा दिए।' },
    ],
    noteHeading: { en: 'Character Transformations Across Footprints Without Feet', hi: 'पूरक पाठों में मानवीय मूल्यों और चरित्र का रूपांतरण' },
    noteBody: {
      en: 'Footprints Without Feet weaves memorable human lessons: excessive pampering harms (Mrs. Pumphrey), kindness reforms better than punishment (Anil & Hari Singh), false pride ruins peace (Matilda in The Necklace), and true education gives girls dignity and courage (Bholi).',
      hi: 'इन कथाओं में गहन जीवन मूल्य छिपे हैं — अत्यधिक लाड़-प्यार हानिकारक है, विश्वास व करुणा अपराधी का हृदय बदल देती है, दिखावा दुख देता है और शिक्षा बालिकाओं को स्वाभिमान व साहस देती है।',
    },
    keyPoints: [
      { en: 'The Necklace Irony: Matilda worked 10 years to pay 36,000 francs for a necklace that was actually fake (500 francs)!', hi: 'द नेकलेस की विडंबना: मटिल्डा ने 10 वर्ष कष्ट सहकर 36,000 फ्रैंक चुकाए जबकि असली हार नकली (500 फ्रैंक) था।' },
      { en: 'Bholi’s real name was Sulekha; she courageously rejected greedy Bishamber’s dowry demand.', hi: 'भोली का वास्तविक नाम सुलेखा था; उसने दहेज लोभी बिशंभर से विवाह अस्वीकार कर दिया।' },
    ],
    defTerm: { en: 'Convalescing', hi: 'स्वास्थ्य-लाभ (Convalescing)' },
    defMeaning: { en: 'Gradually recovering health and strength after illness or weakness.', hi: 'बीमारी या कमज़ोरी के बाद धीरे-धीरे स्वास्थ्य में सुधार होना।' },
    mcqQ: { en: 'Why did Hari Singh come back to Anil with the stolen money?', hi: 'हरि सिंह चुराए हुए पैसे लेकर अनिल के पास वापस क्यों लौट आया?' },
    mcqOpts: { en: ['He missed the train and felt guilty', 'He wanted to learn to read and write and become a respected man', 'Police caught him', 'The notes were fake'], hi: ['उसकी ट्रेन छूट गई', 'वह पढ़ना-लिखना सीखकर सम्मानजनक जीवन जीना चाहता था', 'पुलिस ने पकड़ लिया', 'नोट नकली थे'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'Hari realized stolen money runs out quickly, but Anil’s education could bring him lasting respect.', hi: 'हरि ने समझा कि शिक्षा उसे जीवन भर सम्मान और ईमानदार आजीविका दे सकती है।' },
    saQ: { en: 'Why does Mrs. Pumphrey think the dog’s recovery is "a triumph of surgery"?', hi: 'मिसेज़ पम्फ्री ने ट्रिकी के ठीक होने को "शल्य चिकित्सा की विजय" क्यों कहा?' },
    saA: { en: 'Within two weeks at Dr. Herriot’s clinic, lethargic bloated Tricki became an agile, muscular dog purely through strict diet and play — without any real operation, yet Mrs. Pumphrey assumed miraculous surgery cured him.', hi: 'बिना किसी ऑपरेशन के केवल संतुलित आहार और व्यायाम से दो सप्ताह में ट्रिकी फुर्तीला हो गया, जिसे मिसेज़ पम्फ्री ने चमत्कारी सर्जरी समझा।' },
    accent: 'purple',
  },

  // =========================================================================
  // HINDI — COMPLETE KSHITIJ & KRITIKA CHAPTERS
  // =========================================================================
  {
    id: 'hin-ch3',
    subjectId: 'hindi',
    bookId: 'book-hin-kshitij',
    branch: { en: 'Kshitij — Kavya', hi: 'क्षितिज — काव्य खंड' },
    chapterNumber: 3,
    title: { en: 'Ram-Lakshman-Parashuram Samvad (तुलसीदास)', hi: 'राम-लक्ष्मण-परशुराम संवाद (तुलसीदास)' },
    summary: {
      en: 'Avadhi verses from Ramcharitmanas (Bal Kand) depicting Shiv-Dhanush Bhang, Parashuram’s fiery anger, Ram’s serene humility, and Lakshman’s sharp witty replies.',
      hi: 'रामचरितमानस के बालकांड से अवधी भाषा में संकलित शिव-धनुष भंग प्रसंग, परशुराम का क्रोध, श्रीराम की विनम्रता तथा लक्ष्मण के व्यंग्यपूर्ण वचन।',
    },
    shortNotes: [
      { en: 'भाषा: साहित्यिक अवधी; छंद: चौपाई एवं दोहा; रस: वीर एवं रौद्र रस।', hi: 'भाषा: अवधी; छंद: चौपाई व दोहा; रस: वीर, रौद्र व हास्य रस।' },
      { en: 'लक्ष्मण का व्यंग्य: "इहाँ कुम्हड़बतिया कोउ नाहीं, जे तरजनी देखि मरि जाहीं।"', hi: 'लक्ष्मण कहते हैं कि यहाँ कोई छुईमुई या कद्दू का कोमल फल नहीं है जो तर्जनी देख मुरझा जाए।' },
    ],
    noteHeading: { en: 'श्रीराम का विनय एवं लक्ष्मण-परशुराम संवाद', hi: 'श्रीराम की विनम्रता एवं वीर योद्धा के लक्षण' },
    noteBody: {
      en: 'शिव धनुष टूटने पर क्रोधित परशुराम को श्रीराम अत्यंत विनम्रता से शांत करते हुए कहते हैं कि धनुष तोड़ने वाला आपका ही कोई दास होगा। वहीं लक्ष्मण व्यंग्यपूर्वक समझाते हैं कि सच्चे शूरवीर युद्धभूमि में पराक्रम दिखाते हैं, केवल वचनों से अपनी प्रशंसा नहीं करते।',
      hi: 'शिव धनुष टूटने पर क्रोधित परशुराम को श्रीराम अत्यंत विनम्रता से शांत करते हुए कहते हैं कि धनुष तोड़ने वाला आपका ही कोई दास होगा। वहीं लक्ष्मण व्यंग्यपूर्वक समझाते हैं कि सच्चे शूरवीर युद्धभूमि में पराक्रम दिखाते हैं, केवल वचनों से अपनी प्रशंसा नहीं करते।',
    },
    keyPoints: [
      { en: 'रघुकुल की परंपरा: देवता, ब्राह्मण, भक्त और गाय पर वीरता नहीं दिखाई जाती।', hi: 'रघुकुल की मर्यादा: सुर, महिसुर, हरिजन अरु गाई पर शूरता नहीं दिखाई जाती।' },
      { en: 'विश्वामित्र ने मन ही मन सोचा कि परशुराम श्रीराम-लक्ष्मण को सामान्य क्षत्रिय समझ रहे हैं।', hi: 'विश्वामित्र ने मन में हँसकर सोचा कि परशुराम लोहे की खाँड़ को गन्ने की खाँड़ समझ बैठे हैं।' },
    ],
    defTerm: { en: 'कुम्हड़बतिया (अवधी शब्दार्थ)', hi: 'कुम्हड़बतिया' },
    defMeaning: { en: 'काशीफल (कद्दू) का अत्यंत कोमल छोटा फल — लक्ष्मण ने निर्बलता के व्यंग्य प्रतीक रूप में प्रयोग किया।', hi: 'काशीफल (कद्दू) का अत्यंत कोमल छोटा फल — निर्बलता के प्रतीक रूप में प्रयुक्त।' },
    mcqQ: { en: '"राम-लक्ष्मण-परशुराम संवाद" रामचरितमानस के किस कांड से लिया गया है?', hi: '"राम-लक्ष्मण-परशुराम संवाद" रामचरितमानस के किस कांड से संकलित है?' },
    mcqOpts: { en: ['अयोध्याकांड', 'बालकांड', 'सुंदरकांड', 'लंकाकांड'], hi: ['अयोध्याकांड', 'बालकांड', 'सुंदरकांड', 'लंकाकांड'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'सीता स्वयंवर और धनुष भंग का यह प्रसंग तुलसीदास के बालकांड में वर्णित है।', hi: 'सीता स्वयंवर प्रसंग रामचरितमानस के बालकांड का अंश है।' },
    saQ: { en: 'परशुराम के क्रोध करने पर श्रीराम और लक्ष्मण की प्रतिक्रियाओं में क्या अंतर था?', hi: 'परशुराम के क्रोध करने पर श्रीराम और लक्ष्मण की प्रतिक्रियाओं में क्या अंतर था?' },
    saA: { en: 'श्रीराम अत्यंत शांत, धैर्यवान और मृदुभाषी बनकर जल के समान क्रोध शांत करते हैं, जबकि लक्ष्मण उग्र व व्यंग्यपूर्ण तर्कों से परशुराम के क्रोध को और बढ़ा देते हैं।', hi: 'श्रीराम शांत व विनम्र वाणी से क्रोध शांत करते हैं, जबकि लक्ष्मण व्यंग्य व तर्कशील वाणी से परशुराम को उत्तर देते हैं।' },
    accent: 'orange',
  },
  {
    id: 'hin-ch4',
    subjectId: 'hindi',
    bookId: 'book-hin-kshitij',
    branch: { en: 'Kshitij — Kavya', hi: 'क्षितिज — काव्य खंड' },
    chapterNumber: 4,
    title: { en: 'Utsah, At Nahi Rahi Hai (निराला) & Yah Danturit Muskan (नागार्जुन)', hi: 'उत्साह, अट नहीं रही है (निराला) एवं यह दंतुरित मुसकान (नागार्जुन)' },
    summary: {
      en: 'Suryakant Tripathi Nirala’s revolutionary rain-cloud call ("बादल, गरजो!") and Phagun’s enchanting beauty, paired with Nagarjun’s tender poem celebrating a baby’s toothy smile and "Fasal".',
      hi: 'सूर्यकांत त्रिपाठी ‘निराला’ का क्रांति-आह्वान गीत ‘उत्साह’ व फागुन सौंदर्य ‘अट नहीं रही है’, तथा नागार्जुन की वात्सल्य कविता ‘यह दंतुरित मुसकान’ एवं ‘फसल’।',
    },
    shortNotes: [
      { en: '‘उत्साह’ में बादल पीड़ित-प्यासे जन की आकांक्षा पूर्ति तथा नई क्रांति व नवजीवन के प्रतीक हैं।', hi: '‘उत्साह’ में बादल नवजीवन व क्रांति-चेतना के प्रतीक हैं।' },
      { en: '‘फसल’ कविता के अनुसार फसल नदियों के पानी, लाखों हाथों के स्पर्श, मिट्टी के गुणधर्म व सूर्य-वायु का परिणाम है।', hi: 'फसल पानी, मिट्टी, सूर्य की किरणों, हवा और किसानों के परिश्रम का सामूहिक फल है।' },
    ],
    noteHeading: { en: 'बादल का क्रांति स्वरूप एवं वात्सल्य भाव', hi: 'निराला की क्रांति-चेतना एवं नागार्जुन का वात्सल्य' },
    noteBody: {
      en: 'कवि निराला बादल से रिमझिम बरसने के बजाय गरजकर बरसने का आह्वान करते हैं ताकि समाज में नया जोश व परिवर्तन आए। नागार्जुन शिशु की दंतुरित मुसकान को इतना जीवंत बताते हैं कि वह कठोर पत्थर जैसे हृदय को भी पिघलाकर जल बना सकती है।',
      hi: 'कवि निराला बादल से रिमझिम बरसने के बजाय गरजकर बरसने का आह्वान करते हैं ताकि समाज में नया जोश व परिवर्तन आए। नागार्जुन शिशु की दंतुरित मुसकान को इतना जीवंत बताते हैं कि वह कठोर पत्थर जैसे हृदय को भी पिघलाकर जल बना सकती है।',
    },
    keyPoints: [
      { en: '‘अट नहीं रही है’ में फागुन मास की मादक सुगंध व रंग-बिरंगे फूलों का मानवीकरण है।', hi: 'फागुन की आभा इतनी असीम है कि प्रकृति में समा नहीं पा रही।' },
      { en: '‘यह दंतुरित मुसकान’ में शिशु के धूल-धूसरित शरीर को कमल के फूल के समान बताया गया है।', hi: 'शिशु का धूल से सना शरीर झोंपड़ी में खिले कमल के समान सुंदर लगता है।' },
    ],
    defTerm: { en: 'दंतुरित मुसकान', hi: 'दंतुरित मुसकान' },
    defMeaning: { en: 'नन्हे शिशु के नए-नए निकले छोटे दाँतों वाली निश्छल और मनमोहक मुसकान।', hi: 'नन्हे शिशु के नए निकले दाँतों वाली निश्छल मुसकान।' },
    mcqQ: { en: '‘उत्साह’ कविता में कवि निराला ने किसे संबोधित किया है?', hi: '‘उत्साह’ कविता में कवि निराला ने किसे संबोधित किया है?' },
    mcqOpts: { en: ['सूर्य को', 'बादल को', 'नदी को', 'पर्वत को'], hi: ['सूर्य को', 'बादल को', 'नदी को', 'पर्वत को'] },
    mcqAnsIdx: 1,
    mcqExp: { en: '‘उत्साह’ एक आह्वान गीत है जो बादलों को संबोधित है।', hi: '‘उत्साह’ बादलों को संबोधित आह्वान गीत है।' },
    saQ: { en: 'कवि नागार्जुन के अनुसार ‘फसल’ क्या है?', hi: 'कवि नागार्जुन के अनुसार ‘फसल’ क्या है?' },
    saA: { en: 'फसल केवल प्रकृति की देन नहीं, बल्कि अनेक नदियों के जल, विविध मिट्टियों के गुण, सूर्य के प्रकाश, हवा की थिरकन और करोड़ों किसानों के परिश्रम का सामूहिक रूपांतरण है।', hi: 'फसल नदियों के पानी, मिट्टी के गुण, धूप-हवा तथा करोड़ों किसानों के श्रम का संमिलित फल है।' },
    accent: 'orange',
  },
  {
    id: 'hin-ch5',
    subjectId: 'hindi',
    bookId: 'book-hin-kshitij',
    branch: { en: 'Kshitij — Gadya', hi: 'क्षितिज — गद्य खंड' },
    chapterNumber: 5,
    title: { en: 'Balgobin Bhagat (रामवृक्ष बेनीपुरी) & Lakhnavi Andaz (यशपाल)', hi: 'बालगोबिन भगत एवं लखनवी अंदाज़' },
    summary: {
      en: 'Portrayal of Grihastha saint Balgobin Bhagat who broke social taboos (widow remarriage, daughter-in-law lighting pyre) and Yashpal’s satire on hollow feudal show-off in Lakhnavi Andaz.',
      hi: 'गृहस्थ संत बालगोबिन भगत द्वारा सामाजिक रूढ़ियों का खंडन (विधवा पुनर्विवाह, पुत्रवधू से मुखाग्नि) तथा ‘लखनवी अंदाज़’ में झूठी नवाबी शान पर यशपाल का व्यंग्य।',
    },
    shortNotes: [
      { en: 'भगत जी गृहस्थ होते हुए भी साधु की सभी परिभाषाओं पर खरे उतरते थे — कभी झूठ नहीं बोलते थे।', hi: 'भगत जी कबीर को साहब मानते थे और आडंबरहीन सात्विक जीवन जीते थे।' },
      { en: 'नवाब साहब ने खीरे को केवल सूँघकर खिड़की से बाहर फेंक दिया — झूठी रईसी का प्रतीक।', hi: '‘लखनवी अंदाज़’ पतनशील सामंती वर्ग की बनावटी जीवनशैली पर व्यंग्य है।' },
    ],
    noteHeading: { en: 'सामाजिक सुधारक भगत जी एवं सामंती दिखावे पर व्यंग्य', hi: 'भगत जी का सुधारवादी दृष्टिकोण एवं व्यंग्य विश्लेषण' },
    noteBody: {
      en: 'बालगोबिन भगत ने बेटे की मृत्यु पर शोक न मनाकर आत्मा-परमात्मा के मिलन का उत्सव मनाया और पुत्रवधू से चिता को आग दिलवाकर व उसके पुनर्विवाह का आदेश देकर समाज को क्रांतिकारी संदेश दिया। दूसरी ओर ‘लखनवी अंदाज़’ दिखाता है कि बिना विचार व पात्र के कहानी नहीं लिखी जा सकती।',
      hi: 'बालगोबिन भगत ने बेटे की मृत्यु पर पुत्रवधू से मुखाग्नि दिलवाकर व उसके पुनर्विवाह का आदेश देकर रूढ़ियों को तोड़ा। ‘लखनवी अंदाज़’ दर्शाता है कि वास्तविक जीवन और विचार के बिना साहित्य संभव नहीं।',
    },
    keyPoints: [
      { en: 'भगत जी हर वर्ष 30 कोस पैदल चलकर गंगा स्नान के लिए जाते थे।', hi: 'भगत जी संत समागम व गंगा स्नान हेतु पैदल यात्रा करते थे।' },
      { en: 'नवाब साहब ने खीरा धोया, छीला, नमक-मिर्च लगाया पर खाया नहीं।', hi: 'नवाब साहब ने दिखावटी तहज़ीब में खीरे को केवल सूँघकर फेंक दिया।' },
    ],
    defTerm: { en: 'रेखाचित्र (Sketch)', hi: 'रेखाचित्र विधा' },
    defMeaning: { en: 'गद्य की वह विधा जिसमें शब्दों के माध्यम से किसी व्यक्ति के व्यक्तित्व का सजीव चित्र खींचा जाए (जैसे बालगोबिन भगत)।', hi: 'शब्दों द्वारा किसी व्यक्तित्व का सजीव चित्रण करने वाली गद्य विधा।' },
    mcqQ: { en: 'बालगोबिन भगत अपने खेत की पैदावार पहले कहाँ भेंट करते थे?', hi: 'बालगोबिन भगत अपने खेत की पैदावार पहले कहाँ ले जाते थे?' },
    mcqOpts: { en: ['गाँव के जमींदार को', 'कबीरपंथी मठ में', 'बाज़ार में', 'मंदिर में'], hi: ['जमींदार को', 'कबीरपंथी मठ में', 'बाज़ार में', 'मंदिर में'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'वे पूरी उपज कबीरपंथी मठ में अर्पित करते और जो प्रसाद रूप में मिलता उसी से गुज़ारा करते।', hi: 'वे खेत की उपज कबीरपंथी मठ में भेंट करते और प्रसाद रूप में मिली सामग्री से निर्वाह करते थे।' },
    saQ: { en: 'बालगोबिन भगत की किन विशेषताओं ने उन्हें गृहस्थ होते हुए भी साधु बना दिया?', hi: 'भगत जी गृहस्थ होते हुए भी साधु क्यों कहलाते थे?' },
    saA: { en: 'सत्यवादिता, किसी की वस्तु बिना पूछे न छूना, कबीर के प्रति अनन्य भक्ति, सामाजिक रूढ़ियों का विरोध तथा आडंबरहीन सादगी उन्हें सच्चा साधु बनाती थी।', hi: 'सत्यवादिता, अपरिग्रह, कबीर भक्ति और रूढ़ि-विरोधी जीवनशैली उन्हें सच्चा साधु बनाती थी।' },
    accent: 'orange',
  },
  {
    id: 'hin-ch6',
    subjectId: 'hindi',
    bookId: 'book-hin-kritika',
    branch: { en: 'Kritika', hi: 'कृतिका भाग-2' },
    chapterNumber: 6,
    title: { en: 'Mata ka Anchal (शिवपूजन सहाय) & Sana-Sana Hath Jodi (मधु कांकरिया)', hi: 'माता का अँचल एवं साना-साना हाथ जोड़ि (कृतिका)' },
    summary: {
      en: 'Nostalgic rural childhood of Bholanath seeking safety in his mother’s lap when frightened by a snake, plus Madhu Kankaria’s travelogue of Gangtok, Sikkim’s Himalayas, and mountain women’s resilience.',
      hi: 'भोलानाथ का ग्रामीण बचपन व विपदा में माँ के आँचल की शरण (‘माता का अँचल’) तथा मधु कांकरिया का गंतोक-सिक्किम हिमालय यात्रा वृत्तांत (‘साना-साना हाथ जोड़ि’)।',
    },
    shortNotes: [
      { en: 'भोलानाथ का वास्तविक नाम तारकेश्वरनाथ था; पिता से अत्यधिक लगाव होने पर भी डरने पर वह माँ की शरण में गया।', hi: 'विपदा के क्षण में बच्चे को माँ के आँचल में ही सर्वाधिक सुरक्षा का अनुभव होता है।' },
      { en: 'गंतोक को "मेहनतकश बादशाहों का शहर" कहा गया है; नेपाली प्रार्थना ‘साना-साना हाथ जोड़ि’ का अर्थ छोटे-छोटे हाथ जोड़कर प्रार्थना है।', hi: 'गंतोक को मेहनतकश बादशाहों का शहर कहा गया है।' },
    ],
    noteHeading: { en: 'मातृ-वात्सल्य एवं हिमालयी यात्रा संवेदना', hi: 'माँ के आँचल की सुरक्षा व सिक्किम यात्रा अनुभव' },
    noteBody: {
      en: '‘माता का अँचल’ ग्रामीण भारत के खेलों और माता-पिता के निश्छल प्रेम को दर्शाता है। वहीं ‘साना-साना हाथ जोड़ि’ में लेखिका ने गंतोक, यूमथांग व कटाओ के सौंदर्य के साथ पहाड़ी स्त्रियों के कठोर श्रम और सीमा पर तैनात सैनिकों के त्याग को मार्मिक रूप से उकेरा है।',
      hi: '‘माता का अँचल’ माँ के निश्छल वात्सल्य को दिखाता है, जबकि ‘साना-साना हाथ जोड़ि’ में हिमालय सौंदर्य के साथ पहाड़ी महिलाओं के परिश्रम व भारतीय सैनिकों के बलिदान का संवेदनशील चित्रण है।',
    },
    keyPoints: [
      { en: 'कटाओ को "भारत का स्विट्ज़रलैंड" कहा जाता है क्योंकि वहाँ पर्यटन प्रदूषण अभी कम है।', hi: 'कटाओ को प्रदूषण-मुक्त प्राकृतिक सौंदर्य के कारण भारत का स्विट्ज़रलैंड कहा गया है।' },
      { en: 'सिक्किम में श्वेत पताकाएँ शांति/मृत्यु पर और रंगीन पताकाएँ शुभ कार्य आरंभ होने पर फहराई जाती हैं।', hi: '108 श्वेत पताकाएँ बुद्धिस्ट मृत्यु पर व रंगीन पताकाएँ नए शुभ कार्य पर लगाई जाती हैं।' },
    ],
    defTerm: { en: 'यात्रा वृत्तांत', hi: 'यात्रा वृत्तांत' },
    defMeaning: { en: 'साहित्य की वह विधा जिसमें लेखक किसी स्थान की यात्रा के सौंदर्य, संस्कृति व जनजीवन का सजीव वर्णन करता है।', hi: 'किसी यात्रा के अनुभवों व संस्कृति का साहित्यिक वर्णन।' },
    mcqQ: { en: '‘माता का अँचल’ पाठ में भोलानाथ का वास्तविक नाम क्या था?', hi: '‘माता का अँचल’ पाठ में भोलानाथ का वास्तविक नाम क्या था?' },
    mcqOpts: { en: ['रामेश्वरनाथ', 'तारकेश्वरनाथ', 'विश्वेश्वरनाथ', 'मुक्तेश्वरनाथ'], hi: ['रामेश्वरनाथ', 'तारकेश्वरनाथ', 'विश्वेश्वरनाथ', 'मुक्तेश्वरनाथ'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'भोलानाथ का असली नाम तारकेश्वरनाथ था; माथे पर भभूत का तिलक लगाने के कारण पिता उन्हें भोलानाथ कहते थे।', hi: 'माथे पर भभूत लगाने से पिता उन्हें प्यार से भोलानाथ कहते थे, असली नाम तारकेश्वरनाथ था।' },
    saQ: { en: 'भोलानाथ का अपने पिता से गहरा लगाव था, फिर भी विपदा आने पर वह माँ की शरण में क्यों गया?', hi: 'पिता से गहरा स्नेह होने के बावजूद संकट में भोलानाथ माँ के पास क्यों दौड़ा?' },
    saA: { en: 'माँ का स्नेह और आँचल बच्चे को जन्मजात मानसिक सुरक्षा व ममता का अहसास कराता है। साँप देखकर घबराए भोलानाथ को सबसे अधिक शांति माँ की गोद में ही मिली।', hi: 'माँ के आँचल में बच्चे को असीम ममता, कोमलता और सुरक्षित आश्रय का अनुभव होता है।' },
    accent: 'orange',
  },

  // =========================================================================
  // SANSKRIT — COMPLETE SHEMUSHI CHAPTERS
  // =========================================================================
  {
    id: 'san-ch2',
    subjectId: 'sanskrit',
    bookId: 'book-san-shemushi',
    branch: { en: 'Shemushi Literature', hi: 'शेमुषी साहित्य' },
    chapterNumber: 2,
    title: { en: 'Buddhirbalavati Sada (बुद्धिर्बलवती सदा) & Shishulalanam', hi: 'बुद्धिर्बलवती सदा एवं शिशुलालनम्' },
    summary: {
      en: 'Story from Shukasaptati where clever Buddhimati outsmarts a tiger in the forest using presence of mind ("बुद्धिर्बलवती तन्वि सर्वकार्येषु सर्वदा"), plus Kush-Lava dialogue with Lord Rama.',
      hi: 'शुकसप्तति की कथा जिसमें बुद्धिमती अपनी प्रत्युत्पन्नमति से जंगल में बाघ को चकित कर देती है, तथा कुंदमाला नाटक से श्रीराम व लव-कुश का वात्सल्य संवाद।',
    },
    shortNotes: [
      { en: 'बुद्धिमती अपने दो पुत्रों के साथ देउलाख्य ग्राम से पिता के घर जा रही थी।', hi: 'बुद्धिमती ने बाघ को डराने हेतु पुत्रों को "व्याघ्रभक्षणाय कलहं मा कुरुत" कहा।' },
      { en: 'शिशुलालनम् में लव-कुश के गुरु महर्षि वाल्मीकि हैं और उनके वंश के कर्ता भगवान सूर्य हैं।', hi: 'शिशुलालनम् में श्रीराम लव-कुश को गोद में बैठाकर वात्सल्य प्रकट करते हैं।' },
    ],
    noteHeading: { en: 'प्रत्युत्पन्नमति का महत्व एवं लव-कुश प्रसंग', hi: 'बुद्धिबल की विजय एवं शिशुलालनम् सार' },
    noteBody: {
      en: '‘बुद्धिर्बलवती सदा’ पाठ सिखाता है कि शारीरिक शक्ति से कहीं अधिक प्रभावी बुद्धिबल और संकट में धैर्य है। बुद्धिमती ने बिना घबराए बाघ को ‘व्याघ्रमारी’ के भय से भगा दिया और दोबारा सियार के साथ आए बाघ को भी अपनी चतुराई से पराजित कर दिया।',
      hi: 'बुद्धिमती ने संकट में घबराने के बजाय बुद्धि का प्रयोग कर बाघ और धूर्त सियार दोनों को पराजित कर दिया — अतः सभी कार्यों में बुद्धि ही सर्वदा बलवती होती है।',
    },
    keyPoints: [
      { en: 'सन्धि: पितुर्गृहम् = पितुः + गृहम्; व्याघ्रोऽपि = व्याघ्रः + अपि।', hi: 'सन्धि: पितुः + गृहम् = पितुर्गृहम्; बुद्धिमती + उपेता।' },
      { en: 'पर्यायवाची: कानने = वने; शृगालः = जम्बुकः; तूर्णम् = शीघ्रम्।', hi: 'शब्दार्थ: कानने = वन में; भामिनी = रूपवती स्त्री; तूर्णम् = शीघ्र।' },
    ],
    defTerm: { en: 'प्रत्युत्पन्नमतिः', hi: 'प्रत्युत्पन्नमतिः' },
    defMeaning: { en: 'तत्काल सही निर्णय लेने वाली तीव्र बुद्धि (Presence of mind).', hi: 'संकट के समय तुरंत सटीक युक्ति सोच लेने वाली बुद्धि।' },
    mcqQ: { en: 'बुद्धिमती केन उपेता पितुर्गृहं प्रति चलिता?', hi: 'बुद्धिमती किसके साथ पिता के घर की ओर चली?' },
    mcqOpts: { en: ['पुत्रद्वयोपेता', 'पित्रा सह', 'भ्रात्रा सह', 'एकाकिनी'], hi: ['पुत्रद्वयोपेता (दो पुत्रों के साथ)', 'पिता के साथ', 'भाई के साथ', 'अकेली'] },
    mcqAnsIdx: 0,
    mcqExp: { en: 'पाठ की प्रथम पंक्ति के अनुसार सा पुत्रद्वयोपेता पितुर्गृहं प्रति चलिता।', hi: 'वह अपने दोनों पुत्रों के साथ पिता के घर जा रही थी।' },
    saQ: { en: 'लोके महतो भयात् कः मुच्यते? (संसार में महान भय से कौन मुक्त होता है?)', hi: 'लोके महतो भयात् कः मुच्यते?' },
    saA: { en: 'लोके महतो भयात् बुद्धिमान् मुच्यते। (संसार में बुद्धिमान व्यक्ति ही महान संकट से मुक्त होता है।)', hi: 'लोके महतो भयात् बुद्धिमान् मुच्यते।' },
    accent: 'purple',
  },
  {
    id: 'san-ch3',
    subjectId: 'sanskrit',
    bookId: 'book-san-shemushi',
    branch: { en: 'Shemushi Literature', hi: 'शेमुषी साहित्य' },
    chapterNumber: 3,
    title: { en: 'Subhashitani (सुभाषितानि) & Vichitrah Sakshi (विचित्रः साक्षी)', hi: 'सुभाषितानि एवं विचित्रः साक्षी' },
    summary: {
      en: 'Ten timeless Sanskrit Subhashita shlokas on hard work (उद्यम), avoiding anger, true friendship, and equanimity, plus Om Prakash Thakur’s justice tale "Vichitrah Sakshi".',
      hi: 'परिश्रम (उद्यम), क्रोध-त्याग, गुणग्राहकता व समत्व पर आधारित सुभाषित श्लोक तथा न्यायाधीश बंकिमचंद्र की सूझबूझ भरी कथा ‘विचित्रः साक्षी’।',
    },
    shortNotes: [
      { en: 'आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः — आलस्य सबसे बड़ा शत्रु और उद्यम सबसे बड़ा मित्र है।', hi: 'उद्यम के समान कोई बंधु नहीं जिसे करके मनुष्य कभी दुखी नहीं होता।' },
      { en: '‘विचित्रः साक्षी’ में न्यायाधीश बंकिमचंद्र ने धूर्त आरक्षी (सिपाही) को ही वास्तविक चोर सिद्ध किया।', hi: 'निर्धन व्यक्ति ने परिश्रम कर पुत्र को महाविद्यालय में पढ़ाया था।' },
    ],
    noteHeading: { en: 'सुभाषित श्लोक अर्थ एवं न्याय की सूझबूझ', hi: 'सुभाषित श्लोकों का सार एवं विचित्रः साक्षी' },
    noteBody: {
      en: 'सुभाषितानि में बताया गया है कि गुणी व्यक्ति ही गुणों को पहचानता है, क्रोध मनुष्य के शरीर को जलाने वाली प्रथम अग्नि है, और महान लोग संपत्ति (सुख) व विपत्ति (दुख) दोनों में उदित व अस्त होते सूर्य के समान एकरूप (समतुल्य) रहते हैं।',
      hi: 'सुभाषित श्लोक नैतिक चरित्र का निर्माण करते हैं — गुणी व्यक्ति गुण को जानता है, क्रोध शरीर का नाश करता है और महापुरुष सुख-दुख में समान भाव रखते हैं।',
    },
    keyPoints: [
      { en: 'सम्पत्तौ च विपत्तौ च महतामेकरूपता — उगते और डूबते समय सूर्य सदैव रक्तवर्ण रहता है।', hi: 'सूर्य उदय और अस्त दोनों समय लाल रहता है, वैसे ही महापुरुष सुख-दुख में सम रहते हैं।' },
      { en: 'विचित्रः साक्षी में ‘काष्ठपटले निहितं पटाच्छादितं देहम्’ ले जाते हुए आरक्षी का सत्य उजागर हुआ।', hi: 'अतिथि ने न्यायालय में सत्य बोलकर निर्धन व्यक्ति को न्याय दिलाया।' },
    ],
    defTerm: { en: 'सुभाषितम्', hi: 'सुभाषितम्' },
    defMeaning: { en: 'सुष्ठु भाषितम् इति सुभाषितम् — सुंदर, सारगर्भित एवं कल्याणकारी वचन।', hi: 'सुंदर, मधुर एवं जीवनोपयोगी नीति वचन।' },
    mcqQ: { en: 'नराणां प्रथमः शत्रुः कः अस्ति? (मनुष्यों का प्रथम शत्रु कौन है?)', hi: 'सुभाषितानि के अनुसार नराणां प्रथमः शत्रुः कः अस्ति?' },
    mcqOpts: { en: ['क्रोधः', 'विद्या', 'उद्यमः', 'मैत्री'], hi: ['क्रोधः', 'विद्या', 'उद्यमः', 'मैत्री'] },
    mcqAnsIdx: 0,
    mcqExp: { en: '"क्रोधो हि शत्रुः प्रथमो नराणाम् देहस्थितो देहविनाशनाय।"', hi: 'क्रोध मनुष्य के शरीर में स्थित उसका प्रथम शत्रु है जो शरीर का विनाश करता है।' },
    saQ: { en: 'अस्माभिः कीदृशः वृक्षः सेवितव्यः? (हमें कैसे वृक्ष का आश्रय लेना चाहिए?)', hi: 'अस्माभिः कीदृशः वृक्षः सेवितव्यः?' },
    saA: { en: 'अस्माभिः फलच्छायासमन्वितः महावृक्षः सेवितव्यः। यदि दैवात् फलम् नास्ति, छाया केन निवार्यते।', hi: 'फल और छाया से युक्त विशाल वृक्ष का आश्रय लेना चाहिए क्योंकि यदि फल न भी मिले तो छाया अवश्य मिलती है।' },
    accent: 'purple',
  },

  // =========================================================================
  // COMPUTER / IT — ADDITIONAL COMPLETE UNITS
  // =========================================================================
  {
    id: 'it-ch3',
    subjectId: 'it',
    bookId: 'book-it-402',
    branch: { en: 'Web & Security', hi: 'वेब व सुरक्षा' },
    chapterNumber: 3,
    title: { en: 'Employability Skills, Communication & Entrepreneurship', hi: 'रोज़गार कौशल, संचार, स्व-प्रबंधन एवं उद्यमिता' },
    summary: {
      en: '7 Cs of Effective Communication, Verbal/Non-Verbal/Visual communication, Stress Management techniques (ABC model), ICT basics, Green Skills (SDGs), and Entrepreneurial qualities.',
      hi: 'प्रभावी संचार के 7C, मौखिक/अमौखिक संचार, तनाव प्रबंधन, हरित कौशल (सतत विकास लक्ष्य) एवं सफल उद्यमी के गुण।',
    },
    shortNotes: [
      { en: '7 Cs of Communication: Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous.', hi: 'संचार के 7C: स्पष्ट, संक्षिप्त, ठोस, शुद्ध, सुसंगत, पूर्ण एवं विनम्र।' },
      { en: '17 UN Sustainable Development Goals (SDGs) target 2030 for poverty eradication and clean energy.', hi: 'संयुक्त राष्ट्र के 17 सतत विकास लक्ष्य (SDGs) 2030 तक पर्यावरण व मानव कल्याण हेतु हैं।' },
    ],
    noteHeading: { en: 'Communication Cycle, Stress Management & Green Skills', hi: 'संचार चक्र, तनाव प्रबंधन एवं हरित कौशल' },
    noteBody: {
      en: 'Part A of CBSE IT Code 402 carries 10 guaranteed marks in the Board Theory paper. Mastering the Communication Cycle (Sender → Encoding → Channel → Receiver → Decoding → Feedback), SMART goal setting, and Sustainable Development practices ensures full marks.',
      hi: 'CBSE IT कोड 402 के भाग-A से बोर्ड परीक्षा में 10 निश्चित अंक आते हैं। संचार चक्र, स्व-प्रबंधन, SMART लक्ष्य और हरित कौशल के प्रश्न अत्यंत स्कोरिंग हैं।',
    },
    keyPoints: [
      { en: 'SMART Goals: Specific, Measurable, Achievable, Realistic, Time-bound.', hi: 'SMART लक्ष्य: विशिष्ट, मापने योग्य, प्राप्त करने योग्य, यथार्थवादी, समयबद्ध।' },
      { en: 'Operating System examples: Windows, Linux (Ubuntu), macOS, Android.', hi: 'ऑपरेटिंग सिस्टम: Windows, Linux, macOS, Android।' },
    ],
    defTerm: { en: 'Feedback in Communication', hi: 'संचार में प्रतिपुष्टि (Feedback)' },
    defMeaning: { en: 'Receiver’s response confirming whether the message was accurately understood, completing the communication cycle.', hi: 'प्राप्तकर्ता की प्रतिक्रिया जो पुष्टि करती है कि संदेश सही ढंग से समझा गया है।' },
    mcqQ: { en: 'Which of the following is NOT one of the 7 Cs of effective communication?', hi: 'निम्नलिखित में से कौन प्रभावी संचार के 7C में शामिल नहीं है?' },
    mcqOpts: { en: ['Clear', 'Concise', 'Confusing', 'Courteous'], hi: ['Clear (स्पष्ट)', 'Concise (संक्षिप्त)', 'Confusing (भ्रामक)', 'Courteous (विनम्र)'] },
    mcqAnsIdx: 2,
    mcqExp: { en: 'Effective communication must be clear and coherent, never confusing.', hi: 'प्रभावी संचार स्पष्ट व संक्षिप्त होता है, भ्रामक नहीं।' },
    saQ: { en: 'List four effective Stress Management techniques for Class 10 students.', hi: 'कक्षा 10 के विद्यार्थियों के लिए तनाव प्रबंधन के चार प्रभावी उपाय लिखिए।' },
    saA: { en: '1. Time management & realistic study timetable. 2. Daily physical exercise or yoga/deep breathing. 3. Adequate 7–8 hours of sleep. 4. Positive self-talk and taking short screen-free breaks.', hi: '1. समय-सारणी और समय प्रबंधन। 2. नियमित व्यायाम व प्राणायाम। 3. पर्याप्त 7–8 घंटे की नींद। 4. सकारात्मक सोच एवं छोटे विश्राम।' },
    accent: 'blue',
  },
  {
    id: 'it-ch4',
    subjectId: 'it',
    bookId: 'book-it-402',
    branch: { en: 'Web & Security', hi: 'वेब व सुरक्षा' },
    chapterNumber: 4,
    title: { en: 'HTML, CSS, Internet Protocols & Python Programming Basics', hi: 'HTML, CSS, इंटरनेट प्रोटोकॉल एवं पायथन प्रोग्रामिंग (राज्य बोर्ड)' },
    summary: {
      en: 'HTML5 semantic tags (table, form, list, img, a), CSS styling rules, TCP/IP, HTTP/HTTPS, DNS, plus basic Python variables, loops, and functions for UP/State Board Computer Science.',
      hi: 'HTML5 टैग्स (table, form, list, img, a), CSS स्टाइलिंग, TCP/IP, HTTP/HTTPS, DNS तथा यूपी/राज्य बोर्ड कंप्यूटर विज्ञान हेतु पायथन प्रोग्रामिंग का परिचय।',
    },
    shortNotes: [
      { en: 'HTML defines webpage structure; CSS controls colours/layout; JavaScript adds interactivity.', hi: 'HTML संरचना बनाता है, CSS रंग-रूप सजाता है और JavaScript इंटरएक्टिविटी देता है।' },
      { en: 'DNS (Domain Name System) translates domain names like example.com into numeric IP addresses.', hi: 'DNS वेबसाइट के नाम को संख्यात्मक IP पते में परिवर्तित करता है।' },
    ],
    noteHeading: { en: 'Core HTML Tags & Python Logic', hi: 'प्रमुख HTML टैग्स एवं पायथन तर्क' },
    noteBody: {
      en: 'Every HTML document begins with <!DOCTYPE html> and encloses visible content inside <body>. Hyperlinks use <a href="url">, images use <img src="..." alt="...">, and ordered/unordered lists use <ol>/<ul>. In Python, indentation defines code blocks inside if-else and for loops.',
      hi: 'HTML दस्तावेज़ में हाइपरलिंक हेतु <a>, चित्र हेतु <img> तथा तालिका हेतु <table>, <tr>, <td> टैग्स का प्रयोग होता है। पायथन में if-else और for लूप के ब्लॉक इंडेंटेशन से निर्धारित होते हैं।',
    },
    keyPoints: [
      { en: 'Empty (Void) HTML tags need no closing tag: <br>, <hr>, <img>, <input>.', hi: 'Empty टैग्स का बंद टैग नहीं होता: <br>, <hr>, <img>, <input>।' },
      { en: 'Python loop example: for i in range(1, 6): print(i) outputs 1 to 5.', hi: 'पायथन उदाहरण: for i in range(1, 6): print(i) से 1 से 5 तक प्रिंट होता है।' },
    ],
    defTerm: { en: 'HTML (HyperText Markup Language)', hi: 'HTML (हाइपरटेक्स्ट मार्कअप लैंग्वेज)' },
    defMeaning: { en: 'Standard markup language used to structure and display web pages in web browsers.', hi: 'वेब ब्राउज़र में वेब पेज की संरचना तैयार करने की मानक मार्कअप भाषा।' },
    mcqQ: { en: 'Which HTML tag is used to create a clickable hyperlink?', hi: 'वेब पेज में क्लिक करने योग्य हाइपरलिंक बनाने के लिए किस HTML टैग का उपयोग होता है?' },
    mcqOpts: { en: ['<link>', '<a>', '<href>', '<url>'], hi: ['<link>', '<a>', '<href>', '<url>'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'The anchor tag <a href="..."> creates hyperlinks in HTML.', hi: 'एंकर टैग <a href="..."> का प्रयोग हाइपरलिंक बनाने हेतु होता है।' },
    saQ: { en: 'Write the HTML code to display a 2-row table showing Subject and Marks.', hi: 'विषय (Subject) और अंक (Marks) दर्शाने वाली 2-पंक्ति की HTML तालिका का कोड लिखिए।' },
    saA: { en: '<table border="1"><tr><th>Subject</th><th>Marks</th></tr><tr><td>Maths</td><td>98</td></tr></table>', hi: '<table border="1"><tr><th>Subject</th><th>Marks</th></tr><tr><td>Maths</td><td>98</td></tr></table>' },
    accent: 'blue',
  },

  // =========================================================================
  // OPTIONAL / ELECTIVE SUBJECTS (गृह विज्ञान, चित्रकला, वाणिज्य, शारीरिक शिक्षा)
  // =========================================================================
  {
    id: 'elec-ch1',
    subjectId: 'electives',
    bookId: 'book-electives',
    branch: { en: 'Home Science (गृह विज्ञान)', hi: 'गृह विज्ञान (Home Science)' },
    chapterNumber: 1,
    title: { en: 'Home Science: Family Budget, Nutrition & Hygiene', hi: 'गृह विज्ञान: पारिवारिक बजट, संतुलित आहार एवं स्वास्थ्य रक्षा' },
    summary: {
      en: 'Principles of ideal family budgeting (Engel’s Law), savings & post-office schemes, Balanced Diet nutrients (Proteins, Vitamins, Minerals), Water purification, and First Aid.',
      hi: 'आदर्श पारिवारिक बजट (एंजिल का नियम), बचत व डाकघर योजनाएँ, संतुलित आहार के पोषक तत्व, जल शुद्धिकरण तथा प्राथमिक चिकित्सा।',
    },
    shortNotes: [
      { en: 'Balanced Diet contains carbohydrates, proteins, fats, vitamins, minerals, water, and roughage in right proportions.', hi: 'संतुलित आहार में कार्बोहाइड्रेट, प्रोटीन, वसा, विटामिन, खनिज व जल उचित अनुपात में होते हैं।' },
      { en: 'Vitamin C deficiency → Scurvy; Vitamin D → Rickets; Iron → Anaemia; Iodine → Goitre.', hi: 'विटामिन C की कमी से स्कर्वी, विटामिन D से रिकेट्स, आयरन से एनीमिया और आयोडीन से घेंघा रोग होता है।' },
    ],
    noteHeading: { en: 'पारिवारिक बजट एवं पोषण विज्ञान', hi: 'पारिवारिक बजट, बचत एवं संतुलित आहार' },
    noteBody: {
      en: 'एक आदर्श पारिवारिक बजट आय और व्यय का सुनियोजित विवरण है जिसमें भोजन, वस्त्र, आवास, शिक्षा, स्वास्थ्य के साथ-साथ भविष्य हेतु बचत का प्रावधान अनिवार्य होता है। स्वच्छ पेयजल उबालकर या क्लोरीन/फ़िल्टर द्वारा प्राप्त किया जाता है।',
      hi: 'एक आदर्श पारिवारिक बजट आय और व्यय का सुनियोजित विवरण है जिसमें भोजन, वस्त्र, आवास, शिक्षा, स्वास्थ्य के साथ-साथ भविष्य हेतु बचत का प्रावधान अनिवार्य होता है। स्वच्छ पेयजल उबालकर या क्लोरीन/फ़िल्टर द्वारा प्राप्त किया जाता है।',
    },
    keyPoints: [
      { en: 'बचत बजट (Surplus Budget) सर्वोत्तम होता है क्योंकि इसमें आय व्यय से अधिक होती है।', hi: 'बचत बजट सर्वोत्तम है; घाटे का बजट परिवार को ऋणग्रस्त बनाता है।' },
      { en: 'प्राथमिक चिकित्सा (First Aid): डॉक्टर के आने से पहले घायल को दी जाने वाली तात्कालिक सहायता।', hi: 'चोट, जलने या लू लगने पर सही प्राथमिक उपचार जीवन बचाता है।' },
    ],
    defTerm: { en: 'पारिवारिक बजट', hi: 'पारिवारिक बजट' },
    defMeaning: { en: 'निश्चित अवधि के लिए परिवार की अनुमानित आय को विभिन्न आवश्यक मदों व बचत में बाँटने की लिखित योजना।', hi: 'परिवार की आय को आवश्यक खर्चों और बचत में व्यवस्थित करने की योजना।' },
    mcqQ: { en: 'आयरन (लौह तत्व) की कमी से मनुष्य में कौन-सा रोग होता है?', hi: 'आयरन (लौह तत्व) की कमी से कौन-सा रोग होता है?' },
    mcqOpts: { en: ['रतौंधी', 'एनीमिया (रक्ताल्पता)', 'बेरी-बेरी', 'स्कर्वी'], hi: ['रतौंधी', 'एनीमिया (रक्ताल्पता)', 'बेरी-बेरी', 'स्कर्वी'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'लौह तत्व हीमोग्लोबिन निर्माण हेतु आवश्यक है; इसकी कमी से एनीमिया होता है।', hi: 'आयरन की कमी से रक्त में हीमोग्लोबिन घट जाता है जिसे एनीमिया कहते हैं।' },
    saQ: { en: 'पारिवारिक बजट बनाने के तीन प्रमुख लाभ लिखिए।', hi: 'पारिवारिक बजट बनाने के तीन प्रमुख लाभ लिखिए।' },
    saA: { en: '1. अनावश्यक फिजूलखर्ची पर नियंत्रण रहता है। 2. परिवार के सभी सदस्यों की आवश्यकताओं की पूर्ति होती है। 3. भविष्य और आपातकाल के लिए नियमित बचत संभव होती है।', hi: '1. फिजूलखर्ची पर रोक। 2. सभी आवश्यकताओं का संतुलित प्रबंधन। 3. भविष्य हेतु नियमित बचत।' },
    accent: 'green',
  },
  {
    id: 'elec-ch2',
    subjectId: 'electives',
    bookId: 'book-electives',
    branch: { en: 'Art & Drawing (चित्रकला)', hi: 'चित्रकला (Art & Drawing)' },
    chapterNumber: 2,
    title: { en: 'Drawing & Painting: Colour Theory, Alekhan & Memory Drawing', hi: 'चित्रकला: रंग सिद्धांत, आलेखन कला एवं स्मृति चित्रण' },
    summary: {
      en: 'Primary, Secondary & Ostwald colour wheel (8 colours), Warm vs Cool colours, Pencil grades (HB, 2B, 4B, 6B), Floral Alekhan design rules, and Memory Drawing shading.',
      hi: 'प्राथमिक/द्वितीयक एवं ओस्टवाल्ड रंग चक्र (8 रंग), गर्म व ठंडे रंग, पेंसिल ग्रेड (HB, 2B, 4B, 6B), आलेखन कला के नियम एवं स्मृति चित्रण।',
    },
    shortNotes: [
      { en: 'Primary Colours (मुख्य रंग): Red, Yellow, Blue (लाल, पीला, नीला).', hi: 'प्राथमिक (मुख्य) रंग: लाल, पीला और नीला — इन्हें अन्य रंगों से नहीं बनाया जा सकता।' },
      { en: 'Ostwald Colour Wheel has 8 colours; Neutral colours = Black & White (तटस्थ रंग).', hi: 'ओस्टवाल्ड रंग चक्र में 8 रंग होते हैं; काला और सफेद तटस्थ (Neutral) रंग हैं।' },
    ],
    noteHeading: { en: 'रंग चक्र, पेंसिल ग्रेड एवं आलेखन नियम', hi: 'ओस्टवाल्ड रंग चक्र, पेंसिल ग्रेड व बोर्ड चित्रकला टिप्स' },
    noteBody: {
      en: 'यूपी बोर्ड व राज्य बोर्ड चित्रकला में 20 अंक के रंग-सिद्धांत OMR प्रश्न तथा 50 अंक का आलेखन (कमल/गुलाब/गुड़हल) एवं स्मृति चित्रण (सुराही, आम, कप-प्लेट) पूछा जाता है। हल्की रेखाओं के लिए 2H/HB और गहरी छाया (Shading) के लिए 4B/6B पेंसिल उपयोग करें।',
      hi: 'बोर्ड चित्रकला में रंग सिद्धांत के वस्तुनिष्ठ प्रश्नों के साथ कमल/गुड़हल का आलेखन और स्मृति चित्रण पूछा जाता है। आउटलाइन हेतु HB और छायांकन हेतु 2B, 4B, 6B पेंसिल का उपयोग करें।',
    },
    keyPoints: [
      { en: 'गर्म रंग (Warm): लाल, नारंगी, पीला | ठंडे रंग (Cool): नीला, हरा, बैंगनी।', hi: 'गर्म रंग: लाल, पीला, नारंगी | शीतल रंग: नीला, हरा, बैंगनी।' },
      { en: 'आलेखन में जलरंग (Water Colours) व 2/4 नंबर गोल ब्रश से स्वच्छ लयात्मक रेखाएँ बनाएँ।', hi: 'आलेखन में 3 सामंजस्यपूर्ण जलरंगों का प्रयोग सर्वाधिक अंक दिलाता है।' },
    ],
    defTerm: { en: 'तटस्थ रंग (Neutral Colours)', hi: 'तटस्थ रंग' },
    defMeaning: { en: 'काला (Black) और सफेद (White) रंग जो किसी रंग की चमक बढ़ाने या गहरा करने में प्रयुक्त होते हैं।', hi: 'काला और सफेद रंग जो अन्य रंगों की टोन (हल्का/गहरा) बनाने में काम आते हैं।' },
    mcqQ: { en: 'ओस्टवाल्ड रंग चक्र में कुल कितने रंग होते हैं?', hi: 'ओस्टवाल्ड रंग चक्र में कुल कितने रंग होते हैं?' },
    mcqOpts: { en: ['4', '6', '8', '12'], hi: ['4', '6', '8', '12'] },
    mcqAnsIdx: 2,
    mcqExp: { en: 'ओस्टवाल्ड चक्र में 4 मुख्य व 4 द्वितीयक मिलाकर कुल 8 रंग होते हैं।', hi: 'ओस्टवाल्ड रंग चक्र में कुल 8 रंग होते हैं।' },
    saQ: { en: 'अच्छे आलेखन (Design) की तीन प्रमुख विशेषताएँ लिखिए।', hi: 'एक उत्तम आलेखन की तीन प्रमुख विशेषताएँ लिखिए।' },
    saA: { en: '1. लयात्मक और संतुलित रेखाएँ। 2. आकर्षक एवं सामंजस्यपूर्ण रंग संगति। 3. दी गई ज्यामितीय आकृति (वृत्त/वर्ग/आयत) में फूल, पत्ती व कली का सुंदर संयोजन।', hi: '1. लयात्मक रेखाएँ। 2. संतुलित रंग योजना। 3. आकृति के अनुरूप फूल-पत्तियों का सटीक संयोजन।' },
    accent: 'purple',
  },
  {
    id: 'elec-ch3',
    subjectId: 'electives',
    bookId: 'book-electives',
    branch: { en: 'Commerce (वाणिज्य)', hi: 'वाणिज्य (Commerce)' },
    chapterNumber: 3,
    title: { en: 'Commerce: Final Accounts, Banking & Business Correspondence', hi: 'वाणिज्य: अंतिम खाते, बैंकिंग एवं व्यापारिक पत्र-व्यवहार' },
    summary: {
      en: 'Trading Account, Profit & Loss Account, Balance Sheet fundamentals, Golden Rules of Accounting, Bank Cheques/NEFT/UPI, and Business Order & Complaint Letters.',
      hi: 'व्यापार खाता, लाभ-हानि खाता, आर्थिक चिट्ठा (Balance Sheet), लेखांकन के स्वर्णिम नियम, बैंक चेक/NEFT/UPI तथा व्यापारिक पत्र लेखन।',
    },
    shortNotes: [
      { en: 'Accounting Equation: Assets = Liabilities + Capital.', hi: 'लेखांकन समीकरण: संपत्तियाँ = दायित्व + पूँजी।' },
      { en: 'Trading A/c reveals Gross Profit; Profit & Loss A/c reveals Net Profit.', hi: 'व्यापार खाते से सकल लाभ और लाभ-हानि खाते से शुद्ध लाभ ज्ञात होता है।' },
    ],
    noteHeading: { en: 'अंतिम खाते एवं बैंकिंग प्रणाली', hi: 'अंतिम खाते (Final Accounts) एवं आधुनिक बैंकिंग' },
    noteBody: {
      en: 'प्रत्येक वित्तीय वर्ष के अंत में व्यापारी अपने व्यवसाय की लाभप्रदता और आर्थिक स्थिति जानने हेतु व्यापार खाता, लाभ-हानि खाता एवं आर्थिक चिट्ठा (Balance Sheet) तैयार करता है। आर्थिक चिट्ठे के दोनों पक्षों (दायित्व व संपत्ति) का योग सदैव बराबर होता है।',
      hi: 'वित्तीय वर्ष के अंत में सकल लाभ हेतु व्यापार खाता, शुद्ध लाभ हेतु लाभ-हानि खाता तथा आर्थिक स्थिति जानने हेतु आर्थिक चिट्ठा बनाया जाता है।',
    },
    keyPoints: [
      { en: 'Personal A/c: Debit the receiver, Credit the giver.', hi: 'व्यक्तिगत खाता नियम: पाने वाले को ऋणी और देने वाले को धनी करें।' },
      { en: 'Crossed Cheque (रेखांकित चेक) का भुगतान केवल बैंक खाते में ही होता है, खिड़की पर नकद नहीं।', hi: 'रेखांकित चेक सर्वाधिक सुरक्षित भुगतान माध्यम है।' },
    ],
    defTerm: { en: 'आर्थिक चिट्ठा (Balance Sheet)', hi: 'आर्थिक चिट्ठा (Balance Sheet)' },
    defMeaning: { en: 'A statement showing Assets and Liabilities of a business on a specific date to reveal its true financial position.', hi: 'किसी निश्चित तिथि पर व्यवसाय की संपत्तियों और दायित्वों को दर्शाने वाला विवरण पत्र।' },
    mcqQ: { en: 'व्यापार खाते (Trading Account) से कौन-सा लाभ ज्ञात होता है?', hi: 'व्यापार खाते (Trading Account) से कौन-सा लाभ ज्ञात किया जाता है?' },
    mcqOpts: { en: ['शुद्ध लाभ (Net Profit)', 'सकल लाभ (Gross Profit)', 'पूँजीगत लाभ', 'बैंक ब्याज'], hi: ['शुद्ध लाभ', 'सकल लाभ (Gross Profit)', 'पूँजीगत लाभ', 'बैंक ब्याज'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'व्यापार खाता प्रत्यक्ष आय-व्यय से सकल लाभ (Gross Profit) या सकल हानि बताता है।', hi: 'व्यापार खाते से सकल लाभ या सकल हानि ज्ञात होती है।' },
    saQ: { en: 'रेखांकित चेक (Crossed Cheque) और वाहक चेक (Bearer Cheque) में क्या अंतर है?', hi: 'रेखांकित चेक और वाहक चेक में मुख्य अंतर बताइए।' },
    saA: { en: 'वाहक चेक का नकद भुगतान बैंक काउंटर से किसी भी प्रस्तुतकर्ता को हो जाता है, जबकि रेखांकित चेक (बाईं ओर दो समांतर तिरछी रेखाएँ) की राशि केवल धारक के बैंक खाते में जमा होती है।', hi: 'वाहक चेक का नकद भुगतान काउंटर पर होता है, जबकि रेखांकित चेक की धनराशि सीधे बैंक खाते में जाती है।' },
    accent: 'blue',
  },
  {
    id: 'elec-ch4',
    subjectId: 'electives',
    bookId: 'book-electives',
    branch: { en: 'Physical Education & Yoga', hi: 'शारीरिक शिक्षा एवं योग' },
    chapterNumber: 4,
    title: { en: 'Physical Education: Ashtanga Yoga, Pranayama & Sports Fitness', hi: 'शारीरिक शिक्षा: अष्टांग योग, प्राणायाम एवं खेल स्वास्थ्य' },
    summary: {
      en: 'Maharshi Patanjali’s 8 limbs of Yoga (Yama, Niyama, Asana, Pranayama, Pratyahara, Dharana, Dhyana, Samadhi), Surya Namaskar, Pranayama benefits, and Sports Injury First Aid (RICE).',
      hi: 'महर्षि पतंजलि के अष्टांग योग के 8 अंग, सूर्य नमस्कार, अनुलोम-विलोम व भ्रामरी प्राणायाम के लाभ तथा खेल चोटों का RICE उपचार।',
    },
    shortNotes: [
      { en: 'International Day of Yoga is celebrated worldwide every year on 21 June.', hi: 'अंतर्राष्ट्रीय योग दिवस प्रतिवर्ष 21 जून को मनाया जाता है।' },
      { en: 'RICE First Aid for sprains: Rest, Ice, Compression, Elevation.', hi: 'मोच का RICE उपचार: आराम (Rest), बर्फ (Ice), पट्टी (Compression), ऊँचाई (Elevation)।' },
    ],
    noteHeading: { en: 'अष्टांग योग एवं विद्यार्थियों हेतु प्राणायाम', hi: 'अष्टांग योग के 8 अंग एवं मानसिक एकाग्रता' },
    noteBody: {
      en: 'महर्षि पतंजलि द्वारा प्रतिपादित अष्टांग योग (यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान, समाधि) शारीरिक और मानसिक स्वास्थ्य का संपूर्ण विज्ञान है। विद्यार्थियों के लिए भ्रामरी व अनुलोम-विलोम प्राणायाम स्मरण शक्ति बढ़ाते हैं और परीक्षा का तनाव दूर करते हैं।',
      hi: 'अष्टांग योग तन और मन के संतुलन की सर्वोत्तम पद्धति है। नियमित सूर्य नमस्कार और भ्रामरी प्राणायाम एकाग्रता, स्मरण शक्ति एवं रोग-प्रतिरोधक क्षमता बढ़ाते हैं।',
    },
    keyPoints: [
      { en: 'सूर्य नमस्कार में कुल 12 क्रमिक आसन मुद्राएँ होती हैं।', hi: 'सूर्य नमस्कार में 12 आसन शामिल हैं जो संपूर्ण शरीर का व्यायाम कराते हैं।' },
      { en: 'ताड़ासन लंबाई व मुद्रा (Posture) सुधारता है; भुजंगासन रीढ़ को लचीला बनाता है।', hi: 'ताड़ासन, वृक्षासन व भुजंगासन विद्यार्थियों हेतु अत्यंत लाभकारी हैं।' },
    ],
    defTerm: { en: 'प्राणायाम (Pranayama)', hi: 'प्राणायाम' },
    defMeaning: { en: 'प्राण (श्वास) का नियंत्रित विस्तार व नियमन जिससे फेफड़ों की क्षमता और मानसिक एकाग्रता बढ़ती है।', hi: 'श्वास-प्रश्वास पर वैज्ञानिक नियंत्रण द्वारा प्राणशक्ति का विस्तार।' },
    mcqQ: { en: 'अंतर्राष्ट्रीय योग दिवस प्रतिवर्ष किस तिथि को मनाया जाता है?', hi: 'अंतर्राष्ट्रीय योग दिवस किस तिथि को मनाया जाता है?' },
    mcqOpts: { en: ['5 जून', '21 जून', '29 अगस्त', '14 नवंबर'], hi: ['5 जून', '21 जून', '29 अगस्त', '14 नवंबर'] },
    mcqAnsIdx: 1,
    mcqExp: { en: 'संयुक्त राष्ट्र द्वारा घोषित अंतर्राष्ट्रीय योग दिवस प्रतिवर्ष 21 जून को मनाया जाता है।', hi: '21 जून को प्रतिवर्ष अंतर्राष्ट्रीय योग दिवस मनाया जाता है।' },
    saQ: { en: 'विद्यार्थियों के लिए प्राणायाम के तीन प्रमुख लाभ लिखिए।', hi: 'विद्यार्थियों के लिए प्राणायाम के तीन प्रमुख लाभ लिखिए।' },
    saA: { en: '1. मस्तिष्क में ऑक्सीजन प्रवाह बढ़कर स्मरण शक्ति व एकाग्रता तेज होती है। 2. बोर्ड परीक्षा का तनाव और घबराहट दूर होती है। 3. श्वसन तंत्र और रोग-प्रतिरोधक क्षमता मजबूत होती है।', hi: '1. एकाग्रता व स्मरण शक्ति में वृद्धि। 2. परीक्षा तनाव से मुक्ति। 3. फेफड़ों व प्रतिरक्षा तंत्र की मजबूती।' },
    accent: 'green',
  },
];

export const EXPANDED_CURRICULUM_CHAPTERS: Chapter[] = EXPANDED_SEEDS.map(buildChapter);
