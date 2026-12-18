import { Chapter } from '../types';
import {
  HEART_DIAGRAM_IMAGE,
  MOTOR_DIAGRAM_IMAGE,
  PLANT_DIAGRAM_IMAGE,
} from './boardsAndSubjects';

const ALL_BOARDS: ('cbse' | 'up' | 'bihar' | 'mp' | 'rbse' | 'maharashtra')[] = [
  'cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra',
];

export const SCIENCE_CHAPTERS: Chapter[] = [
  {
    id: 'sci-ch1',
    subjectId: 'science',
    branch: { en: 'Chemistry', hi: 'रसायन विज्ञान' },
    chapterNumber: 1,
    title: { en: 'Chemical Reactions and Equations', hi: 'रासायनिक अभिक्रियाएँ एवं समीकरण' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Balancing chemical equations using Law of Conservation of Mass, 5 core reaction types (Combination, Decomposition, Displacement, Double Displacement, Redox), Corrosion, and Rancidity.',
      hi: 'द्रव्यमान संरक्षण नियम द्वारा रासायनिक समीकरण संतुलन, 5 प्रमुख अभिक्रिया प्रकार (संयोजन, वियोजन, विस्थापन, द्विविस्थापन, उपचयन-अपचयन), संक्षारण एवं विकृतगंधिता।',
    },
    detailedNotes: [
      {
        heading: { en: 'Types of Chemical Reactions & Balanced Equations', hi: 'रासायनिक अभिक्रियाओं के प्रकार व संतुलित समीकरण' },
        body: {
          en: 'A balanced chemical equation has an equal number of atoms of each element on both reactant and product sides. Exothermic reactions release heat (respiration, burning of natural gas), while endothermic reactions absorb heat (thermal decomposition of CaCO₃).',
          hi: 'संतुलित रासायनिक समीकरण में अभिकारकों तथा उत्पादों के दोनों ओर प्रत्येक तत्व के परमाणुओं की संख्या समान होती है। ऊष्माक्षेपी अभिक्रिया में ऊष्मा निकलती है तथा ऊष्माशोषी में अवशोषित होती है।',
        },
        keyPoints: [
          { en: 'Combination: CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat (Slaked lime)', hi: 'संयोजन: CaO(s) + H₂O(l) → Ca(OH)₂(aq) + ऊष्मा (बुझा चूना)' },
          { en: 'Thermal Decomposition: 2FeSO₄(s) —Heat→ Fe₂O₃(s) + SO₂(g) + SO₃(g)', hi: 'ऊष्मीय वियोजन: 2FeSO₄(s) —ऊष्मा→ Fe₂O₃(s) + SO₂(g) + SO₃(g)' },
          { en: 'Photolytic Decomposition: 2AgCl(s) —Sunlight→ 2Ag(s) + Cl₂(g) (used in B&W photography)', hi: 'प्रकाशीय वियोजन: 2AgCl(s) —सूर्य प्रकाश→ 2Ag(s) + Cl₂(g) (श्वेत-श्याम फोटोग्राफी)' },
          { en: 'Displacement: Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s) (blue turns pale green)', hi: 'विस्थापन: Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s) (नीला विलयन हल्का हरा हो जाता है)' },
          { en: 'Double Displacement (Precipitation): Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq)', hi: 'द्विविस्थापन (अवक्षेपण): Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq)' },
        ],
      },
    ],
    practicalActivity: {
      title: { en: 'Activity 1.1: Burning Magnesium Ribbon in Air', hi: 'क्रियाकलाप 1.1: वायु में मैग्नीशियम रिबन का दहन' },
      aim: { en: 'Observe combination reaction forming white magnesium oxide ash.', hi: 'सफेद मैग्नीशियम ऑक्साइड बनने की संयोजन अभिक्रिया का अवलोकन करना।' },
      procedure: [
        { en: 'Clean a 2 cm magnesium ribbon with sandpaper to remove the basic magnesium carbonate layer.', hi: '2 cm मैग्नीशियम रिबन को रेगमाल से रगड़कर साफ करें ताकि ऑक्साइड/कार्बोनेट की परत हट जाए।' },
        { en: 'Hold with tongs and burn over a spirit lamp away from eyes.', hi: 'चिमटे से पकड़कर बर्नर की लौ में आँखों से दूर रखकर जलाएँ।' },
        { en: 'Collect the white ash in a watch-glass: 2Mg(s) + O₂(g) → 2MgO(s).', hi: 'वॉच-ग्लास में सफेद चूर्ण (MgO) एकत्र करें: 2Mg(s) + O₂(g) → 2MgO(s)।' },
      ],
      observation: { en: 'Magnesium burns with a dazzling white flame and transforms into white MgO powder.', hi: 'मैग्नीशियम चमकदार श्वेत ज्वाला के साथ जलता है और सफेद MgO चूर्ण बनाता है।' },
    },
    mindMap: [
      { heading: { en: 'Redox Reactions', hi: 'रेडॉक्स अभिक्रिया' }, color: 'green', points: [{ en: 'Oxidation = Gain O₂ / Loss H₂', hi: 'उपचयन = O₂ की वृद्धि / H₂ का ह्रास' }, { en: 'Reduction = Loss O₂ / Gain H₂', hi: 'अपचयन = O₂ का ह्रास / H₂ की वृद्धि' }] },
      { heading: { en: 'Everyday Effects', hi: 'दैनिक जीवन में प्रभाव' }, color: 'orange', points: [{ en: 'Corrosion (Rusting of Iron)', hi: 'संक्षारण (लोहे पर जंग)' }, { en: 'Rancidity (Prevented by N₂ gas)', hi: 'विकृतगंधिता (N₂ गैस से बचाव)' }] },
    ],
    definitions: [
      { term: { en: 'Rancidity', hi: 'विकृतगंधिता' }, meaning: { en: 'Aerial oxidation of fats and oils in food resulting in unpleasant smell and taste; prevented by flushing chips packets with nitrogen.', hi: 'वसायुक्त एवं तैलीय खाद्य पदार्थों का उपचयन होने से स्वाद व गंध का बदलना; चिप्स की थैलियों में नाइट्रोजन गैस भरकर इसे रोका जाता है।' } },
    ],
    formulas: [
      { label: { en: 'Redox Example', hi: 'रेडॉक्स उदाहरण' }, expression: 'CuO + H₂ —Heat→ Cu + H₂O' },
      { label: { en: 'White-washing Reaction', hi: 'सफेदी अभिक्रिया' }, expression: 'Ca(OH)₂ + CO₂ → CaCO₃(s) + H₂O' },
    ],
    questions: [
      {
        id: 's1-q1',
        qType: 'mcq',
        question: { en: 'In the reaction Fe₂O₃ + 2Al → Al₂O₃ + 2Fe, which type of reaction is shown?', hi: 'अभिक्रिया Fe₂O₃ + 2Al → Al₂O₃ + 2Fe किस प्रकार की अभिक्रिया है?' },
        options: { en: ['Combination', 'Double displacement', 'Decomposition', 'Displacement'], hi: ['संयोजन', 'द्विविस्थापन', 'वियोजन', 'विस्थापन'] },
        correctIndex: 3,
        answer: { en: 'Displacement reaction', hi: 'विस्थापन अभिक्रिया' },
        explanation: { en: 'More reactive Aluminium displaces Iron from Iron(III) oxide (Thermite reaction).', hi: 'अधिक अभिक्रियाशील ऐलुमिनियम, आयरन ऑक्साइड से लोहे को विस्थापित करता है।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'NCERT / ALL BOARDS',
      },
      {
        id: 's1-q2',
        qType: 'sa',
        question: { en: 'Why is respiration considered an exothermic reaction?', hi: 'श्वसन को ऊष्माक्षेपी अभिक्रिया क्यों कहते हैं?' },
        answer: {
          en: 'During respiration, glucose combines with oxygen in body cells to release energy needed for life processes: C₆H₁₂O₆(aq) + 6O₂(aq) → 6CO₂(aq) + 6H₂O(l) + Energy.',
          hi: 'श्वसन के दौरान कोशिकाओं में ग्लूकोज ऑक्सीजन से संयोग कर ऊर्जा मुक्त करता है: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ऊर्जा।',
        },
        marks: 2,
        isImportant: true,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'sci-ch2',
    subjectId: 'science',
    branch: { en: 'Chemistry', hi: 'रसायन विज्ञान' },
    chapterNumber: 2,
    title: { en: 'Acids, Bases and Salts', hi: 'अम्ल, क्षारक एवं लवण' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Indicators, reactions of acids/bases with metals and carbonates, pH scale (0–14) in daily life, Chlor-Alkali process, and key industrial salts (Bleaching Powder, Baking Soda, Washing Soda, Plaster of Paris).',
      hi: 'सूचक, धातु व कार्बोनेट से अभिक्रियाएँ, दैनिक जीवन में pH स्केल का महत्व, क्लोर-क्षार प्रक्रिया तथा प्रमुख लवण (विरंजक चूर्ण, बेकिंग सोडा, धोने का सोडा, प्लास्टर ऑफ पेरिस)।',
    },
    detailedNotes: [
      {
        heading: { en: 'pH Scale & Important Chemical Salts', hi: 'pH स्केल एवं महत्वपूर्ण औद्योगिक लवण' },
        body: {
          en: 'pH measures H⁺ ion concentration: pH < 7 is acidic, pH = 7 is neutral, pH > 7 is basic. Tooth decay starts when mouth pH falls below 5.5; acid rain has pH < 5.6.',
          hi: 'pH किसी विलयन में H⁺ आयन की सांद्रता मापता है: pH < 7 अम्लीय, pH = 7 उदासीन, pH > 7 क्षारीय। मुँह का pH 5.5 से कम होने पर दंत-क्षय प्रारंभ होता है।',
        },
        keyPoints: [
          { en: 'Bleaching Powder: CaOCl₂ — Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O (disinfecting water)', hi: 'विरंजक चूर्ण: CaOCl₂ — जल को रोगाणुमुक्त करने में उपयोगी' },
          { en: 'Baking Soda: NaHCO₃ — mild base used in antacids & baking cakes', hi: 'बेकिंग सोडा: NaHCO₃ — एंटासिड व केक को स्पंजी बनाने में उपयोगी' },
          { en: 'Washing Soda: Na₂CO₃·10H₂O — removes permanent hardness of water', hi: 'धोने का सोडा: Na₂CO₃·10H₂O — जल की स्थायी कठोरता हटाने में उपयोगी' },
          { en: 'Plaster of Paris: CaSO₄·½H₂O — formed by heating gypsum at 373 K', hi: 'प्लास्टर ऑफ पेरिस: CaSO₄·½H₂O — जिप्सम को 373 K पर गर्म करने से बनता है' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: '5 Must-Know Formulas', hi: '5 अनिवार्य रासायनिक सूत्र' }, color: 'green', points: [{ en: 'CaOCl₂ | NaHCO₃ | Na₂CO₃·10H₂O', hi: 'CaOCl₂ | NaHCO₃ | Na₂CO₃·10H₂O' }, { en: 'POP: CaSO₄·½H₂O | Gypsum: CaSO₄·2H₂O', hi: 'POP: CaSO₄·½H₂O | जिप्सम: CaSO₄·2H₂O' }] },
    ],
    definitions: [
      { term: { en: 'Chlor-Alkali Process', hi: 'क्लोर-क्षार प्रक्रिया' }, meaning: { en: 'Electrolysis of aqueous NaCl (brine) producing NaOH (alkali), Cl₂ gas (at anode), and H₂ gas (at cathode).', hi: 'सोडियम क्लोराइड के जलीय विलयन (लवण जल) के विद्युत अपघटन से NaOH, Cl₂ व H₂ प्राप्त करने की प्रक्रिया।' } },
    ],
    formulas: [
      { label: { en: 'Chlor-Alkali Process', hi: 'क्लोर-क्षार समीकरण' }, expression: '2NaCl(aq) + 2H₂O(l) —Electricity→ 2NaOH + Cl₂↑ + H₂↑' },
      { label: { en: 'POP Setting to Gypsum', hi: 'POP से जिप्सम बनना' }, expression: 'CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O' },
    ],
    questions: [
      {
        id: 's2-q1',
        qType: 'mcq',
        question: { en: 'What is the chemical formula of Plaster of Paris?', hi: 'प्लास्टर ऑफ पेरिस का रासायनिक सूत्र क्या है?' },
        options: { en: ['CaSO₄·2H₂O', 'CaSO₄·½H₂O', 'CaOCl₂', 'Na₂CO₃·10H₂O'], hi: ['CaSO₄·2H₂O', 'CaSO₄·½H₂O', 'CaOCl₂', 'Na₂CO₃·10H₂O'] },
        correctIndex: 1,
        answer: { en: 'CaSO₄·½H₂O', hi: 'CaSO₄·½H₂O' },
        explanation: { en: 'Calcium sulphate hemihydrate (CaSO₄·½H₂O) is Plaster of Paris.', hi: 'कैल्शियम सल्फेट हेमीहाइड्रेट (CaSO₄·½H₂O) को प्लास्टर ऑफ पेरिस कहते हैं।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'ALL BOARDS PYQ',
      },
    ],
  },
  {
    id: 'sci-ch3',
    subjectId: 'science',
    branch: { en: 'Chemistry', hi: 'रसायन विज्ञान' },
    chapterNumber: 3,
    title: { en: 'Metals and Non-metals', hi: 'धातु एवं अधातु' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Physical/chemical properties, Amphoteric oxides (Al₂O₃, ZnO), Reactivity Series, Ionic compound properties, Metallurgy (Roasting vs Calcination), and Alloying.',
      hi: 'भौतिक व रासायनिक गुणधर्म, उभयधर्मी ऑक्साइड, सक्रियता श्रेणी, आयनिक यौगिकों के गुण, धातु निष्कर्षण (भर्जन व निस्तापन) तथा मिश्रातु।',
    },
    detailedNotes: [
      {
        heading: { en: 'Reactivity Series & Extraction of Metals', hi: 'सक्रियता श्रेणी एवं धातुओं का निष्कर्षण' },
        body: {
          en: 'Metals at the top (K, Na, Ca, Mg, Al) are extracted by electrolytic reduction of molten chlorides/oxides. Middle-reactivity metals (Zn, Fe, Pb) undergo Roasting (sulphide ores in excess air) or Calcination (carbonate ores in limited air) followed by carbon reduction.',
          hi: 'उच्च अभिक्रियाशील धातुओं का निष्कर्षण विद्युत अपघटन से तथा मध्यम अभिक्रियाशील धातुओं का भर्जन (सल्फाइड अयस्क) या निस्तापन (कार्बोनेट अयस्क) के बाद अपचयन से किया जाता है।',
        },
        keyPoints: [
          { en: 'Amphoteric oxides react with BOTH acids and bases: Al₂O₃ and ZnO.', hi: 'उभयधर्मी ऑक्साइड अम्ल व क्षारक दोनों से अभिक्रिया करते हैं: Al₂O₃ व ZnO।' },
          { en: 'Ionic compounds have high melting points and conduct electricity only in molten/aqueous state.', hi: 'आयनिक यौगिकों के गलनांक उच्च होते हैं और वे गलित या जलीय अवस्था में विद्युत चालक होते हैं।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Roasting vs Calcination', hi: 'भर्जन बनाम निस्तापन' }, color: 'orange', points: [{ en: 'Roasting: Sulphide ore + Excess O₂', hi: 'भर्जन: सल्फाइड अयस्क + अधिक वायु' }, { en: 'Calcination: Carbonate ore + Limited air', hi: 'निस्तापन: कार्बोनेट अयस्क + सीमित वायु' }] },
    ],
    definitions: [
      { term: { en: 'Galvanisation', hi: 'यशदलेपन (गैल्वनीकरण)' }, meaning: { en: 'Coating steel and iron with a thin protective layer of zinc to prevent rusting.', hi: 'लोहे एवं इस्पात को जंग से बचाने के लिए उन पर जिंक की पतली परत चढ़ाने की विधि।' } },
    ],
    formulas: [
      { label: { en: 'Roasting of Zinc Blende', hi: 'जिंक सल्फाइड का भर्जन' }, expression: '2ZnS + 3O₂ —Heat→ 2ZnO + 2SO₂' },
      { label: { en: 'Calcination of Calamine', hi: 'जिंक कार्बोनेट का निस्तापन' }, expression: 'ZnCO₃ —Heat→ ZnO + CO₂' },
    ],
    questions: [
      {
        id: 's3-q1',
        qType: 'mcq',
        question: { en: 'Which of the following is an amphoteric oxide?', hi: 'निम्नलिखित में से कौन-सा एक उभयधर्मी ऑक्साइड है?' },
        options: { en: ['Na₂O', 'Al₂O₃', 'SO₂', 'MgO'], hi: ['Na₂O', 'Al₂O₃', 'SO₂', 'MgO'] },
        correctIndex: 1,
        answer: { en: 'Al₂O₃ (Aluminium oxide)', hi: 'Al₂O₃ (ऐलुमिनियम ऑक्साइड)' },
        explanation: { en: 'Al₂O₃ and ZnO react with both acids and bases to form salt and water.', hi: 'Al₂O₃ अम्ल व क्षारक दोनों से अभिक्रिया कर लवण और जल बनाता है।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'sci-ch4',
    subjectId: 'science',
    branch: { en: 'Chemistry', hi: 'रसायन विज्ञान' },
    chapterNumber: 4,
    title: { en: 'Carbon and its Compounds', hi: 'कार्बन एवं उसके यौगिक' },
    boards: ALL_BOARDS,
    estimatedMinutes: 40,
    summary: {
      en: 'Covalent bonding, Catenation & Tetravalency, Homologous series, Functional groups, IUPAC naming, Ethanol & Ethanoic Acid reactions (Esterification, Saponification), and Soap Micelle cleansing.',
      hi: 'सहसंयोजी आबंध, शृंखलन व चतुःसंयोजकता, समजातीय श्रेणी, प्रकार्यात्मक समूह, IUPAC नामकरण, एथेनॉल व एथेनॉइक अम्ल अभिक्रियाएँ तथा साबुन मिसेल की सफाई प्रक्रिया।',
    },
    detailedNotes: [
      {
        heading: { en: 'Versatile Nature of Carbon & Homologous Series', hi: 'कार्बन की सर्वतोमुखी प्रकृति व समजातीय श्रेणी' },
        body: {
          en: 'Carbon forms millions of compounds due to Catenation (self-linking) and Tetravalency (4 valence electrons). Consecutive members of a homologous series differ by a −CH₂− unit (14 u mass).',
          hi: 'शृंखलन और चतुःसंयोजकता के कारण कार्बन विशाल संख्या में यौगिक बनाता है। समजातीय श्रेणी के क्रमागत सदस्यों में −CH₂− (14 u द्रव्यमान) का अंतर होता है।',
        },
        keyPoints: [
          { en: 'Alkanes: CₙH₂ₙ₊₂ | Alkenes: CₙH₂ₙ | Alkynes: CₙH₂ₙ₋₂', hi: 'ऐल्केन: CₙH₂ₙ₊₂ | ऐल्कीन: CₙH₂ₙ | ऐल्काइन: CₙH₂ₙ₋₂' },
          { en: 'Esterification: Ethanoic acid + Ethanol —Conc. H₂SO₄→ Sweet-smelling Ester + Water.', hi: 'एस्टरीकरण: एथेनॉइक अम्ल + एथेनॉल —सांद्र H₂SO₄→ सुगंधित एस्टर + जल।' },
          { en: 'Detergents work in hard water because they do not form insoluble scum with Ca²⁺/Mg²⁺ ions.', hi: 'अपमार्जक (Detergent) कठोर जल में भी झाग देते हैं क्योंकि Ca²⁺/Mg²⁺ से अघुलनशील स्कम नहीं बनता।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Hydrocarbons', hi: 'हाइड्रोकार्बन' }, color: 'green', points: [{ en: 'Saturated: Single bond (−ane)', hi: 'संतृप्त: एकल आबंध (−ऐन)' }, { en: 'Unsaturated: Double (−ene) / Triple (−yne)', hi: 'असंतृप्त: द्वि (−ईन) / त्रि (−आइन)' }] },
    ],
    definitions: [
      { term: { en: 'Micelle', hi: 'मिसेल (Micelle)' }, meaning: { en: 'Spherical cluster of soap molecules where hydrophobic tails trap oily dirt inside and hydrophilic ionic heads face water outside.', hi: 'साबुन अणुओं का गोलाकार गुच्छा जिसमें जलविरागी सिरा मैल/तेल को भीतर घेरता है और जलरागी सिरा पानी की ओर रहता है।' } },
    ],
    formulas: [
      { label: { en: 'Esterification', hi: 'एस्टरीकरण' }, expression: 'CH₃COOH + C₂H₅OH —H₂SO₄→ CH₃COOC₂H₅ + H₂O' },
      { label: { en: 'Hydrogenation (Vegetable oil → Ghee)', hi: 'हाइड्रोजनीकरण' }, expression: 'Unsaturated Fat + H₂ —Ni Catalyst→ Saturated Fat' },
    ],
    questions: [
      {
        id: 's4-q1',
        qType: 'mcq',
        question: { en: 'Ethane, with molecular formula C₂H₆, has how many covalent bonds?', hi: 'एथेन का आण्विक सूत्र C₂H₆ है। इसमें कितने सहसंयोजी आबंध हैं?' },
        options: { en: ['6 covalent bonds', '7 covalent bonds', '8 covalent bonds', '9 covalent bonds'], hi: ['6 सहसंयोजी आबंध', '7 सहसंयोजी आबंध', '8 सहसंयोजी आबंध', '9 सहसंयोजी आबंध'] },
        correctIndex: 1,
        answer: { en: '7 covalent bonds', hi: '7 सहसंयोजी आबंध' },
        explanation: { en: '1 C–C single bond + 6 C–H single bonds = 7 covalent bonds.', hi: '1 C–C आबंध + 6 C–H आबंध = कुल 7 सहसंयोजी आबंध।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'ALL BOARDS PYQ',
      },
    ],
  },
  {
    id: 'sci-ch5',
    subjectId: 'science',
    branch: { en: 'Biology', hi: 'जीव विज्ञान' },
    chapterNumber: 5,
    title: { en: 'Life Processes (Human Heart & Plant Photosynthesis)', hi: 'जैव प्रक्रम (मानव हृदय एवं प्रकाश संश्लेषण)' },
    boards: ALL_BOARDS,
    estimatedMinutes: 45,
    summary: {
      en: 'Complete study of Nutrition (Photosynthesis, Human Alimentary Canal), Respiration (Aerobic vs Anaerobic), Transportation (Human Double Circulation Heart & Plant Xylem/Phloem), and Excretion (Nephron).',
      hi: 'पोषण (प्रकाश संश्लेषण व मानव पाचन तंत्र), श्वसन (वायवीय व अवायवीय), वहन (मानव हृदय का दोहरा परिसंचरण व पादप ज़ाइलम/फ्लोएम) एवं उत्सर्जन (वृक्काणु/नेफ्रॉन)।',
    },
    visual: {
      kind: 'image',
      imageUrl: HEART_DIAGRAM_IMAGE,
      title: { en: 'Labelled 3D Diagram: Human Heart & Double Circulation', hi: 'रंगीन 3D चित्र: मानव हृदय की संरचना एवं दोहरा परिसंचरण' },
      caption: {
        en: 'Right Atrium (RA) & Right Ventricle (RV) pump deoxygenated blood (blue) to lungs; Left Atrium (LA) & Left Ventricle (LV) pump oxygenated blood (red) via the Aorta to the entire body.',
        hi: 'दायाँ आलिंद (RA) व दायाँ निलय (RV) विऑक्सीजनित रक्त (नीला) फेफड़ों में भेजते हैं; बायाँ आलिंद (LA) व बायाँ निलय (LV) ऑक्सीजनित रक्त (लाल) महाधमनी द्वारा संपूर्ण शरीर में पहुँचाते हैं।',
      },
      callouts: [
        { en: 'Septum prevents mixing of oxygenated & deoxygenated blood', hi: 'विभाजिका (Septum) शुद्ध व अशुद्ध रक्त को मिलने से रोकती है' },
        { en: 'Left Ventricle has thickest muscular wall to pump blood to entire body', hi: 'बाएँ निलय की पेशीय भित्ति सबसे मोटी होती है' },
        { en: 'Valves prevent backward flow of blood during contraction', hi: 'वाल्व संकुचन के समय रक्त के विपरीत प्रवाह को रोकते हैं' },
      ],
    },
    detailedNotes: [
      {
        heading: { en: 'Photosynthesis & Plant Transport (Xylem & Phloem)', hi: 'प्रकाश संश्लेषण एवं पादप परिवहन (ज़ाइलम व फ्लोएम)' },
        body: {
          en: 'Green plants synthesize glucose using sunlight, chlorophyll, CO₂, and H₂O in three events: absorption of light energy, splitting of water into H₂ & O₂, and reduction of CO₂ to carbohydrates.',
          hi: 'हरे पौधे सूर्य प्रकाश, क्लोरोफिल, CO₂ और जल की सहायता से ग्लूकोज का निर्माण करते हैं। ज़ाइलम जल व खनिज का ऊर्ध्वमुखी परिवहन करता है जबकि फ्लोएम भोजन का द्विदिशात्मक स्थानांतरण करता है।',
        },
        keyPoints: [
          { en: '6CO₂ + 12H₂O —Sunlight/Chlorophyll→ C₆H₁₂O₆ + 6O₂ + 6H₂O', hi: '6CO₂ + 12H₂O —सूर्य प्रकाश/क्लोरोफिल→ C₆H₁₂O₆ + 6O₂ + 6H₂O' },
          { en: 'Xylem transports water & minerals upward (transpiration pull); Phloem translocates sucrose using ATP.', hi: 'ज़ाइलम जल व खनिज ऊपर ले जाता है; फ्लोएम ATP की ऊर्जा से भोजन का स्थानांतरण करता है।' },
          { en: 'Human Kidney functional filtration unit is the Nephron (Bowman’s capsule + Glomerulus + Tubule).', hi: 'मानव वृक्क (Kidney) की कार्यात्मक इकाई वृक्काणु (नेफ्रॉन) है।' },
        ],
      },
      {
        heading: { en: 'Human Digestion & Respiration Pathways', hi: 'मानव पाचन एवं श्वसन पथ' },
        body: {
          en: 'Salivary amylase digests starch in mouth; Pepsin digests protein in acidic stomach (HCl); Bile emulsifies fats; Trypsin & Lipase complete digestion in small intestine where Villi maximize absorption.',
          hi: 'लार एमाइलेस स्टार्च पचाता है; आमाशय में HCl व पेप्सिन प्रोटीन पचाते हैं; पित्त रस वसा का इमल्सीकरण करता है तथा क्षुद्रांत्र के दीर्घरोम (Villi) अवशोषण बढ़ाते हैं।',
        },
        keyPoints: [
          { en: 'Aerobic (Mitochondria): Pyruvate → CO₂ + H₂O + 38 ATP', hi: 'वायवीय श्वसन (माइटोकॉन्ड्रिया): पायरुवेट → CO₂ + H₂O + 38 ATP' },
          { en: 'Lack of O₂ in Muscle cells → Lactic Acid + 2 ATP (causes cramps)', hi: 'पेशियों में O₂ अभाव → लैक्टिक अम्ल + 2 ATP (ऐंठन का कारण)' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: '4 Life Processes', hi: '4 मुख्य जैव प्रक्रम' }, color: 'green', points: [{ en: 'Nutrition (Chloroplast / Villi)', hi: 'पोषण (क्लोरोप्लास्ट / दीर्घरोम)' }, { en: 'Respiration (Alveoli / ATP)', hi: 'श्वसन (कूपिकाएँ / ATP)' }] },
      { heading: { en: 'Transport & Excretion', hi: 'वहन व उत्सर्जन' }, color: 'blue', points: [{ en: 'Heart 4-chamber Double Circulation', hi: 'हृदय का 4-कोष्ठीय दोहरा परिसंचरण' }, { en: 'Nephron Ultrafiltration', hi: 'नेफ्रॉन द्वारा निस्यंदन' }] },
    ],
    definitions: [
      { term: { en: 'Double Circulation', hi: 'दोहरा परिसंचरण' }, meaning: { en: 'Blood passes through the human heart twice during each complete cycle (Pulmonary + Systemic circulation), maintaining high oxygen efficiency for warm-blooded mammals.', hi: 'एक पूर्ण चक्र में रक्त का हृदय से दो बार गुजरना (फुफ्फुसीय + दैहिक परिसंचरण), जिससे उच्च ऊर्जा आपूर्ति संभव होती है।' } },
    ],
    formulas: [
      { label: { en: 'Photosynthesis Equation', hi: 'प्रकाश संश्लेषण समीकरण' }, expression: '6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O' },
    ],
    questions: [
      {
        id: 's5-q1',
        qType: 'mcq',
        question: { en: 'The xylem in plants is responsible for:', hi: 'पादप में ज़ाइलम उत्तरदायी है:' },
        options: { en: ['Transport of water', 'Transport of food', 'Transport of amino acids', 'Transport of oxygen'], hi: ['जल का वहन', 'भोजन का वहन', 'अमीनो अम्ल का वहन', 'ऑक्सीजन का वहन'] },
        correctIndex: 0,
        answer: { en: 'Transport of water', hi: 'जल का वहन' },
        explanation: { en: 'Xylem vessels and tracheids carry water and dissolved minerals from roots to leaves.', hi: 'ज़ाइलम जड़ों से पत्तियों तक जल व खनिज लवण पहुँचाता है।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'ALL BOARDS PYQ',
      },
      {
        id: 's5-q2',
        qType: 'la',
        question: { en: 'Explain double circulation in human beings. Why is it necessary?', hi: 'मानव में दोहरे परिसंचरण की व्याख्या कीजिए। यह क्यों आवश्यक है?' },
        answer: {
          en: 'Deoxygenated blood enters Right Atrium → Right Ventricle → Lungs for oxygenation (Pulmonary circulation). Oxygenated blood returns to Left Atrium → Left Ventricle → Aorta → Body organs (Systemic circulation). Complete separation of oxygenated and deoxygenated blood ensures highly efficient oxygen supply needed by warm-blooded mammals to maintain constant body temperature.',
          hi: 'अशुद्ध रक्त दाएँ आलिंद व निलय से फेफड़ों में शुद्ध होने जाता है और शुद्ध रक्त बाएँ आलिंद व निलय से पूरे शरीर में पंप होता है। शुद्ध व अशुद्ध रक्त के अलग रहने से उच्च ऊर्जा व स्थिर शरीर तापमान बनाए रखने में सहायता मिलती है।',
        },
        marks: 5,
        isImportant: true,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'sci-ch6',
    subjectId: 'science',
    branch: { en: 'Biology', hi: 'जीव विज्ञान' },
    chapterNumber: 6,
    title: { en: 'Control and Coordination (Brain, Plant Tropism & Hormones)', hi: 'नियंत्रण एवं समन्वय (मस्तिष्क, पादप हॉर्मोन)' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Neuron synapse transmission, Reflex Arc (Spinal cord), 3 Regions of Human Brain, Plant Tropic Movements & Phytohormones (Auxin, Gibberellin, Cytokinin, ABA), and Human Endocrine System.',
      hi: 'तंत्रिका कोशिका व सिनेप्स, प्रतिवर्ती चाप, मानव मस्तिष्क के 3 भाग, पादप हॉर्मोन (ऑक्सिन, जिबरेलिन, साइटोकाइनिन, ABA) तथा मानव अंतःस्रावी ग्रंथियाँ।',
    },
    visual: {
      kind: 'image',
      imageUrl: PLANT_DIAGRAM_IMAGE,
      title: { en: 'Botanical Cross-Section: Leaf Palisade, Chloroplasts, Xylem & Phloem', hi: 'पादप पत्ती अनुप्रस्थ काट: क्लोरोप्लास्ट, रंध्र, ज़ाइलम एवं फ्लोएम' },
      caption: {
        en: 'Color-coded plant cellular illustration displaying green chlorophyll palisade cells, guard cells/stomata, blue xylem water channels, and golden phloem transport tubes.',
        hi: 'हरे क्लोरोप्लास्ट युक्त पैलिसेड कोशिकाएँ, रंध्र, नीले ज़ाइलम जल संवाहक तथा सुनहरे फ्लोएम भोजन संवाहक का स्पष्ट रंगीन चित्र।',
      },
    },
    detailedNotes: [
      {
        heading: { en: 'Human Brain & Endocrine Glands', hi: 'मानव मस्तिष्क एवं अंतःस्रावी तंत्र' },
        body: {
          en: 'Forebrain (Cerebrum) handles thinking, memory & voluntary actions; Hindbrain’s Cerebellum controls posture/balance while Medulla controls involuntary functions (heartbeat, BP, salivation).',
          hi: 'अग्र-मस्तिष्क (प्रमस्तिष्क) सोचने व स्मरण का केंद्र है; अनुमस्तिष्क शरीर का संतुलन तथा मेडुला अनैच्छिक क्रियाओं (रक्तदाब, हृदय गति) को नियंत्रित करता है।',
        },
        keyPoints: [
          { en: 'Insulin (Pancreas) lowers blood sugar; deficiency causes Diabetes.', hi: 'इंसुलिन (अग्न्याशय) रक्त शर्करा नियंत्रित करता है; कमी से मधुमेह होता है।' },
          { en: 'Thyroxine (Thyroid) requires Iodine for carbohydrate/protein/fat metabolism; deficiency causes Goitre.', hi: 'थायरॉक्सिन के लिए आयोडीन आवश्यक है; कमी से घेंघा (Goitre) रोग होता है।' },
          { en: 'Adrenaline (Adrenal) is the emergency fight-or-flight hormone.', hi: 'एड्रीनलीन आपातकालीन (लड़ो या भागो) हॉर्मोन है।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Plant Hormones', hi: 'पादप हॉर्मोन' }, color: 'green', points: [{ en: 'Auxin (Phototropism / Tip growth)', hi: 'ऑक्सिन (प्रकाशानुवर्तन)' }, { en: 'Abscisic Acid (Growth inhibitor)', hi: 'एब्सिसिक अम्ल (वृद्धि संदमक)' }] },
    ],
    definitions: [
      { term: { en: 'Synapse', hi: 'सिनेप्स (अंतर्ग्रथन)' }, meaning: { en: 'Microscopic functional gap between the axon terminal of one neuron and dendrite of the next where electrical impulses convert to chemical neurotransmitters.', hi: 'दो तंत्रिका कोशिकाओं के बीच का सूक्ष्म रिक्त स्थान जहाँ विद्युत आवेग रासायनिक संकेत में बदलता है।' } },
    ],
    questions: [
      {
        id: 's6-q1',
        qType: 'mcq',
        question: { en: 'Which part of the brain maintains posture and equilibrium of the body?', hi: 'मस्तिष्क का कौन-सा भाग शरीर की स्थिति तथा संतुलन का अनुरक्षण करता है?' },
        options: { en: ['Cerebrum', 'Cerebellum', 'Medulla', 'Pons'], hi: ['प्रमस्तिष्क', 'अनुमस्तिष्क (Cerebellum)', 'मेडुला', 'पॉन्स'] },
        correctIndex: 1,
        answer: { en: 'Cerebellum', hi: 'अनुमस्तिष्क (Cerebellum)' },
        explanation: { en: 'Cerebellum in the hindbrain coordinates precision voluntary movements and body balance.', hi: 'पश्च-मस्तिष्क का अनुमस्तिष्क शारीरिक संतुलन और सटीक गतियाँ नियंत्रित करता है।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'sci-ch7',
    subjectId: 'science',
    branch: { en: 'Biology', hi: 'जीव विज्ञान' },
    chapterNumber: 7,
    title: { en: 'How do Organisms Reproduce?', hi: 'जीव जनन कैसे करते हैं?' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'DNA copying & variation, Asexual reproduction modes (Fission, Fragmentation, Regeneration, Budding, Vegetative Propagation, Spore Formation), Flowering plant fertilization, and Human Reproductive Health.',
      hi: 'डीएनए प्रतिकृति व विभिन्नता, अलैंगिक जनन विधियाँ (विखंडन, मुकुलन, पुनरुद्भवन, कायिक प्रवर्धन), पुष्पीय पादपों में निषेचन एवं मानव जनन स्वास्थ्य।',
    },
    detailedNotes: [
      {
        heading: { en: 'Asexual vs Sexual Reproduction', hi: 'अलैंगिक एवं लैंगिक जनन' },
        body: {
          en: 'Binary fission occurs in Amoeba & Leishmania; Multiple fission in Plasmodium; Budding in Yeast & Hydra; Regeneration in Planaria; Spore formation in Rhizopus.',
          hi: 'अमीबा में द्विखंडन, प्लाज़्मोडियम में बहुखंडन, हाइड्रा व यीस्ट में मुकुलन, प्लेनेरिया में पुनरुद्भवन तथा राइज़ोपस में बीजाणु समासंघ होता है।',
        },
        keyPoints: [
          { en: 'In flowers: Ovary matures into Fruit; Ovule develops into Seed.', hi: 'पुष्प में अंडाशय (Ovary) फल बनता है तथा बीजांड (Ovule) बीज बनता है।' },
          { en: 'Placenta supplies glucose & oxygen from mother’s blood to embryo and removes wastes.', hi: 'प्लेसेंटा (अपरा) माँ के रुधिर से भ्रूण को ग्लूकोज व ऑक्सीजन पहुँचाता है।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Asexual Examples', hi: 'अलैंगिक जनन उदाहरण' }, color: 'purple', points: [{ en: 'Hydra → Budding | Planaria → Regeneration', hi: 'हाइड्रा → मुकुलन | प्लेनेरिया → पुनरुद्भवन' }] },
    ],
    definitions: [
      { term: { en: 'Pollination', hi: 'परागण (Pollination)' }, meaning: { en: 'Transfer of pollen grains from the anther of a stamen to the stigma of a carpel (Self or Cross pollination).', hi: 'परागकणों का परागकोश से वर्तिकाग्र तक स्थानांतरण।' } },
    ],
    questions: [
      {
        id: 's7-q1',
        qType: 'mcq',
        question: { en: 'Asexual reproduction takes place through budding in:', hi: 'अलैंगिक जनन मुकुलन द्वारा किसमें होता है?' },
        options: { en: ['Amoeba', 'Yeast', 'Plasmodium', 'Leishmania'], hi: ['अमीबा', 'यीस्ट', 'प्लाज़्मोडियम', 'लेश्मानिया'] },
        correctIndex: 1,
        answer: { en: 'Yeast', hi: 'यीस्ट' },
        explanation: { en: 'Yeast and Hydra reproduce asexually by budding.', hi: 'यीस्ट और हाइड्रा में मुकुलन (Budding) द्वारा जनन होता है।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'sci-ch8',
    subjectId: 'science',
    branch: { en: 'Biology', hi: 'जीव विज्ञान' },
    chapterNumber: 8,
    title: { en: 'Heredity', hi: 'आनुवंशिकता' },
    boards: ALL_BOARDS,
    estimatedMinutes: 25,
    summary: {
      en: 'Mendel’s Pea Plant experiments, Dominant vs Recessive traits, Monohybrid (3:1) & Dihybrid (9:3:3:1) ratios, and Human Sex Determination (XX / XY chromosomes).',
      hi: 'मेंडल के मटर प्रयोग, प्रभावी व अप्रभावी लक्षण, एकसंकर (3:1) व द्विसंकर (9:3:3:1) अनुपात तथा मानव में लिंग निर्धारण (XX / XY)।',
    },
    detailedNotes: [
      {
        heading: { en: 'Mendel’s Laws & Human Sex Determination', hi: 'मेंडल के नियम व मानव लिंग निर्धारण' },
        body: {
          en: 'Humans have 23 pairs of chromosomes (22 autosome pairs + 1 sex chromosome pair). Mothers always pass an X chromosome; fathers pass either X (female child XX) or Y (male child XY), giving a 50:50 probability.',
          hi: 'मानव में 23 जोड़े गुणसूत्र होते हैं। माता सदैव X गुणसूत्र देती है; पिता से X मिलने पर लड़की (XX) तथा Y मिलने पर लड़का (XY) होता है।',
        },
        keyPoints: [
          { en: 'Monohybrid F2 Phenotypic ratio = 3:1; Genotypic ratio = 1:2:1 (TT:Tt:tt).', hi: 'एकसंकर F2 लक्षणप्ररूप अनुपात = 3:1; जीनप्ररूप = 1:2:1।' },
          { en: 'Dihybrid F2 Phenotypic ratio = 9 : 3 : 3 : 1 (Independent Assortment).', hi: 'द्विसंकर F2 लक्षणप्ररूप अनुपात = 9 : 3 : 3 : 1 (स्वतंत्र अपव्यूहन)।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Mendel Ratios', hi: 'मेंडल अनुपात' }, color: 'green', points: [{ en: 'Monohybrid F2: 3:1', hi: 'एकसंकर F2: 3:1' }, { en: 'Dihybrid F2: 9:3:3:1', hi: 'द्विसंकर F2: 9:3:3:1' }] },
    ],
    definitions: [
      { term: { en: 'Gene', hi: 'जीन (Gene)' }, meaning: { en: 'Functional segment of DNA on a chromosome that codes for a specific protein and controls an inherited trait.', hi: 'गुणसूत्र पर स्थित DNA का कार्यात्मक खंड जो किसी विशिष्ट लक्षण का नियंत्रण करता है।' } },
    ],
    questions: [
      {
        id: 's8-q1',
        qType: 'mcq',
        question: { en: 'The phenotypic ratio obtained in the F2 generation of Mendel’s dihybrid cross is:', hi: 'मेंडल के द्विसंकर क्रॉस की F2 पीढ़ी में प्राप्त लक्षणप्ररूप अनुपात है:' },
        options: { en: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '2 : 1'], hi: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '2 : 1'] },
        correctIndex: 2,
        answer: { en: '9 : 3 : 3 : 1', hi: '9 : 3 : 3 : 1' },
        explanation: { en: '9 Round-Yellow : 3 Round-Green : 3 Wrinkled-Yellow : 1 Wrinkled-Green.', hi: '9 गोल-पीले : 3 गोल-हरे : 3 झुर्रीदार-पीले : 1 झुर्रीदार-हरे।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'sci-ch9',
    subjectId: 'science',
    branch: { en: 'Physics', hi: 'भौतिक विज्ञान' },
    chapterNumber: 9,
    title: { en: 'Light – Reflection and Refraction', hi: 'प्रकाश – परावर्तन तथा अपवर्तन' },
    boards: ALL_BOARDS,
    estimatedMinutes: 45,
    summary: {
      en: 'Spherical mirror & lens ray diagrams, Cartesian Sign Convention, Mirror & Lens Formulas, Magnification, Snell’s Law, Refractive Index, and Power of Lens (Dioptre) with an interactive Concave Mirror Optics Lab.',
      hi: 'गोलीय दर्पण व लेंस के किरण आरेख, चिह्न परिपाटी, दर्पण व लेंस सूत्र, आवर्धन, स्नेल का नियम, अपवर्तनांक तथा लेंस की क्षमता (डाइऑप्टर) व इंटरैक्टिव दर्पण प्रयोग।',
    },
    visual: {
      kind: 'interactive_optics',
      title: { en: 'Interactive Concave Mirror Ray Optics Simulator', hi: 'इंटरैक्टिव अवतल दर्पण किरण आरेख सिमुलेटर' },
      caption: {
        en: 'Move the object distance (u) slider across Beyond C, At C, Between C & F, and Between F & P to watch live image position (v), magnification, and nature update.',
        hi: 'बिंब दूरी (u) स्लाइडर को C के परे, C पर, C व F के बीच और F व P के बीच घुमाकर प्रतिबिंब की स्थिति (v), आवर्धन और प्रकृति लाइव देखें।',
      },
    },
    detailedNotes: [
      {
        heading: { en: 'Mirror Formula, Lens Formula & Refractive Index', hi: 'दर्पण सूत्र, लेंस सूत्र एवं अपवर्तनांक' },
        body: {
          en: 'Always apply New Cartesian Sign Convention: object distance u is ALWAYS negative; focal length f is negative for Concave mirror/lens and positive for Convex mirror/lens.',
          hi: 'चिह्न परिपाटी के अनुसार बिंब दूरी (u) सदैव ऋणात्मक होती है; अवतल दर्पण/लेंस की फोकस दूरी ऋणात्मक तथा उत्तल दर्पण/लेंस की धनात्मक होती है।',
        },
        keyPoints: [
          { en: 'Mirror Formula: 1/v + 1/u = 1/f  |  Mirror Magnification: m = h′/h = −v/u', hi: 'दर्पण सूत्र: 1/v + 1/u = 1/f  |  आवर्धन: m = h′/h = −v/u' },
          { en: 'Lens Formula: 1/v − 1/u = 1/f  |  Lens Magnification: m = h′/h = +v/u', hi: 'लेंस सूत्र: 1/v − 1/u = 1/f  |  आवर्धन: m = h′/h = +v/u' },
          { en: 'Power of Lens: P = 1 / f(in metres), SI unit = Dioptre (D).', hi: 'लेंस की क्षमता: P = 1 / f(मीटर में), SI मात्रक = डाइऑप्टर (D)।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Sign Convention Quick Check', hi: 'चिह्न परिपाटी संक्षेप' }, color: 'blue', points: [{ en: 'u is ALWAYS negative (−)', hi: 'u सदैव ऋणात्मक (−)' }, { en: 'Concave f (−) | Convex f (+)', hi: 'अवतल f (−) | उत्तल f (+)' }] },
    ],
    definitions: [
      { term: { en: '1 Dioptre (1 D)', hi: '1 डाइऑप्टर (1 D)' }, meaning: { en: 'Power of a lens whose focal length is exactly 1 metre.', hi: 'उस लेंस की क्षमता जिसकी फोकस दूरी 1 मीटर हो।' } },
    ],
    formulas: [
      { label: { en: 'Mirror Formula', hi: 'दर्पण सूत्र' }, expression: '1/v + 1/u = 1/f' },
      { label: { en: 'Lens Formula', hi: 'लेंस सूत्र' }, expression: '1/v - 1/u = 1/f' },
      { label: { en: 'Snell’s Law / Refractive Index', hi: 'स्नेल का नियम / अपवर्तनांक' }, expression: 'n = sin i / sin r = c / v' },
      { label: { en: 'Power of Lens', hi: 'लेंस की क्षमता' }, expression: 'P = 1 / f(m)  [Dioptre]' },
    ],
    exercises: [
      {
        exerciseRef: 'Physics Numerical — Concave Mirror',
        problem: { en: 'An object is placed 20 cm in front of a concave mirror of focal length 15 cm. Find the image position and nature.', hi: '15 cm फोकस दूरी वाले अवतल दर्पण के सामने 20 cm दूरी पर एक बिंब रखा है। प्रतिबिंब की स्थिति और प्रकृति ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: By sign convention, u = −20 cm, f = −15 cm.', hi: 'चरण 1: चिह्न परिपाटी से u = −20 cm, f = −15 cm।' },
          { en: 'Step 2: 1/v = 1/f − 1/u = 1/(−15) − 1/(−20) = −1/15 + 1/20 = (−4 + 3)/60 = −1/60.', hi: 'चरण 2: 1/v = −1/15 + 1/20 = (−4 + 3)/60 = −1/60।' },
          { en: 'Step 3: v = −60 cm. Magnification m = −v/u = −(−60)/(−20) = −3.', hi: 'चरण 3: v = −60 cm। आवर्धन m = −(−60)/(−20) = −3।' },
        ],
        finalAnswer: { en: 'Image forms at 60 cm in front of mirror; Real, Inverted, and 3× Enlarged.', hi: 'प्रतिबिंब दर्पण के सामने 60 cm पर वास्तविक, उल्टा तथा 3 गुना बड़ा बनता है।' },
      },
    ],
    questions: [
      {
        id: 's9-q1',
        qType: 'mcq',
        question: { en: 'Which mirror is used as a rear-view mirror in vehicles to provide a wider field of view?', hi: 'वाहनों में पश्च-दृश्य दर्पण के रूप में किस दर्पण का उपयोग किया जाता है?' },
        options: { en: ['Concave mirror', 'Convex mirror', 'Plane mirror', 'Cylindrical mirror'], hi: ['अवतल दर्पण', 'उत्तल दर्पण', 'समतल दर्पण', 'बेलनाकार दर्पण'] },
        correctIndex: 1,
        answer: { en: 'Convex mirror', hi: 'उत्तल दर्पण' },
        explanation: { en: 'Convex mirror always forms an erect, diminished virtual image with a wide field of view.', hi: 'उत्तल दर्पण सदैव सीधा, छोटा प्रतिबिंब और विस्तृत दृष्टि क्षेत्र देता है।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'ALL BOARDS PYQ',
      },
    ],
  },
  {
    id: 'sci-ch10',
    subjectId: 'science',
    branch: { en: 'Physics', hi: 'भौतिक विज्ञान' },
    chapterNumber: 10,
    title: { en: 'The Human Eye and the Colourful World', hi: 'मानव नेत्र तथा रंगबिरंगा संसार' },
    boards: ALL_BOARDS,
    estimatedMinutes: 30,
    summary: {
      en: 'Structure & Power of Accommodation (Near point 25 cm), Vision Defects (Myopia, Hypermetropia, Presbyopia) & lens corrections, Prism Dispersion (VIBGYOR), Atmospheric Refraction, and Tyndall Scattering.',
      hi: 'मानव नेत्र की समंजन क्षमता (स्पष्ट दृष्टि की न्यूनतम दूरी 25 cm), दृष्टि दोष (निकट, दूर व जरा-दूरदृष्टिता) एवं संशोधन, प्रिज्म विक्षेपण (VIBGYOR), वायुमंडलीय अपवर्तन व प्रकीर्णन।',
    },
    detailedNotes: [
      {
        heading: { en: 'Defects of Vision & Corrections', hi: 'दृष्टि दोष एवं उनका निवारण' },
        body: {
          en: 'The crystalline lens adjusts its focal length via ciliary muscles (Accommodation). When it cannot focus images cleanly on the Retina, corrective spectacles restore sharp vision.',
          hi: 'पक्ष्माभी पेशियों द्वारा अभिनेत्र लेंस की फोकस दूरी बदलने की क्षमता समंजन क्षमता कहलाती है।',
        },
        keyPoints: [
          { en: 'Myopia (Near-sightedness): Image forms IN FRONT of retina → Corrected by Concave Lens.', hi: 'निकट-दृष्टि दोष (Myopia): प्रतिबिंब रेटिना के आगे बनता है → अवतल लेंस से निवारण।' },
          { en: 'Hypermetropia (Far-sightedness): Image forms BEHIND retina → Corrected by Convex Lens.', hi: 'दीर्घ-दृष्टि दोष (Hypermetropia): प्रतिबिंब रेटिना के पीछे बनता है → उत्तल लेंस से निवारण।' },
          { en: 'Presbyopia (age-related weakening of ciliary muscles) → Corrected by Bifocal Lens.', hi: 'जरा-दूरदृष्टिता → द्विफोकसी लेंस (Bifocal) से निवारण।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Natural Optical Phenomena', hi: 'प्राकृतिक प्रकाशीय घटनाएँ' }, color: 'purple', points: [{ en: 'Twinkling Stars → Atmospheric Refraction', hi: 'तारों का टिमटिमाना → वायुमंडलीय अपवर्तन' }, { en: 'Blue Sky → Rayleigh Scattering', hi: 'नीला आकाश → प्रकाश का प्रकीर्णन' }] },
    ],
    definitions: [
      { term: { en: 'Dispersion of Light', hi: 'प्रकाश का वर्ण विक्षेपण' }, meaning: { en: 'Splitting of white light into its 7 constituent colours (VIBGYOR) upon passing through a glass prism.', hi: 'श्वेत प्रकाश का काँच के प्रिज्म से गुजरने पर सात रंगों (VIBGYOR) में विभक्त होना।' } },
    ],
    questions: [
      {
        id: 's10-q1',
        qType: 'mcq',
        question: { en: 'The least distance of distinct vision for a young adult with normal vision is about:', hi: 'सामान्य दृष्टि के वयस्क के लिए सुस्पष्ट दर्शन की अल्पतम दूरी होती है:' },
        options: { en: ['25 m', '2.5 cm', '25 cm', '2.5 m'], hi: ['25 m', '2.5 cm', '25 cm', '2.5 m'] },
        correctIndex: 2,
        answer: { en: '25 cm', hi: '25 cm' },
        explanation: { en: 'Near point of normal human eye is 25 cm and far point is infinity.', hi: 'सामान्य नेत्र का निकट बिंदु 25 cm तथा दूर बिंदु अनंत होता है।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'sci-ch11',
    subjectId: 'science',
    branch: { en: 'Physics', hi: 'भौतिक विज्ञान' },
    chapterNumber: 11,
    title: { en: 'Electricity (Ohm’s Law, Circuits & Power)', hi: 'विद्युत (ओम का नियम, परिपथ एवं शक्ति)' },
    boards: ALL_BOARDS,
    estimatedMinutes: 45,
    summary: {
      en: 'Electric Current, Potential Difference, Ohm’s Law (V = IR), Resistivity, Series vs Parallel Resistor combinations, Joule’s Law of Heating (H = I²Rt), and Commercial Unit kWh with a live Ohm’s Law Circuit Lab.',
      hi: 'विद्युत धारा, विभवांतर, ओम का नियम (V = IR), प्रतिरोधकता, श्रेणीक्रम व पार्श्वक्रम संयोजन, जूल का तापन नियम एवं व्यावसायिक मात्रक kWh व लाइव परिपथ सिमुलेटर।',
    },
    visual: {
      kind: 'interactive_ohms',
      title: { en: 'Interactive Ohm’s Law & Electric Power Circuit Lab', hi: 'इंटरैक्टिव ओम का नियम एवं विद्युत शक्ति परिपथ लैब' },
      caption: {
        en: 'Adjust Battery Voltage (V) and Resistor (R) sliders to measure live Ammeter current (I = V/R), Bulb Brightness, and Power dissipation (P = VI).',
        hi: 'बैटरी वोल्टता (V) और प्रतिरोध (R) के स्लाइडर बदलकर एमीटर धारा (I = V/R), बल्ब की चमक तथा विद्युत शक्ति (P = VI) को लाइव देखें।',
      },
    },
    detailedNotes: [
      {
        heading: { en: 'Ohm’s Law & Resistor Circuits', hi: 'ओम का नियम एवं प्रतिरोधों का संयोजन' },
        body: {
          en: 'At constant temperature, current I flowing through a metallic conductor is directly proportional to potential difference V across its ends (V = IR). Domestic household appliances are wired in PARALLEL so every device gets full 220V and independent switches.',
          hi: 'नियत ताप पर किसी चालक से प्रवाहित धारा उसके सिरों के विभवांतर के अनुक्रमानुपाती होती है (V = IR)। घरेलू परिपथ में उपकरण पार्श्वक्रम (समांतर) में जोड़े जाते हैं।',
        },
        keyPoints: [
          { en: 'Series: Rₛ = R₁ + R₂ + R₃ (Same current I flows through all).', hi: 'श्रेणीक्रम: Rₛ = R₁ + R₂ + R₃ (सभी में समान धारा I)।' },
          { en: 'Parallel: 1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃ (Same voltage V across all).', hi: 'पार्श्वक्रम: 1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃ (सभी पर समान विभवांतर V)।' },
          { en: '1 kWh (1 Unit of electricity) = 3.6 × 10⁶ Joules.', hi: '1 kWh (1 यूनिट बिजली) = 3.6 × 10⁶ जूल।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Core Electrical Formulas', hi: 'प्रमुख विद्युत सूत्र' }, color: 'blue', points: [{ en: 'V = IR | R = ρl/A', hi: 'V = IR | R = ρl/A' }, { en: 'P = VI = I²R = V²/R', hi: 'P = VI = I²R = V²/R' }] },
    ],
    definitions: [
      { term: { en: 'Resistivity (ρ)', hi: 'प्रतिरोधकता (ρ)' }, meaning: { en: 'Intrinsic material property independent of wire length or area; SI unit is ohm-metre (Ω·m).', hi: 'चालक पदार्थ का अभिलाक्षणिक गुणधर्म जो लंबाई या क्षेत्रफल पर निर्भर नहीं करता; SI मात्रक ओम-मीटर (Ω·m)।' } },
    ],
    formulas: [
      { label: { en: 'Ohm’s Law', hi: 'ओम का नियम' }, expression: 'V = I × R' },
      { label: { en: 'Resistance & Resistivity', hi: 'प्रतिरोध व प्रतिरोधकता' }, expression: 'R = ρ (l / A)' },
      { label: { en: 'Joule’s Law of Heating', hi: 'जूल का तापन नियम' }, expression: 'H = I² · R · t' },
      { label: { en: 'Electric Power', hi: 'विद्युत शक्ति' }, expression: 'P = V·I = I²R = V²/R' },
    ],
    exercises: [
      {
        exerciseRef: 'Physics Numerical — Parallel Resistors & Power',
        problem: { en: 'Two resistors of 6 Ω and 3 Ω are connected in parallel across a 12 V battery. Find total resistance and total current.', hi: '6 Ω और 3 Ω के दो प्रतिरोधक 12 V बैटरी के साथ पार्श्वक्रम में जुड़े हैं। तुल्य प्रतिरोध तथा कुल धारा ज्ञात कीजिए।' },
        steps: [
          { en: 'Step 1: 1/Rₚ = 1/6 + 1/3 = (1 + 2)/6 = 3/6 = 1/2 ⇒ Rₚ = 2 Ω.', hi: 'चरण 1: 1/Rₚ = 1/6 + 1/3 = 3/6 = 1/2 ⇒ Rₚ = 2 Ω।' },
          { en: 'Step 2: By Ohm’s law, I = V / Rₚ = 12 / 2 = 6 A.', hi: 'चरण 2: ओम के नियम से I = V / Rₚ = 12 / 2 = 6 A।' },
        ],
        finalAnswer: { en: 'Equivalent Resistance = 2 Ω, Total Current = 6 A', hi: 'तुल्य प्रतिरोध = 2 Ω, कुल विद्युत धारा = 6 A' },
      },
    ],
    questions: [
      {
        id: 's11-q1',
        qType: 'mcq',
        question: { en: 'The SI unit of electrical resistivity is:', hi: 'विद्युत प्रतिरोधकता का SI मात्रक है:' },
        options: { en: ['Ω', 'Ω / m', 'Ω · m', 'Joule'], hi: ['Ω', 'Ω / m', 'Ω · m', 'जूल'] },
        correctIndex: 2,
        answer: { en: 'Ω · m (ohm-metre)', hi: 'Ω · m (ओम-मीटर)' },
        explanation: { en: 'Since R = ρl/A, ρ = RA/l ⇒ Ω · m² / m = Ω · m.', hi: 'ρ = RA/l से मात्रक Ω · m प्राप्त होता है।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'ALL BOARDS PYQ',
      },
    ],
  },
  {
    id: 'sci-ch12',
    subjectId: 'science',
    branch: { en: 'Physics', hi: 'भौतिक विज्ञान' },
    chapterNumber: 12,
    title: { en: 'Magnetic Effects of Electric Current', hi: 'विद्युत धारा के चुंबकीय प्रभाव' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Magnetic field lines (never intersect!), Right-Hand Thumb Rule, Solenoid & Electromagnet, Fleming’s Left-Hand Rule, Electric Motor principle, AC vs DC, and Domestic Circuit Safety (Fuse & Earthing).',
      hi: 'चुंबकीय क्षेत्र रेखाएँ (कभी प्रतिच्छेद नहीं करतीं), दक्षिण-हस्त अंगुष्ठ नियम, परिनालिका, फ्लेमिंग का वाम-हस्त नियम, विद्युत मोटर सिद्धांत तथा घरेलू परिपथ सुरक्षा (फ्यूज व भूसंपर्कन)।',
    },
    visual: {
      kind: 'image',
      imageUrl: MOTOR_DIAGRAM_IMAGE,
      title: { en: '3D Physics Diagram: Electromagnetism, Horseshoe Magnet & Split-Ring Coil', hi: '3D भौतिकी चित्र: नाल चुंबक, तांबे की कुंडली एवं विभक्त वलय दिक्परिवर्तक' },
      caption: {
        en: 'Illustrates uniform magnetic field lines running North (Red) to South (Blue) across a current-carrying rectangular armature coil with brass split-ring commutator and carbon brushes.',
        hi: 'उत्तर (लाल) से दक्षिण (नीला) ध्रुव की ओर एकसमान चुंबकीय क्षेत्र रेखाएँ, धारावाही तांबे की कुंडली तथा पीतल के विभक्त वलय दिक्परिवर्तक का स्पष्ट 3D दृश्य।',
      },
      callouts: [
        { en: 'Magnetic field lines emerge from North and merge at South outside the magnet', hi: 'चुंबक के बाहर क्षेत्र रेखाएँ उत्तर से निकलकर दक्षिण ध्रुव पर मिलती हैं' },
        { en: 'Fleming’s Left-Hand Rule gives the direction of force on the current-carrying coil', hi: 'फ्लेमिंग के वाम-हस्त नियम से कुंडली पर लगने वाले बल की दिशा ज्ञात होती है' },
      ],
    },
    detailedNotes: [
      {
        heading: { en: 'Rules & Domestic Electric Circuits', hi: 'नियम एवं घरेलू विद्युत परिपथ' },
        body: {
          en: 'Inside a current-carrying solenoid, magnetic field lines are parallel and uniform, behaving like a bar magnet. In Indian homes, AC supply is 220V at 50 Hz (changes direction 100 times per second).',
          hi: 'धारावाही परिनालिका के भीतर चुंबकीय क्षेत्र एकसमान होता है। भारत में घरेलू प्रत्यावर्ती धारा (AC) 220V और 50 Hz आवृत्ति की होती है।',
        },
        keyPoints: [
          { en: 'Right-Hand Thumb Rule: Thumb = Current, Curled Fingers = Magnetic Field.', hi: 'दक्षिण-हस्त अंगुष्ठ नियम: अंगूठा = धारा, मुड़ी उँगलियाँ = चुंबकीय क्षेत्र।' },
          { en: 'Fleming’s Left-Hand Rule: Forefinger = Field, Middle = Current, Thumb = Force/Motion.', hi: 'फ्लेमिंग वाम-हस्त नियम: तर्जनी = क्षेत्र, मध्यमा = धारा, अंगूठा = बल/गति।' },
          { en: 'Wire colors: Live (Red), Neutral (Black), Earth (Green — prevents electric shock).', hi: 'तारों के रंग: विद्युन्मय (लाल), उदासीन (काला), भूसंपर्क (हरा — झटके से सुरक्षा)।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Safety Devices', hi: 'घरेलू सुरक्षा उपकरण' }, color: 'orange', points: [{ en: 'Fuse (High resistance, low melting point)', hi: 'फ्यूज (कम गलनांक मिश्रधातु)' }, { en: 'Earth Wire (Green — zero potential path)', hi: 'भूसंपर्क तार (हरा — सुरक्षा पथ)' }] },
    ],
    definitions: [
      { term: { en: 'Solenoid', hi: 'परिनालिका (Solenoid)' }, meaning: { en: 'A coil of many circular turns of insulated copper wire wrapped closely in the shape of a cylinder.', hi: 'पास-पास लिपटे विद्युतरोधी तांबे के तार की बेलन के आकार की अनेक फेरों वाली कुंडली।' } },
    ],
    questions: [
      {
        id: 's12-q1',
        qType: 'mcq',
        question: { en: 'The frequency of domestic AC power supply in India is:', hi: 'भारत में घरेलू प्रत्यावर्ती धारा (AC) की आवृत्ति होती है:' },
        options: { en: ['25 Hz', '50 Hz', '60 Hz', '100 Hz'], hi: ['25 Hz', '50 Hz', '60 Hz', '100 Hz'] },
        correctIndex: 1,
        answer: { en: '50 Hz', hi: '50 Hz' },
        explanation: { en: 'Indian household AC supply operates at 220 V and 50 Hz.', hi: 'भारत में घरेलू AC विद्युत आपूर्ति 220 V तथा 50 Hz पर कार्य करती है।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'sci-ch13',
    subjectId: 'science',
    branch: { en: 'Biology', hi: 'जीव विज्ञान' },
    chapterNumber: 13,
    title: { en: 'Our Environment', hi: 'हमारा पर्यावरण' },
    boards: ALL_BOARDS,
    estimatedMinutes: 25,
    summary: {
      en: 'Biotic & Abiotic ecosystem components, Food Chains & Trophic Levels, Lindeman’s 10% Energy Law, Biological Magnification, Ozone Layer (O₃) protection, and Biodegradable vs Non-biodegradable waste.',
      hi: 'पारितंत्र के जैव व अजैव घटक, आहार शृंखला व पोषी स्तर, 10% ऊर्जा प्रवाह नियम, जैव आवर्धन, ओज़ोन परत (O₃) संरक्षण तथा जैव निम्नीकरणीय कचरा प्रबंधन।',
    },
    detailedNotes: [
      {
        heading: { en: '10% Law & Ozone Layer Depletion', hi: '10% ऊर्जा नियम एवं ओज़ोन परत अपक्षय' },
        body: {
          en: 'Energy flow in a food chain is always unidirectional. Only 10% of energy available at one trophic level transfers to the next level, limiting food chains to 3–4 steps.',
          hi: 'आहार शृंखला में ऊर्जा का प्रवाह सदैव एकदिशिक होता है। एक पोषी स्तर से अगले स्तर तक केवल 10% ऊर्जा ही स्थानांतरित होती है।',
        },
        keyPoints: [
          { en: 'Ozone (O₃) in stratosphere blocks harmful UV radiation: O₂ —UV→ O + O; O + O₂ → O₃.', hi: 'समतापमंडल में ओज़ोन (O₃) हानिकारक पराबैंगनी (UV) किरणों से रक्षा करती है।' },
          { en: 'CFCs (Chlorofluorocarbons) cause ozone depletion; UNEP 1987 Montreal Protocol froze CFC production.', hi: 'CFC गैस ओज़ोन क्षरण का मुख्य कारण है; 1987 में UNEP समझौते से इस पर रोक लगी।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Trophic Energy Pyramid', hi: 'ऊर्जा पिरामिड' }, color: 'green', points: [{ en: 'Plants 10,000 J → Deer 1,000 J → Lion 100 J', hi: 'पौधे 10,000 J → हिरण 1,000 J → शेर 100 J' }] },
    ],
    definitions: [
      { term: { en: 'Biological Magnification', hi: 'जैव आवर्धन' }, meaning: { en: 'Progressive increase in concentration of non-biodegradable toxic chemicals (like pesticides/DDT) at each higher trophic level, peaking in humans.', hi: 'आहार शृंखला के प्रत्येक अगले पोषी स्तर पर हानिकारक रसायनों की सांद्रता में क्रमिक वृद्धि होना।' } },
    ],
    questions: [
      {
        id: 's13-q1',
        qType: 'mcq',
        question: { en: 'If 10,000 J of energy is available to producers (plants), how much energy reaches the secondary consumer (3rd trophic level)?', hi: 'यदि उत्पादकों (पौधों) के पास 10,000 J ऊर्जा है, तो द्वितीयक उपभोक्ता (तीसरे पोषी स्तर) को कितनी ऊर्जा प्राप्त होगी?' },
        options: { en: ['1,000 J', '100 J', '10 J', '1 J'], hi: ['1,000 J', '100 J', '10 J', '1 J'] },
        correctIndex: 1,
        answer: { en: '100 J', hi: '100 J' },
        explanation: { en: 'Producers (10,000 J) → 10% to Primary consumer (1,000 J) → 10% to Secondary consumer (100 J).', hi: '10,000 J → (10%) 1,000 J → (10%) 100 J।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE / UP / RBSE PYQ',
      },
    ],
  },
];
