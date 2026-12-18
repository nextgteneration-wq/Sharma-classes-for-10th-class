import { SamplePaper } from '../types';

const STD_INSTRUCTIONS_80 = [
  {
    en: 'This Sample Question Paper is divided into 5 sections: Section A (MCQs), Section B (VSA), Section C (SA), Section D (Long Answer), and Section E (Case Study).',
    hi: 'यह मॉडल प्रश्न-पत्र 5 खंडों में विभाजित है: खंड अ (बहुविकल्पीय), खंड ब (अति लघु), खंड स (लघु), खंड द (दीर्घ उत्तरीय), तथा खंड इ (केस-स्टडी)।',
  },
  {
    en: 'All questions are compulsory. Step-by-step marking scheme solutions are provided below each question.',
    hi: 'सभी प्रश्न अनिवार्य हैं। प्रत्येक प्रश्न के नीचे चरणबद्ध अंक-योजना के अनुसार संपूर्ण हल दिया गया है।',
  },
  {
    en: 'Use neat labelled diagrams, formulas, and SI units wherever required to score full board marks.',
    hi: 'पूर्ण बोर्ड अंक प्राप्त करने हेतु आवश्यकतानुसार स्पष्ट नामांकित चित्र, सूत्र एवं SI मात्रक अवश्य लिखें।',
  },
];

