import { BoardInfo, Subject } from '../types';

export const HERO_STUDY_IMAGE = '/src/assets/images/hero_class10_study_1797524264837.jpg';
export const HEART_DIAGRAM_IMAGE = '/src/assets/images/diagram_human_heart_1797524265040.jpg';
export const PLANT_DIAGRAM_IMAGE = '/src/assets/images/diagram_plant_photosynthesis_1797524267006.jpg';
export const MOTOR_DIAGRAM_IMAGE = '/src/assets/images/diagram_electric_motor_1797524266746.jpg';
export const INDIA_ATLAS_IMAGE = '/src/assets/images/diagram_india_atlas_1797524267786.jpg';
export const MATH_GEOMETRY_IMAGE = '/src/assets/images/diagram_math_geometry_1797524264973.jpg';

export const BOARDS: BoardInfo[] = [
  {
    id: 'cbse',
    code: 'CBSE / NCERT',
    name: { en: 'CBSE & NCERT Class 10', hi: 'सीबीएसई एवं एनसीईआरटी कक्षा 10' },
    shortName: { en: 'CBSE / NCERT', hi: 'CBSE / NCERT' },
    academicYear: '2026–27',
    examPattern: {
      en: '80 Marks Theory + 20 Marks Internal Assessment. 20% Competency MCQs & Case-Based questions, 80% Short & Long subjective questions.',
      hi: '80 अंक लिखित परीक्षा + 20 अंक आंतरिक मूल्यांकन। 20% दक्षता-आधारित बहुविकल्पीय एवं केस-स्टडी प्रश्न, 80% लघु व दीर्घ उत्तरीय प्रश्न।',
    },
    syllabusNote: {
      en: 'Follows the rationalized NCERT textbook syllabus across Mathematics, Science, Social Science, English, Hindi, Sanskrit, and IT (Code 402).',
      hi: 'गणित, विज्ञान, सामाजिक विज्ञान, अंग्रेज़ी, हिंदी, संस्कृत एवं आईटी (कोड 402) के नवीनतम तर्कसंगत एनसीईआरटी पाठ्यक्रम पर आधारित।',
    },
    highlights: [
      { en: 'Standard & Basic Mathematics aligned', hi: 'मानक (Standard) एवं बुनियादी (Basic) गणित अनुरूप' },
      { en: 'Competency, Assertion-Reason & Case Study focus', hi: 'कथन-कारण एवं केस-स्टडी प्रश्नों पर विशेष बल' },
      { en: '5-mark Map Work in History & Geography', hi: 'इतिहास एवं भूगोल में 5 अंक का मानचित्र कार्य' },
    ],
  },
  {
    id: 'up',
    code: 'UPMSP',
    name: { en: 'UP Board (UPMSP) Class 10', hi: 'यूपी बोर्ड (UPMSP) कक्षा 10' },
    shortName: { en: 'UP Board', hi: 'यूपी बोर्ड' },
    academicYear: '2026–27',
    examPattern: {
      en: '70 Marks Written Exam (20 Marks OMR MCQs + 50 Marks Descriptive) + 30 Marks School Practical / Project.',
      hi: '70 अंक लिखित परीक्षा (20 अंक ओएमआर बहुविकल्पीय + 50 अंक वर्णनात्मक) + 30 अंक विद्यालयी प्रैक्टिकल/प्रोजेक्ट।',
    },
    syllabusNote: {
      en: 'NCERT-based Mathematics, Science & Social Science with dedicated UPMSP Hindi (गद्य, पद्य, संस्कृत परिचायिका) and English patterns.',
      hi: 'गणित, विज्ञान और सामाजिक विज्ञान एनसीईआरटी आधारित तथा हिंदी में गद्य, पद्य व संस्कृत परिचायिका का यूपी बोर्ड पाठ्यक्रम।',
    },
    highlights: [
      { en: '20 OMR Objective Questions in every subject', hi: 'प्रत्येक विषय में 20 अंक के ओएमआर वस्तुनिष्ठ प्रश्न' },
      { en: '30% Internal Project & Lab Practicals', hi: '30 अंक का आंतरिक प्रोजेक्ट व प्रयोगशाला कार्य' },
      { en: 'Dedicated Hindi & Sanskrit Gadya/Padya Vyakhya', hi: 'हिंदी गद्यांश-पद्यांश संदर्भ सहित व्याख्या शामिल' },
    ],
  },
  {
    id: 'bihar',
    code: 'BSEB',
    name: { en: 'Bihar Board (BSEB) Matric 10', hi: 'बिहार बोर्ड (BSEB) मैट्रिक कक्षा 10' },
    shortName: { en: 'Bihar Board', hi: 'बिहार बोर्ड' },
    academicYear: '2026–27',
    examPattern: {
      en: '50% Objective MCQs (OMR Sheet with double choice) + 50% Subjective Short & Long Answer questions. Science & SST: 80 Theory + 20 Practical.',
      hi: '50% वस्तुनिष्ठ प्रश्न (ओएमआर शीट) + 50% विषयात्मक लघु व दीर्घ उत्तरीय प्रश्न। विज्ञान एवं सामाजिक विज्ञान में 80 लिखित + 20 प्रैक्टिकल।',
    },
    syllabusNote: {
      en: 'Includes SCERT/NCERT core concepts with heavy MCQ speed practice and Bihar Board Hindi (गोधूलि), Sanskrit (पीयूषम्) & Maths chapters.',
      hi: 'एसईसीईआरटी/एनसीईआरटी मूल अवधारणाएँ, तीव्र बहुविकल्पीय अभ्यास तथा गोधूलि हिंदी व पीयूषम् संस्कृत के अनुरूप तैयारी।',
    },
    highlights: [
      { en: 'High-volume 1-mark MCQ drills for 50% OMR', hi: '50% ओएमआर हेतु उच्च-गति बहुविकल्पीय अभ्यास' },
      { en: 'Stepwise 2-mark & 5-mark subjective answers', hi: '2 अंक एवं 5 अंक के सटीक चरणबद्ध उत्तर' },
      { en: 'Complete Science & Geography map exercises', hi: 'संपूर्ण विज्ञान प्रैक्टिकल व भूगोल मानचित्र अभ्यास' },
    ],
  },
  {
    id: 'mp',
    code: 'MPBSE',
    name: { en: 'MP Board (MPBSE) Class 10', hi: 'एमपी बोर्ड (MPBSE) कक्षा 10' },
    shortName: { en: 'MP Board', hi: 'एमपी बोर्ड' },
    academicYear: '2026–27',
    examPattern: {
      en: '75 Marks Theory + 25 Marks Project/Practical. 30 Marks Objective (MCQ, Fill-in-the-blanks, True/False, Match, One-Word).',
      hi: '75 अंक लिखित + 25 अंक प्रोजेक्ट/प्रैक्टिकल। 30 अंक वस्तुनिष्ठ (सही विकल्प, रिक्त स्थान, सत्य/असत्य, सही जोड़ी, एक वाक्य में उत्तर)।',
    },
    syllabusNote: {
      en: 'Aligned with NCERT Class 10 textbooks featuring MPBSE-style Objective variety (Fill-ups, True/False, One-sentence answers).',
      hi: 'एनसीईआरटी पुस्तकों के अनुरूप जिसमें एमपी बोर्ड के रिक्त स्थान, सत्य-असत्य व एक-वाक्य उत्तरों का पूर्ण समावेश है।',
    },
    highlights: [
      { en: 'Fill-in-the-blanks & True/False in every chapter', hi: 'हर अध्याय में रिक्त स्थान एवं सत्य/असत्य अभ्यास' },
      { en: 'NCERT Blueprint-wise 2, 3, and 4 mark solutions', hi: 'एनसीईआरटी ब्लूप्रिंट के अनुसार 2, 3 व 4 अंक उत्तर' },
      { en: 'Hindi & English Medium full parity', hi: 'हिंदी और अंग्रेज़ी माध्यम की समान गुणवत्ता' },
    ],
  },
  {
    id: 'rbse',
    code: 'RBSE',
    name: { en: 'Rajasthan Board (RBSE) Class 10', hi: 'राजस्थान बोर्ड (RBSE) कक्षा 10' },
    shortName: { en: 'RBSE', hi: 'राजस्थान बोर्ड' },
    academicYear: '2026–27',
    examPattern: {
      en: '80 Marks Board Theory Paper + 20 Marks Sessional Assessment across 6 compulsory subjects.',
      hi: '80 अंक बोर्ड परीक्षा + 20 अंक सत्रांक मूल्यांकन (6 अनिवार्य विषय)।',
    },
    syllabusNote: {
      en: 'Follows complete NCERT Class 10 syllabus with RBSE model blueprint and Rajasthan-focused Geography/Civic examples.',
      hi: 'पूर्ण एनसीईआरटी कक्षा 10 पाठ्यक्रम एवं आरबीएसई मॉडल पेपर ब्लूप्रिंट के अनुरूप।',
    },
    highlights: [
      { en: 'Section A–D Blueprint (MCQ, VSA, SA, Essay)', hi: 'खंड अ से द तक पूर्ण प्रश्न-पत्र संरचना' },
      { en: 'Formula sheets & theorem proofs for quick revision', hi: 'त्वरित पुनरावृत्ति हेतु सूत्र-पत्र व प्रमेय उपपत्ति' },
      { en: 'Hindi Medium first-class Devanagari clarity', hi: 'शुद्ध देवनागरी हिंदी माध्यम सामग्री' },
    ],
  },
  {
    id: 'maharashtra',
    code: 'MSBSHSE',
    name: { en: 'Maharashtra SSC Class 10', hi: 'महाराष्ट्र बोर्ड (SSC) कक्षा 10' },
    shortName: { en: 'Maharashtra SSC', hi: 'महाराष्ट्र SSC' },
    academicYear: '2026–27',
    examPattern: {
      en: 'Mathematics Split: Algebra (40) + Geometry (40) + 20 Internal. Science Split: Part 1 Physics/Chem (40) + Part 2 Bio/Env (40) + 20 Practical.',
      hi: 'गणित भाग-1 बीजगणित (40) + भाग-2 ज्यामिति (40) + 20 आंतरिक। विज्ञान भाग-1 (40) + भाग-2 (40) + 20 प्रैक्टिकल।',
    },
    syllabusNote: {
      en: 'Covers Core Algebra, Geometry Theorems, Science Part 1 & 2, History-Civics, Geography, English, Hindi & Sanskrit competencies.',
      hi: 'बीजगणित, ज्यामिति प्रमेय, विज्ञान भाग 1 व 2, इतिहास-नागरिकशास्त्र, भूगोल व भाषा विषयों का संपूर्ण अभ्यास।',
    },
    highlights: [
      { en: 'Algebra & Geometry separated clearly by unit', hi: 'बीजगणित एवं ज्यामिति का स्पष्ट विभाजन' },
      { en: 'Activity-sheet & diagram-based questions', hi: 'कृति-पत्रिका एवं आकृति-आधारित प्रश्नोत्तर' },
      { en: 'Science Part 1 (Physics/Chem) & Part 2 (Bio)', hi: 'विज्ञान भाग-1 (भौतिकी/रसायन) व भाग-2 (जीवविज्ञान)' },
    ],
  },
];

