import { BoardId, SchoolPreset, Textbook } from '../types';

const ALL_BOARDS: BoardId[] = ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'];

export const CLASS10_TEXTBOOKS: Textbook[] = [
  // ================= MATHEMATICS BOOKS =================
  {
    id: 'book-ncert-math',
    subjectId: 'math',
    title: { en: 'NCERT Mathematics Class 10', hi: 'एनसीईआरटी गणित कक्षा 10' },
    publisher: { en: 'NCERT / CBSE / UPMSP Official', hi: 'NCERT / CBSE / यूपी बोर्ड अधिकृत' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'Complete 14-chapter core Class 10 Mathematics textbook with every exercise, theorem proof, and formula sheet.',
      hi: 'कक्षा 10 गणित के सभी 14 अध्यायों के विस्तृत नोट्स, प्रमेय उपपत्ति, सूत्र एवं प्रश्नावली हल।',
    },
    totalChapters: 14,
  },
  {
    id: 'book-rd-sharma',
    subjectId: 'math',
    title: { en: 'R.D. Sharma & R.S. Aggarwal Practice Companion', hi: 'आर.डी. शर्मा एवं आर.एस. अग्रवाल अभ्यास गाइड' },
    publisher: { en: 'School Prescribed Reference', hi: 'स्कूल द्वारा निर्धारित अतिरिक्त पुस्तक' },
    category: 'reference',
    boards: ['cbse', 'up', 'rbse', 'mp'],
    description: {
      en: 'High-level board HOTS problems, extra trigonometry identities, quadratic word problems, and theorem drills aligned chapter-by-chapter.',
      hi: 'उच्च-स्तरीय बोर्ड प्रश्न, अतिरिक्त त्रिकोणमिति सर्वसमिकाएँ, द्विघात शब्द-समस्याएँ एवं प्रमेय अभ्यास।',
    },
    totalChapters: 14,
  },
  {
    id: 'book-up-ganit',
    subjectId: 'math',
    title: { en: 'UP Board / State Board Ganit (Rajeev / Vidya Pattern)', hi: 'यूपी बोर्ड / राज्य बोर्ड गणित (राजीव / विद्या पैटर्न)' },
    publisher: { en: 'UPMSP & State Board Syllabus', hi: 'UPMSP एवं राज्य शिक्षा बोर्ड पाठ्यक्रम' },
    category: 'state_board',
    boards: ['up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    description: {
      en: '20-Mark OMR MCQ drills + 50-Mark stepwise descriptive solutions specially formatted for State Board exams.',
      hi: '20 अंक OMR बहुविकल्पीय एवं 50 अंक वर्णनात्मक चरणबद्ध हल — राज्य बोर्ड परीक्षा के अनुरूप।',
    },
    totalChapters: 14,
  },

  // ================= SCIENCE BOOKS =================
  {
    id: 'book-ncert-sci',
    subjectId: 'science',
    title: { en: 'NCERT Science Class 10 (Physics, Chem, Bio)', hi: 'एनसीईआरटी विज्ञान कक्षा 10 (भौतिकी, रसायन, जीवविज्ञान)' },
    publisher: { en: 'NCERT Official Textbook', hi: 'NCERT अधिकृत पाठ्यपुस्तक' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'All 13 rationalized chapters with balanced equations, labelled diagrams, numericals, and lab activities.',
      hi: 'सभी 13 अध्यायों के संतुलित समीकरण, रंगीन नामांकित चित्र, आंकिक प्रश्न एवं प्रयोग।',
    },
    totalChapters: 13,
  },
  {
    id: 'book-lakhmir-singh',
    subjectId: 'science',
    title: { en: 'Lakhmir Singh & Manjit Kaur (Physics, Chem, Bio)', hi: 'लखमीर सिंह एवं मंजीत कौर (S. Chand संदर्भ पुस्तक)' },
    publisher: { en: 'School Prescribed Reference', hi: 'स्कूल निर्धारित अतिरिक्त संदर्भ पुस्तक' },
    category: 'reference',
    boards: ['cbse', 'up', 'rbse', 'mp'],
    description: {
      en: 'Detailed conceptual explanations, extra optics & electricity numericals, and competency assertion-reason drills.',
      hi: 'गहन अवधारणा व्याख्या, अतिरिक्त प्रकाश व विद्युत आंकिक प्रश्न एवं दक्षता अभ्यास।',
    },
    totalChapters: 13,
  },
  {
    id: 'book-state-vigyan',
    subjectId: 'science',
    title: { en: 'UPMSP / BSEB / State Board Vigyan & Practical Book', hi: 'यूपी / बिहार / राज्य बोर्ड विज्ञान एवं प्रैक्टिकल पुस्तक' },
    publisher: { en: 'State Board Prescribed', hi: 'राज्य शिक्षा बोर्ड निर्धारित' },
    category: 'state_board',
    boards: ['up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    description: {
      en: 'Hindi & English medium board-focused theory, OMR questions, and internal lab manual write-ups.',
      hi: 'हिंदी व अंग्रेज़ी माध्यम में बोर्ड-केंद्रित सिद्धांत, OMR प्रश्न व प्रैक्टिकल लेखन।',
    },
    totalChapters: 13,
  },

  // ================= SOCIAL SCIENCE (4 OFFICIAL BOOKS) =================
  {
    id: 'book-sst-history',
    subjectId: 'sst',
    branchFilter: 'History',
    title: { en: 'India and the Contemporary World – II (History)', hi: 'भारत और समकालीन विश्व – II (इतिहास)' },
    publisher: { en: 'NCERT / CBSE / UPMSP', hi: 'NCERT / CBSE / यूपी बोर्ड' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'All 5 History chapters with complete timelines, dates, treaties, and board map locations.',
      hi: 'इतिहास के सभी 5 अध्याय — समय-रेखा, महत्वपूर्ण तिथियाँ एवं मानचित्र स्थल सहित।',
    },
    totalChapters: 5,
  },
  {
    id: 'book-sst-geo',
    subjectId: 'sst',
    branchFilter: 'Geography',
    title: { en: 'Contemporary India – II (Geography)', hi: 'समकालीन भारत – II (भूगोल)' },
    publisher: { en: 'NCERT / CBSE / UPMSP', hi: 'NCERT / CBSE / यूपी बोर्ड' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'All 7 Geography chapters: Soils, Forests, Dams, Crops, Minerals, Industries, and Lifelines with India Atlas.',
      hi: 'भूगोल के सभी 7 अध्याय — मृदा, वन्यजीव, बाँध, कृषि, खनिज, उद्योग एवं जीवन रेखाएँ।',
    },
    totalChapters: 7,
  },
  {
    id: 'book-sst-civics',
    subjectId: 'sst',
    branchFilter: 'Political Science',
    title: { en: 'Democratic Politics – II (Political Science)', hi: 'लोकतांत्रिक राजनीति – II (नागरिक शास्त्र)' },
    publisher: { en: 'NCERT / CBSE / UPMSP', hi: 'NCERT / CBSE / यूपी बोर्ड' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'All 5 Civics chapters: Power Sharing, Federalism, Gender-Caste, Political Parties & Outcomes of Democracy.',
      hi: 'नागरिक शास्त्र के सभी 5 अध्याय — सत्ता की साझेदारी, संघवाद, जाति-धर्म, राजनीतिक दल व लोकतंत्र के परिणाम।',
    },
    totalChapters: 5,
  },
  {
    id: 'book-sst-eco',
    subjectId: 'sst',
    branchFilter: 'Economics',
    title: { en: 'Understanding Economic Development (Economics)', hi: 'आर्थिक विकास की समझ (अर्थशास्त्र)' },
    publisher: { en: 'NCERT / CBSE / UPMSP', hi: 'NCERT / CBSE / यूपी बोर्ड' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'All 4 Economics chapters: Development, Sectors of Indian Economy, Money & Credit, and Globalisation.',
      hi: 'अर्थशास्त्र के सभी 4 अध्याय — विकास, क्षेत्रक, मुद्रा और साख तथा वैश्वीकरण।',
    },
    totalChapters: 4,
  },

  // ================= ENGLISH BOOKS =================
  {
    id: 'book-eng-firstflight',
    subjectId: 'english',
    branchFilter: 'First Flight — Prose',
    title: { en: 'First Flight (NCERT Main Reader — Prose & Poetry)', hi: 'फर्स्ट फ़्लाइट (NCERT मुख्य पुस्तक — गद्य व काव्य)' },
    publisher: { en: 'NCERT / CBSE / UPMSP', hi: 'NCERT / CBSE / यूपी बोर्ड' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'Complete chapter summaries, stanza explanations, poetic devices, word meanings, and board Q&As.',
      hi: 'संपूर्ण पाठ सारांश, काव्यांश व्याख्या, अलंकार, शब्दार्थ एवं बोर्ड प्रश्नोत्तर।',
    },
    totalChapters: 8,
  },
  {
    id: 'book-eng-footprints',
    subjectId: 'english',
    branchFilter: 'Footprints Without Feet',
    title: { en: 'Footprints Without Feet (Supplementary Reader)', hi: 'फ़ुटप्रिंट्स विदाउट फ़ीट (पूरक पाठ्यपुस्तक)' },
    publisher: { en: 'NCERT / CBSE / UPMSP', hi: 'NCERT / CBSE / यूपी बोर्ड' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'Detailed story summaries, character sketches (Tricki, Hari Singh, Griffin, Matilda, Bholi), and value-based answers.',
      hi: 'कथा सार, प्रमुख पात्रों के चरित्र-चित्रण (ट्रिकी, हरि सिंह, ग्रिफिन, मटिल्डा, भोली) एवं महत्वपूर्ण उत्तर।',
    },
    totalChapters: 3,
  },
  {
    id: 'book-eng-grammar',
    subjectId: 'english',
    branchFilter: 'Grammar & Writing Skills',
    title: { en: 'Wren & Martin / High School English Grammar & Writing', hi: 'अंग्रेज़ी व्याकरण, अनुवाद एवं लेखन कौशल पुस्तक' },
    publisher: { en: 'School Prescribed Grammar Book', hi: 'स्कूल निर्धारित व्याकरण पुस्तक' },
    category: 'reference',
    boards: ALL_BOARDS,
    description: {
      en: 'Tenses, Active-Passive, Direct-Indirect Speech, Modals, Formal Letters, Analytical Paragraphs, and Essays.',
      hi: 'टेंस, वॉइस, नरेशन, मॉडल्स, औपचारिक पत्र, अनुच्छेद एवं निबंध लेखन अभ्यास।',
    },
    totalChapters: 2,
  },

  // ================= HINDI BOOKS =================
  {
    id: 'book-hin-kshitij',
    subjectId: 'hindi',
    branchFilter: 'Kshitij — Kavya',
    title: { en: 'क्षितिज भाग-2 (काव्य एवं गद्य खंड — NCERT)', hi: 'क्षितिज भाग-2 (काव्य एवं गद्य खंड — NCERT)' },
    publisher: { en: 'NCERT / CBSE / MP / RBSE', hi: 'NCERT / CBSE / MP / RBSE' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'सूरदास, तुलसीदास, जयशंकर प्रसाद, निराला, नागार्जुन एवं गद्य पाठों की संपूर्ण व्याख्या व प्रश्नोत्तर।',
      hi: 'सूरदास, तुलसीदास, जयशंकर प्रसाद, निराला, नागार्जुन एवं गद्य पाठों की संपूर्ण व्याख्या व प्रश्नोत्तर।',
    },
    totalChapters: 9,
  },
  {
    id: 'book-hin-kritika',
    subjectId: 'hindi',
    branchFilter: 'Kritika',
    title: { en: 'कृतिका भाग-2 एवं यूपी बोर्ड हिंदी (गद्य-पद्य-संस्कृत परिचायिका)', hi: 'कृतिका भाग-2 एवं यूपी बोर्ड हिंदी (संपूर्ण पाठ्यक्रम)' },
    publisher: { en: 'NCERT / UPMSP / State Boards', hi: 'NCERT / यूपी बोर्ड / राज्य बोर्ड' },
    category: 'state_board',
    boards: ALL_BOARDS,
    description: {
      en: 'माता का अँचल, साना-साना हाथ जोड़ि, मैं क्यों लिखता हूँ तथा यूपी बोर्ड संदर्भ-प्रसंग-व्याख्या अभ्यास।',
      hi: 'माता का अँचल, साना-साना हाथ जोड़ि, मैं क्यों लिखता हूँ तथा यूपी बोर्ड संदर्भ-प्रसंग-व्याख्या अभ्यास।',
    },
    totalChapters: 2,
  },
  {
    id: 'book-hin-vyakaran',
    subjectId: 'hindi',
    branchFilter: 'Vyakaran & Lekhan',
    title: { en: 'संपूर्ण हिंदी व्याकरण एवं रचनात्मक लेखन (मानक पुस्तक)', hi: 'संपूर्ण हिंदी व्याकरण एवं रचनात्मक लेखन' },
    publisher: { en: 'School Prescribed Grammar Book', hi: 'स्कूल निर्धारित व्याकरण पुस्तक' },
    category: 'reference',
    boards: ALL_BOARDS,
    description: {
      en: 'रचना के आधार पर वाक्य भेद, वाच्य, पद-परिचय, रस-छंद-अलंकार, पत्र, अनुच्छेद, स्ववृत्त व विज्ञापन लेखन।',
      hi: 'रचना के आधार पर वाक्य भेद, वाच्य, पद-परिचय, रस-छंद-अलंकार, पत्र, अनुच्छेद, स्ववृत्त व विज्ञापन लेखन।',
    },
    totalChapters: 2,
  },

  // ================= SANSKRIT BOOKS =================
  {
    id: 'book-san-shemushi',
    subjectId: 'sanskrit',
    title: { en: 'शेमुषी द्वितीयो भागः एवं अभ्यासवान् भव (NCERT Sanskrit)', hi: 'शेमुषी द्वितीयो भागः एवं व्याकरणवीथिः (संस्कृत)' },
    publisher: { en: 'NCERT / CBSE / UP / Bihar Boards', hi: 'NCERT / CBSE / यूपी / बिहार बोर्ड' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'शुचिपर्यावरणम् से विचित्रः साक्षी तक सभी प्रमुख पाठों के अन्वय, सरल अर्थ, सन्धि, समास, प्रत्यय एवं संस्कृत अनुवाद।',
      hi: 'शुचिपर्यावरणम् से विचित्रः साक्षी तक सभी प्रमुख पाठों के अन्वय, सरल अर्थ, सन्धि, समास, प्रत्यय एवं अनुवाद।',
    },
    totalChapters: 8,
  },

  // ================= COMPUTER / IT BOOKS =================
  {
    id: 'book-it-402',
    subjectId: 'it',
    title: { en: 'Information Technology (CBSE Code 402) & State Computer', hi: 'सूचना प्रौद्योगिकी (कोड 402) एवं कंप्यूटर विज्ञान' },
    publisher: { en: 'CBSE Vocational & State Boards', hi: 'CBSE एवं राज्य बोर्ड निर्धारित' },
    category: 'ncert',
    boards: ALL_BOARDS,
    description: {
      en: 'Employability Skills, Digital Documentation, Spreadsheets & Macros, RDBMS/SQL, Web Security, HTML & Python.',
      hi: 'डिजिटल डॉक्यूमेंटेशन, स्प्रेडशीट, डेटाबेस (SQL), साइबर सुरक्षा, HTML एवं पायथन प्रोग्रामिंग।',
    },
    totalChapters: 6,
  },

  // ================= ELECTIVES / OPTIONAL SUBJECTS =================
  {
    id: 'book-electives',
    subjectId: 'electives',
    title: { en: 'Optional Subjects Compendium (Home Science, Art, Commerce, Yoga)', hi: 'वैकल्पिक विषय संग्रह (गृह विज्ञान, चित्रकला, वाणिज्य एवं योग)' },
    publisher: { en: 'CBSE / UPMSP / State Boards', hi: 'CBSE / यूपी बोर्ड / राज्य बोर्ड' },
    category: 'state_board',
    boards: ALL_BOARDS,
    description: {
      en: 'Complete Class 10 notes and board questions for Home Science, Drawing/Art, Commerce/Business, and Physical Education.',
      hi: 'गृह विज्ञान, चित्रकला (आलेखन व प्राविधिक कला), वाणिज्य तथा शारीरिक शिक्षा व योग के संपूर्ण नोट्स।',
    },
    totalChapters: 4,
  },

  // ================= PRACTICALS & BOARD GUIDE =================
  {
    id: 'book-practicals',
    subjectId: 'board_special',
    title: { en: 'Class 10 Lab Manual, Board Map Atlas & PYQ Master Book', hi: 'कक्षा 10 प्रैक्टिकल मैनुअल, बोर्ड मानचित्र एवं PYQ गाइड' },
    publisher: { en: 'Sharma Classes Board Edition', hi: 'शर्मा क्लासेस बोर्ड संस्करण' },
    category: 'reference',
    boards: ALL_BOARDS,
    description: {
      en: 'Science experiments with Viva Q&A, History + Geography Map Bank, and Board Answer Presentation guide.',
      hi: 'विज्ञान प्रयोगशाला प्रैक्टिकल व मौखिकी, इतिहास-भूगोल मानचित्र बैंक तथा बोर्ड उत्तर-लेखन गाइड।',
    },
    totalChapters: 2,
  },
];