export const CORE_SAMPLE_PAPERS: SamplePaper[] = [
  // =========================================================================
  // MATHEMATICS — SAMPLE PAPER 1
  // =========================================================================
  {
    id: 'sp-math-1',
    subjectId: 'math',
    paperNumber: 1,
    title: {
      en: 'Mathematics — Sample Paper 1 (Board Standard Pattern)',
      hi: 'गणित — सैंपल पेपर 1 (बोर्ड मानक पैटर्न)',
    },
    subtitle: {
      en: 'CBSE / NCERT & State Boards 2026–27 · Complete Step-by-Step Solutions',
      hi: 'CBSE / NCERT एवं राज्य बोर्ड 2026–27 · संपूर्ण चरणबद्ध हल सहित',
    },
    difficulty: 'Board Level',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: STD_INSTRUCTIONS_80,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Multiple Choice Questions', hi: 'खंड अ — बहुविकल्पीय प्रश्न (MCQ)' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'If HCF(26, 91) = 13, then LCM(26, 91) is equal to:',
              hi: 'यदि HCF(26, 91) = 13 हो, तो LCM(26, 91) का मान होगा:',
            },
            options: {
              en: ['169', '182', '196', '234'],
              hi: ['169', '182', '196', '234'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Formula: HCF(a, b) × LCM(a, b) = a × b', hi: 'सूत्र: HCF(a, b) × LCM(a, b) = a × b' },
              { en: '13 × LCM = 26 × 91', hi: '13 × LCM = 26 × 91' },
              { en: 'LCM = (26 × 91) / 13 = 2 × 91 = 182', hi: 'LCM = (26 × 91) / 13 = 2 × 91 = 182' },
            ],
            finalAnswer: { en: '(B) 182', hi: '(B) 182' },
            chapterRef: { en: 'Ch 1: Real Numbers', hi: 'अध्याय 1: वास्तविक संख्याएँ' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'The zeroes of the quadratic polynomial x² + 7x + 10 are:',
              hi: 'द्विघात बहुपद x² + 7x + 10 के शून्यक हैं:',
            },
            options: {
              en: ['-2 and -5', '2 and 5', '-2 and 5', '2 and -5'],
              hi: ['-2 और -5', '2 और 5', '-2 और 5', '2 और -5'],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'Factorise by splitting middle term: x² + 5x + 2x + 10 = 0', hi: 'मध्य पद विभक्त करने पर: x² + 5x + 2x + 10 = 0' },
              { en: 'x(x + 5) + 2(x + 5) = (x + 2)(x + 5) = 0', hi: 'x(x + 5) + 2(x + 5) = (x + 2)(x + 5) = 0' },
              { en: 'Therefore, x = -2 and x = -5.', hi: 'अतः x = -2 और x = -5।' },
            ],
            finalAnswer: { en: '(A) -2 and -5', hi: '(A) -2 और -5' },
            chapterRef: { en: 'Ch 2: Polynomials', hi: 'अध्याय 2: बहुपद' },
          },
          {
            qNo: 'Q3',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'The 10th term of the Arithmetic Progression 2, 7, 12, ... is:',
              hi: 'समांतर श्रेढ़ी (AP) 2, 7, 12, ... का 10वाँ पद है:',
            },
            options: {
              en: ['45', '47', '49', '52'],
              hi: ['45', '47', '49', '52'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'First term a = 2, common difference d = 7 - 2 = 5, n = 10.', hi: 'प्रथम पद a = 2, सार्व अंतर d = 7 - 2 = 5, n = 10।' },
              { en: 'a₁₀ = a + (n - 1)d = 2 + (10 - 1)(5) = 2 + 45 = 47.', hi: 'a₁₀ = a + (n - 1)d = 2 + (10 - 1)(5) = 2 + 45 = 47।' },
            ],
            finalAnswer: { en: '(B) 47', hi: '(B) 47' },
            chapterRef: { en: 'Ch 5: Arithmetic Progressions', hi: 'अध्याय 5: समांतर श्रेढ़ियाँ' },
          },
          {
            qNo: 'Q4',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'The value of (2 tan 30°) / (1 + tan² 30°) is equal to:',
              hi: '(2 tan 30°) / (1 + tan² 30°) का मान बराबर है:',
            },
            options: {
              en: ['sin 60°', 'cos 60°', 'tan 60°', 'sin 30°'],
              hi: ['sin 60°', 'cos 60°', 'tan 60°', 'sin 30°'],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'Substitute tan 30° = 1/√3.', hi: 'tan 30° = 1/√3 रखने पर।' },
              { en: 'Numerator = 2/√3; Denominator = 1 + 1/3 = 4/3.', hi: 'अंश = 2/√3; हर = 1 + 1/3 = 4/3।' },
              { en: 'Expression = (2/√3) × (3/4) = √3/2 = sin 60°.', hi: 'मान = (2/√3) × (3/4) = √3/2 = sin 60°।' },
            ],
            finalAnswer: { en: '(A) sin 60°', hi: '(A) sin 60°' },
            chapterRef: { en: 'Ch 8: Introduction to Trigonometry', hi: 'अध्याय 8: त्रिकोणमिति का परिचय' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Very Short Answer Questions', hi: 'खंड ब — अति लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 2 marks.', hi: 'प्रत्येक प्रश्न 2 अंक का है।' },
        questions: [
          {
            qNo: 'Q5',
            qType: 'vsa',
            marks: 2,
            question: {
              en: 'Find the discriminant of the quadratic equation 2x² - 4x + 3 = 0 and hence find the nature of its roots.',
              hi: 'द्विघात समीकरण 2x² - 4x + 3 = 0 का विविक्तकर ज्ञात कीजिए और मूलों की प्रकृति बताइए।',
            },
            solutionSteps: [
              { en: 'Comparing with ax² + bx + c = 0: a = 2, b = -4, c = 3.', hi: 'ax² + bx + c = 0 से तुलना करने पर: a = 2, b = -4, c = 3।' },
              { en: 'Discriminant D = b² - 4ac = (-4)² - 4(2)(3) = 16 - 24 = -8.', hi: 'विविक्तकर D = b² - 4ac = (-4)² - 4(2)(3) = 16 - 24 = -8।' },
              { en: 'Since D < 0, the equation has no real roots.', hi: 'चूँकि D < 0 है, इसलिए इस समीकरण के कोई वास्तविक मूल नहीं हैं।' },
            ],
            finalAnswer: { en: 'D = -8; No real roots.', hi: 'D = -8; कोई वास्तविक मूल नहीं।' },
            chapterRef: { en: 'Ch 4: Quadratic Equations', hi: 'अध्याय 4: द्विघात समीकरण' },
          },
          {
            qNo: 'Q6',
            qType: 'vsa',
            marks: 2,
            question: {
              en: 'Find the distance between the points A(2, 3) and B(4, 1).',
              hi: 'बिंदुओं A(2, 3) तथा B(4, 1) के बीच की दूरी ज्ञात कीजिए।',
            },
            solutionSteps: [
              { en: 'Distance formula: AB = √[(x₂ - x₁)² + (y₂ - y₁)²]', hi: 'दूरी सूत्र: AB = √[(x₂ - x₁)² + (y₂ - y₁)²]' },
              { en: 'AB = √[(4 - 2)² + (1 - 3)²] = √[(2)² + (-2)²] = √(4 + 4) = √8 = 2√2 units.', hi: 'AB = √[(4 - 2)² + (1 - 3)²] = √[(2)² + (-2)²] = √(4 + 4) = √8 = 2√2 मात्रक।' },
            ],
            finalAnswer: { en: '2√2 units', hi: '2√2 मात्रक' },
            chapterRef: { en: 'Ch 7: Coordinate Geometry', hi: 'अध्याय 7: निर्देशांक ज्यामिति' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Short Answer Questions', hi: 'खंड स — लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 3 marks.', hi: 'प्रत्येक प्रश्न 3 अंक का है।' },
        questions: [
          {
            qNo: 'Q7',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'Prove that √5 is an irrational number.',
              hi: 'सिद्ध कीजिए कि √5 एक अपरिमेय संख्या है।',
            },
            solutionSteps: [
              { en: 'Assume the contrary: let √5 be rational, so √5 = p/q where p, q are coprime integers and q ≠ 0.', hi: 'विपरीत मान लीजिए कि √5 एक परिमेय संख्या है, अतः √5 = p/q जहाँ p व q सह-अभाज्य पूर्णांक हैं तथा q ≠ 0।' },
              { en: 'Squaring both sides: 5 = p²/q² ⇒ p² = 5q². Thus 5 divides p², so 5 divides p.', hi: 'दोनों पक्षों का वर्ग करने पर: p² = 5q²। अतः 5, p² को विभाजित करता है, इसलिए 5, p को भी विभाजित करेगा।' },
              { en: 'Let p = 5k. Then (5k)² = 5q² ⇒ 25k² = 5q² ⇒ q² = 5k². Thus 5 divides q as well.', hi: 'माना p = 5k। तब 25k² = 5q² ⇒ q² = 5k²। अतः 5, q को भी विभाजित करता है।' },
              { en: 'This contradicts that p and q are coprime. Hence our assumption is false and √5 is irrational.', hi: 'यह इस तथ्य का विरोधाभास है कि p और q सह-अभाज्य हैं। अतः √5 एक अपरिमेय संख्या है।' },
            ],
            finalAnswer: { en: 'Hence proved that √5 is irrational.', hi: 'इति सिद्धम् — √5 एक अपरिमेय संख्या है।' },
            chapterRef: { en: 'Ch 1: Real Numbers', hi: 'अध्याय 1: वास्तविक संख्याएँ' },
          },
          {
            qNo: 'Q8',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'Prove that the lengths of tangents drawn from an external point to a circle are equal.',
              hi: 'सिद्ध कीजिए कि बाह्य बिंदु से वृत्त पर खींची गई स्पर्श रेखाओं की लंबाइयाँ बराबर होती हैं।',
            },
            solutionSteps: [
              { en: 'Given: A circle with centre O and two tangents PQ and PR from an external point P.', hi: 'दिया है: केंद्र O वाला एक वृत्त तथा बाह्य बिंदु P से दो स्पर्श रेखाएँ PQ और PR।' },
              { en: 'Join OQ, OR, and OP. Since radius ⊥ tangent at point of contact, ∠OQP = ∠ORP = 90°.', hi: 'OQ, OR और OP को मिलाइए। त्रिज्या स्पर्श बिंदु पर स्पर्श रेखा के लंबवत होती है, अतः ∠OQP = ∠ORP = 90°।' },
              { en: 'In right triangles △OQP and △ORP: OQ = OR (radii), OP = OP (common hypotenuse).', hi: 'समकोण त्रिभुज △OQP और △ORP में: OQ = OR (त्रिज्याएँ), OP = OP (उभयनिष्ठ कर्ण)।' },
              { en: 'By RHS congruence rule, △OQP ≅ △ORP. Therefore, PQ = PR (CPCT).', hi: 'RHS सर्वांगसमता से △OQP ≅ △ORP। अतः PQ = PR (CPCT)।' },
            ],
            finalAnswer: { en: 'PQ = PR (Hence Proved).', hi: 'PQ = PR (इति सिद्धम्)।' },
            chapterRef: { en: 'Ch 10: Circles', hi: 'अध्याय 10: वृत्त' },
          },
        ],
      },
      {
        id: 'sec-d',
        title: { en: 'Section D — Long Answer Questions', hi: 'खंड द — दीर्घ उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 5 marks.', hi: 'प्रत्येक प्रश्न 5 अंक का है।' },
        questions: [
          {
            qNo: 'Q9',
            qType: 'la',
            marks: 5,
            question: {
              en: 'From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine the height of the tower. (Use √3 = 1.732)',
              hi: '7 m ऊँचे भवन के शिखर से एक केबल टॉवर के शिखर का उन्नयन कोण 60° है और इसके पाद का अवनमन कोण 45° है। टॉवर की ऊँचाई ज्ञात कीजिए। (√3 = 1.732 लें)',
            },
            solutionSteps: [
              { en: 'Let AB = 7 m be the building and CD be the tower with horizontal distance BD = x.', hi: 'माना भवन AB = 7 m तथा टॉवर CD है एवं क्षैतिज दूरी BD = x है।' },
              { en: 'Draw AE ⊥ CD, so ED = AB = 7 m and AE = BD = x. Let CE = h.', hi: 'AE ⊥ CD खींचिए, तब ED = AB = 7 m तथा AE = BD = x। माना CE = h।' },
              { en: 'In right △ABD, ∠ADB = 45° (alternate interior angle): tan 45° = AB / BD ⇒ 1 = 7 / x ⇒ x = 7 m.', hi: 'समकोण △ABD में, tan 45° = 7 / x ⇒ 1 = 7 / x ⇒ x = 7 m।' },
              { en: 'In right △AEC, tan 60° = CE / AE ⇒ √3 = h / 7 ⇒ h = 7√3 m.', hi: 'समकोण △AEC में, tan 60° = h / 7 ⇒ √3 = h / 7 ⇒ h = 7√3 m।' },
              { en: 'Total height of tower CD = CE + ED = 7√3 + 7 = 7(√3 + 1) = 7 × 2.732 = 19.124 m.', hi: 'टॉवर की कुल ऊँचाई CD = 7√3 + 7 = 7(√3 + 1) = 7 × 2.732 = 19.124 m।' },
            ],
            finalAnswer: { en: 'Height of tower = 7(√3 + 1) m ≈ 19.12 m', hi: 'टॉवर की ऊँचाई = 7(√3 + 1) m ≈ 19.12 m' },
            chapterRef: { en: 'Ch 9: Applications of Trigonometry', hi: 'अध्याय 9: त्रिकोणमिति के कुछ अनुप्रयोग' },
          },
          {
            qNo: 'Q10',
            qType: 'la',
            marks: 5,
            question: {
              en: 'A wooden toy is in the form of a cone of radius 3.5 cm mounted on a hemisphere of the same radius. The total height of the toy is 15.5 cm. Find the total surface area of the toy. (Take π = 22/7)',
              hi: 'एक खिलौना त्रिज्या 3.5 cm वाले एक शंकु के आकार का है, जो उसी त्रिज्या वाले एक अर्धगोले पर अध्यारोपित है। इस खिलौने की संपूर्ण ऊँचाई 15.5 cm है। इस खिलौने का संपूर्ण पृष्ठीय क्षेत्रफल ज्ञात कीजिए। (π = 22/7 लें)',
            },
            solutionSteps: [
              { en: 'Radius r = 3.5 cm = 7/2 cm. Height of conical part h = 15.5 - 3.5 = 12 cm.', hi: 'त्रिज्या r = 3.5 cm = 7/2 cm। शंक्वाकार भाग की ऊँचाई h = 15.5 - 3.5 = 12 cm।' },
              { en: 'Slant height l = √(r² + h²) = √((3.5)² + 12²) = √(12.25 + 144) = √156.25 = 12.5 cm.', hi: 'तिर्यक ऊँचाई l = √(r² + h²) = √(12.25 + 144) = √156.25 = 12.5 cm।' },
              { en: 'TSA of toy = CSA of cone + CSA of hemisphere = πrl + 2πr² = πr(l + 2r).', hi: 'खिलौने का कुल पृष्ठीय क्षेत्रफल = πrl + 2πr² = πr(l + 2r)।' },
              { en: 'TSA = (22/7) × 3.5 × (12.5 + 7) = 11 × 19.5 = 214.5 cm².', hi: 'TSA = (22/7) × 3.5 × (12.5 + 7) = 11 × 19.5 = 214.5 cm²।' },
            ],
            finalAnswer: { en: 'Total Surface Area = 214.5 cm²', hi: 'संपूर्ण पृष्ठीय क्षेत्रफल = 214.5 cm²' },
            chapterRef: { en: 'Ch 12: Surface Areas and Volumes', hi: 'अध्याय 12: पृष्ठीय क्षेत्रफल और आयतन' },
          },
        ],
      },
      {
        id: 'sec-e',
        title: { en: 'Section E — Case Study Question', hi: 'खंड इ — केस-स्टडी प्रश्न' },
        instruction: { en: 'Case-based competency question carrying 4 marks.', hi: 'केस-आधारित दक्षता प्रश्न (4 अंक)।' },
        questions: [
          {
            qNo: 'Q11',
            qType: 'case',
            marks: 4,
            question: {
              en: 'A school auditorium has rows of seats arranged in an AP: 20 seats in the 1st row, 22 seats in the 2nd row, 24 seats in the 3rd row, and so on. (i) How many seats are in the 15th row? (ii) Find the total number of seats in the first 10 rows.',
              hi: 'एक विद्यालय के सभागार में कुर्सियाँ समांतर श्रेढ़ी (AP) में लगी हैं: पहली पंक्ति में 20, दूसरी में 22, तीसरी में 24 कुर्सियाँ हैं। (i) 15वीं पंक्ति में कितनी कुर्सियाँ होंगी? (ii) प्रथम 10 पंक्तियों में कुल कितनी कुर्सियाँ हैं?',
            },
            solutionSteps: [
              { en: 'Here AP is 20, 22, 24, ... with a = 20 and d = 2.', hi: 'यहाँ AP: 20, 22, 24, ... है जिसमें a = 20 और d = 2 है।' },
              { en: '(i) a₁₅ = a + 14d = 20 + 14(2) = 20 + 28 = 48 seats.', hi: '(i) a₁₅ = a + 14d = 20 + 14(2) = 48 कुर्सियाँ।' },
              { en: '(ii) S₁₀ = (10/2)[2(20) + (10 - 1)(2)] = 5[40 + 18] = 5 × 58 = 290 seats.', hi: '(ii) S₁₀ = (10/2)[2(20) + 9(2)] = 5[40 + 18] = 290 कुर्सियाँ।' },
            ],
            finalAnswer: { en: '(i) 48 seats; (ii) 290 total seats', hi: '(i) 48 कुर्सियाँ; (ii) कुल 290 कुर्सियाँ' },
            chapterRef: { en: 'Ch 5: Arithmetic Progressions', hi: 'अध्याय 5: समांतर श्रेढ़ियाँ' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MATHEMATICS — SAMPLE PAPER 2
  // =========================================================================
  {
    id: 'sp-math-2',
    subjectId: 'math',
    paperNumber: 2,
    title: {
      en: 'Mathematics — Sample Paper 2 (High-Scoring Practice)',
      hi: 'गणित — सैंपल पेपर 2 (उच्च अंक अभ्यास प्रश्न-पत्र)',
    },
    subtitle: {
      en: 'Algebra, Geometry Proofs, Statistics & Probability · Full Solutions',
      hi: 'बीजगणित, ज्यामिति प्रमेय, सांख्यिकी एवं प्रायिकता · संपूर्ण हल',
    },
    difficulty: 'High Scoring',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: STD_INSTRUCTIONS_80,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Multiple Choice Questions', hi: 'खंड अ — बहुविकल्पीय प्रश्न (MCQ)' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'The pair of linear equations 3x + 2y = 5 and 2x - 3y = 7 has:',
              hi: 'रैखिक समीकरण युग्म 3x + 2y = 5 तथा 2x - 3y = 7 का हल होगा:',
            },
            options: {
              en: ['A unique solution', 'No solution', 'Infinitely many solutions', 'Two solutions'],
              hi: ['अद्वितीय हल', 'कोई हल नहीं', 'अपरिमित रूप से अनेक हल', 'दो हल'],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'a₁/a₂ = 3/2 and b₁/b₂ = 2/(-3) = -2/3.', hi: 'a₁/a₂ = 3/2 और b₁/b₂ = -2/3।' },
              { en: 'Since a₁/a₂ ≠ b₁/b₂, the lines intersect at one point (unique solution).', hi: 'चूँकि a₁/a₂ ≠ b₁/b₂ है, अतः रेखाएँ प्रतिच्छेद करती हैं (अद्वितीय हल)।' },
            ],
            finalAnswer: { en: '(A) A unique solution', hi: '(A) अद्वितीय हल' },
            chapterRef: { en: 'Ch 3: Pair of Linear Equations', hi: 'अध्याय 3: दो चर वाले रैखिक समीकरण युग्म' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'A die is thrown once. The probability of getting a prime number is:',
              hi: 'एक पासे को एक बार फेंका जाता है। एक अभाज्य संख्या आने की प्रायिकता होगी:',
            },
            options: {
              en: ['1/6', '1/3', '1/2', '2/3'],
              hi: ['1/6', '1/3', '1/2', '2/3'],
            },
            correctOptionIndex: 2,
            solutionSteps: [
              { en: 'Total outcomes = {1, 2, 3, 4, 5, 6} ⇒ 6 outcomes.', hi: 'कुल परिणाम = {1, 2, 3, 4, 5, 6} ⇒ 6।' },
              { en: 'Prime numbers on a die = {2, 3, 5} ⇒ 3 favourable outcomes.', hi: 'अभाज्य संख्याएँ = {2, 3, 5} ⇒ 3 अनुकूल परिणाम।' },
              { en: 'P(prime) = 3/6 = 1/2.', hi: 'P(अभाज्य) = 3/6 = 1/2।' },
            ],
            finalAnswer: { en: '(C) 1/2', hi: '(C) 1/2' },
            chapterRef: { en: 'Ch 14: Probability', hi: 'अध्याय 14: प्रायिकता' },
          },
          {
            qNo: 'Q3',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'The area of a sector of a circle with radius 6 cm if the angle of the sector is 60° is:',
              hi: '6 cm त्रिज्या वाले एक वृत्त के एक त्रिज्यखंड का क्षेत्रफल क्या होगा जिसका कोण 60° है?',
            },
            options: {
              en: ['132/7 cm²', '66/7 cm²', '144/7 cm²', '120/7 cm²'],
              hi: ['132/7 cm²', '66/7 cm²', '144/7 cm²', '120/7 cm²'],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'Area = (θ/360°) × πr² = (60/360) × (22/7) × 6 × 6.', hi: 'क्षेत्रफल = (θ/360°) × πr² = (60/360) × (22/7) × 6 × 6।' },
              { en: '= (1/6) × (22/7) × 36 = 132/7 cm².', hi: '= (1/6) × (22/7) × 36 = 132/7 cm²।' },
            ],
            finalAnswer: { en: '(A) 132/7 cm²', hi: '(A) 132/7 cm²' },
            chapterRef: { en: 'Ch 11: Areas Related to Circles', hi: 'अध्याय 11: वृत्तों से संबंधित क्षेत्रफल' },
          },
          {
            qNo: 'Q4',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'If sin A = 3/4, then cos A is equal to:',
              hi: 'यदि sin A = 3/4 हो, तो cos A का मान होगा:',
            },
            options: {
              en: ['√7 / 4', '3 / 5', '4 / 5', '√7 / 3'],
              hi: ['√7 / 4', '3 / 5', '4 / 5', '√7 / 3'],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'Using identity cos² A = 1 - sin² A = 1 - (3/4)² = 1 - 9/16 = 7/16.', hi: 'सर्वसमिका cos² A = 1 - sin² A = 1 - 9/16 = 7/16।' },
              { en: 'Therefore cos A = √7 / 4.', hi: 'अतः cos A = √7 / 4।' },
            ],
            finalAnswer: { en: '(A) √7 / 4', hi: '(A) √7 / 4' },
            chapterRef: { en: 'Ch 8: Introduction to Trigonometry', hi: 'अध्याय 8: त्रिकोणमिति का परिचय' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Very Short Answer Questions', hi: 'खंड ब — अति लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 2 marks.', hi: 'प्रत्येक प्रश्न 2 अंक का है।' },
        questions: [
          {
            qNo: 'Q5',
            qType: 'vsa',
            marks: 2,
            question: {
              en: 'Solve the linear equations by elimination method: x + y = 14 and x - y = 4.',
              hi: 'विलोपन विधि से रैखिक समीकरण हल कीजिए: x + y = 14 तथा x - y = 4।',
            },
            solutionSteps: [
              { en: 'Add both equations: (x + y) + (x - y) = 14 + 4 ⇒ 2x = 18 ⇒ x = 9.', hi: 'दोनों समीकरणों को जोड़ने पर: 2x = 18 ⇒ x = 9।' },
              { en: 'Substitute x = 9 in x + y = 14 ⇒ 9 + y = 14 ⇒ y = 5.', hi: 'x = 9 को पहले समीकरण में रखने पर: 9 + y = 14 ⇒ y = 5।' },
            ],
            finalAnswer: { en: 'x = 9, y = 5', hi: 'x = 9, y = 5' },
            chapterRef: { en: 'Ch 3: Pair of Linear Equations', hi: 'अध्याय 3: रैखिक समीकरण युग्म' },
          },
          {
            qNo: 'Q6',
            qType: 'vsa',
            marks: 2,
            question: {
              en: 'Find the coordinates of the point which divides the join of (-1, 7) and (4, -3) in the ratio 2 : 3.',
              hi: 'उस बिंदु के निर्देशांक ज्ञात कीजिए जो बिंदुओं (-1, 7) और (4, -3) को मिलाने वाले रेखाखंड को 2 : 3 के अनुपात में विभाजित करता है।',
            },
            solutionSteps: [
              { en: 'Section formula: x = (m₁x₂ + m₂x₁)/(m₁ + m₂), y = (m₁y₂ + m₂y₁)/(m₁ + m₂).', hi: 'विभाजन सूत्र से: x = (m₁x₂ + m₂x₁)/(m₁ + m₂), y = (m₁y₂ + m₂y₁)/(m₁ + m₂)।' },
              { en: 'x = (2×4 + 3×(-1)) / (2 + 3) = (8 - 3)/5 = 1.', hi: 'x = (8 - 3)/5 = 1।' },
              { en: 'y = (2×(-3) + 3×7) / (2 + 3) = (-6 + 21)/5 = 15/5 = 3.', hi: 'y = (-6 + 21)/5 = 15/5 = 3।' },
            ],
            finalAnswer: { en: 'Required point = (1, 3)', hi: 'अभीष्ट बिंदु = (1, 3)' },
            chapterRef: { en: 'Ch 7: Coordinate Geometry', hi: 'अध्याय 7: निर्देशांक ज्यामिति' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Short Answer Questions', hi: 'खंड स — लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 3 marks.', hi: 'प्रत्येक प्रश्न 3 अंक का है।' },
        questions: [
          {
            qNo: 'Q7',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'Prove the trigonometric identity: (sin θ + cosec θ)² + (cos θ + sec θ)² = 7 + tan² θ + cot² θ.',
              hi: 'त्रिकोणमितीय सर्वसमिका सिद्ध कीजिए: (sin θ + cosec θ)² + (cos θ + sec θ)² = 7 + tan² θ + cot² θ।',
            },
            solutionSteps: [
              { en: 'LHS = (sin² θ + cosec² θ + 2 sin θ cosec θ) + (cos² θ + sec² θ + 2 cos θ sec θ).', hi: 'LHS = (sin² θ + cosec² θ + 2 sin θ cosec θ) + (cos² θ + sec² θ + 2 cos θ sec θ)।' },
              { en: 'Use sin² θ + cos² θ = 1, sin θ cosec θ = 1, and cos θ sec θ = 1 ⇒ LHS = 1 + 2 + 2 + cosec² θ + sec² θ = 5 + cosec² θ + sec² θ.', hi: 'sin² θ + cos² θ = 1, sin θ cosec θ = 1, cos θ sec θ = 1 रखने पर ⇒ 5 + cosec² θ + sec² θ।' },
              { en: 'Substitute cosec² θ = 1 + cot² θ and sec² θ = 1 + tan² θ ⇒ LHS = 5 + 1 + cot² θ + 1 + tan² θ = 7 + tan² θ + cot² θ = RHS.', hi: 'cosec² θ = 1 + cot² θ तथा sec² θ = 1 + tan² θ रखने पर ⇒ 7 + tan² θ + cot² θ = RHS।' },
            ],
            finalAnswer: { en: 'LHS = RHS (Hence Proved)', hi: 'LHS = RHS (इति सिद्धम्)' },
            chapterRef: { en: 'Ch 8: Introduction to Trigonometry', hi: 'अध्याय 8: त्रिकोणमिति का परिचय' },
          },
        ],
      },
      {
        id: 'sec-d',
        title: { en: 'Section D — Long Answer Questions', hi: 'खंड द — दीर्घ उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 5 marks.', hi: 'प्रत्येक प्रश्न 5 अंक का है।' },
        questions: [
          {
            qNo: 'Q8',
            qType: 'la',
            marks: 5,
            question: {
              en: 'State and prove the Basic Proportionality Theorem (Thales Theorem).',
              hi: 'आधारभूत समानुपातिकता प्रमेय (थेल्स प्रमेय) का कथन लिखिए एवं सिद्ध कीजिए।',
            },
            solutionSteps: [
              { en: 'Statement: If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.', hi: 'कथन: यदि किसी त्रिभुज की एक भुजा के समांतर अन्य दो भुजाओं को भिन्न-भिन्न बिंदुओं पर प्रतिच्छेद करने के लिए एक रेखा खींची जाए, तो ये अन्य दो भुजाएँ एक ही अनुपात में विभाजित हो जाती हैं।' },
              { en: 'Given △ABC with DE ∥ BC intersecting AB at D and AC at E. Join BE, CD and draw DM ⊥ AC, EN ⊥ AB.', hi: 'दिया है △ABC में DE ∥ BC। BE, CD को मिलाएँ तथा DM ⊥ AC, EN ⊥ AB खींचें।' },
              { en: 'ar(△ADE)/ar(△BDE) = (½·AD·EN)/(½·DB·EN) = AD/DB ... (1)', hi: 'ar(△ADE)/ar(△BDE) = AD/DB ... (1)' },
              { en: 'ar(△ADE)/ar(△DEC) = (½·AE·DM)/(½·EC·DM) = AE/EC ... (2)', hi: 'ar(△ADE)/ar(△DEC) = AE/EC ... (2)' },
              { en: 'Since △BDE and △DEC lie on same base DE and between same parallels DE ∥ BC, ar(△BDE) = ar(△DEC). From (1) & (2): AD/DB = AE/EC.', hi: 'चूँकि △BDE तथा △DEC एक ही आधार DE और समांतर रेखाओं DE ∥ BC के मध्य हैं, ar(△BDE) = ar(△DEC)। अतः (1) व (2) से AD/DB = AE/EC।' },
            ],
            finalAnswer: { en: 'AD / DB = AE / EC (Thales Theorem Proved)', hi: 'AD / DB = AE / EC (थेल्स प्रमेय सिद्ध)' },
            chapterRef: { en: 'Ch 6: Triangles', hi: 'अध्याय 6: त्रिभुज' },
          },
          {
            qNo: 'Q9',
            qType: 'la',
            marks: 5,
            question: {
              en: 'Find the mode of the following frequency distribution: Class Intervals 10–20 (f=6), 20–30 (f=11), 30–40 (f=21), 40–50 (f=23), 50–60 (f=14), 60–70 (f=5).',
              hi: 'निम्नलिखित बारंबारता बंटन का बहुलक ज्ञात कीजिए: वर्ग अंतराल 10–20 (6), 20–30 (11), 30–40 (21), 40–50 (23), 50–60 (14), 60–70 (5)।',
            },
            solutionSteps: [
              { en: 'Maximum frequency is 23, so Modal Class = 40–50.', hi: 'अधिकतम बारंबारता 23 है, अतः बहुलक वर्ग = 40–50।' },
              { en: 'l = 40, h = 10, f₁ = 23, f₀ = 21, f₂ = 14.', hi: 'l = 40, h = 10, f₁ = 23, f₀ = 21, f₂ = 14।' },
              { en: 'Mode = l + [(f₁ - f₀) / (2f₁ - f₀ - f₂)] × h', hi: 'बहुलक = l + [(f₁ - f₀) / (2f₁ - f₀ - f₂)] × h' },
              { en: 'Mode = 40 + [(23 - 21) / (46 - 21 - 14)] × 10 = 40 + (2 / 11) × 10 = 40 + 1.82 = 41.82.', hi: 'बहुलक = 40 + (2 / 11) × 10 = 40 + 1.82 = 41.82।' },
            ],
            finalAnswer: { en: 'Mode = 41.82', hi: 'बहुलक = 41.82' },
            chapterRef: { en: 'Ch 13: Statistics', hi: 'अध्याय 13: सांख्यिकी' },
          },
        ],
      },
      {
        id: 'sec-e',
        title: { en: 'Section E — Case Study Question', hi: 'खंड इ — केस-स्टडी प्रश्न' },
        instruction: { en: 'Case-based competency question carrying 4 marks.', hi: 'केस-आधारित दक्षता प्रश्न (4 अंक)।' },
        questions: [
          {
            qNo: 'Q10',
            qType: 'case',
            marks: 4,
            question: {
              en: 'A bag contains 5 red balls, 8 white balls, and 4 green balls. One ball is drawn at random. Find the probability that the ball drawn is: (i) red, (ii) white, (iii) not green.',
              hi: 'एक थैले में 5 लाल, 8 सफेद और 4 हरी गेंदें हैं। यादृच्छया एक गेंद निकाली जाती है। प्रायिकता ज्ञात कीजिए कि निकाली गई गेंद: (i) लाल है, (ii) सफेद है, (iii) हरी नहीं है।',
            },
            solutionSteps: [
              { en: 'Total number of balls = 5 + 8 + 4 = 17.', hi: 'कुल गेंदों की संख्या = 5 + 8 + 4 = 17।' },
              { en: '(i) P(Red) = 5/17.', hi: '(i) P(लाल) = 5/17।' },
              { en: '(ii) P(White) = 8/17.', hi: '(ii) P(सफेद) = 8/17।' },
              { en: '(iii) P(Not Green) = 1 - P(Green) = 1 - 4/17 = 13/17.', hi: '(iii) P(हरी नहीं) = 1 - 4/17 = 13/17।' },
            ],
            finalAnswer: { en: '(i) 5/17  (ii) 8/17  (iii) 13/17', hi: '(i) 5/17  (ii) 8/17  (iii) 13/17' },
            chapterRef: { en: 'Ch 14: Probability', hi: 'अध्याय 14: प्रायिकता' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SCIENCE — SAMPLE PAPER 1
  // =========================================================================
  {
    id: 'sp-science-1',
    subjectId: 'science',
    paperNumber: 1,
    title: {
      en: 'Science — Sample Paper 1 (Physics, Chemistry & Biology)',
      hi: 'विज्ञान — सैंपल पेपर 1 (भौतिकी, रसायन एवं जीवविज्ञान)',
    },
    subtitle: {
      en: 'Balanced Chemical Equations, Optics Numericals & Human Physiology',
      hi: 'संतुलित रासायनिक समीकरण, प्रकाशिकी आंकिक एवं मानव शरीर क्रिया विज्ञान',
    },
    difficulty: 'Board Level',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: STD_INSTRUCTIONS_80,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Multiple Choice Questions', hi: 'खंड अ — बहुविकल्पीय प्रश्न (MCQ)' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which of the following is a balanced equation for the thermal decomposition of ferrous sulphate crystals?',
              hi: 'फेरस सल्फेट क्रिस्टल के ऊष्मीय वियोजन का सही संतुलित समीकरण कौन-सा है?',
            },
            options: {
              en: [
                '2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g)',
                'FeSO₄(s) → FeO(s) + SO₃(g)',
                '2FeSO₄(s) → 2FeO(s) + 2SO₂(g)',
                'FeSO₄(s) → Fe₂O₃(s) + SO₂(g)',
              ],
              hi: [
                '2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g)',
                'FeSO₄(s) → FeO(s) + SO₃(g)',
                '2FeSO₄(s) → 2FeO(s) + 2SO₂(g)',
                'FeSO₄(s) → Fe₂O₃(s) + SO₂(g)',
              ],
            },
            correctOptionIndex: 0,
            solutionSteps: [
              { en: 'Heating green FeSO₄ crystals produces reddish-brown ferric oxide (Fe₂O₃) along with SO₂ and SO₃ gases (burning sulphur smell).', hi: 'हरे FeSO₄ क्रिस्टल को गर्म करने पर लाल-भूरा फेरिक ऑक्साइड (Fe₂O₃) तथा SO₂ व SO₃ गैसें बनती हैं।' },
            ],
            finalAnswer: { en: '(A) 2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g)', hi: '(A) 2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g)' },
            chapterRef: { en: 'Ch 1: Chemical Reactions & Equations', hi: 'अध्याय 1: रासायनिक अभिक्रियाएँ' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'In human beings, the breakdown of pyruvate into carbon dioxide, water and energy takes place in:',
              hi: 'मनुष्यों में पायरुवेट का विखंडन कार्बन डाइऑक्साइड, जल और ऊर्जा में कहाँ होता है?',
            },
            options: {
              en: ['Cytoplasm', 'Mitochondria', 'Chloroplast', 'Nucleus'],
              hi: ['कोशिकाद्रव्य', 'माइटोकॉन्ड्रिया', 'हरितलवक', 'केंद्रक'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Aerobic respiration completes inside mitochondria, releasing 38 ATP molecules per glucose molecule.', hi: 'वायवीय श्वसन माइटोकॉन्ड्रिया में पूर्ण होता है जिससे अधिकतम ऊर्जा (ATP) मुक्त होती है।' },
            ],
            finalAnswer: { en: '(B) Mitochondria', hi: '(B) माइटोकॉन्ड्रिया' },
            chapterRef: { en: 'Ch 5: Life Processes', hi: 'अध्याय 5: जैव प्रक्रम' },
          },
          {
            qNo: 'Q3',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'The SI unit of electric power is:',
              hi: 'विद्युत शक्ति का SI मात्रक है:',
            },
            options: {
              en: ['Volt', 'Ampere', 'Watt', 'Ohm'],
              hi: ['वोल्ट', 'एम्पियर', 'वाट', 'ओम'],
            },
            correctOptionIndex: 2,
            solutionSteps: [
              { en: 'Power P = V × I; 1 Watt = 1 Volt × 1 Ampere = 1 Joule/second.', hi: 'शक्ति P = V × I; 1 वाट = 1 जूल/सेकंड।' },
            ],
            finalAnswer: { en: '(C) Watt (W)', hi: '(C) वाट (W)' },
            chapterRef: { en: 'Ch 11: Electricity', hi: 'अध्याय 11: विद्युत' },
          },
          {
            qNo: 'Q4',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which mirror is used as a rear-view mirror in vehicles?',
              hi: 'वाहनों में पश्च-दृश्य (rear-view) दर्पण के रूप में किस दर्पण का उपयोग किया जाता है?',
            },
            options: {
              en: ['Concave mirror', 'Convex mirror', 'Plane mirror', 'Parabolic mirror'],
              hi: ['अवतल दर्पण', 'उत्तल दर्पण', 'समतल दर्पण', 'परवलयिक दर्पण'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'A convex mirror always forms a virtual, erect, and diminished image and provides a much wider field of view.', hi: 'उत्तल दर्पण सदैव आभासी, सीधा व छोटा प्रतिबिंब बनाता है तथा इसका दृष्टि क्षेत्र बहुत विस्तृत होता है।' },
            ],
            finalAnswer: { en: '(B) Convex mirror', hi: '(B) उत्तल दर्पण' },
            chapterRef: { en: 'Ch 9: Light — Reflection and Refraction', hi: 'अध्याय 9: प्रकाश — परावर्तन तथा अपवर्तन' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Very Short Answer Questions', hi: 'खंड ब — अति लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 2 marks.', hi: 'प्रत्येक प्रश्न 2 अंक का है।' },
        questions: [
          {
            qNo: 'Q5',
            qType: 'vsa',
            marks: 2,
            question: {
              en: 'Write the chemical name, formula, and two uses of Plaster of Paris.',
              hi: 'प्लास्टर ऑफ पेरिस का रासायनिक नाम, सूत्र तथा दो उपयोग लिखिए।',
            },
            solutionSteps: [
              { en: 'Chemical Name: Calcium sulphate hemihydrate. Formula: CaSO₄ · ½H₂O.', hi: 'रासायनिक नाम: कैल्शियम सल्फेट हेमीहाइड्रेट। सूत्र: CaSO₄ · ½H₂O।' },
              { en: 'Uses: (1) Used by doctors as plaster for supporting fractured bones. (2) Used for making toys, statues, and smooth ceiling surfaces.', hi: 'उपयोग: (1) टूटी हुई हड्डियों को स्थिर रखने के लिए प्लास्टर में। (2) मूर्तियाँ, खिलौने व छत की चिकनी सजावट बनाने में।' },
            ],
            finalAnswer: { en: 'CaSO₄·½H₂O — Fractured bone plaster & decorative statues.', hi: 'CaSO₄·½H₂O — हड्डी प्लास्टर व मूर्ति निर्माण।' },
            chapterRef: { en: 'Ch 2: Acids, Bases and Salts', hi: 'अध्याय 2: अम्ल, क्षारक एवं लवण' },
          },
          {
            qNo: 'Q6',
            qType: 'vsa',
            marks: 2,
            question: {
              en: 'State Fleming’s Left-Hand Rule.',
              hi: 'फ्लेमिंग का वामहस्त (बाएँ हाथ का) नियम लिखिए।',
            },
            solutionSteps: [
              { en: 'Stretch the thumb, forefinger, and middle finger of your left hand mutually perpendicular to each other.', hi: 'अपने बाएँ हाथ की तर्जनी, मध्यमा तथा अंगूठे को परस्पर लंबवत फैलाइए।' },
              { en: 'If Forefinger points in the direction of Magnetic Field and Middle finger points in the direction of Current, then the Thumb indicates the direction of Force / Motion on the conductor.', hi: 'यदि तर्जनी चुंबकीय क्षेत्र की दिशा और मध्यमा विद्युत धारा की दिशा दर्शाए, तो अंगूठा चालक पर लगने वाले बल (गति) की दिशा दर्शाएगा।' },
            ],
            finalAnswer: { en: 'Thumb = Force, Forefinger = Magnetic Field, Middle Finger = Current.', hi: 'अंगूठा = बल, तर्जनी = चुंबकीय क्षेत्र, मध्यमा = विद्युत धारा।' },
            chapterRef: { en: 'Ch 12: Magnetic Effects of Electric Current', hi: 'अध्याय 12: विद्युत धारा के चुंबकीय प्रभाव' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Short Answer Questions', hi: 'खंड स — लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 3 marks.', hi: 'प्रत्येक प्रश्न 3 अंक का है।' },
        questions: [
          {
            qNo: 'Q7',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'An object 4 cm in size is placed at 25 cm in front of a concave mirror of focal length 15 cm. At what distance from the mirror should a screen be placed to obtain a sharp image? Find the nature and size of the image.',
              hi: '4 cm ऊँची कोई वस्तु 15 cm फोकस दूरी के अवतल दर्पण के सामने 25 cm की दूरी पर रखी है। स्पष्ट प्रतिबिंब प्राप्त करने के लिए पर्दे को दर्पण से कितनी दूरी पर रखना चाहिए? प्रतिबिंब की प्रकृति तथा आकार ज्ञात कीजिए।',
            },
            solutionSteps: [
              { en: 'By sign convention: h = +4 cm, u = -25 cm, f = -15 cm.', hi: 'चिह्न परिपाटी से: h = +4 cm, u = -25 cm, f = -15 cm।' },
              { en: 'Mirror formula: 1/v + 1/u = 1/f ⇒ 1/v = 1/(-15) - 1/(-25) = (-5 + 3)/75 = -2/75 ⇒ v = -37.5 cm.', hi: 'दर्पण सूत्र से: 1/v = -1/15 + 1/25 = -2/75 ⇒ v = -37.5 cm।' },
              { en: 'Magnification m = h’/h = -v/u ⇒ h’ = -(-37.5 / -25) × 4 = -6 cm.', hi: 'आवर्धन m = -v/u से h’ = -(-37.5 / -25) × 4 = -6 cm।' },
            ],
            finalAnswer: { en: 'Screen at 37.5 cm in front of mirror; Image is Real, Inverted, and Enlarged (6 cm).', hi: 'पर्दा दर्पण के सामने 37.5 cm पर; प्रतिबिंब वास्तविक, उल्टा तथा आवर्धित (6 cm) होगा।' },
            chapterRef: { en: 'Ch 9: Light — Reflection and Refraction', hi: 'अध्याय 9: प्रकाश' },
          },
          {
            qNo: 'Q8',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'Explain double circulation in human beings. Why is it necessary?',
              hi: 'मनुष्य में दोहरा परिसंचरण (Double Circulation) समझाइए। यह क्यों आवश्यक है?',
            },
            solutionSteps: [
              { en: 'Double Circulation: Blood passes through the human heart twice during one complete cycle — (1) Pulmonary circulation (heart → lungs → heart for oxygenation) and (2) Systemic circulation (heart → body organs → heart).', hi: 'दोहरा परिसंचरण: एक पूर्ण चक्र में रक्त हृदय से दो बार गुजरता है — (1) फुफ्फुसीय परिसंचरण (हृदय से फेफड़ों व वापस) और (2) दैहिक परिसंचरण (हृदय से शरीर के सभी अंगों व वापस)।' },
              { en: 'Necessity: The 4-chambered heart completely separates oxygenated and deoxygenated blood, ensuring high oxygen supply to meet the high energy demands of warm-blooded mammals.', hi: 'आवश्यकता: चार कक्षीय हृदय ऑक्सीजनित व विऑक्सीजनित रक्त को मिलने से रोकता है जिससे समतापी स्तनधारियों की उच्च ऊर्जा आवश्यकता पूरी होती है।' },
            ],
            finalAnswer: { en: 'Pulmonary + Systemic circulation prevents mixing of blood and maintains constant body temperature.', hi: 'ऑक्सीजनित व अशुद्ध रक्त अलग रहकर उच्च ऊर्जा एवं शरीर तापमान नियंत्रित करते हैं।' },
            chapterRef: { en: 'Ch 5: Life Processes', hi: 'अध्याय 5: जैव प्रक्रम' },
          },
        ],
      },
      {
        id: 'sec-d',
        title: { en: 'Section D — Long Answer Questions', hi: 'खंड द — दीर्घ उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 5 marks.', hi: 'प्रत्येक प्रश्न 5 अंक का है।' },
        questions: [
          {
            qNo: 'Q9',
            qType: 'la',
            marks: 5,
            question: {
              en: '(a) What is a homologous series? Write two characteristics. (b) Explain the cleansing action of soap with micelle formation.',
              hi: '(क) समजातीय श्रेढ़ी क्या है? दो विशेषताएँ लिखिए। (ख) मिसेल निर्माण द्वारा साबुन की सफ़ाई प्रक्रिया समझाइए।',
            },
            solutionSteps: [
              { en: '(a) A homologous series is a family of organic compounds having the same functional group where successive members differ by a -CH₂- unit (14 u mass).', hi: '(क) कार्बनिक यौगिकों की वह श्रेढ़ी जिसका क्रियात्मक समूह समान हो और क्रमागत सदस्यों में -CH₂- (14 u) का अंतर हो, समजातीय श्रेढ़ी कहलाती है।' },
              { en: 'Characteristics: Same general formula and similar chemical properties; gradual change in physical properties like boiling point.', hi: 'विशेषताएँ: समान सामान्य सूत्र व रासायनिक गुणधर्म, तथा भौतिक गुणों (क्वथनांक) में क्रमिक परिवर्तन।' },
              { en: '(b) Soap molecules have a hydrophilic ionic head (-COO⁻Na⁺) and a hydrophobic hydrocarbon tail. In water, tails trap oily dirt at the center while ionic heads face outward, forming spherical clusters called micelles.', hi: '(ख) साबुन के अणु का आयनिक सिरा जलरागी व हाइड्रोकार्बन पूँछ जलविरागी होती है। जल में पूँछ मैल/तेल को केंद्र में घेरकर गोलाकार मिसेल बनाती है जो पानी से धुलकर साफ हो जाता है।' },
            ],
            finalAnswer: { en: 'Homologous series differs by -CH₂-; Soap removes grease by trapping dirt inside spherical micelles.', hi: 'समजातीय श्रेढ़ी में -CH₂- का अंतर; साबुन मिसेल बनाकर तैलीय मैल साफ करता है।' },
            chapterRef: { en: 'Ch 4: Carbon and its Compounds', hi: 'अध्याय 4: कार्बन एवं उसके यौगिक' },
          },
        ],
      },
      {
        id: 'sec-e',
        title: { en: 'Section E — Case Study Question', hi: 'खंड इ — केस-स्टडी प्रश्न' },
        instruction: { en: 'Case-based competency question carrying 4 marks.', hi: 'केस-आधारित दक्षता प्रश्न (4 अंक)।' },
        questions: [
          {
            qNo: 'Q10',
            qType: 'case',
            marks: 4,
            question: {
              en: 'Three resistors R₁ = 5 Ω, R₂ = 10 Ω, and R₃ = 30 Ω are connected in parallel across a 12 V battery. Calculate: (i) Equivalent resistance of the circuit, (ii) Total current drawn from the battery, (iii) Current through the 10 Ω resistor.',
              hi: 'तीन प्रतिरोधक R₁ = 5 Ω, R₂ = 10 Ω तथा R₃ = 30 Ω को 12 V की बैटरी से पार्श्वक्रम (Parallel) में जोड़ा गया है। गणना कीजिए: (i) कुल तुल्य प्रतिरोध, (ii) परिपथ की कुल विद्युत धारा, (iii) 10 Ω प्रतिरोधक से प्रवाहित धारा।',
            },
            solutionSteps: [
              { en: '(i) 1/Rₚ = 1/5 + 1/10 + 1/30 = (6 + 3 + 1)/30 = 10/30 = 1/3 ⇒ Rₚ = 3 Ω.', hi: '(i) 1/Rₚ = 1/5 + 1/10 + 1/30 = 10/30 = 1/3 ⇒ Rₚ = 3 Ω।' },
              { en: '(ii) Total current I = V / Rₚ = 12 / 3 = 4 A.', hi: '(ii) कुल धारा I = V / Rₚ = 12 / 3 = 4 A।' },
              { en: '(iii) Current through 10 Ω: I₂ = V / R₂ = 12 / 10 = 1.2 A.', hi: '(iii) 10 Ω में धारा I₂ = 12 / 10 = 1.2 A।' },
            ],
            finalAnswer: { en: '(i) 3 Ω  (ii) 4 A  (iii) 1.2 A', hi: '(i) 3 Ω  (ii) 4 A  (iii) 1.2 A' },
            chapterRef: { en: 'Ch 11: Electricity', hi: 'अध्याय 11: विद्युत' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SCIENCE — SAMPLE PAPER 2
  // =========================================================================
  {
    id: 'sp-science-2',
    subjectId: 'science',
    paperNumber: 2,
    title: {
      en: 'Science — Sample Paper 2 (Heredity, Metals, Eye & Environment)',
      hi: 'विज्ञान — सैंपल पेपर 2 (आनुवंशिकता, धातु, मानव नेत्र व पर्यावरण)',
    },
    subtitle: {
      en: 'Competency MCQs, Mendel Cross, Eye Defects & Chemical Extraction',
      hi: 'दक्षता प्रश्न, मेंडल संकरण, दृष्टि दोष निवारण व धातु निष्कर्षण',
    },
    difficulty: 'High Scoring',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: STD_INSTRUCTIONS_80,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Multiple Choice Questions', hi: 'खंड अ — बहुविकल्पीय प्रश्न (MCQ)' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which metal is liquid at room temperature?',
              hi: 'कमरे के ताप पर कौन-सी धातु द्रव अवस्था में पाई जाती है?',
            },
            options: {
              en: ['Sodium', 'Mercury', 'Aluminium', 'Zinc'],
              hi: ['सोडियम', 'पारा (मरकरी)', 'एल्युमीनियम', 'जिंक'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Mercury (Hg) is the only metal that exists in liquid state at room temperature (melting point -38.8°C).', hi: 'पारा (Hg) एकमात्र धातु है जो सामान्य कमरे के ताप पर द्रव अवस्था में रहती है।' },
            ],
            finalAnswer: { en: '(B) Mercury (Hg)', hi: '(B) पारा (Hg)' },
            chapterRef: { en: 'Ch 3: Metals and Non-metals', hi: 'अध्याय 3: धातु एवं अधातु' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'The phenotypic ratio in the F₂ generation of a Mendelian monohybrid cross is:',
              hi: 'मेंडल के एकसंकर संकरण की F₂ पीढ़ी में लक्षणप्ररूप (Phenotypic) अनुपात होता है:',
            },
            options: {
              en: ['1 : 2 : 1', '3 : 1', '9 : 3 : 3 : 1', '2 : 1'],
              hi: ['1 : 2 : 1', '3 : 1', '9 : 3 : 3 : 1', '2 : 1'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Crossing Tt × Tt gives TT, Tt, Tt (3 Tall) and tt (1 Dwarf) ⇒ Phenotypic ratio 3 : 1.', hi: 'Tt × Tt से 3 लंबे (TT, Tt, Tt) तथा 1 बौना (tt) प्राप्त होता है ⇒ 3 : 1।' },
            ],
            finalAnswer: { en: '(B) 3 : 1', hi: '(B) 3 : 1' },
            chapterRef: { en: 'Ch 8: Heredity', hi: 'अध्याय 8: आनुवंशिकता' },
          },
          {
            qNo: 'Q3',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Myopia (near-sightedness) is corrected by using a spectacle lens of:',
              hi: 'निकट-दृष्टि दोष (मायोपिया) को किस लेंस के उपयोग से दूर किया जाता है?',
            },
            options: {
              en: ['Convex lens', 'Concave lens', 'Bifocal lens', 'Cylindrical lens'],
              hi: ['उत्तल लेंस', 'अवतल लेंस', 'द्वि-फोकसी लेंस', 'बेलनाकार लेंस'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'In myopia, the image forms in front of the retina. A diverging (concave) lens of suitable negative power shifts the image back onto the retina.', hi: 'निकट-दृष्टि दोष में प्रतिबिंब रेटिना से पहले बनता है। उचित क्षमता का अवतल (अपसारी) लेंस प्रतिबिंब को रेटिना पर पहुँचाता है।' },
            ],
            finalAnswer: { en: '(B) Concave lens', hi: '(B) अवतल लेंस' },
            chapterRef: { en: 'Ch 10: The Human Eye and the Colourful World', hi: 'अध्याय 10: मानव नेत्र तथा रंगबिरंगा संसार' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Very Short Answer Questions', hi: 'खंड ब — अति लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 2 marks.', hi: 'प्रत्येक प्रश्न 2 अंक का है।' },
        questions: [
          {
            qNo: 'Q4',
            qType: 'vsa',
            marks: 2,
            question: {
              en: 'What is the 10% Law of energy flow in an ecosystem? If producers have 10,000 J of energy, how much reaches secondary consumers?',
              hi: 'पारितंत्र में ऊर्जा प्रवाह का 10% नियम क्या है? यदि उत्पादकों के पास 10,000 J ऊर्जा हो, तो द्वितीयक उपभोक्ता तक कितनी ऊर्जा पहुँचेगी?',
            },
            solutionSteps: [
              { en: '10% Law (Lindeman): Only 10% of the energy at one trophic level is transferred to the next higher trophic level.', hi: '10% नियम: एक पोषी स्तर से अगले पोषी स्तर में केवल 10% ऊर्जा ही स्थानांतरित होती है।' },
              { en: 'Producers (10,000 J) → Primary Consumers (1,000 J) → Secondary Consumers (100 J).', hi: 'उत्पादक (10,000 J) → प्राथमिक उपभोक्ता (1,000 J) → द्वितीयक उपभोक्ता (100 J)।' },
            ],
            finalAnswer: { en: '100 J reaches secondary consumers.', hi: 'द्वितीयक उपभोक्ता को 100 J ऊर्जा प्राप्त होगी।' },
            chapterRef: { en: 'Ch 13: Our Environment', hi: 'अध्याय 13: हमारा पर्यावरण' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Short Answer Questions', hi: 'खंड स — लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 3 marks.', hi: 'प्रत्येक प्रश्न 3 अंक का है।' },
        questions: [
          {
            qNo: 'Q5',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'Differentiate between Roasting and Calcination with one chemical equation each.',
              hi: 'भर्जन (Roasting) और निस्तापन (Calcination) में अंतर एक-एक रासायनिक समीकरण सहित स्पष्ट कीजिए।',
            },
            solutionSteps: [
              { en: 'Roasting: Heating sulphide ores strongly in excess air to convert them into oxides. Example: 2ZnS + 3O₂ →(Heat) 2ZnO + 2SO₂.', hi: 'भर्जन: सल्फाइड अयस्क को वायु की अधिकता में अधिक ताप पर गर्म कर ऑक्साइड में बदलना। उदाहरण: 2ZnS + 3O₂ → 2ZnO + 2SO₂।' },
              { en: 'Calcination: Heating carbonate ores strongly in limited or absence of air. Example: ZnCO₃ →(Heat) ZnO + CO₂.', hi: 'निस्तापन: कार्बोनेट अयस्क को सीमित वायु में गर्म कर ऑक्साइड में बदलना। उदाहरण: ZnCO₃ → ZnO + CO₂।' },
            ],
            finalAnswer: { en: 'Roasting = Sulphide ore + Excess O₂; Calcination = Carbonate ore + Limited air.', hi: 'भर्जन = सल्फाइड अयस्क + अधिक वायु; निस्तापन = कार्बोनेट अयस्क + सीमित वायु।' },
            chapterRef: { en: 'Ch 3: Metals and Non-metals', hi: 'अध्याय 3: धातु एवं अधातु' },
          },
          {
            qNo: 'Q6',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'What is a reflex arc? Trace the pathway of a reflex action when a hand touches a hot object.',
              hi: 'प्रतिवर्ती चाप (Reflex Arc) क्या है? किसी गर्म वस्तु को छूने पर प्रतिवर्ती क्रिया का पथ लिखिए।',
            },
            solutionSteps: [
              { en: 'Reflex Arc: The neural pathway taken by nerve impulses during a quick, automatic reflex action controlled by the spinal cord.', hi: 'प्रतिवर्ती चाप: मेरुरज्जु द्वारा नियंत्रित तीव्र एवं अनैच्छिक प्रतिवर्ती क्रिया में तंत्रिका आवेगों का मार्ग।' },
              { en: 'Pathway: Stimulus (Heat) → Skin Receptors → Sensory Neuron → Spinal Cord (Relay Neuron) → Motor Neuron → Arm Muscle (Effector) → Hand withdraws.', hi: 'पथ: उद्दीपन (गर्मी) → त्वचा ग्राही → संवेदी तंत्रिका → मेरुरज्जु → प्रेरक तंत्रिका → भुजा की पेशी (कार्यकर) → हाथ पीछे हटना।' },
            ],
            finalAnswer: { en: 'Receptor → Sensory Neuron → Spinal Cord → Motor Neuron → Effector.', hi: 'ग्राही → संवेदी तंत्रिका → मेरुरज्जु → प्रेरक तंत्रिका → कार्यकर अंग।' },
            chapterRef: { en: 'Ch 6: Control and Coordination', hi: 'अध्याय 6: नियंत्रण एवं समन्वय' },
          },
        ],
      },
      {
        id: 'sec-d',
        title: { en: 'Section D — Long Answer Questions', hi: 'खंड द — दीर्घ उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 5 marks.', hi: 'प्रत्येक प्रश्न 5 अंक का है।' },
        questions: [
          {
            qNo: 'Q7',
            qType: 'la',
            marks: 5,
            question: {
              en: 'Describe the structure and functioning of a human nephron. How is urine formed and its volume regulated?',
              hi: 'मानव नेफ्रॉन (वृक्काणु) की संरचना तथा कार्यविधि का वर्णन कीजिए। मूत्र निर्माण एवं उसकी मात्रा का नियमन कैसे होता है?',
            },
            solutionSteps: [
              { en: 'Structure: Each nephron consists of a cup-shaped Bowman’s capsule containing a capillary cluster (Glomerulus), followed by a coiled tubule (PCT, Loop of Henle, DCT) opening into a collecting duct.', hi: 'संरचना: प्रत्येक नेफ्रॉन में कप के आकार का बोमन संपुट, केशिका गुच्छ (ग्लोमेरुलस) तथा कुंडलित नलिका होती है जो संग्राहक वाहिनी में खुलती है।' },
              { en: 'Filtration: Blood enters the glomerulus under high pressure; water, glucose, amino acids, salts, and urea filter into Bowman’s capsule.', hi: 'निस्यंदन: उच्च दाब पर रक्त से जल, ग्लूकोज़, अमीनो अम्ल, लवण और यूरिया बोमन संपुट में छनते हैं।' },
              { en: 'Selective Reabsorption: As filtrate flows along the tubule, useful substances (glucose, amino acids, required water) are selectively reabsorbed into surrounding capillaries. Remaining liquid (urea + excess water) forms urine.', hi: 'चयनात्मक पुनरावशोषण: नलिका में ग्लूकोज़, अमीनो अम्ल व आवश्यक जल पुनः रक्त में अवशोषित हो जाते हैं। शेष यूरियायुक्त द्रव मूत्र बनकर बाहर निकलता है।' },
            ],
            finalAnswer: { en: 'Ultrafiltration in Glomerulus + Selective Reabsorption in Tubule regulates urine volume.', hi: 'ग्लोमेरुलस में निस्यंदन तथा नलिका में चयनात्मक पुनरावशोषण से मूत्र निर्माण व नियमन होता है।' },
            chapterRef: { en: 'Ch 5: Life Processes', hi: 'अध्याय 5: जैव प्रक्रम' },
          },
        ],
      },
      {
        id: 'sec-e',
        title: { en: 'Section E — Case Study Question', hi: 'खंड इ — केस-स्टडी प्रश्न' },
        instruction: { en: 'Case-based competency question carrying 4 marks.', hi: 'केस-आधारित दक्षता प्रश्न (4 अंक)।' },
        questions: [
          {
            qNo: 'Q8',
            qType: 'case',
            marks: 4,
            question: {
              en: 'A student suffers from hypermetropia and cannot see objects closer than 1 m clearly, while the normal near point is 25 cm. (i) State two causes of this defect. (ii) Find the focal length and power of the corrective convex lens needed.',
              hi: 'एक विद्यार्थी दीर्घ-दृष्टि दोष (हाइपरमेट्रोपिया) से पीड़ित है और 1 m से निकट की वस्तुएँ स्पष्ट नहीं देख पाता (सामान्य निकट बिंदु 25 cm है)। (i) इस दोष के दो कारण लिखिए। (ii) निवारण हेतु आवश्यक उत्तल लेंस की फोकस दूरी एवं क्षमता ज्ञात कीजिए।',
            },
            solutionSteps: [
              { en: '(i) Causes: (1) Focal length of eye lens is too long. (2) Eyeball has become too small.', hi: '(i) कारण: (1) अभिनेत्र लेंस की फोकस दूरी का अत्यधिक हो जाना। (2) नेत्र गोलक का छोटा हो जाना।' },
              { en: '(ii) u = -25 cm, v = -100 cm. Lens formula: 1/f = 1/v - 1/u = -1/100 - (-1/25) = (-1 + 4)/100 = +3/100 ⇒ f = +33.33 cm = +1/3 m.', hi: '(ii) u = -25 cm, v = -100 cm। 1/f = -1/100 + 1/25 = +3/100 ⇒ f = +33.33 cm = +1/3 m।' },
              { en: 'Power P = 1 / f(m) = +3.0 D.', hi: 'क्षमता P = 1 / f(m) = +3.0 D।' },
            ],
            finalAnswer: { en: 'f = +33.33 cm; Convex lens of Power +3.0 D.', hi: 'f = +33.33 cm; +3.0 D क्षमता का उत्तल लेंस।' },
            chapterRef: { en: 'Ch 10: The Human Eye', hi: 'अध्याय 10: मानव नेत्र' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SOCIAL SCIENCE — SAMPLE PAPER 1
  // =========================================================================
  {
    id: 'sp-sst-1',
    subjectId: 'sst',
    paperNumber: 1,
    title: {
      en: 'Social Science — Sample Paper 1 (History, Geography, Civics & Eco)',
      hi: 'सामाजिक विज्ञान — सैंपल पेपर 1 (इतिहास, भूगोल, नागरिक शास्त्र व अर्थशास्त्र)',
    },
    subtitle: {
      en: 'Nationalism in India, Resources, Federalism, Sectors & Map Work',
      hi: 'भारत में राष्ट्रवाद, संसाधन, संघवाद, अर्थव्यवस्था के क्षेत्रक एवं मानचित्र कार्य',
    },
    difficulty: 'Board Level',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: STD_INSTRUCTIONS_80,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Multiple Choice Questions', hi: 'खंड अ — बहुविकल्पीय प्रश्न (MCQ)' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'In which Congress session was the demand for "Purna Swaraj" formalised in December 1929?',
              hi: 'दिसंबर 1929 के किस कांग्रेस अधिवेशन में "पूर्ण स्वराज" की माँग औपचारिक रूप से स्वीकार की गई थी?',
            },
            options: {
              en: ['Calcutta Session', 'Nagpur Session', 'Lahore Session', 'Madras Session'],
              hi: ['कलकत्ता अधिवेशन', 'नागपुर अधिवेशन', 'लाहौर अधिवेशन', 'मद्रास अधिवेशन'],
            },
            correctOptionIndex: 2,
            solutionSteps: [
              { en: 'Under the presidency of Jawaharlal Nehru in December 1929, the Lahore Congress demanded Purna Swaraj and declared 26 January 1930 as Independence Day.', hi: 'दिसंबर 1929 में पं. जवाहरलाल नेहरू की अध्यक्षता वाले लाहौर अधिवेशन में पूर्ण स्वराज का प्रस्ताव पारित हुआ।' },
            ],
            finalAnswer: { en: '(C) Lahore Session', hi: '(C) लाहौर अधिवेशन' },
            chapterRef: { en: 'History: Nationalism in India', hi: 'इतिहास: भारत में राष्ट्रवाद' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Black soil (Regur soil) is ideal for growing which of the following crops?',
              hi: 'काली मृदा (रेगर मृदा) निम्नलिखित में से किस फसल के लिए सर्वाधिक उपयुक्त है?',
            },
            options: {
              en: ['Tea', 'Cotton', 'Jute', 'Wheat'],
              hi: ['चाय', 'कपास', 'जूट', 'गेहूँ'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Black soil is rich in clay with high moisture retention capacity and is famously called Black Cotton Soil across the Deccan Trap.', hi: 'काली मृदा में नमी धारण करने की उच्च क्षमता होती है, अतः इसे काली कपास मृदा भी कहते हैं।' },
            ],
            finalAnswer: { en: '(B) Cotton', hi: '(B) कपास' },
            chapterRef: { en: 'Geography: Resources & Development', hi: 'भूगोल: संसाधन एवं विकास' },
          },
          {
            qNo: 'Q3',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which sector has emerged as the largest producing sector in India’s GDP?',
              hi: 'भारत के सकल घरेलू उत्पाद (GDP) में कौन-सा क्षेत्रक सबसे बड़ा उत्पादक क्षेत्रक बनकर उभरा है?',
            },
            options: {
              en: ['Primary Sector', 'Secondary Sector', 'Tertiary (Service) Sector', 'Mining Sector'],
              hi: ['प्राथमिक क्षेत्रक', 'द्वितीयक क्षेत्रक', 'तृतीयक (सेवा) क्षेत्रक', 'खनन क्षेत्रक'],
            },
            correctOptionIndex: 2,
            solutionSteps: [
              { en: 'Expansion of banking, transport, IT, healthcare, and education has made the Tertiary sector the top contributor to India’s GDP.', hi: 'बैंकिंग, परिवहन, आईटी, शिक्षा और स्वास्थ्य सेवाओं के विस्तार से तृतीयक क्षेत्रक GDP का सबसे बड़ा योगदानकर्ता बन गया है।' },
            ],
            finalAnswer: { en: '(C) Tertiary (Service) Sector', hi: '(C) तृतीयक (सेवा) क्षेत्रक' },
            chapterRef: { en: 'Economics: Sectors of the Indian Economy', hi: 'अर्थशास्त्र: भारतीय अर्थव्यवस्था के क्षेत्रक' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Very Short Answer Questions', hi: 'खंड ब — अति लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 2 marks.', hi: 'प्रत्येक प्रश्न 2 अंक का है।' },
        questions: [
          {
            qNo: 'Q4',
            qType: 'vsa',
            marks: 2,
            question: {
              en: 'Why is power sharing desirable in a democracy? Give one prudential and one moral reason.',
              hi: 'लोकतंत्र में सत्ता की साझेदारी क्यों आवश्यक है? एक युक्तिपरक तथा एक नैतिक कारण बताइए।',
            },
            solutionSteps: [
              { en: 'Prudential Reason: Reduces the possibility of conflict between social groups and ensures political stability.', hi: 'युक्तिपरक कारण: विभिन्न सामाजिक समूहों के बीच टकराव की संभावना कम करती है और राजनीतिक स्थिरता सुनिश्चित करती है।' },
              { en: 'Moral Reason: Power sharing is the very spirit of democracy because citizens have a right to be consulted on how they are governed.', hi: 'नैतिक कारण: सत्ता की साझेदारी लोकतंत्र की आत्मा है क्योंकि नागरिकों को शासन में भागीदारी का अधिकार है।' },
            ],
            finalAnswer: { en: 'Reduces social conflict (prudential) & upholds democratic spirit (moral).', hi: 'सामाजिक टकराव रोकती है (युक्तिपरक) और लोकतंत्र की आत्मा है (नैतिक)।' },
            chapterRef: { en: 'Civics: Power Sharing', hi: 'नागरिक शास्त्र: सत्ता की साझेदारी' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Short Answer Questions', hi: 'खंड स — लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 3 marks.', hi: 'प्रत्येक प्रश्न 3 अंक का है।' },
        questions: [
          {
            qNo: 'Q5',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'Explain the three-fold distribution of legislative powers between the Union Government and State Governments in India.',
              hi: 'भारत में केंद्र सरकार और राज्य सरकारों के बीच विधायी शक्तियों के त्रि-स्तरीय विभाजन को समझाइए।',
            },
            solutionSteps: [
              { en: '1. Union List: Subjects of national importance (Defence, Foreign Affairs, Banking, Currency) — only Parliament makes laws.', hi: '1. संघ सूची: राष्ट्रीय महत्व के विषय (प्रतिरक्षा, विदेश मामले, बैंकिंग, मुद्रा) — केवल केंद्र सरकार कानून बनाती है।' },
              { en: '2. State List: Subjects of state/local importance (Police, Trade, Agriculture, Irrigation) — State Legislatures make laws.', hi: '2. राज्य सूची: राज्य व स्थानीय महत्व के विषय (पुलिस, कृषि, सिंचाई, व्यापार) — राज्य सरकारें कानून बनाती हैं।' },
              { en: '3. Concurrent List: Common interest subjects (Education, Forests, Marriage) — both can legislate; Union law prevails in conflict.', hi: '3. समवर्ती सूची: साझा विषय (शिक्षा, वन, विवाह) — दोनों कानून बना सकते हैं; टकराव पर केंद्र का कानून मान्य होता है।' },
            ],
            finalAnswer: { en: 'Union List, State List, and Concurrent List under the 7th Schedule.', hi: 'संघ सूची, राज्य सूची तथा समवर्ती सूची।' },
            chapterRef: { en: 'Civics: Federalism', hi: 'नागरिक शास्त्र: संघवाद' },
          },
        ],
      },
      {
        id: 'sec-d',
        title: { en: 'Section D — Long Answer Questions', hi: 'खंड द — दीर्घ उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 5 marks.', hi: 'प्रत्येक प्रश्न 5 अंक का है।' },
        questions: [
          {
            qNo: 'Q6',
            qType: 'la',
            marks: 5,
            question: {
              en: 'Describe the significance of the Salt March (Dandi March, 1930) as an effective symbol of resistance against British colonialism.',
              hi: 'ब्रिटिश उपनिवेशवाद के विरुद्ध प्रतिरोध के प्रभावी प्रतीक के रूप में नमक यात्रा (दांडी मार्च, 1930) के महत्व का वर्णन कीजिए।',
            },
            solutionSteps: [
              { en: '1. Unifying Symbol: Salt was consumed by both rich and poor alike, making the British salt tax a deeply unjust burden that united all classes.', hi: '1. एकता का प्रतीक: नमक अमीर-गरीब सभी के भोजन का अनिवार्य अंग था, अतः नमक कर के विरुद्ध सभी वर्ग एकजुट हुए।' },
              { en: '2. The 240-Mile March: On 12 March 1930, Mahatma Gandhi marched with 78 trusted volunteers from Sabarmati Ashram to Dandi in 24 days.', hi: '2. 240 मील की पदयात्रा: 12 मार्च 1930 को गांधीजी ने 78 स्वयंसेवकों के साथ साबरमती आश्रम से दांडी तक 24 दिनों में यात्रा की।' },
              { en: '3. Launch of Civil Disobedience: On 6 April 1930, Gandhi boiled seawater to make salt, breaking the colonial law peacefully.', hi: '3. सविनय अवज्ञा का आरंभ: 6 अप्रैल 1930 को समुद्र के पानी से नमक बनाकर शांतिपूर्वक कानून तोड़ा गया।' },
              { en: '4. Mass Participation: Thousands broke salt laws, boycotted foreign cloth, picketed liquor shops, and women participated in huge numbers for the first time.', hi: '4. व्यापक जनभागीदारी: विदेशी कपड़ों का बहिष्कार हुआ और पहली बार महिलाओं ने बड़ी संख्या में राष्ट्रीय आंदोलन में भाग लिया।' },
            ],
            finalAnswer: { en: 'Dandi March (12 Mar – 6 Apr 1930) launched nationwide Civil Disobedience across classes and genders.', hi: 'दांडी मार्च (12 मार्च – 6 अप्रैल 1930) ने देशव्यापी सविनय अवज्ञा आंदोलन को जन-आंदोलन बनाया।' },
            chapterRef: { en: 'History: Nationalism in India', hi: 'इतिहास: भारत में राष्ट्रवाद' },
          },
        ],
      },
      {
        id: 'sec-e',
        title: { en: 'Section E — Map Skill Based Question', hi: 'खंड इ — मानचित्र आधारित प्रश्न' },
        instruction: { en: 'Identify and locate the following places on the outline map of India (5 Marks).', hi: 'भारत के मानचित्र पर निम्नलिखित स्थानों की पहचान कीजिए (5 अंक)।' },
        questions: [
          {
            qNo: 'Q7',
            qType: 'case',
            marks: 5,
            question: {
              en: 'Identify the states/locations for: (A) Jallianwala Bagh incident (1919), (B) Champaran Indigo Satyagraha (1917), (C) Bhakra Nangal Dam, (D) Hirakud Dam, (E) Mumbai High Offshore Oilfield.',
              hi: 'निम्नलिखित स्थानों के राज्य एवं पहचान लिखिए: (A) जलियाँवाला बाग हत्याकांड (1919), (B) चंपारण नील सत्याग्रह (1917), (C) भाखड़ा नांगल बाँध, (D) हीराकुंड बाँध, (E) मुंबई हाई तेल क्षेत्र।',
            },
            solutionSteps: [
              { en: '(A) Amritsar, Punjab — 13 April 1919 Jallianwala Bagh massacre.', hi: '(A) अमृतसर, पंजाब — 13 अप्रैल 1919 जलियाँवाला बाग।' },
              { en: '(B) Champaran, Bihar — Gandhi’s first Satyagraha for indigo peasants (1917).', hi: '(B) चंपारण, बिहार — 1917 नील किसानों के लिए पहला सत्याग्रह।' },
              { en: '(C) Sutlej River, Himachal Pradesh / Punjab border — Bhakra Nangal Dam.', hi: '(C) सतलुज नदी, हिमाचल प्रदेश / पंजाब सीमा — भाखड़ा नांगल बाँध।' },
              { en: '(D) Mahanadi River, Odisha — Hirakud Dam.', hi: '(D) महानदी, ओडिशा — हीराकुंड बाँध।' },
              { en: '(E) Arabian Sea off Maharashtra coast — Mumbai High.', hi: '(E) महाराष्ट्र तट के निकट अरब सागर — मुंबई हाई।' },
            ],
            finalAnswer: { en: 'Amritsar (PB), Champaran (BR), Sutlej (HP/PB), Mahanadi (OD), Arabian Sea (MH).', hi: 'अमृतसर (पंजाब), चंपारण (बिहार), सतलुज (हिमाचल/पंजाब), महानदी (ओडिशा), अरब सागर (महाराष्ट्र)।' },
            chapterRef: { en: 'Board Map Work (History & Geography)', hi: 'बोर्ड मानचित्र कार्य' },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SOCIAL SCIENCE — SAMPLE PAPER 2
  // =========================================================================
  {
    id: 'sp-sst-2',
    subjectId: 'sst',
    paperNumber: 2,
    title: {
      en: 'Social Science — Sample Paper 2 (Europe, Agriculture, Parties & Money)',
      hi: 'सामाजिक विज्ञान — सैंपल पेपर 2 (यूरोप, कृषि, राजनीतिक दल व मुद्रा)',
    },
    subtitle: {
      en: 'Unification of Germany/Italy, Cropping Seasons, SHGs & RBI Role',
      hi: 'जर्मनी-इटली एकीकरण, फसल ऋतुएँ, स्वयं सहायता समूह एवं आरबीआई की भूमिका',
    },
    difficulty: 'High Scoring',
    durationMinutes: 180,
    maxMarks: 80,
    generalInstructions: STD_INSTRUCTIONS_80,
    sections: [
      {
        id: 'sec-a',
        title: { en: 'Section A — Multiple Choice Questions', hi: 'खंड अ — बहुविकल्पीय प्रश्न (MCQ)' },
        instruction: { en: 'Each question carries 1 mark.', hi: 'प्रत्येक प्रश्न 1 अंक का है।' },
        questions: [
          {
            qNo: 'Q1',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Who was the chief architect of the unification of Germany?',
              hi: 'जर्मनी के एकीकरण का मुख्य शिल्पकार (जनक) किसे माना जाता है?',
            },
            options: {
              en: ['Giuseppe Mazzini', 'Otto von Bismarck', 'Count Cavour', 'Napoleon Bonaparte'],
              hi: ['ज्यूसेपे मेत्सिनी', 'ऑटो वॉन बिस्मार्क', 'काउंट कावूर', 'नेपोलियन बोनापार्ट'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Prussian Chief Minister Otto von Bismarck unified Germany in 1871 through his "Blood and Iron" policy and three wars over 7 years.', hi: 'प्रशा के मुख्यमंत्री ऑटो वॉन बिस्मार्क ने ‘रक्त और लौह’ नीति व तीन युद्धों द्वारा 1871 में जर्मनी का एकीकरण किया।' },
            ],
            finalAnswer: { en: '(B) Otto von Bismarck', hi: '(B) ऑटो वॉन बिस्मार्क' },
            chapterRef: { en: 'History: Nationalism in Europe', hi: 'इतिहास: यूरोप में राष्ट्रवाद का उदय' },
          },
          {
            qNo: 'Q2',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which of the following is a Rabi crop in India?',
              hi: 'निम्नलिखित में से कौन-सी भारत की रबी फसल है?',
            },
            options: {
              en: ['Rice (Paddy)', 'Wheat', 'Cotton', 'Jute'],
              hi: ['धान (चावल)', 'गेहूँ', 'कपास', 'जूट'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'Rabi crops (Wheat, Barley, Peas, Gram, Mustard) are sown in winter (Oct–Dec) and harvested in summer (Apr–Jun).', hi: 'रबी फसलें (गेहूँ, जौ, मटर, चना, सरसों) शीत ऋतु में बोई जाती हैं और ग्रीष्म ऋतु में काटी जाती हैं।' },
            ],
            finalAnswer: { en: '(B) Wheat', hi: '(B) गेहूँ' },
            chapterRef: { en: 'Geography: Agriculture', hi: 'भूगोल: कृषि' },
          },
          {
            qNo: 'Q3',
            qType: 'mcq',
            marks: 1,
            question: {
              en: 'Which institution supervises the functioning of formal sources of loans in India?',
              hi: 'भारत में ऋण के औपचारिक स्रोतों की कार्यप्रणाली पर कौन-सी संस्था नज़र रखती है?',
            },
            options: {
              en: ['State Bank of India', 'Reserve Bank of India (RBI)', 'NABARD', 'NITI Aayog'],
              hi: ['भारतीय स्टेट बैंक', 'भारतीय रिज़र्व बैंक (RBI)', 'नाबार्ड', 'नीति आयोग'],
            },
            correctOptionIndex: 1,
            solutionSteps: [
              { en: 'RBI monitors banks’ minimum cash balance, ensures loans go not just to profit-making businesses but also to small cultivators and small-scale industries.', hi: 'RBI बैंकों के नकद कोष तथा ऋण वितरण की निगरानी करता है ताकि छोटे किसानों व लघु उद्योगों को भी सस्ता ऋण मिले।' },
            ],
            finalAnswer: { en: '(B) Reserve Bank of India (RBI)', hi: '(B) भारतीय रिज़र्व बैंक (RBI)' },
            chapterRef: { en: 'Economics: Money and Credit', hi: 'अर्थशास्त्र: मुद्रा और साख' },
          },
        ],
      },
      {
        id: 'sec-b',
        title: { en: 'Section B — Very Short Answer Questions', hi: 'खंड ब — अति लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 2 marks.', hi: 'प्रत्येक प्रश्न 2 अंक का है।' },
        questions: [
          {
            qNo: 'Q4',
            qType: 'vsa',
            marks: 2,
            question: {
              en: 'What is meant by "Double Coincidence of Wants"? How does money solve this problem?',
              hi: '"आवश्यकताओं का दोहरा संयोग" क्या है? मुद्रा इस समस्या को कैसे हल करती है?',
            },
            solutionSteps: [
              { en: 'In a barter system, both buyer and seller must agree to sell and buy each other’s exact commodities — this is double coincidence of wants.', hi: 'वस्तु विनिमय प्रणाली में दोनों पक्षों को एक-दूसरे की वस्तु खरीदने-बेचने के लिए सहमत होना पड़ता है — इसे आवश्यकताओं का दोहरा संयोग कहते हैं।' },
              { en: 'Money acts as a common medium of exchange, eliminating the need for double coincidence of wants.', hi: 'मुद्रा विनिमय का सर्वमान्य माध्यम बनकर इस कठिनाई को पूरी तरह समाप्त कर देती है।' },
            ],
            finalAnswer: { en: 'Money eliminates barter’s double coincidence of wants by acting as a universal medium of exchange.', hi: 'मुद्रा विनिमय का माध्यम बनकर दोहरे संयोग की आवश्यकता समाप्त करती है।' },
            chapterRef: { en: 'Economics: Money and Credit', hi: 'अर्थशास्त्र: मुद्रा और साख' },
          },
        ],
      },
      {
        id: 'sec-c',
        title: { en: 'Section C — Short Answer Questions', hi: 'खंड स — लघु उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 3 marks.', hi: 'प्रत्येक प्रश्न 3 अंक का है।' },
        questions: [
          {
            qNo: 'Q5',
            qType: 'sa',
            marks: 3,
            question: {
              en: 'Explain any three functions of political parties in a democracy.',
              hi: 'लोकतंत्र में राजनीतिक दलों के किन्हीं तीन कार्यों की व्याख्या कीजिए।',
            },
            solutionSteps: [
              { en: '1. Contest Elections: Parties put up candidates and present policies to voters.', hi: '1. चुनाव लड़ना: दल उम्मीदवार खड़ा करते हैं और नीतियाँ जनता के सामने रखते हैं।' },
              { en: '2. Form and Run Government: The majority party recruits leaders and runs administration.', hi: '2. सरकार बनाना व चलाना: बहुमत प्राप्त दल सरकार बनाकर शासन चलाता है।' },
              { en: '3. Role of Opposition: Losing parties voice different views and criticise government failures, keeping democracy accountable.', hi: '3. विपक्ष की भूमिका: हारे हुए दल सरकार की नीतियों की आलोचना कर लोकतंत्र को उत्तरदायी बनाते हैं।' },
            ],
            finalAnswer: { en: 'Contesting elections, forming government, and acting as accountable opposition.', hi: 'चुनाव लड़ना, सरकार चलाना तथा सशक्त विपक्ष की भूमिका निभाना।' },
            chapterRef: { en: 'Civics: Political Parties', hi: 'नागरिक शास्त्र: राजनीतिक दल' },
          },
        ],
      },
      {
        id: 'sec-d',
        title: { en: 'Section D — Long Answer Questions', hi: 'खंड द — दीर्घ उत्तरीय प्रश्न' },
        instruction: { en: 'Each question carries 5 marks.', hi: 'प्रत्येक प्रश्न 5 अंक का है।' },
        questions: [
          {
            qNo: 'Q6',
            qType: 'la',
            marks: 5,
            question: {
              en: 'What are Self-Help Groups (SHGs)? Explain how they help rural poor borrowers overcome the problem of lack of collateral.',
              hi: 'स्वयं सहायता समूह (SHGs) क्या हैं? समझाइए कि ये ग्रामीण गरीबों को ऋणाधार (Collateral) की कमी की समस्या से उबरने में कैसे मदद करते हैं।',
            },
            solutionSteps: [
              { en: '1. Structure: A typical SHG has 15–20 rural members (usually women) who meet regularly and pool small savings (₹25–₹100/month).', hi: '1. संरचना: एक SHG में 15–20 ग्रामीण सदस्य (प्रायः महिलाएँ) नियमित बचत एकत्र करते हैं।' },
              { en: '2. Small Internal Loans: Members can take small loans from the group at lower interest rates than moneylenders.', hi: '2. सस्ते आंतरिक ऋण: सदस्य साहूकारों की तुलना में बहुत कम ब्याज पर समूह से ऋण ले सकते हैं।' },
              { en: '3. Collateral-Free Bank Loans: After 1–2 years of regular saving, the SHG becomes eligible for formal bank loans sanctioned in the group’s name without individual collateral.', hi: '3. बिना ऋणाधार बैंक ऋण: नियमित बचत के 1–2 वर्ष बाद बैंक समूह के नाम पर बिना व्यक्तिगत गिरवी के ऋण प्रदान करते हैं।' },
              { en: '4. Social Empowerment: SHGs also serve as platforms to discuss health, nutrition, and domestic violence, empowering rural women.', hi: '4. सामाजिक सशक्तिकरण: ये समूह ग्रामीण महिलाओं को आत्मनिर्भर बनाते हैं और सामाजिक विषयों पर चर्चा का मंच देते हैं।' },
            ],
            finalAnswer: { en: 'SHGs pool savings, provide low-interest credit, and unlock collateral-free bank loans.', hi: 'SHG सामूहिक बचत द्वारा बिना ऋणाधार सस्ता बैंक ऋण व महिला सशक्तिकरण संभव बनाते हैं।' },
            chapterRef: { en: 'Economics: Money and Credit', hi: 'अर्थशास्त्र: मुद्रा और साख' },
          },
        ],
      },
      {
        id: 'sec-e',
        title: { en: 'Section E — Case Study Question', hi: 'खंड इ — केस-स्टडी प्रश्न' },
        instruction: { en: 'Read the context and answer the sub-questions (4 Marks).', hi: 'संदर्भ पढ़कर उप-प्रश्नों के उत्तर दीजिए (4 अंक)।' },
        questions: [
          {
            qNo: 'Q7',
            qType: 'case',
            marks: 4,
            question: {
              en: 'In 1848, Frédéric Sorrieu painted four prints visualising "Democratic and Social Republics". (i) What did the broken remains on the foreground symbolise? (ii) What is meant by a Nation-State?',
              hi: '1848 में फ्रेडरिक सॉरियू ने ‘जनतांत्रिक और सामाजिक गणतंत्रों’ के चार चित्र बनाए। (i) चित्र के अग्रभाग में बिखरे हुए अवशेष किसके प्रतीक थे? (ii) राष्ट्र-राज्य (Nation-State) से क्या तात्पर्य है?',
            },
            solutionSteps: [
              { en: '(i) The shattered symbols in the foreground represented the end of absolutist monarchies and feudal institutions.', hi: '(i) भूमि पर बिखरे अवशेष निरंकुश राजशाही और सामंती संस्थानों के ध्वस्त होने के प्रतीक थे।' },
              { en: '(ii) A Nation-State is a sovereign state where the majority of citizens — not only its rulers — develop a sense of common identity, shared history, and democratic unity.', hi: '(ii) राष्ट्र-राज्य वह संप्रभु राज्य है जिसमें अधिकांश नागरिकों में साझा पहचान, इतिहास और लोकतांत्रिक एकता की भावना विकसित होती है।' },
            ],
            finalAnswer: { en: '(i) Fall of absolutist monarchies; (ii) Shared identity & sovereignty among citizens.', hi: '(i) निरंकुश संस्थानों का अंत; (ii) नागरिकों की साझा पहचान व संप्रभुता।' },
            chapterRef: { en: 'History: Nationalism in Europe', hi: 'इतिहास: यूरोप में राष्ट्रवाद' },
          },
        ],
      },
    ],
  },
];