export const BUILTIN_SUBJECTS: Subject[] = [
  {
    id: 'math',
    name: { en: 'Mathematics', hi: 'गणित' },
    shortDesc: {
      en: 'Algebra, Geometry theorems with proofs, Trigonometry, Mensuration, Statistics & Probability with full step-by-step exercise solutions.',
      hi: 'बीजगणित, ज्यामिति प्रमेय एवं उपपत्ति, त्रिकोणमिति, क्षेत्रमिति, सांख्यिकी और प्रायिकता के चरणबद्ध हल।',
    },
    accent: 'blue',
    boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    branches: [
      { en: 'Number Systems', hi: 'संख्या पद्धति' },
      { en: 'Algebra', hi: 'बीजगणित' },
      { en: 'Geometry', hi: 'ज्यामिति' },
      { en: 'Trigonometry', hi: 'त्रिकोणमिति' },
      { en: 'Mensuration & Stats', hi: 'क्षेत्रमिति व सांख्यिकी' },
    ],
    examWeightage: { en: '80 Theory + 20 Internal', hi: '80 लिखित + 20 आंतरिक' },
  },
  {
    id: 'science',
    name: { en: 'Science', hi: 'विज्ञान' },
    shortDesc: {
      en: 'Physics numericals, balanced Chemical equations, Biology human & plant labelled diagrams, practical experiments, and board Q&As.',
      hi: 'भौतिकी के आंकिक प्रश्न, संतुलित रासायनिक समीकरण, जीवविज्ञान के रंगीन नामांकित चित्र एवं प्रैक्टिकल प्रयोग।',
    },
    accent: 'green',
    boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    branches: [
      { en: 'Chemistry', hi: 'रसायन विज्ञान' },
      { en: 'Biology', hi: 'जीव विज्ञान' },
      { en: 'Physics', hi: 'भौतिक विज्ञान' },
    ],
    examWeightage: { en: '80 Theory + 20 Practical', hi: '80 लिखित + 20 प्रैक्टिकल' },
  },
  {
    id: 'sst',
    name: { en: 'Social Science', hi: 'सामाजिक विज्ञान' },
    shortDesc: {
      en: 'History timelines & dates, Geography India maps, Political Science civics flowcharts, and Economics real-world case studies.',
      hi: 'इतिहास की समय-रेखा व तिथियाँ, भूगोल के भारत मानचित्र, राजनीति विज्ञान एवं अर्थशास्त्र के संपूर्ण नोट्स।',
    },
    accent: 'orange',
    boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    branches: [
      { en: 'History', hi: 'इतिहास' },
      { en: 'Geography', hi: 'भूगोल' },
      { en: 'Political Science', hi: 'नागरिक शास्त्र' },
      { en: 'Economics', hi: 'अर्थशास्त्र' },
    ],
    examWeightage: { en: '75 Theory + 5 Map + 20 Int', hi: '75 लिखित + 5 मानचित्र + 20 आंतरिक' },
  },
  {
    id: 'english',
    name: { en: 'English', hi: 'अंग्रेज़ी' },
    shortDesc: {
      en: 'First Flight & Footprints summaries, character sketches, poetry stanzas, complete Grammar exercises, Letters, and Essay writing.',
      hi: 'पाठ सारांश, चरित्र-चित्रण, कविता व्याख्या, संपूर्ण अंग्रेज़ी व्याकरण, पत्र एवं निबंध लेखन अभ्यास।',
    },
    accent: 'purple',
    boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    branches: [
      { en: 'Prose', hi: 'गद्य' },
      { en: 'Poetry', hi: 'काव्य' },
      { en: 'Grammar', hi: 'व्याकरण' },
      { en: 'Writing Skills', hi: 'लेखन कौशल' },
    ],
    examWeightage: { en: '80 Theory + 20 ASL', hi: '80 लिखित + 20 आंतरिक' },
  },
  {
    id: 'hindi',
    name: { en: 'Hindi', hi: 'हिंदी' },
    shortDesc: {
      en: 'क्षितिज भाग-2 (काव्य व गद्य), कृतिका पाठ सार, शब्दार्थ, रस-अलंकार-वाच्य व्याकरण तथा पत्र, अनुच्छेद एवं विज्ञापन लेखन।',
      hi: 'क्षितिज भाग-2 (काव्य व गद्य), कृतिका पाठ सार, शब्दार्थ, वाक्य-वाच्य-अलंकार व्याकरण तथा पत्र व अनुच्छेद लेखन।',
    },
    accent: 'orange',
    boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    branches: [
      { en: 'Poetry (Kavya)', hi: 'काव्य खंड' },
      { en: 'Prose (Gadya)', hi: 'गद्य खंड' },
      { en: 'Vyakaran', hi: 'हिंदी व्याकरण' },
      { en: 'Lekhan Kaushal', hi: 'लेखन कौशल' },
    ],
    examWeightage: { en: '80 Theory + 20 Internal', hi: '80 लिखित + 20 आंतरिक' },
  },
  {
    id: 'sanskrit',
    name: { en: 'Sanskrit', hi: 'संस्कृत' },
    shortDesc: {
      en: 'शेमुषी द्वितीयो भागः श्लोक अन्वय, हिंदी-अंग्रेज़ी अनुवाद, सन्धि, समास, प्रत्यय, वाच्य परिवर्तन तथा संस्कृत पत्र लेखन।',
      hi: 'शेमुषी भाग-2 श्लोक अन्वय, सरल अर्थ, शब्दार्थ, सन्धि, समास, प्रत्यय एवं संस्कृत अनुवाद अभ्यास।',
    },
    accent: 'purple',
    boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    branches: [
      { en: 'Shemushi Literature', hi: 'शेमुषी साहित्य' },
      { en: 'Sandhi & Samas', hi: 'सन्धि व समास' },
      { en: 'Translation', hi: 'संस्कृत अनुवाद' },
    ],
    examWeightage: { en: '80 Theory + 20 Internal', hi: '80 लिखित + 20 आंतरिक' },
  },
  {
    id: 'it',
    name: { en: 'Information Technology & Computer', hi: 'सूचना प्रौद्योगिकी / कंप्यूटर' },
    shortDesc: {
      en: 'Digital Documentation, Advanced Spreadsheets, RDBMS & SQL queries, Web Networking, and Cyber Safety for CBSE Code 402 & State Boards.',
      hi: 'डिजिटल डॉक्यूमेंटेशन, एडवांस्ड स्प्रेडशीट, डेटाबेस (SQL), नेटवर्किंग एवं साइबर सुरक्षा।',
    },
    accent: 'blue',
    boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    branches: [
      { en: 'Docs & Sheets', hi: 'डॉक्यूमेंट्स व स्प्रेडशीट' },
      { en: 'RDBMS & SQL', hi: 'डेटाबेस व SQL' },
      { en: 'Web & Security', hi: 'वेब व सुरक्षा' },
    ],
    examWeightage: { en: '50 Theory + 50 Practical', hi: '50 लिखित + 50 प्रैक्टिकल' },
  },
  {
    id: 'electives',
    name: { en: 'Optional Subjects (Home Sci, Art, Commerce, Yoga)', hi: 'वैकल्पिक विषय (गृह विज्ञान, चित्रकला, वाणिज्य, योग)' },
    shortDesc: {
      en: 'Complete Class 10 study notes and board Q&As for Home Science, Drawing/Alekhan Art, Commerce/Accounts, and Physical Education & Yoga.',
      hi: 'गृह विज्ञान, चित्रकला (आलेखन व रंग सिद्धांत), वाणिज्य (अंतिम खाते व बैंकिंग) तथा शारीरिक शिक्षा व योग के संपूर्ण नोट्स।',
    },
    accent: 'purple',
    boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    branches: [
      { en: 'Home Science (गृह विज्ञान)', hi: 'गृह विज्ञान' },
      { en: 'Art & Drawing (चित्रकला)', hi: 'चित्रकला' },
      { en: 'Commerce (वाणिज्य)', hi: 'वाणिज्य' },
      { en: 'Physical Education & Yoga', hi: 'शारीरिक शिक्षा व योग' },
    ],
    examWeightage: { en: '70 Theory + 30 Practical', hi: '70 लिखित + 30 प्रैक्टिकल' },
  },
  {
    id: 'board_special',
    name: { en: 'Practicals, Map Work & Board Guide', hi: 'प्रैक्टिकल, मानचित्र व बोर्ड गाइड' },
    shortDesc: {
      en: 'Science Lab Manual experiments, complete Social Science Board Map compendium, and state-board-specific paper solving strategies.',
      hi: 'विज्ञान प्रयोगशाला प्रैक्टिकल, सामाजिक विज्ञान बोर्ड मानचित्र संग्रह तथा राज्य बोर्ड परीक्षा रणनीति।',
    },
    accent: 'green',
    boards: ['cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra'],
    branches: [
      { en: 'Lab Practicals', hi: 'विज्ञान प्रैक्टिकल' },
      { en: 'Board Map Work', hi: 'बोर्ड मानचित्र कार्य' },
      { en: 'Board Blueprint', hi: 'बोर्ड परीक्षा ब्लूप्रिंट' },
    ],
    examWeightage: { en: '20–30 Practical Marks', hi: '20–30 प्रैक्टिकल अंक' },
  },
];