export const INDIAN_SCHOOL_PRESETS: SchoolPreset[] = [
  {
    id: 'school-kvs',
    name: { en: 'Kendriya Vidyalaya (KVS)', hi: 'केंद्रीय विद्यालय (KVS)' },
    city: { en: 'Pan-India CBSE Network', hi: 'अखिल भारतीय CBSE नेटवर्क' },
    board: 'cbse',
    medium: 'en',
    schoolType: { en: 'Central Govt · CBSE / NCERT', hi: 'केंद्रीय विद्यालय · CBSE / NCERT' },
    prescribedBookIds: [
      'book-ncert-math', 'book-ncert-sci', 'book-sst-history', 'book-sst-geo',
      'book-sst-civics', 'book-sst-eco', 'book-eng-firstflight', 'book-eng-footprints',
      'book-hin-kshitij', 'book-hin-kritika', 'book-san-shemushi', 'book-it-402', 'book-practicals',
    ],
  },
  {
    id: 'school-jnv',
    name: { en: 'Jawahar Navodaya Vidyalaya (JNV)', hi: 'जवाहर नवोदय विद्यालय (JNV)' },
    city: { en: 'District Residential Campus', hi: 'जिला आवासीय परिसर' },
    board: 'cbse',
    medium: 'en',
    schoolType: { en: 'Navodaya Samiti · CBSE / NCERT', hi: 'नवोदय समिति · CBSE / NCERT' },
    prescribedBookIds: [
      'book-ncert-math', 'book-rd-sharma', 'book-ncert-sci', 'book-sst-history',
      'book-sst-geo', 'book-sst-civics', 'book-sst-eco', 'book-eng-firstflight',
      'book-eng-footprints', 'book-hin-kshitij', 'book-it-402', 'book-practicals',
    ],
  },
  {
    id: 'school-dps',
    name: { en: 'Delhi Public School / CBSE Public Schools', hi: 'दिल्ली पब्लिक स्कूल / CBSE पब्लिक स्कूल' },
    city: { en: 'CBSE Affiliated + Reference Books', hi: 'CBSE संबद्ध + संदर्भ पुस्तकें' },
    board: 'cbse',
    medium: 'en',
    schoolType: { en: 'Private CBSE · NCERT + R.D. Sharma + S. Chand', hi: 'निजी CBSE · NCERT + अतिरिक्त संदर्भ पुस्तकें' },
    prescribedBookIds: [
      'book-ncert-math', 'book-rd-sharma', 'book-ncert-sci', 'book-lakhmir-singh',
      'book-sst-history', 'book-sst-geo', 'book-sst-civics', 'book-sst-eco',
      'book-eng-firstflight', 'book-eng-footprints', 'book-eng-grammar',
      'book-hin-kshitij', 'book-hin-vyakaran', 'book-it-402', 'book-practicals',
    ],
  },
  {
    id: 'school-up-gic',
    name: { en: 'UP Govt. Inter College (GIC / UPMSP)', hi: 'राजकीय इंटर कॉलेज (UP Board / UPMSP)' },
    city: { en: 'Uttar Pradesh (Bijnor / All Districts)', hi: 'उत्तर प्रदेश (बिजनौर एवं सभी जनपद)' },
    board: 'up',
    medium: 'hi',
    schoolType: { en: 'UP Board · NCERT + UPMSP OMR Pattern', hi: 'यूपी बोर्ड · NCERT + 20 OMR पैटर्न' },
    prescribedBookIds: [
      'book-ncert-math', 'book-up-ganit', 'book-ncert-sci', 'book-state-vigyan',
      'book-sst-history', 'book-sst-geo', 'book-sst-civics', 'book-sst-eco',
      'book-eng-firstflight', 'book-eng-grammar', 'book-hin-kshitij', 'book-hin-kritika',
      'book-hin-vyakaran', 'book-san-shemushi', 'book-electives', 'book-practicals',
    ],
  },
  {
    id: 'school-svm',
    name: { en: 'Saraswati Vidya Mandir / Shishu Mandir', hi: 'सरस्वती विद्या मंदिर इंटर कॉलेज' },
    city: { en: 'Vidya Bharati · UP / CBSE / MP / RBSE', hi: 'विद्या भारती · यूपी / CBSE / MP / RBSE' },
    board: 'up',
    medium: 'hi',
    schoolType: { en: 'Vidya Bharati · NCERT + Sanskrit + Moral Focus', hi: 'विद्या भारती · NCERT + संस्कृत + बोर्ड अभ्यास' },
    prescribedBookIds: [
      'book-ncert-math', 'book-up-ganit', 'book-ncert-sci', 'book-state-vigyan',
      'book-sst-history', 'book-sst-geo', 'book-sst-civics', 'book-sst-eco',
      'book-eng-firstflight', 'book-hin-kshitij', 'book-hin-vyakaran',
      'book-san-shemushi', 'book-it-402', 'book-electives', 'book-practicals',
    ],
  },
  {
    id: 'school-bseb',
    name: { en: 'Bihar Board High School (BSEB Matric)', hi: 'बिहार बोर्ड उच्च विद्यालय (BSEB मैट्रिक)' },
    city: { en: 'Bihar State Schools', hi: 'बिहार राज्य विद्यालय' },
    board: 'bihar',
    medium: 'hi',
    schoolType: { en: 'BSEB · 50% OMR Objective + 50% Subjective', hi: 'BSEB · 50% OMR वस्तुनिष्ठ + 50% वर्णनात्मक' },
    prescribedBookIds: [
      'book-ncert-math', 'book-up-ganit', 'book-ncert-sci', 'book-state-vigyan',
      'book-sst-history', 'book-sst-geo', 'book-sst-civics', 'book-sst-eco',
      'book-eng-firstflight', 'book-hin-kshitij', 'book-san-shemushi', 'book-electives',
    ],
  },
  {
    id: 'school-mpbse',
    name: { en: 'MP Excellence / Model School (MPBSE)', hi: 'मध्य प्रदेश उत्कृष्ट / मॉडल स्कूल (MPBSE)' },
    city: { en: 'Madhya Pradesh State Board', hi: 'मध्य प्रदेश शिक्षा मंडल' },
    board: 'mp',
    medium: 'hi',
    schoolType: { en: 'MPBSE · NCERT + 30 Objective Pattern', hi: 'MPBSE · NCERT + 30 अंक वस्तुनिष्ठ पैटर्न' },
    prescribedBookIds: [
      'book-ncert-math', 'book-ncert-sci', 'book-sst-history', 'book-sst-geo',
      'book-sst-civics', 'book-sst-eco', 'book-eng-firstflight', 'book-hin-kshitij',
      'book-san-shemushi', 'book-electives', 'book-practicals',
    ],
  },
  {
    id: 'school-rbse',
    name: { en: 'RBSE Adarsh / Swami Vivekananda Model School', hi: 'राजस्थान आदर्श / स्वामी विवेकानंद मॉडल स्कूल (RBSE)' },
    city: { en: 'Rajasthan State Board', hi: 'राजस्थान माध्यमिक शिक्षा बोर्ड' },
    board: 'rbse',
    medium: 'hi',
    schoolType: { en: 'RBSE · Complete NCERT Blueprint', hi: 'RBSE · संपूर्ण NCERT ब्लूप्रिंट' },
    prescribedBookIds: [
      'book-ncert-math', 'book-ncert-sci', 'book-sst-history', 'book-sst-geo',
      'book-sst-civics', 'book-sst-eco', 'book-eng-firstflight', 'book-hin-kshitij',
      'book-san-shemushi', 'book-it-402', 'book-practicals',
    ],
  },
  {
    id: 'school-mh-ssc',
    name: { en: 'Maharashtra SSC High School (MSBSHSE)', hi: 'महाराष्ट्र SSC हाई स्कूल (MSBSHSE)' },
    city: { en: 'Maharashtra State Board', hi: 'महाराष्ट्र राज्य बोर्ड' },
    board: 'maharashtra',
    medium: 'en',
    schoolType: { en: 'SSC · Algebra/Geometry & Sci Part 1–2', hi: 'SSC · बीजगणित/ज्यामिति एवं विज्ञान भाग 1–2' },
    prescribedBookIds: [
      'book-ncert-math', 'book-up-ganit', 'book-ncert-sci', 'book-state-vigyan',
      'book-sst-history', 'book-sst-geo', 'book-sst-civics', 'book-eng-firstflight',
      'book-eng-grammar', 'book-hin-kshitij', 'book-electives', 'book-practicals',
    ],
  },
];

