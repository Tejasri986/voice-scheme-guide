/* Built-in scheme data: works fully offline, no API key needed.
   Each scheme has keywords (en/te/hi) used by the matcher in app.js.
   Facts are summaries of central government schemes; always verify on the official site. */
window.SCHEMES = [
  {
    id: 'pm-kisan',
    icon: '🌾',
    link: 'pmkisan.gov.in',
    kw: ['farmer', 'farm', 'crop', 'agriculture', 'cultivat', 'రైతు', 'వ్యవసాయ', 'పంట', 'భూమి', 'సాగు', 'किसान', 'खेती', 'फसल', 'ज़मीन', 'जमीन', 'खेत'],
    name: {
      en: 'PM-KISAN (income support for farmers)',
      te: 'పీఎం-కిసాన్ (రైతులకు ఆదాయ సహాయం)',
      hi: 'पीएम-किसान (किसानों को आय सहायता)'
    },
    benefit: {
      en: '₹6,000 every year, paid in three installments of ₹2,000 directly into your bank account.',
      te: 'ఏడాదికి ₹6,000, మూడు విడతల్లో ₹2,000 చొప్పున నేరుగా మీ బ్యాంకు ఖాతాలో జమ అవుతుంది.',
      hi: 'हर साल ₹6,000, तीन किस्तों में ₹2,000 सीधे आपके बैंक खाते में।'
    },
    who: {
      en: 'Farmer families who own cultivable land.',
      te: 'సాగు భూమి ఉన్న రైతు కుటుంబాలు.',
      hi: 'खेती योग्य ज़मीन वाले किसान परिवार।'
    },
    steps: {
      en: [
        'Keep your Aadhaar, land records and bank passbook ready.',
        'Go to the nearest Common Service Centre or the village agriculture office, or register at pmkisan.gov.in.',
        'Complete e-KYC and link your bank account with Aadhaar.'
      ],
      te: [
        'ఆధార్, భూమి పత్రాలు, బ్యాంకు పాస్‌బుక్ సిద్ధంగా ఉంచండి.',
        'దగ్గరలోని కామన్ సర్వీస్ సెంటర్ లేదా గ్రామ వ్యవసాయ కార్యాలయానికి వెళ్లండి, లేదా pmkisan.gov.in లో నమోదు చేసుకోండి.',
        'ఈ-కేవైసీ పూర్తి చేసి, బ్యాంకు ఖాతాను ఆధార్‌తో అనుసంధానం చేయండి.'
      ],
      hi: [
        'आधार, ज़मीन के कागज़ और बैंक पासबुक तैयार रखें।',
        'नज़दीकी कॉमन सर्विस सेंटर या ग्राम कृषि कार्यालय जाएँ, या pmkisan.gov.in पर रजिस्टर करें।',
        'ई-केवाईसी पूरा करें और बैंक खाते को आधार से जोड़ें।'
      ]
    }
  },
  {
    id: 'pmjay',
    icon: '🏥',
    link: 'pmjay.gov.in',
    kw: ['hospital', 'health', 'medical', 'treatment', 'sick', 'surgery', 'operation', 'ill', 'disease', 'ఆసుపత్రి', 'ఆరోగ్య', 'వైద్య', 'చికిత్స', 'అనారోగ్య', 'ఆపరేషన్', 'జబ్బు', 'बीमार', 'बीमारी', 'अस्पताल', 'स्वास्थ्य', 'इलाज', 'दवा', 'ऑपरेशन'],
    name: {
      en: 'Ayushman Bharat PM-JAY (free hospital treatment)',
      te: 'ఆయుష్మాన్ భారత్ పీఎం-జేఏవై (ఉచిత ఆసుపత్రి చికిత్స)',
      hi: 'आयुष्मान भारत पीएम-जेएवाई (अस्पताल में मुफ़्त इलाज)'
    },
    benefit: {
      en: 'Health cover of up to ₹5 lakh per family per year for treatment in listed hospitals, without paying cash.',
      te: 'జాబితాలోని ఆసుపత్రుల్లో నగదు చెల్లించకుండా, కుటుంబానికి ఏడాదికి ₹5 లక్షల వరకు ఆరోగ్య బీమా.',
      hi: 'सूचीबद्ध अस्पतालों में बिना नकद दिए, हर परिवार को साल में ₹5 लाख तक का स्वास्थ्य बीमा।'
    },
    who: {
      en: 'Poor and vulnerable families listed in the government database. You can check your name online or at a hospital help desk.',
      te: 'ప్రభుత్వ జాబితాలో ఉన్న పేద మరియు బలహీన కుటుంబాలు. మీ పేరును ఆన్‌లైన్‌లో లేదా ఆసుపత్రి హెల్ప్ డెస్క్‌లో చూసుకోవచ్చు.',
      hi: 'सरकारी सूची में शामिल गरीब और कमज़ोर परिवार। अपना नाम ऑनलाइन या अस्पताल के हेल्प डेस्क पर जाँच सकते हैं।'
    },
    steps: {
      en: [
        'Take your Aadhaar and ration card to a listed hospital or a Common Service Centre.',
        'Ask the Ayushman Mitra at the hospital to check if your family is eligible.',
        'If eligible, get your Ayushman card made and use it for free treatment.'
      ],
      te: [
        'ఆధార్ మరియు రేషన్ కార్డుతో జాబితాలోని ఆసుపత్రికి లేదా కామన్ సర్వీస్ సెంటర్‌కు వెళ్లండి.',
        'మీ కుటుంబానికి అర్హత ఉందో లేదో ఆసుపత్రిలోని ఆయుష్మాన్ మిత్రను అడగండి.',
        'అర్హత ఉంటే ఆయుష్మాన్ కార్డు తీసుకుని ఉచిత చికిత్సకు వాడండి.'
      ],
      hi: [
        'आधार और राशन कार्ड लेकर सूचीबद्ध अस्पताल या कॉमन सर्विस सेंटर जाएँ।',
        'अस्पताल के आयुष्मान मित्र से पूछें कि आपका परिवार पात्र है या नहीं।',
        'पात्र हों तो आयुष्मान कार्ड बनवाएँ और मुफ़्त इलाज के लिए इस्तेमाल करें।'
      ]
    }
  },
  {
    id: 'sukanya',
    icon: '👧',
    link: 'indiapost.gov.in',
    kw: ['daughter', 'girl', 'baby girl', 'కూతురు', 'కుమార్తె', 'ఆడపిల్ల', 'బిడ్డ', 'बेटी', 'बच्ची', 'लड़की'],
    name: {
      en: 'Sukanya Samriddhi Yojana (savings for a girl child)',
      te: 'సుకన్య సమృద్ధి యోజన (ఆడపిల్ల కోసం పొదుపు)',
      hi: 'सुकन्या समृद्धि योजना (बेटी के लिए बचत)'
    },
    benefit: {
      en: 'A high-interest savings account for your daughter. Deposit from ₹250 up to ₹1.5 lakh a year, for her studies and marriage.',
      te: 'మీ కూతురి కోసం అధిక వడ్డీ ఇచ్చే పొదుపు ఖాతా. ఏడాదికి ₹250 నుంచి ₹1.5 లక్షల వరకు జమ చేయవచ్చు, ఆమె చదువు మరియు పెళ్లి కోసం.',
      hi: 'बेटी के लिए ज़्यादा ब्याज वाला बचत खाता। साल में ₹250 से ₹1.5 लाख तक जमा करें, उसकी पढ़ाई और शादी के लिए।'
    },
    who: {
      en: 'Parents or guardians of a girl below 10 years of age.',
      te: '10 ఏళ్ల లోపు ఆడపిల్ల తల్లిదండ్రులు లేదా సంరక్షకులు.',
      hi: '10 साल से कम उम्र की बेटी के माता-पिता या अभिभावक।'
    },
    steps: {
      en: [
        'Keep the girl\'s birth certificate and the parent\'s Aadhaar and address proof.',
        'Visit any post office or authorised bank.',
        'Fill the account form and make the first deposit.'
      ],
      te: [
        'పాప జనన ధృవీకరణ పత్రం, తల్లిదండ్రుల ఆధార్ మరియు చిరునామా రుజువు సిద్ధంగా ఉంచండి.',
        'ఏదైనా పోస్టాఫీసు లేదా అధీకృత బ్యాంకుకు వెళ్లండి.',
        'ఖాతా ఫారం నింపి మొదటి డిపాజిట్ చేయండి.'
      ],
      hi: [
        'बेटी का जन्म प्रमाण पत्र तथा माता-पिता का आधार और पते का प्रमाण रखें।',
        'किसी भी डाकघर या अधिकृत बैंक में जाएँ।',
        'खाता फॉर्म भरें और पहली राशि जमा करें।'
      ]
    }
  },
  {
    id: 'ujjwala',
    icon: '🔥',
    link: 'pmuy.gov.in',
    kw: ['gas', 'lpg', 'cylinder', 'cooking', 'firewood', 'stove', 'గ్యాస్', 'సిలిండర్', 'వంట', 'కట్టెలు', 'గ్యాస్', 'गैस', 'सिलेंडर', 'चूल्हा', 'खाना बनाने', 'लकड़ी'],
    name: {
      en: 'PM Ujjwala Yojana (free cooking gas connection)',
      te: 'పీఎం ఉజ్వల యోజన (ఉచిత వంట గ్యాస్ కనెక్షన్)',
      hi: 'पीएम उज्ज्वला योजना (मुफ़्त रसोई गैस कनेक्शन)'
    },
    benefit: {
      en: 'A free LPG gas connection, so you can cook without smoke from firewood.',
      te: 'ఉచిత ఎల్‌పీజీ గ్యాస్ కనెక్షన్, కట్టెల పొగ లేకుండా వంట చేసుకోవచ్చు.',
      hi: 'मुफ़्त एलपीजी गैस कनेक्शन, ताकि लकड़ी के धुएँ के बिना खाना बना सकें।'
    },
    who: {
      en: 'Women from poor (BPL) households who do not already have an LPG connection.',
      te: 'ఇప్పటికే గ్యాస్ కనెక్షన్ లేని పేద (బీపీఎల్) కుటుంబాల మహిళలు.',
      hi: 'गरीबी रेखा (बीपीएल) के परिवारों की महिलाएँ, जिनके पास पहले से गैस कनेक्शन नहीं है।'
    },
    steps: {
      en: [
        'Keep Aadhaar, ration card and bank passbook ready.',
        'Visit your nearest LPG gas distributor, or apply at pmuy.gov.in.',
        'Fill the KYC form. The connection is given in the woman\'s name.'
      ],
      te: [
        'ఆధార్, రేషన్ కార్డు, బ్యాంకు పాస్‌బుక్ సిద్ధంగా ఉంచండి.',
        'దగ్గరలోని గ్యాస్ డిస్ట్రిబ్యూటర్‌ను కలవండి, లేదా pmuy.gov.in లో దరఖాస్తు చేయండి.',
        'కేవైసీ ఫారం నింపండి. కనెక్షన్ మహిళ పేరు మీద ఇస్తారు.'
      ],
      hi: [
        'आधार, राशन कार्ड और बैंक पासबुक तैयार रखें।',
        'नज़दीकी गैस वितरक से मिलें, या pmuy.gov.in पर आवेदन करें।',
        'केवाईसी फॉर्म भरें। कनेक्शन महिला के नाम पर मिलता है।'
      ]
    }
  },
  {
    id: 'apy',
    icon: '👴',
    link: 'jansuraksha.gov.in',
    kw: ['pension', 'retire', 'retirement', 'old age', 'senior', 'పింఛను', 'పెన్షన్', 'రిటైర్', 'వృద్ధాప్య', 'पेंशन', 'बुढ़ापा', 'रिटायर'],
    name: {
      en: 'Atal Pension Yojana (pension for your old age)',
      te: 'అటల్ పెన్షన్ యోజన (వృద్ధాప్యంలో పెన్షన్)',
      hi: 'अटल पेंशन योजना (बुढ़ापे के लिए पेंशन)'
    },
    benefit: {
      en: 'A fixed pension of ₹1,000 to ₹5,000 every month after you turn 60. You choose the amount and save a small sum each month.',
      te: '60 ఏళ్ల తర్వాత ప్రతి నెలా ₹1,000 నుంచి ₹5,000 వరకు స్థిర పెన్షన్. మీరు మొత్తాన్ని ఎంచుకుని ప్రతి నెలా కొద్దిగా పొదుపు చేయాలి.',
      hi: '60 साल की उम्र के बाद हर महीने ₹1,000 से ₹5,000 तक तय पेंशन। राशि आप चुनते हैं और हर महीने थोड़ी बचत करते हैं।'
    },
    who: {
      en: 'Anyone aged 18 to 40 with a bank account, mainly workers in the unorganised sector.',
      te: 'బ్యాంకు ఖాతా ఉన్న 18 నుంచి 40 ఏళ్ల వారు, ముఖ్యంగా అసంఘటిత రంగ కార్మికులు.',
      hi: '18 से 40 साल के बैंक खाताधारक, खासकर असंगठित क्षेत्र के मज़दूर।'
    },
    steps: {
      en: [
        'Keep your Aadhaar, mobile number and bank account details ready.',
        'Go to your bank branch or post office and ask for an Atal Pension Yojana form.',
        'Choose the pension amount. The monthly payment is deducted automatically from your account.'
      ],
      te: [
        'ఆధార్, మొబైల్ నంబర్, బ్యాంకు ఖాతా వివరాలు సిద్ధంగా ఉంచండి.',
        'మీ బ్యాంకు శాఖ లేదా పోస్టాఫీసుకు వెళ్లి అటల్ పెన్షన్ యోజన ఫారం అడగండి.',
        'పెన్షన్ మొత్తాన్ని ఎంచుకోండి. నెలవారీ చెల్లింపు మీ ఖాతా నుంచి ఆటోమేటిక్‌గా కట్ అవుతుంది.'
      ],
      hi: [
        'आधार, मोबाइल नंबर और बैंक खाते की जानकारी तैयार रखें।',
        'अपनी बैंक शाखा या डाकघर जाकर अटल पेंशन योजना का फॉर्म माँगें।',
        'पेंशन की राशि चुनें। मासिक किस्त आपके खाते से अपने आप कट जाती है।'
      ]
    }
  },
  {
    id: 'pmay',
    icon: '🏠',
    link: 'pmayg.nic.in',
    kw: ['house', 'home', 'housing', 'roof', 'shelter', 'build a house', 'ఇల్లు', 'ఇంటి', 'గృహ', 'ఇంటిని', 'घर', 'मकान', 'आवास', 'छत'],
    name: {
      en: 'PM Awas Yojana (help to build a house)',
      te: 'పీఎం ఆవాస్ యోజన (ఇల్లు కట్టుకోవడానికి సహాయం)',
      hi: 'पीएम आवास योजना (घर बनाने में मदद)'
    },
    benefit: {
      en: 'Financial help to build a pucca house with a toilet. There is a rural version (PMAY-Gramin) and an urban version (PMAY-Urban).',
      te: 'మరుగుదొడ్డితో కూడిన పక్కా ఇల్లు కట్టుకోవడానికి ఆర్థిక సహాయం. గ్రామీణ (పీఎంఏవై-గ్రామీణ్) మరియు పట్టణ (పీఎంఏవై-అర్బన్) రెండు రకాలు ఉన్నాయి.',
      hi: 'शौचालय के साथ पक्का घर बनाने के लिए आर्थिक मदद। ग्रामीण (पीएमएवाई-ग्रामीण) और शहरी (पीएमएवाई-शहरी) दो रूप हैं।'
    },
    who: {
      en: 'Families who do not own a pucca house and meet the income limit.',
      te: 'పక్కా ఇల్లు లేని మరియు ఆదాయ పరిమితి లోపు ఉన్న కుటుంబాలు.',
      hi: 'जिन परिवारों के पास पक्का घर नहीं है और जो आय सीमा में आते हैं।'
    },
    steps: {
      en: [
        'Contact your Gram Panchayat (village) or ward office (town).',
        'Keep Aadhaar, bank passbook, ration card and income proof ready.',
        'Ask them to check your name in the eligible list and help you apply.'
      ],
      te: [
        'మీ గ్రామ పంచాయతీ (గ్రామాల్లో) లేదా వార్డు కార్యాలయాన్ని (పట్టణాల్లో) సంప్రదించండి.',
        'ఆధార్, బ్యాంకు పాస్‌బుక్, రేషన్ కార్డు, ఆదాయ రుజువు సిద్ధంగా ఉంచండి.',
        'అర్హుల జాబితాలో మీ పేరు చూసి, దరఖాస్తుకు సహాయం చేయమని అడగండి.'
      ],
      hi: [
        'अपनी ग्राम पंचायत (गाँव) या वार्ड कार्यालय (शहर) से संपर्क करें।',
        'आधार, बैंक पासबुक, राशन कार्ड और आय प्रमाण तैयार रखें।',
        'पात्रता सूची में अपना नाम जँचवाएँ और आवेदन में मदद माँगें।'
      ]
    }
  },
  {
    id: 'mudra',
    icon: '🏪',
    link: 'mudra.org.in',
    kw: ['loan', 'business', 'shop', 'self employ', 'startup', 'borrow', 'tailor', 'రుణం', 'అప్పు', 'వ్యాపారం', 'దుకాణం', 'లోన్', 'लोन', 'कर्ज', 'व्यापार', 'दुकान', 'कारोबार', 'उधार'],
    name: {
      en: 'PM Mudra Yojana (loan for small business)',
      te: 'పీఎం ముద్రా యోజన (చిన్న వ్యాపారానికి రుణం)',
      hi: 'पीएम मुद्रा योजना (छोटे व्यापार के लिए लोन)'
    },
    benefit: {
      en: 'Loans up to ₹10 lakh without collateral: Shishu up to ₹50,000, Kishor up to ₹5 lakh, Tarun up to ₹10 lakh.',
      te: 'హామీ లేకుండా ₹10 లక్షల వరకు రుణం: శిశు ₹50,000 వరకు, కిశోర్ ₹5 లక్షల వరకు, తరుణ్ ₹10 లక్షల వరకు.',
      hi: 'बिना गारंटी ₹10 लाख तक का लोन: शिशु ₹50,000 तक, किशोर ₹5 लाख तक, तरुण ₹10 लाख तक।'
    },
    who: {
      en: 'Small shop owners, vendors, artisans and anyone starting a small non-farm business.',
      te: 'చిన్న దుకాణదారులు, వ్యాపారులు, చేతివృత్తుల వారు మరియు కొత్తగా చిన్న వ్యాపారం మొదలుపెట్టేవారు.',
      hi: 'छोटे दुकानदार, फेरीवाले, कारीगर और छोटा गैर-कृषि व्यापार शुरू करने वाले।'
    },
    steps: {
      en: [
        'Write a simple plan: what you will sell or make and how much money you need.',
        'Visit any bank, micro-finance company or small finance bank with Aadhaar, PAN, address proof and photos.',
        'Ask for a Mudra loan form and submit it.'
      ],
      te: [
        'సరళమైన ప్లాన్ రాయండి: మీరు ఏమి అమ్ముతారు లేదా తయారు చేస్తారు, ఎంత డబ్బు కావాలి.',
        'ఆధార్, పాన్, చిరునామా రుజువు, ఫోటోలతో ఏదైనా బ్యాంకు లేదా మైక్రో-ఫైనాన్స్ సంస్థకు వెళ్లండి.',
        'ముద్రా రుణ ఫారం అడిగి సమర్పించండి.'
      ],
      hi: [
        'एक सरल योजना लिखें: क्या बेचेंगे या बनाएँगे और कितने पैसे चाहिए।',
        'आधार, पैन, पते का प्रमाण और फोटो लेकर किसी भी बैंक या माइक्रो-फाइनेंस संस्था में जाएँ।',
        'मुद्रा लोन का फॉर्म माँगकर जमा करें।'
      ]
    }
  },
  {
    id: 'scholarship',
    icon: '🎓',
    link: 'scholarships.gov.in',
    kw: ['student', 'scholarship', 'college', 'school fee', 'fees', 'study', 'education', 'tuition', 'విద్యార్థి', 'స్కాలర్‌షిప్', 'స్కాలర్షిప్', 'చదువు', 'కళాశాల', 'ఫీజు', 'विद्यार्थी', 'छात्र', 'स्कॉलरशिप', 'पढ़ाई', 'कॉलेज', 'फीस', 'शिक्षा'],
    name: {
      en: 'National Scholarship Portal (help with study costs)',
      te: 'జాతీయ స్కాలర్‌షిప్ పోర్టల్ (చదువు ఖర్చులకు సహాయం)',
      hi: 'राष्ट्रीय स्कॉलरशिप पोर्टल (पढ़ाई के खर्च में मदद)'
    },
    benefit: {
      en: 'One website to apply for many scholarships for school and college students, including merit-based and for SC, ST, OBC and minority students.',
      te: 'పాఠశాల మరియు కళాశాల విద్యార్థులకు అనేక స్కాలర్‌షిప్‌లకు ఒకే వెబ్‌సైట్‌లో దరఖాస్తు చేయవచ్చు. ప్రతిభ ఆధారిత మరియు ఎస్సీ, ఎస్టీ, ఓబీసీ, మైనారిటీ విద్యార్థులకు ఉన్నాయి.',
      hi: 'स्कूल और कॉलेज के विद्यार्थियों के लिए कई स्कॉलरशिप में आवेदन की एक ही वेबसाइट। मेरिट आधारित तथा एससी, एसटी, ओबीसी और अल्पसंख्यक विद्यार्थियों के लिए भी।'
    },
    who: {
      en: 'Students whose family income and marks meet the scholarship rules. Rules differ for each scholarship.',
      te: 'కుటుంబ ఆదాయం మరియు మార్కులు స్కాలర్‌షిప్ నిబంధనలకు సరిపోయే విద్యార్థులు. ప్రతి స్కాలర్‌షిప్‌కు నిబంధనలు వేరుగా ఉంటాయి.',
      hi: 'वे विद्यार्थी जिनकी पारिवारिक आय और अंक स्कॉलरशिप के नियमों में आते हैं। हर स्कॉलरशिप के नियम अलग हैं।'
    },
    steps: {
      en: [
        'Keep Aadhaar, marksheet, income certificate, caste certificate (if needed) and bank passbook ready.',
        'Register at scholarships.gov.in, or ask your school or college office to help.',
        'Fill the form, upload documents and submit. Your institute will verify it.'
      ],
      te: [
        'ఆధార్, మార్కుల మెమో, ఆదాయ ధృవీకరణ, కుల ధృవీకరణ (అవసరమైతే), బ్యాంకు పాస్‌బుక్ సిద్ధంగా ఉంచండి.',
        'scholarships.gov.in లో నమోదు చేసుకోండి, లేదా మీ పాఠశాల/కళాశాల కార్యాలయం సహాయం అడగండి.',
        'ఫారం నింపి పత్రాలు అప్‌లోడ్ చేసి సమర్పించండి. మీ సంస్థ దాన్ని ధృవీకరిస్తుంది.'
      ],
      hi: [
        'आधार, मार्कशीट, आय प्रमाण पत्र, जाति प्रमाण पत्र (अगर ज़रूरी हो) और बैंक पासबुक तैयार रखें।',
        'scholarships.gov.in पर रजिस्टर करें, या अपने स्कूल/कॉलेज कार्यालय से मदद लें।',
        'फॉर्म भरें, दस्तावेज़ अपलोड करें और जमा करें। आपका संस्थान उसे सत्यापित करेगा।'
      ]
    }
  },
  {
    id: 'jandhan',
    icon: '🏦',
    link: 'pmjdy.gov.in',
    kw: ['bank account', 'zero balance', 'no bank', 'open account', 'savings account', 'బ్యాంకు ఖాతా', 'బ్యాంక్ ఖాతా', 'ఖాతా తెరవ', 'बैंक खाता', 'खाता खोल', 'जन धन'],
    name: {
      en: 'PM Jan Dhan Yojana (zero-balance bank account)',
      te: 'పీఎం జన్ ధన్ యోజన (జీరో బ్యాలెన్స్ బ్యాంకు ఖాతా)',
      hi: 'पीएम जन धन योजना (ज़ीरो बैलेंस बैंक खाता)'
    },
    benefit: {
      en: 'A bank account with no minimum balance, a RuPay debit card and accident insurance cover. Government money can come straight into it.',
      te: 'కనీస బ్యాలెన్స్ అవసరం లేని బ్యాంకు ఖాతా, రూపే డెబిట్ కార్డు మరియు ప్రమాద బీమా. ప్రభుత్వ డబ్బు నేరుగా ఇందులో జమ అవుతుంది.',
      hi: 'बिना न्यूनतम बैलेंस का बैंक खाता, रुपे डेबिट कार्ड और दुर्घटना बीमा। सरकारी पैसा सीधे इसी में आ सकता है।'
    },
    who: {
      en: 'Any Indian citizen aged 10 or above who does not have a bank account.',
      te: 'బ్యాంకు ఖాతా లేని 10 ఏళ్లు లేదా అంతకంటే ఎక్కువ వయసున్న ఏ భారత పౌరుడైనా.',
      hi: '10 साल या उससे ज़्यादा उम्र का कोई भी भारतीय नागरिक जिसके पास बैंक खाता नहीं है।'
    },
    steps: {
      en: [
        'Take your Aadhaar or another ID and a passport-size photo.',
        'Visit any bank branch or the Bank Mitra in your village.',
        'Fill the Jan Dhan account form. No money is needed to open it.'
      ],
      te: [
        'ఆధార్ లేదా మరో గుర్తింపు కార్డు మరియు పాస్‌పోర్ట్ సైజు ఫోటో తీసుకెళ్లండి.',
        'ఏదైనా బ్యాంకు శాఖకు లేదా మీ గ్రామంలోని బ్యాంక్ మిత్రను కలవండి.',
        'జన్ ధన్ ఖాతా ఫారం నింపండి. ఖాతా తెరవడానికి డబ్బు అవసరం లేదు.'
      ],
      hi: [
        'आधार या कोई दूसरा पहचान पत्र और पासपोर्ट साइज़ फोटो साथ ले जाएँ।',
        'किसी भी बैंक शाखा या गाँव के बैंक मित्र के पास जाएँ।',
        'जन धन खाता फॉर्म भरें। खाता खोलने के लिए पैसे नहीं लगते।'
      ]
    }
  },
  {
    id: 'ration',
    icon: '🍚',
    link: 'nfsa.gov.in',
    kw: ['ration', 'rice', 'food grain', 'hungry', 'food', 'wheat', 'రేషన్', 'బియ్యం', 'ఆహార', 'తిండి', 'राशन', 'चावल', 'अनाज', 'खाद्य', 'गेहूँ', 'गेहूं'],
    name: {
      en: 'Ration Card (food grains under the Food Security Act)',
      te: 'రేషన్ కార్డు (ఆహార భద్రతా చట్టం కింద ఆహార ధాన్యాలు)',
      hi: 'राशन कार्ड (खाद्य सुरक्षा कानून के तहत अनाज)'
    },
    benefit: {
      en: 'Subsidised or free food grains, about 5 kg per person per month, from the ration shop.',
      te: 'రేషన్ దుకాణం నుంచి నెలకు ఒక్కొక్కరికి సుమారు 5 కిలోల చొప్పున రాయితీ లేదా ఉచిత ఆహార ధాన్యాలు.',
      hi: 'राशन की दुकान से हर व्यक्ति को महीने में करीब 5 किलो रियायती या मुफ़्त अनाज।'
    },
    who: {
      en: 'Eligible low-income families. Rules and card types are decided by each state.',
      te: 'అర్హత ఉన్న తక్కువ ఆదాయ కుటుంబాలు. నిబంధనలు మరియు కార్డు రకాలు రాష్ట్రాన్ని బట్టి ఉంటాయి.',
      hi: 'पात्र कम आय वाले परिवार। नियम और कार्ड के प्रकार हर राज्य तय करता है।'
    },
    steps: {
      en: [
        'Keep Aadhaar of all family members and address and income proof ready.',
        'Apply at your village or ward secretariat, a Mee Seva centre, or the state civil supplies portal.',
        'Note your application number and check the status with the local ration office.'
      ],
      te: [
        'కుటుంబ సభ్యులందరి ఆధార్, చిరునామా మరియు ఆదాయ రుజువు సిద్ధంగా ఉంచండి.',
        'మీ గ్రామ లేదా వార్డు సచివాలయం, మీ సేవ కేంద్రం లేదా రాష్ట్ర పౌర సరఫరాల పోర్టల్‌లో దరఖాస్తు చేయండి.',
        'దరఖాస్తు నంబర్ రాసుకుని, స్థానిక రేషన్ కార్యాలయంలో స్థితిని తెలుసుకోండి.'
      ],
      hi: [
        'परिवार के सभी सदस्यों का आधार, पते और आय का प्रमाण तैयार रखें।',
        'अपने गाँव/वार्ड सचिवालय, सेवा केंद्र या राज्य के नागरिक आपूर्ति पोर्टल पर आवेदन करें।',
        'आवेदन संख्या लिख लें और स्थानीय राशन कार्यालय में स्थिति पूछें।'
      ]
    }
  },
  {
    id: 'nsap',
    icon: '🧓',
    link: 'nsap.nic.in',
    kw: ['elderly', 'pension', 'పెన్షన్', 'పింఛను', 'पेंशन', 'old age pension', 'widow', 'disabled', 'disability', 'handicap', 'grandmother', 'grandfather', 'వృద్ధ', 'వితంతు', 'వికలాంగ', 'దివ్యాంగ', 'వృద్ధాప్య', 'బామ్మ', 'తాత', 'बुजुर्ग', 'विधवा', 'विकलांग', 'वृद्ध', 'दिव्यांग', 'दादी', 'दादा'],
    name: {
      en: 'National Social Assistance Programme (pension for elderly, widows, disabled)',
      te: 'జాతీయ సామాజిక సహాయ కార్యక్రమం (వృద్ధులు, వితంతువులు, దివ్యాంగులకు పెన్షన్)',
      hi: 'राष्ट्रीय सामाजिक सहायता कार्यक्रम (बुजुर्ग, विधवा, दिव्यांग पेंशन)'
    },
    benefit: {
      en: 'A monthly pension for poor elderly people (60+), widows and people with disabilities. The amount differs by state.',
      te: 'పేద వృద్ధులు (60+), వితంతువులు మరియు దివ్యాంగులకు నెలవారీ పెన్షన్. మొత్తం రాష్ట్రాన్ని బట్టి మారుతుంది.',
      hi: 'गरीब बुज़ुर्गों (60+), विधवाओं और दिव्यांगजनों को मासिक पेंशन। राशि राज्य के अनुसार अलग होती है।'
    },
    who: {
      en: 'Poor (BPL) people aged 60 or above, widows, and persons with disabilities.',
      te: '60 ఏళ్లు పైబడిన పేద (బీపీఎల్) వ్యక్తులు, వితంతువులు మరియు దివ్యాంగులు.',
      hi: '60 साल या उससे ऊपर के गरीब (बीपीएल) लोग, विधवाएँ और दिव्यांगजन।'
    },
    steps: {
      en: [
        'Keep Aadhaar, age proof (or widow/disability certificate), BPL proof and bank passbook ready.',
        'Apply at your Gram Panchayat, ward office or secretariat.',
        'Ask for the application number and follow up until the pension starts.'
      ],
      te: [
        'ఆధార్, వయసు రుజువు (లేదా వితంతు/దివ్యాంగ ధృవీకరణ), బీపీఎల్ రుజువు, బ్యాంకు పాస్‌బుక్ సిద్ధంగా ఉంచండి.',
        'మీ గ్రామ పంచాయతీ, వార్డు కార్యాలయం లేదా సచివాలయంలో దరఖాస్తు చేయండి.',
        'దరఖాస్తు నంబర్ తీసుకుని, పెన్షన్ మొదలయ్యే వరకు అడుగుతూ ఉండండి.'
      ],
      hi: [
        'आधार, उम्र का प्रमाण (या विधवा/दिव्यांग प्रमाण पत्र), बीपीएल प्रमाण और बैंक पासबुक तैयार रखें।',
        'अपनी ग्राम पंचायत, वार्ड कार्यालय या सचिवालय में आवेदन करें।',
        'आवेदन संख्या लें और पेंशन शुरू होने तक पूछताछ करते रहें।'
      ]
    }
  },
  {
    id: 'pmmvy',
    icon: '🤰',
    link: 'pmmvy.wcd.gov.in',
    kw: ['pregnant', 'pregnancy', 'newborn', 'delivery', 'expecting', 'maternity', 'గర్భిణి', 'గర్భవతి', 'ప్రసవ', 'గర్భం', 'गर्भवती', 'गर्भावस्था', 'प्रसव', 'डिलीवरी'],
    name: {
      en: 'PM Matru Vandana Yojana (money for pregnant women)',
      te: 'పీఎం మాతృ వందన యోజన (గర్భిణులకు ఆర్థిక సహాయం)',
      hi: 'पीएम मातृ वंदना योजना (गर्भवती महिलाओं के लिए आर्थिक मदद)'
    },
    benefit: {
      en: 'Cash support, about ₹5,000 in installments for the first living child, to help with nutrition and rest during pregnancy. Rules can change, so confirm the latest amount.',
      te: 'గర్భధారణ సమయంలో పోషణ మరియు విశ్రాంతి కోసం మొదటి సంతానానికి విడతల్లో సుమారు ₹5,000 నగదు సహాయం. నిబంధనలు మారవచ్చు, తాజా మొత్తాన్ని నిర్ధారించుకోండి.',
      hi: 'गर्भावस्था में पोषण और आराम के लिए पहले जीवित बच्चे पर किस्तों में लगभग ₹5,000 की नकद मदद। नियम बदल सकते हैं, इसलिए ताज़ा राशि की पुष्टि करें।'
    },
    who: {
      en: 'Pregnant and breastfeeding women, aged 19 or above, for the first child. Government employees are not covered.',
      te: 'మొదటి సంతానం కోసం 19 ఏళ్లు పైబడిన గర్భిణులు మరియు పాలిచ్చే తల్లులు. ప్రభుత్వ ఉద్యోగులకు వర్తించదు.',
      hi: 'पहले बच्चे के लिए 19 साल या उससे ऊपर की गर्भवती और स्तनपान कराने वाली महिलाएँ। सरकारी कर्मचारी शामिल नहीं हैं।'
    },
    steps: {
      en: [
        'Keep Aadhaar, bank passbook and your mother and child protection card ready.',
        'Register at your nearest Anganwadi centre or government health centre.',
        'Fill the forms at each stage as the worker guides you.'
      ],
      te: [
        'ఆధార్, బ్యాంకు పాస్‌బుక్ మరియు తల్లి-బిడ్డ రక్షణ కార్డు సిద్ధంగా ఉంచండి.',
        'దగ్గరలోని అంగన్‌వాడీ కేంద్రం లేదా ప్రభుత్వ ఆరోగ్య కేంద్రంలో నమోదు చేసుకోండి.',
        'కార్యకర్త చెప్పినట్లు ప్రతి దశలో ఫారాలు నింపండి.'
      ],
      hi: [
        'आधार, बैंक पासबुक और मातृ-शिशु सुरक्षा कार्ड तैयार रखें।',
        'नज़दीकी आंगनवाड़ी केंद्र या सरकारी स्वास्थ्य केंद्र में पंजीकरण कराएँ।',
        'कार्यकर्ता के बताए अनुसार हर चरण में फॉर्म भरें।'
      ]
    }
  }
];
