import { Chapter } from '../types';
import { INDIA_ATLAS_IMAGE } from './boardsAndSubjects';

const ALL_BOARDS: ('cbse' | 'up' | 'bihar' | 'mp' | 'rbse' | 'maharashtra')[] = [
  'cbse', 'up', 'bihar', 'mp', 'rbse', 'maharashtra',
];

export const SST_CHAPTERS: Chapter[] = [
  {
    id: 'sst-his-1',
    subjectId: 'sst',
    branch: { en: 'History', hi: 'इतिहास' },
    chapterNumber: 1,
    title: { en: 'The Rise of Nationalism in Europe', hi: 'यूरोप में राष्ट्रवाद का उदय' },
    boards: ALL_BOARDS,
    estimatedMinutes: 40,
    summary: {
      en: 'From French Revolution (1789) and Napoleonic Code (1804) to Congress of Vienna (1815), Giuseppe Mazzini, Unification of Germany (Bismarck, 1871) & Italy (Cavour, Garibaldi, 1861), and Balkan tension.',
      hi: 'फ्रांसीसी क्रांति (1789), नेपोलियन की संहिता (1804), वियना सम्मेलन (1815), ज्युसेपे मेत्सिनी, जर्मनी (बिस्मार्क, 1871) व इटली (1861) का एकीकरण तथा बाल्कन संकट।',
    },
    timeline: [
      { year: '1789', title: { en: 'French Revolution', hi: 'फ्रांसीसी क्रांति' }, detail: { en: 'First clear expression of nationalism; sovereignty transferred from monarch to French citizens.', hi: 'राष्ट्रवाद की प्रथम स्पष्ट अभिव्यक्ति; प्रभुसत्ता राजतंत्र से नागरिकों को हस्तांतरित।' } },
      { year: '1804', title: { en: 'Napoleonic Civil Code', hi: 'नेपोलियन की नागरिक संहिता' }, detail: { en: 'Abolished birth privileges, established equality before law, and secured right to property.', hi: 'जन्म पर आधारित विशेषाधिकार समाप्त, कानून के समक्ष बराबरी व संपत्ति का अधिकार।' } },
      { year: '1815', title: { en: 'Treaty of Vienna', hi: 'वियना की संधि' }, detail: { en: 'Hosted by Austrian Chancellor Duke Metternich to restore conservative monarchies.', hi: 'ऑस्ट्रिया के चांसलर ड्यूक मैटरनिख की मेजबानी में रूढ़िवादी राजतंत्रों की बहाली।' } },
      { year: '1834', title: { en: 'Zollverein Formed', hi: 'ज़ॉलवेराइन (शुल्क संघ)' }, detail: { en: 'Customs union initiated by Prussia; abolished tariff barriers and cut currencies from 30+ to 2.', hi: 'प्रशा की पहल पर शुल्क संघ बना जिसने शुल्क अवरोध समाप्त किए और मुद्राएँ 30 से घटाकर 2 कर दीं।' } },
      { year: '1861', title: { en: 'Unification of Italy', hi: 'इटली का एकीकरण' }, detail: { en: 'Victor Emmanuel II proclaimed king of united Italy via Mazzini, Cavour & Garibaldi.', hi: 'मेत्सिनी, कावूर व गैरीबाल्डी के प्रयासों से विक्टर इमैनुएल द्वितीय एकीकृत इटली के राजा बने।' } },
      { year: '1871', title: { en: 'Unification of Germany', hi: 'जर्मनी का एकीकरण' }, detail: { en: 'Otto von Bismarck united Germany after 3 wars; Kaiser William I crowned at Versailles.', hi: 'ऑटो वॉन बिस्मार्क ने 3 युद्धों के बाद जर्मनी का एकीकरण किया; काइज़र विलियम प्रथम सम्राट बने।' } },
    ],
    detailedNotes: [
      {
        heading: { en: 'Unification of Germany & Italy', hi: 'जर्मनी एवं इटली का एकीकरण' },
        body: {
          en: 'Prussia led German unification under Chief Minister Otto von Bismarck using "Blood and Iron" (3 wars in 7 years against Austria, Denmark, and France). Italy’s 7 states were united through Cavour’s diplomacy and Garibaldi’s Red Shirts.',
          hi: 'प्रशा के प्रमुख मंत्री बिस्मार्क ने 7 वर्षों में तीन युद्ध जीतकर जर्मनी का एकीकरण किया। इटली के सात राज्यों को कावूर की कूटनीति और गैरीबाल्डी के स्वयंसेवकों ने एकीकृत किया।',
        },
        keyPoints: [
          { en: 'Allegories: Marianne (France) and Germania (Germany wearing oak leaves for heroism).', hi: 'राष्ट्र के रूपक: मारिआन (फ्रांस) तथा जर्मेनिया (जर्मनी — बलूत वृक्ष के पत्तों का मुकुट वीरता का प्रतीक)।' },
          { en: 'Duke Metternich remarked: "When France sneezes, the rest of Europe catches cold."', hi: 'मैटरनिख ने कहा था: "जब फ्रांस छींकता है, तो बाकी यूरोप को सर्दी-जुकाम हो जाता है।"' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Key Personalities', hi: 'प्रमुख व्यक्तित्व' }, color: 'orange', points: [{ en: 'Mazzini (Young Italy) | Cavour | Garibaldi', hi: 'मेत्सिनी (यंग इटली) | कावूर | गैरीबाल्डी' }, { en: 'Bismarck (Architect of Germany)', hi: 'बिस्मार्क (जर्मनी का शिल्पकार)' }] },
    ],
    definitions: [
      { term: { en: 'Plebiscite', hi: 'जनमत संग्रह' }, meaning: { en: 'A direct vote by which all people of a region are asked to accept or reject a proposal.', hi: 'एक प्रत्यक्ष मतदान जिसके ज़रिए एक क्षेत्र के सभी लोगों से किसी प्रस्ताव को स्वीकार या अस्वीकार करने के लिए पूछा जाता है।' } },
    ],
    questions: [
      {
        id: 'sst-h1-q1',
        qType: 'mcq',
        question: { en: 'Who was the chief architect of the unification of Germany?', hi: 'जर्मनी के एकीकरण का मुख्य शिल्पकार कौन था?' },
        options: { en: ['Giuseppe Mazzini', 'Otto von Bismarck', 'Duke Metternich', 'Count Cavour'], hi: ['ज्युसेपे मेत्सिनी', 'ऑटो वॉन बिस्मार्क', 'ड्यूक मैटरनिख', 'काउंट कावूर'] },
        correctIndex: 1,
        answer: { en: 'Otto von Bismarck', hi: 'ऑटो वॉन बिस्मार्क' },
        explanation: { en: 'Prussian Chief Minister Bismarck led the German unification completed in January 1871.', hi: 'प्रशा के मुख्यमंत्री बिस्मार्क ने जनवरी 1871 में जर्मनी का एकीकरण पूर्ण किया।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'ALL BOARDS PYQ',
      },
    ],
  },
  {
    id: 'sst-his-2',
    subjectId: 'sst',
    branch: { en: 'History', hi: 'इतिहास' },
    chapterNumber: 2,
    title: { en: 'Nationalism in India (Timeline & Map Work)', hi: 'भारत में राष्ट्रवाद (समय-रेखा एवं मानचित्र)' },
    boards: ALL_BOARDS,
    estimatedMinutes: 45,
    summary: {
      en: 'Gandhiji’s Satyagraha movements (Champaran, Kheda, Ahmedabad), Rowlatt Act & Jallianwala Bagh (1919), Non-Cooperation Movement (1921), Salt March / Dandi (1930), Poona Pact (1932), and Board Map Locations.',
      hi: 'गांधीजी के सत्याग्रह (चंपारण, खेड़ा, अहमदाबाद), रॉलेट एक्ट व जलियाँवाला बाग (1919), असहयोग आंदोलन (1921), दांडी नमक यात्रा (1930), पूना पैक्ट (1932) एवं बोर्ड मानचित्र स्थल।',
    },
    timeline: [
      { year: '1915', title: { en: 'Mahatma Gandhi Returns to India', hi: 'महात्मा गांधी का भारत आगमन' }, detail: { en: 'Returned from South Africa in January 1915 introducing Satyagraha.', hi: 'जनवरी 1915 में दक्षिण अफ्रीका से लौटकर सत्याग्रह का विचार प्रस्तुत किया।' } },
      { year: '1917', title: { en: 'Champaran & Kheda Satyagraha', hi: 'चंपारण एवं खेड़ा सत्याग्रह' }, detail: { en: 'Champaran (Bihar) for indigo peasants; Kheda (Gujarat) for revenue relaxation.', hi: 'चंपारण (बिहार) में नील किसानों तथा खेड़ा (गुजरात) में लगान माफी हेतु सत्याग्रह।' } },
      { year: '1919', title: { en: 'Rowlatt Act & Jallianwala Bagh', hi: 'रॉलेट एक्ट व जलियाँवाला बाग हत्याकांड' }, detail: { en: '13 April 1919 massacre in Amritsar ordered by General Dyer.', hi: '13 अप्रैल 1919 को अमृतसर में जनरल डायर द्वारा निर्दोष भीड़ पर गोलीबारी।' } },
      { year: '1920–22', title: { en: 'Non-Cooperation & Chauri Chaura', hi: 'असहयोग आंदोलन व चौरी-चौरा घटना' }, detail: { en: 'Launched Jan 1921; withdrawn Feb 1922 after violent incident at Chauri Chaura (Gorakhpur).', hi: 'जनवरी 1921 में प्रारंभ; फरवरी 1922 में चौरी-चौरा हिंसा के बाद गांधीजी ने वापस लिया।' } },
      { year: '1929', title: { en: 'Lahore Session — Purna Swaraj', hi: 'लाहौर अधिवेशन — पूर्ण स्वराज' }, detail: { en: 'Under Jawaharlal Nehru, demanded Complete Independence (26 Jan 1930 Independence Day).', hi: 'जवाहरलाल नेहरू की अध्यक्षता में पूर्ण स्वराज की माँग।' } },
      { year: '1930', title: { en: 'Dandi March & Civil Disobedience', hi: 'दांडी मार्च व सविनय अवज्ञा आंदोलन' }, detail: { en: '240 miles from Sabarmati to Dandi with 78 volunteers; broke Salt Law on 6 April 1930.', hi: 'साबरमती से दांडी तक 240 मील पैदल यात्रा कर 6 अप्रैल 1930 को नमक कानून तोड़ा।' } },
      { year: '1932', title: { en: 'Poona Pact', hi: 'पूना पैक्ट' }, detail: { en: 'Signed between Dr. B.R. Ambedkar and Mahatma Gandhi granting reserved seats in legislatures.', hi: 'डॉ. भीमराव आंबेडकर व गांधीजी के बीच प्रांतीय व केंद्रीय विधायिकाओं में आरक्षित सीटों का समझौता।' } },
    ],
    detailedNotes: [
      {
        heading: { en: 'Board Exam Map Work Checklist (2 Marks Guaranteed)', hi: 'बोर्ड परीक्षा मानचित्र स्थल (2 अंक निश्चित)' },
        body: {
          en: 'Every CBSE and State Board paper asks to locate Congress Sessions and National Movement sites on the political map of India.',
          hi: 'बोर्ड परीक्षा में कांग्रेस अधिवेशन और सत्याग्रह केंद्रों को भारत के मानचित्र पर दर्शाने के प्रश्न नियमित पूछे जाते हैं।',
        },
        keyPoints: [
          { en: 'Congress Sessions: Calcutta (Sept 1920), Nagpur (Dec 1920), Madras (1927).', hi: 'कांग्रेस अधिवेशन: कलकत्ता (सितं. 1920), नागपुर (दिसं. 1920), मद्रास (1927)।' },
          { en: 'Movement Centers: Champaran (Bihar), Kheda & Dandi (Gujarat), Amritsar (Punjab), Chauri Chaura (UP).', hi: 'आंदोलन स्थल: चंपारण (बिहार), खेड़ा व दांडी (गुजरात), अमृतसर (पंजाब), चौरी-चौरा (उ.प्र.)।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Collective Belonging', hi: 'सामूहिक अपनेपन का भाव' }, color: 'orange', points: [{ en: 'Bharat Mata (Abanindranath Tagore)', hi: 'भारत माता चित्र (अवनींद्रनाथ टैगोर)' }, { en: 'Vande Mataram (Bankim Chandra)', hi: 'वंदे मातरम् (बंकिमचंद्र चट्टोपाध्याय)' }] },
    ],
    definitions: [
      { term: { en: 'Satyagraha', hi: 'सत्याग्रह' }, meaning: { en: 'Gandhiji’s non-violent philosophy emphasizing the power of truth and appealing to the oppressor’s conscience without physical force.', hi: 'सत्य की शक्ति पर आग्रह और अहिंसा के मार्ग से अन्याय का विरोध करने का गांधीवादी दर्शन।' } },
    ],
    questions: [
      {
        id: 'sst-h2-q1',
        qType: 'mcq',
        question: { en: 'At which Indian National Congress session in December 1920 was the Non-Cooperation programme formally adopted?', hi: 'दिसंबर 1920 के किस कांग्रेस अधिवेशन में असहयोग कार्यक्रम को औपचारिक स्वीकृति मिली?' },
        options: { en: ['Calcutta', 'Nagpur', 'Madras', 'Lahore'], hi: ['कलकत्ता', 'नागपुर', 'मद्रास', 'लाहौर'] },
        correctIndex: 1,
        answer: { en: 'Nagpur Session (December 1920)', hi: 'नागपुर अधिवेशन (दिसंबर 1920)' },
        explanation: { en: 'While Calcutta (Sept 1920) discussed it, the Nagpur session (Dec 1920) formally adopted Non-Cooperation.', hi: 'दिसंबर 1920 के नागपुर अधिवेशन में असहयोग कार्यक्रम पर अंतिम मुहर लगी।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'ALL BOARDS MAP & MCQ PYQ',
      },
    ],
  },
  {
    id: 'sst-geo-1',
    subjectId: 'sst',
    branch: { en: 'Geography', hi: 'भूगोल' },
    chapterNumber: 3,
    title: { en: 'Resources, Soils & Water Resources of India', hi: 'संसाधन, भारत की मृदाएँ एवं जल संसाधन' },
    boards: ALL_BOARDS,
    estimatedMinutes: 40,
    summary: {
      en: 'Sustainable development (Rio Earth Summit 1992), 6 Major Soil Types of India (Alluvial, Black/Regur, Red & Yellow, Laterite, Arid, Forest), Soil Conservation, and Multipurpose River Dams with India Atlas.',
      hi: 'सतत पोषणीय विकास (रियो पृथ्वी सम्मेलन 1992), भारत की 6 प्रमुख मृदाएँ (जलोढ़, काली/रेगुर, लाल-पीली, लैटेराइट, मरुस्थलीय, वन) एवं बहुउद्देशीय नदी बांध परियोजनाएँ।',
    },
    visual: {
      kind: 'image',
      imageUrl: INDIA_ATLAS_IMAGE,
      title: { en: 'Physical & River Relief Atlas of India (Board Geography Reference)', hi: 'भारत का भौतिक एवं नदी मानचित्र एटलस (बोर्ड भूगोल संदर्भ)' },
      caption: {
        en: 'Reference atlas illustrating Himalayan ranges (Forest Soil), fertile Ganga-Brahmaputra Northern Plains (Alluvial Soil), Deccan Basalt Plateau (Black Cotton Soil), and Peninsular Rivers.',
        hi: 'हिमालयी पर्वत श्रेणी (वन मृदा), उपजाऊ गंगा-ब्रह्मपुत्र उत्तर मैदान (जलोढ़ मृदा), दक्कन पठार (काली कपास मृदा) और प्रमुख नदियों का रंगीन एटलस।',
      },
      callouts: [
        { en: 'Alluvial Soil (Northern Plains): Most fertile — Bangar (old) & Khadar (new)', hi: 'जलोढ़ मृदा (उत्तरी मैदान): सर्वाधिक उपजाऊ — बांगर (पुरानी) व खादर (नई)' },
        { en: 'Black / Regur Soil (Deccan Plateau): Ideal for Cotton, high moisture retention', hi: 'काली / रेगुर मृदा (दक्कन पठार): कपास की खेती के लिए सर्वोत्तम' },
        { en: 'Key Board Dams: Bhakra Nangal (Satluj), Tehri (Bhagirathi), Hirakud (Mahanadi), Sardar Sarovar (Narmada)', hi: 'प्रमुख बांध: भाखड़ा नांगल (सतलुज), टिहरी (भागीरथी), हीराकुड (महानदी), सरदार सरोवर (नर्मदा)' },
      ],
    },
    detailedNotes: [
      {
        heading: { en: 'Classification of Indian Soils & Multipurpose Dams', hi: 'भारत की मृदाओं का वर्गीकरण व बहुउद्देशीय परियोजनाएँ' },
        body: {
          en: 'Alluvial soil covers the entire northern plains and eastern river deltas. Black soil develops on Deccan basalt lava and develops deep cracks in summer for aeration. Pandit Nehru called dams the "Temples of Modern India".',
          hi: 'जलोढ़ मृदा उत्तरी मैदानों व डेल्टाओं में विस्तृत है। काली मृदा दक्कन के लावा प्रदेश में पाई जाती है। पं. नेहरू ने बाँधों को "आधुनिक भारत के मंदिर" कहा था।',
        },
        keyPoints: [
          { en: 'Contour ploughing, Terrace farming, Strip cropping & Shelter belts prevent soil erosion.', hi: 'समोच्च जुताई, सीढ़ीदार कृषि, पट्टी कृषि व रक्षक मेखलाएँ मृदा अपरदन रोकती हैं।' },
          { en: 'Rooftop Rainwater Harvesting is mandatory across Tamil Nadu and traditional in Rajasthan (Tankas).', hi: 'तमिलनाडु में छत वर्षा जल संग्रहण अनिवार्य है और राजस्थान में पारंपरिक टाँका प्रणाली प्रचलित है।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Board Map Dams', hi: 'बोर्ड मानचित्र बाँध' }, color: 'blue', points: [{ en: 'Salal (Chenab) | Tehri (Uttarakhand)', hi: 'सलाल (चिनाब) | टिहरी (उत्तराखंड)' }, { en: 'Hirakud (Odisha) | Nagarjuna Sagar (Krishna)', hi: 'हीराकुड (ओडिशा) | नागार्जुन सागर (कृष्णा)' }] },
    ],
    definitions: [
      { term: { en: 'Sustainable Development', hi: 'सतत पोषणीय विकास' }, meaning: { en: 'Development that meets present needs without damaging the environment or compromising future generations’ needs.', hi: 'ऐसा विकास जो पर्यावरण को क्षति पहुँचाए बिना हो और भविष्य की पीढ़ियों की आवश्यकताओं की अवहेलना न करे।' } },
    ],
    questions: [
      {
        id: 'sst-g1-q1',
        qType: 'mcq',
        question: { en: 'Which soil is also known as Regur Soil and is best suited for growing cotton?', hi: 'किस मृदा को रेगुर मृदा भी कहा जाता है और यह कपास की खेती के लिए सर्वोत्तम है?' },
        options: { en: ['Alluvial soil', 'Black soil', 'Laterite soil', 'Arid soil'], hi: ['जलोढ़ मृदा', 'काली मृदा', 'लैटेराइट मृदा', 'मरुस्थलीय मृदा'] },
        correctIndex: 1,
        answer: { en: 'Black soil', hi: 'काली मृदा' },
        explanation: { en: 'Black soil (Regur) in Maharashtra, MP, and Gujarat retains moisture well and is ideal for cotton.', hi: 'काली (रेगुर) मृदा में नमी धारण करने की क्षमता अधिक होती है, अतः कपास हेतु सर्वश्रेष्ठ है।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'ALL BOARDS PYQ',
      },
    ],
  },
  {
    id: 'sst-geo-2',
    subjectId: 'sst',
    branch: { en: 'Geography', hi: 'भूगोल' },
    chapterNumber: 4,
    title: { en: 'Agriculture, Minerals & Manufacturing Industries', hi: 'कृषि, खनिज तथा विनिर्माण उद्योग' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Cropping seasons (Rabi, Kharif, Zaid), Major Food & Cash Crops (Rice, Wheat, Millets, Tea, Cotton), Ferrous/Non-ferrous Minerals, and Agro vs Mineral-based Industries.',
      hi: 'शस्य ऋतुएँ (रबी, खरीफ, जायद), प्रमुख फसलें (चावल, गेहूँ, चाय, कपास), लौह/अलौह खनिज तथा कृषि व खनिज आधारित उद्योग।',
    },
    detailedNotes: [
      {
        heading: { en: 'Three Cropping Seasons of India', hi: 'भारत की तीन शस्य ऋतुएँ' },
        body: {
          en: 'India’s agricultural diversity spans three seasons aligned with monsoon cycles: Rabi (winter), Kharif (monsoon), and Zaid (short summer season).',
          hi: 'भारत में मानसून चक्र के अनुरूप रबी (शीत), खरीफ (वर्षा) और जायद (ग्रीष्म) तीन प्रमुख कृषि ऋतुएँ हैं।',
        },
        keyPoints: [
          { en: 'Rabi (Sown Oct–Dec, Harvested Apr–Jun): Wheat, Barley, Peas, Gram, Mustard.', hi: 'रबी (बोआई अक्तू–दिसं): गेहूँ, जौ, मटर, चना, सरसों।' },
          { en: 'Kharif (Sown with Monsoon, Harvested Sep–Oct): Rice (Paddy), Maize, Jowar, Bajra, Cotton, Jute.', hi: 'खरीफ (मानसून प्रारंभ): चावल (धान), मक्का, ज्वार, बाजरा, कपास, जूट।' },
          { en: 'Zaid (Summer between Rabi & Kharif): Watermelon, Muskmelon, Cucumber, Fodder.', hi: 'जायद (ग्रीष्म ऋतु): तरबूज, खरबूजा, खीरा, सब्जियाँ।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Cropping Calendar', hi: 'फसल कैलेंडर' }, color: 'green', points: [{ en: 'Rabi → Wheat & Mustard', hi: 'रबी → गेहूँ व सरसों' }, { en: 'Kharif → Rice & Cotton', hi: 'खरीफ → धान व कपास' }] },
    ],
    definitions: [
      { term: { en: 'Bhoodan–Gramdan', hi: 'भूदान–ग्रामदान आंदोलन' }, meaning: { en: 'Bloodless Revolution started by Vinoba Bhave encouraging wealthy landowners to donate land voluntarily to landless villagers.', hi: 'विनोबा भावे द्वारा प्रारंभ रक्तहीन क्रांति जिसमें भू-स्वामियों ने भूमिहीनों को स्वेच्छा से भूमि दान की।' } },
    ],
    questions: [
      {
        id: 'sst-g2-q1',
        qType: 'mcq',
        question: { en: 'Which of the following is a Rabi crop?', hi: 'निम्नलिखित में से कौन-सी एक रबी की फसल है?' },
        options: { en: ['Rice', 'Gram (Chana)', 'Millets', 'Cotton'], hi: ['चावल', 'चना', 'मोटे अनाज', 'कपास'] },
        correctIndex: 1,
        answer: { en: 'Gram (Chana)', hi: 'चना' },
        explanation: { en: 'Gram, wheat, peas, and mustard are winter Rabi crops.', hi: 'चना, गेहूँ, मटर और सरसों शीतकालीन रबी फसलें हैं।' },
        marks: 1,
        isPYQ: true,
      },
    ],
  },
  {
    id: 'sst-civ-1',
    subjectId: 'sst',
    branch: { en: 'Political Science', hi: 'नागरिक शास्त्र' },
    chapterNumber: 5,
    title: { en: 'Power Sharing & Federalism in India', hi: 'सत्ता की साझेदारी एवं संघवाद' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Belgium’s accommodation vs Sri Lanka’s majoritarianism, Horizontal & Vertical power sharing, Three Legislative Lists (Union, State, Concurrent), and 1992 Decentralisation (Panchayati Raj).',
      hi: 'बेल्जियम की समझदारी बनाम श्रीलंका का बहुसंख्यकवाद, क्षैतिज व ऊर्ध्वाधर सत्ता वितरण, तीन विधायी सूचियाँ (संघ, राज्य, समवर्ती) एवं 1992 का विकेंद्रीकरण (पंचायती राज)।',
    },
    detailedNotes: [
      {
        heading: { en: 'Forms of Power Sharing & Indian Federal Structure', hi: 'सत्ता की साझेदारी के रूप व भारतीय संघीय व्यवस्था' },
        body: {
          en: 'India is a "Holding Together" federation with a three-tier government: Union, State, and Local (Panchayats & Municipalities strengthened by the 73rd/74th Amendments in 1992).',
          hi: 'भारत में तीन-स्तरीय संघीय शासन है: केंद्र, राज्य और स्थानीय स्वशासन (1992 के संविधान संशोधन से पंचायती राज सशक्त हुआ)।',
        },
        keyPoints: [
          { en: 'Horizontal Power Sharing: Legislature, Executive, Judiciary (Checks & Balances).', hi: 'क्षैतिज वितरण: विधायिका, कार्यपालिका, न्यायपालिका (नियंत्रण एवं संतुलन)।' },
          { en: 'Union List (Defence, Banking, Currency) | State List (Police, Agriculture) | Concurrent List (Education, Forests).', hi: 'संघ सूची (रक्षा, बैंकिंग) | राज्य सूची (पुलिस, कृषि) | समवर्ती सूची (शिक्षा, वन)।' },
          { en: '1992 Amendment: Regular local elections, at least 1/3rd seats reserved for women, State Election Commission.', hi: '1992 संशोधन: नियमित स्थानीय चुनाव, महिलाओं के लिए कम से कम एक-तिहाई आरक्षण।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: '3 Constitutional Lists', hi: '3 संवैधानिक सूचियाँ' }, color: 'blue', points: [{ en: 'Union → Centre only', hi: 'संघ सूची → केवल केंद्र' }, { en: 'State → States | Concurrent → Both', hi: 'राज्य सूची → राज्य | समवर्ती → दोनों' }] },
    ],
    definitions: [
      { term: { en: 'Federalism', hi: 'संघवाद' }, meaning: { en: 'System of government in which power is constitutionally divided between a central authority and various constituent units of the country.', hi: 'शासन व्यवस्था जिसमें सर्वोच्च सत्ता केंद्रीय प्राधिकार और उसकी विभिन्न आनुषंगिक इकाइयों के बीच बँट जाती है।' } },
    ],
    questions: [
      {
        id: 'sst-c1-q1',
        qType: 'mcq',
        question: { en: 'Under the Indian Constitution, "Education" and "Forests" are placed in which list?', hi: 'भारतीय संविधान में "शिक्षा" तथा "वन" को किस सूची में रखा गया है?' },
        options: { en: ['Union List', 'State List', 'Concurrent List', 'Residuary Subjects'], hi: ['संघ सूची', 'राज्य सूची', 'समवर्ती सूची', 'अवशिष्ट विषय'] },
        correctIndex: 2,
        answer: { en: 'Concurrent List', hi: 'समवर्ती सूची' },
        explanation: { en: 'Both Union and State Governments can legislate on Concurrent List subjects like Education and Forests.', hi: 'शिक्षा व वन समवर्ती सूची में हैं जिन पर केंद्र व राज्य दोनों कानून बना सकते हैं।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'CBSE / UP / RBSE PYQ',
      },
    ],
  },
  {
    id: 'sst-eco-1',
    subjectId: 'sst',
    branch: { en: 'Economics', hi: 'अर्थशास्त्र' },
    chapterNumber: 6,
    title: { en: 'Development, Sectors of Economy, Money & Credit', hi: 'विकास, अर्थव्यवस्था के क्षेत्रक, मुद्रा एवं साख' },
    boards: ALL_BOARDS,
    estimatedMinutes: 35,
    summary: {
      en: 'Per Capita Income vs UNDP HDI, Primary/Secondary/Tertiary sectors, MGNREGA 2005, Organised vs Unorganised sectors, RBI functions, Formal vs Informal credit, Self-Help Groups (SHGs), and Globalisation.',
      hi: 'प्रति व्यक्ति आय बनाम मानव विकास सूचकांक (HDI), प्राथमिक/द्वितीयक/तृतीयक क्षेत्रक, मनरेगा 2005, RBI के कार्य, औपचारिक व अनौपचारिक ऋण, स्वयं सहायता समूह एवं वैश्वीकरण।',
    },
    detailedNotes: [
      {
        heading: { en: 'Sectors, RBI & Self-Help Groups (SHGs)', hi: 'क्षेत्रक, भारतीय रिज़र्व बैंक एवं स्वयं सहायता समूह' },
        body: {
          en: 'While the Tertiary (Service) sector contributes the largest share to India’s GDP, the Primary (Agriculture) sector still employs the highest proportion of workers (indicating Disguised Unemployment).',
          hi: 'भारत के GDP में तृतीयक (सेवा) क्षेत्र का योगदान सर्वाधिक है, किंतु कृषि में सर्वाधिक श्रमिक कार्यरत हैं (प्रच्छन्न बेरोज़गारी)।',
        },
        keyPoints: [
          { en: 'MGNREGA 2005 guarantees 100 days of rural wage employment per year ("Right to Work").', hi: 'मनरेगा 2005 ग्रामीण परिवारों को वर्ष में 100 दिन के रोज़गार की गारंटी देता है।' },
          { en: 'RBI issues currency notes on behalf of Central Government and supervises formal banks.', hi: 'भारतीय रिज़र्व बैंक (RBI) केंद्र सरकार की ओर से करेंसी नोट जारी करता है और बैंकों की निगरानी करता है।' },
          { en: 'Self-Help Groups (15–20 rural women) pool small savings to provide collateral-free low-interest loans.', hi: 'स्वयं सहायता समूह (SHG) ग्रामीण महिलाओं को बिना समर्थक ऋणाधार के सस्ता ऋण दिलाते हैं।' },
        ],
      },
    ],
    mindMap: [
      { heading: { en: 'Credit Sources', hi: 'ऋण के स्रोत' }, color: 'green', points: [{ en: 'Formal: Banks & Cooperatives (RBI regulated)', hi: 'औपचारिक: बैंक व सहकारी समितियाँ' }, { en: 'Informal: Moneylenders (High interest)', hi: 'अनौपचारिक: साहूकार (उच्च ब्याज)' }] },
    ],
    definitions: [
      { term: { en: 'Collateral', hi: 'समर्थक ऋणाधार (Collateral)' }, meaning: { en: 'An asset owned by a borrower (land, building, vehicle, deposits) pledged to a lender as security until the loan is repaid.', hi: 'उधारकर्ता की संपत्ति (भूमि, मकान, जमा) जिसे ऋण चुकता होने तक गारंटी के रूप में रखा जाता है।' } },
    ],
    questions: [
      {
        id: 'sst-e1-q1',
        qType: 'mcq',
        question: { en: 'Which institution supervises the functioning of formal sources of loans in India?', hi: 'भारत में ऋण के औपचारिक स्रोतों की कार्यप्रणाली पर कौन-सी संस्था नज़र रखती है?' },
        options: { en: ['State Bank of India', 'Reserve Bank of India (RBI)', 'Finance Commission', 'SEBI'], hi: ['भारतीय स्टेट बैंक', 'भारतीय रिज़र्व बैंक (RBI)', 'वित्त आयोग', 'सेबी'] },
        correctIndex: 1,
        answer: { en: 'Reserve Bank of India (RBI)', hi: 'भारतीय रिज़र्व बैंक (RBI)' },
        explanation: { en: 'RBI monitors bank cash balances and ensures banks lend to small cultivators and small industries too.', hi: 'RBI बैंकों के नकद शेष और ऋण वितरण की निगरानी करता है।' },
        marks: 1,
        isPYQ: true,
        boardTag: 'ALL BOARDS PYQ',
      },
    ],
  },
];