export const BOARD_PYQ_BANK = [
  {
    id: 'pyq-math-2025',
    year: '2025',
    board: 'CBSE / UPMSP',
    subjectId: 'math',
    marks: 5,
    question: {
      en: 'A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the original speed of the train.',
      hi: 'एक रेलगाड़ी एकसमान चाल से 360 km की दूरी तय करती है। यदि यह चाल 5 km/h अधिक होती, तो वह उसी यात्रा में 1 घंटा कम समय लेती। रेलगाड़ी की चाल ज्ञात कीजिए।',
    },
    solution: {
      en: 'Let speed = x km/h. Equation: 360/x - 360/(x + 5) = 1 ⇒ 360(5) = x(x + 5) ⇒ x² + 5x - 1800 = 0 ⇒ (x + 45)(x - 40) = 0 ⇒ x = 40 km/h (speed cannot be negative).',
      hi: 'माना चाल = x km/h। प्रश्नानुसार: 360/x - 360/(x + 5) = 1 ⇒ x² + 5x - 1800 = 0 ⇒ (x + 45)(x - 40) = 0 ⇒ x = 40 km/h (ऋणात्मक मान अमान्य)।',
    },
  },
  {
    id: 'pyq-sci-2025',
    year: '2025',
    board: 'CBSE / MP / RBSE',
    subjectId: 'science',
    marks: 3,
    question: {
      en: 'Why do stars twinkle while planets do not twinkle?',
      hi: 'तारे क्यों टिमटिमाते हैं, जबकि ग्रह नहीं टिमटिमाते?',
    },
    solution: {
      en: 'Stars are very distant point-sized light sources; continuously changing atmospheric refraction causes their apparent position and brightness to fluctuate (twinkling). Planets are much closer and act as extended collections of many point sources whose total variation averages to zero.',
      hi: 'तारे अत्यधिक दूर होने के कारण बिंदु-स्रोत के समान हैं; वायुमंडलीय अपवर्तन के कारण उनकी आभासी स्थिति व चमक बदलती रहती है। ग्रह पृथ्वी के निकट विस्तृत स्रोत हैं, अतः कुल चमक में परिवर्तन शून्य औसत हो जाता है।',
    },
  },
  {
    id: 'pyq-sst-2024',
    year: '2024',
    board: 'CBSE / UP / Bihar',
    subjectId: 'sst',
    marks: 5,
    question: {
      en: 'Explain five key changes brought by the Napoleonic Civil Code of 1804 in territories under French control.',
      hi: 'फ्रांसीसी नियंत्रण वाले क्षेत्रों में 1804 की नेपोलियन नागरिक संहिता द्वारा लाए गए पाँच प्रमुख परिवर्तन लिखिए।',
    },
    solution: {
      en: '1. Abolished all privileges based on birth. 2. Established equality before law and secured right to property. 3. Abolished feudal system and freed peasants from serfdom. 4. Removed guild restrictions in towns. 5. Standardised weights, measures, and a common national currency.',
      hi: '1. जन्म पर आधारित विशेषाधिकार समाप्त किए। 2. कानून के समक्ष समानता व संपत्ति का अधिकार सुरक्षित किया। 3. सामंती व्यवस्था व भू-दासत्व समाप्त किया। 4. शहरों में कारीगर श्रेणी-संघों के प्रतिबंध हटाए। 5. मानक नाप-तौल व एकसमान राष्ट्रीय मुद्रा लागू की।',
    },
  },
  {
    id: 'pyq-hin-2025',
    year: '2025',
    board: 'CBSE / UPMSP',
    subjectId: 'hindi',
    marks: 4,
    question: {
      en: 'बालगोबिन भगत की पुत्रवधू उन्हें अकेला क्यों नहीं छोड़ना चाहती थी?',
      hi: 'बालगोबिन भगत की पुत्रवधू उन्हें अकेला क्यों नहीं छोड़ना चाहती थी?',
    },
    solution: {
      en: 'पुत्रवधू को चिंता थी कि बुढ़ापे में भगत जी के लिए भोजन कौन बनाएगा और यदि वे बीमार पड़ गए तो उन्हें चुल्लू भर पानी देने वाला भी कोई न होगा। वह जीवन भर उनकी सेवा करना चाहती थी, किंतु भगत जी ने उसके पुनर्विवाह का अटल निर्णय लिया।',
      hi: 'पुत्रवधू को चिंता थी कि बुढ़ापे में भगत जी के लिए भोजन कौन बनाएगा और यदि वे बीमार पड़ गए तो उन्हें चुल्लू भर पानी देने वाला भी कोई न होगा। वह जीवन भर उनकी सेवा करना चाहती थी, किंतु भगत जी ने उसके पुनर्विवाह का अटल निर्णय लिया।',
    },
  },
  {
    id: 'pyq-eng-2024',
    year: '2024',
    board: 'CBSE / RBSE',
    subjectId: 'english',
    marks: 5,
    question: {
      en: 'How did Kisa Gotami realize the universal truth of life and death in "The Sermon at Benares"?',
      hi: '"The Sermon at Benares" में किसा गौतमी को जीवन और मृत्यु के सार्वभौमिक सत्य का बोध कैसे हुआ?',
    },
    solution: {
      en: 'Gautama Buddha asked grieving Kisa Gotami to bring a handful of mustard seeds from a house where no loved one had ever died. Visiting house after house, she found every family had suffered bereavement. She realized death is common to all mortals and selfish grief only deepens pain.',
      hi: 'गौतम बुद्ध ने किसा गौतमी से ऐसे घर से मुट्ठी भर सरसों लाने को कहा जहाँ कभी किसी की मृत्यु न हुई हो। हर घर में शोक देखकर उसे बोध हुआ कि मृत्यु शाश्वत सत्य है और स्वार्थी शोक केवल पीड़ा बढ़ाता है।',
    },
  },
  {
    id: 'pyq-it-2025',
    year: '2025',
    board: 'CBSE IT-402',
    subjectId: 'it',
    marks: 4,
    question: {
      en: 'Differentiate between Primary Key and Foreign Key with a clear example of two related tables.',
      hi: 'प्राइमरी की (Primary Key) और फॉरेन की (Foreign Key) में दो संबंधित तालिकाओं के उदाहरण सहित अंतर स्पष्ट कीजिए।',
    },
    solution: {
      en: 'Primary Key uniquely identifies every row in its own table and cannot be NULL or duplicate (e.g., Dept_ID in DEPARTMENT table). Foreign Key is a column in another table that refers to the Primary Key of the parent table to maintain Referential Integrity (e.g., Dept_ID in EMPLOYEE table).',
      hi: 'Primary Key अपनी तालिका की प्रत्येक पंक्ति की अद्वितीय पहचान करती है और NULL नहीं हो सकती (जैसे DEPARTMENT में Dept_ID)। Foreign Key दूसरी तालिका में पैरेंट की Primary Key को संदर्भित कर संबंध बनाती है (जैसे EMPLOYEE में Dept_ID)।',
    },
  },
];