export const UI_LABELS = {
  home: { en: 'Home', hi: 'होम' },
  subjects: { en: 'Subjects', hi: 'विषय' },
  tests: { en: 'Online Tests', hi: 'ऑनलाइन टेस्ट' },
  search: { en: 'Search', hi: 'खोजें' },
  dashboard: { en: 'Dashboard', hi: 'डैशबोर्ड' },
  admin: { en: 'Admin CMS', hi: 'एडमिन पैनल' },
  signIn: { en: 'Sign In', hi: 'लॉगिन' },
  signOut: { en: 'Sign Out', hi: 'लॉगआउट' },
  chapters: { en: 'Chapters', hi: 'अध्याय' },
  continueStudy: { en: 'Continue Studying', hi: 'पढ़ाई जारी रखें' },
  markCompleted: { en: 'Mark Completed', hi: 'पूर्ण चिह्नित करें' },
  completed: { en: 'Completed', hi: 'पूर्ण' },
  saveFavorite: { en: 'Save Favorite', hi: 'पसंदीदा में सहेजें' },
  savedFavorite: { en: 'Saved', hi: 'सहेजा गया' },
  startTest: { en: 'Start Timed Test', hi: 'टेस्ट शुरू करें' },
  notes: { en: 'Detailed Notes', hi: 'विस्तृत नोट्स' },
  solutions: { en: 'Q&A & Solutions', hi: 'प्रश्नोत्तर एवं हल' },
  exercises: { en: 'Textbook Exercises', hi: 'प्रश्नावली हल' },
  formulas: { en: 'Formulas & Definitions', hi: 'सूत्र एवं परिभाषाएँ' },
  visuals: { en: 'Diagrams & Mind Map', hi: 'चित्र एवं माइंड मैप' },
};
