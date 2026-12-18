import { Chapter } from '../types';
import { MATH_GEOMETRY_IMAGE } from './boardsAndSubjects';

const ALL_BOARDS: ('cbse' | 'up' | 'bihar' | 'mp' | 'rbse' | 'maharashtra')[] = [
  'cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra',
];

export const MATH_CHAPTERS: Chapter[] = [
  {
    id: 'math-ch1',
    subjectId: 'math',
    branch: { en: 'Number Systems', hi: 'संख्या पद्धति' },
    chapterNumber: 1,
    title: { en: 'Real Numbers', hi: 'वास्तविक संख्याएँ' },
    boards: ALL_BOARDS,
    boardSpecificNote: {
      en: 'NCERT rationalized syllabus focuses on Fundamental Theorem of Arithmetic and Irrationality proofs (Ex 1.1 & 1.2). Bihar & UP Boards also ask HCF/LCM word problems.',
      hi: 'एनसीईआरटी के नवीनतम पाठ्यक्रम में अंकगणित की आधारभूत प्रमेय एवं अपरिमेयता सिद्ध करना (प्रश्नावली 1.1 व 1.2) मुख्य हैं।',
    },
    estimatedMinutes: 35,
    summary: {
      en: 'Every composite number can be uniquely factorized into prime numbers regardless of order. This theorem unlocks HCF, LCM relationships, and proof by contradiction for irrational numbers like √2, √3, and 3 + 2√5.',
      hi: 'प्रत्येक भाज्य संख्या को अभाज्य संख्याओं के एक अद्वितीय गुणनफल के रूप में व्यक्त किया जा सकता है। इस प्रमेय से HCF, LCM संबंध तथा √2, √3 जैसी संख्याओं की अपरिमेयता सिद्ध की जाती है।',
    },
    detailedNotes: [
      {
        heading: { en: 'Fundamental Theorem of Arithmetic', hi: 'अंकगणित की आधारभूत प्रमेय' },
        body: {
          en: 'Every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur.',
          hi: 'प्रत्येक भाज्य संख्या को अभाज्य संख्याओं के गुणनफल के रूप में गुणनखंडित किया जा सकता है, तथा अभाज्य गुणनखंडों के क्रम को छोड़कर यह गुणनखंडन अद्वितीय होता है।',
        },
        keyPoints: [
          { en: 'For two positive integers a and b: HCF(a, b) × LCM(a, b) = a × b.', hi: 'दो धनात्मक पूर्णांकों a और b के लिए: HCF(a, b) × LCM(a, b) = a × b।' },
          { en: 'HCF = product of smallest power of each common prime factor.', hi: 'HCF = प्रत्येक उभयनिष्ठ अभाज्य गुणनखंड की सबसे छोटी घात का गुणनफल।' },
          { en: 'LCM = product of greatest power of each prime factor involved.', hi: 'LCM = संख्याओं में संबद्ध प्रत्येक अभाज्य गुणनखंड की सबसे बड़ी घात का गुणनफल।' },
          { en: 'For a number n^k to end with digit 0, its prime factorization must contain both 2 and 5.', hi: 'किसी संख्या का शून्य (0) पर समाप्त होने के लिए उसके अभाज्य गुणनखंड में 2 और 5 दोनों होना आवश्यक है।' },
        ],
      },
      {
        heading: { en: 'Revisiting Irrational Numbers (Proof by Contradiction)', hi: 'अपरिमेय संख्याओं का पुनर्भ्रमण (विरोधाभास विधि)' },
        body: {
          en: 'If a prime number p divides a², then p also divides a (where a is a positive integer). Using this theorem, we assume √p is rational (a/b in co-prime form) and derive a contradiction showing both a and b share p as a common factor.',
          hi: 'यदि कोई अभाज्य संख्या p, a² को विभाजित करती है, तो p, a को भी विभाजित करेगी। इसी प्रमेय से हम √p को परिमेय मानकर विरोधाभास प्राप्त करते हैं और सिद्ध करते हैं कि √p अपरिमेय है।',
        },
        keyPoints: [
          { en: 'Sum or difference of a rational and irrational number is always irrational.', hi: 'एक परिमेय और एक अपरिमेय संख्या का योग या अंतर सदैव अपरिमेय होता है।' },
          { en: 'Product or quotient of a non-zero rational with an irrational is always irrational.', hi: 'एक शून्येतर परिमेय और अपरिमेय संख्या का गुणनफल या भागफल सदैव अपरिमेय होता है।' },
        ],
      },
    ],
    mindMap: [
      {
        heading: { en: 'Prime Factorization', hi: 'अभाज्य गुणनखंडन' },
        color: 'blue',
        points: [
          { en: 'Unique prime product for composites', hi: 'भाज्य संख्याओं का अद्वितीय गुणनखंड' },
          { en: 'Factor Tree method', hi: 'गुणनखंड वृक्ष विधि' },
        ],
      },
      {
        heading: { en: 'HCF & LCM Link', hi: 'HCF व LCM संबंध' },
        color: 'green',
        points: [
          { en: 'HCF × LCM = a × b (2 numbers)', hi: 'HCF × LCM = a × b (दो संख्याएँ)' },
          { en: 'Does NOT hold directly for 3 numbers', hi: 'तीन संख्याओं पर सीधे लागू नहीं होता' },
        ],
      },
      {
        heading: { en: 'Irrational Proofs', hi: 'अपरिमेयता प्रमाण' },
        color: 'purple',
        points: [
          { en: 'Assume rational = p/q (co-prime)', hi: 'परिमेय = p/q (सह-अभाज्य) मानें' },
          { en: 'Show common factor contradiction', hi: 'उभयनिष्ठ गुणनखंड का विरोधाभास दिखाएँ' },
        ],
      },
    ],
    definitions: [
      {
        term: { en: 'Co-prime Numbers', hi: 'सह-अभाज्य संख्याएँ' },
        meaning: { en: 'Two integers whose Highest Common Factor (HCF) is exactly 1, e.g., (8, 15).', hi: 'वे दो पूर्णांक जिनका महत्तम समापवर्तक (HCF) केवल 1 होता है, जैसे (8, 15)।' },
      },
      {
        term: { en: 'Composite Number', hi: 'भाज्य संख्या' },
        meaning: { en: 'A positive integer greater than 1 having at least one divisor other than 1 and itself.', hi: '1 से बड़ी ऐसी धनात्मक पूर्णांक संख्या जिसके 1 और स्वयं के अतिरिक्त कम से कम एक और गुणनखंड हों।' },
      },
    ],
    formulas: [
      { label: { en: 'HCF–LCM Relation', hi: 'HCF–LCM संबंध' }, expression: 'HCF(a, b) × LCM(a, b) = a × b' },
      { label: { en: 'Divisibility Theorem', hi: 'विभाज्यता प्रमेय' }, expression: 'p | a²  ⇒  p | a  (for prime p)' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 1.1 Q4',
        problem: {
          en: 'Given that HCF(306, 657) = 9, find LCM(306, 657).',
          hi: 'दिया है कि HCF(306, 657) = 9 है, तो LCM(306, 657) ज्ञात कीजिए।',
        },
        steps: [
          { en: 'Step 1: Recall formula: HCF(a, b) × LCM(a, b) = a × b.', hi: 'चरण 1: सूत्र का प्रयोग करें: HCF(a, b) × LCM(a, b) = a × b।' },
          { en: 'Step 2: Substitute a = 306, b = 657, HCF = 9 → 9 × LCM = 306 × 657.', hi: 'चरण 2: मान रखें: 9 × LCM = 306 × 657।' },
          { en: 'Step 3: LCM = (306 × 657) / 9 = 34 × 657 = 22,338.', hi: 'चरण 3: LCM = (306 × 657) / 9 = 34 × 657 = 22,338।' },
        ],
        finalAnswer: { en: 'LCM(306, 657) = 22,338', hi: 'LCM(306, 657) = 22,338' },
      },
      {
        exerciseRef: 'NCERT Ex 1.2 Q2 (Theorem Proof)',
        problem: {
          en: 'Prove that 3 + 2√5 is irrational.',
          hi: 'सिद्ध कीजिए कि 3 + 2√5 एक अपरिमेय संख्या है।',
        },
        steps: [
          { en: 'Step 1: Assume to the contrary that 3 + 2√5 is rational. Then 3 + 2√5 = a/b where a, b are co-prime integers and b ≠ 0.', hi: 'चरण 1: इसके विपरीत मान लें कि 3 + 2√5 एक परिमेय संख्या है। अतः 3 + 2√5 = a/b जहाँ a, b सह-अभाज्य पूर्णांक हैं और b ≠ 0।' },
          { en: 'Step 2: Rearrange: 2√5 = (a/b) − 3 = (a − 3b)/b.', hi: 'चरण 2: पुनर्व्यवस्थित करने पर: 2√5 = (a/b) − 3 = (a − 3b)/b।' },
          { en: 'Step 3: Divide by 2: √5 = (a − 3b) / (2b). Since a and b are integers, (a − 3b)/(2b) is rational.', hi: 'चरण 3: 2 से भाग देने पर: √5 = (a − 3b)/(2b)। चूँकि a और b पूर्णांक हैं, इसलिए दायाँ पक्ष परिमेय है।' },
          { en: 'Step 4: This implies √5 is rational, which contradicts the known fact that √5 is irrational.', hi: 'चरण 4: इससे √5 परिमेय सिद्ध होता है, जो इस तथ्य का विरोधाभास है कि √5 अपरिमेय है।' },
        ],
        finalAnswer: { en: 'Hence, our assumption was wrong and 3 + 2√5 is irrational.', hi: 'अतः हमारी कल्पना गलत थी और 3 + 2√5 एक अपरिमेय संख्या है।' },
      },
    ],
    questions: [
      {
        id: 'm1-q1',
        qType: 'mcq',
        question: { en: 'The HCF of 96 and 404 by prime factorisation is:', hi: 'अभाज्य गुणनखंडन विधि द्वारा 96 और 404 का HCF है:' },
        options: { en: ['2', '4', '8', '12'], hi: ['2', '4', '8', '12'] },
        correctIndex: 1,
        answer: { en: '4', hi: '4' },
        explanation: { en: '96 = 2⁵ × 3 and 404 = 2² × 101. Common prime with smallest power is 2² = 4.', hi: '96 = 2⁵ × 3 और 404 = 2² × 101। उभयनिष्ठ अभाज्य गुणनखंड की न्यूनतम घात 2² = 4 है।' },
        marks: 1,
        boardTag: 'CBSE / UP / Bihar PYQ',
        isImportant: true,
        isPYQ: true,
      },
      {
        id: 'm1-q2',
        qType: 'fill',
        question: { en: 'The product of the smallest prime number and the smallest composite number is ______.', hi: 'सबसे छोटी अभाज्य संख्या और सबसे छोटी भाज्य संख्या का गुणनफल ______ होता है।' },
        answer: { en: '8 (Smallest prime = 2, smallest composite = 4; 2 × 4 = 8)', hi: '8 (सबसे छोटी अभाज्य = 2, सबसे छोटी भाज्य = 4; 2 × 4 = 8)' },
        marks: 1,
        boardTag: 'MP / CBSE',
      },
      {
        id: 'm1-q3',
        qType: 'tf',
        question: { en: 'True or False: 6ⁿ can end with the digit 0 for some natural number n.', hi: 'सत्य या असत्य: किसी प्राकृत संख्या n के लिए 6ⁿ अंक 0 पर समाप्त हो सकता है।' },
        answer: { en: 'False — 6ⁿ = (2 × 3)ⁿ lacks prime factor 5, so it can never end in 0.', hi: 'असत्य — 6ⁿ = (2 × 3)ⁿ के गुणनखंड में 5 नहीं है, अतः यह कभी 0 पर समाप्त नहीं हो सकता।' },
        marks: 1,
      },
      {
        id: 'm1-q4',
        qType: 'vsa',
        question: { en: 'Express 156 as a product of its prime factors.', hi: '156 को उसके अभाज्य गुणनखंडों के गुणनफल के रूप में व्यक्त कीजिए।' },
        answer: { en: '156 = 2 × 2 × 3 × 13 = 2² × 3 × 13.', hi: '156 = 2 × 2 × 3 × 13 = 2² × 3 × 13।' },
        marks: 1,
      },
      {
        id: 'm1-q5',
        qType: 'sa',
        question: { en: 'Explain why 7 × 11 × 13 + 13 is a composite number.', hi: 'व्याख्या कीजिए कि 7 × 11 × 13 + 13 एक भाज्य संख्या क्यों है।' },
        answer: {
          en: 'Take 13 common: 13 × (7 × 11 + 1) = 13 × (77 + 1) = 13 × 78 = 13 × 2 × 3 × 13. Since it has factors other than 1 and itself, it is composite.',
          hi: '13 उभयनिष्ठ लेने पर: 13 × (7 × 11 + 1) = 13 × 78 = 13 × 2 × 3 × 13। चूँकि इसके 1 और स्वयं के अलावा अन्य गुणनखंड हैं, अतः यह भाज्य संख्या है।',
        },
        marks: 2,
        isImportant: true,
      },
      {
        id: 'm1-q6',
        qType: 'la',
        question: { en: 'There is a circular path around a sports field. Sonia takes 18 minutes to drive one round while Ravi takes 12 minutes. If they start together at the same point, after how many minutes will they meet again at the starting point?', hi: 'एक खेल के मैदान के चारों ओर वृत्ताकार पथ है। सोनिया को एक चक्कर लगाने में 18 मिनट और रवि को 12 मिनट लगते हैं। यदि वे एक ही स्थान और समय पर चलना प्रारंभ करें, तो कितने समय बाद पुनः प्रारंभिक स्थान पर मिलेंगे?' },
        answer: {
          en: 'They will meet again after LCM(18, 12) minutes. Prime factors: 18 = 2 × 3² and 12 = 2² × 3. Therefore LCM(18, 12) = 2² × 3² = 4 × 9 = 36 minutes.',
          hi: 'वे पुनः LCM(18, 12) मिनट बाद मिलेंगे। अभाज्य गुणनखंड: 18 = 2 × 3² तथा 12 = 2² × 3। अतः LCM(18, 12) = 2² × 3² = 36 मिनट।',
        },
        marks: 3,
        isPYQ: true,
        boardTag: 'CBSE / RBSE PYQ',
      },
    ],
  },
  {
    id: 'math-ch2',
    subjectId: 'math',
    branch: { en: 'Algebra', hi: 'बीजगणित' },
    chapterNumber: 2,
    title: { en: 'Polynomials', hi: 'बहुपद' },
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: {
      en: 'Geometrical meaning of zeroes (x-intercepts of parabola) and exact algebraic relations between zeroes α, β and coefficients a, b, c of a quadratic polynomial ax² + bx + c.',
      hi: 'बहुपद के शून्यकों का ज्यामितीय अर्थ (परवलय के x-अक्ष प्रतिच्छेद बिंदु) तथा द्विघात बहुपद ax² + bx + c के शून्यकों α, β और गुणांकों में संबंध।',
    },
    detailedNotes: [
      {
        heading: { en: 'Zeroes & Coefficient Relationships', hi: 'शून्यकों और गुणांकों में संबंध' },
        body: {
          en: 'A quadratic polynomial p(x) = ax² + bx + c (a ≠ 0) represents a parabola opening upward when a > 0 and downward when a < 0. It has at most 2 real zeroes.',
          hi: 'द्विघात बहुपद p(x) = ax² + bx + c (a ≠ 0) का आलेख एक परवलय होता है (a > 0 पर ऊपर खुला, a < 0 पर नीचे खुला)। इसके अधिकतम 2 वास्तविक शून्यक हो सकते हैं।',
        },
        keyPoints: [
          { en: 'Sum of zeroes: α + β = −b / a', hi: 'शून्यकों का योगफल: α + β = −b / a' },
          { en: 'Product of zeroes: αβ = c / a', hi: 'शून्यकों का गुणनफल: αβ = c / a' },
          { en: 'Forming a quadratic polynomial from sum S and product P: k[x² − Sx + P].', hi: 'योग S व गुणनफल P से द्विघात बहुपद निर्माण: k[x² − Sx + P]।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Graph Meaning', hi: 'आलेखीय अर्थ' }, color: 'blue', points: [{ en: 'Zeroes = x-axis intersections', hi: 'शून्यक = x-अक्ष प्रतिच्छेद संख्या' }] },
      { heading: { en: 'Quadratic Formulae', hi: 'द्विघात सूत्र' }, color: 'green', points: [{ en: 'α + β = -b/a, αβ = c/a', hi: 'α + β = -b/a, αβ = c/a' }] },
    ],
    definitions: [
      { term: { en: 'Zero of a Polynomial', hi: 'बहुपद का शून्यक' }, meaning: { en: 'A real number k such that p(k) = 0.', hi: 'वह वास्तविक संख्या k जिसके लिए p(k) = 0 हो।' } },
    ],
    formulas: [
      { label: { en: 'Sum of Zeroes', hi: 'शून्यकों का योग' }, expression: 'α + β = -b / a' },
      { label: { en: 'Product of Zeroes', hi: 'शून्यकों का गुणनफल' }, expression: 'α · β = c / a' },
      { label: { en: 'Polynomial Construction', hi: 'बहुपद निर्माण' }, expression: 'p(x) = k [ x² - (α + β)x + αβ ]' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 2.2 Q1(i)',
        problem: { en: 'Find the zeroes of x² − 2x − 8 and verify the relationship between zeroes and coefficients.', hi: 'x² − 2x − 8 के शून्यक ज्ञात कीजिए और शून्यकों तथा गुणांकों के बीच संबंध की सत्यता की जाँच कीजिए।' },
        steps: [
          { en: 'Step 1: Factorise x² − 2x − 8 = x² − 4x + 2x − 8 = (x − 4)(x + 2).', hi: 'चरण 1: गुणनखंड करें: x² − 4x + 2x − 8 = (x − 4)(x + 2)।' },
          { en: 'Step 2: Set p(x) = 0 ⇒ x = 4 and x = −2 (so α = 4, β = −2).', hi: 'चरण 2: p(x) = 0 रखने पर x = 4 तथा x = −2 (α = 4, β = −2)।' },
          { en: 'Step 3: Verify Sum: α + β = 4 + (−2) = 2 = −(−2)/1 = −b/a ✓', hi: 'चरण 3: योग की जाँच: α + β = 4 + (−2) = 2 = −(−2)/1 = −b/a ✓' },
          { en: 'Step 4: Verify Product: αβ = 4 × (−2) = −8 = −8/1 = c/a ✓', hi: 'चरण 4: गुणनफल की जाँच: αβ = 4 × (−2) = −8 = −8/1 = c/a ✓' },
        ],
        finalAnswer: { en: 'Zeroes are 4 and −2; relationships verified.', hi: 'शून्यक 4 और −2 हैं; संबंध सत्यापित हुए।' },
      },
    ],
    questions: [
      {
        id: 'm2-q1',
        qType: 'mcq',
        question: { en: 'If the sum and product of zeroes of a quadratic polynomial are −3 and 2 respectively, the polynomial is:', hi: 'यदि किसी द्विघात बहुपद के शून्यकों का योग −3 और गुणनफल 2 हो, तो बहुपद है:' },
        options: { en: ['x² + 3x + 2', 'x² − 3x + 2', 'x² + 3x − 2', 'x² − 3x − 2'], hi: ['x² + 3x + 2', 'x² − 3x + 2', 'x² + 3x − 2', 'x² − 3x − 2'] },
        correctIndex: 0,
        answer: { en: 'x² + 3x + 2', hi: 'x² + 3x + 2' },
        explanation: { en: 'p(x) = x² − (−3)x + 2 = x² + 3x + 2.', hi: 'p(x) = x² − (−3)x + 2 = x² + 3x + 2।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE / Bihar PYQ',
      },
      {
        id: 'm2-q2',
        qType: 'sa',
        question: { en: 'Find a quadratic polynomial whose zeroes are 3 + √2 and 3 − √2.', hi: 'एक द्विघात बहुपद ज्ञात कीजिए जिसके शून्यक 3 + √2 तथा 3 − √2 हैं।' },
        answer: { en: 'Sum S = (3+√2)+(3−√2) = 6. Product P = (3+√2)(3−√2) = 9 − 2 = 7. Polynomial = x² − 6x + 7.', hi: 'योग S = 6, गुणनफल P = 9 − 2 = 7। अतः बहुपद = x² − 6x + 7।' },
        marks: 2,
        isImportant: true,
      },
    ],
  },
  {
    id: 'math-ch3',
    subjectId: 'math',
    branch: { en: 'Algebra', hi: 'बीजगणित' },
    chapterNumber: 3,
    title: { en: 'Pair of Linear Equations in Two Variables', hi: 'दो चर वाले रैखिक समीकरण युग्म' },
    boards: ALL_BOARDS,
    estimatedMinutes: 40,
    summary: {
      en: 'Solve simultaneous linear equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 graphically and algebraically using Substitution and Elimination methods.',
      hi: 'दो चर वाले रैखिक समीकरण युग्म को ग्राफीय विधि तथा प्रतिस्थापन व विलोपन विधियों द्वारा हल करना एवं संगतता की शर्तें।',
    },
    detailedNotes: [
      {
        heading: { en: 'Consistency Conditions (Ratio Comparison)', hi: 'संगतता की शर्तें (अनुपात तुलना)' },
        body: {
          en: 'By comparing ratios a₁/a₂, b₁/b₂, and c₁/c₂, we can immediately determine whether two lines intersect, coincide, or run parallel.',
          hi: 'a₁/a₂, b₁/b₂ तथा c₁/c₂ की तुलना करके बिना ग्राफ बनाए हल की प्रकृति ज्ञात की जा सकती है।',
        },
        keyPoints: [
          { en: 'a₁/a₂ ≠ b₁/b₂ → Intersecting lines → Unique solution (Consistent)', hi: 'a₁/a₂ ≠ b₁/b₂ → प्रतिच्छेदी रेखाएँ → अद्वितीय हल (संगत)' },
          { en: 'a₁/a₂ = b₁/b₂ = c₁/c₂ → Coincident lines → Infinitely many solutions (Dependent Consistent)', hi: 'a₁/a₂ = b₁/b₂ = c₁/c₂ → संपाती रेखाएँ → अपरिमित रूप से अनेक हल (आश्रित संगत)' },
          { en: 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → Parallel lines → No solution (Inconsistent)', hi: 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → समांतर रेखाएँ → कोई हल नहीं (असंगत)' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Unique Solution', hi: 'अद्वितीय हल' }, color: 'blue', points: [{ en: 'a₁/a₂ ≠ b₁/b₂ (Intersecting)', hi: 'a₁/a₂ ≠ b₁/b₂ (प्रतिच्छेदी)' }] },
      { heading: { en: 'No Solution', hi: 'कोई हल नहीं' }, color: 'orange', points: [{ en: 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (Parallel)', hi: 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (समांतर)' }] },
      { heading: { en: 'Algebraic Methods', hi: 'बीजगणितीय विधियाँ' }, color: 'green', points: [{ en: 'Substitution & Elimination', hi: 'प्रतिस्थापन एवं विलोपन विधि' }] },
    ],
    definitions: [
      { term: { en: 'Consistent Pair', hi: 'संगत समीकरण युग्म' }, meaning: { en: 'A pair of linear equations that has at least one solution.', hi: 'ऐसा रैखिक समीकरण युग्म जिसका कम से कम एक हल हो।' } },
    ],
    formulas: [
      { label: { en: 'Unique Solution', hi: 'अद्वितीय हल' }, expression: 'a₁/a₂ ≠ b₁/b₂' },
      { label: { en: 'Parallel / No Solution', hi: 'समांतर / कोई हल नहीं' }, expression: 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 3.3 Q1(i) — Elimination',
        problem: { en: 'Solve by Elimination method: x + y = 5 and 2x − 3y = 4.', hi: 'विलोपन विधि से हल कीजिए: x + y = 5 तथा 2x − 3y = 4।' },
        steps: [
          { en: 'Step 1: Multiply Eq(1) by 3 → 3x + 3y = 15.', hi: 'चरण 1: समीकरण (1) को 3 से गुणा करें → 3x + 3y = 15।' },
          { en: 'Step 2: Add to Eq(2): (3x + 3y) + (2x − 3y) = 15 + 4 ⇒ 5x = 19 ⇒ x = 19/5.', hi: 'चरण 2: समीकरण (2) से जोड़ने पर: 5x = 19 ⇒ x = 19/5।' },
          { en: 'Step 3: Substitute in x + y = 5 ⇒ y = 5 − 19/5 = 6/5.', hi: 'चरण 3: x का मान समीकरण (1) में रखने पर: y = 5 − 19/5 = 6/5।' },
        ],
        finalAnswer: { en: 'x = 19/5, y = 6/5', hi: 'x = 19/5, y = 6/5' },
      },
    ],
    questions: [
      {
        id: 'm3-q1',
        qType: 'mcq',
        question: { en: 'For what value of k will the system kx + 3y = 8 and 4x + 6y = 16 have infinitely many solutions?', hi: 'k के किस मान के लिए kx + 3y = 8 और 4x + 6y = 16 के अनंत हल होंगे?' },
        options: { en: ['1', '2', '3', '4'], hi: ['1', '2', '3', '4'] },
        correctIndex: 1,
        answer: { en: '2', hi: '2' },
        explanation: { en: 'k/4 = 3/6 = 8/16 = 1/2 ⇒ k = 2.', hi: 'k/4 = 3/6 = 8/16 = 1/2 ⇒ k = 2।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE / UP PYQ',
      },
    ],
  },
  {
    id: 'math-ch4',
    subjectId: 'math',
    branch: { en: 'Algebra', hi: 'बीजगणित' },
    chapterNumber: 4,
    title: { en: 'Quadratic Equations', hi: 'द्विघात समीकरण' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Master standard form ax² + bx + c = 0, Factorization, Sridharacharya Quadratic Formula, and Nature of Roots using Discriminant D = b² − 4ac.',
      hi: 'मानक रूप ax² + bx + c = 0, गुणनखंडन विधि, श्रीधराचार्य द्विघात सूत्र तथा विविक्तकर D = b² − 4ac द्वारा मूलों की प्रकृति।',
    },
    detailedNotes: [
      {
        heading: { en: 'Quadratic Formula & Nature of Roots', hi: 'द्विघात सूत्र एवं मूलों की प्रकृति' },
        body: {
          en: 'The discriminant D = b² − 4ac completely determines whether a quadratic equation has two distinct real roots, two equal real roots, or no real roots.',
          hi: 'विविक्तकर D = b² − 4ac यह निर्धारित करता है कि समीकरण के मूल वास्तविक व भिन्न हैं, बराबर हैं, या कोई वास्तविक मूल नहीं है।',
        },
        keyPoints: [
          { en: 'D > 0: Two distinct real roots.', hi: 'D > 0: दो भिन्न वास्तविक मूल।' },
          { en: 'D = 0: Two equal real roots (each = −b / 2a).', hi: 'D = 0: दो बराबर वास्तविक मूल (प्रत्येक = −b / 2a)।' },
          { en: 'D < 0: No real roots.', hi: 'D < 0: कोई वास्तविक मूल नहीं।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Discriminant D = b²−4ac', hi: 'विविक्तकर D = b²−4ac' }, color: 'blue', points: [{ en: 'D>0 Distinct | D=0 Equal | D<0 None', hi: 'D>0 भिन्न | D=0 समान | D<0 कोई नहीं' }] },
    ],
    definitions: [
      { term: { en: 'Discriminant (D)', hi: 'विविक्तकर (D)' }, meaning: { en: 'The expression b² − 4ac inside the quadratic formula.', hi: 'द्विघात सूत्र में वर्गमूल के भीतर स्थित व्यंजक b² − 4ac।' } },
    ],
    formulas: [
      { label: { en: 'Quadratic Formula', hi: 'श्रीधराचार्य द्विघात सूत्र' }, expression: 'x = [ -b ± √(b² - 4ac) ] / 2a' },
      { label: { en: 'Discriminant', hi: 'विविक्तकर' }, expression: 'D = b² - 4ac' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 4.3 Q2(i)',
        problem: { en: 'Find the value of k for 2x² + kx + 3 = 0 so that it has two equal real roots.', hi: '2x² + kx + 3 = 0 में k का मान ज्ञात कीजिए यदि इसके दो बराबर वास्तविक मूल हों।' },
        steps: [
          { en: 'Step 1: Here a = 2, b = k, c = 3. For equal roots, D = b² − 4ac = 0.', hi: 'चरण 1: यहाँ a = 2, b = k, c = 3। बराबर मूलों के लिए D = b² − 4ac = 0।' },
          { en: 'Step 2: k² − 4(2)(3) = 0 ⇒ k² = 24.', hi: 'चरण 2: k² − 24 = 0 ⇒ k² = 24।' },
          { en: 'Step 3: k = ±√24 = ±2√6.', hi: 'चरण 3: k = ±√24 = ±2√6।' },
        ],
        finalAnswer: { en: 'k = +2√6 or −2√6', hi: 'k = +2√6 या −2√6' },
      },
    ],
    questions: [
      {
        id: 'm4-q1',
        qType: 'mcq',
        question: { en: 'The nature of roots of 3x² − 4√3x + 4 = 0 is:', hi: 'समीकरण 3x² − 4√3x + 4 = 0 के मूलों की प्रकृति है:' },
        options: { en: ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'More than 2 real roots'], hi: ['दो भिन्न वास्तविक मूल', 'दो बराबर वास्तविक मूल', 'कोई वास्तविक मूल नहीं', 'दो से अधिक वास्तविक मूल'] },
        correctIndex: 1,
        answer: { en: 'Two equal real roots', hi: 'दो बराबर वास्तविक मूल' },
        explanation: { en: 'D = (−4√3)² − 4(3)(4) = 48 − 48 = 0 ⇒ Two equal real roots.', hi: 'D = (−4√3)² − 4(3)(4) = 48 − 48 = 0 ⇒ दो बराबर वास्तविक मूल।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE / MP / UP PYQ',
      },
    ],
  },
  {
    id: 'math-ch5',
    subjectId: 'math',
    branch: { en: 'Algebra', hi: 'बीजगणित' },
    chapterNumber: 5,
    title: { en: 'Arithmetic Progressions (AP)', hi: 'समांतर श्रेढियाँ' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Number sequences with constant common difference d. Master the nth term formula aₙ and sum of first n terms Sₙ with real-life word problems.',
      hi: 'नियत सार्व अंतर d वाली संख्या श्रेढियाँ। n-वाँ पद aₙ तथा प्रथम n पदों के योग Sₙ के सूत्र व अनुप्रयोग।',
    },
    detailedNotes: [
      {
        heading: { en: 'General Term & Sum Formulas', hi: 'व्यापक पद एवं योगफल सूत्र' },
        body: {
          en: 'An Arithmetic Progression has first term a and constant difference d = a₂ − a₁. Any term can be computed directly without listing intermediate terms.',
          hi: 'समांतर श्रेढ़ी में प्रथम पद a तथा सार्व अंतर d = a₂ − a₁ नियत होता है।',
        },
        keyPoints: [
          { en: 'nth term: aₙ = a + (n − 1)d', hi: 'n-वाँ पद: aₙ = a + (n − 1)d' },
          { en: 'Sum of n terms: Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)', hi: 'प्रथम n पदों का योग: Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)' },
          { en: 'nth term from sum: aₙ = Sₙ − Sₙ₋₁', hi: 'योग से n-वाँ पद: aₙ = Sₙ − Sₙ₋₁' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Core AP Formulas', hi: 'मुख्य AP सूत्र' }, color: 'blue', points: [{ en: 'aₙ = a + (n−1)d', hi: 'aₙ = a + (n−1)d' }, { en: 'Sₙ = n/2 [2a + (n−1)d]', hi: 'Sₙ = n/2 [2a + (n−1)d]' }] },
    ],
    definitions: [
      { term: { en: 'Common Difference (d)', hi: 'सार्व अंतर (d)' }, meaning: { en: 'The fixed difference between any term and its preceding term in an AP; d can be positive, negative, or zero.', hi: 'समांतर श्रेढ़ी के किसी पद और उसके पूर्व पद का नियत अंतर; d धनात्मक, ऋणात्मक या शून्य हो सकता है।' } },
    ],
    formulas: [
      { label: { en: 'nth Term of AP', hi: 'AP का n-वाँ पद' }, expression: 'aₙ = a + (n - 1)d' },
      { label: { en: 'Sum of n Terms', hi: 'n पदों का योग' }, expression: 'Sₙ = (n/2) [ 2a + (n - 1)d ]' },
      { label: { en: 'Sum of first n natural numbers', hi: 'प्रथम n प्राकृत संख्याओं का योग' }, expression: 'Sₙ = n(n + 1) / 2' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 5.2 Q4',
        problem: { en: 'Which term of the AP: 3, 8, 13, 18, ... is 78?', hi: 'AP: 3, 8, 13, 18, ... का कौन-सा पद 78 है?' },
        steps: [
          { en: 'Step 1: Identify a = 3, d = 8 − 3 = 5, and aₙ = 78.', hi: 'चरण 1: यहाँ a = 3, d = 8 − 3 = 5, और aₙ = 78।' },
          { en: 'Step 2: Apply aₙ = a + (n − 1)d ⇒ 78 = 3 + (n − 1)5.', hi: 'चरण 2: सूत्र में रखें: 78 = 3 + (n − 1)5।' },
          { en: 'Step 3: 75 = 5(n − 1) ⇒ n − 1 = 15 ⇒ n = 16.', hi: 'चरण 3: 75 = 5(n − 1) ⇒ n − 1 = 15 ⇒ n = 16।' },
        ],
        finalAnswer: { en: 'The 16th term of the AP is 78.', hi: 'इस AP का 16वाँ पद 78 है।' },
      },
    ],
    questions: [
      {
        id: 'm5-q1',
        qType: 'mcq',
        question: { en: 'The 30th term of the AP: 10, 7, 4, ... is:', hi: 'AP: 10, 7, 4, ... का 30वाँ पद है:' },
        options: { en: ['97', '77', '−77', '−87'], hi: ['97', '77', '−77', '−87'] },
        correctIndex: 2,
        answer: { en: '−77', hi: '−77' },
        explanation: { en: 'a = 10, d = −3. a₃₀ = 10 + 29(−3) = 10 − 87 = −77.', hi: 'a = 10, d = −3। a₃₀ = 10 + 29(−3) = 10 − 87 = −77।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE / Bihar / UP PYQ',
      },
    ],
  },
  {
    id: 'math-ch6',
    subjectId: 'math',
    branch: { en: 'Geometry', hi: 'ज्यामिति' },
    chapterNumber: 6,
    title: { en: 'Triangles (Theorems & Similarity)', hi: 'त्रिभुज (प्रमेय एवं समरूपता)' },
    boards: ALL_BOARDS,
    estimatedMinutes: 45,
    summary: {
      en: 'Complete proof of Basic Proportionality Theorem (Thales Theorem 6.1), its Converse, and AA, SSS, SAS similarity criteria for triangles.',
      hi: 'आधारभूत समानुपातिकता प्रमेय (थेल्स प्रमेय 6.1) की संपूर्ण उपपत्ति, उसका विलोम तथा त्रिभुजों की AA, SSS व SAS समरूपता कसौटियाँ।',
    },
    detailedNotes: [
      {
        heading: { en: 'Theorem 6.1 — Basic Proportionality Theorem (Thales Theorem)', hi: 'प्रमेय 6.1 — आधारभूत समानुपातिकता प्रमेय (थेल्स प्रमेय)' },
        body: {
          en: 'Statement: If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio (AD/DB = AE/EC).',
          hi: 'कथन: यदि किसी त्रिभुज की एक भुजा के समांतर अन्य दो भुजाओं को भिन्न बिंदुओं पर प्रतिच्छेद करने के लिए एक रेखा खींची जाए, तो वे अन्य दो भुजाएँ एक ही अनुपात में विभाजित हो जाती हैं (AD/DB = AE/EC)।',
        },
        keyPoints: [
          { en: 'Construction: Join BE and CD; draw DM ⊥ AC and EN ⊥ AB.', hi: 'रचना: BE व CD को मिलाएँ; DM ⊥ AC तथा EN ⊥ AB खींचें।' },
          { en: 'ar(△ADE)/ar(△BDE) = AD/DB and ar(△ADE)/ar(△DEC) = AE/EC.', hi: 'ar(△ADE)/ar(△BDE) = AD/DB तथा ar(△ADE)/ar(△DEC) = AE/EC।' },
          { en: 'Since △BDE and △DEC lie on the same base DE between parallels DE ∥ BC, ar(△BDE) = ar(△DEC) ⇒ AD/DB = AE/EC.', hi: 'एक ही आधार DE व समांतर रेखाओं DE ∥ BC के मध्य होने से ar(△BDE) = ar(△DEC) ⇒ AD/DB = AE/EC।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Similarity Criteria', hi: 'समरूपता कसौटियाँ' }, color: 'blue', points: [{ en: 'AAA / AA Criterion', hi: 'AAA / AA समरूपता' }, { en: 'SSS & SAS Criteria', hi: 'SSS एवं SAS समरूपता' }] },
      { heading: { en: 'BPT (Thales)', hi: 'थेल्स प्रमेय' }, color: 'green', points: [{ en: 'DE ∥ BC ⇔ AD/DB = AE/EC', hi: 'DE ∥ BC ⇔ AD/DB = AE/EC' }] },
    ],
    definitions: [
      { term: { en: 'Similar Triangles', hi: 'समरूप त्रिभुज' }, meaning: { en: 'Two triangles whose corresponding angles are equal and corresponding sides are in the same ratio.', hi: 'दो त्रिभुज जिनके संगत कोण बराबर तथा संगत भुजाएँ एक ही अनुपात में हों।' } },
    ],
    formulas: [
      { label: { en: 'Thales / BPT Ratio', hi: 'थेल्स प्रमेय अनुपात' }, expression: 'DE ∥ BC  ⇒  AD / DB = AE / EC' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 6.2 Q1(i)',
        problem: { en: 'In △ABC, DE ∥ BC. If AD = 1.5 cm, DB = 3 cm and AE = 1 cm, find EC.', hi: '△ABC में DE ∥ BC है। यदि AD = 1.5 cm, DB = 3 cm और AE = 1 cm हो, तो EC ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: By BPT (DE ∥ BC), AD / DB = AE / EC.', hi: 'चरण 1: थेल्स प्रमेय से, AD / DB = AE / EC।' },
          { en: 'Step 2: 1.5 / 3 = 1 / EC ⇒ 1/2 = 1 / EC ⇒ EC = 2 cm.', hi: 'चरण 2: 1.5 / 3 = 1 / EC ⇒ 1/2 = 1 / EC ⇒ EC = 2 cm।' },
        ],
        finalAnswer: { en: 'EC = 2 cm', hi: 'EC = 2 cm' },
      },
    ],
    questions: [
      {
        id: 'm6-q1',
        qType: 'la',
        question: { en: 'State and prove Basic Proportionality Theorem (Thales Theorem).', hi: 'आधारभूत समानुपातिकता प्रमेय (थेल्स प्रमेय) का कथन लिखिए तथा उसे सिद्ध कीजिए।' },
        answer: {
          en: 'Statement: A line parallel to one side of a triangle divides the other two sides proportionally. Proof: In △ABC with DE ∥ BC, join BE, CD and draw EN ⊥ AB, DM ⊥ AC. Compare ar(△ADE)/ar(△BDE) = AD/DB and ar(△ADE)/ar(△CDE) = AE/EC. Since △BDE and △CDE share base DE between parallels DE ∥ BC, their areas are equal, hence AD/DB = AE/EC.',
          hi: 'कथन: यदि किसी त्रिभुज की एक भुजा के समांतर रेखा खींची जाए तो वह शेष दो भुजाओं को समान अनुपात में विभाजित करती है। उपपत्ति: BE व CD मिलाएँ और लंब EN व DM खींचें। क्षेत्रफलों के अनुपात से AD/DB = AE/EC सिद्ध होता है।',
        },
        marks: 5,
        isImportant: true,
        isPYQ: true,
        boardTag: 'ALL BOARDS 5-MARK PYQ',
      },
    ],
  },
  {
    id: 'math-ch7',
    subjectId: 'math',
    branch: { en: 'Coordinate Geometry', hi: 'निर्देशांक ज्यामिति' },
    chapterNumber: 7,
    title: { en: 'Coordinate Geometry', hi: 'निर्देशांक ज्यामिति' },
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: {
      en: 'Compute distance between two points on the Cartesian plane, find internal division points via Section Formula, and locate midpoints.',
      hi: 'कार्तीय तल पर दो बिंदुओं के बीच की दूरी सूत्र, विभाजन सूत्र (Section Formula) तथा मध्य-बिंदु सूत्र।',
    },
    detailedNotes: [
      {
        heading: { en: 'Distance & Section Formulas', hi: 'दूरी एवं विभाजन सूत्र' },
        body: {
          en: 'Derived directly from Pythagoras Theorem and similar triangles, these formulas test collinearity, identify quadrilaterals (square, rhombus, rectangle), and locate centroids.',
          hi: 'पाइथागोरस प्रमेय से प्राप्त दूरी सूत्र द्वारा त्रिभुज या चतुर्भुज के प्रकार (वर्ग, आयत, समचतुर्भुज) की जाँच की जाती है।',
        },
        keyPoints: [
          { en: 'Distance from origin O(0,0) to P(x,y) is √(x² + y²).', hi: 'मूल बिंदु O(0,0) से P(x,y) की दूरी √(x² + y²) होती है।' },
          { en: 'Point on x-axis is (x, 0); point on y-axis is (0, y).', hi: 'x-अक्ष पर बिंदु (x, 0) तथा y-अक्ष पर बिंदु (0, y) होता है।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Key Formulas', hi: 'मुख्य सूत्र' }, color: 'purple', points: [{ en: 'd = √[(x₂−x₁)² + (y₂−y₁)²]', hi: 'd = √[(x₂−x₁)² + (y₂−y₁)²]' }, { en: 'Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2)', hi: 'मध्य बिंदु = ((x₁+x₂)/2, (y₁+y₂)/2)' }] },
    ],
    definitions: [
      { term: { en: 'Abscissa & Ordinate', hi: 'भुज एवं कोटि' }, meaning: { en: 'In point (x, y), x is the abscissa (distance from y-axis) and y is the ordinate (distance from x-axis).', hi: 'बिंदु (x, y) में x को भुज तथा y को कोटि कहते हैं।' } },
    ],
    formulas: [
      { label: { en: 'Distance Formula', hi: 'दूरी सूत्र' }, expression: 'd = √[ (x₂ - x₁)² + (y₂ - y₁)² ]' },
      { label: { en: 'Section Formula (m₁ : m₂)', hi: 'विभाजन सूत्र' }, expression: 'P(x, y) = ( (m₁x₂ + m₂x₁)/(m₁+m₂), (m₁y₂ + m₂y₁)/(m₁+m₂) )' },
      { label: { en: 'Midpoint Formula', hi: 'मध्य-बिंदु सूत्र' }, expression: 'M = ( (x₁ + x₂)/2, (y₁ + y₂)/2 )' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 7.1 Q1(i)',
        problem: { en: 'Find the distance between the points (2, 3) and (4, 1).', hi: 'बिंदुओं (2, 3) और (4, 1) के बीच की दूरी ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: Use d = √[(x₂ − x₁)² + (y₂ − y₁)²].', hi: 'चरण 1: दूरी सूत्र d = √[(x₂ − x₁)² + (y₂ − y₁)²] लगाएँ।' },
          { en: 'Step 2: d = √[(4 − 2)² + (1 − 3)²] = √[4 + 4] = √8 = 2√2 units.', hi: 'चरण 2: d = √[(4 − 2)² + (1 − 3)²] = √[4 + 4] = √8 = 2√2 मात्रक।' },
        ],
        finalAnswer: { en: '2√2 units', hi: '2√2 मात्रक' },
      },
    ],
    questions: [
      {
        id: 'm7-q1',
        qType: 'mcq',
        question: { en: 'The distance of the point P(−6, 8) from the origin is:', hi: 'बिंदु P(−6, 8) की मूल बिंदु से दूरी है:' },
        options: { en: ['8', '2√7', '10', '6'], hi: ['8', '2√7', '10', '6'] },
        correctIndex: 2,
        answer: { en: '10', hi: '10' },
        explanation: { en: '√((−6)² + 8²) = √(36 + 64) = √100 = 10.', hi: '√((−6)² + 8²) = √(36 + 64) = √100 = 10।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'math-ch8',
    subjectId: 'math',
    branch: { en: 'Trigonometry', hi: 'त्रिकोणमिति' },
    chapterNumber: 8,
    title: { en: 'Introduction to Trigonometry', hi: 'त्रिकोणमिति का परिचय' },
    boards: ALL_BOARDS,
    estimatedMinutes: 45,
    summary: {
      en: 'Explore all six trigonometric ratios (sin, cos, tan, cosec, sec, cot), exact values for 0°, 30°, 45°, 60°, 90°, and the three Pythagorean identities with an interactive right-triangle lab.',
      hi: 'सभी छह त्रिकोणमितीय अनुपात, मानक कोण सारणी (0° से 90°) तथा तीन मूलभूत सर्वसमिकाएँ और इंटरैक्टिव समकोण त्रिभुज प्रयोग।',
    },
    visual: {
      kind: 'interactive_trig',
      title: { en: 'Interactive Right-Triangle Trigonometry Explorer', hi: 'इंटरैक्टिव समकोण त्रिभुज त्रिकोणमिति विज़ुअलाइज़र' },
      caption: {
        en: 'Drag the angle θ slider to inspect live sin θ, cos θ, tan θ values and verify sin²θ + cos²θ = 1 dynamically.',
        hi: 'कोण θ का स्लाइडर बदलकर sin θ, cos θ, tan θ के मान तथा sin²θ + cos²θ = 1 की पुष्टि लाइव देखें।',
      },
    },
    detailedNotes: [
      {
        heading: { en: 'Trigonometric Ratios & Standard Values', hi: 'त्रिकोणमितीय अनुपात व मानक कोण' },
        body: {
          en: 'In a right-angled triangle with angle θ, opposite side P (Perpendicular), adjacent side B (Base), and Hypotenuse H: sin θ = P/H, cos θ = B/H, tan θ = P/B.',
          hi: 'समकोण त्रिभुज में लंब (P), आधार (B) तथा कर्ण (H) के अनुपात: sin θ = P/H, cos θ = B/H, tan θ = P/B।',
        },
        keyPoints: [
          { en: 'sin 0° = 0, sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1.', hi: 'sin 0° = 0, sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1।' },
          { en: 'Pythagorean Identity 1: sin²θ + cos²θ = 1', hi: 'सर्वसमिका 1: sin²θ + cos²θ = 1' },
          { en: 'Pythagorean Identity 2: 1 + tan²θ = sec²θ', hi: 'सर्वसमिका 2: 1 + tan²θ = sec²θ' },
          { en: 'Pythagorean Identity 3: 1 + cot²θ = cosec²θ', hi: 'सर्वसमिका 3: 1 + cot²θ = cosec²θ' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Reciprocal Pairs', hi: 'व्युत्क्रम संबंध' }, color: 'blue', points: [{ en: 'sin θ = 1/cosec θ', hi: 'sin θ = 1/cosec θ' }, { en: 'cos θ = 1/sec θ, tan θ = 1/cot θ', hi: 'cos θ = 1/sec θ, tan θ = 1/cot θ' }] },
      { heading: { en: '3 Core Identities', hi: '3 प्रमुख सर्वसमिकाएँ' }, color: 'green', points: [{ en: 'sin²θ + cos²θ = 1', hi: 'sin²θ + cos²θ = 1' }, { en: 'sec²θ − tan²θ = 1', hi: 'sec²θ − tan²θ = 1' }] },
    ],
    definitions: [
      { term: { en: 'Trigonometric Identity', hi: 'त्रिकोणमितीय सर्वसमिका' }, meaning: { en: 'An equation involving trigonometric ratios that holds true for all valid values of the angle θ.', hi: 'त्रिकोणमितीय अनुपातों से संबंधित समीकरण जो कोण θ के सभी मान्य मानों के लिए सत्य हो।' } },
    ],
    formulas: [
      { label: { en: 'Identity 1', hi: 'सर्वसमिका 1' }, expression: 'sin²θ + cos²θ = 1' },
      { label: { en: 'Identity 2', hi: 'सर्वसमिका 2' }, expression: '1 + tan²θ = sec²θ' },
      { label: { en: 'Identity 3', hi: 'सर्वसमिका 3' }, expression: '1 + cot²θ = cosec²θ' },
      { label: { en: 'Quotient Rule', hi: 'भागफल नियम' }, expression: 'tan θ = sin θ / cos θ' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 8.3 Q4(i)',
        problem: { en: 'Prove that (cosec θ − cot θ)² = (1 − cos θ) / (1 + cos θ).', hi: 'सिद्ध कीजिए कि (cosec θ − cot θ)² = (1 − cos θ) / (1 + cos θ)।' },
        steps: [
          { en: 'Step 1: LHS = (1/sin θ − cos θ/sin θ)² = (1 − cos θ)² / sin²θ.', hi: 'चरण 1: LHS = (1/sin θ − cos θ/sin θ)² = (1 − cos θ)² / sin²θ।' },
          { en: 'Step 2: Substitute sin²θ = 1 − cos²θ = (1 − cos θ)(1 + cos θ).', hi: 'चरण 2: sin²θ = 1 − cos²θ = (1 − cos θ)(1 + cos θ) रखें।' },
          { en: 'Step 3: Cancel (1 − cos θ) from numerator and denominator → (1 − cos θ)/(1 + cos θ) = RHS.', hi: 'चरण 3: अंश व हर से (1 − cos θ) काटने पर (1 − cos θ)/(1 + cos θ) = RHS प्राप्त होता है।' },
        ],
        finalAnswer: { en: 'LHS = RHS (Hence Proved)', hi: 'LHS = RHS (इति सिद्धम्)' },
      },
    ],
    questions: [
      {
        id: 'm8-q1',
        qType: 'mcq',
        question: { en: 'Value of 9 sec²A − 9 tan²A is equal to:', hi: '9 sec²A − 9 tan²A का मान बराबर है:' },
        options: { en: ['1', '9', '8', '0'], hi: ['1', '9', '8', '0'] },
        correctIndex: 1,
        answer: { en: '9', hi: '9' },
        explanation: { en: '9(sec²A − tan²A) = 9(1) = 9.', hi: '9(sec²A − tan²A) = 9(1) = 9।' },
        marks: 1,
        isImportant: true,
        isPYQ: true,
        boardTag: 'ALL BOARDS PYQ',
      },
    ],
  },
  {
    id: 'math-ch9',
    subjectId: 'math',
    branch: { en: 'Trigonometry', hi: 'त्रिकोणमिति' },
    chapterNumber: 9,
    title: { en: 'Some Applications of Trigonometry (Heights & Distances)', hi: 'त्रिकोणमिति के कुछ अनुप्रयोग (ऊँचाई एवं दूरी)' },
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: {
      en: 'Measure heights of towers, buildings, and distances across rivers using Line of Sight, Angle of Elevation, and Angle of Depression.',
      hi: 'दृष्टि रेखा, उन्नयन कोण और अवनमन कोण की सहायता से मीनारों की ऊँचाई एवं नदी की चौड़ाई ज्ञात करना।',
    },
    detailedNotes: [
      {
        heading: { en: 'Angles of Elevation and Depression', hi: 'उन्नयन कोण एवं अवनमन कोण' },
        body: {
          en: 'When looking upward at an object above the horizontal eye level, the angle formed is the Angle of Elevation. When looking downward, it is the Angle of Depression (numerically equal to alternate interior elevation angle).',
          hi: 'क्षैतिज स्तर से ऊपर देखने पर उन्नयन कोण तथा नीचे देखने पर अवनमन कोण बनता है (एकांतर अंतः कोण से दोनों बराबर होते हैं)।',
        },
        keyPoints: [
          { en: 'tan 30° = 1/√3, tan 45° = 1, tan 60° = √3 solve 90% of board problems.', hi: 'tan 30° = 1/√3, tan 45° = 1, tan 60° = √3 से अधिकांश प्रश्न हल होते हैं।' },
          { en: 'Always draw a neat labelled right-triangle diagram first.', hi: 'हमेशा पहले स्पष्ट नामांकित समकोण त्रिभुज आकृति बनाएँ।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Key Sight Angles', hi: 'प्रमुख दृष्टि कोण' }, color: 'orange', points: [{ en: 'Looking Up → Elevation', hi: 'ऊपर देखना → उन्नयन कोण' }, { en: 'Looking Down → Depression', hi: 'नीचे देखना → अवनमन कोण' }] },
    ],
    definitions: [
      { term: { en: 'Line of Sight', hi: 'दृष्टि रेखा' }, meaning: { en: 'The straight line drawn from the eye of an observer to the point in the object viewed.', hi: 'प्रेक्षक की आँख से देखी जा रही वस्तु के बिंदु को मिलाने वाली सीधी रेखा।' } },
    ],
    formulas: [
      { label: { en: 'Height–Base Ratio', hi: 'ऊँचाई–आधार अनुपात' }, expression: 'tan θ = Height / Horizontal Distance' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 9.1 Q4',
        problem: { en: 'The angle of elevation of the top of a tower from a point 30 m away from its foot is 30°. Find the height of the tower.', hi: 'भूमि के एक बिंदु से जो मीनार के पाद-बिंदु से 30 m दूर है, मीनार के शिखर का उन्नयन कोण 30° है। मीनार की ऊँचाई ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: Let height be h. Base = 30 m, θ = 30°.', hi: 'चरण 1: माना ऊँचाई = h, आधार = 30 m, θ = 30°।' },
          { en: 'Step 2: tan 30° = h / 30 ⇒ 1/√3 = h / 30.', hi: 'चरण 2: tan 30° = h / 30 ⇒ 1/√3 = h / 30।' },
          { en: 'Step 3: h = 30/√3 = (30√3)/3 = 10√3 m.', hi: 'चरण 3: h = 30/√3 = 10√3 m।' },
        ],
        finalAnswer: { en: 'Height of tower = 10√3 m (≈ 17.32 m)', hi: 'मीनार की ऊँचाई = 10√3 m (≈ 17.32 m)' },
      },
    ],
    questions: [
      {
        id: 'm9-q1',
        qType: 'mcq',
        question: { en: 'If the shadow of a vertical pole equals its height, the Sun’s angle of elevation is:', hi: 'यदि किसी ऊर्ध्वाधर खंभे की छाया की लंबाई उसकी ऊँचाई के बराबर हो, तो सूर्य का उन्नयन कोण है:' },
        options: { en: ['30°', '45°', '60°', '90°'], hi: ['30°', '45°', '60°', '90°'] },
        correctIndex: 1,
        answer: { en: '45°', hi: '45°' },
        explanation: { en: 'tan θ = h / h = 1 ⇒ θ = 45°.', hi: 'tan θ = h / h = 1 ⇒ θ = 45°।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'math-ch10',
    subjectId: 'math',
    branch: { en: 'Geometry', hi: 'ज्यामिति' },
    chapterNumber: 10,
    title: { en: 'Circles (Tangent Theorems)', hi: 'वृत्त (स्पर्श रेखा प्रमेय)' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Two cornerstone board theorems with complete proofs: Radius is perpendicular to tangent at point of contact (10.1), and tangents from an external point are equal in length (10.2).',
      hi: 'दो प्रमुख बोर्ड प्रमेयों की उपपत्ति: स्पर्श बिंदु पर त्रिज्या स्पर्श रेखा पर लंब होती है (10.1) तथा बाह्य बिंदु से खींची गई स्पर्श रेखाएँ बराबर होती हैं (10.2)।',
    },
    detailedNotes: [
      {
        heading: { en: 'Theorem 10.1 & Theorem 10.2', hi: 'प्रमेय 10.1 एवं प्रमेय 10.2' },
        body: {
          en: 'A tangent touches a circle at exactly one point. From an external point P, exactly two tangents PQ and PR can be drawn, and △OQP ≅ △ORP by RHS congruence, proving PQ = PR.',
          hi: 'वृत्त के बाहर स्थित बिंदु P से अधिकतम दो स्पर्श रेखाएँ PQ व PR खींची जा सकती हैं। RHS सर्वांगसमता से PQ = PR सिद्ध होता है।',
        },
        keyPoints: [
          { en: 'Theorem 10.1: OP ⊥ XY at point of contact P.', hi: 'प्रमेय 10.1: स्पर्श बिंदु P पर त्रिज्या OP ⊥ स्पर्श रेखा XY।' },
          { en: 'Theorem 10.2: Lengths of tangents PQ = PR from external point P.', hi: 'प्रमेय 10.2: बाह्य बिंदु P से स्पर्श रेखाओं की लंबाइयाँ PQ = PR।' },
          { en: 'Angle between two tangents + angle subtended at centre = 180° (supplementary).', hi: 'दोनों स्पर्श रेखाओं के बीच का कोण + केंद्र पर बना कोण = 180°।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Tangent Rules', hi: 'स्पर्श रेखा नियम' }, color: 'blue', points: [{ en: 'Radius ⊥ Tangent (90°)', hi: 'त्रिज्या ⊥ स्पर्श रेखा (90°)' }, { en: 'External tangents equal: PA = PB', hi: 'बाह्य स्पर्श रेखाएँ समान: PA = PB' }] },
    ],
    definitions: [
      { term: { en: 'Secant vs Tangent', hi: 'छेदक रेखा बनाम स्पर्श रेखा' }, meaning: { en: 'A secant intersects a circle at two distinct points; a tangent intersects at exactly one point.', hi: 'छेदक रेखा वृत्त को दो बिंदुओं पर काटती है, जबकि स्पर्श रेखा केवल एक बिंदु पर स्पर्श करती है।' } },
    ],
    formulas: [
      { label: { en: 'Tangent Length (Pythagoras)', hi: 'स्पर्श रेखा की लंबाई' }, expression: 'l = √(d² - r²)' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 10.2 Q1',
        problem: { en: 'From a point Q, the length of the tangent to a circle is 24 cm and the distance of Q from the centre is 25 cm. Find the radius.', hi: 'एक बिंदु Q से वृत्त पर स्पर्श रेखा की लंबाई 24 cm तथा Q की केंद्र से दूरी 25 cm है। वृत्त की त्रिज्या ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: By Theorem 10.1, ∠OPQ = 90° (right triangle).', hi: 'चरण 1: प्रमेय 10.1 के अनुसार ∠OPQ = 90°।' },
          { en: 'Step 2: r² + 24² = 25² ⇒ r² = 625 − 576 = 49.', hi: 'चरण 2: r² + 24² = 25² ⇒ r² = 625 − 576 = 49।' },
          { en: 'Step 3: r = √49 = 7 cm.', hi: 'चरण 3: r = √49 = 7 cm।' },
        ],
        finalAnswer: { en: 'Radius = 7 cm', hi: 'त्रिज्या = 7 cm' },
      },
    ],
    questions: [
      {
        id: 'm10-q1',
        qType: 'mcq',
        question: { en: 'How many parallel tangents can a circle have at the most?', hi: 'एक वृत्त की अधिकतम कितनी समांतर स्पर्श रेखाएँ हो सकती हैं?' },
        options: { en: ['1', '2', '4', 'Infinite'], hi: ['1', '2', '4', 'अपरिमित'] },
        correctIndex: 1,
        answer: { en: '2', hi: '2' },
        explanation: { en: 'At the endpoints of any diameter, only 2 tangents can be parallel to each other.', hi: 'किसी व्यास के दोनों सिरों पर केवल 2 समांतर स्पर्श रेखाएँ हो सकती हैं।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'math-ch11',
    subjectId: 'math',
    branch: { en: 'Mensuration', hi: 'क्षेत्रमिति' },
    chapterNumber: 11,
    title: { en: 'Areas Related to Circles', hi: 'वृत्तों से संबंधित क्षेत्रफल' },
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: {
      en: 'Calculate length of an arc, area of minor & major sectors, and area of circular segments using central angle θ.',
      hi: 'केंद्रीय कोण θ की सहायता से चाप की लंबाई, लघु व दीर्घ त्रिज्यखंड का क्षेत्रफल तथा वृत्तखंड का क्षेत्रफल।',
    },
    detailedNotes: [
      {
        heading: { en: 'Sectors & Segments', hi: 'त्रिज्यखंड एवं वृत्तखंड' },
        body: {
          en: 'A sector is bounded by two radii and an arc, whereas a segment is bounded by a chord and its corresponding arc.',
          hi: 'दो त्रिज्याओं व संगत चाप से घिरा क्षेत्र त्रिज्यखंड तथा जीवा व चाप से घिरा क्षेत्र वृत्तखंड कहलाता है।',
        },
        keyPoints: [
          { en: 'Area of Sector = (θ/360°) × πr²', hi: 'त्रिज्यखंड का क्षेत्रफल = (θ/360°) × πr²' },
          { en: 'Length of Arc = (θ/360°) × 2πr', hi: 'चाप की लंबाई = (θ/360°) × 2πr' },
          { en: 'Area of Minor Segment = Area of Sector − Area of △OAB', hi: 'लघु वृत्तखंड का क्षेत्रफल = त्रिज्यखंड का क्षेत्रफल − △OAB का क्षेत्रफल' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Circle Parts', hi: 'वृत्त के भाग' }, color: 'green', points: [{ en: 'Sector = (θ/360°)πr²', hi: 'त्रिज्यखंड = (θ/360°)πr²' }, { en: 'Arc = (θ/360°)2πr', hi: 'चाप = (θ/360°)2πr' }] },
    ],
    definitions: [
      { term: { en: 'Minor Sector', hi: 'लघु त्रिज्यखंड' }, meaning: { en: 'A sector with central angle θ less than 180°.', hi: '180° से कम केंद्रीय कोण वाला त्रिज्यखंड।' } },
    ],
    formulas: [
      { label: { en: 'Sector Area', hi: 'त्रिज्यखंड क्षेत्रफल' }, expression: 'A = (θ / 360°) × πr²' },
      { label: { en: 'Arc Length', hi: 'चाप की लंबाई' }, expression: 'l = (θ / 360°) × 2πr' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 11.1 Q1',
        problem: { en: 'Find the area of a sector of a circle with radius 6 cm if angle of the sector is 60°.', hi: '6 cm त्रिज्या वाले एक वृत्त के एक त्रिज्यखंड का क्षेत्रफल ज्ञात कीजिए जिसका कोण 60° है।' },
        steps: [
          { en: 'Step 1: Area = (60°/360°) × (22/7) × 6 × 6.', hi: 'चरण 1: क्षेत्रफल = (60°/360°) × (22/7) × 6 × 6।' },
          { en: 'Step 2: = (1/6) × (22/7) × 36 = 132/7 cm².', hi: 'चरण 2: = (1/6) × (22/7) × 36 = 132/7 cm²।' },
        ],
        finalAnswer: { en: '132/7 cm² (≈ 18.86 cm²)', hi: '132/7 cm² (≈ 18.86 cm²)' },
      },
    ],
    questions: [
      {
        id: 'm11-q1',
        qType: 'mcq',
        question: { en: 'Angle swept by the minute hand of a clock in 5 minutes is:', hi: 'घड़ी की मिनट की सुई द्वारा 5 मिनट में रचित कोण होता है:' },
        options: { en: ['15°', '30°', '45°', '60°'], hi: ['15°', '30°', '45°', '60°'] },
        correctIndex: 1,
        answer: { en: '30°', hi: '30°' },
        explanation: { en: 'In 60 min → 360°, so in 1 min → 6°, hence in 5 min → 30°.', hi: '60 मिनट में 360°, अतः 5 मिनट में (360/60)×5 = 30°।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'math-ch12',
    subjectId: 'math',
    branch: { en: 'Mensuration', hi: 'क्षेत्रमिति' },
    chapterNumber: 12,
    title: { en: 'Surface Areas and Volumes', hi: 'पृष्ठीय क्षेत्रफल और आयतन' },
    boards: ALL_BOARDS,
    estimatedMinutes: 40,
    summary: {
      en: 'Calculate combined surface areas and volumes of 3D composite solids (capsules, tents, toys made from cones, cylinders, spheres, and hemispheres).',
      hi: 'ठोसों के संयोजन (शंकु, बेलन, गोला, अर्धगोला से बने कैप्सूल, तंबू व खिलौने) का पृष्ठीय क्षेत्रफल और आयतन।',
    },
    visual: {
      kind: 'image',
      imageUrl: MATH_GEOMETRY_IMAGE,
      title: { en: '3D Geometric Solids — Cone, Cylinder, Sphere & Pyramid', hi: 'त्रिविमीय ज्यामितीय ठोस — शंकु, बेलन, गोला एवं पिरामिड' },
      caption: {
        en: 'Visual reference comparing radii (R), heights (H), and circular bases of standard Class 10 3D solids on a coordinate plane.',
        hi: 'निर्देशांक तल पर कक्षा 10 के प्रमुख त्रिविमीय ठोसों की त्रिज्या (R), ऊँचाई (H) एवं आधार का दृश्य तुलना चित्र।',
      },
    },
    detailedNotes: [
      {
        heading: { en: 'Combination of Solids Rule', hi: 'ठोसों के संयोजन का नियम' },
        body: {
          en: 'When two solids are joined, total Volume is simply the sum of individual volumes, whereas Total Surface Area includes ONLY the visible outer surfaces (add CSAs, omit hidden joined faces!).',
          hi: 'दो ठोसों को जोड़ने पर कुल आयतन दोनों के आयतनों का योग होता है, किंतु पृष्ठीय क्षेत्रफल में केवल बाहरी दृश्य पृष्ठ ही जोड़े जाते हैं।',
        },
        keyPoints: [
          { en: 'Cylinder: CSA = 2πrh, Volume = πr²h', hi: 'बेलन: वक्र पृष्ठ = 2πrh, आयतन = πr²h' },
          { en: 'Cone: l = √(r² + h²), CSA = πrl, Volume = (1/3)πr²h', hi: 'शंकु: l = √(r² + h²), वक्र पृष्ठ = πrl, आयतन = (1/3)πr²h' },
          { en: 'Hemisphere: CSA = 2πr², TSA = 3πr², Volume = (2/3)πr³', hi: 'अर्धगोला: वक्र पृष्ठ = 2πr², कुल पृष्ठ = 3πr², आयतन = (2/3)πr³' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Curved Surface Areas', hi: 'वक्र पृष्ठीय क्षेत्रफल' }, color: 'blue', points: [{ en: 'Cylinder 2πrh | Cone πrl', hi: 'बेलन 2πrh | शंकु πrl' }, { en: 'Sphere 4πr² | Hemisphere 2πr²', hi: 'गोला 4πr² | अर्धगोला 2πr²' }] },
      { heading: { en: 'Volumes', hi: 'आयतन सूत्र' }, color: 'purple', points: [{ en: 'Cylinder πr²h | Cone ⅓πr²h', hi: 'बेलन πr²h | शंकु ⅓πr²h' }, { en: 'Sphere ⁴⁄₃πr³ | Hemi ⅔πr³', hi: 'गोला ⁴⁄₃πr³ | अर्धगोला ⅔πr³' }] },
    ],
    definitions: [
      { term: { en: 'Slant Height (l)', hi: 'तिर्यक ऊँचाई (l)' }, meaning: { en: 'Distance from apex of a cone to any point on its circular base: l = √(r² + h²).', hi: 'शंकु के शीर्ष से आधार की परिधि तक की तिरछी दूरी: l = √(r² + h²)।' } },
    ],
    formulas: [
      { label: { en: 'Cylinder Volume / CSA', hi: 'बेलन आयतन / वक्र पृष्ठ' }, expression: 'V = πr²h  |  CSA = 2πrh' },
      { label: { en: 'Cone Volume / CSA', hi: 'शंकु आयतन / वक्र पृष्ठ' }, expression: 'V = (1/3)πr²h  |  CSA = πrl' },
      { label: { en: 'Sphere Volume / SA', hi: 'गोला आयतन / पृष्ठ' }, expression: 'V = (4/3)πr³  |  SA = 4πr²' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 12.1 Q1',
        problem: { en: '2 cubes each of volume 64 cm³ are joined end to end. Find the surface area of the resulting cuboid.', hi: 'दो घनों, जिनमें से प्रत्येक का आयतन 64 cm³ है, के संलग्न फलकों को मिलाकर एक घनाभ बनाया जाता है। इसका पृष्ठीय क्षेत्रफल ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: Side of each cube a = ∛64 = 4 cm.', hi: 'चरण 1: प्रत्येक घन की भुजा a = ∛64 = 4 cm।' },
          { en: 'Step 2: Resulting cuboid dimensions: l = 4 + 4 = 8 cm, b = 4 cm, h = 4 cm.', hi: 'चरण 2: घनाभ की विमाएँ: l = 8 cm, b = 4 cm, h = 4 cm।' },
          { en: 'Step 3: TSA = 2(lb + bh + hl) = 2(32 + 16 + 32) = 2 × 80 = 160 cm².', hi: 'चरण 3: कुल पृष्ठीय क्षेत्रफल = 2(32 + 16 + 32) = 160 cm²।' },
        ],
        finalAnswer: { en: '160 cm²', hi: '160 cm²' },
      },
    ],
    questions: [
      {
        id: 'm12-q1',
        qType: 'mcq',
        question: { en: 'The ratio of volumes of a cone and cylinder having the same base radius and equal height is:', hi: 'समान आधार त्रिज्या और समान ऊँचाई वाले शंकु व बेलन के आयतनों का अनुपात है:' },
        options: { en: ['1 : 2', '1 : 3', '3 : 1', '2 : 3'], hi: ['1 : 2', '1 : 3', '3 : 1', '2 : 3'] },
        correctIndex: 1,
        answer: { en: '1 : 3', hi: '1 : 3' },
        explanation: { en: '((1/3)πr²h) / (πr²h) = 1 : 3.', hi: '((1/3)πr²h) / (πr²h) = 1 : 3।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'math-ch13',
    subjectId: 'math',
    branch: { en: 'Statistics & Probability', hi: 'सांख्यिकी व प्रायिकता' },
    chapterNumber: 13,
    title: { en: 'Statistics', hi: 'सांख्यिकी' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Compute Mean (Direct, Assumed Mean, Step-Deviation), Mode, and Median for grouped frequency distributions plus the Empirical Relationship.',
      hi: 'वर्गीकृत आँकड़ों का माध्य (प्रत्यक्ष, कल्पित माध्य व पग-विचलन विधि), बहुलक और माध्यक तथा तीनों में आनुभविक संबंध।',
    },
    detailedNotes: [
      {
        heading: { en: 'Measures of Central Tendency for Grouped Data', hi: 'वर्गीकृत आँकड़ों की केंद्रीय प्रवृत्ति की मापें' },
        body: {
          en: 'Class Mark xᵢ = (Upper limit + Lower limit)/2. Always convert inclusive classes (e.g., 10–19, 20–29) to continuous classes (9.5–19.5) before finding Median or Mode.',
          hi: 'वर्ग चिह्न xᵢ = (ऊपरी सीमा + निचली सीमा)/2। माध्यक या बहुलक निकालते समय वर्ग अंतराल सदैव सतत होने चाहिए।',
        },
        keyPoints: [
          { en: 'Empirical Formula: 3 Median = Mode + 2 Mean', hi: 'आनुभविक संबंध: 3 माध्यक = बहुलक + 2 माध्य' },
          { en: 'Modal Class = class with maximum frequency f₁.', hi: 'बहुलक वर्ग = अधिकतम बारंबारता f₁ वाला वर्ग।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: '3 Central Measures', hi: '3 केंद्रीय मापें' }, color: 'blue', points: [{ en: 'Mean, Median, Mode', hi: 'माध्य, माध्यक, बहुलक' }, { en: '3 Median = Mode + 2 Mean', hi: '3 माध्यक = बहुलक + 2 माध्य' }] },
    ],
    definitions: [
      { term: { en: 'Cumulative Frequency (cf)', hi: 'संचयी बारंबारता (cf)' }, meaning: { en: 'Running total of frequencies up to a given class interval, used to locate the median class.', hi: 'किसी वर्ग अंतराल तक सभी बारंबारताओं का क्रमिक योग, जिसका उपयोग माध्यक वर्ग खोजने में होता है।' } },
    ],
    formulas: [
      { label: { en: 'Direct Mean', hi: 'प्रत्यक्ष माध्य' }, expression: 'x̄ = Σfᵢxᵢ / Σfᵢ' },
      { label: { en: 'Mode', hi: 'बहुलक' }, expression: 'Mode = l + [ (f₁ - f₀) / (2f₁ - f₀ - f₂) ] × h' },
      { label: { en: 'Median', hi: 'माध्यक' }, expression: 'Median = l + [ (n/2 - cf) / f ] × h' },
      { label: { en: 'Empirical Relation', hi: 'आनुभविक सूत्र' }, expression: '3 Median = Mode + 2 Mean' },
    ],
    exercises: [
      {
        exerciseRef: 'Board Exam Formula Application',
        problem: { en: 'If Mean = 24 and Median = 26, find the Mode using empirical relationship.', hi: 'यदि माध्य = 24 तथा माध्यक = 26 हो, तो आनुभविक संबंध से बहुलक ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: Mode = 3 Median − 2 Mean.', hi: 'चरण 1: बहुलक = 3 माध्यक − 2 माध्य।' },
          { en: 'Step 2: Mode = 3(26) − 2(24) = 78 − 48 = 30.', hi: 'चरण 2: बहुलक = 3(26) − 2(24) = 78 − 48 = 30।' },
        ],
        finalAnswer: { en: 'Mode = 30', hi: 'बहुलक = 30' },
      },
    ],
    questions: [
      {
        id: 'm13-q1',
        qType: 'mcq',
        question: { en: 'The empirical relation between Mean, Median, and Mode is:', hi: 'माध्य, माध्यक और बहुलक के बीच आनुभविक संबंध है:' },
        options: { en: ['Mode = 3 Median − 2 Mean', 'Mode = 2 Median − 3 Mean', 'Median = 3 Mode − 2 Mean', 'Mean = 3 Median − 2 Mode'], hi: ['बहुलक = 3 माध्यक − 2 माध्य', 'बहुलक = 2 माध्यक − 3 माध्य', 'माध्यक = 3 बहुलक − 2 माध्य', 'माध्य = 3 माध्यक − 2 बहुलक'] },
        correctIndex: 0,
        answer: { en: 'Mode = 3 Median − 2 Mean', hi: 'बहुलक = 3 माध्यक − 2 माध्य' },
        explanation: { en: 'Standard identity: 3 Median = Mode + 2 Mean ⇒ Mode = 3 Median − 2 Mean.', hi: 'मानक सूत्र: 3 माध्यक = बहुलक + 2 माध्य।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'math-ch14',
    subjectId: 'math',
    branch: { en: 'Statistics & Probability', hi: 'सांख्यिकी व प्रायिकता' },
    chapterNumber: 14,
    title: { en: 'Probability', hi: 'प्रायिकता' },
    boards: ALL_BOARDS,
    estimatedMinutes: 25,
    summary: {
      en: 'Classical theoretical probability P(E) for coins, dice, deck of 52 playing cards, sure/impossible events, and complementary events.',
      hi: 'सिक्के, पासे, 52 ताश के पत्तों की गड्डी, निश्चित व असंभव घटनाओं तथा पूरक घटनाओं की सैद्धांतिक प्रायिकता।',
    },
    detailedNotes: [
      {
        heading: { en: 'Theoretical Probability & 52-Card Deck Breakdown', hi: 'सैद्धांतिक प्रायिकता एवं 52 ताश के पत्तों का विभाजन' },
        body: {
          en: 'Probability always satisfies 0 ≤ P(E) ≤ 1. A standard deck of 52 cards has 26 Red (13 Hearts, 13 Diamonds) and 26 Black (13 Spades, 13 Clubs), with 12 Face Cards (4 Kings, 4 Queens, 4 Jacks).',
          hi: 'प्रायिकता सदैव 0 और 1 के बीच होती है। 52 ताश के पत्तों में 26 लाल, 26 काले तथा कुल 12 तस्वीर वाले (Face) पत्ते होते हैं।',
        },
        keyPoints: [
          { en: 'P(E) + P(not E) = 1', hi: 'P(E) + P(E नहीं) = 1' },
          { en: 'Sure event P = 1; Impossible event P = 0; Probability can NEVER be negative or > 1.', hi: 'निश्चित घटना P = 1; असंभव घटना P = 0; प्रायिकता कभी ऋणात्मक या 1 से अधिक नहीं हो सकती।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Probability Bounds', hi: 'प्रायिकता सीमाएँ' }, color: 'green', points: [{ en: '0 ≤ P(E) ≤ 1', hi: '0 ≤ P(E) ≤ 1' }, { en: '52 Cards: 12 Face, 4 Aces', hi: '52 पत्ते: 12 फेस कार्ड, 4 इक्के' }] },
    ],
    definitions: [
      { term: { en: 'Elementary Event', hi: 'प्रारंभिक घटना' }, meaning: { en: 'An event having only one outcome of the experiment. Sum of probabilities of all elementary events = 1.', hi: 'वह घटना जिसका केवल एक ही परिणाम हो। सभी प्रारंभिक घटनाओं की प्रायिकताओं का योग 1 होता है।' } },
    ],
    formulas: [
      { label: { en: 'Theoretical Probability', hi: 'सैद्धांतिक प्रायिकता' }, expression: 'P(E) = Favourable Outcomes / Total Outcomes' },
      { label: { en: 'Complementary Event', hi: 'पूरक घटना' }, expression: 'P(Ē) = 1 - P(E)' },
    ],
    exercises: [
      {
        exerciseRef: 'NCERT Ex 14.1 Q14',
        problem: { en: 'One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting (i) a king of red colour, (ii) a face card.', hi: '52 पत्तों की अच्छी प्रकार फेंटी गई गड्डी में से एक पत्ता निकाला जाता है। प्रायिकता ज्ञात कीजिए: (i) लाल रंग का बादशाह, (ii) एक फेस कार्ड।' },
        steps: [
          { en: 'Step 1: Total outcomes = 52.', hi: 'चरण 1: कुल संभावित परिणाम = 52।' },
          { en: 'Step 2: Red kings = 2 (Heart & Diamond) ⇒ P = 2/52 = 1/26.', hi: 'चरण 2: लाल रंग के बादशाह = 2 ⇒ P = 2/52 = 1/26।' },
          { en: 'Step 3: Total face cards = 12 (J, Q, K × 4 suits) ⇒ P = 12/52 = 3/13.', hi: 'चरण 3: कुल फेस कार्ड = 12 ⇒ P = 12/52 = 3/13।' },
        ],
        finalAnswer: { en: '(i) 1/26, (ii) 3/13', hi: '(i) 1/26, (ii) 3/13' },
      },
    ],
    questions: [
      {
        id: 'm14-q1',
        qType: 'mcq',
        question: { en: 'Which of the following CANNOT be the probability of an event?', hi: 'निम्नलिखित में से कौन-सी संख्या किसी घटना की प्रायिकता नहीं हो सकती?' },
        options: { en: ['2/3', '−1.5', '15%', '0.7'], hi: ['2/3', '−1.5', '15%', '0.7'] },
        correctIndex: 1,
        answer: { en: '−1.5', hi: '−1.5' },
        explanation: { en: 'Probability can never be negative (0 ≤ P(E) ≤ 1).', hi: 'प्रायिकता कभी भी ऋणात्मक नहीं हो सकती (0 ≤ P(E) ≤ 1)।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'ALL BOARDS PYQ',
      },
    ],
  },
];
