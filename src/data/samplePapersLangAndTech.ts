import { SamplePaper } from '../types';

const LANG_INSTRUCTIONS = [
  {
    en: 'The paper covers Reading/Comprehension, Grammar, Writing Skills, and Literature with complete board-style answers.',
    hi: 'इस प्रश्न-पत्र में अपठित बोध, व्याकरण, रचनात्मक लेखन तथा पाठ्यपुस्तक के संपूर्ण बोर्ड-स्तरीय उत्तर सम्मिलित हैं।',
  },
  {
    en: 'Adhere to proper format in Letters, Essays, and Grammar transformations to earn full marks.',
    hi: 'पत्र, निबंध/अनुच्छेद एवं व्याकरण में शुद्ध प्रारूप और वर्तनी का ध्यान रखें।',
  },
];

const IT_INSTRUCTIONS = [
  {
    en: 'Based on CBSE IT Code 402 & State Board Computer Class 10 syllabus (50 Marks Theory + 50 Practical).',
    hi: 'CBSE IT कोड 402 एवं राज्य बोर्ड कंप्यूटर कक्षा 10 पाठ्यक्रम (50 लिखित + 50 प्रैक्टिकल) पर आधारित।',
  },
  {
    en: 'Write exact SQL syntax, spreadsheet formulas, and clear definitions.',
    hi: 'सटीक SQL क्वेरी, स्प्रेडशीट सूत्र एवं स्पष्ट परिभाषाएँ लिखें।',
  },
];

export const LANG_AND_TECH_SAMPLE_PAPERS: SamplePaper[] = [
  // =========================================================================
  // ENGLISH — SAMPLE PAPER 1
  // =========================================================================
  {
    id: 'sp-english-1',
    subjectId: 'english',
    paperNumber: 1,
    title: {
      en: 'English — Sample Paper 1 (Reading, Grammar, Writing & First Flight)',
      hi: 'अंग्रेज़ी — सैंपल पेपर 1 (रीडिंग, व्याकरण, लेखन एवं साहित्य)',
    },
    subtitle: {
      en: 'CBSE / NCERT & State Board Pattern · Complete Model Answers',
      hi: 'CBSE / NCERT व राज्य बोर्ड पैटर्न · संपूर्ण आदर्श उत्तर सहित',
    },
    difficulty: 'Board Level',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: LANG_INSTRUCTIONS,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Grammar & Literature MCQs', hi: 'खंड अ — व्याकरण एवं साहित्य MCQ' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Choose the correct reported speech: He said to me, "Do you like classical music?"',
              hi: 'सही Indirect Speech चुनिए: He said to me, "Do you like classical music?"',
            },
            options: {
              en: [
                'He asked me if I liked classical music.',
                'He told me that I liked classical music.',
                'He asked me if I like classical music.',
                'He asked me did I like classical music.',
              ],
              hi: [
                'He asked me if I liked classical music.',
                'He told me that I liked classical music.',
                'He asked me if I like classical music.',
                'He asked me did I like classical music.',
              ],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'Yes/No interrogative sentences change "said to" → "asked", join with "if/whether", and shift Present Simple ("like") → Past Simple ("liked").', hi: 'प्रश्नवाचक (Yes/No) वाक्य में "said to" को "asked" में बदलते हैं, "if" लगाते हैं और Present Simple को Past Simple ("liked") में बदलते हैं।' },
            ],
            finalAnswer: { en: '(A) He asked me if I liked classical music.', hi: '(A) He asked me if I liked classical music.' },
            chapterRef: { en: 'Grammar: Reported Speech', hi: 'व्याकरण: Reported Speech' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Fill in the blank with the right subject-verb agreement: Neither the teacher nor the students ____ present yesterday.',
              hi: 'रिक्त स्थान में सही क्रिया भरिए: Neither the teacher nor the students ____ present yesterday.',
            },
            options: {
              en: ['was', 'were', 'is', 'has been'],
              hi: ['was', 'were', 'is', 'has been'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'In "Neither...nor" constructions, the verb agrees with the nearer subject ("students" — plural) and "yesterday" requires past tense → "were".', hi: '"Neither...nor" में क्रिया निकटतम कर्ता ("students" — बहुवचन) तथा "yesterday" (भूतकाल) के अनुसार "were" होगी।' },
            ],
            finalAnswer: { en: '(B) were', hi: '(B) were' },
            chapterRef: { en: 'Grammar: Subject-Verb Concord', hi: 'व्याकरण: Subject-Verb Concord' },
          },
          {
            qNo: 'Q3',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'In "A Letter to God", why did Lencho call the post office employees "a bunch of crooks"?',
              hi: '"A Letter to God" में लेंचो ने डाकघर के कर्मचारियों को "a bunch of crooks" क्यों कहा?',
            },
            options: {
              en: [
                'They refused to post his letter.',
                'He received only 70 pesos instead of 100 pesos and suspected them of stealing 30 pesos.',
                'They laughed at his handwriting.',
                'They lost his envelope.',
              ],
              hi: [
                'उन्होंने उसका पत्र भेजने से मना किया।',
                'उसे 100 के बजाय 70 पेसो मिले और उसने उन पर 30 पेसो चुराने का संदेह किया।',
                'वे उसकी लिखावट पर हँसे।',
                'उन्होंने उसका लिफाफा खो दिया।',
              ],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Lencho had blind faith that God could not make a mistake, so when he found 70 pesos collected by kind postal staff, he ironically accused them of taking the missing 30 pesos.', hi: 'लेंचो को विश्वास था कि ईश्वर गलती नहीं कर सकते, इसलिए 70 पेसो मिलने पर उसने विडंबनापूर्वक डाककर्मियों पर 30 पेसो चुराने का संदेह किया।' },
            ],
            finalAnswer: { en: '(B) He suspected them of stealing the remaining 30 pesos.', hi: '(B) उसने उन पर शेष 30 पेसो चुराने का संदेह किया।' },
            chapterRef: { en: 'Prose: A Letter to God', hi: 'गद्य: A Letter to God' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Short Literature Questions', hi: 'खंड ब — लघु साहित्य प्रश्न' },
        instruction: { en: 'Answer in 40–50 words each (3 marks each).', hi: '40–50 शब्दों में उत्तर दीजिए (प्रत्येक 3 अंक)।' },
        questions: [
          {
            qNo: 'Q4',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'How did the crow and the hemlock tree change Robert Frost’s mood in "Dust of Snow"?',
              hi: '"Dust of Snow" कविता में कौवे और धतूरे के वृक्ष ने कवि रॉबर्ट फ्रॉस्ट की मनोदशा कैसे बदली?',
            },
            solutionSteps: [
              { en: 'Both the crow and the poisonous hemlock tree are conventionally symbols of gloom and sorrow.', hi: 'कौवा और हेमलॉक वृक्ष दोनों परंपरागत रूप से उदासी के प्रतीक माने जाते हैं।' },
              { en: 'When the crow shook fine snow dust onto the poet, this simple natural touch instantly lifted his regretful mood and saved the rest of his day.', hi: 'जब कौवे ने बर्फ के बारीक कण कवि पर गिराए, तो प्रकृति के इस छोटे-से स्पर्श ने उनकी निराशा दूर कर शेष दिन बचा लिया।' },
            ],
            finalAnswer: { en: 'Even small, seemingly negative moments in nature can heal sorrow and renew hope.', hi: 'प्रकृति का छोटा-सा क्षण भी उदासी को आशा में बदल सकता है।' },
            chapterRef: { en: 'Poetry: Dust of Snow', hi: 'काव्य: Dust of Snow' },
          },
          {
            qNo: 'Q5',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'What "twin obligations" does Nelson Mandela mention in "Long Walk to Freedom"?',
              hi: 'नेल्सन मंडेला ने "Long Walk to Freedom" में किन "दोहरे कर्तव्यों (Twin Obligations)" का उल्लेख किया है?',
            },
            solutionSteps: [
              { en: 'Mandela states every person has two obligations: (1) obligations to family, parents, spouse, and children, and (2) obligations to one’s people, community, and country.', hi: 'मंडेला के अनुसार हर व्यक्ति के दो कर्तव्य हैं: (1) परिवार, माता-पिता व बच्चों के प्रति, और (2) अपने समाज व देश के प्रति।' },
              { en: 'Under apartheid in South Africa, a Black citizen who tried to serve his people was inevitably torn away from his family.', hi: 'दक्षिण अफ्रीका में रंगभेद के कारण अपने देश की सेवा करने वाले अश्वेत नागरिकों को अपने परिवार से अलग कर दिया जाता था।' },
            ],
            finalAnswer: { en: 'Obligation to family and obligation to community/country.', hi: 'परिवार के प्रति कर्तव्य और राष्ट्र/समाज के प्रति कर्तव्य।' },
            chapterRef: { en: 'Prose: Nelson Mandela', hi: 'गद्य: Nelson Mandela' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Formal Writing Skill (Letter)', hi: 'खंड स — औपचारिक पत्र लेखन' },
        instruction: { en: 'Write in proper board format (5 Marks).', hi: 'उचित बोर्ड प्रारूप में लिखिए (5 अंक)।' },
        questions: [
          {
            qNo: 'Q6',
            qType: 'la',
            marks: 5,
            question: {
              en: 'Write a letter to the Editor of a national daily highlighting the rising problem of plastic waste around schools and suggesting practical solutions.',
              hi: 'विद्यालयों के आसपास बढ़ते प्लास्टिक कचरे की समस्या और उसके व्यावहारिक समाधानों पर किसी राष्ट्रीय समाचार-पत्र के संपादक को पत्र लिखिए।',
            },
            solutionSteps: [
              { en: 'Sender’s Address: 14, Vidya Nagar, New Delhi | Date: 15 February 2027', hi: 'प्रेषक का पता: 14, विद्या नगर, नई दिल्ली | दिनांक: 15 फरवरी 2027' },
              { en: 'Receiver: The Editor, The National Herald, New Delhi | Subject: Urgent need to curb single-use plastic waste around school zones.', hi: 'प्राप्तकर्ता: संपादक, द नेशनल हेराल्ड | विषय: विद्यालय क्षेत्रों में एकल-उपयोग प्लास्टिक कचरे की रोकथाम।' },
              { en: 'Body: Through the columns of your esteemed newspaper, I wish to draw authorities’ attention to heaps of single-use plastic wrappers clogging drains near schools. This harms street animals and breeds disease. Installing colour-coded dustbins, enforcing a strict plastic-free campus rule, and encouraging steel tiffins/cloth bags can solve this rapidly.', hi: 'मुख्य भाग: आपके प्रतिष्ठित समाचार-पत्र के माध्यम से मैं विद्यालयों के पास फैलते प्लास्टिक कचरे की ओर ध्यान आकृष्ट करना चाहता हूँ। रंग-कोडित कूड़ेदान, प्लास्टिक-मुक्त परिसर नियम तथा कपड़े के थैलों के प्रयोग से इस समस्या का प्रभावी समाधान संभव है।' },
              { en: 'Complimentary Close: Yours sincerely, Aarav Sharma (Class X Student).', hi: 'समापन: भवदीय, आरव शर्मा (कक्षा 10 विद्यार्थी)।' },
            ],
            finalAnswer: { en: 'Full 5-mark layout: Format (1) + Content (2) + Organisation & Accuracy (2).', hi: 'पूर्ण 5-अंक संरचना: प्रारूप (1) + विषयवस्तु (2) + भाषा शुद्धता (2)।' },
            chapterRef: { en: 'Writing Skills: Letter to Editor', hi: 'लेखन कौशल: संपादक को पत्र' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // ENGLISH — SAMPLE PAPER 2
  // =========================================================================
  {
    id: 'sp-english-2',
    subjectId: 'english',
    paperNumber: 2,
    title: {
      en: 'English — Sample Paper 2 (Footprints, Poetry, Tenses & Analytical Paragraph)',
      hi: 'अंग्रेज़ी — सैंपल पेपर 2 (पूरक साहित्य, काव्य, काल व अनुच्छेद लेखन)',
    },
    subtitle: {
      en: 'Error Correction, Character Sketches & Analytical Writing Solutions',
      hi: 'त्रुटि सुधार, चरित्र-चित्रण एवं विश्लेषणात्मक अनुच्छेद के पूर्ण उत्तर',
    },
    difficulty: 'High Scoring',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: LANG_INSTRUCTIONS,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Grammar & Editing MCQs', hi: 'खंड अ — व्याकरण एवं शुद्धिकरण MCQ' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Choose the correct modal verb: You ____ wear a helmet while riding a two-wheeler; it is mandatory by law.',
              hi: 'सही Modal Verb चुनिए: You ____ wear a helmet while riding a two-wheeler; it is mandatory by law.',
            },
            options: {
              en: ['might', 'must', 'could', 'would'],
              hi: ['might', 'must', 'could', 'would'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: '"Must" expresses strong legal compulsion and mandatory obligation.', hi: '"Must" का प्रयोग अनिवार्य कानूनी नियम या बाध्यता दर्शाने हेतु किया जाता है।' },
            ],
            finalAnswer: { en: '(B) must', hi: '(B) must' },
            chapterRef: { en: 'Grammar: Modals', hi: 'व्याकरण: Modals' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which poetic device is used in "Fire and Ice" where "Fire" stands for desire and "Ice" stands for hatred?',
              hi: '"Fire and Ice" कविता में "Fire" (इच्छा) और "Ice" (घृणा) के लिए किस काव्य अलंकार का प्रयोग हुआ है?',
            },
            options: {
              en: ['Simile', 'Symbolism / Metaphor', 'Onomatopoeia', 'Oxymoron'],
              hi: ['उपमा (Simile)', 'प्रतीकात्मकता / रूपक (Symbolism / Metaphor)', 'ध्वन्यर्थव्यंजना', 'विरोधाभास'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Robert Frost uses Fire as a direct symbol/metaphor for greed and Ice for cold hatred.', hi: 'रॉबर्ट फ्रॉस्ट ने अग्नि को असीमित इच्छा और बर्फ को कठोर घृणा के प्रतीक (Symbolism) रूप में प्रयोग किया है।' },
            ],
            finalAnswer: { en: '(B) Symbolism / Metaphor', hi: '(B) प्रतीकात्मकता / रूपक' },
            chapterRef: { en: 'Poetry: Fire and Ice', hi: 'काव्य: Fire and Ice' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Character Sketch & Literature', hi: 'खंड ब — चरित्र-चित्रण व साहित्य' },
        instruction: { en: 'Answer concisely with text references (5 Marks).', hi: 'पाठ संदर्भ सहित उत्तर लिखिए (5 अंक)।' },
        questions: [
          {
            qNo: 'Q3',
            qType: 'la',
            marks: 5,
            question: {
              en: 'Write a character sketch of Bholi (Sulekha) showing how education transformed her from a timid girl into a confident young woman.',
              hi: 'भोली (सुलेखा) का चरित्र-चित्रण कीजिए और दर्शाइए कि शिक्षा ने उसे एक संकोची बालिका से आत्मविश्वासी युवती में कैसे बदला।',
            },
            solutionSteps: [
              { en: '1. Early Neglect: Smallpox marks and a childhood fall left Bholi stammering and neglected by her own family.', hi: '1. प्रारंभिक उपेक्षा: चेचक के दाग व हकलाने के कारण परिवार में उसकी उपेक्षा होती थी।' },
              { en: '2. Role of Teacher: Her compassionate school teacher encouraged her gently, helping her overcome fear and speak clearly.', hi: '2. शिक्षिका का मार्गदर्शन: स्नेही शिक्षिका के प्रोत्साहन ने उसका डर दूर किया और आत्मविश्वास जगाया।' },
              { en: '3. Courageous Stand: At her wedding, when greedy Bishamber demanded ₹5,000 dowry, Sulekha boldly refused to marry him and pledged to teach at her village school.', hi: '3. साहसी निर्णय: विवाह में दहेज माँगने पर सुलेखा ने निर्भीकता से विवाह अस्वीकार किया और शिक्षिका बनकर माता-पिता की सेवा का संकल्प लिया।' },
            ],
            finalAnswer: { en: 'Education gave Bholi dignity, voice, and courage to reject dowry.', hi: 'शिक्षा ने भोली को स्वाभिमान, वाणी और दहेज के विरोध का साहस दिया।' },
            chapterRef: { en: 'Footprints: Bholi', hi: 'पूरक पाठ: Bholi' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Analytical Paragraph / Essay', hi: 'खंड स — अनुच्छेद / निबंध लेखन' },
        instruction: { en: 'Write an analytical paragraph in 100–120 words (5 Marks).', hi: '100–120 शब्दों में विश्लेषणात्मक अनुच्छेद लिखिए (5 अंक)।' },
        questions: [
          {
            qNo: 'Q4',
            qType: 'la',
            marks: 5,
            question: {
              en: 'Write an analytical paragraph on "Benefits of Daily Outdoor Sports vs Excessive Mobile Screen Time" for Class 10 students.',
              hi: 'कक्षा 10 के विद्यार्थियों के लिए "दैनिक आउटडोर खेलों के लाभ बनाम अत्यधिक मोबाइल स्क्रीन समय" पर विश्लेषणात्मक अनुच्छेद लिखिए।',
            },
            solutionSteps: [
              { en: 'Topic Sentence: Balanced daily physical activity dramatically outperforms passive screen scrolling in boosting teenage health and exam concentration.', hi: 'प्रारंभ: नियमित शारीरिक खेल मोबाइल स्क्रीन पर समय बिताने की तुलना में किशोर स्वास्थ्य और एकाग्रता के लिए कहीं अधिक लाभकारी हैं।' },
              { en: 'Analysis: Just 45 minutes of outdoor sports improves blood circulation, sleep quality, teamwork, and stress resilience. Conversely, prolonged screen use leads to eye strain, irregular sleep cycles, and reduced attention spans during board exam preparation.', hi: 'विश्लेषण: 45 मिनट का आउटडोर खेल रक्त संचार, नींद व तनाव प्रबंधन बेहतर बनाता है, जबकि अधिक स्क्रीन समय आँखों पर दबाव और एकाग्रता में कमी लाता है।' },
              { en: 'Conclusion: Students should limit recreational screen usage to under one hour and reserve evenings for outdoor play to achieve peak academic performance.', hi: 'निष्कर्ष: विद्यार्थियों को मनोरंजन स्क्रीन समय सीमित कर प्रतिदिन खेल को दिनचर्या में शामिल करना चाहिए।' },
            ],
            finalAnswer: { en: 'Structured 110-word analytical paragraph with Topic, Comparison, and Conclusion.', hi: 'सुगठित विश्लेषणात्मक अनुच्छेद — भूमिका, तुलना एवं निष्कर्ष सहित।' },
            chapterRef: { en: 'Writing Skills: Analytical Paragraph', hi: 'लेखन कौशल: Analytical Paragraph' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // HINDI — SAMPLE PAPER 1
  // =========================================================================
  {
    id: 'sp-hindi-1',
    subjectId: 'hindi',
    paperNumber: 1,
    title: {
      en: 'Hindi — Sample Paper 1 (Kshitij, Kritika, Vyakaran & Lekhan)',
      hi: 'हिंदी — सैंपल पेपर 1 (क्षितिज, कृतिका, व्याकरण एवं लेखन कौशल)',
    },
    subtitle: {
      en: 'Surdas Pad, Netaji ka Chashma, Vakya-Vachya & Formal Letter',
      hi: 'सूरदास के पद, नेताजी का चश्मा, वाक्य-वाच्य-अलंकार एवं औपचारिक पत्र',
    },
    difficulty: 'Board Level',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: LANG_INSTRUCTIONS,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Hindi Vyakaran MCQs', hi: 'खंड अ — व्यावहारिक हिंदी व्याकरण MCQ' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Identify the sentence type (रचना के आधार पर वाक्य भेद): "जब वर्षा हुई, तब मोर नाचने लगे।"',
              hi: 'रचना के आधार पर वाक्य भेद पहचानिए: "जब वर्षा हुई, तब मोर नाचने लगे।"',
            },
            options: {
              en: ['सरल वाक्य (Simple)', 'संयुक्त वाक्य (Compound)', 'मिश्र वाक्य (Complex)', 'आज्ञावाचक वाक्य'],
              hi: ['सरल वाक्य', 'संयुक्त वाक्य', 'मिश्र वाक्य', 'आज्ञावाचक वाक्य'],
            },
            correctOptionIndex: 2,
            solutionSteps: [
              { en: 'Sentences connected by correlative pairs "जब...तब" have one principal clause and one subordinate clause → मिश्र वाक्य (Complex Sentence).', hi: '‘जब...तब’ योजक से जुड़ा वाक्य, जिसमें एक प्रधान उपवाक्य और एक आश्रित उपवाक्य हो, मिश्र वाक्य कहलाता है।' },
            ],
            finalAnswer: { en: '(C) मिश्र वाक्य (Complex Sentence)', hi: '(C) मिश्र वाक्य' },
            chapterRef: { en: 'व्याकरण: रचना के आधार पर वाक्य भेद', hi: 'व्याकरण: रचना के आधार पर वाक्य भेद' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Identify the Voice (वाच्य): "मुझसे अब चला नहीं जाता।"',
              hi: 'निम्नलिखित वाक्य में वाच्य का भेद बताइए: "मुझसे अब चला नहीं जाता।"',
            },
            options: {
              en: ['कर्तृवाच्य', 'कर्मवाच्य', 'भाववाच्य', 'मिश्रवाच्य'],
              hi: ['कर्तृवाच्य', 'कर्मवाच्य', 'भाववाच्य', 'मिश्रवाच्य'],
            },
            correctOptionIndex: 2,
            solutionSteps: [
              { en: 'Inability expressed with an intransitive verb ("चलना") in masculine singular form indicates भाववाच्य.', hi: 'अकर्मक क्रिया के साथ असमर्थता का भाव और क्रिया सदैव पुल्लिंग एकवचन होने से यह भाववाच्य है।' },
            ],
            finalAnswer: { en: '(C) भाववाच्य', hi: '(C) भाववाच्य' },
            chapterRef: { en: 'व्याकरण: वाच्य', hi: 'व्याकरण: वाच्य' },
          },
          {
            qNo: 'Q3',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'In Surdas’s Pad, what does "कमल पात रहत जल भीतर" metaphorically indicate about Uddhav?',
              hi: 'सूरदास के पद में "कमल पात रहत जल भीतर" के माध्यम से गोपियों ने उद्धव पर क्या व्यंग्य किया है?',
            },
            options: {
              en: [
                'Uddhav lives near a pond.',
                'Despite staying close to Krishna, Uddhav remained untouched by Krishna’s love.',
                'Uddhav dislikes lotus flowers.',
                'Uddhav is a great warrior.',
              ],
              hi: [
                'उद्धव तालाब के पास रहते हैं।',
                'श्रीकृष्ण के पास रहकर भी उद्धव उनके प्रेम-रस से पूरी तरह अछूते रहे।',
                'उद्धव को कमल पसंद नहीं।',
                'उद्धव महान योद्धा हैं।',
              ],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Just as a lotus leaf stays in water without letting a single drop stain it, Uddhav stayed beside Krishna yet felt no devotion or love.', hi: 'जिस प्रकार कमल का पत्ता जल में रहकर भी भीगता नहीं, उसी प्रकार उद्धव कृष्ण के सान्निध्य में रहकर भी प्रेम से वंचित रहे।' },
            ],
            finalAnswer: { en: '(B) श्रीकृष्ण के पास रहकर भी उद्धव प्रेम से अछूते रहे।', hi: '(B) श्रीकृष्ण के पास रहकर भी उद्धव प्रेम से अछूते रहे।' },
            chapterRef: { en: 'क्षितिज काव्य: सूरदास के पद', hi: 'क्षितिज काव्य: सूरदास के पद' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Literature Short Answers', hi: 'खंड ब — क्षितिज एवं कृतिका प्रश्नोत्तर' },
        instruction: { en: 'Answer in 30–40 words each (3 Marks each).', hi: '30–40 शब्दों में उत्तर दीजिए (प्रत्येक 3 अंक)।' },
        questions: [
          {
            qNo: 'Q4',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'Why were Haldar Sahab’s eyes filled with tears at the end of "नेताजी का चश्मा"?',
              hi: '"नेताजी का चश्मा" पाठ के अंत में हालदार साहब की आँखें क्यों भर आईं?',
            },
            solutionSteps: [
              { en: 'After Captain Chashmewala’s death, Haldar Sahab feared Netaji’s statue would remain without glasses.', hi: 'कैप्टन चश्मेवाले की मृत्यु के बाद हालदार साहब को लगा कि अब नेताजी की मूर्ति बिना चश्मे की रहेगी।' },
              { en: 'Seeing a handmade sarkande (reed) spectacle placed by village children proved that patriotism lives on in the new generation, moving him to tears.', hi: 'किंतु मूर्ति पर बच्चों द्वारा बनाया गया सरकंडे का चश्मा देखकर उन्हें विश्वास हो गया कि नई पीढ़ी में देशभक्ति जीवित है; इसी भावुकता से उनकी आँखें भर आईं।' },
            ],
            finalAnswer: { en: 'बच्चों द्वारा लगाया गया सरकंडे का चश्मा भावी पीढ़ी की देशभक्ति का प्रमाण था।', hi: 'बच्चों द्वारा लगाया गया सरकंडे का चश्मा भावी पीढ़ी की देशभक्ति का प्रमाण था।' },
            chapterRef: { en: 'क्षितिज गद्य: नेताजी का चश्मा', hi: 'क्षितिज गद्य: नेताजी का चश्मा' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Creative Writing (Letter & Paragraph)', hi: 'खंड स — रचनात्मक लेखन (पत्र लेखन)' },
        instruction: { en: 'Write a complete formal letter (5 Marks).', hi: 'औपचारिक पत्र लिखिए (5 अंक)।' },
        questions: [
          {
            qNo: 'Q5',
            qType: 'la',
            marks: 5,
            question: {
              en: 'Write an application in Hindi to your School Principal requesting additional reference books and model papers in the school library.',
              hi: 'विद्यालय के पुस्तकालय में कक्षा 10 के लिए अतिरिक्त संदर्भ पुस्तकें और मॉडल पेपर उपलब्ध कराने हेतु प्रधानाचार्य को प्रार्थना-पत्र लिखिए।',
            },
            solutionSteps: [
              { en: 'सेवा में, श्रीमान प्रधानाचार्य महोदय, राजकीय उच्च माध्यमिक विद्यालय, बिजनौर।', hi: 'सेवा में, श्रीमान प्रधानाचार्य महोदय, राजकीय उच्च माध्यमिक विद्यालय, बिजनौर।' },
              { en: 'विषय: पुस्तकालय में कक्षा 10 के सैंपल पेपर एवं संदर्भ पुस्तकें मँगवाने हेतु प्रार्थना-पत्र।', hi: 'विषय: पुस्तकालय में कक्षा 10 के सैंपल पेपर एवं संदर्भ पुस्तकें मँगवाने हेतु प्रार्थना-पत्र।' },
              { en: 'महोदय, सविनय निवेदन है कि मैं कक्षा 10 ‘अ’ का विद्यार्थी हूँ। आगामी बोर्ड परीक्षा की श्रेष्ठ तैयारी के लिए विद्यार्थियों को गणित, विज्ञान व सामाजिक विज्ञान की नवीनतम संदर्भ पुस्तकों एवं हल सहित सैंपल पेपर की आवश्यकता है। अतः कृपया पुस्तकालय में इनकी पर्याप्त प्रतियाँ उपलब्ध कराने की कृपा करें।', hi: 'महोदय, सविनय निवेदन है कि मैं कक्षा 10 ‘अ’ का विद्यार्थी हूँ। आगामी बोर्ड परीक्षा की श्रेष्ठ तैयारी के लिए विद्यार्थियों को गणित, विज्ञान व सामाजिक विज्ञान की नवीनतम संदर्भ पुस्तकों एवं हल सहित सैंपल पेपर की आवश्यकता है। अतः कृपया पुस्तकालय में इनकी पर्याप्त प्रतियाँ उपलब्ध कराने की कृपा करें।' },
              { en: 'सधन्यवाद! आपका आज्ञाकारी शिष्य, रोहित शर्मा, कक्षा 10 ‘अ’।', hi: 'सधन्यवाद! आपका आज्ञाकारी शिष्य, रोहित शर्मा, कक्षा 10 ‘अ’।' },
            ],
            finalAnswer: { en: 'संपूर्ण औपचारिक प्रार्थना-पत्र (प्रारूप + विषयवस्तु + समापन)।', hi: 'संपूर्ण औपचारिक प्रार्थना-पत्र (प्रारूप + विषयवस्तु + समापन)।' },
            chapterRef: { en: 'लेखन कौशल: औपचारिक पत्र', hi: 'लेखन कौशल: औपचारिक पत्र' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // HINDI — SAMPLE PAPER 2
  // =========================================================================
  {
    id: 'sp-hindi-2',
    subjectId: 'hindi',
    paperNumber: 2,
    title: {
      en: 'Hindi — Sample Paper 2 (Tulsidas, Balgobin Bhagat, Alankar & Anuchhed)',
      hi: 'हिंदी — सैंपल पेपर 2 (तुलसीदास, बालगोबिन भगत, अलंकार एवं अनुच्छेद)',
    },
    subtitle: {
      en: 'Alankar, Pad-Parichay, Poetry Explanation & Paragraph Writing',
      hi: 'अलंकार, पद-परिचय, काव्य व्याख्या एवं अनुच्छेद लेखन के पूर्ण हल',
    },
    difficulty: 'High Scoring',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: LANG_INSTRUCTIONS,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Alankar & Pad-Parichay MCQs', hi: 'खंड अ — अलंकार एवं पद-परिचय MCQ' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Identify the Alankar: "सोहत ओढ़े पीत पट स्याम सलोने गात। मनहुँ नीलमनि सैल पर आतप परयो प्रभात॥"',
              hi: 'पंक्ति में निहित अलंकार पहचानिए: "सोहत ओढ़े पीत पट स्याम सलोने गात। मनहुँ नीलमनि सैल पर आतप परयो प्रभात॥"',
            },
            options: {
              en: ['श्लेष अलंकार', 'उत्प्रेक्षा अलंकार', 'अतिशयोक्ति अलंकार', 'मानवीकरण अलंकार'],
              hi: ['श्लेष अलंकार', 'उत्प्रेक्षा अलंकार', 'अतिशयोक्ति अलंकार', 'मानवीकरण अलंकार'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Presence of the poetic cue word "मनहुँ" (as if / imagining) clearly identifies उत्प्रेक्षा अलंकार.', hi: 'जहाँ उपमेय में उपमान की संभावना व्यक्त की जाए और ‘मनु, मानो, मनहुँ, जनु, जानो’ वाचक शब्द आएँ, वहाँ उत्प्रेक्षा अलंकार होता है।' },
            ],
            finalAnswer: { en: '(B) उत्प्रेक्षा अलंकार', hi: '(B) उत्प्रेक्षा अलंकार' },
            chapterRef: { en: 'व्याकरण: अलंकार', hi: 'व्याकरण: अलंकार' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Whom did Balgobin Bhagat consider his "साहब" (Spiritual Master)?',
              hi: 'बालगोबिन भगत किसे अपना "साहब" मानते थे?',
            },
            options: {
              en: ['सूरदास', 'कबीरदास', 'तुलसीदास', 'रैदास'],
              hi: ['सूरदास', 'कबीरदास', 'तुलसीदास', 'रैदास'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Balgobin Bhagat followed Kabir’s ideals, sang Kabir’s padas, and offered his entire harvest first to Kabirpanthi Math.', hi: 'बालगोबिन भगत कबीर को साहब मानते थे, उन्हीं के पद गाते थे और खेत की उपज पहले कबीरपंथी मठ में अर्पित करते थे।' },
            ],
            finalAnswer: { en: '(B) कबीरदास', hi: '(B) कबीरदास' },
            chapterRef: { en: 'क्षितिज गद्य: बालगोबिन भगत', hi: 'क्षितिज गद्य: बालगोबिन भगत' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Literature Analysis', hi: 'खंड ब — साहित्यिक विश्लेषण' },
        instruction: { en: 'Answer clearly in 50–60 words (4 Marks).', hi: '50–60 शब्दों में स्पष्ट उत्तर लिखिए (4 अंक)।' },
        questions: [
          {
            qNo: 'Q3',
            qType: 'sa',
            marks: 4,
            question: {
              en: 'In "राम-लक्ष्मण-परशुराम संवाद", what qualities of a true warrior (शूरवीर) does Lakshman state?',
              hi: '"राम-लक्ष्मण-परशुराम संवाद" के आधार पर लक्ष्मण ने सच्चे शूरवीर के क्या लक्षण बताए हैं?',
            },
            solutionSteps: [
              { en: '1. True warriors prove their bravery through heroic deeds on the battlefield, not by boasting in words ("सूर समर करनी करहिं, कहि न जनावहिं आपु").', hi: '1. सच्चे शूरवीर युद्धभूमि में अपनी वीरता का प्रदर्शन करते हैं, केवल वचनों से अपनी प्रशंसा नहीं करते।' },
              { en: '2. They stay calm, humble, and do not intimidate the weak or cowards with empty threats.', hi: '2. वे धैर्यवान व विनम्र होते हैं और कोरी धमकियाँ नहीं देते।' },
            ],
            finalAnswer: { en: 'सच्चा शूरवीर रणभूमि में कर्म से वीरता दिखाता है, वाणी से डींग नहीं हाँकता।', hi: 'सच्चा शूरवीर रणभूमि में कर्म से वीरता दिखाता है, वाणी से डींग नहीं हाँकता।' },
            chapterRef: { en: 'क्षितिज काव्य: राम-लक्ष्मण-परशुराम संवाद', hi: 'क्षितिज काव्य: राम-लक्ष्मण-परशुराम संवाद' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Paragraph Writing (अनुच्छेद लेखन)', hi: 'खंड स — अनुच्छेद लेखन' },
        instruction: { en: 'Write a cohesive paragraph in ~120 words (5 Marks).', hi: 'लगभग 120 शब्दों में सारगर्भित अनुच्छेद लिखिए (5 अंक)।' },
        questions: [
          {
            qNo: 'Q4',
            qType: 'la',
            marks: 5,
            question: {
              en: 'Write an अनुच्छेद (Paragraph) on "स्वच्छ भारत, स्वस्थ भारत" (Clean India, Healthy India).',
              hi: '"स्वच्छ भारत, स्वस्थ भारत" विषय पर लगभग 120 शब्दों में अनुच्छेद लिखिए।',
            },
            solutionSteps: [
              { en: 'स्वच्छता केवल बाहरी सौंदर्य का विषय नहीं, बल्कि स्वस्थ जीवन और समृद्ध राष्ट्र की आधारशिला है। जहाँ गंदगी होती है, वहाँ डेंगू, मलेरिया और टाइफाइड जैसी बीमारियाँ तेजी से फैलती हैं।', hi: 'स्वच्छता केवल बाहरी सौंदर्य का विषय नहीं, बल्कि स्वस्थ जीवन और समृद्ध राष्ट्र की आधारशिला है। जहाँ गंदगी होती है, वहाँ डेंगू, मलेरिया और टाइफाइड जैसी बीमारियाँ तेजी से फैलती हैं।' },
              { en: 'महात्मा गांधी का सपना था कि भारत का प्रत्येक गाँव और नगर स्वच्छ हो। गीले व सूखे कचरे का पृथक्करण, प्लास्टिक का बहिष्कार तथा सार्वजनिक स्थानों पर कूड़ेदान का प्रयोग करके हर विद्यार्थी इस अभियान का दूत बन सकता है। स्वच्छ वातावरण से ही स्वस्थ नागरिक और सशक्त भारत का निर्माण होगा।', hi: 'महात्मा गांधी का सपना था कि भारत का प्रत्येक गाँव और नगर स्वच्छ हो। गीले व सूखे कचरे का पृथक्करण, प्लास्टिक का बहिष्कार तथा सार्वजनिक स्थानों पर कूड़ेदान का प्रयोग करके हर विद्यार्थी इस अभियान का दूत बन सकता है। स्वच्छ वातावरण से ही स्वस्थ नागरिक और सशक्त भारत का निर्माण होगा।' },
            ],
            finalAnswer: { en: 'पूर्ण 5-अंक अनुच्छेद: भूमिका, स्वास्थ्य संबंध, विद्यार्थी की भूमिका व निष्कर्ष।', hi: 'पूर्ण 5-अंक अनुच्छेद: भूमिका, स्वास्थ्य संबंध, विद्यार्थी की भूमिका व निष्कर्ष।' },
            chapterRef: { en: 'लेखन कौशल: अनुच्छेद लेखन', hi: 'लेखन कौशल: अनुच्छेद लेखन' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SANSKRIT — SAMPLE PAPER 1
  // =========================================================================
  {
    id: 'sp-sanskrit-1',
    subjectId: 'sanskrit',
    paperNumber: 1,
    title: {
      en: 'Sanskrit — Sample Paper 1 (Shemushi, Sandhi, Samas & Translation)',
      hi: 'संस्कृत — सैंपल पेपर 1 (शेमुषी, सन्धि, समास एवं अनुवाद)',
    },
    subtitle: {
      en: 'Shuchiparyavaranam, Sandhi-Vichchheda, Samas & Sanskrit Anuvad',
      hi: 'शुचिपर्यावरणम्, सन्धि-विच्छेद, समास एवं संस्कृत अनुवाद सहित हल',
    },
    difficulty: 'Board Level',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: LANG_INSTRUCTIONS,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Sandhi & Samas MCQs', hi: 'खंड अ — सन्धि एवं समास MCQ' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Choose the correct Sandhi-Vichchheda of "वागीशः":',
              hi: '"वागीशः" पद का शुद्ध सन्धि-विच्छेद चुनिए:',
            },
            options: {
              en: ['वाक् + ईशः', 'वाग + ईशः', 'वाच् + ईशः', 'वाग् + इशः'],
              hi: ['वाक् + ईशः', 'वाग + ईशः', 'वाच् + ईशः', 'वाग् + इशः'],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'By जश्त्व सन्धि (झलां जशोऽन्ते), first consonant क् changes to third consonant ग् before vowel ई → वाक् + ईशः = वागीशः।', hi: 'जश्त्व व्यंजन सन्धि के नियम से वर्ग के प्रथम वर्ण ‘क्’ का तृतीय वर्ण ‘ग्’ हो जाता है → वाक् + ईशः = वागीशः।' },
            ],
            finalAnswer: { en: '(A) वाक् + ईशः', hi: '(A) वाक् + ईशः' },
            chapterRef: { en: 'व्याकरण: व्यंजन सन्धि', hi: 'व्याकरण: व्यंजन सन्धि' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'What is the Samas Vigraha of "यथाशक्ति"?',
              hi: '"यथाशक्ति" समस्तपद का समास-विग्रह क्या होगा?',
            },
            options: {
              en: ['शक्तिम् अनतिक्रम्य', 'शक्तेः अभावः', 'शक्तिः च बलम् च', 'महती शक्तिः'],
              hi: ['शक्तिम् अनतिक्रम्य', 'शक्तेः अभावः', 'शक्तिः च बलम् च', 'महती शक्तिः'],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'अव्ययीभाव समास with prefix यथा means "अनतिक्रम्य" (according to capacity) → शक्तिम् अनतिक्रम्य।', hi: 'यहाँ अव्ययीभाव समास है; ‘यथा’ अव्यय के योग में ‘अनतिक्रम्य’ प्रयुक्त होता है → शक्तिम् अनतिक्रम्य।' },
            ],
            finalAnswer: { en: '(A) शक्तिम् अनतिक्रम्य (अव्ययीभाव समास)', hi: '(A) शक्तिम् अनतिक्रम्य (अव्ययीभाव समास)' },
            chapterRef: { en: 'व्याकरण: समास', hi: 'व्याकरण: समास' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Sanskrit Translation (संस्कृत अनुवाद)', hi: 'खंड ब — संस्कृत अनुवाद' },
        instruction: { en: 'Translate the following sentences into Sanskrit (4 Marks).', hi: 'निम्नलिखित वाक्यों का संस्कृत में अनुवाद कीजिए (4 अंक)।' },
        questions: [
          {
            qNo: 'Q3',
            qType: 'sa',
            marks: 4,
            question: {
              en: 'Translate into Sanskrit: (1) Students read books in school. (2) Always speak the truth. (3) Trees give us fruits. (4) India is our motherland.',
              hi: 'संस्कृत में अनुवाद कीजिए: (1) छात्र विद्यालय में पुस्तक पढ़ते हैं। (2) सदा सत्य बोलो। (3) वृक्ष हमें फल देते हैं। (4) भारत हमारी मातृभूमि है।',
            },
            solutionSteps: [
              { en: '(1) छात्राः विद्यालये पुस्तकानि पठन्ति।', hi: '(1) छात्राः विद्यालये पुस्तकानि पठन्ति।' },
              { en: '(2) सदा सत्यं वद।', hi: '(2) सदा सत्यं वद।' },
              { en: '(3) वृक्षाः अस्मभ्यं फलानि यच्छन्ति।', hi: '(3) वृक्षाः अस्मभ्यं फलानि यच्छन्ति।' },
              { en: '(4) भारतम् अस्माकं मातृभूमिः अस्ति।', hi: '(4) भारतम् अस्माकं मातृभूमिः अस्ति।' },
            ],
            finalAnswer: { en: 'All 4 grammatically accurate Sanskrit translations provided above.', hi: 'चारों वाक्यों के शुद्ध विभक्ति व लकार युक्त संस्कृत अनुवाद।' },
            chapterRef: { en: 'रचनात्मक कार्य: अनुवाद', hi: 'रचनात्मक कार्य: अनुवाद' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Shemushi Literature & Shloka Anvaya', hi: 'खंड स — शेमुषी पाठ एवं श्लोक अन्वय' },
        instruction: { en: 'Write the Anvaya and meaning (4 Marks).', hi: 'श्लोक का अन्वय एवं सरल अर्थ लिखिए (4 अंक)।' },
        questions: [
          {
            qNo: 'Q4',
            qType: 'la',
            marks: 4,
            question: {
              en: 'Write the Anvaya and meaning of: "दुर्वहमत्र जीवितं जातं प्रकृतिरेव शरणम्। शुचि-पर्यावरणम्॥"',
              hi: 'श्लोक का अन्वय एवं भावार्थ लिखिए: "दुर्वहमत्र जीवितं जातं प्रकृतिरेव शरणम्। शुचि-पर्यावरणम्॥"',
            },
            solutionSteps: [
              { en: 'अन्वयः — अत्र जीवितं दुर्वहं जातम्, अतः प्रकृतिः एव शरणम् (अस्ति)। पर्यावरणं शुचि (भवेत्)।', hi: 'अन्वयः — अत्र जीवितं दुर्वहं जातम्, अतः प्रकृतिः एव शरणम् (अस्ति)। पर्यावरणं शुचि (भवेत्)।' },
              { en: 'Meaning: Living in polluted modern cities has become extremely difficult; therefore, pure nature is our only true refuge. May our environment remain clean and sacred.', hi: 'भावार्थ: महानगरों के प्रदूषण में जीवन अत्यंत कठिन हो गया है, अतः शुद्ध प्रकृति ही हमारी एकमात्र शरण है। हमारा पर्यावरण पवित्र रहे।' },
            ],
            finalAnswer: { en: 'अन्वय व शुद्ध भावार्थ — शुचिपर्यावरणम् पाठ से।', hi: 'अन्वय व शुद्ध भावार्थ — शुचिपर्यावरणम् पाठ से।' },
            chapterRef: { en: 'शेमुषी पाठ 1: शुचिपर्यावरणम्', hi: 'शेमुषी पाठ 1: शुचिपर्यावरणम्' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SANSKRIT — SAMPLE PAPER 2
  // =========================================================================
  {
    id: 'sp-sanskrit-2',
    subjectId: 'sanskrit',
    paperNumber: 2,
    title: {
      en: 'Sanskrit — Sample Paper 2 (Pratyaya, Samaya, Subhashitani & Patra)',
      hi: 'संस्कृत — सैंपल पेपर 2 (प्रत्यय, समय-लेखन, सुभाषितानि व पत्र)',
    },
    subtitle: {
      en: 'Matup/Tvam Pratyaya, Clock Time in Sanskrit & Subhashitani Solutions',
      hi: 'मतुप्/त्व प्रत्यय, संस्कृत समय-लेखन, सुभाषितानि एवं अवकाश-पत्र',
    },
    difficulty: 'High Scoring',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: LANG_INSTRUCTIONS,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Pratyaya & Time MCQs', hi: 'खंड अ — प्रत्यय एवं समय-लेखन MCQ' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Combine प्रकृति + ठक् (प्रत्यय):',
              hi: 'प्रकृति + ठक् प्रत्यय के योग से बना शुद्ध पद होगा:',
            },
            options: {
              en: ['प्रकृतिकम्', 'प्राकृतिकम्', 'प्राकृतः', 'प्रकृतिमान्'],
              hi: ['प्रकृतिकम्', 'प्राकृतिकम्', 'प्राकृतः', 'प्रकृतिमान्'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'ठक् becomes इक and causes Vriddhi (प्र → प्रा) of the initial vowel → प्राकृतिकम्।', hi: 'ठक् प्रत्यय में ‘इक’ जुड़ता है और आदि स्वर की वृद्धि (प्र → प्रा) होती है → प्राकृतिकम्।' },
            ],
            finalAnswer: { en: '(B) प्राकृतिकम्', hi: '(B) प्राकृतिकम्' },
            chapterRef: { en: 'व्याकरण: प्रत्ययाः', hi: 'व्याकरण: प्रत्ययाः' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'How is "7:45" written in Sanskrit time (समय-लेखनम्)?',
              hi: 'संस्कृत समय-लेखन में "7:45" को क्या लिखा जाएगा?',
            },
            options: {
              en: ['सपाद-सप्तवादनम्', 'सार्ध-सप्तवादनम्', 'पादोन-अष्टवादनम्', 'पादोन-सप्तवादनम्'],
              hi: ['सपाद-सप्तवादनम्', 'सार्ध-सप्तवादनम्', 'पादोन-अष्टवादनम्', 'पादोन-सप्तवादनम्'],
            },
            correctOptionIndex: 2,
            solutionSteps: [
              { en: '7:45 = quarter to 8 → पादोन (quarter less) + अष्टवादनम् (8 o’clock) = पादोन-अष्टवादनम्।', hi: '7:45 अर्थात् पौने आठ → पादोन-अष्टवादनम्।' },
            ],
            finalAnswer: { en: '(C) पादोन-अष्टवादनम्', hi: '(C) पादोन-अष्टवादनम्' },
            chapterRef: { en: 'व्याकरण: समय-लेखनम्', hi: 'व्याकरण: समय-लेखनम्' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Subhashitani Q&A', hi: 'खंड ब — सुभाषितानि प्रश्नोत्तर' },
        instruction: { en: 'Answer in Sanskrit (3 Marks).', hi: 'संस्कृत में उत्तर लिखिए (3 अंक)।' },
        questions: [
          {
            qNo: 'Q3',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'According to "सुभाषितानि", who is the greatest enemy of human beings and who is the greatest friend?',
              hi: '"सुभाषितानि" पाठ के अनुसार मनुष्य का सबसे बड़ा शत्रु और सबसे बड़ा मित्र कौन है?',
            },
            solutionSteps: [
              { en: 'श्लोक: "आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः। नास्त्युद्यमसमो बन्धुः कृत्वा यं नावसीदति॥"', hi: 'श्लोक: "आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः। नास्त्युद्यमसमो बन्धुः कृत्वा यं नावसीदति॥"' },
              { en: 'उत्तरम् — मनुष्याणां शरीरस्थः महान् रिपुः ‘आलस्यम्’ अस्ति तथा उद्यमः (परिश्रमः) एव महान् बन्धुः अस्ति।', hi: 'उत्तरम् — मनुष्याणां शरीरस्थः महान् रिपुः ‘आलस्यम्’ अस्ति तथा उद्यमः (परिश्रमः) एव महान् बन्धुः अस्ति।' },
            ],
            finalAnswer: { en: 'महान शत्रु = आलस्यम्; महान मित्र = उद्यमः (परिश्रमः)।', hi: 'महान शत्रु = आलस्यम्; महान मित्र = उद्यमः (परिश्रमः)।' },
            chapterRef: { en: 'शेमुषी पाठ 6: सुभाषितानि', hi: 'शेमुषी पाठ 6: सुभाषितानि' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // INFORMATION TECHNOLOGY / COMPUTER — SAMPLE PAPER 1
  // =========================================================================
  {
    id: 'sp-it-1',
    subjectId: 'it',
    paperNumber: 1,
    title: {
      en: 'IT / Computer (Code 402) — Sample Paper 1 (Docs, Sheets & RDBMS)',
      hi: 'सूचना प्रौद्योगिकी / कंप्यूटर — सैंपल पेपर 1 (डॉक्यूमेंट्स, स्प्रेडशीट व SQL)',
    },
    subtitle: {
      en: 'Styles, Mail Merge, Goal Seek, Primary Key & SQL Query Solutions',
      hi: 'स्टाइल्स, मेल मर्ज, गोल सीक, प्राइमरी की एवं SQL क्वेरी के पूर्ण हल',
    },
    difficulty: 'Board Level',
    durationMinutes: 120,
    maxMarks: 50,
    generalInstructions: IT_INSTRUCTIONS,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Objective Questions', hi: 'खंड अ — वस्तुनिष्ठ प्रश्न (MCQ)' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which feature in LibreOffice Calc / Excel helps find the exact input value needed to achieve a specific target result in a formula?',
              hi: 'स्प्रेडशीट (Calc / Excel) में किसी वांछित परिणाम को प्राप्त करने हेतु आवश्यक इनपुट मान ज्ञात करने के लिए किस टूल का उपयोग होता है?',
            },
            options: {
              en: ['Consolidate', 'Goal Seek', 'Subtotals', 'Data Validation'],
              hi: ['Consolidate', 'Goal Seek', 'Subtotals', 'Data Validation'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Goal Seek works backwards from a desired formula output to calculate the single unknown input cell.', hi: 'Goal Seek वांछित सूत्र परिणाम से पीछे की ओर गणना करके सही इनपुट मान निकालता है।' },
            ],
            finalAnswer: { en: '(B) Goal Seek', hi: '(B) Goal Seek' },
            chapterRef: { en: 'Unit 2: Electronic Spreadsheet (Advanced)', hi: 'इकाई 2: एडवांस्ड स्प्रेडशीट' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'In an RDBMS table, a field that uniquely identifies each record and cannot contain NULL values is called:',
              hi: 'RDBMS तालिका में वह फील्ड जो प्रत्येक रिकॉर्ड की अद्वितीय पहचान करता है और NULL नहीं हो सकता, कहलाता है:',
            },
            options: {
              en: ['Foreign Key', 'Primary Key', 'Alternate Key', 'Candidate Key'],
              hi: ['Foreign Key', 'Primary Key', 'Alternate Key', 'Candidate Key'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'A Primary Key enforces entity integrity: every row must have a unique, non-null value (e.g., Roll_No).', hi: 'Primary Key प्रत्येक पंक्ति के लिए अद्वितीय और गैर-शून्य (NOT NULL) मान सुनिश्चित करती है (जैसे Roll_No)।' },
            ],
            finalAnswer: { en: '(B) Primary Key', hi: '(B) Primary Key' },
            chapterRef: { en: 'Unit 3: Database Management System', hi: 'इकाई 3: डेटाबेस प्रबंधन प्रणाली' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Short Answer Questions', hi: 'खंड ब — लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 2 marks.', hi: 'प्रत्येक प्रश्न 2 अंक का है।' },
        questions: [
          {
            qNo: 'Q3',
            qType: 'vsa',
            marks: 2,
            question: {
              en: 'What is Mail Merge in Digital Documentation? State one real-world use.',
              hi: 'डिजिटल डॉक्यूमेंटेशन में Mail Merge क्या है? एक व्यावहारिक उपयोग बताइए।',
            },
            solutionSteps: [
              { en: 'Mail Merge combines a single main document template with a structured data source (such as a spreadsheet of student names and addresses) to automatically generate personalized copies.', hi: 'Mail Merge एक मुख्य दस्तावेज़ टेम्पलेट को डेटा स्रोत (नाम-पते की सूची) से जोड़कर अनेक व्यक्तिगत पत्र या प्रमाण-पत्र स्वतः तैयार करता है।' },
              { en: 'Use: Schools use Mail Merge to print personalized Board Admit Cards or Report Cards for 200+ students in one click.', hi: 'उपयोग: विद्यालय एक साथ सैकड़ों विद्यार्थियों के प्रवेश-पत्र या परिणाम-पत्र प्रिंट करने में इसका उपयोग करते हैं।' },
            ],
            finalAnswer: { en: 'Merges a template with a data source to batch-generate personalized letters/certificates.', hi: 'टेम्पलेट व डेटा स्रोत को मिलाकर व्यक्तिगत पत्र/प्रमाण-पत्र स्वतः बनाना।' },
            chapterRef: { en: 'Unit 1: Digital Documentation', hi: 'इकाई 1: डिजिटल डॉक्यूमेंटेशन' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — SQL Query Writing (Long Answer)', hi: 'खंड स — SQL क्वेरी लेखन (4 अंक)' },
        instruction: { en: 'Write accurate SQL commands for the given table (4 Marks).', hi: 'दी गई तालिका के लिए शुद्ध SQL कमांड लिखिए (4 अंक)।' },
        questions: [
          {
            qNo: 'Q4',
            qType: 'la',
            marks: 4,
            question: {
              en: 'Consider table STUDENTS(RollNo, Name, Stream, Marks). Write SQL queries to: (i) Display all students with Marks >= 85, (ii) Show Name and Marks sorted from highest to lowest Marks, (iii) Update Marks to 92 for RollNo = 104, (iv) Delete record where RollNo = 110.',
              hi: 'तालिका STUDENTS(RollNo, Name, Stream, Marks) के लिए SQL क्वेरी लिखिए: (i) 85 या अधिक अंक वाले सभी छात्र दिखाएँ, (ii) Name और Marks को घटते क्रम में दिखाएँ, (iii) RollNo = 104 के Marks को 92 करें, (iv) RollNo = 110 का रिकॉर्ड हटाएँ।',
            },
            solutionSteps: [
              { en: '(i) SELECT * FROM STUDENTS WHERE Marks >= 85;', hi: '(i) SELECT * FROM STUDENTS WHERE Marks >= 85;' },
              { en: '(ii) SELECT Name, Marks FROM STUDENTS ORDER BY Marks DESC;', hi: '(ii) SELECT Name, Marks FROM STUDENTS ORDER BY Marks DESC;' },
              { en: '(iii) UPDATE STUDENTS SET Marks = 92 WHERE RollNo = 104;', hi: '(iii) UPDATE STUDENTS SET Marks = 92 WHERE RollNo = 104;' },
              { en: '(iv) DELETE FROM STUDENTS WHERE RollNo = 110;', hi: '(iv) DELETE FROM STUDENTS WHERE RollNo = 110;' },
            ],
            finalAnswer: { en: 'SELECT / ORDER BY DESC / UPDATE / DELETE SQL queries verified.', hi: 'SELECT, ORDER BY DESC, UPDATE एवं DELETE की चारों सटीक SQL क्वेरी।' },
            chapterRef: { en: 'Unit 3: RDBMS & SQL', hi: 'इकाई 3: RDBMS एवं SQL' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // INFORMATION TECHNOLOGY / COMPUTER — SAMPLE PAPER 2
  // =========================================================================
  {
    id: 'sp-it-2',
    subjectId: 'it',
    paperNumber: 2,
    title: {
      en: 'IT / Computer (Code 402) — Sample Paper 2 (Networking, Security & Employability)',
      hi: 'सूचना प्रौद्योगिकी / कंप्यूटर — सैंपल पेपर 2 (नेटवर्किंग, साइबर सुरक्षा व कौशल)',
    },
    subtitle: {
      en: 'LAN/WAN, Cyber Safety, Macros, Referential Integrity & Workplace Safety',
      hi: 'LAN/WAN, साइबर सुरक्षा, मैक्रो, रेफरेंशियल इंटीग्रिटी एवं कार्यस्थल सुरक्षा',
    },
    difficulty: 'High Scoring',
    durationMinutes: 120,
    maxMarks: 50,
    generalInstructions: IT_INSTRUCTIONS,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Objective Questions', hi: 'खंड अ — वस्तुनिष्ठ प्रश्न (MCQ)' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which protocol is used for secure encrypted communication between a web browser and a website?',
              hi: 'वेब ब्राउज़र और वेबसाइट के बीच सुरक्षित एन्क्रिप्टेड संचार के लिए किस प्रोटोकॉल का उपयोग किया जाता है?',
            },
            options: {
              en: ['HTTP', 'HTTPS', 'FTP', 'POP3'],
              hi: ['HTTP', 'HTTPS', 'FTP', 'POP3'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'HTTPS (HyperText Transfer Protocol Secure) uses TLS/SSL encryption to protect passwords and personal data.', hi: 'HTTPS (TLS/SSL एन्क्रिप्शन सहित) पासवर्ड और व्यक्तिगत डेटा को सुरक्षित रखता है।' },
            ],
            finalAnswer: { en: '(B) HTTPS', hi: '(B) HTTPS' },
            chapterRef: { en: 'Unit 4: Web Applications & Security', hi: 'इकाई 4: वेब अनुप्रयोग एवं सुरक्षा' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'A saved sequence of commands or keystrokes stored in a spreadsheet for automating repetitive tasks is called a:',
              hi: 'स्प्रेडशीट में बार-बार दोहराए जाने वाले कार्यों को स्वचालित करने के लिए सहेजे गए कमांडों के क्रम को क्या कहते हैं?',
            },
            options: {
              en: ['Macro', 'Pivot', 'Filter', 'Template'],
              hi: ['Macro (मैक्रो)', 'Pivot', 'Filter', 'Template'],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'Macros record repetitive formatting or calculation steps so they can be re-run instantly.', hi: 'Macro बार-बार किए जाने वाले फॉर्मेटिंग या गणना के चरणों को रिकॉर्ड कर एक क्लिक में दोहराता है।' },
            ],
            finalAnswer: { en: '(A) Macro', hi: '(A) Macro (मैक्रो)' },
            chapterRef: { en: 'Unit 2: Electronic Spreadsheet', hi: 'इकाई 2: इलेक्ट्रॉनिक स्प्रेडशीट' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Descriptive Answers', hi: 'खंड ब — वर्णनात्मक प्रश्नोत्तर' },
        instruction: { en: 'Answer cleanly in bullet points (4 Marks each).', hi: 'स्पष्ट बिंदुओं में उत्तर दीजिए (प्रत्येक 4 अंक)।' },
        questions: [
          {
            qNo: 'Q3',
            qType: 'la',
            marks: 4,
            question: {
              en: 'Differentiate between LAN and WAN, and list four best practices for Cyber Safety on the internet.',
              hi: 'LAN और WAN में अंतर स्पष्ट कीजिए तथा इंटरनेट पर साइबर सुरक्षा के चार सर्वोत्तम नियम लिखिए।',
            },
            solutionSteps: [
              { en: 'LAN (Local Area Network): Covers a small area like a school lab or office; high speed, low cost, private ownership.', hi: 'LAN (लोकल एरिया नेटवर्क): विद्यालय लैब या कार्यालय जैसे छोटे क्षेत्र तक सीमित; उच्च गति व निजी स्वामित्व।' },
              { en: 'WAN (Wide Area Network): Spans cities, countries, or continents (e.g., the Internet) using fiber/satellites.', hi: 'WAN (वाइड एरिया नेटवर्क): शहरों व देशों में फैला विस्तृत नेटवर्क (जैसे इंटरनेट)।' },
              { en: 'Cyber Safety Rules: (1) Use strong unique passwords + 2FA, (2) Never click unknown phishing links, (3) Keep OS & antivirus updated, (4) Check HTTPS padlock before entering sensitive data.', hi: 'साइबर सुरक्षा नियम: (1) मजबूत पासवर्ड व 2FA उपयोग करें, (2) अनजान फ़िशिंग लिंक पर क्लिक न करें, (3) एंटीवायरस अपडेट रखें, (4) HTTPS पैडलॉक की जाँच करें।' },
            ],
            finalAnswer: { en: 'LAN = Local high-speed network; WAN = Global network; 4 Cyber Safety rules.', hi: 'LAN = स्थानीय नेटवर्क; WAN = वैश्विक नेटवर्क; 4 साइबर सुरक्षा नियम।' },
            chapterRef: { en: 'Unit 4: Web Applications & Security', hi: 'इकाई 4: वेब व साइबर सुरक्षा' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PRACTICALS, MAP WORK & BOARD GUIDE — SAMPLE PAPER 1
  // =========================================================================
  {
    id: 'sp-practical-1',
    subjectId: 'board_special',
    paperNumber: 1,
    title: {
      en: 'Science Practicals & Viva — Sample Paper 1 (Lab Exam Pattern)',
      hi: 'विज्ञान प्रैक्टिकल एवं मौखिकी — सैंपल पेपर 1 (प्रयोगशाला परीक्षा पैटर्न)',
    },
    subtitle: {
      en: 'pH Paper, Ohm’s Law Circuit, Glass Prism & Stomata Slide Viva Solutions',
      hi: 'pH परीक्षण, ओम का नियम परिपथ, काँच का प्रिज्म एवं रंध्र स्लाइड के संपूर्ण उत्तर',
    },
    difficulty: 'Board Level',
    durationMinutes: 120,
    maxMarks: 30,
    generalInstructions: [
      {
        en: 'Designed for CBSE Internal Lab Assessment (20 Marks) and UP/MP/Bihar Board Practical Exams (20–30 Marks).',
        hi: 'CBSE आंतरिक प्रैक्टिकल (20 अंक) तथा यूपी/एमपी/बिहार बोर्ड प्रयोगशाला परीक्षा (20–30 अंक) के अनुरूप।',
      },
      {
        en: 'Always write Aim, Apparatus, Observation Table, Precautions, and Result clearly.',
        hi: 'सदैव उद्देश्य, आवश्यक सामग्री, प्रेक्षण सारणी, सावधानियाँ एवं परिणाम स्पष्ट लिखें।',
      },
    ],
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Practical Viva MCQs', hi: 'खंड अ — प्रयोगशाला मौखिकी MCQ' },
        instruction: { en: 'Each viva question carries 2 marks.', hi: 'प्रत्येक मौखिकी प्रश्न 2 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 2,
            question: {
              en: 'In the Ohm’s Law practical experiment, how are the Ammeter and Voltmeter connected in the circuit?',
              hi: 'ओम के नियम के प्रयोग में एमीटर और वोल्टमीटर को परिपथ में कैसे जोड़ा जाता है?',
            },
            options: {
              en: [
                'Ammeter in Series, Voltmeter in Parallel',
                'Both in Series',
                'Ammeter in Parallel, Voltmeter in Series',
                'Both in Parallel',
              ],
              hi: [
                'एमीटर श्रेणीक्रम (Series) में, वोल्टमीटर पार्श्वक्रम (Parallel) में',
                'दोनों श्रेणीक्रम में',
                'एमीटर पार्श्वक्रम में, वोल्टमीटर श्रेणीक्रम में',
                'दोनों पार्श्वक्रम में',
              ],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'An ammeter has very low resistance (connected in series to measure total current), while a voltmeter has very high resistance (connected in parallel across the resistor to measure potential difference).', hi: 'एमीटर का प्रतिरोध अत्यंत कम होता है (श्रेणीक्रम में कुल धारा मापने हेतु) और वोल्टमीटर का प्रतिरोध अत्यंत अधिक होता है (पार्श्वक्रम में विभवांतर मापने हेतु)।' },
            ],
            finalAnswer: { en: '(A) Ammeter in Series, Voltmeter in Parallel', hi: '(A) एमीटर श्रेणीक्रम में, वोल्टमीटर पार्श्वक्रम में' },
            chapterRef: { en: 'Physics Practical: Ohm’s Law', hi: 'भौतिकी प्रैक्टिकल: ओम का नियम' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 2,
            question: {
              en: 'Which stain is used while preparing a temporary mount of a leaf peel to observe stomata under a microscope?',
              hi: 'सूक्ष्मदर्शी में पत्ती की झिल्ली के रंध्र (Stomata) देखने के लिए किस अभिरंजक (Stain) का उपयोग किया जाता है?',
            },
            options: {
              en: ['Methylene Blue', 'Safranin', 'Phenolphthalein', 'Iodine'],
              hi: ['मेथिलीन ब्लू', 'सैफ़्रेनिन (Safranin)', 'फिनॉल्फ्थेलिन', 'आयोडीन'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Safranin stains plant cell walls and guard cells bright pink/red, making kidney-shaped guard cells clearly visible.', hi: 'सैफ़्रेनिन पादप कोशिका भित्ति व द्वार कोशिकाओं को स्पष्ट गुलाबी रंग प्रदान करता है।' },
            ],
            finalAnswer: { en: '(B) Safranin', hi: '(B) सैफ़्रेनिन (Safranin)' },
            chapterRef: { en: 'Biology Practical: Leaf Stomata', hi: 'जीवविज्ञान प्रैक्टिकल: पत्ती के रंध्र' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Complete Lab Write-Up', hi: 'खंड ब — संपूर्ण प्रैक्टिकल लेखन' },
        instruction: { en: 'Full experiment format with precautions (6 Marks).', hi: 'सावधानियों सहित संपूर्ण प्रयोग लेखन (6 अंक)।' },
        questions: [
          {
            qNo: 'Q3',
            qType: 'la',
            marks: 6,
            question: {
              en: 'Write the Aim, Observation, Chemical Reaction, and Precautions for testing the pH of Dilute HCl, Dilute NaOH, Lemon Juice, and Distilled Water using pH paper.',
              hi: 'pH पेपर द्वारा तनु HCl, तनु NaOH, नींबू के रस तथा आसुत जल का pH मान ज्ञात करने का उद्देश्य, प्रेक्षण एवं सावधानियाँ लिखिए।',
            },
            solutionSteps: [
              { en: 'Aim: To determine the pH of given liquid samples using universal pH indicator paper and standard colour chart.', hi: 'उद्देश्य: सार्वत्रिक pH सूचक पत्र द्वारा दिए गए विलयनों का pH मान ज्ञात करना।' },
              { en: 'Observations: Dil. HCl → Red (pH ≈ 1, Strong Acid); Lemon Juice → Orange (pH ≈ 2.2, Acid); Distilled Water → Green (pH = 7, Neutral); Dil. NaOH → Dark Violet/Blue (pH ≈ 14, Strong Base).', hi: 'प्रेक्षण: तनु HCl → लाल (pH ≈ 1, प्रबल अम्ल); नींबू रस → नारंगी (pH ≈ 2.2, अम्ल); आसुत जल → हरा (pH = 7, उदासीन); तनु NaOH → गहरा बैंगनी (pH ≈ 14, प्रबल क्षार)।' },
              { en: 'Precautions: (1) Use a clean dry dropper for each sample. (2) Match the wet pH strip immediately with the colour chart in bright light.', hi: 'सावधानियाँ: (1) प्रत्येक नमूने के लिए अलग साफ ड्रॉपर प्रयोग करें। (2) गीले pH पेपर का रंग तुरंत मानक चार्ट से मिलाएँ।' },
            ],
            finalAnswer: { en: 'HCl (≈1), Lemon (≈2.2), Water (7), NaOH (≈14) verified.', hi: 'HCl (≈1), नींबू (≈2.2), जल (7), NaOH (≈14) सत्यापित।' },
            chapterRef: { en: 'Chemistry Practical: pH Testing', hi: 'रसायन प्रैक्टिकल: pH परीक्षण' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PRACTICALS, MAP WORK & BOARD GUIDE — SAMPLE PAPER 2
  // =========================================================================
  {
    id: 'sp-practical-2',
    subjectId: 'board_special',
    paperNumber: 2,
    title: {
      en: 'Board Map Work & Answer Presentation — Sample Paper 2',
      hi: 'बोर्ड मानचित्र कार्य एवं उत्तर-लेखन रणनीति — सैंपल पेपर 2',
    },
    subtitle: {
      en: 'Complete History + Geography Map Bank & Topper Presentation Checklist',
      hi: 'संपूर्ण इतिहास-भूगोल मानचित्र बैंक एवं टॉपर उत्तर-लेखन अभ्यास पत्र',
    },
    difficulty: 'High Scoring',
    durationMinutes: 90,
    maxMarks: 30,
    generalInstructions: [
      {
        en: 'Master the 100% guaranteed Board Map locations and examiner-approved answer presentation techniques.',
        hi: 'बोर्ड परीक्षा में निश्चित रूप से पूछे जाने वाले मानचित्र स्थानों एवं परीक्षक-अनुकूल उत्तर-लेखन का अभ्यास करें।',
      },
    ],
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Geography Ports, Airports & Plants', hi: 'खंड अ — प्रमुख बंदरगाह, हवाई अड्डे एवं संयंत्र' },
        instruction: { en: 'Match each key Board Map item with its exact State (5 Marks).', hi: 'प्रत्येक प्रमुख मानचित्र स्थान का सही राज्य लिखिए (5 अंक)।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'case',
            marks: 5,
            question: {
              en: 'Locate the state for each major Board Map site: (1) Kandla Seaport, (2) Paradip Seaport, (3) Bhilai Iron & Steel Plant, (4) Tarapur Nuclear Power Plant, (5) Raja Sansi International Airport.',
              hi: 'निम्नलिखित प्रमुख बोर्ड मानचित्र स्थलों के राज्य लिखिए: (1) कांडला बंदरगाह, (2) पारादीप बंदरगाह, (3) भिलाई लौह-इस्पात संयंत्र, (4) तारापुर परमाणु ऊर्जा केंद्र, (5) राजा साँसी अंतर्राष्ट्रीय हवाई अड्डा।',
            },
            solutionSteps: [
              { en: '(1) Kandla (Deendayal) Seaport — Gujarat (Kutch coast).', hi: '(1) कांडला बंदरगाह — गुजरात।' },
              { en: '(2) Paradip Seaport — Odisha (Iron ore export port).', hi: '(2) पारादीप बंदरगाह — ओडिशा।' },
              { en: '(3) Bhilai Steel Plant — Chhattisgarh.', hi: '(3) भिलाई लौह-इस्पात संयंत्र — छत्तीसगढ़।' },
              { en: '(4) Tarapur Nuclear Power Plant — Maharashtra (India’s first nuclear station).', hi: '(4) तारापुर परमाणु ऊर्जा केंद्र — महाराष्ट्र।' },
              { en: '(5) Raja Sansi (Sri Guru Ram Dass Jee) Airport — Amritsar, Punjab.', hi: '(5) राजा साँसी हवाई अड्डा — अमृतसर, पंजाब।' },
            ],
            finalAnswer: { en: 'Gujarat, Odisha, Chhattisgarh, Maharashtra, Punjab.', hi: 'गुजरात, ओडिशा, छत्तीसगढ़, महाराष्ट्र, पंजाब।' },
            chapterRef: { en: 'Geography Board Map Compendium', hi: 'भूगोल बोर्ड मानचित्र संग्रह' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Board Exam Time Management & Marking Strategy', hi: 'खंड ब — बोर्ड परीक्षा समय प्रबंधन एवं अंक रणनीति' },
        instruction: { en: 'High-scoring board blueprint guide (5 Marks).', hi: 'उच्च अंक प्राप्त करने की बोर्ड रणनीति (5 अंक)।' },
        questions: [
          {
            qNo: 'Q2',
            qType: 'la',
            marks: 5,
            question: {
              en: 'Create an ideal 3-Hour (180 Minutes) Time Management Plan for an 80-Mark Class 10 Board Paper to ensure zero unattempted questions and full revision.',
              hi: '80 अंक के कक्षा 10 बोर्ड प्रश्न-पत्र के लिए 3 घंटे (180 मिनट) की आदर्श समय-प्रबंधन योजना बनाइए ताकि कोई प्रश्न न छूटे और पुनरीक्षण भी हो सके।',
            },
            solutionSteps: [
              { en: '1. Reading Time (15 min before writing): Scan all 5 sections, mark easy choices in internal-choice questions, and identify high-weightage problems.', hi: '1. पठन समय (15 मिनट): सभी खंड पढ़ें और अथवा (OR) वाले प्रश्नों में सबसे आसान विकल्प चुन लें।' },
              { en: '2. Section A MCQs (25 min): Answer cleanly with both option letter and text (e.g., "(B) 182").', hi: '2. खंड अ MCQ (25 मिनट): विकल्प अक्षर व उत्तर दोनों स्पष्ट लिखें।' },
              { en: '3. Section B & C Short Answers (65 min): Write crisp bullet points, underline keywords, box final formulas/answers.', hi: '3. खंड ब व स (65 मिनट): बिंदुओं में उत्तर लिखें, मुख्य शब्द रेखांकित करें व सूत्र को बॉक्स में बंद करें।' },
              { en: '4. Section D & E Long/Case/Map (70 min): Draw neat pencil diagrams, show step-by-step substitution with SI units.', hi: '4. खंड द व इ (70 मिनट): पेंसिल से स्वच्छ नामांकित चित्र बनाएँ तथा प्रत्येक चरण स्पष्ट लिखें।' },
              { en: '5. Final Revision (20 min): Verify question numbers, units, signs (+/-), and tie the map securely inside the answer sheet.', hi: '5. अंतिम पुनरीक्षण (20 मिनट): प्रश्न संख्या, चिह्न (+/-), मात्रक जाँचें तथा मानचित्र को उत्तर पुस्तिका में सुरक्षित बाँधें।' },
            ],
            finalAnswer: { en: '25 + 65 + 70 + 20 = 180 Minutes Zero-Panic Board Strategy.', hi: '25 + 65 + 70 + 20 = 180 मिनट की तनाव-मुक्त बोर्ड रणनीति।' },
            chapterRef: { en: 'Board Exam Strategy Guide', hi: 'बोर्ड परीक्षा रणनीति गाइड' },
          },
        ],
      },
    ],
  },
  // =========================================================================
  // OPTIONAL / ELECTIVE SUBJECTS — SAMPLE PAPER 1 (HOME SCIENCE & ART/DRAWING)
  // =========================================================================
  {
    id: 'sp-electives-1',
    subjectId: 'electives',
    paperNumber: 1,
    title: {
      en: 'Electives Sample Paper 1 — Home Science & Drawing (Art)',
      hi: 'वैकल्पिक विषय सैंपल पेपर 1 — गृह विज्ञान एवं चित्रकला',
    },
    subtitle: {
      en: 'Board Pattern Paper covering Family Budget, Nutrition, First Aid, Colour Theory & Design — With Full Solutions',
      hi: 'पारिवारिक बजट, पोषण, प्राथमिक चिकित्सा, रंग सिद्धांत व आलेखन पर आधारित हल सहित बोर्ड पेपर',
    },
    difficulty: 'Board Level',
    maxMarks: 70,
    durationMinutes: 180,
    generalInstructions: [
      {
        en: 'Section A contains Objective MCQs (1 Mark each); Section B contains Short & Long Board Questions.',
        hi: 'खंड अ में वस्तुनिष्ठ प्रश्न (1 अंक प्रत्येक) तथा खंड ब में लघु व दीर्घ उत्तरीय प्रश्न हैं।',
      },
      {
        en: 'Write neat points and draw clean labelled sketches wherever required.',
        hi: 'जहाँ आवश्यक हो वहाँ स्वच्छ बिंदुवार उत्तर व नामांकित चित्र बनाएँ।',
      },
    ],
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Objective MCQs (Home Science & Art)', hi: 'खंड अ — बहुविकल्पीय प्रश्न (गृह विज्ञान व चित्रकला)' },
        instruction: { en: 'Choose the correct option (1 Mark each).', hi: 'सही विकल्प चुनिए (1 अंक प्रत्येक)।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which of the following is the primary set of three Primary Colours in Pigment Colour Theory (Drawing)?',
              hi: 'चित्रकला के रंग सिद्धांत में तीन प्राथमिक (मूल) रंग कौन-से हैं?',
            },
            options: {
              en: ['Red, Yellow, Blue', 'Green, Orange, Violet', 'Black, White, Grey', 'Pink, Brown, Cyan'],
              hi: ['लाल, पीला, नीला', 'हरा, नारंगी, बैंगनी', 'काला, सफेद, धूसर', 'गुलाबी, भूरा, आसमानी'],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              {
                en: 'Primary colours (Red, Yellow, Blue) cannot be produced by mixing other pigments.',
                hi: 'लाल, पीला और नीला मूल रंग हैं जिन्हें अन्य रंग मिलाकर नहीं बनाया जा सकता।',
              },
              {
                en: 'Mixing two primary colours yields secondary colours: Orange, Green, and Violet.',
                hi: 'किन्हीं दो मूल रंगों को मिलाने से द्वितीयक रंग (नारंगी, हरा, बैंगनी) बनते हैं।',
              },
            ],
            finalAnswer: { en: '(A) Red, Yellow, Blue', hi: '(A) लाल, पीला, नीला' },
            chapterRef: { en: 'Drawing & Art — Colour Wheel', hi: 'चित्रकला — रंग चक्र' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which ideal family budget ensures that monthly savings are set aside before non-essential spending?',
              hi: 'किस आदर्श पारिवारिक बजट में अनावश्यक खर्च से पहले मासिक बचत सुनिश्चित की जाती है?',
            },
            options: {
              en: ['Deficit Budget', 'Surplus (Savings) Budget', 'Zero-Record Budget', 'Loan Budget'],
              hi: ['घाटे का बजट', 'बचत का बजट (अधिशेष बजट)', 'अलिखित बजट', 'ऋण बजट'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              {
                en: 'In a Surplus Budget, Income > Expenditure, leaving regular savings for emergencies and education.',
                hi: 'बचत के बजट में आय, व्यय से अधिक होती है जिससे आपातकाल व शिक्षा हेतु बचत होती है।',
              },
            ],
            finalAnswer: { en: '(B) Surplus (Savings) Budget', hi: '(B) बचत का बजट' },
            chapterRef: { en: 'Home Science — Family Budget', hi: 'गृह विज्ञान — पारिवारिक बजट' },
          },
          {
            qNo: 'Q3',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Deficiency of Vitamin C in the human diet causes which disease?',
              hi: 'आहार में विटामिन C की कमी से कौन-सा रोग होता है?',
            },
            options: {
              en: ['Rickets', 'Scurvy (bleeding gums)', 'Night Blindness', 'Goitre'],
              hi: ['रिकेट्स', 'स्कर्वी (मसूड़ों से रक्तस्राव)', 'रतौंधी', 'घेंघा'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              {
                en: 'Vitamin C (Ascorbic acid), found in amla, lemon, and oranges, prevents Scurvy.',
                hi: 'आँवला, नींबू व संतरा में पाया जाने वाला विटामिन C स्कर्वी रोग से बचाता है।',
              },
            ],
            finalAnswer: { en: '(B) Scurvy (bleeding gums)', hi: '(B) स्कर्वी' },
            chapterRef: { en: 'Home Science — Balanced Diet', hi: 'गृह विज्ञान — संतुलित आहार' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Descriptive Board Questions (Home Science & Art)', hi: 'खंड ब — वर्णनात्मक बोर्ड प्रश्न' },
        instruction: { en: 'Answer clearly in points (4–5 Marks).', hi: 'बिंदुओं में स्पष्ट उत्तर लिखिए (4–5 अंक)।' },
        questions: [
          {
            qNo: 'Q4',
            qType: 'la',
            marks: 5,
            question: {
              en: 'State Engel’s Law of Family Budget and list four advantages of preparing a monthly family budget.',
              hi: 'पारिवारिक बजट का एंजेल का नियम लिखिए तथा मासिक बजट बनाने के चार प्रमुख लाभ बताइए।',
            },
            solutionSteps: [
              {
                en: 'Engel’s Law: As family income rises, the percentage spent on food decreases, the percentage on housing/fuel stays nearly constant, and the percentage on education, health, and recreation increases.',
                hi: 'एंजेल का नियम: जैसे-जैसे परिवार की आय बढ़ती है, भोजन पर व्यय का प्रतिशत घटता है, आवास/ईंधन पर लगभग स्थिर रहता है तथा शिक्षा, स्वास्थ्य व मनोरंजन पर प्रतिशत बढ़ता है।',
              },
              {
                en: 'Advantage 1: Prevents unnecessary debt and wasteful expenditure.',
                hi: 'लाभ 1: अनावश्यक व्यय व कर्ज से बचाव होता है।',
              },
              {
                en: 'Advantage 2: Ensures balanced allocation for food, education, health, and future savings.',
                hi: 'लाभ 2: भोजन, शिक्षा, स्वास्थ्य व बचत में संतुलन बना रहता है।',
              },
              {
                en: 'Advantage 3: Builds an emergency fund for unexpected medical or family needs.',
                hi: 'लाभ 3: आकस्मिक चिकित्सा या संकट हेतु सुरक्षित कोष बनता है।',
              },
              {
                en: 'Advantage 4: Encourages financial discipline and peace among all family members.',
                hi: 'लाभ 4: परिवार के सभी सदस्यों में मितव्ययिता व अनुशासन विकसित होता है।',
              },
            ],
            finalAnswer: {
              en: 'Engel’s Law + 4 structured advantages of monthly budgeting.',
              hi: 'एंजेल का नियम व बजट के 4 लाभ।',
            },
            chapterRef: { en: 'Home Science — Unit 1', hi: 'गृह विज्ञान — इकाई 1' },
          },
          {
            qNo: 'Q5',
            qType: 'sa',
            marks: 4,
            question: {
              en: 'Differentiate between Warm Colours and Cool Colours in Painting, and mention two principles of a good Alekhan (Decorative Design).',
              hi: 'चित्रकला में गर्म रंग (Warm Colours) और ठंडे रंग (Cool Colours) में अंतर स्पष्ट कीजिए तथा अच्छे आलेखन के दो गुण लिखिए।',
            },
            solutionSteps: [
              {
                en: 'Warm Colours (Red, Orange, Yellow): Give a feeling of heat, sunlight, energy, and vibrancy.',
                hi: 'गर्म रंग (लाल, नारंगी, पीला): ताप, सूर्य के प्रकाश व ऊर्जा का आभास देते हैं।',
              },
              {
                en: 'Cool Colours (Blue, Green, Violet): Give a calm, soothing sensation like water, sky, and foliage.',
                hi: 'ठंडे रंग (नीला, हरा, बैंगनी): जल, आकाश व हरियाली जैसी शीतलता व शांति का आभास देते हैं।',
              },
              {
                en: 'Alekhan Principles: (1) Rhythmic repetition (लयबद्ध आवृत्ति) of floral motifs (lotus/rose/leaves), (2) Harmonious colour balance (3–4 soothing shades) cleanly fitted inside the geometrical frame.',
                hi: 'आलेखन के गुण: (1) कमल/गुलाब व पत्तियों की लयबद्ध आवृत्ति, (2) ज्यामितीय आकृति में 3–4 सुसंगत रंगों का संतुलित प्रयोग।',
              },
            ],
            finalAnswer: {
              en: 'Warm vs Cool colours + Rhythm & Colour Harmony in Alekhan.',
              hi: 'गर्म बनाम ठंडे रंग + आलेखन में लय व रंग संतुलन।',
            },
            chapterRef: { en: 'Drawing — Colour & Alekhan', hi: 'चित्रकला — रंग व आलेखन' },
          },
        ],
      },
    ],
  },
  // =========================================================================
  // OPTIONAL / ELECTIVE SUBJECTS — SAMPLE PAPER 2 (COMMERCE & PHYSICAL ED / YOGA)
  // =========================================================================
  {
    id: 'sp-electives-2',
    subjectId: 'electives',
    paperNumber: 2,
    title: {
      en: 'Electives Sample Paper 2 — Commerce (Accountancy) & Physical Education / Yoga',
      hi: 'वैकल्पिक विषय सैंपल पेपर 2 — वाणिज्य (लेखांकन) एवं शारीरिक शिक्षा / योग',
    },
    subtitle: {
      en: 'Double-Entry Bookkeeping, Trial Balance, Ashtanga Yoga, BMI & First Aid — With Full Solutions',
      hi: 'दोहरा लेखा प्रणाली, तलपट, अष्टांग योग, BMI व प्राथमिक चिकित्सा — संपूर्ण हल सहित',
    },
    difficulty: 'High Scoring',
    maxMarks: 70,
    durationMinutes: 180,
    generalInstructions: [
      {
        en: 'Attempt all questions. Show journal narration and formulas clearly.',
        hi: 'सभी प्रश्न अनिवार्य हैं। जर्नल प्रविष्टि व सूत्र स्पष्ट लिखें।',
      },
    ],
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Objective MCQs (Commerce & Yoga)', hi: 'खंड अ — बहुविकल्पीय प्रश्न (वाणिज्य व योग)' },
        instruction: { en: 'Select the single best answer (1 Mark each).', hi: 'सही विकल्प चुनिए (1 अंक प्रत्येक)।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Under the Golden Rules of Accounting, what is the rule for a Real Account (Assets like Cash, Furniture)?',
              hi: 'लेखांकन के स्वर्णिम नियमों के अनुसार वास्तविक खाते (रोकड़, फर्नीचर) का नियम क्या है?',
            },
            options: {
              en: [
                'Debit the receiver, Credit the giver',
                'Debit what comes in, Credit what goes out',
                'Debit all expenses, Credit all incomes',
                'Debit liabilities, Credit assets',
              ],
              hi: [
                'पाने वाले को डेबिट, देने वाले को क्रेडिट',
                'जो वस्तु आए उसे डेबिट, जो जाए उसे क्रेडिट',
                'सभी व्यय डेबिट, सभी आय क्रेडिट',
                'दायित्व डेबिट, संपत्ति क्रेडिट',
              ],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              {
                en: 'Real Account governs tangible/intangible assets: Debit what comes in, Credit what goes out.',
                hi: 'वास्तविक खाता संपत्तियों से संबंधित है: आने वाली संपत्ति को डेबिट और जाने वाली को क्रेडिट करते हैं।',
              },
            ],
            finalAnswer: {
              en: '(B) Debit what comes in, Credit what goes out',
              hi: '(B) जो वस्तु आए उसे डेबिट, जो जाए उसे क्रेडिट',
            },
            chapterRef: { en: 'Commerce — Double-Entry Accounting', hi: 'वाणिज्य — दोहरा लेखा प्रणाली' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'In Patanjali’s Ashtanga Yoga (8 Limbs), which limb refers to breath regulation and vital energy control?',
              hi: 'महर्षि पतंजलि के अष्टांग योग में श्वास नियंत्रण (प्राण ऊर्जा के नियमन) का अंग कौन-सा है?',
            },
            options: {
              en: ['Yama', 'Asana', 'Pranayama', 'Dharana'],
              hi: ['यम', 'आसन', 'प्राणायाम', 'धारणा'],
            },
            correctOptionIndex: 2,
            solutionSteps: [
              {
                en: 'The 8 limbs are: Yama, Niyama, Asana, Pranayama (breath control), Pratyahara, Dharana, Dhyana, Samadhi.',
                hi: 'अष्टांग योग के 8 अंग हैं: यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान, समाधि।',
              },
            ],
            finalAnswer: { en: '(C) Pranayama', hi: '(C) प्राणायाम' },
            chapterRef: { en: 'Physical Education — Ashtanga Yoga', hi: 'शारीरिक शिक्षा — अष्टांग योग' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Numerical & Long Answer Solutions', hi: 'खंड ब — आंकिक एवं दीर्घ उत्तरीय प्रश्न' },
        instruction: { en: 'Show complete accounting equation / formula steps (4–5 Marks).', hi: 'संपूर्ण सूत्र व चरण स्पष्ट लिखें (4–5 अंक)।' },
        questions: [
          {
            qNo: 'Q3',
            qType: 'la',
            marks: 5,
            question: {
              en: 'Pass Journal Entries for: (i) Started business with Cash ₹50,000; (ii) Purchased Furniture for Cash ₹10,000; (iii) Paid Rent ₹3,000 in Cash. Also verify the Accounting Equation.',
              hi: 'निम्न लेन-देन की जर्नल प्रविष्टियाँ कीजिए: (i) ₹50,000 नकद से व्यापार प्रारंभ किया; (ii) ₹10,000 का फर्नीचर नकद खरीदा; (iii) ₹3,000 किराया नकद चुकाया। लेखांकन समीकरण भी सत्यापित कीजिए।',
            },
            solutionSteps: [
              {
                en: '(i) Cash A/c Dr. ₹50,000  To Capital A/c ₹50,000 (Being business started with cash).',
                hi: '(i) रोकड़ खाता (Dr.) ₹50,000 — पूँजी खाते का (Cr.) ₹50,000 (नकद से व्यापार प्रारंभ किया)।',
              },
              {
                en: '(ii) Furniture A/c Dr. ₹10,000  To Cash A/c ₹10,000 (Being furniture bought for cash).',
                hi: '(ii) फर्नीचर खाता (Dr.) ₹10,000 — रोकड़ खाते का (Cr.) ₹10,000 (फर्नीचर नकद खरीदा)।',
              },
              {
                en: '(iii) Rent A/c Dr. ₹3,000  To Cash A/c ₹3,000 (Being rent paid in cash).',
                hi: '(iii) किराया खाता (Dr.) ₹3,000 — रोकड़ खाते का (Cr.) ₹3,000 (किराया नकद दिया)।',
              },
              {
                en: 'Accounting Equation Verification: Assets = Cash (50,000 − 10,000 − 3,000 = 37,000) + Furniture (10,000) = ₹47,000. Capital (50,000 − 3,000 expense) + Liabilities (0) = ₹47,000. Hence Assets = Capital + Liabilities!',
                hi: 'लेखांकन समीकरण सत्यापन: संपत्तियाँ = रोकड़ (₹37,000) + फर्नीचर (₹10,000) = ₹47,000; पूँजी (₹50,000 − ₹3,000 व्यय) + दायित्व (0) = ₹47,000। अतः संपत्तियाँ = पूँजी + दायित्व सिद्ध हुआ।',
              },
            ],
            finalAnswer: {
              en: 'Total Assets = Total Capital = ₹47,000.',
              hi: 'कुल संपत्तियाँ = कुल पूँजी = ₹47,000।',
            },
            chapterRef: { en: 'Commerce — Journal & Accounting Equation', hi: 'वाणिज्य — जर्नल व लेखांकन समीकरण' },
          },
          {
            qNo: 'Q4',
            qType: 'sa',
            marks: 4,
            question: {
              en: 'Calculate the Body Mass Index (BMI) of a student weighing 54 kg with height 1.5 m, interpret the category, and list two yoga asanas that improve student concentration.',
              hi: '54 kg वजन और 1.5 m ऊँचाई वाले विद्यार्थी का बॉडी मास इंडेक्स (BMI) ज्ञात कीजिए, श्रेणी बताइए तथा एकाग्रता बढ़ाने वाले दो योगासन लिखिए।',
            },
            solutionSteps: [
              {
                en: 'Formula: BMI = Weight (kg) / [Height (m)]² = 54 / (1.5 × 1.5) = 54 / 2.25 = 24.0 kg/m².',
                hi: 'सूत्र: BMI = वजन (kg) / [ऊँचाई (m)]² = 54 / (1.5 × 1.5) = 54 / 2.25 = 24.0 kg/m²।',
              },
              {
                en: 'Category: Normal / Healthy Weight (standard normal range is 18.5 to 24.9).',
                hi: 'श्रेणी: सामान्य एवं स्वस्थ भार (मानक सामान्य सीमा 18.5 से 24.9 है)।',
              },
              {
                en: 'Two Concentration Asanas: (1) Vrikshasana (Tree Pose) — improves balance and mental focus; (2) Padmasana with Bhramari Pranayama — calms exam anxiety and sharpens memory.',
                hi: 'एकाग्रता हेतु दो आसन: (1) वृक्षासन — संतुलन व एकाग्रता बढ़ाता है; (2) पद्मासन के साथ भ्रामरी प्राणायाम — परीक्षा तनाव कम कर स्मरण शक्ति बढ़ाता है।',
              },
            ],
            finalAnswer: {
              en: 'BMI = 24.0 (Healthy Weight); Vrikshasana & Padmasana + Bhramari.',
              hi: 'BMI = 24.0 (स्वस्थ भार); वृक्षासन व पद्मासन + भ्रामरी।',
            },
            chapterRef: { en: 'Physical Education — Health & Yoga', hi: 'शारीरिक शिक्षा — स्वास्थ्य व योग' },
          },
        ],
      },
    ],
  },
];

