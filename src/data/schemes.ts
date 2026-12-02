export interface SchemeRule {
  field: 'age' | 'incomeRange' | 'state' | 'category' | 'occupation' | string;
  op: 'gte' | 'lte' | 'eq' | 'in' | 'includesAny' | string;
  value: unknown;
  required?: boolean;
  label: string;
}

export interface SchemeTranslations {
  kn?: {
    title?: string;
    shortDescription?: string;
    benefits?: string[];
  };
  hi?: {
    title?: string;
    shortDescription?: string;
    benefits?: string[];
  };
  te?: {
    title?: string;
    shortDescription?: string;
    benefits?: string[];
  };
}

export interface HardcodedScheme {
  _id: string;
  id: string;
  slug?: string;
  title: string;
  shortDescription: string;
  category:
    | 'education'
    | 'healthcare'
    | 'housing'
    | 'employment'
    | 'women_child'
    | 'senior_citizens'
    | 'agriculture';
  level: 'central' | 'state';
  state: string;
  benefits: string[];
  documentsRequired: string[];
  applyUrl: string;
  sourceUrl: string;
  isActive?: boolean;
  verified?: boolean;
  lastVerified: string | null;
  isSample: boolean;
  translations?: SchemeTranslations;
  rules: SchemeRule[];
}

/**
 * Emergency saved copy (Central, Karnataka, and Andhra Pradesh schemes).
 * Loaded lazily via dynamic import() ONLY if the primary API is unavailable.
 */
export const HARDCODED_SCHEMES: HardcodedScheme[] = [
  {
    "_id": "kar-001",
    "id": "kar-001",
    "slug": "kar-001-gruha-lakshmi-scheme",
    "title": "Gruha Lakshmi Scheme (ಗೃಹಲಕ್ಷ್ಮಿ ಯೋಜನೆ)",
    "shortDescription": "Direct financial assistance of ₹2,000 per month transferred directly to the bank account of the designated woman head of household in Karnataka.",
    "category": "women_child",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Direct benefit transfer (DBT) of ₹2,000 deposited every month into the woman family head's bank account",
      "Unconditional cash support for household nutrition, healthcare, and education needs",
      "Financial independence and economic security for women across rural and urban Karnataka"
    ],
    "documentsRequired": [
      "Aadhaar card of the woman applicant and husband",
      "Karnataka Ration Card (Antyodaya, BPL, or APL) with applicant listed as family head",
      "Bank passbook or Aadhaar-seeded bank account details",
      "Mobile number linked to Aadhaar"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಗೃಹಲಕ್ಷ್ಮಿ ಯೋಜನೆ (Gruha Lakshmi Scheme)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಪ್ರತಿ ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹2,000 ನೇರ ನಗದು ಸಹಾಯ.",
        "benefits": [
          "ಮಹಿಳಾ ಕುಟುಂಬ ಮುಖ್ಯಸ್ಥರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹2,000 ನೇರ ಜಮೆ (DBT)",
          "ಕುಟುಂಬದ ಪೌಷ್ಟಿಕತೆ, ಆರೋಗ್ಯ ಮತ್ತು ದೈನಂದಿನ ಅಗತ್ಯಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು",
          "ಮಹಿಳೆಯರಿಗೆ ಆರ್ಥಿಕ ಸ್ವಾವಲಂಬನೆ ಮತ್ತು ಗೌರವಯುತ ಭದ್ರತೆ"
        ]
      },
      "hi": {
        "title": "गृह लक्ष्मी योजना (Gruha Lakshmi Scheme)",
        "shortDescription": "कर्नाटक की प्रत्येक पात्र परिवार की महिला मुखिया को प्रतिमाह ₹2,000 की प्रत्यक्ष नकद सहायता।",
        "benefits": [
          "महिला मुखिया के बैंक खाते में प्रतिमाह ₹2,000 प्रत्यक्ष लाभ अंतरण (DBT)",
          "परिवार की पोषण, शिक्षा व घरेलू जरूरतों के लिए मासिक संबल",
          "महिलाओं के लिए सामाजिक एवं वित्तीय सशक्तಿಕರಣ"
        ]
      },
      "te": {
        "title": "గృహలక్ష్మి పథకం (Gruha Lakshmi - కర్ణాటక)",
        "shortDescription": "కర్ణాటకలోని అర్హులైన కుటుంబ యజమాని మహిళా బ్యాంక్ ఖాతాకు ప్రతి నెలా ₹2,000 నేరుగా నగదు సహాయం.",
        "benefits": [
          "మహిళా కుటుంబ యజమాని ఖాతాకు ప్రతి నెలా ₹2,000 నేరుగా జమ (DBT)",
          "కుటుంబ పోషణ, ఆరోగ్యం మరియు విద్యా అవసరాలకు ఆర్థిక అండ"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Designated woman head of household"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Eligible household income"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult woman (Age 18+)"
      }
    ]
  },
  {
    "_id": "kar-002",
    "id": "kar-002",
    "slug": "kar-002-gruha-jyothi-scheme",
    "title": "Gruha Jyothi Scheme (ಗೃಹಜ್ಯೋತಿ ಯೋಜನೆ)",
    "shortDescription": "Zero electricity bill for up to 200 units of free power consumption per month for all residential households in Karnataka.",
    "category": "housing",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "100% free electricity up to 200 units per month for domestic consumers",
      "Direct relief from monthly utility power bills for domestic tenants and homeowners",
      "Calculated automatically based on the annual average household consumption plus 10%"
    ],
    "documentsRequired": [
      "Electricity consumer account ID / Meter RR Number",
      "Aadhaar card of the consumer",
      "Rental agreement / Tenancy proof (if residing in rented house)"
    ],
    "applyUrl": "https://sevasindhuplus.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhuplus.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಗೃಹಜ್ಯೋತಿ ಯೋಜನೆ (Gruha Jyothi Scheme)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಗೃಹಬಳಕೆದಾರರಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ಗರಿಷ್ಠ 200 ಯೂನಿಟ್‌ಗಳವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್.",
        "benefits": [
          "ಗೃಹಬಳಕೆಯ ವಿದ್ಯುತ್ ಸಂಪರ್ಕಗಳಿಗೆ 200 ಯೂನಿಟ್‌ಗಳವರೆಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ ವಿದ್ಯುತ್",
          "ಬಾಡಿಗೆದಾರರು ಮತ್ತು ಮನೆ ಮಾಲೀಕರಿಬ್ಬರಿಗೂ ಮಾಸಿಕ ವಿದ್ಯುತ್ ಬಿಲ್ ಹೊರೆಯಿಂದ ವಿನಾಯಿತಿ",
          "ವಾರ್ಷಿಕ ಸರಾಸರಿ ಬಳಕೆಯ ಆಧಾರದ ಮೇಲೆ ಶೂನ್ಯ ಬಿಲ್ ಸೌಲಭ್ಯ"
        ]
      },
      "hi": {
        "title": "गृह ज्योति योजना (Gruha Jyothi Scheme)",
        "shortDescription": "कर्नाटक के सभी घरेलू उपभोक्ताओं को प्रति माह 200 यूनिट तक मुफ्त बिजली।",
        "benefits": [
          "घरेलू मीटर कनेक्शनों के लिए 200 यूनिट तक शून्य बिजली बिल",
          "किरायेदारों और मकान मालिकों दोनों के लिए बिजली बिल में पूर्ण राहत",
          "मासिक बिजली बिलिंग में सीधे सब्सिडी कटौती"
        ]
      },
      "te": {
        "title": "గృహజ్యోతి పథకం (Gruha Jyothi - కర్ణాటక)",
        "shortDescription": "కర్ణాటకలోని గృహ వినియోగదారులకు నెలకు 200 యూనిట్ల వరకు ఉచిత విద్యుత్ పథకం.",
        "benefits": [
          "గృహ విద్యుత్ మీటర్లకు నెలకు 200 యూనిట్ల వరకు జీరో విద్యుత్ బిల్లు",
          "అద్దెదారులు మరియు ఇంటి యజమానులకు విద్యుత్ బిల్లు భారం నుండి ఉపశమనం"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle",
          "high"
        ],
        "required": true,
        "label": "Domestic residential consumer"
      }
    ]
  },
  {
    "_id": "kar-003",
    "id": "kar-003",
    "slug": "kar-003-yuva-nidhi-scheme",
    "title": "Yuva Nidhi Scheme (ಯುವನಿಧಿ ಯೋಜನೆ)",
    "shortDescription": "Monthly unemployment financial allowance for educated youth seeking jobs — ₹3,000 for degree holders and ₹1,500 for diploma holders.",
    "category": "employment",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "₹3,000 per month for unemployed graduates directly transferred via DBT",
      "₹1,500 per month for unemployed diploma holders",
      "Allowance provided for up to 24 months or until employment is secured",
      "Free skill development and placement training sessions"
    ],
    "documentsRequired": [
      "Degree or Diploma completion certificate and marksheets",
      "Aadhaar card and Karnataka Domicile Certificate",
      "Declaration of current unemployment status",
      "Aadhaar-seeded bank passbook copy"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಯುವನಿಧಿ ಯೋಜನೆ (Yuva Nidhi Scheme)",
        "shortDescription": "ಉದ್ಯೋಗ ಹುಡುಕುತ್ತಿರುವ ಪದವೀಧರರಿಗೆ ₹3,000 ಹಾಗೂ ಡಿಪ್ಲೊಮಾಧರರಿಗೆ ₹1,500 ಮಾಸಿಕ ನಿರುದ್ಯೋಗ ಭತ್ಯೆ.",
        "benefits": [
          "ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹3,000 ನೇರ ಬ್ಯಾಂಕ್ ಜಮೆ",
          "ಡಿಪ್ಲೊಮಾ ಪಡೆದ ಯುವಕರಿಗೆ ತಿಂಗಳಿಗೆ ₹1,500 ಆರ್ಥಿಕ ಬೆಂಬಲ",
          "ಗರಿಷ್ಠ 2 ವರ್ಷಗಳವರೆಗೆ ಅಥವಾ ಉದ್ಯೋಗ ದೊರೆಯುವವರೆಗೆ ಸೌಲಭ್ಯ",
          "ಉಚಿತ ಕೌಶಲ್ಯ ತರಬೇತಿ ಮತ್ತು ಉದ್ಯೋಗ ಮೇಳಗಳಲ್ಲಿ ಆದ್ಯತೆ"
        ]
      },
      "hi": {
        "title": "युवा निधि योजना (Yuva Nidhi Scheme)",
        "shortDescription": "रोजगार की तलाश कर रहे युवाओं के लिए मासिक भत्ता — स्नातकों को ₹3,000 एवं डिप्लोमाधारकों को ₹1,500।",
        "benefits": [
          "स्नातक बेरोजगार युवाओं को ₹3,000 प्रतिमाह प्रत्यक्ष सहायता",
          "डिप्लोमा धारकों को ₹1,500 प्रतिमाह भत्ता",
          "अधिकतम 2 वर्ष तक या नौकरी मिलने तक मासिक वित्तीय संबल"
        ]
      },
      "te": {
        "title": "యువనిధి పథకం (Yuva Nidhi - కర్ణాటక)",
        "shortDescription": "కర్ణాటకలో ఉద్యోగం రాని డిగ్రీ మరియు డిప్లొమా గ్రాడ్యుయేట్లకు నెలవారీ నిరుద్యోగ భృతి.",
        "benefits": [
          "డిగ్రీ మరియు డిప్లొమా పట్టభద్రులకు నెలవారీ ఆర్థిక సహాయం (2 సంవత్సరాల వరకు)",
          "ఉద్యోగ శిక్షణతో కూడిన ఆర్థిక భరోసా"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student",
          "general"
        ],
        "required": true,
        "label": "Educated degree or diploma holder"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 20,
        "required": true,
        "label": "Age 20 years or above"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 30,
        "required": true,
        "label": "Age 30 years or below"
      }
    ]
  },
  {
    "_id": "kar-004",
    "id": "kar-004",
    "slug": "kar-004-shakti-scheme",
    "title": "Shakti Scheme (ಶಕ್ತಿ ಯೋಜನೆ - ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ)",
    "shortDescription": "Free travel for all women of Karnataka in ordinary and express state public transport buses across the state.",
    "category": "women_child",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "100% free bus travel in KSRTC, BMTC, NWKRTC, and KKRTC ordinary and express buses",
      "Zero ticket charges for travel to workplace, schools, colleges, and markets",
      "Zero paperwork — available upon presenting valid government photo ID with Karnataka address"
    ],
    "documentsRequired": [
      "Any Karnataka government photo ID with address (Voter ID, Aadhaar, Driving License, or Shakti Smart Card)"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಶಕ್ತಿ ಯೋಜನೆ (Shakti Free Bus Scheme)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ಮಹಿಳೆಯರಿಗೆ ರಾಜ್ಯ ಸಾರಿಗೆ ಸಂಸ್ಥೆಗಳ ಬಸ್‌ಗಳಲ್ಲಿ ಸಂಪೂರ್ಣ ಉಚಿತ ಪ್ರಯಾಣ.",
        "benefits": [
          "KSRTC, BMTC, NWKRTC, KKRTC ಸಾಮಾನ್ಯ ಹಾಗೂ ವೇಗದೂತ ಬಸ್‌ಗಳಲ್ಲಿ ಉಚಿತ ಪ್ರಯಾಣ",
          "ಕೆಲಸ, ಶಾಲೆ, ಕಾಲೇಜು ಹಾಗೂ ಮಾರುಕಟ್ಟೆಗಳಿಗೆ ಪ್ರಯಾಣ ವೆಚ್ಚವಿಲ್ಲದೆ ಓಡಾಟ",
          "ಕರ್ನಾಟಕದ ವಿಳಾಸವಿರುವ ಸರಕಾರಿ ಗುರುತಿನ ಚೀಟಿ ತೋರಿಸಿ 'ಶೂನ್ಯ ದರದ ಟಿಕೆಟ್' ಪಡೆಯುವ ಸೌಲಭ್ಯ"
        ]
      },
      "hi": {
        "title": "शक्ति योजना (Shakti Free Bus Travel)",
        "shortDescription": "कर्नाटक की सभी महिलाओं और छात्राओं के लिए राज्य परिवहन बसों में शत-प्रतिशत निःशुल्क यात्रा।",
        "benefits": [
          "KSRTC, BMTC, NWKRTC और KKRTC की साधारण व एक्सप्रेस बसों में मुफ्त यात्रा",
          "कार्यस्थल व शिक्षण संस्थानों तक आवागमन हेतु शून्य किराया",
          "कर्नाटक पते वाला वैध पहचान पत्र दिखाकर शून्य-टिकट प्राप्त करने की सुविधा"
        ]
      },
      "te": {
        "title": "శక్తి పథకం (Shakti Free Bus Travel - కర్ణాటక)",
        "shortDescription": "కర్ణాటక రాష్ట్ర ఆర్టీసీ సాధారణ బస్సులలో మహిళలకు ఉచిత ప్రయాణ సౌకర్యం.",
        "benefits": [
          "KSRTC, BMTC, NWKRTC, KKRTC సాధారణ బస్సులలో మహిళలకు ఉచిత టికెట్",
          "ఉద్యోగం మరియు చదువు కోసం రోజువారీ ప్రయాణ ఖర్చు ఆదా"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman",
          "student",
          "child"
        ],
        "required": true,
        "label": "Beneficiary is a woman or student girl child"
      }
    ]
  },
  {
    "_id": "kar-005",
    "id": "kar-005",
    "slug": "kar-005-anna-bhagya-scheme",
    "title": "Anna Bhagya Scheme (ಅನ್ನಭಾಗ್ಯ ಯೋಜನೆ)",
    "shortDescription": "10 kg free food grains per person per month (or monetary cash equivalent via DBT) for BPL and Antyodaya Anna Yojana families in Karnataka.",
    "category": "healthcare",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "5 kg free rice plus ₹170 direct bank transfer (₹34/kg for remaining 5 kg) per person every month",
      "Guaranteed household food and nutritional security for vulnerable families",
      "Direct benefit transfer into the bank account of the family head"
    ],
    "documentsRequired": [
      "Karnataka BPL or Antyodaya Ration Card",
      "Aadhaar card seeded with PDS card",
      "Active bank account linked with Aadhaar"
    ],
    "applyUrl": "https://ahara.kar.nic.in/",
    "sourceUrl": "https://ahara.kar.nic.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಅನ್ನಭಾಗ್ಯ ಯೋಜನೆ (Anna Bhagya Scheme)",
        "shortDescription": "ಬಿಪಿಎಲ್ ಹಾಗೂ ಅಂತ್ಯೋದಯ ಕಾರ್ಡುದಾರರಿಗೆ ಪ್ರತಿ ಸದಸ್ಯನಿಗೆ ತಿಂಗಳಿಗೆ 10 ಕೆಜಿ ಉಚಿತ ಆಹಾರ ಧಾನ್ಯ / ನಗದು ನೆರವು.",
        "benefits": [
          "ಪ್ರತಿ ಸದಸ್ಯನಿಗೆ 5 ಕೆಜಿ ಉಚಿತ ಅಕ್ಕಿ ಹಾಗೂ ಹೆಚ್ಚುವರಿ 5 ಕೆಜಿಗೆ ಪ್ರತಿ ಕೆಜಿಗೆ ₹34 ರಂತೆ ನಗದು ಜಮೆ (DBT)",
          "ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಸಂಪೂರ್ಣ ಆಹಾರ ಮತ್ತು ಪೌಷ್ಟಿಕ ಭದ್ರತೆ",
          "ಪಡಿತರ ಅಂಗಡಿಗಳ ಮೂಲಕ ಸುಲಭ ಹಾಗೂ ನಿಯಮಿತ ವಿತರಣೆ"
        ]
      },
      "hi": {
        "title": "अन्न भाग्य योजना (Anna Bhagya Scheme)",
        "shortDescription": "बीपीएल और अंत्योदय परिवारों के प्रति सदस्य को प्रतिमाह 10 किलो मुफ्त खाद्यान्न अथवा नकद सहायता।",
        "benefits": [
          "5 किलो मुफ्त चावल तथा अतिरिक्त 5 किलो के लिए ₹170 का प्रत्यक्ष बैंक अंतरण",
          "गरीब परिवारों के लिए आवश्यक खाद्य एवं पोषण सुरक्षा",
          "आधार लिंक बैंक खाते में सीधे मासिक भुगतान"
        ]
      },
      "te": {
        "title": "అన్నభాగ్య పథకం (Anna Bhagya - కర్ణాటక)",
        "shortDescription": "కర్ణాటకలోని BPL మరియు అంత్యోదయ కార్డు కుటుంబాలకు ఆహార ధాన్యాలు మరియు నగదు సహాయం.",
        "benefits": [
          "ప్రతి కుటుంబ సభ్యునికి నెలవారీ ఉచిత ఆహార ధాన్యాలు/సహాయం",
          "పేద కుటుంబాల ఆహార భద్రతకు తోడ్పాటు"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "BPL or low-income household"
      }
    ]
  },
  {
    "_id": "kar-006",
    "id": "kar-006",
    "slug": "kar-006-sandhya-suraksha-yojana",
    "title": "Sandhya Suraksha Yojana (ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆ)",
    "shortDescription": "Monthly social security pension of ₹1,200 for senior citizens aged 65 years and above from low-income families in Karnataka.",
    "category": "senior_citizens",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Direct pension of ₹1,200 per month credited to bank or post office account",
      "Free medical care in government hospitals and dispensaries",
      "Subsidized KSRTC bus pass for elderly citizens"
    ],
    "documentsRequired": [
      "Age proof certificate (Voter ID, School certificate, or Medical Officer certificate)",
      "Income certificate issued by Tahsildar (annual family income <= ₹50,000)",
      "Domicile / Residence proof in Karnataka (minimum 3 years)",
      "Bank account details"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆ (Sandhya Suraksha Scheme)",
        "shortDescription": "65 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಬಡ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾಸಿಕ ₹1,200 ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ.",
        "benefits": [
          "ಪ್ರತಿ ತಿಂಗಳು ₹1,200 ಪಿಂಚಣಿ ಹಣ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಖಾತೆಗೆ ಜಮೆ",
          "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಉಚಿತ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಮತ್ತು ಚಿಕಿತ್ಸೆ",
          "ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ ಬಸ್ ಪಾಸ್‌ಗಳಲ್ಲಿ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ರಿಯಾಯಿತಿ"
        ]
      },
      "hi": {
        "title": "संध्या सुरक्षा योजना (Sandhya Suraksha Yojana)",
        "shortDescription": "65 वर्ष से अधिक आयु के गरीब वरिष्ठ नागरिकों के लिए ₹1,200 मासिक सामाजिक सुरक्षा पेंशन।",
        "benefits": [
          "₹1,200 मासिक पेंशन सीधे बैंक या डाकघर खाते में",
          "सरकारी अस्पतालों में मुफ्त प्राथमिक व द्वितीयक स्वास्थ्य सेवा",
          "राज्य परिवहन बसों में विशेष रियायती पास सुविधा"
        ]
      },
      "te": {
        "title": "సంధ్యా సురక్షా యోజన (Sandhya Suraksha - కర్ణాటక)",
        "shortDescription": "కర్ణాటకలోని 65 ఏళ్లు పైబడిన సీనియర్ సిటిజన్లకు నెలవారీ వృద్ధాప్య పెన్షన్.",
        "benefits": [
          "అర్హులైన వృద్ధులకు ప్రతి నెలా బ్యాంక్/పోస్టల్ ఖాతాలో పెన్షన్",
          "సీనియర్ సిటిజన్ల ఆరోగ్య మరియు జీవన అవసరాలకు సహాయం"
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 60,
        "required": true,
        "label": "Age 60 years or above"
      },
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low or lower-middle income family"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "senior_citizen"
        ],
        "required": true,
        "label": "Senior citizen beneficiary"
      }
    ]
  },
  {
    "_id": "kar-007",
    "id": "kar-007",
    "slug": "kar-007-raitha-vidya-nidhi-scheme",
    "title": "Raitha Vidya Nidhi Scheme (ರೈತ ವಿದ್ಯಾನಿಧಿ ಯೋಜನೆ)",
    "shortDescription": "Annual scholarship assistance of ₹2,000 to ₹11,000 for children of farmers pursuing higher education and vocational courses in Karnataka.",
    "category": "education",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Annual scholarship from ₹2,000 (PUC/ITI) up to ₹11,000 (Medical/Engineering/Postgraduate)",
      "Direct transfer into student's Aadhaar-linked bank account",
      "Covers children of all registered agricultural landholders and agricultural laborers"
    ],
    "documentsRequired": [
      "Student college admission confirmation & registration number",
      "Farmer ID (FID) or RTC/Pahani document of parent",
      "Student bank passbook with Aadhaar seeding"
    ],
    "applyUrl": "https://ssp.postmatric.karnataka.gov.in/",
    "sourceUrl": "https://ssp.postmatric.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ರೈತ ವಿದ್ಯಾನಿಧಿ ಯೋಜನೆ (Raitha Vidya Nidhi)",
        "shortDescription": "ರೈತರ ಮಕ್ಕಳಿಗೆ ಉನ್ನತ ಶಿಕ್ಷಣ ಮುಂದುವರಿಸಲು ವಾರ್ಷಿಕ ₹2,000 ರಿಂದ ₹11,000 ವರೆಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
        "benefits": [
          "ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ ಹಾಗೂ ಪದವಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ₹2,000 ದಿಂದ ₹11,000 ವರೆಗೆ ವಾರ್ಷಿಕ ನೆರವು",
          "ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ಹಣ ವರ್ಗಾವಣೆ (DBT)",
          "ಕೃಷಿ ಕುಟುಂಬಗಳ ಶೈಕ್ಷಣಿಕ ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಲು ಪ್ರೋತ್ಸಾಹ"
        ]
      },
      "hi": {
        "title": "रैथा विद्या निधि योजना (Raitha Vidya Nidhi)",
        "shortDescription": "कर्नाटक के किसान परिवारों के बच्चों के लिए ₹2,000 से ₹11,000 तक की वार्षिक छात्रवृत्ति।",
        "benefits": [
          "उच्च शिक्षा, डिप्लोमा एवं डिग्री छात्रों को वार्षिक शिक्षण सहायता",
          "छात्र के आधार-लिंक बैंक खाते में सीधे छात्रवृत्ति अंतरण",
          "कृषक परिवारों पर उच्च शिक्षा के आर्थिक बोझ में राहत"
        ]
      },
      "te": {
        "title": "రైత విద్యానిధి పథకం (Raitha Vidya Nidhi - కర్ణాటక)",
        "shortDescription": "కర్ణాటక రైతుల పిల్లల ఉన్నత విద్య కోసం వార్షిక స్కాలర్‌షిప్ సహాయం.",
        "benefits": [
          "PUC నుండి పీజీ వరకు చదువుతున్న రైతుల పిల్లలకు వార్షిక విద్యా నిధి (DBT)",
          "గ్రామీణ విద్యార్థుల ఉన్నత చదువులకు ప్రోత్సాహం"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer",
          "student"
        ],
        "required": true,
        "label": "Child of farmer or enrolled student"
      }
    ]
  },
  {
    "_id": "kar-008",
    "id": "kar-008",
    "slug": "kar-008-vidyasiri-food-accommodation-stipend",
    "title": "Vidyasiri Food & Accommodation Stipend (ವಿದ್ಯಾಸಿರಿ ಯೋಜನೆ)",
    "shortDescription": "Monthly hostel and food stipend of ₹1,500 for post-matric students from backward classes studying outside their home taluk.",
    "category": "education",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "₹1,500 per month food and accommodation stipend for 10 academic months (Total ₹15,000/year)",
      "Supports students who could not secure admission into government student hostels",
      "Direct benefit credit into student's personal savings account"
    ],
    "documentsRequired": [
      "College enrollment certificate and fee receipt",
      "Caste and Income certificate issued by Revenue Department",
      "Proof of residence showing distance of more than 5 km from institution",
      "Student bank account details"
    ],
    "applyUrl": "https://karepass.cgg.gov.in/",
    "sourceUrl": "https://karepass.cgg.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ವಿದ್ಯಾಸಿರಿ ಊಟ ಮತ್ತು ವಸತಿ ಸಹಾಯ (Vidyasiri Scheme)",
        "shortDescription": "ಹಾಸ್ಟೆಲ್ ಸೌಲಭ್ಯ ಸಿಗದ ಗ್ರಾಮೀಣ ಹಿಂದುಳಿದ ವರ್ಗದ ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾಸಿಕ ₹1,500 ಭತ್ಯೆ.",
        "benefits": [
          "ವರ್ಷಕ್ಕೆ 10 ತಿಂಗಳುಗಳ ಕಾಲ ಪ್ರತಿ ತಿಂಗಳು ₹1,500 ಊಟ ಮತ್ತು ವಸತಿ ಭತ್ಯೆ",
          "ಸರ್ಕಾರಿ ವಸತಿ ನಿಲಯ ಸಿಗದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು",
          "ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ಹಣ ಜಮೆ"
        ]
      },
      "hi": {
        "title": "विद्यासिरी भोजन एवं आवास भत्ता (Vidyasiri Scheme)",
        "shortDescription": "कॉलेज छात्रावास से वंचित ग्रामीण पिछड़े वर्ग के छात्रों के लिए ₹1,500 मासिक आवास व भोजन भत्ता।",
        "benefits": [
          "10 शैक्षणिक महीनों के लिए ₹1,500 प्रति माह भोजन एवं आवास सहायता",
          "दूरदराज के कॉलेज छात्रों के लिए उच्च शिक्षा जारी रखने में मदद",
          "छात्र के बैंक खाते में सीधा लाभ अंतरण"
        ]
      },
      "te": {
        "title": "విద్యాసిరి ఫుడ్ & అకామిడేషన్ స్టైపెండ్ (Vidyasiri - కర్ణాటక)",
        "shortDescription": "హాస్టల్ సౌకర్యం లేని పోస్ట్-మెట్రిక్ విద్యార్థులకు భోజన మరియు వసతి సహాయం.",
        "benefits": [
          "కళాశాల విద్యార్థులకు నెలవారీ భోజన మరియు వసతి స్టైపెండ్",
          "ఉన్నత విద్యలో కొనసాగడానికి ఆర్థిక మద్దతు"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student"
        ],
        "required": true,
        "label": "Enrolled college / diploma student"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Family income below ₹2.5 Lakh/year"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 30,
        "required": true,
        "label": "Age 30 years or below"
      }
    ]
  },
  {
    "_id": "kar-009",
    "id": "kar-009",
    "slug": "kar-009-arogya-karnataka-ayushman-bharat-ark",
    "title": "Arogya Karnataka / Ayushman Bharat-ArK (ಆರೋಗ್ಯ ಕರ್ನಾಟಕ)",
    "shortDescription": "Universal healthcare coverage providing cashless secondary and tertiary hospitalization treatment up to ₹5 Lakh per year for BPL families.",
    "category": "healthcare",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Cashless hospitalization up to ₹5,00,000 per family per year for BPL (Eligible) cardholders",
      "30% co-payment financial concession for APL (General) cardholders across government & empaneled private hospitals",
      "Covers 1,650+ surgical and medical procedures without out-of-pocket stress"
    ],
    "documentsRequired": [
      "Karnataka Ration Card (BPL or APL)",
      "Aadhaar card of all family members",
      "Referral from district government hospital (for private hospital procedures)"
    ],
    "applyUrl": "https://arogya.karnataka.gov.in/",
    "sourceUrl": "https://arogya.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಆರೋಗ್ಯ ಕರ್ನಾಟಕ / ಆಯುಷ್ಮಾನ್ ಭಾರತ್-ಆರ್ಕ್ (Arogya Karnataka)",
        "shortDescription": "ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹5 ಲಕ್ಷದವರೆಗೆ ನಗದುರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸಾ ಸೌಲಭ್ಯ.",
        "benefits": [
          "ಬಿಪಿಎಲ್ ಕಾರ್ಡುದಾರರಿಗೆ ವಾರ್ಷಿಕ ₹5,00,000 ವರೆಗೆ ಉಚಿತ ಹಾಗೂ ನಗದುರಹಿತ ಚಿಕಿತ್ಸೆ",
          "ಎಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ಶೇಕಡಾ 30 ರವರೆಗೆ ಚಿಕಿತ್ಸಾ ರಿಯಾಯಿತಿ",
          "1,650 ಕ್ಕೂ ಹೆಚ್ಚು ಕಾಯಿಲೆಗಳು ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ರಕ್ಷಣೆ"
        ]
      },
      "hi": {
        "title": "आरोग्य कर्नाटक स्वास्थ्य योजना (Arogya Karnataka)",
        "shortDescription": "बीपीएल परिवारों के लिए प्रति वर्ष ₹5 लाख तक का कैशलेस द्वितीयक एवं तृतीयक अस्पताल उपचार।",
        "benefits": [
          "प्रति परिवार प्रति वर्ष ₹5,00,000 तक कैशलेस स्वास्थ्य बीमा सुरक्षा",
          "एपीएल परिवारों के लिए 30% तक सरकारी सह-भुगतान रियायत",
          "1,650 से अधिक जटिल उपचारों व सर्जरी के लिए सूचीबद्ध अस्पतालों में सुविधा"
        ]
      },
      "te": {
        "title": "ఆరోగ్య కర్ణాటక / ఆయుష్మాన్ భారత్ (AB-ArK)",
        "shortDescription": "కర్ణాటక కుటుంబాలకు ఉచిత ఆసుపత్రి చికిత్స మరియు ఆరోగ్య బీమా కవరేజ్.",
        "benefits": [
          "BPL కుటుంబాలకు ఏటా గరిష్టంగా ₹5 లక్షల వరకు నగదు రహిత ఆసుపత్రి చికిత్స",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Eligible BPL or general household"
      }
    ]
  },
  {
    "_id": "kar-010",
    "id": "kar-010",
    "slug": "kar-010-ganga-kalyana-irrigation-scheme",
    "title": "Ganga Kalyana Irrigation Scheme (ಗಂಗಾ ಕಲ್ಯಾಣ ಯೋಜನೆ)",
    "shortDescription": "Free borewell drilling, submersible pump sets, and electrical energization for small and marginal farmers belonging to SC, ST, and OBC communities in Karnataka.",
    "category": "agriculture",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "100% free borewell drilling and installation of high-efficiency submersible pump set",
      "Free electricity connection through ESCOMs for farm irrigation",
      "Community lift irrigation systems for groups of smallholder farmers"
    ],
    "documentsRequired": [
      "RTC / Pahani document showing dry land agricultural holding (1 to 5 acres)",
      "Caste and Income certificate issued by competent authority",
      "Small / Marginal farmer certificate from agriculture department"
    ],
    "applyUrl": "https://kmdc.karnataka.gov.in/",
    "sourceUrl": "https://kmdc.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಗಂಗಾ ಕಲ್ಯಾಣ ನೀರಾವರಿ ಯೋಜನೆ (Ganga Kalyana Scheme)",
        "shortDescription": "ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ಹಿಂದುಳಿದ ವರ್ಗದ ರೈತರಿಗೆ ಉಚಿತ ಕೊಳವೆಬಾವಿ, ಪಂಪ್‌ಸೆಟ್ ಮತ್ತು ವಿದ್ಯುತ್ ಸಂಪರ್ಕ.",
        "benefits": [
          "ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರಿಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ ಕೊಳವೆಬಾವಿ ಕೊರೆಯುವಿಕೆ",
          "ಸಬ್‌ಮರ್ಸಿಬಲ್ ಪಂಪ್‌ಸೆಟ್ ಉಪಕರಣಗಳ ಉಚಿತ ವಿತರಣೆ",
          "ಕೃಷಿ ಜಮೀನಿಗೆ ಉಚಿತ ವಿದ್ಯುದ್ದೀಕರಣ ಸಂಪರ್ಕ"
        ]
      },
      "hi": {
        "title": "गंगा कल्याण सिंचाई योजना (Ganga Kalyana Scheme)",
        "shortDescription": "कर्नाटक के छोटे और सीमांत किसानों के लिए मुफ्त बोरवेल, पंपसेट एवं विद्युत कनेक्शन।",
        "benefits": [
          "खेतों में 100% मुफ्त बोरवेल खनन व सबमर्सिबल पंपसेट की स्थापना",
          "बिजली वितरण निगमों द्वारा निःशुल्क कृषि विद्युत कनेक्शन",
          "छोटे किसानों की शुष्क भूमि के लिए सुनिश्चित सिंचाई"
        ]
      },
      "te": {
        "title": "గంగా కళ్యాణ నీటిపారుదల పథకం (Ganga Kalyana)",
        "shortDescription": "కర్ణాటక చిన్న మరియు సన్నకారు రైతుల పొలాల్లో బోర్‌వెల్ మరియు పంప్‌సెట్ సౌకర్యం.",
        "benefits": [
          "బోర్‌వెల్ తవ్వకం, పంప్‌సెట్ మరియు విద్యుదీకరణకు సబ్సిడీ & రుణ సహాయం",
          "వర్షాధార రైతులకు శాశ్వత సాగునీటి వసతి"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer"
        ],
        "required": true,
        "label": "Small or marginal agriculturalist"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low"
        ],
        "required": true,
        "label": "Low-income / BPL farmer household"
      }
    ]
  },
  {
    "_id": "kar-011",
    "id": "kar-011",
    "slug": "kar-011-manasvini-pension-for-destitute-women",
    "title": "Manasvini Pension for Destitute Women (ಮನಸ್ವಿನಿ ಯೋಜನೆ)",
    "shortDescription": "Monthly social security pension of ₹1,200 for unmarried, separated, or deserted destitute women aged 40 years and above in Karnataka.",
    "category": "women_child",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Monthly pension of ₹1,200 directly transferred into beneficiary's bank account",
      "Livelihood dignity and social independence for vulnerable single women",
      "Free medical screening and priority in government welfare camps"
    ],
    "documentsRequired": [
      "Age proof document (Age 40 or above)",
      "Certificate of unmarried / deserted / divorced status signed by Tahsildar / Gram Panchayat",
      "BPL card or annual income certificate below ₹1.5 Lakh",
      "Bank passbook details"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಮನಸ್ವಿನಿ ಯೋಜನೆ (Manasvini Scheme)",
        "shortDescription": "40 ವರ್ಷ ದಾಟಿದ ಅವಿವಾಹಿತ, ವಿಚ್ಛೇದಿತ ಮತ್ತು ನಿರ್ಗತಿಕ ಮಹಿಳೆಯರಿಗೆ ಮಾಸಿಕ ₹1,200 ಪಿಂಚಣಿ.",
        "benefits": [
          "ಪ್ರತಿ ತಿಂಗಳು ₹1,200 ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ ನೇರ ಬ್ಯಾಂಕ್ ಜಮೆ",
          "ಏಕಾಂಗಿ ಮತ್ತು ನಿರ್ಗತಿಕ ಮಹಿಳೆಯರಿಗೆ ಗೌರವಯುತ ಜೀವನ ಭದ್ರತೆ",
          "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಆದ್ಯತೆಯ ಉಚಿತ ಆರೋಗ್ಯ ಸೇವೆ"
        ]
      },
      "hi": {
        "title": "मनस्विनी योजना (Manasvini Scheme)",
        "shortDescription": "40 वर्ष से अधिक आयु की अविवाहित, परित्यक्ता एवं बेसहारा महिलाओं के लिए ₹1,200 मासिक पेंशन।",
        "benefits": [
          "मासिक ₹1,200 वित्तीय पेंशन सीधे बैंक खाते में",
          "निराश्रित एवं एकल महिलाओं के लिए सामाजिक सुरक्षा कवच",
          "सरकारी स्वास्थ्य केंद्रों पर निःशुल्क जांच एवं दवाएं"
        ]
      },
      "te": {
        "title": "మనస్విని పథకం (Manasvini - కర్ణాటక)",
        "shortDescription": "కర్ణాటకలోని అవివాహిత లేదా విడాకులు తీసుకున్న పేద మహిళలకు నెలవారీ పెన్షన్.",
        "benefits": [
          "40 ఏళ్లు పైబడిన అర్హులైన మహిళలకు నెలవారీ ఆర్థిక పెన్షన్",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Destitute, unmarried or deserted woman"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 40,
        "required": true,
        "label": "Age 40 years or above"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low"
        ],
        "required": true,
        "label": "Low income / BPL status"
      }
    ]
  },
  {
    "_id": "kar-012",
    "id": "kar-012",
    "slug": "kar-012-mythri-pension-for-transgender-individuals",
    "title": "Mythri Pension for Transgender Individuals (ಮೈತ್ರಿ ಯೋಜನೆ)",
    "shortDescription": "Monthly social security pension of ₹1,200 for transgender persons in Karnataka to ensure financial self-reliance and social dignity.",
    "category": "employment",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Monthly pension of ₹1,200 credited directly into beneficiary's bank account",
      "Special identity recognition and access to state skill training programs",
      "Direct coverage under state healthcare protection frameworks"
    ],
    "documentsRequired": [
      "Transgender identity certificate / UDID issued by competent district screening authority",
      "Proof of residence in Karnataka (minimum 3 years)",
      "Income certificate or BPL card",
      "Bank account details"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಮೈತ್ರಿ ಯೋಜನೆ (Mythri Transgender Welfare Scheme)",
        "shortDescription": "ಕರ್ನಾಟಕದ ತೃತೀಯಲಿಂಗಿ ವ್ಯಕ್ತಿಗಳಿಗೆ ಮಾಸಿಕ ₹1,200 ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ ಮತ್ತು ಗೌರವಧನ.",
        "benefits": [
          "ಪ್ರತಿ ತಿಂಗಳು ₹1,200 ಪಿಂಚಣಿ ಹಣ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆ",
          "ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಹಾಗೂ ಸ್ವಾವಲಂಬನೆಗೆ ಆರ್ಥಿಕ ಆಸರೆ",
          "ಕೌಶಲ್ಯ ತರಬೇತಿ ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗ ಯೋಜನೆಗಳಲ್ಲಿ ವಿಶೇಷ ಆದ್ಯತೆ"
        ]
      },
      "hi": {
        "title": "मैत्री योजना (Mythri Transgender Pension)",
        "shortDescription": "कर्नाटक के ट्रांसजेंडर समुदाय के व्यक्तियों के लिए ₹1,200 मासिक सामाजिक सुरक्षा पेंशन।",
        "benefits": [
          "₹1,200 प्रतिमाह प्रत्यक्ष बैंक अंतरण पेंशन",
          "सामाजिक गरिमा एवं वित्तीय आत्मनिर्भरता में सहयोग",
          "कौशल विकास व स्वरोजगार सहायता में प्राथमिकता"
        ]
      },
      "te": {
        "title": "మైత్రి పథకం (Mythri - కర్ణాటక)",
        "shortDescription": "కర్ణాటకలోని ట్రాన్స్‌జెండర్ వ్యక్తులకు నెలవారీ సామాజిక భద్రతా పెన్షన్.",
        "benefits": [
          "అర్హులైన ట్రాన్స్‌జెండర్ లబ్ధిదారులకు నెలవారీ ఆర్థిక సహాయం",
          "గౌరవప్రదమైన జీవనం కోసం సామాజిక భద్రత"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low or lower-middle income threshold"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult citizen (Age 18+)"
      }
    ]
  },
  {
    "_id": "cen-001",
    "id": "cen-001",
    "slug": "cen-001-pm-kisan",
    "title": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    "shortDescription": "Income support of ₹6,000 per year transferred in three equal four-monthly installments to all landholding farmer families across India.",
    "category": "agriculture",
    "level": "central",
    "state": "All",
    "benefits": [
      "₹6,000 per year direct income support transferred in 3 tranches of ₹2,000 via DBT",
      "Helps farmers meet agricultural input costs (seeds, fertilizer, labor) ahead of harvest cycles",
      "100% centrally sponsored with direct payment into Aadhaar-seeded bank accounts"
    ],
    "documentsRequired": [
      "Landholding ownership documentation (Khatauni / RTC / RoR records)",
      "Aadhaar card of the farmer beneficiary",
      "Active bank account linked to Aadhaar with completed e-KYC"
    ],
    "applyUrl": "https://pmkisan.gov.in/",
    "sourceUrl": "https://pmkisan.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪಿಎಂ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (PM-KISAN)",
        "shortDescription": "ದೇಶದ ಎಲ್ಲಾ ಅರ್ಹ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 ನೇರ ಆದಾಯ ಬೆಂಬಲ (ಪ್ರತಿ 4 ತಿಂಗಳಿಗೆ ₹2,000).",
        "benefits": [
          "ವರ್ಷಕ್ಕೆ ₹6,000 ನೇರ ನಗದು ವರ್ಗಾವಣೆ (3 ಕಂತುಗಳಲ್ಲಿ ₹2,000)",
          "ಬೀಜ, ಗೊಬ್ಬರ ಹಾಗೂ ಕೃಷಿ ಖರ್ಚುಗಳನ್ನು ಭರಿಸಲು ಸಮಯಕ್ಕೆ ಸರಿಯಾದ ನಗದು ಆಸರೆ",
          "ನೇರವಾಗಿ ಆಧಾರ್ ಜೋಡಿತ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಜಮೆ"
        ]
      },
      "hi": {
        "title": "पीएम किसान सम्मान निधि (PM-KISAN)",
        "shortDescription": "सभी पात्र भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता (तीन किस्तों में)।",
        "benefits": [
          "₹6,000 प्रति वर्ष की वित्तीय सहायता सीधे बैंक खाते में (₹2,000 की 3 समान किस्तें)",
          "बुआई और खाद-बीज की लागत में किसानों को सीधा वित्तीय संबल",
          "शत-प्रतिशत केंद्र सरकार द्वारा वित्तपोषित पारदर्शी डीबीटी योजना"
        ]
      },
      "te": {
        "title": "పిఎం-కిసాన్ సమ్మాన్ నిధి (PM-KISAN)",
        "shortDescription": "దేశవ్యాప్తంగా భూమి కలిగిన రైతు కుటుంబాలకు ఏటా ₹6,000 నేరుగా బ్యాంక్ ఖాతాలో ఆర్థిక సహాయం.",
        "benefits": [
          "సంవత్సరానికి ₹6,000 మూడు సమాన వాయిదాలలో నేరుగా ఖాతాలోకి (DBT)",
          "పంట పెట్టుబడి మరియు వ్యవసాయ అవసరాలకు తోడ్పాటు"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer"
        ],
        "required": true,
        "label": "Landholding agricultural farmer"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Eligible smallholder family"
      }
    ]
  },
  {
    "_id": "cen-002",
    "id": "cen-002",
    "slug": "cen-002-ayushman-bharat-pm-jay",
    "title": "Ayushman Bharat PM-JAY (Jan Arogya Yojana)",
    "shortDescription": "The world's largest government-funded health assurance scheme providing ₹5 Lakh cashless hospitalization cover per family per year.",
    "category": "healthcare",
    "level": "central",
    "state": "All",
    "benefits": [
      "Cashless and paperless inpatient hospitalization coverage up to ₹5,00,000 per family per year",
      "Covers pre-existing medical conditions from day one across 27,000+ empaneled public and private hospitals",
      "Covers up to 3 days of pre-hospitalization and 15 days of post-hospitalization diagnostics and medication"
    ],
    "documentsRequired": [
      "Ration Card or National Food Security Act (NFSA) entitlement",
      "Aadhaar card or Government issued photo identity",
      "Ayushman Golden Card (generated free at CSC / empaneled hospitals)"
    ],
    "applyUrl": "https://pmjay.gov.in/",
    "sourceUrl": "https://pmjay.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಪಿಎಂ-ಜೆಎವೈ (Ayushman Bharat PM-JAY)",
        "shortDescription": "ಪ್ರತಿ ಅರ್ಹ ಕುಟುಂಬಕ್ಕೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷದವರೆಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ ಹಾಗೂ ನಗದುರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ.",
        "benefits": [
          "ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ಪ್ರತಿ ವರ್ಷ ₹5,00,000 ವರೆಗೆ ನಗದುರಹಿತ ಚಿಕಿತ್ಸಾ ರಕ್ಷಣೆ",
          "ದೇಶದಾದ್ಯಂತ 27,000 ಕ್ಕೂ ಹೆಚ್ಚು ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಚಿಕಿತ್ಸೆ ಲಭ್ಯ",
          "ದಾಖಲಾತಿ ಮುನ್ನ ಹಾಗೂ ನಂತರದ ಔಷಧಿ ವೆಚ್ಚಗಳ ಸಂಪೂರ್ಣ ಭರಿಸುವಿಕೆ"
        ]
      },
      "hi": {
        "title": "आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY)",
        "shortDescription": "प्रति पात्र परिवार को प्रति वर्ष ₹5 लाख तक का निःशुल्क एवं कैशलेस द्वितीयक व तृतीयक अस्पताल उपचार।",
        "benefits": [
          "प्रति परिवार प्रति वर्ष ₹5,00,000 तक का कैशलेस स्वास्थ्य बीमा",
          "देशभर के 27,000+ सरकारी एवं निजी सूचीबद्ध अस्पतालों में पोर्टेबल उपचार",
          "पहले दिन से सभी पूर्व बीमारियों व सर्जरी के लिए कवरेज"
        ]
      },
      "te": {
        "title": "ఆయుష్మాన్ భారత్ పిఎం-జయ్ (Ayushman Bharat PM-JAY)",
        "shortDescription": "అర్హులైన కుటుంబాలకు ఏటా ₹5 లక్షల వరకు ఉచిత ఆసుపత్రి వైద్య చికిత్స కవరేజ్.",
        "benefits": [
          "ప్రతి కుటుంబానికి ఏటా ₹5 లక్షల వరకు నగదు రహిత ఆసుపత్రి చికిత్స",
          "దేశవ్యాప్తంగా ప్రభుత్వ మరియు ఎంప్యానెల్ ప్రైవేట్ ఆసుపత్రుల్లో సేవలు"
        ]
      }
    },
    "rules": [
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low or lower-middle income bracket"
      }
    ]
  },
  {
    "_id": "cen-003",
    "id": "cen-003",
    "slug": "cen-003-pradhan-mantri-awas-yojana",
    "title": "Pradhan Mantri Awas Yojana (PMAY - Housing for All)",
    "shortDescription": "Financial construction subsidy of ₹1.2 Lakh to ₹2.5 Lakh for homeless families or families living in non-pucca/kutcha houses.",
    "category": "housing",
    "level": "central",
    "state": "All",
    "benefits": [
      "Direct grant of ₹1,20,000 (plains) to ₹1,30,000 (hilly states) in Gramin, and up to ₹2,50,000 subsidy in Urban",
      "Additional assistance of ₹12,000 for building hygienic toilet under Swachh Bharat Mission",
      "90 days of guaranteed wage support under MGNREGA for house construction labor"
    ],
    "documentsRequired": [
      "Proof of not owning a pucca house anywhere in India",
      "Land title / patta document (preferably in female family head's name)",
      "SECC census confirmation or BPL ration card",
      "Bank account details"
    ],
    "applyUrl": "https://pmayg.nic.in/",
    "sourceUrl": "https://pmayg.nic.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ (PMAY Housing Scheme)",
        "shortDescription": "ಸ್ವಂತ ಪಕ್ಕಾ ಮನೆ ಇಲ್ಲದ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ₹1.2 ಲಕ್ಷದಿಂದ ₹2.5 ಲಕ್ಷದವರೆಗೆ ಮನೆ ನಿರ್ಮಾಣ ಅನುದಾನ.",
        "benefits": [
          "ಮನೆ ನಿರ್ಮಾಣಕ್ಕಾಗಿ ₹1,20,000 ರಿಂದ ₹2,50,000 ವರೆಗೆ ನೇರ ಸರ್ಕಾರಿ ಅನುದಾನ",
          "ಶೌಚಾಲಯ ನಿರ್ಮಾಣಕ್ಕೆ ಹೆಚ್ಚುವರಿ ₹12,000 ಪ್ರೋತ್ಸಾಹಧನ",
          "ಮನೆ ನಿರ್ಮಾಣದ ಶ್ರಮದಾನಕ್ಕೆ ನರೇಗಾ ಅಡಿಯಲ್ಲಿ 90 ದಿನಗಳ ಕೂಲಿ ಹಣ"
        ]
      },
      "hi": {
        "title": "प्रधानमंत्री आवास योजना (PMAY - सबके लिए आवास)",
        "shortDescription": "कच्चे घरों में रहने वाले बेघर परिवारों को पक्के मकान निर्माण हेतु ₹1.2 लाख से ₹2.5 लाख का अनुदान।",
        "benefits": [
          "ग्रामीण क्षेत्रों में ₹1.20 लाख तथा शहरी क्षेत्रों में ब्याज सब्सिडी सहित ₹2.50 लाख तक अनुदान",
          "स्वच्छ भारत मिशन के तहत शौचालय निर्माण के लिए अतिरिक्त ₹12,000",
          "मनरेगा के तहत 90-95 दिनों की अकुशल मजदूरी सहायता"
        ]
      },
      "te": {
        "title": "ప్రధాన మంత్రి ఆవాస్ యోజన (PMAY - గృహ నిర్మాణ పథకం)",
        "shortDescription": "గ్రామీణ మరియు పట్టణ ప్రాంతాలలో ఇల్లు లేని కుటుంబాలకు పక్కా ఇంటి నిర్మాణ సబ్సిడీ.",
        "benefits": [
          "కొత్త పక్కా ఇల్లు కట్టుకోవడానికి కేంద్ర ఆర్థిక సబ్సిడీ",
          "పట్టణ EWS/LIG కుటుంబాలకు గృహ నిర్మాణ సహాయం"
        ]
      }
    },
    "rules": [
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low or lower-middle income family"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 21,
        "required": true,
        "label": "Adult household applicant (Age 21+)"
      }
    ]
  },
  {
    "_id": "cen-004",
    "id": "cen-004",
    "slug": "cen-004-pradhan-mantri-ujjwala-yojana-2-0",
    "title": "Pradhan Mantri Ujjwala Yojana 2.0 (PMUY)",
    "shortDescription": "Deposit-free LPG cooking gas connection, free first cylinder refill, and stove for women from low-income households.",
    "category": "women_child",
    "level": "central",
    "state": "All",
    "benefits": [
      "100% free deposit-free LPG connection issued in the name of the adult woman of the family",
      "First LPG cylinder refill provided completely free of charge",
      "Free double-burner hotplate gas stove included at installation"
    ],
    "documentsRequired": [
      "Ration card confirming family composition",
      "Aadhaar card of applicant woman and adult family members",
      "Bank account details (IFSC code and account number)"
    ],
    "applyUrl": "https://www.pmuy.gov.in/",
    "sourceUrl": "https://www.pmuy.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಉಜ್ವಲ ಯೋಜನೆ (PM Ujjwala Yojana)",
        "shortDescription": "ಬಡ ಕುಟುಂಬಗಳ ಮಹಿಳೆಯರಿಗೆ ಠೇವಣಿ ರಹಿತ ಉಚಿತ ಎಲ್‌ಪಿಜಿ ಅನಿಲ ಸಂಪರ್ಕ, ಗ್ಯಾಸ್ ಒಲೆ ಮತ್ತು ಮೊದಲ ಸಿಲಿಂಡರ್.",
        "benefits": [
          "ಮಹಿಳೆಯರ ಹೆಸರಿನಲ್ಲಿ ಸಂಪೂರ್ಣ ಉಚಿತ ಎಲ್‌ಪಿಜಿ ಅಡುಗೆ ಅನಿಲ ಸಂಪರ್ಕ",
          "ಮೊದಲ ಸಿಲಿಂಡರ್ ಮರುಪೂರಣ (ರೀಫಿಲ್) ಉಚಿತ",
          "ಉಚಿತ ಸ್ಟೌವ್ (ಗ್ಯಾಸ್ ಒಲೆ) ವಿತರಣೆ"
        ]
      },
      "hi": {
        "title": "प्रधानमंत्री उज्ज्वला योजना 2.0 (PM Ujjwala Yojana)",
        "shortDescription": "गरीब परिवारों की महिलाओं को निःशुल्क एलपीजी गैस कनेक्शन, पहला भरा सिलेंडर और गैस चूल्हा।",
        "benefits": [
          "महिला सदस्य के नाम पर पूर्णतः सुरक्षा जमा मुक्त एलपीजी कनेक्शन",
          "पहला गैस सिलेंडर रिफिल बिल्कुल मुफ्त",
          "स्थापना के समय निःशुल्क हॉटप्लेट गैस चूल्हा"
        ]
      },
      "te": {
        "title": "ప్రధాన మంత్రి ఉజ్వల యోజన 2.0 (PMUY - ఉచిత గ్యాస్)",
        "shortDescription": "పేద కుటుంబాల వయోజన మహిళలకు డిపాజిట్ లేని ఉచిత LPG గ్యాస్ కనెక్షన్.",
        "benefits": [
          "ఉచిత LPG గ్యాస్ కనెక్షన్, మొదటి రీఫిల్ మరియు స్టవ్ సౌకర్యం",
          "పొగలేని సురక్షిత వంట వాతావరణం"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Adult woman beneficiary"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income household status"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Age 18 years or above"
      }
    ]
  },
  {
    "_id": "cen-005",
    "id": "cen-005",
    "slug": "cen-005-indira-gandhi-national-old-age-pension-scheme",
    "title": "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
    "shortDescription": "Centrally sponsored social protection monthly pension for elderly citizens aged 60 and above living below the poverty line.",
    "category": "senior_citizens",
    "level": "central",
    "state": "All",
    "benefits": [
      "Direct central pension contributed every month into beneficiary's bank account",
      "Higher monthly pension tier for super-seniors aged 80 years and above",
      "Complemented by state top-up allowances for dignified elderly living"
    ],
    "documentsRequired": [
      "Proof of Age (Voter ID, Birth certificate, or medical age certificate 60+)",
      "BPL Ration Card verifying below-poverty-line entitlement",
      "Aadhaar card and bank account details"
    ],
    "applyUrl": "https://nsap.nic.in/",
    "sourceUrl": "https://nsap.nic.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಇಂದಿರಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಯೋಜನೆ (IGNOAPS)",
        "shortDescription": "ಬಿಪಿಎಲ್ ಕುಟುಂಬದ 60 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾಸಿಕ ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಪಿಂಚಣಿ.",
        "benefits": [
          "ಪ್ರತಿ ತಿಂಗಳು ಹಿರಿಯ ನಾಗರಿಕರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ಪಿಂಚಣಿ ಜಮೆ",
          "80 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಹಿರಿಯರಿಗೆ ಹೆಚ್ಚುವರಿ ಮಾಸಿಕ ಭತ್ಯೆ",
          "ರಾಜ್ಯ ಸರ್ಕಾರದ ಅನುದಾನದೊಂದಿಗೆ ಸಂಯೋಜಿತ ಆರ್ಥಿಕ ನೆರವು"
        ]
      },
      "hi": {
        "title": "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)",
        "shortDescription": "बीपीएल श्रेणी के 60 वर्ष या उससे अधिक आयु के वरिष्ठ नागरिकों के लिए मासिक केंद्रीय पेंशन।",
        "benefits": [
          "प्रत्येक माह बैंक या डाकघर खाते में सीधे पेंशन राशि का अंतरण",
          "80 वर्ष से अधिक आयु के अति-वरिष्ठ नागरिकों को उच्चतर मासिक पेंशन",
          "राज्य सरकार के अंशदान के साथ संयुक्त सामाजिक सुरक्षा"
        ]
      },
      "te": {
        "title": "ఇందిరా గాంధీ జాతీయ వృద్ధాప్య పెన్షన్ పథకం (IGNOAPS)",
        "shortDescription": "BPL కుటుంబాలలోని 60 ఏళ్లు పైబడిన సీనియర్ సిటిజన్లకు నెలవారీ కేంద్ర పెన్షన్ సహాయం.",
        "benefits": [
          "అర్హులైన BPL వృద్ధులకు నెలవారీ కేంద్ర పెన్షన్ వాటా (రాష్ట్ర పెన్షన్‌తో పాటు)",
          "80 ఏళ్లు పైబడిన వారికి అధిక పెన్షన్ సహాయం"
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 60,
        "required": true,
        "label": "Age 60 years or above"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low"
        ],
        "required": true,
        "label": "BPL household status"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "senior_citizen"
        ],
        "required": true,
        "label": "Senior citizen applicant"
      }
    ]
  },
  {
    "_id": "cen-006",
    "id": "cen-006",
    "slug": "cen-006-sukanya-samriddhi-yojana",
    "title": "Sukanya Samriddhi Yojana (SSY)",
    "shortDescription": "High-interest government savings scheme for girl children up to age 10 with guaranteed returns and 100% tax exemption.",
    "category": "women_child",
    "level": "central",
    "state": "All",
    "benefits": [
      "Highest government small-savings sovereign interest rate (currently 8.2% p.a. compounded yearly)",
      "Account can be opened with as little as ₹250 per year up to maximum ₹1,50,000",
      "Triple tax exemption (EEE) on deposit, interest earned, and maturity payout",
      "Matures when the girl child turns 21 or gets married after age 18"
    ],
    "documentsRequired": [
      "Birth certificate of the girl child",
      "Identity and address proof of the parent / legal guardian (Aadhaar / Voter ID)",
      "Passport size photograph of child and guardian"
    ],
    "applyUrl": "https://www.indiapost.gov.in/",
    "sourceUrl": "https://www.indiapost.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ (Sukanya Samriddhi Yojana)",
        "shortDescription": "10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣುಮಕ್ಕಳ ಭವಿಷ್ಯದ ಶಿಕ್ಷಣ ಮತ್ತು ವಿವಾಹಕ್ಕಾಗಿ ಗರಿಷ್ಠ ಬಡ್ಡಿದರದ ಸರ್ಕಾರಿ ಉಳಿತಾಯ ಯೋಜನೆ.",
        "benefits": [
          "ಸರ್ಕಾರದ ಉಳಿತಾಯ ಯೋಜನೆಗಳಲ್ಲೇ ಗರಿಷ್ಠ ಬಡ್ಡಿದರ (ಶೇ. 8.2 ವಾರ್ಷಿಕ ಚಕ್ರಬಡ್ಡಿ)",
          "ಕನಿಷ್ಠ ₹250 ರಿಂದ ಖಾತೆ ಆರಂಭಿಸುವ ಸುಲಭ ಅವಕಾಶ",
          "ಹೆಣ್ಣುಮಗುವಿನ 21ನೇ ವಯಸ್ಸಿಗೆ ಸಂಪೂರ್ಣ ತೆರಿಗೆ ಮುಕ್ತ ಮುಕ್ತಾಯ ಮೊತ್ತ"
        ]
      },
      "hi": {
        "title": "सुकन्या समृद्धि योजना (Sukanya Samriddhi Yojana)",
        "shortDescription": "10 वर्ष तक की बालिकाओं के लिए उच्च ब्याज दर एवं 100% कर-मुक्त सरकारी बचत योजना।",
        "benefits": [
          "सरकारी लघु बचत योजनाओं में उच्चतम ब्याज दर (8.2% वार्षिक चक्रवृद्धि)",
          "मात्र ₹250 से खाता खोलने की सुविधा (अधिकतम ₹1.5 लाख प्रति वर्ष)",
          "जमा राशि, ब्याज और परिपक्वता तीनों पर पूर्ण आयकर छूट (EEE)"
        ]
      },
      "te": {
        "title": "సుకన్య సమృద్ధి యోజన (SSY - బాలికల పొదుపు పథకం)",
        "shortDescription": "10 ఏళ్ల లోపు ఆడపిల్లల చదువు మరియు భవిష్యత్తు కోసం అధిక వడ్డీ, పన్ను రహిత పొదుపు పథకం.",
        "benefits": [
          "ప్రభుత్వ హామీతో అధిక వడ్డీ రేటు మరియు సెక్షన్ 80C పన్ను మినహాయింపు",
          "బాలిక ఉన్నత విద్య మరియు భవిష్యత్తు కోసం దీర్ఘకాలిక నిధి"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "child",
          "woman"
        ],
        "required": true,
        "label": "Girl child in family"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 10,
        "required": true,
        "label": "Child age 10 years or below"
      }
    ]
  },
  {
    "_id": "cen-007",
    "id": "cen-007",
    "slug": "cen-007-pm-svanidhi",
    "title": "PM SVANidhi (Street Vendor's AtmaNirbhar Nidhi)",
    "shortDescription": "Collateral-free working capital micro-loans of ₹10,000 to ₹50,000 with 7% interest subsidy for urban and peri-urban street vendors.",
    "category": "employment",
    "level": "central",
    "state": "All",
    "benefits": [
      "Initial collateral-free working capital loan of ₹10,000, escalatable to ₹20,000 and ₹50,000 upon timely repayment",
      "7% annual interest subsidy credited directly to beneficiary's bank account",
      "Monthly digital transaction cashbacks up to ₹1,200 per year"
    ],
    "documentsRequired": [
      "Certificate of Vending (CoV) / Identity card issued by Urban Local Body (ULB)",
      "Aadhaar card and active mobile number",
      "Bank account details"
    ],
    "applyUrl": "https://pmsvanidhi.mohua.gov.in/",
    "sourceUrl": "https://pmsvanidhi.mohua.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪಿಎಂ ಸ್ವನಿಧಿ ಯೋಜನೆ (PM SVANidhi)",
        "shortDescription": "ಬೀದಿಬದಿ ವ್ಯಾಪಾರಿಗಳಿಗೆ ₹10,000 ದಿಂದ ₹50,000 ವರೆಗೆ ಜಾಮೀನು ರಹಿತ ದುಡಿಯುವ ಬಂಡವಾಳ ಸಾಲ.",
        "benefits": [
          "ಮೊದಲ ಹಂತದಲ್ಲಿ ₹10,000, ಸಕಾಲಿಕ ಮರುಪಾವತಿಗೆ ₹20,000 ಹಾಗೂ ₹50,000 ವರೆಗೆ ಸಾಲ",
          "ಶೇಕಡಾ 7 ರ ಬಡ್ಡಿ ಸಬ್ಸಿಡಿ ನೇರ ಬ್ಯಾಂಕ್ ಜಮೆ",
          "ಡಿಜಿಟಲ್ ವಹಿವಾಟುಗಳಿಗೆ ವಾರ್ಷಿಕ ₹1,200 ವರೆಗೆ ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಪ್ರೋತ್ಸಾಹ"
        ]
      },
      "hi": {
        "title": "पीएम स्वनिधि योजना (PM SVANidhi)",
        "shortDescription": "स्ट्रीट वेंडरों और रेहड़ी-पटरी वालों के लिए ₹10,000 से ₹50,000 तक का संपार्श्विक-मुक्त कार्यशील ऋण।",
        "benefits": [
          "बिना किसी गारंटी के ₹10,000, ₹20,000 और ₹50,000 की कार्यशील पूंजी",
          "समय पर पुनर्भुगतान पर 7% वार्षिक ब्याज सब्सिडी",
          "डिजिटल लेन-देन करने पर प्रतिमाह कैशबैक पुरस्कार"
        ]
      },
      "te": {
        "title": "పిఎం స్వనిధి (PM SVANidhi - వీధి వ్యాపారుల రుణ పథకం)",
        "shortDescription": "వీధి వ్యాపారులకు పూచీకత్తు లేని తక్కువ వడ్డీ మైక్రో వర్కింగ్ క్యాపిటల్ రుణం.",
        "benefits": [
          "వ్యాపార పెట్టుబడికి దశలవారీగా పూచీకత్తు లేని రుణం మరియు వడ్డీ సబ్సిడీ",
          "డిజిటల్ చెల్లింపులపై క్యాష్‌బ్యాక్ ప్రోత్సాహకాలు"
        ]
      }
    },
    "rules": [
      {
        "field": "occupation",
        "op": "eq",
        "value": "vendor",
        "required": true,
        "label": "Street vendor, hawker or micro-retailer"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Age 18 years or above"
      }
    ]
  },
  {
    "_id": "cen-008",
    "id": "cen-008",
    "slug": "cen-008-atal-pension-yojana",
    "title": "Atal Pension Yojana (APY - Pension for Unorganized Sector)",
    "shortDescription": "Guaranteed monthly pension of ₹1,000 to ₹5,000 for life starting from age 60 for unorganized workers who join between ages 18 and 40.",
    "category": "senior_citizens",
    "level": "central",
    "state": "All",
    "benefits": [
      "Guaranteed monthly pension ranging from ₹1,000 up to ₹5,000 upon reaching age 60",
      "Same pension amount continued to spouse upon subscriber's demise",
      "Full accumulated pension corpus returned to designated nominee",
      "Very low monthly contribution starting as low as ₹42/month (at age 18)"
    ],
    "documentsRequired": [
      "Savings bank account with auto-debit facility enabled",
      "Aadhaar card of subscriber and spouse",
      "Nominee details"
    ],
    "applyUrl": "https://www.npscra.nsdl.co.in/",
    "sourceUrl": "https://www.npscra.nsdl.co.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ (Atal Pension Yojana)",
        "shortDescription": "ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರಿಗೆ 60 ವರ್ಷ ವಯಸ್ಸಿನ ನಂತರ ಖಾತರಿಪಡಿಸಿದ ಮಾಸಿಕ ₹1,000 ದಿಂದ ₹5,000 ಪಿಂಚಣಿ.",
        "benefits": [
          "60 ವರ್ಷ ತುಂಬಿದ ನಂತರ ಜೀವಿತಾವಧಿಯವರೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹1,000 ದಿಂದ ₹5,000 ನಿಶ್ಚಿತ ಪಿಂಚಣಿ",
          "ಚಂದಾದಾರರ ನಿಧನದ ನಂತರ ಪತಿ/ಪತ್ನಿಗೆ ಅದೇ ಮೊತ್ತದ ಪಿಂಚಣಿ ಮುಂದುವರಿಕೆ",
          "ವಾರಸುದಾರರಿಗೆ ಸಂಪೂರ್ಣ ಠೇವಣಿ ನಿಧಿ ವಾಪಸಾತಿ"
        ]
      },
      "hi": {
        "title": "अटल पेंशन योजना (Atal Pension Yojana)",
        "shortDescription": "असंगठित क्षेत्र के कामगारों के लिए 60 वर्ष की आयु से ₹1,000 से ₹5,000 की आजीवन गारंटीशुदा मासिक पेंशन।",
        "benefits": [
          "60 वर्ष की उम्र से ₹1,000, ₹2,000, ₹3,000, ₹4,000 या ₹5,000 की निश्चित मासिक पेंशन",
          "अभिदाता की मृत्यु के उपरांत जीवनसाथी को समान पेंशन की गारंटी",
          "नामित व्यक्ति (नॉमिनी) को पूरी पेंशन संचित निधि की वापसी"
        ]
      },
      "te": {
        "title": "అటల్ పెన్షన్ యోజన (APY - అసంఘటిత రంగ పెన్షన్)",
        "shortDescription": "60 ఏళ్ల తర్వాత ₹1,000 నుండి ₹5,000 వరకు హామీ నెలవారీ పెన్షన్ అందించే పథకం.",
        "benefits": [
          "60 ఏళ్ల తర్వాత కనీస హామీ నెలవారీ పెన్షన్",
          "18–40 ఏళ్ల పౌరులకు తక్కువ నెలవారీ జమతో చేరే అవకాశం"
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Minimum age 18"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 40,
        "required": true,
        "label": "Maximum entry age 40"
      }
    ]
  },
  {
    "_id": "cen-009",
    "id": "cen-009",
    "slug": "cen-009-pradhan-mantri-matsya-sampada-yojana",
    "title": "Pradhan Mantri Matsya Sampada Yojana (PMMSY)",
    "shortDescription": "Government financial subsidies of 40% to 60% for motorized fishing vessels, biofloc aquaculture units, cold storage, and fish farming.",
    "category": "agriculture",
    "level": "central",
    "state": "All",
    "benefits": [
      "40% government financial subsidy for general category and 60% subsidy for women and SC/ST beneficiaries",
      "Funding for pond construction, biofloc units, ice plants, and refrigerated fish transport vans",
      "Livelihood risk insurance coverage for fishermen and coastal workers"
    ],
    "documentsRequired": [
      "Fisherman identity card / proof of inland or marine fishing involvement",
      "Land or waterbody lease/ownership documents (for aquaculture)",
      "Aadhaar card and bank account details"
    ],
    "applyUrl": "https://pmmsy.dof.gov.in/",
    "sourceUrl": "https://pmmsy.dof.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಮತ್ಸ್ಯ ಸಂಪದ ಯೋಜನೆ (PMMSY)",
        "shortDescription": "ಮೀನುಗಾರರು ಮತ್ತು ಜಲಚರ ಸಾಕಣೆದಾರರಿಗೆ ಶೇಕಡಾ 40 ರಿಂದ 60 ರವರೆಗೆ ಸರ್ಕಾರಿ ಸಹಾಯಧನ ಮತ್ತು ಸಲಕರಣೆ ನೆರವು.",
        "benefits": [
          "ಸಾಮಾನ್ಯ ವರ್ಗಕ್ಕೆ ಶೇ. 40 ಹಾಗೂ ಮಹಿಳೆಯರು ಮತ್ತು ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ಫಲಾನುಭವಿಗಳಿಗೆ ಶೇ. 60 ಸಬ್ಸಿಡಿ",
          "ಬಯೋಫ್ಲಾಕ್, ಮೀನು ಮರಿ ಸಾಕಣೆ ಕೊಳಗಳು ಮತ್ತು ಶೀತಲ ವಾಹನಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು",
          "ಮೀನುಗಾರರಿಗೆ ವಿಶೇಷ ಜೀವ ವಿಮಾ ಸೌಲಭ್ಯ"
        ]
      },
      "hi": {
        "title": "प्रधानमंत्री मत्स्य संपदा योजना (PMMSY)",
        "shortDescription": "मछुआरों और मत्स्य पालकों के लिए नावों, बायोफ्लॉक इकाइयों एवं तालाब निर्माण हेतु 40% से 60% तक सब्सिडी।",
        "benefits": [
          "सामान्य वर्ग को 40% तथा महिला व एससी/एसटी लाभार्थियों को 60% तक सरकारी अनुदान",
          "आधुनिक मत्स्य पालन, हैचरी और कोल्ड-चेन वैन के लिए वित्तीय सहायता",
          "पारंपरिक मछुआरों के लिए दुर्घटना बीमा सुरक्षा"
        ]
      },
      "te": {
        "title": "ప్రధాన మంత్రి మత్స్య సంపద యోజన (PMMSY)",
        "shortDescription": "మత్స్యకారులు మరియు ఆక్వాకల్చర్ రైతులకు బోట్లు, కోల్డ్ స్టోరేజ్ మరియు బీమా సబ్సిడీ.",
        "benefits": [
          "చేపల పెంపకం మరియు మత్స్య మౌలిక సదుపాయాలపై ప్రభుత్వ సబ్సిడీ",
          "మత్స్యకారులకు ప్రమాద బీమా రక్షణ"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer",
          "general"
        ],
        "required": true,
        "label": "Fisherman, fish farmer or agriculturalist"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Eligible small enterprise bracket"
      }
    ]
  },
  {
    "_id": "cen-010",
    "id": "cen-010",
    "slug": "cen-010-pradhan-mantri-mudra-yojana",
    "title": "Pradhan Mantri Mudra Yojana (PMMY - Micro Enterprise Loans)",
    "shortDescription": "Collateral-free institutional micro-credit loans up to ₹10 Lakh for small business entrepreneurs across Shishu, Kishore, and Tarun tiers.",
    "category": "employment",
    "level": "central",
    "state": "All",
    "benefits": [
      "Zero collateral or third-party guarantee needed for loans up to ₹10,00,000",
      "Three distinct funding categories: Shishu (up to ₹50,000), Kishore (₹50k - ₹5L), and Tarun (₹5L - ₹10L)",
      "Available across commercial banks, RRBs, small finance banks, and MFIs for manufacturing, trade, and services"
    ],
    "documentsRequired": [
      "Business proposal and quotation of machinery / working capital requirement",
      "Identity and business address proof (Udyam Registration or trade license)",
      "Bank statement for previous 6 months",
      "Applicant passport size photographs"
    ],
    "applyUrl": "https://www.mudra.org.in/",
    "sourceUrl": "https://www.mudra.org.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಮುದ್ರಾ ಯೋಜನೆ (PMMY Mudra Loans)",
        "shortDescription": "ಸಣ್ಣ ವ್ಯಾಪಾರಿಗಳು, ನೇಕಾರರು ಮತ್ತು ಉದ್ಯಮಿಗಳಿಗೆ ₹10 ಲಕ್ಷದವರೆಗೆ ಜಾಮೀನು ರಹಿತ ಸಾಲ ಸೌಲಭ್ಯ.",
        "benefits": [
          "ಯಾವುದೇ ಆಸ್ತಿ ಅಡಮಾನವಿಲ್ಲದೆ ₹10,00,000 ವರೆಗೆ ಸಾಲ",
          "ಶಿಶು (₹50,000 ವರೆಗೆ), ಕಿಶೋರ್ (₹50,000 - ₹5 ಲಕ್ಷ) ಮತ್ತು ತರುಣ್ (₹5 ಲಕ್ಷ - ₹10 ಲಕ್ಷ) ವಿಭಾಗಗಳು",
          "ಅತ್ಯಂತ ಕಡಿಮೆ ಸಂಸ್ಕರಣಾ ಶುಲ್ಕ ಮತ್ತು ಸ್ಪರ್ಧಾತ್ಮಕ ಬಡ್ಡಿದರ"
        ]
      },
      "hi": {
        "title": "प्रधानमंत्री मुद्रा योजना (PMMY - मुद्रा ऋण)",
        "shortDescription": "सूक्ष्म व लघु उद्यमियों के लिए बिना किसी गारंटी के ₹10 लाख तक का संस्थागत व्यापार ऋण।",
        "benefits": [
          "बिना किसी जमानत या संपार्श्विक के ₹10,00,000 तक का व्यवसाय ऋण",
          "तीन श्रेणियां: शिशु (₹50,000 तक), किशोर (₹5 लाख तक) एवं तरुण (₹10 लाख तक)",
          "विनिर्माण, व्यापार एवं सेवा क्षेत्र में नए व्यवसाय शुरू करने हेतु सुलभ पूंजी"
        ]
      },
      "te": {
        "title": "ప్రధాన మంత్రి ముద్రా యోజన (PMMY - మైక్రో వ్యాపార రుణాలు)",
        "shortDescription": "చిన్న వ్యాపారులు మరియు స్వయం ఉపాధి దారులకు శిశు, కిషోర్, తరుణ్ విభాగాలలో వ్యాపార రుణాలు.",
        "benefits": [
          "పూచీకత్తు లేకుండా ₹10 లక్షల/₹20 లక్షల శ్రేణులలో చిన్న వ్యాపార రుణాలు",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult entrepreneur (Age 18+)"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Eligible small business owner"
      }
    ]
  },
  {
    "_id": "kar-013",
    "id": "kar-013",
    "slug": "kar-013-bhagyalakshmi-scheme",
    "title": "Bhagyalakshmi Scheme (ಭಾಗ್ಯಲಕ್ಷ್ಮಿ ಯೋಜನೆ)",
    "shortDescription": "Financial savings bond and educational milestone assistance for girl children born into eligible BPL families in Karnataka.",
    "category": "women_child",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Fixed deposit savings bond issued in the girl child’s name",
      "Educational milestone support and maturity benefit subject to official conditions",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Birth certificate of the girl child",
      "Karnataka BPL Ration Card",
      "Aadhaar card of parents / guardian",
      "School enrollment / immunization record where applicable"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಭಾಗ್ಯಲಕ್ಷ್ಮಿ ಯೋಜನೆ (Bhagyalakshmi Scheme)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳಲ್ಲಿ ಜನಿಸುವ ಹೆಣ್ಣುಮಕ್ಕಳಿಗೆ ಉಳಿತಾಯ ಬಾಂಡ್ ಹಾಗೂ ಶೈಕ್ಷಣಿಕ ಪ್ರೋತ್ಸಾಹಧನ.",
        "benefits": [
          "ಹೆಣ್ಣುಮಗುವಿನ ಹೆಸರಿನಲ್ಲಿ ಸರ್ಕಾರಿ ಉಳಿತಾಯ ಬಾಂಡ್",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "भाग्यलक्ष्मी योजना (Bhagyalakshmi Scheme)",
        "shortDescription": "कर्नाटक के बीपीएल परिवारों में जन्मी बालिकाओं के लिए वित्तीय बचत बांड और शिक्षा सहायता।",
        "benefits": [
          "बालिका के नाम पर सरकारी बचत बांड",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "భాగ్యలక్ష్మి పథకం (Bhagyalakshmi - కర్ణాటక)",
        "shortDescription": "BPL కుటుంబాలలో జన్మించిన బాలికల విద్య మరియు భవిష్యత్తు కోసం ఆర్థిక బాండ్.",
        "benefits": [
          "బాలిక పేరిట మెచ్యూరిటీ బాండ్ మరియు వార్షిక విద్యా స్కాలర్‌షిప్",
          "బాలికా విద్య మరియు సంక్షేమానికి ప్రోత్సాహం"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "child",
          "woman"
        ],
        "required": true,
        "label": "Girl child or woman beneficiary"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low"
        ],
        "required": true,
        "label": "BPL / low-income household"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-014",
    "id": "kar-014",
    "slug": "kar-014-stree-shakti-self-help-group-scheme",
    "title": "Stree Shakti Self-Help Group Scheme (ಸ್ತ್ರೀ ಶಕ್ತಿ ಯೋಜನೆ)",
    "shortDescription": "Revolving fund grants, thrift savings support, and group micro-enterprise credit linkage for rural women Self-Help Groups in Karnataka.",
    "category": "women_child",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Revolving seed fund support for registered women Self-Help Groups (SHGs)",
      "Bank credit linkage and interest support for group livelihoods",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Registered Stree Shakti SHG group membership record",
      "Group bank passbook and resolution copy",
      "Aadhaar and ration card of group office bearers"
    ],
    "applyUrl": "https://karnataka.gov.in/",
    "sourceUrl": "https://karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಸ್ತ್ರೀ ಶಕ್ತಿ ಸ್ವ-ಸಹಾಯ ಗುಂಪು ಯೋಜನೆ (Stree Shakti Scheme)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಮಹಿಳಾ ಸ್ವ-ಸಹಾಯ ಗುಂಪುಗಳಿಗೆ ಸುತ್ತು ನಿಧಿ ಮತ್ತು ಜೀವನೋಪಾಯ ಬ್ಯಾಂಕ್ ಸಾಲದ ನೆರವು.",
        "benefits": [
          "ನೋಂದಾಯಿತ ಮಹಿಳಾ ಗುಂಪುಗಳಿಗೆ ಆರ್ಥಿಕ ಬೆಂಬಲ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "स्त्री शक्ति स्वयं सहायता समूह योजना (Stree Shakti Scheme)",
        "shortDescription": "कर्नाटक में महिला स्वयं सहायता समूहों के लिए आजीविका और ऋण संबद्ध सहायता।",
        "benefits": [
          "महिला स्वयं सहायता समूहों को आवर्ती निधि सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "స్త్రీ శక్తి స్వయం సహాయక సంఘ పథకం (Stree Shakti)",
        "shortDescription": "గ్రామీణ మహిళా స్వయం సహాయక సంఘాలకు పొదుపు ప్రోత్సాహకాలు మరియు తక్కువ వడ్డీ రుణాలు.",
        "benefits": [
          "మహిళా సంఘాలకు రివాల్వింగ్ ఫండ్ మరియు బ్యాంక్ రుణ అనుసంధానం",
          "సూక్ష్మ వ్యాపారాల ద్వారా ఆర్థిక స్వావలంబన"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Woman SHG participant"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult beneficiary (Age 18+)"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-015",
    "id": "kar-015",
    "slug": "kar-015-udyogini-women-entrepreneurship-scheme",
    "title": "Udyogini Women Entrepreneurship Scheme (ಉದ್ಯೋಗಿನಿ ಯೋಜನೆ)",
    "shortDescription": "Subsidized self-employment business loans for women entrepreneurs across Karnataka to start small trade, craft, or service ventures.",
    "category": "employment",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Capital subsidy on bank loans for eligible women starting micro-enterprises",
      "Higher subsidy support for SC/ST, widowed, or destitute women categories",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Age proof and Karnataka residence proof",
      "Income certificate and caste certificate (if applicable)",
      "Simple project report / enterprise quotation",
      "Bank passbook details"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಉದ್ಯೋಗಿನಿ ಮಹಿಳಾ ಉದ್ಯಮ ಯೋಜನೆ (Udyogini Scheme)",
        "shortDescription": "ಸ್ವಯಂ ಉದ್ಯೋಗ ಆರಂಭಿಸಲು ಬಯಸುವ ಕರ್ನಾಟಕದ ಮಹಿಳೆಯರಿಗೆ ಸಬ್ಸಿಡಿ ಸಹಿತ ಬ್ಯಾಂಕ್ ಸಾಲ ನೆರವು.",
        "benefits": [
          "ಸಣ್ಣ ಉದ್ಯಮಗಳಿಗೆ ಸಾಲದ ಮೇಲೆ ಸರ್ಕಾರಿ ಸಹಾಯಧನ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "उद्योगिनी महिला उद्यमिता योजना (Udyogini Scheme)",
        "shortDescription": "कर्नाटक की महिला उद्यमियों को लघु व्यवसाय शुरू करने के लिए सब्सिडी आधारित बैंक ऋण सहायता।",
        "benefits": [
          "स्वरोजगार व्यवसाय ऋण पर सरकारी सब्सिडी",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "ఉద్యోగిని మహిళా పారిశ్రామిక పథకం (Udyogini)",
        "shortDescription": "స్వయం ఉపాధి మరియు చిన్న వ్యాపారాలు ప్రారంభించే మహిళలకు సబ్సిడీ బ్యాంక్ రుణాలు.",
        "benefits": [
          "మహిళా పారిశ్రామికవేత్తలకు సబ్సిడీతో కూడిన వ్యాపార రుణాలు",
          "ప్రస్తుత పరిమితుల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Woman applicant"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult applicant (Age 18+)"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-016",
    "id": "kar-016",
    "slug": "kar-016-karnataka-ssp-post-matric-scholarship",
    "title": "Karnataka SSP Post-Matric Scholarship (ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ)",
    "shortDescription": "Unified state portal scholarship and fee reimbursement for eligible Karnataka students in PUC, ITI, Diploma, Degree, and PG courses.",
    "category": "education",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Direct tuition fee reimbursement and maintenance allowance through SSP",
      "Single application connects Backward Classes, SC, ST, and Minority welfare departments",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "SATS / College enrollment & previous marks card",
      "Valid Karnataka Caste & Income certificate (RD number)",
      "Aadhaar card seeded with student bank account"
    ],
    "applyUrl": "https://ssp.postmatric.karnataka.gov.in/",
    "sourceUrl": "https://ssp.postmatric.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕರ್ನಾಟಕ SSP ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ (SSP Post-Matric)",
        "shortDescription": "ಪಿಯುಸಿ, ಪದವಿ ಮತ್ತು ಸ್ನಾತಕೋತ್ತರ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶುಲ್ಕ ಮರುಪಾವತಿ ಹಾಗೂ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
        "benefits": [
          "ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कर्नाटक SSP पोस्ट-मैट्रिक छात्रवृत्ति (SSP Post-Matric)",
        "shortDescription": "कर्नाटक में कॉलेज, डिप्लोमा एवं स्नातकोत्तर छात्रों के लिए शुल्क प्रतिपूर्ति और छात्रवृत्ति।",
        "benefits": [
          "सीधे छात्र के खाते में शिक्षण शुल्क सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కర్ణాటక SSP పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్",
        "shortDescription": "SC, ST, OBC మరియు మైనారిటీ కళాశాల విద్యార్థులకు రాష్ట్ర ఫీజు మరియు స్కాలర్‌షిప్ పోర్టల్.",
        "benefits": [
          "ట్యూషన్ ఫీజు రీయింబర్స్‌మెంట్ మరియు వార్షిక మెయింటెనెన్స్ భత్యం (DBT)",
          "SSP ద్వారా ఒకే వేదికపై దరఖాస్తు"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student"
        ],
        "required": true,
        "label": "Enrolled post-matric student"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Eligible household income bracket"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-017",
    "id": "kar-017",
    "slug": "kar-017-karnataka-ssp-pre-matric-scholarship",
    "title": "Karnataka SSP Pre-Matric Scholarship (ಪೂರ್ವ-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ)",
    "shortDescription": "State education scholarship support for school-going students (Classes 1 to 10) from eligible low-income households in Karnataka.",
    "category": "education",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Annual school scholarship supporting books, uniforms, and attendance",
      "Transferred directly via DBT through Karnataka State Scholarship Portal",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Student SATS ID from school",
      "Caste and Income certificate (RD number)",
      "Aadhaar of student and parent bank passbook"
    ],
    "applyUrl": "https://ssp.karnataka.gov.in/",
    "sourceUrl": "https://ssp.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕರ್ನಾಟಕ SSP ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿವೇತನ (SSP Pre-Matric)",
        "shortDescription": "1 ರಿಂದ 10ನೇ ತರಗತಿ ಶಾಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ನೆರವು.",
        "benefits": [
          "ಶಾಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ನೇರ ಬ್ಯಾಂಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कर्नाटक SSP प्री-मैट्रिक छात्रवृत्ति (SSP Pre-Matric)",
        "shortDescription": "कर्नाटक में कक्षा 1 से 10 तक के पात्र स्कूली छात्रों के लिए वार्षिक छात्रवृत्ति सहायता।",
        "benefits": [
          "स्कूली छात्रों को वार्षिक शिक्षा सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కర్ణాటక SSP ప్రీ-మెట్రిక్ స్కాలర్‌షిప్",
        "shortDescription": "1 నుండి 10వ తరగతి వరకు చదువుతున్న అర్హులైన విద్యార్థులకు వార్షిక స్కాలర్‌షిప్.",
        "benefits": [
          "పాఠశాల విద్యార్థుల ఖాతాలోకి వార్షిక ఉపకారవేతనం (DBT)",
          "చదువు మధ్యలో మానేయకుండా ప్రోత్సాహం"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student",
          "child"
        ],
        "required": true,
        "label": "School-going student or child"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 18,
        "required": true,
        "label": "School age (18 or below)"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-018",
    "id": "kar-018",
    "slug": "kar-018-arivu-education-loan-scheme",
    "title": "Arivu Education Loan Scheme (ಅರಿವು ಶೈಕ್ಷಣಿಕ ಸಾಲ ಯೋಜನೆ)",
    "shortDescription": "Low-interest education loan assistance for students pursuing professional, medical, engineering, and technical courses in Karnataka.",
    "category": "education",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Concessional education loan for CET / NEET / professional degree admissions",
      "Lower interest burden compared to commercial education loans",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "CET / Admission allotment letter and fee structure",
      "Karnataka domicile, caste, and income certificate",
      "Student Aadhaar and bank account details"
    ],
    "applyUrl": "https://kmdc.karnataka.gov.in/",
    "sourceUrl": "https://kmdc.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಅರಿವು ಶೈಕ್ಷಣಿಕ ಸಾಲ ಯೋಜನೆ (Arivu Education Loan)",
        "shortDescription": "ವೃತ್ತಿಪರ ಹಾಗೂ ಉನ್ನತ ಶಿಕ್ಷಣ ಪಡೆಯುತ್ತಿರುವ ಕರ್ನಾಟಕದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕಡಿಮೆ ಬಡ್ಡಿದರದ ಶೈಕ್ಷಣಿಕ ಸಾಲ.",
        "benefits": [
          "ವೃತ್ತಿಪರ ಕೋರ್ಸ್ ಶುಲ್ಕ ಪಾವತಿಗೆ ರಿಯಾಯಿತಿ ಸಾಲ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "अरिவு शिक्षा ऋण योजना (Arivu Education Loan)",
        "shortDescription": "कर्नाटक के व्यावसायिक और तकनीकी पाठ्यक्रम छात्रों के लिए कम ब्याज दर पर शिक्षा ऋण।",
        "benefits": [
          "उच्च एवं व्यावसायिक शिक्षा के लिए रियायती ऋण सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "అరివు విద్యా రుణ పథకం (Arivu Education Loan)",
        "shortDescription": "వైద్య, ఇంజనీరింగ్ మరియు వృత్తిపరమైన కోర్సులకు తక్కువ వడ్డీ విద్యా రుణం.",
        "benefits": [
          "వృత్తిపరమైన ఉన్నత విద్య కోర్సులకు తక్కువ వడ్డీ విద్యా రుణం",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student"
        ],
        "required": true,
        "label": "Student in professional/higher education"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Eligible family income limit"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-019",
    "id": "kar-019",
    "slug": "kar-019-karnataka-construction-workers-education-assistance",
    "title": "Karnataka Construction Workers Education Assistance (ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ವಿದ್ಯಾರ್ಥಿವೇತನ)",
    "shortDescription": "Educational financial aid for children of registered building and construction workers in Karnataka from school through professional college.",
    "category": "education",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Annual educational scholarship for registered construction worker families",
      "Covers school classes, graduation, and technical/diploma studies",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Parent’s active KBOCWWB Construction Worker Labour Card",
      "Bonafide certificate and previous year marksheet of student",
      "Aadhaar-linked bank passbook"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕಟ್ಟಡ ಕಾರ್ಮಿಕರ ಮಕ್ಕಳ ಶೈಕ್ಷಣಿಕ ಸಹಾಯಧನ (KBOCWWB Education Aid)",
        "shortDescription": "ನೋಂದಾಯಿತ ಕಟ್ಟಡ ಮತ್ತು ಇತರೆ ನಿರ್ಮಾಣ ಕಾರ್ಮಿಕರ ಮಕ್ಕಳ ಶಿಕ್ಷಣಕ್ಕೆ ವಾರ್ಷಿಕ ಆರ್ಥಿಕ ನೆರವು.",
        "benefits": [
          "ಕಾರ್ಮಿಕ ಕಲ್ಯಾಣ ಮಂಡಳಿಯಿಂದ ಶೈಕ್ಷಣಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कर्नाटक निर्माण श्रमिक बाल शिक्षा सहायता (KBOCWWB Scholarship)",
        "shortDescription": "पंजीकृत भवन एवं निर्माण श्रमिकों के बच्चों के लिए विद्यालय से कॉलेज तक शिक्षा सहायता।",
        "benefits": [
          "पंजीकृत श्रमिक परिवारों के बच्चों को छात्रवृत्ति",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కర్ణాటక భవన నిర్మాణ కార్మికుల విద్యా సహాయం",
        "shortDescription": "నమోదిత భవన నిర్మాణ కార్మికుల పిల్లల పాఠశాల మరియు కళాశాల చదువులకు ఆర్థిక సహాయం.",
        "benefits": [
          "నమోదిత కార్మికుల పిల్లలకు వార్షిక విద్యా స్కాలర్‌షిప్ (KBOCWWB)",
          "ప్రస్తుత మొత్తాల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student",
          "child"
        ],
        "required": true,
        "label": "Child or student"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-020",
    "id": "kar-020",
    "slug": "kar-020-basava-vasati-yojana",
    "title": "Basava Vasati Yojana (ಬಸವ ವಸತಿ ಯೋಜನೆ)",
    "shortDescription": "Rural housing construction subsidy in Karnataka enabling houseless low-income families to build a permanent pucca house.",
    "category": "housing",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Stage-wise direct construction subsidy released via Gram Panchayat / RGRHCL",
      "Additional convergence support with MGNREGA wage days and sanitation grants",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card and BPL / income certificate",
      "Site ownership / Gram Panchayat housing beneficiary selection record",
      "Bank account details linked to Aadhaar"
    ],
    "applyUrl": "https://ashraya.karnataka.gov.in/",
    "sourceUrl": "https://ashraya.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಬಸವ ವಸತಿ ಯೋಜನೆ (Basava Vasati Rural Housing)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಗ್ರಾಮೀಣ ವಸತಿರಹಿತ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಾಣಕ್ಕಾಗಿ ಸರ್ಕಾರಿ ಅನುದಾನ.",
        "benefits": [
          "ಗ್ರಾಮೀಣ ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ಹಂತ ಹಂತವಾಗಿ ನೇರ ಸಹಾಯಧನ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "बसवा वसति ग्रामीण आवास योजना (Basava Vasati Yojana)",
        "shortDescription": "कर्नाटक के ग्रामीण बेघर गरीब परिवारों को पक्का मकान बनाने के लिए सरकारी आवास अनुदान।",
        "benefits": [
          "मकान निर्माण हेतु चरणबद्ध सरकारी सब्सिडी",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "బసవ వసతి యోజన (Basava Vasati - కర్ణాటక)",
        "shortDescription": "గ్రామీణ కర్ణాటకలోని ఇల్లు లేని నిరుపేద కుటుంబాలకు పక్కా ఇంటి నిర్మాణ సబ్సిడీ.",
        "benefits": [
          "ఇంటి నిర్మాణానికి రాష్ట్ర గృహ సబ్సిడీ (RGRHCL)",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "BPL or low-income family"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult household applicant (Age 18+)"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-021",
    "id": "kar-021",
    "slug": "kar-021-dr-b-r-ambedkar-nivas-yojana",
    "title": "Dr. B.R. Ambedkar Nivas Yojana (ಡಾ. ಬಿ.ಆರ್. ಅಂಬೇಡ್ಕರ್ ನಿವಾಸ್ ಯೋಜನೆ)",
    "shortDescription": "Housing assistance subsidy for homeless Scheduled Caste and Scheduled Tribe families in rural and urban Karnataka.",
    "category": "housing",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Direct housing construction financial assistance released in installments",
      "Managed transparently through Rajiv Gandhi Housing Corporation (RGRHCL)",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Valid SC/ST Caste Certificate & Income Proof",
      "House site document / Panchayat selection confirmation",
      "Aadhaar and seeded bank passbook"
    ],
    "applyUrl": "https://ashraya.karnataka.gov.in/",
    "sourceUrl": "https://ashraya.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಡಾ. ಬಿ.ಆರ್. ಅಂಬೇಡ್ಕರ್ ನಿವಾಸ್ ಯೋಜನೆ (Ambedkar Nivas Yojana)",
        "shortDescription": "ಕರ್ನಾಟಕದ ವಸತಿರಹಿತ ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ಕುಟುಂಬಗಳಿಗೆ ಸ್ವಂತ ಮನೆ ನಿರ್ಮಾಣಕ್ಕಾಗಿ ವಿಶೇಷ ಅನುದಾನ.",
        "benefits": [
          "ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ಸರ್ಕಾರದಿಂದ ಆರ್ಥಿಕ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "डॉ. बी.आर. अम्बेडकर निवास योजना (Ambedkar Nivas Yojana)",
        "shortDescription": "कर्नाटक के बेघर अनुसूचित जाति एवं जनजाति परिवारों के लिए आवास निर्माण सहायता।",
        "benefits": [
          "पक्के घर के निर्माण हेतु चरणबद्ध अनुदान",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "డా. బి.ఆర్. అంబేద్కర్ నివాస్ యోజన (Ambedkar Nivas)",
        "shortDescription": "SC/ST వర్గాల ఇల్లు లేని కుటుంబాలకు గ్రామీణ మరియు పట్టణ గృహ నిర్మాణ సహాయం.",
        "benefits": [
          "దశలవారీగా ఇంటి నిర్మాణానికి నేరుగా ఆర్థిక గ్రాంట్",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income household eligibility"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-022",
    "id": "kar-022",
    "slug": "kar-022-vajpayee-urban-housing-scheme",
    "title": "Vajpayee Urban Housing Scheme (ವಾಜಪೇಯಿ ನಗರ ವಸತಿ ಯೋಜನೆ)",
    "shortDescription": "Financial housing construction subsidy for low-income families owning residential sites in urban areas of Karnataka.",
    "category": "housing",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Direct construction subsidy for eligible urban beneficiaries",
      "Convergence option with central urban housing missions where permitted",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Urban local body site ownership / Khata proof",
      "Karnataka Ration Card and Income certificate",
      "Aadhaar card and bank passbook"
    ],
    "applyUrl": "https://ashraya.karnataka.gov.in/",
    "sourceUrl": "https://ashraya.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ವಾಜಪೇಯಿ ನಗರ ವಸತಿ ಯೋಜನೆ (Vajpayee Urban Housing)",
        "shortDescription": "ಕರ್ನಾಟಕದ ನಗರ ಪ್ರದೇಶದ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಮನೆ ನಿರ್ಮಾಣಕ್ಕಾಗಿ ಸರ್ಕಾರಿ ವಸತಿ ಅನುದಾನ.",
        "benefits": [
          "ನಗರ ನಿವಾಸಿಗಳಿಗೆ ಮನೆ ನಿರ್ಮಾಣ ಆರ್ಥಿಕ ಸಹಾಯ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "वाजपेयी शहरी आवास योजना (Vajpayee Urban Housing)",
        "shortDescription": "कर्नाटक के शहरी क्षेत्रों में निम्न आय वर्ग के परिवारों को मकान निर्माण हेतु आवास सहायता।",
        "benefits": [
          "शहरी आवास निर्माण पर सरकारी सब्सिडी",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "వాజ్‌పేయి పట్టణ గృహ పథకం (Vajpayee Urban Housing)",
        "shortDescription": "కర్ణాటక పట్టణ ప్రాంతాలలోని ఆర్థికంగా వెనుకబడిన కుటుంబాలకు ఇళ్ల నిర్మాణ సబ్సిడీ.",
        "benefits": [
          "పట్టణ EWS కుటుంబాలకు గృహ నిర్మాణ సబ్సిడీ & రుణ సౌకర్యం",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income urban household"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-023",
    "id": "kar-023",
    "slug": "kar-023-yashasvini-cooperative-farmers-health-scheme",
    "title": "Yashasvini Cooperative Farmers Health Scheme (ಯಶಸ್ವಿನಿ ಆರೋಗ್ಯ ಯೋಜನೆ)",
    "shortDescription": "Cooperative health protection scheme offering cashless surgery and hospital treatment at network hospitals for Karnataka cooperative society members.",
    "category": "healthcare",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Cashless treatment coverage across empaneled Karnataka network hospitals",
      "Available to rural and urban cooperative society members and their families",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Cooperative Society membership proof / Yashasvini Smart Card",
      "Aadhaar card of family members",
      "Karnataka residence / ration card"
    ],
    "applyUrl": "https://karnataka.gov.in/",
    "sourceUrl": "https://karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಯಶಸ್ವಿನಿ ಸಹಕಾರಿ ರೈತರ ಆರೋಗ್ಯ ಯೋಜನೆ (Yashasvini Health Scheme)",
        "shortDescription": "ಸಹಕಾರ ಸಂಘಗಳ ಸದಸ್ಯರು ಮತ್ತು ರೈತ ಕುಟುಂಬಗಳಿಗೆ ನೆಟ್‌ವರ್ಕ್ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನಗದುರಹಿತ ಚಿಕಿತ್ಸೆ.",
        "benefits": [
          "ರೈತ ಸಹಕಾರಿ ಸದಸ್ಯರಿಗೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಆಸ್ಪತ್ರೆ ವೆಚ್ಚ ರಕ್ಷಣೆ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "यशस्विनी सहकारी किसान स्वास्थ्य योजना (Yashasvini Scheme)",
        "shortDescription": "कर्नाटक की सहकारी समितियों से जुड़े किसानों और परिवारों के लिए कैशलेस सर्जरी एवं अस्पताल उपचार।",
        "benefits": [
          "सूचीबद्ध अस्पतालों में कैशलेस चिकित्सा सुविधा",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "యశస్విని సహకార రైతుల ఆరోగ్య పథకం (Yashasvini)",
        "shortDescription": "కర్ణాటక సహకార సంఘాల సభ్యులైన రైతులు మరియు కుటుంబాలకు నగదు రహిత ఆసుపత్రి చికిత్స.",
        "benefits": [
          "నమోదిత ఆసుపత్రులలో శస్త్రచికిత్స మరియు వైద్య చికిత్స కవరేజ్",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer",
          "general"
        ],
        "required": true,
        "label": "Cooperative member or rural farmer"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-024",
    "id": "kar-024",
    "slug": "kar-024-jyothi-sanjeevini-health-scheme",
    "title": "Jyothi Sanjeevini Health Scheme (ಜ್ಯೋತಿ ಸಂಜೀವಿನಿ ಯೋಜನೆ)",
    "shortDescription": "Cashless tertiary medical treatment coverage for Karnataka state government employees and dependent family members across specialized hospitals.",
    "category": "healthcare",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Cashless surgical & tertiary treatment coverage for major illnesses",
      "Covers state government employees and registered dependents",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Karnataka Government Employee KGID / HRMS ID",
      "Aadhaar and dependent family declaration card"
    ],
    "applyUrl": "https://arogya.karnataka.gov.in/",
    "sourceUrl": "https://arogya.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಜ್ಯೋತಿ ಸಂಜೀವಿನಿ ಯೋಜನೆ (Jyothi Sanjeevini)",
        "shortDescription": "ರಾಜ್ಯ ಸರ್ಕಾರಿ ನೌಕರರು ಮತ್ತು ಅವರ ಅವಲಂಬಿತ ಕುಟುಂಬ ಸದಸ್ಯರಿಗೆ ಗಂಭೀರ ಕಾಯಿಲೆಗಳಿಗೆ ನಗದುರಹಿತ ಚಿಕಿತ್ಸೆ.",
        "benefits": [
          "ಪ್ರಮುಖ ಕಾಯಿಲೆಗಳಿಗೆ ನಗದುರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "ज्योति संजीवनी स्वास्थ्य योजना (Jyothi Sanjeevini)",
        "shortDescription": "कर्नाटक राज्य सरकारी कर्मचारियों और उनके आश्रित परिवारजनों के लिए गंभीर रोगों का कैशलेस उपचार।",
        "benefits": [
          "विशेष अस्पतालों में कैशलेस तृतीयक उपचार",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "జ్యోతి సంజీవిని ఆరోగ్య పథకం (Jyothi Sanjeevini)",
        "shortDescription": "కర్ణాటక రాష్ట్ర ప్రభుత్వ ఉద్యోగులు మరియు వారి కుటుంబాలకు నగదు రహిత వైద్య చికిత్స.",
        "benefits": [
          "ఎంపిక చేసిన ఆసుపత్రులలో ప్రధాన వ్యాధులకు నగదు రహిత చికిత్స",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident / employee in Karnataka"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult employee / dependent"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-025",
    "id": "kar-025",
    "slug": "kar-025-mathrushree-maternal-nutrition-assistance",
    "title": "Mathrushree / Maternal Nutrition Assistance (ಮಾತೃಶ್ರೀ ಯೋಜನೆ)",
    "shortDescription": "Direct financial nutrition and health checkup support for pregnant and lactating women from low-income households in Karnataka.",
    "category": "women_child",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Direct bank transfer supporting maternal nutrition during pregnancy and early infancy",
      "Complements Anganwadi and primary health center maternal checkups",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Thayi Card (Mother-Child Protection Card)",
      "Aadhaar card and BPL / income proof",
      "Aadhaar-linked bank passbook"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಮಾತೃಶ್ರೀ ಪೌಷ್ಟಿಕ ಆಹಾರ ನೆರವು ಯೋಜನೆ (Mathrushree Scheme)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಗರ್ಭಿಣಿ ಮತ್ತು ಬಾಣಂತಿ ಮಹಿಳೆಯರಿಗೆ ಪೌಷ್ಟಿಕ ಆಹಾರಕ್ಕಾಗಿ ನೇರ ಆರ್ಥಿಕ ಸಹಾಯ.",
        "benefits": [
          "ಗರ್ಭಿಣಿ ಮತ್ತು ತಾಯಂದಿರಿಗೆ ನೇರ ಬ್ಯಾಂಕ್ ಪೌಷ್ಟಿಕ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "मातृश्री मातृत्व पोषण सहायता योजना (Mathrushree Scheme)",
        "shortDescription": "कर्नाटक में गर्भवती और स्तनपान कराने वाली गरीब महिलाओं के लिए प्रत्यक्ष पोषण एवं स्वास्थ्य सहायता।",
        "benefits": [
          "मातृ पोषण हेतु प्रत्यक्ष बैंक सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "మాతృశ్రీ పోషకాహార సహాయ పథకం (Mathrushree)",
        "shortDescription": "BPL గర్భిణీ స్త్రీలకు ప్రసవానికి ముందు మరియు తర్వాత పోషకాహారం కోసం నగదు సహాయం.",
        "benefits": [
          "గర్భిణీ మరియు బాలింతలకు ప్రత్యక్ష ఆర్థిక సహాయం",
          "తల్లి మరియు శిశు ఆరోగ్య రక్షణ"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Woman beneficiary"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income household"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-026",
    "id": "kar-026",
    "slug": "kar-026-krishi-bhagya-farm-pond-irrigation-scheme",
    "title": "Krishi Bhagya Farm Pond & Irrigation Scheme (ಕೃಷಿ ಭಾಗ್ಯ ಯೋಜನೆ)",
    "shortDescription": "Rainwater harvesting farm ponds, polythene lining, diesel/solar pump sets, and micro-irrigation subsidies for dryland farmers in Karnataka.",
    "category": "agriculture",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Subsidy assistance for Krishi Honda (farm pond), lining sheets, and water lifting pumps",
      "Helps dryland farmers safeguard crops during irregular monsoons",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "RTC / Pahani land record and Farmer ID (FRUITS)",
      "Aadhaar card and Aadhaar-seeded bank passbook",
      "Caste certificate (for higher SC/ST subsidy categories)"
    ],
    "applyUrl": "https://raitamitra.karnataka.gov.in/",
    "sourceUrl": "https://raitamitra.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕೃಷಿ ಭಾಗ್ಯ ಮಳೆನೀರು ಕೊಯ್ಲು ಯೋಜನೆ (Krishi Bhagya Scheme)",
        "shortDescription": "ಒಣಭೂಮಿ ರೈತರಿಗೆ ಕೃಷಿ ಹೊಂಡ, ಪಾಲಿಥೀನ್ ಹೊದಿಕೆ ಹಾಗೂ ಸೂಕ್ಷ್ಮ ನೀರಾವರಿ ಸಲಕರಣೆಗಳಿಗೆ ಸಹಾಯಧನ.",
        "benefits": [
          "ಕೃಷಿ ಹೊಂಡ ಮತ್ತು ನೀರಾವರಿ ಉಪಕರಣಗಳಿಗೆ ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कृषि भाग्य खेत तालाब एवं सिंचाई योजना (Krishi Bhagya)",
        "shortDescription": "कर्नाटक के असिंचित क्षेत्रों के किसानों को खेत तालाब, लाइनिंग और सूक्ष्म सिंचाई उपकरणों पर सब्सिडी।",
        "benefits": [
          "कृषि तालाब व पंपसेट के लिए सरकारी अनुदान",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కృషి భాగ్య పంట కుంట & నీటిపారుదల పథకం (Krishi Bhagya)",
        "shortDescription": "వర్షాధార రైతులకు పంట కుంటలు, పాలిథిన్ లైనింగ్ మరియు సోలార్ పంప్‌లపై సబ్సిడీ.",
        "benefits": [
          "నీటి నిల్వ కుంటలు మరియు మైక్రో ఇరిగేషన్‌పై అధిక సబ్సిడీ",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer"
        ],
        "required": true,
        "label": "Agricultural landholder / farmer"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-027",
    "id": "kar-027",
    "slug": "kar-027-krishi-yantra-dhare-farm-mechanization-scheme",
    "title": "Krishi Yantra Dhare Farm Mechanization Scheme (ಕೃಷಿ ಯಂತ್ರಧಾರೆ)",
    "shortDescription": "Affordable custom-hiring tractor and agricultural equipment rental centers plus farm machinery subsidies for Karnataka farmers.",
    "category": "agriculture",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Low-cost custom hiring of tractors, harvesters, and tillers at Hobli centers",
      "Subsidized purchase support for eligible small and marginal farmers",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "FRUITS Farmer ID / RTC land document",
      "Aadhaar card and bank passbook (for subsidy requests)"
    ],
    "applyUrl": "https://raitamitra.karnataka.gov.in/",
    "sourceUrl": "https://raitamitra.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕೃಷಿ ಯಂತ್ರಧಾರೆ ಯೋಜನೆ (Krishi Yantra Dhare)",
        "shortDescription": "ರೈತರಿಗೆ ಕಡಿಮೆ ಬಾಡಿಗೆ ದರದಲ್ಲಿ ಟ್ರ್ಯಾಕ್ಟರ್ ಮತ್ತು ಕೃಷಿ ಯಂತ್ರೋಪಕರಣಗಳ ಸೇವೆ ಹಾಗೂ ಸಹಾಯಧನ.",
        "benefits": [
          "ಹೋಬಳಿ ಮಟ್ಟದಲ್ಲಿ ಕಡಿಮೆ ದರದ ಕೃಷಿ ಯಂತ್ರಗಳ ಬಾಡಿಗೆ ಸೌಲಭ್ಯ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कृषि यंत्र धारे फार्म मशीनीकरण योजना (Krishi Yantra Dhare)",
        "shortDescription": "कर्नाटक के किसानों के लिए सस्ते किराये पर कृषि मशीनरी केंद्र और उपकरण सब्सिडी सहायता।",
        "benefits": [
          "किफायती दर पर ट्रैक्टर व कृषि उपकरण किराये की सुविधा",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కృషి యంత్రధారే వ్యవసాయ యాంత్రీకరణ పథకం",
        "shortDescription": "రైతులకు తక్కువ అద్దెకు ట్రాక్టర్లు మరియు ఆధునిక వ్యవసాయ యంత్రాల సేవలు.",
        "benefits": [
          "కస్టమ్ హైరింగ్ సెంటర్ల ద్వారా రాయితీ అద్దెకు వ్యవసాయ యంత్రాలు",
          "సాగు వ్యయం తగ్గించుకోవడానికి తోడ్పాటు"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer"
        ],
        "required": true,
        "label": "Farmer or agricultural worker"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-028",
    "id": "kar-028",
    "slug": "kar-028-kaushalya-karnataka-skill-training-mission",
    "title": "Kaushalya Karnataka Skill Training Mission (ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ)",
    "shortDescription": "Free vocational, digital, and industry-aligned job-oriented skill training with placement support for youth across Karnataka.",
    "category": "employment",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "100% free certified skill training across trades, IT, healthcare, and crafts",
      "Placement linkage through state employment and skill development centers",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card and Karnataka residence proof",
      "Educational qualification certificate",
      "Passport-size photographs"
    ],
    "applyUrl": "https://www.kaushalkar.com/",
    "sourceUrl": "https://www.kaushalkar.com/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ತರಬೇತಿ ಯೋಜನೆ (Kaushalya Karnataka)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಯುವಕರಿಗೆ ಉಚಿತ ವೃತ್ತಿಪರ ಕೌಶಲ್ಯ ತರಬೇತಿ ಮತ್ತು ಉದ್ಯೋಗ ಮಾರ್ಗದರ್ಶನ.",
        "benefits": [
          "ಉಚಿತ ಪ್ರಮಾಣೀಕೃತ ಕೌಶಲ್ಯ ತರಬೇತಿ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कौशल्य कर्नाटक कौशल प्रशिक्षण मिशन (Kaushalya Karnataka)",
        "shortDescription": "कर्नाटक के युवाओं के लिए निःशुल्क व्यावसायिक कौशल प्रशिक्षण और रोजगार सहायता।",
        "benefits": [
          "विभिन्न ट्रेडों में निःशुल्क प्रमाणित प्रशिक्षण",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కౌశల్య కర్ణాటక నైపుణ్య శిక్షణ మిషన్",
        "shortDescription": "కర్ణాటక యువతకు ఉచిత వృత్తి నైపుణ్య శిక్షణ మరియు ఉపాధి కల్పన.",
        "benefits": [
          "వివిధ ట్రేడ్‌లలో ఉచిత శిక్షణ, సర్టిఫికేషన్ మరియు ప్లేస్‌మెంట్ సహాయం",
          "ప్రస్తుత బ్యాచ్‌ల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Age 18 years or above"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-029",
    "id": "kar-029",
    "slug": "kar-029-karnataka-monthly-disability-pension",
    "title": "Karnataka Monthly Disability Pension (DSSP - ಅಂಗವಿಕಲರ ಪಿಂಚಣಿ)",
    "shortDescription": "Monthly social security financial pension administered through Nadakacheri/Seva Sindhu for persons with disabilities in Karnataka.",
    "category": "healthcare",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Monthly pension transferred directly to the beneficiary’s bank or post office account",
      "Tiered support based on certified disability percentage under state DSSP rules",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "UDID card or Medical Board Disability Certificate (40%+ or as notified)",
      "Karnataka residence and income certificate",
      "Aadhaar and bank account passbook"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕರ್ನಾಟಕ ವಿಕಲಚೇತನರ ಮಾಸಿಕ ಪಿಂಚಣಿ (Karnataka Disability Pension)",
        "shortDescription": "ಕರ್ನಾಟಕದ ವಿಶೇಷಚೇತನ ನಾಗರಿಕರಿಗೆ ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಅಡಿಯಲ್ಲಿ ಮಾಸಿಕ ಪಿಂಚಣಿ ಸೌಲಭ್ಯ.",
        "benefits": [
          "ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कर्नाटक दिव्यांगजन मासिक पेंशन (Karnataka Disability Pension)",
        "shortDescription": "कर्नाटक में दिव्यांग नागरिकों के लिए राज्य सामाजिक सुरक्षा के तहत मासिक पेंशन सहायता।",
        "benefits": [
          "दिव्यांग प्रमाणपत्र के आधार पर मासिक पेंशन",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కర్ణాటక నెలవారీ దివ్యాంగుల పెన్షన్ (DSSP)",
        "shortDescription": "40% లేదా అంతకంటే ఎక్కువ వైకల్యం ఉన్న వ్యక్తులకు నెలవారీ ఆర్థిక పెన్షన్.",
        "benefits": [
          "దివ్యాంగ లబ్ధిదారులకు ప్రతి నెలా పెన్షన్ సహాయం",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "disabled"
        ],
        "required": true,
        "label": "Person with disability"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Eligible low-income family"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-030",
    "id": "kar-030",
    "slug": "kar-030-karnataka-destitute-widow-pension",
    "title": "Karnataka Destitute Widow Pension (ವಿಧವಾ ವೇತನ ಯೋಜನೆ)",
    "shortDescription": "Monthly social security financial pension under DSSP for widowed women from low-income families across Karnataka.",
    "category": "women_child",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Monthly pension support credited to bank or postal savings account",
      "Provides recurring household security for low-income widowed women",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Spouse death certificate",
      "Karnataka domicile and income proof / BPL Ration Card",
      "Aadhaar card and bank passbook"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://sevasindhu.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕರ್ನಾಟಕ ವಿಧವಾ ವೇತನ ಯೋಜನೆ (Karnataka Destitute Widow Pension)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಬಡ ವಿಧವಾ ಮಹಿಳೆಯರಿಗೆ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ನಿರ್ದೇಶನಾಲಯದಿಂದ ಮಾಸಿಕ ಪಿಂಚಣಿ.",
        "benefits": [
          "ಪ್ರತಿ ತಿಂಗಳು ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಪಿಂಚಣಿ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कर्नाटक निराश्रित विधवा पेंशन योजना (Vidhava Vethana)",
        "shortDescription": "कर्नाटक में कम आय वाले परिवारों की विधवा महिलाओं के लिए मासिक सामाजिक सुरक्षा पेंशन।",
        "benefits": [
          "प्रति माह सीधे खाते में पेंशन सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కర్ణాటక నిరాశ్రిత వితంతు పెన్షన్ పథకం",
        "shortDescription": "ఆదాయ ఆధారం లేని వితంతు మహిళలకు నెలవారీ సామాజిక భద్రతా పెన్షన్.",
        "benefits": [
          "అర్హులైన వితంతువులకు నెలవారీ ఆర్థిక భరోసా",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Woman beneficiary"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income eligibility"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-011",
    "id": "cen-011",
    "slug": "cen-011-pm-vishwakarma-yojana",
    "title": "PM Vishwakarma Yojana (Artisans & Craftspeople)",
    "shortDescription": "Central recognition, skill upgradation, toolkit voucher, and concessional collateral-free enterprise credit for traditional artisans across 18 trades.",
    "category": "employment",
    "level": "central",
    "state": "All",
    "benefits": [
      "Official PM Vishwakarma ID & Certificate plus skill training stipend support",
      "Toolkit incentive voucher and subsidized collateral-free credit assistance",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card and mobile linked to Aadhaar",
      "Bank account details",
      "Ration card / artisan trade verification via Gram Panchayat or ULB"
    ],
    "applyUrl": "https://pmvishwakarma.gov.in/",
    "sourceUrl": "https://pmvishwakarma.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಯೋಜನೆ (PM Vishwakarma)",
        "shortDescription": "ಸಾಂಪ್ರದಾಯಿಕ ಕುಶಲಕರ್ಮಿಗಳಿಗೆ ಕೌಶಲ್ಯ ತರಬೇತಿ, ಉಪಕರಣ ಕಿಟ್ ಮತ್ತು ಕಡಿಮೆ ಬಡ್ಡಿದರದ ಸಾಲ ನೆರವು.",
        "benefits": [
          "ವಿಶ್ವಕರ್ಮ ಪ್ರಮಾಣಪತ್ರ, ತರಬೇತಿ ಮತ್ತು ಸಾಲದ ಬೆಂಬಲ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "पीएम विश्वकर्मा योजना (PM Vishwakarma)",
        "shortDescription": "पारंपरिक कारीगरों व शिल्पकारों को प्रशिक्षण, टूलकिट सहायता और रियायती ऋण।",
        "benefits": [
          "कारीगर प्रमाणपत्र, कौशल प्रशिक्षण और टूलकिट सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "పిఎం విశ్వకర్మ యోజన (హస్తకళాకారులు & వృత్తి నిపుణుల పథకం)",
        "shortDescription": "సంప్రదాయ వడ్రంగి, కమ్మరి, కుమ్మరి, దర్జీ తదితర 18 వృత్తి నిపుణులకు శిక్షణ, టూల్‌కిట్ మరియు రుణం.",
        "benefits": [
          "నైపుణ్య శిక్షణ, ₹15,000 టూల్‌కిట్ ఈ-వోచర్ మరియు 5% రాయితీ వడ్డీతో రుణం",
          "విశ్వకర్మ గుర్తింపు కార్డు మరియు డిజిటల్ మార్కెటింగ్ సహాయం"
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Age 18 years or above"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Traditional self-employed artisan household"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-012",
    "id": "cen-012",
    "slug": "cen-012-pm-surya-ghar-muft-bijli-yojana",
    "title": "PM Surya Ghar: Muft Bijli Yojana (Rooftop Solar)",
    "shortDescription": "Central government capital subsidy helping residential households install grid-connected rooftop solar panels and lower electricity bills.",
    "category": "housing",
    "level": "central",
    "state": "All",
    "benefits": [
      "Direct DBT solar rooftop subsidy credited after net-meter inspection",
      "Supports 1 kW to 3 kW residential solar capacity for lower power bills",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Latest domestic electricity bill & consumer number",
      "Roof ownership / residential proof",
      "Aadhaar and cancelled cheque / bank passbook"
    ],
    "applyUrl": "https://pmsuryaghar.gov.in/",
    "sourceUrl": "https://pmsuryaghar.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪಿಎಂ ಸೂರ್ಯ ಘರ್: ಉಚಿತ ವಿದ್ಯುತ್ ಯೋಜನೆ (PM Surya Ghar)",
        "shortDescription": "ಮನೆಗಳ ಮೇಲ್ಛಾವಣಿಯಲ್ಲಿ ಸೌರಶಕ್ತಿ ಫಲಕ ಅಳವಡಿಕೆಗೆ ಕೇಂದ್ರ ಸರ್ಕಾರದಿಂದ ನೇರ ಸಬ್ಸಿಡಿ.",
        "benefits": [
          "ಮೇಲ್ಛಾವಣಿ ಸೋಲಾರ್ ಘಟಕಕ್ಕೆ ನೇರ ಬ್ಯಾಂಕ್ ಸಬ್ಸಿಡಿ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "पीएम सूर्य घर: मुफ्त बिजली योजना (PM Surya Ghar)",
        "shortDescription": "घरेलू छतों पर रूफटॉप सोलर पैनल लगाने के लिए केंद्रीय सब्सिडी योजना।",
        "benefits": [
          "सोलर पैनल स्थापना पर सीधे बैंक खाते में सब्सिडी",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "పిఎం సూర్య ఘర్: ముఫ్త్ బిజిలీ యోజన (రూఫ్‌టాప్ సోలార్)",
        "shortDescription": "ఇళ్లపై సోలార్ ప్యానెల్స్ ఏర్పాటు చేసుకోవడానికి సబ్సిడీ మరియు నెలకు 300 యూనిట్ల వరకు ఉచిత విద్యుత్.",
        "benefits": [
          "సోలార్ రూఫ్‌టాప్ ఏర్పాటుపై కేంద్ర బ్యాంక్ సబ్సిడీ (DBT)",
          "నెలవారీ విద్యుత్ బిల్లు ఆదా మరియు అదనపు విద్యుత్ విక్రయ అవకాశం"
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult residential consumer (Age 18+)"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-013",
    "id": "cen-013",
    "slug": "cen-013-pradhan-mantri-fasal-bima-yojana",
    "title": "Pradhan Mantri Fasal Bima Yojana (PMFBY Crop Insurance)",
    "shortDescription": "Subsidized national crop insurance protecting farmers against pre-sowing, standing crop loss, and post-harvest natural calamities.",
    "category": "agriculture",
    "level": "central",
    "state": "All",
    "benefits": [
      "Low uniform farmer premium share across notified food, oilseed, and commercial crops",
      "Covers drought, flood, unseasonal rain, hailstorm, and localized crop losses",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Land record (RTC / Khata) or valid tenant cultivator agreement",
      "Aadhaar card & bank passbook",
      "Sowing declaration before seasonal cutoff"
    ],
    "applyUrl": "https://pmfby.gov.in/",
    "sourceUrl": "https://pmfby.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (PMFBY Crop Insurance)",
        "shortDescription": "ಪ್ರಕೃತಿ ವಿಕೋಪಗಳಿಂದ ಬೆಳೆ ನಷ್ಟವಾದಾಗ ರೈತರಿಗೆ ಆರ್ಥಿಕ ರಕ್ಷಣೆ ನೀಡುವ ಬೆಳೆ ವಿಮಾ ಯೋಜನೆ.",
        "benefits": [
          "ಕಡಿಮೆ ವಿಮಾ ಕಂತಿನಲ್ಲಿ ಸಂಪೂರ್ಣ ಬೆಳೆ ನಷ್ಟ ಪರಿಹಾರ ರಕ್ಷಣೆ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "प्रधानमंत्री फसल बीमा योजना (PMFBY Crop Insurance)",
        "shortDescription": "प्राकृतिक आपदाओं से फसल नुकसान पर किसानों को सुरक्षा देने वाली केंद्रीय फसल बीमा योजना।",
        "benefits": [
          "कम प्रीमियम पर व्यापक फसल बीमा कवरेज",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "ప్రధాన మంత్రి ఫసల్ బీమా యోజన (PMFBY - పంట బీమా)",
        "shortDescription": "వరదలు, కరువు మరియు ప్రకృతి వైపరీత్యాల వల్ల జరిగే పంట నష్టానికి తక్కువ ప్రీమియం పంట బీమా.",
        "benefits": [
          "ఖరీఫ్ మరియు రబీ పంటలకు తక్కువ రైతు ప్రీమియంతో సమగ్ర పంట బీమా",
          "ప్రకృతి వైపరీత్యాల నష్టానికి నేరుగా ఖాతాలో బీమా పరిహారం"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer"
        ],
        "required": true,
        "label": "Farmer or sharecropper cultivating notified crops"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-014",
    "id": "cen-014",
    "slug": "cen-014-pradhan-mantri-matru-vandana-yojana",
    "title": "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    "shortDescription": "Maternity wage-compensation cash incentive transferred to pregnant and lactating mothers to support rest and maternal nutrition.",
    "category": "women_child",
    "level": "central",
    "state": "All",
    "benefits": [
      "Direct benefit transfer maternity assistance linked to registration and child immunization",
      "Helps mothers compensate for wage loss around childbirth",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "MCP (Mother & Child Protection) card",
      "Aadhaar card and Aadhaar-seeded bank / post office account",
      "Eligibility proof as per central guidelines"
    ],
    "applyUrl": "https://www.myscheme.gov.in/",
    "sourceUrl": "https://www.myscheme.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಮಾತೃ ವಂದನಾ ಯೋಜನೆ (PMMVY)",
        "shortDescription": "ಗರ್ಭಿಣಿ ಮತ್ತು ಬಾಣಂತಿ ತಾಯಂದಿರಿಗೆ ಆರೋಗ್ಯ, ಪೌಷ್ಟಿಕ ಆಹಾರ ಮತ್ತು ವಿಶ್ರಾಂತಿಗಾಗಿ ನೇರ ನಗದು ನೆರವು.",
        "benefits": [
          "ತಾಯಂದಿರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರ ಮಾತೃತ್ವ ಆರ್ಥಿಕ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "प्रधानमंत्री मातृ वंदना योजना (PMMVY)",
        "shortDescription": "गर्भवती व स्तनपान कराने वाली माताओं को पोषण और स्वास्थ्य देखभाल हेतु प्रत्यक्ष मातृत्व सहायता।",
        "benefits": [
          "बैंक खाते में सीधे मातृत्व लाभ अंतरण",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "ప్రధాన మంత్రి మాతృ వందన యోజన (PMMVY)",
        "shortDescription": "గర్భిణీ మరియు బాలింతలకు పోషకాహారం మరియు విశ్రాంతి కోసం ప్రత్యక్ష ప్రసూతి నగదు సహాయం.",
        "benefits": [
          "తల్లుల బ్యాంక్ ఖాతాకు నేరుగా ₹5,000 నుండి ₹6,000 ప్రసూతి సహాయం (DBT)",
          "మాతా శిశు సంరక్షణ మరియు ఆరోగ్య తనిఖీలకు ప్రోత్సాహం"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Woman beneficiary"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult woman (Age 18+)"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-015",
    "id": "cen-015",
    "slug": "cen-015-beti-bachao-beti-padhao",
    "title": "Beti Bachao Beti Padhao (Girl Child Welfare & Education)",
    "shortDescription": "National mission promoting survival, protection, and secondary/higher education continuity for girls through convergent district and school support.",
    "category": "women_child",
    "level": "central",
    "state": "All",
    "benefits": [
      "District-level education, safety, and awareness support for girls’ schooling and retention",
      "Links families cleanly to Sukanya Samriddhi and state scholarship portals",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Birth certificate / school admission proof of girl child",
      "Parent Aadhaar or address identity proof"
    ],
    "applyUrl": "https://www.myscheme.gov.in/",
    "sourceUrl": "https://www.myscheme.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಬೇಟಿ ಬಚಾವೋ ಬೇಟಿ ಪಢಾವೋ (Beti Bachao Beti Padhao)",
        "shortDescription": "ಹೆಣ್ಣುಮಕ್ಕಳ ಶಿಕ್ಷಣ, ಸುರಕ್ಷತೆ ಮತ್ತು ಉನ್ನತ ವ್ಯಾಸಂಗವನ್ನು ಉತ್ತೇಜಿಸುವ ರಾಷ್ಟ್ರೀಯ ಅಭಿಯಾನ.",
        "benefits": [
          "ಹೆಣ್ಣುಮಕ್ಕಳ ಶಾಲಾ ದಾಖಲಾತಿ ಮತ್ತು ರಕ್ಷಣೆಗೆ ಪ್ರೋತ್ಸಾಹ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "बेटी बचाओ बेटी पढ़ाओ योजना (Beti Bachao Beti Padhao)",
        "shortDescription": "बालिकाओं के संरक्षण, सुरक्षा और निरंतर स्कूली शिक्षा को बढ़ावा देने वाला राष्ट्रीय अभियान।",
        "benefits": [
          "बालिका शिक्षा एवं कल्याण से जुड़ी सरकारी पहल",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "బేటీ బచావో బేటీ పఢావో (బాలికల సంరక్షణ & విద్యా పథకం)",
        "shortDescription": "బాలికల జన్మ నిష్పత్తిని పెంచడం, భద్రత మరియు విద్యను ప్రోత్సహించే జాతీయ పథకం.",
        "benefits": [
          "బాలికల విద్య, నైపుణ్య అవగాహన మరియు సమాన హక్కుల ప్రోత్సాహక కార్యక్రమాలు",
          "సుకన్య సమృద్ధి మరియు పాఠశాల ప్రవేశాలతో అనుసంధానం"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "child",
          "woman",
          "student"
        ],
        "required": true,
        "label": "Girl child or student"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-016",
    "id": "cen-016",
    "slug": "cen-016-national-means-cum-merit-scholarship-scheme",
    "title": "National Means-cum-Merit Scholarship Scheme (NMMSS)",
    "shortDescription": "Central scholarship encouraging meritorious students from economically weaker families to continue secondary education from Class 9 to Class 12.",
    "category": "education",
    "level": "central",
    "state": "All",
    "benefits": [
      "Annual central scholarship disbursed from Class IX through Class XII via NSP",
      "Awarded based on state-level NMMSS selection examination and family income cap",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "NMMSS State Selection Test scorecard & school verification",
      "Parent income certificate & Class 7/8 marks card",
      "Aadhaar & bank account passbook"
    ],
    "applyUrl": "https://scholarships.gov.in/",
    "sourceUrl": "https://scholarships.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ರಾಷ್ಟ್ರೀಯ ಮೆರಿಟ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ (NMMSS Scholarship)",
        "shortDescription": "ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ ಪ್ರತಿಭಾವಂತ 9 ರಿಂದ 12ನೇ ತರಗತಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕೇಂದ್ರ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
        "benefits": [
          "ಪ್ರೌಢಶಾಲೆ ಮತ್ತು ಪಿಯುಸಿ ಶಿಕ್ಷಣ ಮುಂದುವರಿಸಲು ವಾರ್ಷಿಕ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "राष्ट्रीय साधन-सह-योग्यता छात्रवृत्ति (NMMSS)",
        "shortDescription": "आर्थिक रूप से कमजोर परिवारों के मेधावी छात्रों को कक्षा 9 से 12 तक की पढ़ाई के लिए केंद्रीय छात्रवृत्ति।",
        "benefits": [
          "एनएसपी पोर्टल के माध्यम से वार्षिक छात्रवृत्ति",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "జాతీయ మీన్స్-కమ్-మెరిట్ స్కాలర్‌షిప్ (NMMSS)",
        "shortDescription": "ఆర్థికంగా వెనుకబడిన ప్రతిభావంతులైన 9–12వ తరగతి విద్యార్థులకు కేంద్ర ప్రభుత్వ స్కాలర్‌షిప్.",
        "benefits": [
          "9 నుండి 12వ తరగతి వరకు ఏటా ₹12,000 స్కాలర్‌షిప్ (NSP ద్వారా DBT)",
          "పేద విద్యార్థులు ఇంటర్మీడియట్ వరకు చదువు కొనసాగించడానికి తోడ్పాటు"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student"
        ],
        "required": true,
        "label": "Enrolled secondary school student"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Economically weaker household"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 19,
        "required": true,
        "label": "School student age"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-017",
    "id": "cen-017",
    "slug": "cen-017-central-post-matric-scholarship-for-sc-st-obc-students",
    "title": "Central Post-Matric Scholarship for SC/ST/OBC Students (NSP)",
    "shortDescription": "Centrally sponsored financial support for tuition fees and study allowances for eligible students in college, diploma, and postgraduate courses.",
    "category": "education",
    "level": "central",
    "state": "All",
    "benefits": [
      "Covers mandatory non-refundable tuition fees and academic maintenance allowance",
      "Disbursed cleanly into Aadhaar-seeded student bank account via NSP / State portal",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Valid Caste and Family Income Certificate",
      "Institution bonafide, fee receipt, and prior marksheets",
      "Aadhaar card seeded with bank account"
    ],
    "applyUrl": "https://scholarships.gov.in/",
    "sourceUrl": "https://scholarships.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕೇಂದ್ರ ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ (Central Post-Matric Scholarship)",
        "shortDescription": "ಉನ್ನತ ಶಿಕ್ಷಣ ಪಡೆಯುವ ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶುಲ್ಕ ಮರುಪಾವತಿ ಹಾಗೂ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
        "benefits": [
          "ಬೋಧನಾ ಶುಲ್ಕ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ವೆಚ್ಚಕ್ಕೆ ಕೇಂದ್ರದ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "केंद्रीय पोस्ट-मैट्रिक छात्रवृत्ति योजना (NSP Scholarship)",
        "shortDescription": "कॉलेज एवं उच्च शिक्षा के पात्र छात्रों के लिए शिक्षण शुल्क प्रतिपूर्ति व भत्ता सहायता।",
        "benefits": [
          "अनिवार्य शिक्षण शुल्क एवं अध्ययन भत्ता सहयोग",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కేంద్ర SC/ST/OBC పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ (NSP)",
        "shortDescription": "ఉన్నత విద్య చదువుతున్న అర్హులైన SC, ST, OBC విద్యార్థులకు ట్యూషన్ ఫీజు మరియు స్టైపెండ్.",
        "benefits": [
          "కాలేజీ ఫీజు రీయింబర్స్‌మెంట్ మరియు వార్షిక మెయింటెనెన్స్ భత్యం",
          "జాతీయ స్కాలర్‌షిప్ పోర్టల్ (NSP) ద్వారా ప్రత్యక్ష చెల్లింపు"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student"
        ],
        "required": true,
        "label": "Enrolled post-matric student"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Eligible family income limit"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-018",
    "id": "cen-018",
    "slug": "cen-018-central-sector-scholarship-for-college-university-studen",
    "title": "Central Sector Scholarship for College & University Students",
    "shortDescription": "Merit-cum-means national scholarship on the National Scholarship Portal for top Class 12 graduates entering full-time degree programs.",
    "category": "education",
    "level": "central",
    "state": "All",
    "benefits": [
      "Annual financial assistance through undergraduate and postgraduate degree years",
      "Open across all categories subject to Class 12 board percentile and family income cap",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Class 12 marksheet confirming board percentile cutoff",
      "Family annual income certificate & college admission receipt",
      "Aadhaar and student savings bank passbook"
    ],
    "applyUrl": "https://scholarships.gov.in/",
    "sourceUrl": "https://scholarships.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳ ಕೇಂದ್ರ ವಲಯ ವಿದ್ಯಾರ್ಥಿವೇತನ (Central Sector Scholarship)",
        "shortDescription": "12ನೇ ತರಗತಿಯಲ್ಲಿ ಉತ್ತಮ ಅಂಕ ಪಡೆದು ಪದವಿ ಓದುತ್ತಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
        "benefits": [
          "ಪದವಿ ಮತ್ತು ಸ್ನಾತಕೋತ್ತರ ವ್ಯಾಸಂಗಕ್ಕೆ ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "केंद्रीय क्षेत्र कॉलेज एवं विश्वविद्यालय छात्रवृत्ति योजना",
        "shortDescription": "कक्षा 12 के बाद नियमित डिग्री में प्रवेश लेने वाले मेधावी छात्रों के लिए वार्षिक केंद्रीय छात्रवृत्ति।",
        "benefits": [
          "स्नातक व स्नातकोत्तर स्तर तक वार्षिक छात्रवृत्ति",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కేంద్ర రంగ కళాశాల & విశ్వవిద్యాలయ స్కాలర్‌షిప్ (CSSS)",
        "shortDescription": "12వ తరగతి బోర్డు పరీక్షల్లో అత్యుత్తమ ప్రతిభ కనబరిచిన విద్యార్థులకు గ్రాడ్యుయేషన్ స్కాలర్‌షిప్.",
        "benefits": [
          "డిగ్రీ మరియు పోస్ట్‌గ్రాడ్యుయేట్ చదువులకు వార్షిక మెరిట్ స్కాలర్‌షిప్",
          "జాతీయ స్కాలర్‌షిప్ పోర్టల్ ద్వారా నేరుగా DBT"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student"
        ],
        "required": true,
        "label": "Regular college / university student"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Eligible family income limit"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-019",
    "id": "cen-019",
    "slug": "cen-019-pradhan-mantri-kaushal-vikas-yojana",
    "title": "Pradhan Mantri Kaushal Vikas Yojana (PMKVY 4.0)",
    "shortDescription": "Free short-term industry skill training, Recognition of Prior Learning (RPL), and national certification for Indian youth.",
    "category": "employment",
    "level": "central",
    "state": "All",
    "benefits": [
      "Zero-fee vocational skill training and assessment under Skill India Digital",
      "National NSQF certification aiding employment or self-employment",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card",
      "Bank account details",
      "School/college certificate (varies by job role)"
    ],
    "applyUrl": "https://www.skillindiadigital.gov.in/",
    "sourceUrl": "https://www.skillindiadigital.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಕೌಶಲ್ ವಿಕಾಸ್ ಯೋಜನೆ (PMKVY 4.0)",
        "shortDescription": "ಭಾರತೀಯ ಯುವಕರಿಗೆ ಉದ್ಯೋಗಾಧಾರಿತ ಉಚಿತ ಕೌಶಲ್ಯ ತರಬೇತಿ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಪ್ರಮಾಣಪತ್ರ.",
        "benefits": [
          "ಉಚಿತ ವೃತ್ತಿಪರ ತರಬೇತಿ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "प्रधानमंत्री कौशल विकास योजना (PMKVY 4.0)",
        "shortDescription": "युवाओं को निःशुल्क उद्योग-अनुकूल कौशल प्रशिक्षण एवं राष्ट्रीय प्रमाणन देने वाली प्रमुख योजना।",
        "benefits": [
          "निःशुल्क कौशल प्रशिक्षण एवं प्रमाणपत्र",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "ప్రధాన మంత్రి కౌశల్ వికాస్ యోజన (PMKVY 4.0)",
        "shortDescription": "యువతకు ఉచిత స్వల్పకాలిక నైపుణ్య శిక్షణ మరియు నేషనల్ స్కిల్ సర్టిఫికేషన్.",
        "benefits": [
          "ఆధునిక వృత్తి నైపుణ్య కోర్సులలో ఉచిత శిక్షణ మరియు సర్టిఫికెట్",
          "ఉద్యోగం మరియు స్వయం ఉపాధికి మార్గదర్శకత్వం"
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 15,
        "required": true,
        "label": "Youth / working-age applicant (15+)"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-020",
    "id": "cen-020",
    "slug": "cen-020-pradhan-mantri-jan-dhan-yojana",
    "title": "Pradhan Mantri Jan Dhan Yojana (PMJDY Zero-Balance Account)",
    "shortDescription": "National financial inclusion mission enabling any citizen to open a zero-balance basic savings bank account with RuPay debit card.",
    "category": "employment",
    "level": "central",
    "state": "All",
    "benefits": [
      "Zero minimum balance requirement with RuPay debit card and DBT readiness",
      "Built-in accidental insurance cover on active RuPay cards as per rules",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Officially Valid Document (Aadhaar, Voter ID, Passport, PAN, or MGNREGA job card)",
      "Two passport-size photographs"
    ],
    "applyUrl": "https://pmjdy.gov.in/",
    "sourceUrl": "https://pmjdy.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ್ ಧನ್ ಯೋಜನೆ (PMJDY)",
        "shortDescription": "ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಬ್ಯಾಂಕ್ ಖಾತೆ, ರುಪೇ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಮತ್ತು ನೇರ ಸರ್ಕಾರಿ ಸೌಲಭ್ಯ ವರ್ಗಾವಣೆ ಖಾತೆ.",
        "benefits": [
          "ಕನಿಷ್ಠ ಮೊತ್ತವಿಲ್ಲದ ಉಚಿತ ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು ರುಪೇ ಕಾರ್ಡ್",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "प्रधानमंत्री जन धन योजना (PMJDY)",
        "shortDescription": "शून्य बैलेंस बेसिक बचत बैंक खाता, रुपे डेबिट कार्ड और सरकारी डीबीटी लाभ प्राप्ति की सुविधा।",
        "benefits": [
          "बिना न्यूनतम शेष राशि के बैंक खाता व रुपे कार्ड",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "ప్రధాన మంత్రి జన్ ధన్ యోజన (PMJDY - జీరో బ్యాలెన్స్ ఖాతా)",
        "shortDescription": "కనీస నిల్వ అవసరం లేకుండా ఉచిత బ్యాంక్ ఖాతా, రూపే కార్డు మరియు ప్రమాద బీమా సౌకర్యం.",
        "benefits": [
          "జీరో-బ్యాలెన్స్ సేవింగ్స్ ఖాతా, RuPay డెబిట్ కార్డ్ మరియు ఓవర్‌డ్రాఫ్ట్ సౌకర్యం",
          "ప్రభుత్వ DBT సబ్సిడీలు నేరుగా పొందడానికి సులభ మార్గం"
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult resident (Age 18+)"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-021",
    "id": "cen-021",
    "slug": "cen-021-pradhan-mantri-jeevan-jyoti-bima-yojana",
    "title": "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)",
    "shortDescription": "Affordable government-backed annual life insurance scheme offering ₹2 Lakh life cover for savings bank account holders aged 18 to 50.",
    "category": "healthcare",
    "level": "central",
    "state": "All",
    "benefits": [
      "Renewable 1-year life insurance coverage of ₹2,00,000 payable upon subscriber death due to any cause",
      "Simple auto-debit enrollment directly through your bank or post office savings account",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Active savings bank / post office account with Aadhaar KYC",
      "Nominee details and signed auto-debit consent form"
    ],
    "applyUrl": "https://financialservices.gov.in/",
    "sourceUrl": "https://financialservices.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಜೀವನ್ ಜ್ಯೋತಿ ಬಿಮಾ ಯೋಜನೆ (PMJJBY)",
        "shortDescription": "18 ರಿಂದ 50 ವರ್ಷದ ಬ್ಯಾಂಕ್ ಖಾತೆದಾರರಿಗೆ ಕಡಿಮೆ ವಾರ್ಷಿಕ ಕಂತಿನಲ್ಲಿ ₹2 ಲಕ್ಷದ ಜೀವ ವಿಮಾ ರಕ್ಷಣೆ.",
        "benefits": [
          "₹2,00,000 ಜೀವ ವಿಮಾ ರಕ್ಷಣೆ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "प्रधानमंत्री जीवन ज्योति बीमा योजना (PMJJBY)",
        "shortDescription": "18 से 50 वर्ष के बैंक खाताधारकों के लिए किफायती वार्षिक प्रीमियम पर ₹2 लाख जीवन बीमा सुरक्षा।",
        "benefits": [
          "₹2,00,000 तक का जीवन बीमा कवर",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "ప్రధాన మంత్రి జీవన్ జ్యోతి బీమా యోజన (PMJJBY)",
        "shortDescription": "18 నుండి 50 ఏళ్ల బ్యాంక్ ఖాతాదారులకు తక్కువ వార్షిక ప్రీమియంతో ₹2 లక్షల జీవిత బీమా.",
        "benefits": [
          "కేవలం తక్కువ వార్షిక ప్రీమియంతో ₹2 లక్షల టర్మ్ లైఫ్ ఇన్సూరెన్స్ కవరేజ్",
          "బ్యాంక్ ఖాతా నుండి ఆటో-డెబిట్ పునరుద్ధరణ సౌకర్యం"
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Minimum entry age 18"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 50,
        "required": true,
        "label": "Maximum enrollment age 50"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-022",
    "id": "cen-022",
    "slug": "cen-022-pradhan-mantri-suraksha-bima-yojana",
    "title": "Pradhan Mantri Suraksha Bima Yojana (PMSBY)",
    "shortDescription": "Low-cost national accidental death and disability insurance scheme for bank account holders aged 18 to 70.",
    "category": "healthcare",
    "level": "central",
    "state": "All",
    "benefits": [
      "Accidental death and permanent disability protection up to ₹2,00,000",
      "Convenient annual renewal through bank savings auto-debit",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Aadhaar-linked savings bank account",
      "Enrollment consent form and nominee details"
    ],
    "applyUrl": "https://financialservices.gov.in/",
    "sourceUrl": "https://financialservices.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಸುರಕ್ಷಾ ಬಿಮಾ ಯೋಜನೆ (PMSBY)",
        "shortDescription": "18 ರಿಂದ 70 ವರ್ಷದ ಬ್ಯಾಂಕ್ ಖಾತೆದಾರರಿಗೆ ಕಡಿಮೆ ವಾರ್ಷಿಕ ಶುಲ್ಕದಲ್ಲಿ ಅಪಘಾತ ವಿಮಾ ರಕ್ಷಣೆ.",
        "benefits": [
          "ಅಪಘಾತ ಮರಣ ಮತ್ತು ಶಾಶ್ವತ ಅಂಗವೈಕಲ್ಯಕ್ಕೆ ₹2,00,000 ವರೆಗೆ ವಿಮೆ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "प्रधानमंत्री सुरक्षा बीमा योजना (PMSBY)",
        "shortDescription": "18 से 70 वर्ष आयु के बैंक खाताधारकों के लिए बेहद कम प्रीमियम में दुर्घटना बीमा सुरक्षा।",
        "benefits": [
          "दुर्घटना बीमा सुरक्षा (₹2 लाख तक)",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "ప్రధాన మంత్రి సురక్షా బీమా యోజన (PMSBY)",
        "shortDescription": "18 నుండి 70 ఏళ్ల పౌరులకు అతి తక్కువ ప్రీమియంతో ₹2 లక్షల వ్యక్తిగత ప్రమాద బీమా.",
        "benefits": [
          "అతి తక్కువ వార్షిక ప్రీమియంతో ₹2 లక్షల ప్రమాద బీమా రక్షణ",
          "బ్యాంక్ లేదా పోస్టాఫీసు ద్వారా సులభ నమోదు"
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Minimum age 18"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 70,
        "required": true,
        "label": "Maximum age 70"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-023",
    "id": "cen-023",
    "slug": "cen-023-indira-gandhi-national-widow-pension-scheme",
    "title": "Indira Gandhi National Widow Pension Scheme (IGNWPS)",
    "shortDescription": "Central social assistance monthly pension under NSAP for widows aged 40 to 79 living in below-poverty-line households.",
    "category": "women_child",
    "level": "central",
    "state": "All",
    "benefits": [
      "Direct monthly central pension credited to bank or postal savings account",
      "Often supplemented with state social security top-up pensions",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "BPL Ration Card / SECC entitlement proof",
      "Husband’s death certificate and age proof (40+)",
      "Aadhaar and bank account details"
    ],
    "applyUrl": "https://nsap.nic.in/",
    "sourceUrl": "https://nsap.nic.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಇಂದಿರಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ವಿಧವಾ ಪಿಂಚಣಿ ಯೋಜನೆ (IGNWPS)",
        "shortDescription": "ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳ 40 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ವಿಧವಾ ಮಹಿಳೆಯರಿಗೆ ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಮಾಸಿಕ ಪಿಂಚಣಿ.",
        "benefits": [
          "ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮಾಸಿಕ ಕೇಂದ್ರ ಪಿಂಚಣಿ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "इंदिरा गांधी राष्ट्रीय विधवा पेंशन योजना (IGNWPS)",
        "shortDescription": "बीपीएल परिवारों की 40 से 79 वर्ष की विधवा महिलाओं के लिए मासिक केंद्रीय पेंशन सहायता।",
        "benefits": [
          "बैंक या डाकघर खाते में मासिक पेंशन",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "ఇందిరా గాంధీ జాతీయ వితంతు పెన్షన్ పథకం (IGNWPS)",
        "shortDescription": "BPL కుటుంబాలలోని 40–79 ఏళ్ల వితంతు మహిళలకు నెలవారీ కేంద్ర పెన్షన్.",
        "benefits": [
          "BPL వితంతు లబ్ధిదారులకు నెలవారీ ఆర్థిక పెన్షన్ సహాయం",
          "రాష్ట్ర పెన్షన్‌తో కలిపి ప్రత్యక్ష చెల్లింపు"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Woman beneficiary"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 40,
        "required": true,
        "label": "Age 40 years or above"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low"
        ],
        "required": true,
        "label": "BPL household status"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-024",
    "id": "cen-024",
    "slug": "cen-024-indira-gandhi-national-disability-pension-scheme",
    "title": "Indira Gandhi National Disability Pension Scheme (IGNDPS)",
    "shortDescription": "Monthly central social security pension under NSAP for persons aged 18 to 79 with severe or multiple disabilities from BPL families.",
    "category": "healthcare",
    "level": "central",
    "state": "All",
    "benefits": [
      "Monthly central social assistance pension credited via DBT",
      "Enhanced pension tier for senior persons with severe disability",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "UDID / Medical disability certificate showing severe or multiple disability",
      "BPL Ration Card and age proof (18+)",
      "Bank passbook linked to Aadhaar"
    ],
    "applyUrl": "https://nsap.nic.in/",
    "sourceUrl": "https://nsap.nic.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಇಂದಿರಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ವಿಕಲಚೇತನ ಪಿಂಚಣಿ ಯೋಜನೆ (IGNDPS)",
        "shortDescription": "ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳ ತೀವ್ರ ಅಂಗವೈಕಲ್ಯ ಹೊಂದಿರುವ ನಾಗರಿಕರಿಗೆ ಕೇಂದ್ರ ಮಾಸಿಕ ಪಿಂಚಣಿ.",
        "benefits": [
          "ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮಾಸಿಕ ಕೇಂದ್ರ ಪಿಂಚಣಿ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "इंदिरा गांधी राष्ट्रीय दिव्यांग पेंशन योजना (IGNDPS)",
        "shortDescription": "बीपीएल परिवारों के गंभीर दिव्यांग नागरिकों के लिए एनएसएपी के अंतर्गत मासिक केंद्रीय पेंशन।",
        "benefits": [
          "मासिक सामाजिक सुरक्षा पेंशन सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "ఇందిరా గాంధీ జాతీయ దివ్యాంగుల పెన్షన్ పథకం (IGNDPS)",
        "shortDescription": "తీవ్రమైన బహుళ వైకల్యం ఉన్న BPL పౌరులకు నెలవారీ కేంద్ర పెన్షన్.",
        "benefits": [
          "అర్హులైన తీవ్రమైన దివ్యాంగులకు నెలవారీ ఆర్థిక భరోసా",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "disabled"
        ],
        "required": true,
        "label": "Person with certified disability"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Age 18 years or above"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low"
        ],
        "required": true,
        "label": "BPL household status"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-025",
    "id": "cen-025",
    "slug": "cen-025-udid-adip-assistive-aids-scheme-for-persons-with-disabil",
    "title": "UDID & ADIP Assistive Aids Scheme for Persons with Disabilities",
    "shortDescription": "Single Unique Disability ID (UDID) card and free or subsidized assistive aids (wheelchairs, hearing aids, prosthetics) under ADIP.",
    "category": "healthcare",
    "level": "central",
    "state": "All",
    "benefits": [
      "National Unique Disability ID simplifying access to travel, pension, and scholarship benefits",
      "Free or subsidized modern assistive devices through authorized ADIP camps",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Disability certificate / medical assessment details",
      "Aadhaar card and passport photo",
      "Family income certificate (for ADIP assistive device subsidy)"
    ],
    "applyUrl": "https://www.swavlambancard.gov.in/",
    "sourceUrl": "https://www.swavlambancard.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಯುಡಿಐಡಿ ಕಾರ್ಡ್ ಮತ್ತು ಎಡಿಐಪಿ ಸಹಾಯಕ ಸಾಧನ ಯೋಜನೆ (UDID & ADIP)",
        "shortDescription": "ವಿಶೇಷಚೇತನರಿಗೆ ರಾಷ್ಟ್ರೀಯ ಗುರುತಿನ ಚೀಟಿ ಹಾಗೂ ಗಾಲಿಕುರ್ಚಿ, ಶ್ರವಣ ಸಾಧನಗಳ ಉಚಿತ ವಿತರಣೆ.",
        "benefits": [
          "ಏಕೀಕೃತ UDID ಕಾರ್ಡ್ ಮತ್ತು ಉಚಿತ ಸಹಾಯಕ ಸಾಧನಗಳು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "यूडीआईडी कार्ड एवं एडिप सहायक उपकरण योजना (UDID & ADIP)",
        "shortDescription": "दिव्यांगजनों के लिए विशिष्ट पहचान पत्र और निःशुल्क व्हीलचेयर, श्रवण यंत्र व कृत्रिम अंग सहायता।",
        "benefits": [
          "राष्ट्रीय UDID कार्ड व सहायक उपकरण वितरण",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "UDID & ADIP దివ్యాంగుల సహాయక ఉపకరణాల పథకం",
        "shortDescription": "దివ్యాంగులకు ట్రైసైకిళ్ళు, వీల్‌చైర్లు, వినికిడి యంత్రాలు మరియు సహాయక పరికరాలు ఉచితంగా/రాయితీతో అందించే పథకం.",
        "benefits": [
          "యూనిక్ డిసేబిలిటీ ID (UDID) కార్డు మరియు ఉచిత సహాయక ఉపకరణాలు",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "disabled"
        ],
        "required": true,
        "label": "Person with disability"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-026",
    "id": "cen-026",
    "slug": "cen-026-rashtriya-vayoshri-yojana",
    "title": "Rashtriya Vayoshri Yojana (Senior Citizen Assistive Devices)",
    "shortDescription": "Free physical assisted-living devices (walking sticks, spectacles, dentures, hearing aids, wheelchairs) for senior citizens from BPL households.",
    "category": "senior_citizens",
    "level": "central",
    "state": "All",
    "benefits": [
      "Free essential mobility, hearing, and vision aids distributed at ALIMCO camp assessments",
      "Tailored for senior citizens facing age-related physical disabilities",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Age proof (Age 60+)",
      "BPL Ration Card or eligible low-income certificate",
      "Aadhaar card"
    ],
    "applyUrl": "https://www.myscheme.gov.in/",
    "sourceUrl": "https://www.myscheme.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ರಾಷ್ಟ್ರೀಯ ವಯೋಶ್ರೀ ಯೋಜನೆ (Rashtriya Vayoshri Yojana)",
        "shortDescription": "ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ವಾಕಿಂಗ್ ಸ್ಟಿಕ್, ಕನ್ನಡಕ, ಶ್ರವಣ ಸಾಧನ ಹಾಗೂ ಗಾಲಿಕುರ್ಚಿ ಉಚಿತ ವಿತರಣೆ.",
        "benefits": [
          "ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಉಚಿತ ದೈನಂದಿನ ಸಹಾಯಕ ಸಾಧನಗಳು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "राष्ट्रीय वयोश्री योजना (Rashtriya Vayoshri Yojana)",
        "shortDescription": "बीपीएल श्रेणी के वरिष्ठ नागरिकों को चश्मा, श्रवण यंत्र, व्हीलचेयर व वॉकिंग स्टिक निःशुल्क वितरण।",
        "benefits": [
          "वरिष्ठ नागरिकों के लिए निःशुल्क सहायक उपकरण",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "రాష్ట్రీయ వయోశ్రీ యోజన (సీనియర్ సిటిజన్ సహాయక పరికరాలు)",
        "shortDescription": "BPL సీనియర్ సిటిజన్లకు వాకింగ్ స్టిక్స్, కళ్ళద్దాలు, వినికిడి యంత్రాలు మరియు కృత్రిమ దంతాలు.",
        "benefits": [
          "వయోవృద్ధులకు రోజువారీ జీవితాన్ని సులభతరం చేసే ఉచిత వైద్య సహాయక పరికరాలు",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 60,
        "required": true,
        "label": "Age 60 years or above"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "senior_citizen"
        ],
        "required": true,
        "label": "Senior citizen beneficiary"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income / BPL family"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-027",
    "id": "cen-027",
    "slug": "cen-027-senior-citizens-savings-scheme",
    "title": "Senior Citizens Savings Scheme (SCSS)",
    "shortDescription": "Government-guaranteed quarterly interest retirement savings scheme offered through India Post offices and authorized banks for seniors aged 60+.",
    "category": "senior_citizens",
    "level": "central",
    "state": "All",
    "benefits": [
      "Sovereign-backed regular quarterly interest payout for retirement income stability",
      "Available across India Post and public sector banks with Section 80C eligibility",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Age proof (Age 60+, or 55+ for eligible retired civilians)",
      "PAN Card, Aadhaar, and passport-size photographs",
      "Bank / Post Office savings passbook"
    ],
    "applyUrl": "https://www.indiapost.gov.in/",
    "sourceUrl": "https://www.indiapost.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಹಿರಿಯ ನಾಗರಿಕರ ಉಳಿತಾಯ ಯೋಜನೆ (Senior Citizens Savings Scheme)",
        "shortDescription": "ಅಂಚೆ ಕಚೇರಿ ಮತ್ತು ಬ್ಯಾಂಕ್‌ಗಳಲ್ಲಿ 60 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ ಸುರಕ್ಷಿತ ಸರ್ಕಾರಿ ತ್ರೈಮಾಸಿಕ ಬಡ್ಡಿ ಉಳಿತಾಯ ಖಾತೆ.",
        "benefits": [
          "ಸರ್ಕಾರಿ ಖಾತರಿಯ ನಿಯಮಿತ ತ್ರೈಮಾಸಿಕ ಬಡ್ಡಿ ಆದಾಯ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "वरिष्ठ नागरिक बचत योजना (SCSS - डाकघर व बैंक)",
        "shortDescription": "60 वर्ष और उससे अधिक आयु के वरिष्ठ नागरिकों के लिए डाकघरों व बैंकों में सुरक्षित तिमाही ब्याज बचत खाता।",
        "benefits": [
          "सरकारी गारंटी सहित नियमित तिमाही ब्याज भुगतान",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "సీనియర్ సిటిజన్స్ సేవింగ్స్ స్కీమ్ (SCSS)",
        "shortDescription": "60 ఏళ్లు పైబడిన సీనియర్ సిటిజన్లకు త్రైమాసిక వడ్డీ ఆదాయం ఇచ్చే ప్రభుత్వ పొదుపు పథకం.",
        "benefits": [
          "ప్రభుత్వ హామీతో ఆకర్షణీయమైన వడ్డీ మరియు త్రైమాసిక ఆదాయ చెల్లింపు",
          "సెక్షన్ 80C కింద పన్ను మినహాయింపు అర్హత"
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 60,
        "required": true,
        "label": "Age 60 years or above"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "senior_citizen"
        ],
        "required": true,
        "label": "Senior citizen"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-028",
    "id": "cen-028",
    "slug": "cen-028-kisan-credit-card-subsidized-farm-credit",
    "title": "Kisan Credit Card (KCC) Subsidized Farm Credit",
    "shortDescription": "Revolving institutional agricultural credit card providing timely crop, dairy, and fisheries working capital at subsidized interest rates.",
    "category": "agriculture",
    "level": "central",
    "state": "All",
    "benefits": [
      "Timely short-term crop credit with interest subvention for prompt repayment",
      "Also extended to animal husbandry and fisheries farmers",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Landholding records / tenant cultivator proof",
      "Aadhaar card, PAN (as applicable), and passport photo",
      "Bank KYC details"
    ],
    "applyUrl": "https://www.myscheme.gov.in/",
    "sourceUrl": "https://www.myscheme.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಯೋಜನೆ (Kisan Credit Card)",
        "shortDescription": "ಬೆಳೆ, ಹೈನುಗಾರಿಕೆ ಮತ್ತು ಮೀನುಗಾರಿಕೆಗೆ ರಿಯಾಯಿತಿ ಬಡ್ಡಿದರದಲ್ಲಿ ತಕ್ಷಣದ ಕೃಷಿ ಸಾಲ ಸೌಲಭ್ಯ.",
        "benefits": [
          "ಸಕಾಲಿಕ ಮರುಪಾವತಿಗೆ ಬಡ್ಡಿ ಸಬ್ಸಿಡಿ ಸಹಿತ ಕೃಷಿ ಸಾಲ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "किसान क्रेडिट कार्ड योजना (Kisan Credit Card)",
        "shortDescription": "खेती, पशुपालन व मत्स्य पालन के लिए कम ब्याज दर पर समयबद्ध संस्थागत कार्यशील पूंजी ऋण।",
        "benefits": [
          "समय पर चुकौती पर ब्याज छूट के साथ कृषि ऋण",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కిసాన్ క్రెడిట్ కార్డ్ (KCC - రాయితీ వ్యవసాయ రుణం)",
        "shortDescription": "రైతులు, పాడి మరియు మత్స్యకారులకు తక్కువ వడ్డీతో సకాలంలో పంట మరియు నిర్వహణ రుణాలు.",
        "benefits": [
          "తక్కువ వడ్డీ రేటుతో పంట రుణాలు మరియు సకాలంలో చెల్లింపుపై వడ్డీ రాయితీ",
          "రైతులకు రూపే KCC కార్డ్ సౌకర్యం"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer"
        ],
        "required": true,
        "label": "Farmer, livestock rearer, or fisher"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-029",
    "id": "cen-029",
    "slug": "cen-029-soil-health-card-nutrient-management-scheme",
    "title": "Soil Health Card & Nutrient Management Scheme",
    "shortDescription": "Free periodic laboratory soil testing and crop-wise fertilizer recommendation cards helping farmers cut input costs and protect yields.",
    "category": "agriculture",
    "level": "central",
    "state": "All",
    "benefits": [
      "Free scientific soil testing across macro and micro-nutrients",
      "Crop-specific fertilizer dosage advice helping lower fertilizer waste",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Farmer name, mobile number, and farm plot / survey number",
      "Soil sample collected via local Raitha Samparka Kendra / Krishi Vigyan Kendra"
    ],
    "applyUrl": "https://soilhealth.dac.gov.in/",
    "sourceUrl": "https://soilhealth.dac.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಯೋಜನೆ (Soil Health Card)",
        "shortDescription": "ರೈತರ ಕೃಷಿ ಭೂಮಿಯ ಮಣ್ಣಿನ ಉಚಿತ ಪರೀಕ್ಷೆ ಮತ್ತು ಬೆಳೆಗೆ ತಕ್ಕ ರಸಗೊಬ್ಬರ ಬಳಕೆಯ ವೈಜ್ಞಾನಿಕ ಸಲಹೆ.",
        "benefits": [
          "ಉಚಿತ ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿ ಮತ್ತು ಪೋಷಕಾಂಶ ಸಲಹೆ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "मृदा स्वास्थ्य कार्ड योजना (Soil Health Card)",
        "shortDescription": "किसानों की खेत मिट्टी की निःशुल्क प्रयोगशाला जांच और संतुलित उर्वरक उपयोग का वैज्ञानिक परामर्श।",
        "benefits": [
          "निःशुल्क मिट्टी परीक्षण व फसल पोषण सलाह",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "సాయిల్ హెల్త్ కార్డ్ (భూసార పరీక్ష మరియు పోషక నిర్వహణ పథకం)",
        "shortDescription": "పొలం మట్టిని పరీక్షించి తగిన ఎరువుల మోతాదును సూచించే ఉచిత సాయిల్ హెల్త్ కార్డ్ పథకం.",
        "benefits": [
          "ఉచిత భూసార పరీక్ష మరియు పంట వారీ ఎరువుల సిఫార్సు కార్డు",
          "ఎరువుల ఖర్చు తగ్గించి దిగుబడి పెంచడానికి సహాయం"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer"
        ],
        "required": true,
        "label": "Farmer or agricultural cultivator"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "cen-030",
    "id": "cen-030",
    "slug": "cen-030-deendayal-antyodaya-yojana",
    "title": "Deendayal Antyodaya Yojana (DAY-NRLM / DAY-NULM)",
    "shortDescription": "National livelihood mission supporting rural and urban low-income households with Self-Help Group revolving funds, skill training, and micro-credit.",
    "category": "employment",
    "level": "central",
    "state": "All",
    "benefits": [
      "SHG community investment support, bank linkage, and interest subvention",
      "Skill training and self-employment micro-enterprise mentoring in rural & urban areas",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card & residence proof",
      "SHG / Community group membership or low-income household proof",
      "Savings bank account details"
    ],
    "applyUrl": "https://www.myscheme.gov.in/",
    "sourceUrl": "https://www.myscheme.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ದೀನ್ ದಯಾಳ್ ಅಂತ್ಯೋದಯ ಜೀವನೋಪಾಯ ಯೋಜನೆ (DAY-NRLM / NULM)",
        "shortDescription": "ಗ್ರಾಮೀಣ ಮತ್ತು ನಗರ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಸ್ವ-ಸಹಾಯ ಗುಂಪುಗಳ ಮೂಲಕ ಕೌಶಲ್ಯ ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗ ನೆರವು.",
        "benefits": [
          "ಸ್ವ-ಸಹಾಯ ಗುಂಪುಗಳಿಗೆ ಸುತ್ತು ನಿಧಿ ಮತ್ತು ಬಡ್ಡಿ ರಿಯಾಯಿತಿ ಸಾಲ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "दीनदयाल अंत्योदय राष्ट्रीय आजीविका मिशन (DAY-NRLM / NULM)",
        "shortDescription": "ग्रामीण व शहरी गरीब परिवारों को स्वयं सहायता समूहों, कौशल प्रशिक्षण और सूक्ष्म ऋण से आजीविका सहायता।",
        "benefits": [
          "समूह आजीविका निधि एवं स्वरोजगार ऋण सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "దీన్‌దయాళ్ అంత్యోదయ యోజన (DAY-NRLM / NULM)",
        "shortDescription": "గ్రామీణ మరియు పట్టణ పేద మహిళా స్వయం సహాయక సంఘాలకు జీవనోపాధి మరియు తక్కువ వడ్డీ రుణాలు.",
        "benefits": [
          "SHG మహిళలకు రివాల్వింగ్ ఫండ్, నైపుణ్య శిక్షణ మరియు వడ్డీ రాయితీ బ్యాంక్ రుణాలు",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income household"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult applicant (Age 18+)"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm specific household, ration card, or income conditions on official portal"
      }
    ]
  },
  {
    "_id": "kar-031",
    "id": "kar-031",
    "slug": "kar-031-kayaka-cooperative-microenterprise-loan",
    "title": "Karnataka Kayaka Microenterprise Loan Scheme (ಕಾಯಕ ಯೋಜನೆ)",
    "shortDescription": "Zero-interest and subsidized working-capital microenterprise credit through Karnataka cooperative societies for Self-Help Groups.",
    "category": "employment",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Interest-free initial working capital loans for registered women and youth Self-Help Groups",
      "Tiered subsidized credit for scaling small manufacturing, tailoring, dairy, and retail units",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Registered SHG / Cooperative Society resolution & registration number",
      "Aadhaar cards and bank passbooks of group office-bearers",
      "Simple business activity plan and Karnataka residence proof"
    ],
    "applyUrl": "https://sahakara.karnataka.gov.in/",
    "sourceUrl": "https://sahakara.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕರ್ನಾಟಕ ಕಾಯಕ ಸೂಕ್ಷ್ಮ ಉದ್ಯಮ ಸಾಲ ಯೋಜನೆ (Kayaka Scheme)",
        "shortDescription": "ಸ್ವ-ಸಹಾಯ ಗುಂಪುಗಳಿಗೆ ಶೂನ್ಯ ಬಡ್ಡಿ ಮತ್ತು ರಿಯಾಯಿತಿ ಬಡ್ಡಿದರದಲ್ಲಿ ಸಣ್ಣ ಉದ್ಯಮ ಆರಂಭಿಸಲು ಸಹಕಾರಿ ಸಾಲ ನೆರವು.",
        "benefits": [
          "ನೋಂದಾಯಿತ ಸ್ವ-ಸಹಾಯ ಗುಂಪುಗಳಿಗೆ ಬಡ್ಡಿರಹಿತ ಆರಂಭಿಕ ಬಂಡವಾಳ ಸಾಲ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कर्नाटक कायक सूक्ष्म उद्यम ऋण योजना (Kayaka Scheme)",
        "shortDescription": "कर्नाटक में स्वयं सहायता समूहों को छोटे व्यवसाय शुरू करने के लिए ब्याज-मुक्त और रियायती सहकारी ऋण।",
        "benefits": [
          "पंजीकृत समूहों को शून्य-ब्याज कार्यशील पूंजी सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కర్ణాటక కాయక సూక్ష్మ వ్యాపార రుణ పథకం (Kayaka)",
        "shortDescription": "స్వయం సహాయక సంఘాలకు సూక్ష్మ వ్యాపారాల కోసం సున్నా/తక్కువ వడ్డీ సహకార రుణం.",
        "benefits": [
          "SHG సంఘాలకు వ్యాపార విస్తరణకు సులభమైన రుణ సౌకర్యం",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult applicant (Age 18+)"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low or lower-middle income SHG member"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm cooperative eligibility and credit slabs on official portal"
      }
    ]
  },
  {
    "_id": "kar-032",
    "id": "kar-032",
    "slug": "kar-032-karnataka-airavata-taxi-livelihood-scheme",
    "title": "Karnataka Airavata Self-Employment Scheme (ಐರಾವತ ಯೋಜನೆ)",
    "shortDescription": "Margin-money subsidy supporting eligible unemployed youth entrepreneurs in Karnataka to purchase commercial passenger vehicles for self-employment.",
    "category": "employment",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "State capital subsidy towards down payment for commercial cab or transport vehicle",
      "Facilitates institutional bank financing and mobility platform onboarding",
      "See the official page for current amount and conditions."
    ],
    "documentsRequired": [
      "Valid commercial driving licence (LMV-TR) and badge",
      "Aadhaar card, caste/category certificate & income certificate",
      "Karnataka domicile & unemployment declaration"
    ],
    "applyUrl": "https://kalyanakendra.karnataka.gov.in/",
    "sourceUrl": "https://karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕರ್ನಾಟಕ ಐರಾವತ ಸ್ವಯಂ ಉದ್ಯೋಗ ಯೋಜನೆ (Airavata Scheme)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಅರ್ಹ ಯುವ ಉದ್ಯಮಿಗಳಿಗೆ ವಾಣಿಜ್ಯ ಟ್ಯಾಕ್ಸಿ ವಾಹನ ಖರೀದಿಸಲು ಸರ್ಕಾರಿ ಸಹಾಯಧನ.",
        "benefits": [
          "ವಾಣಿಜ್ಯ ವಾಹನ ಖರೀದಿಗೆ ರಾಜ್ಯ ಸರ್ಕಾರದ ಸಬ್ಸಿಡಿ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कर्नाटक ऐरावत स्वरोजगार योजना (Airavata Scheme)",
        "shortDescription": "कर्नाटक के पात्र बेरोजगार युवाओं को वाणिज्यिक टैक्सी वाहन खरीदने के लिए राज्य पूंजी सब्सिडी।",
        "benefits": [
          "वाणिज्यिक वाहन डाउन पेमेंट के लिए सरकारी अनुदान",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కర్ణాటక ఐరావత స్వయం ఉపాధి పథకం (Airavata)",
        "shortDescription": "SC/ST నిరుద్యోగ యువతకు టూరిస్ట్ ట్యాక్సీ/వాణిజ్య వాహన కొనుగోలు సబ్సిడీ.",
        "benefits": [
          "క్యాబ్/వాహన కొనుగోలుకు రాష్ట్ర సబ్సిడీ మరియు ఉపాధి అవకాశం",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 21,
        "required": true,
        "label": "Age 21 years or above"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income eligible applicant"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm driving badge and community quota on official portal"
      }
    ]
  },
  {
    "_id": "kar-033",
    "id": "kar-033",
    "slug": "kar-033-ksheera-bhagya-school-nutrition-scheme",
    "title": "Ksheera Bhagya School Milk Nutrition Scheme (ಕ್ಷೀರ ಭಾಗ್ಯ ಯೋಜನೆ)",
    "shortDescription": "Free nutritious fortified milk distributed regularly to government school students and Anganwadi children across Karnataka.",
    "category": "education",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Free warm milk servings provided weekly at government and aided schools and Anganwadis",
      "Addresses childhood protein and micronutrient deficiency while boosting attendance",
      "See the official page for current schedule and conditions."
    ],
    "documentsRequired": [
      "Enrolment in Karnataka Government / Aided school or Anganwadi centre",
      "Student SATS ID / Aadhaar (recorded by school administration)"
    ],
    "applyUrl": "https://schooleducation.karnataka.gov.in/",
    "sourceUrl": "https://schooleducation.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕ್ಷೀರ ಭಾಗ್ಯ ಶಾಲಾ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕ ಹಾಲು ಯೋಜನೆ (Ksheera Bhagya)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಸರ್ಕಾರಿ ಮತ್ತು ಅನುದಾನಿತ ಶಾಲೆಗಳು ಹಾಗೂ ಅಂಗನವಾಡಿ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಪೌಷ್ಟಿಕ ಹಾಲು ವಿತರಣೆ.",
        "benefits": [
          "ಶಾಲಾ ಮತ್ತು ಅಂಗನವಾಡಿ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಪೌಷ್ಟಿಕ ಹಾಲು",
          "ಪ್ರಸ್ತುತ ವಿವರ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "क्षीर भाग्य स्कूली पोषण दूध योजना (Ksheera Bhagya)",
        "shortDescription": "कर्नाटक के सरकारी व सहायता प्राप्त स्कूलों और आंगनवाड़ी बच्चों को मुफ्त पौष्टिक दूध वितरण।",
        "benefits": [
          "स्कूली छात्रों और आंगनवाड़ी बच्चों को नियमित निःशुल्क दूध",
          "वर्तमान विवरण और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "క్షీర భాగ్య పాఠశాల పాల పోషకాహార పథకం (Ksheera Bhagya)",
        "shortDescription": "ప్రభుత్వ పాఠశాలలు మరియు అంగన్‌వాడీ పిల్లలకు ఉచితంగా పోషకమైన పాలు అందించే పథకం.",
        "benefits": [
          "పాఠశాల మరియు అంగన్‌వాడీ పిల్లలకు క్రమం తప్పకుండా పాలు పంపిణీ",
          "చిన్నారులలో పోషకాహార లోపాన్ని తగ్గించడానికి సహాయం"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "child",
          "student"
        ],
        "required": true,
        "label": "School child or Anganwadi beneficiary"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 16,
        "required": true,
        "label": "School-going age child"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm school or Anganwadi enrolment directly at campus"
      }
    ]
  },
  {
    "_id": "kar-034",
    "id": "kar-034",
    "slug": "kar-034-ambedkar-karmika-sahaya-hastha",
    "title": "Ambedkar Karmika Sahaya Hastha (ಕಾರ್ಮಿಕ ಸಹಾಯ ಹಸ್ತ)",
    "shortDescription": "Social security smart card and accidental/hospitalization financial protection for unorganized sector workers in Karnataka.",
    "category": "employment",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Official Karnataka Unorganized Workers Social Security Smart Card",
      "Financial relief on accidental injury, disability, or natural death of registered worker",
      "See the official page for current benefits and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card & bank account passbook",
      "Self-declaration or trade verification of unorganized sector work",
      "Karnataka ration card / residence proof"
    ],
    "applyUrl": "https://sevasindhu.karnataka.gov.in/",
    "sourceUrl": "https://labour.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಡಾ. ಅಂಬೇಡ್ಕರ್ ಕಾರ್ಮಿಕ ಸಹಾಯ ಹಸ್ತ ಯೋಜನೆ (Karmika Sahaya Hastha)",
        "shortDescription": "ಕರ್ನಾಟಕದ ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರಿಗೆ ಸ್ಮಾರ್ಟ್ ಕಾರ್ಡ್ ಮತ್ತು ಅಪಘಾತ ಹಾಗೂ ಸಾಮಾಜಿಕ ಭದ್ರತೆ ನೆರವು.",
        "benefits": [
          "ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರಿಗೆ ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಅಪಘಾತ ಪರಿಹಾರ ರಕ್ಷಣೆ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "डॉ. अंबेडकर श्रमिक सहायता हस्त योजना (Karmika Sahaya Hastha)",
        "shortDescription": "कर्नाटक के असंगठित क्षेत्र के श्रमिकों के लिए स्मार्ट कार्ड और दुर्घटना व सामाजिक सुरक्षा सहायता।",
        "benefits": [
          "असंगठित कामगार पहचान पत्र और दुर्घटना राहत सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "అంబేద్కర్ కార్మిక సహాయ హస్త పథకం",
        "shortDescription": "అసంఘటిత రంగ కార్మికులకు గుర్తింపు కార్డు మరియు సంక్షేమ ప్రయోజనాలు.",
        "benefits": [
          "అసంఘటిత కార్మికులకు స్మార్ట్ కార్డ్ మరియు భీమా/సంక్షేమ సహాయం",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Working adult (Age 18+)"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Unorganized low-income worker"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm notified unorganized trade list on Labour Dept portal"
      }
    ]
  },
  {
    "_id": "kar-035",
    "id": "kar-035",
    "slug": "kar-035-karnataka-raitha-siri-millet-incentive",
    "title": "Raitha Siri Millet & Dryland Farmer Incentive (ರೈತ ಸಿರಿ ಯೋಜನೆ)",
    "shortDescription": "Direct per-hectare DBT cash incentive motivating Karnataka farmers to grow climate-resilient minor millets such as ragi, navane, and jowar.",
    "category": "agriculture",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Per-hectare financial incentive credited straight to registered farmer bank account",
      "Promotes drought-tolerant traditional millets and sustainable soil health",
      "See the official page for current rate and conditions."
    ],
    "documentsRequired": [
      "FRUITS Farmer Registration ID & RTC/Pahani showing millet crop",
      "Aadhaar card & Aadhaar-seeded bank passbook"
    ],
    "applyUrl": "https://raitamitra.karnataka.gov.in/",
    "sourceUrl": "https://raitamitra.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ರೈತ ಸಿರಿ ಸಿರಿಧಾನ್ಯ ಪ್ರೋತ್ಸಾಹಧನ ಯೋಜನೆ (Raitha Siri Scheme)",
        "shortDescription": "ಸಿರಿಧಾನ್ಯ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ಕರ್ನಾಟಕದ ರೈತರಿಗೆ ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ ನೇರ ಆರ್ಥಿಕ ಪ್ರೋತ್ಸಾಹಧನ.",
        "benefits": [
          "ರೈತರ ಖಾತೆಗೆ ನೇರ ಸಿರಿಧಾನ್ಯ ಬೆಳೆ ಪ್ರೋತ್ಸಾಹಧನ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "रैत सिरी श्रीअन्न किसान प्रोत्साहन योजना (Raitha Siri)",
        "shortDescription": "रागी और ज्वार जैसे मोटे अनाज उगाने वाले कर्नाटक के किसानों को प्रति हेक्टेयर प्रत्यक्ष नकद प्रोत्साहन।",
        "benefits": [
          "सीधे बैंक खाते में प्रति हेक्टेयर श्रीअन्न प्रोत्साहन राशि",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "రైత సిరి చిరుధాన్యాల ప్రోత్సాహక పథకం (Raitha Siri)",
        "shortDescription": "మెట్ట ప్రాంతాల్లో చిరుధాన్యాలు పండించే రైతులకు హెక్టారుకు ఆర్థిక ప్రోత్సాహకం.",
        "benefits": [
          "చిరుధాన్యాల సాగుకు రైతుల ఖాతాలో నేరుగా హెక్టారుకు నగదు ప్రోత్సాహం",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer"
        ],
        "required": true,
        "label": "Cultivator / farmer"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm notified minor millet crops and seasonal cutoff on Raita Mitra"
      }
    ]
  },
  {
    "_id": "kar-036",
    "id": "kar-036",
    "slug": "kar-036-ashraya-rural-urban-housing-scheme",
    "title": "Karnataka Ashraya Housing Assistance (ಆಶ್ರಯ ವಸತಿ ಯೋಜನೆ)",
    "shortDescription": "House-site allotment and construction subsidy implemented through Rajiv Gandhi Housing Corporation (RGRHCL) for houseless low-income families.",
    "category": "housing",
    "level": "state",
    "state": "Karnataka",
    "benefits": [
      "Stage-wise direct DBT subsidy for constructing a pucca residence",
      "Priority selection through Gram Sabha / Urban Local Body Ashraya committees",
      "See the official page for current subsidy and conditions."
    ],
    "documentsRequired": [
      "BPL Ration Card & Karnataka income/domicile certificate",
      "Aadhaar card & bank account passbook",
      "Land ownership document / Gram Panchayat site allotment proof"
    ],
    "applyUrl": "https://ashraya.karnataka.gov.in/",
    "sourceUrl": "https://ashraya.karnataka.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಕರ್ನಾಟಕ ಆಶ್ರಯ ವಸತಿ ಯೋಜನೆ (Ashraya Housing Scheme)",
        "shortDescription": "ವಸತಿರಹಿತ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ನಿವೇಶನ ಮತ್ತು ಮನೆ ನಿರ್ಮಾಣಕ್ಕಾಗಿ ರಾಜೀವ್ ಗಾಂಧಿ ವಸತಿ ನಿಗಮದ ಆರ್ಥಿಕ ನೆರವು.",
        "benefits": [
          "ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ಹಂತ-ಹಂತವಾಗಿ ನೇರ ಸಹಾಯಧನ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "कर्नाटक आश्रय आवास सहायता योजना (Ashraya Housing)",
        "shortDescription": "बेघर कम आय वाले परिवारों को आवासीय भूखंड और पक्का मकान निर्माण के लिए आरजीआरएचसीएल सहायता।",
        "benefits": [
          "पक्का घर बनाने हेतु चरणबद्ध प्रत्यक्ष अनुदान",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "కర్ణాటక ఆశ్రయ గృహ నిర్మాణ పథకం (Ashraya)",
        "shortDescription": "ఇల్లు లేని పేద కుటుంబాలకు నివాస స్థలం మరియు పక్కా ఇంటి నిర్మాణ సహాయం.",
        "benefits": [
          "గృహ నిర్మాణానికి రాష్ట్ర ప్రభుత్వ సబ్సిడీ మద్దతు",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Karnataka",
          "All"
        ],
        "required": true,
        "label": "Resident of Karnataka"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income houseless household"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm Gram Sabha / ULB beneficiary list on RGRHCL Ashraya portal"
      }
    ]
  },
  {
    "_id": "cen-031",
    "id": "cen-031",
    "slug": "cen-031-pm-garib-kalyan-anna-yojana",
    "title": "PM Garib Kalyan Anna Yojana (PMGKAY Free Ration)",
    "shortDescription": "Central food security programme providing free monthly foodgrains to Antyodaya Anna Yojana (AAY) and Priority Household ration cardholders.",
    "category": "healthcare",
    "level": "central",
    "state": "All",
    "benefits": [
      "Free monthly wheat/rice ration quota through One Nation One Ration Card PDS shops",
      "Eliminates foodgrain cost for eligible vulnerable households",
      "See the official page for current entitlement and conditions."
    ],
    "documentsRequired": [
      "Active AAY or Priority Household (PHH / BPL) Ration Card",
      "Aadhaar e-KYC of family members"
    ],
    "applyUrl": "https://nfsa.gov.in/",
    "sourceUrl": "https://nfsa.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪಿಎಂ ಗರೀಬ್ ಕಲ್ಯಾಣ್ ಅನ್ನ ಯೋಜನೆ (PMGKAY Free Ration)",
        "shortDescription": "ಅಂತ್ಯೋದಯ ಮತ್ತು ಆದ್ಯತಾ ಪಡಿತರ ಚೀಟಿದಾರ ಕುಟುಂಬಗಳಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ಉಚಿತ ಆಹಾರ ಧಾನ್ಯ ವಿತರಣೆ.",
        "benefits": [
          "ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಗಳ ಮೂಲಕ ಉಚಿತ ಮಾಸಿಕ ಪಡಿತರ ಧಾನ್ಯ",
          "ಪ್ರಸ್ತುತ ಪ್ರಮಾಣ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "पीएम गरीब कल्याण अन्न योजना (PMGKAY मुफ्त राशन)",
        "shortDescription": "अंत्योदय व प्राथमिकता राशन कार्ड परिवारों को प्रति माह निःशुल्क खाद्यान्न प्रदान करने वाली केंद्रीय योजना।",
        "benefits": [
          "राशन दुकानों के माध्यम से मुफ्त मासिक अनाज कोटा",
          "वर्तमान मात्रा और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "పిఎం గరీబ్ కళ్యాణ్ అన్న యోజన (PMGKAY - ఉచిత రేషన్)",
        "shortDescription": "అంత్యోదయ మరియు ప్రాధాన్యతా రేషన్ కార్డు కుటుంబాలకు ఉచితంగా నెలవారీ ఆహార ధాన్యాలు.",
        "benefits": [
          "అర్హులైన పేద కుటుంబాలకు ఉచితంగా నెలవారీ బియ్యం/గోధుమల రేషన్ కోటా",
          "వన్ నేషన్ వన్ రేషన్ కార్డ్ ద్వారా దేశవ్యాప్త సేవ"
        ]
      }
    },
    "rules": [
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Eligible Priority / AAY ration card household"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm Aadhaar-seeded ration card status on NFSA / state portal"
      }
    ]
  },
  {
    "_id": "cen-032",
    "id": "cen-032",
    "slug": "cen-032-stand-up-india-enterprise-loan",
    "title": "Stand-Up India Scheme (Women, SC & ST Entrepreneurs)",
    "shortDescription": "Facilitates institutional bank loans for Women, Scheduled Caste, and Scheduled Tribe entrepreneurs launching greenfield enterprises.",
    "category": "employment",
    "level": "central",
    "state": "All",
    "benefits": [
      "Bank loans from ₹10 lakh up to ₹1 crore for setting up a new enterprise",
      "Supports manufacturing, services, trading, and agri-allied sectors with handholding",
      "See the official page for current terms and conditions."
    ],
    "documentsRequired": [
      "Identity & address proof (Aadhaar / PAN)",
      "Category proof (for SC/ST) or woman ownership documentation",
      "Detailed business project report & bank statements"
    ],
    "applyUrl": "https://www.standupmitra.in/",
    "sourceUrl": "https://www.standupmitra.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಸ್ಟ್ಯಾಂಡ್-ಅಪ್ ಇಂಡಿಯಾ ಉದ್ಯಮ ಸಾಲ ಯೋಜನೆ (Stand-Up India)",
        "shortDescription": "ಮಹಿಳೆಯರು, ಪರಿಶಿಷ್ಟ ಜಾತಿ ಮತ್ತು ಪರಿಶಿಷ್ಟ ಪಂಗಡದ ಉದ್ಯಮಿಗಳಿಗೆ ಹೊಸ ಉದ್ಯಮ ಆರಂಭಿಸಲು ಬ್ಯಾಂಕ್ ಸಾಲ ಸೌಲಭ್ಯ.",
        "benefits": [
          "ಹೊಸ ಉದ್ಯಮ ಸ್ಥಾಪನೆಗೆ ₹10 ಲಕ್ಷದಿಂದ ₹1 ಕೋಟಿವರೆಗೆ ಬ್ಯಾಂಕ್ ಸಾಲ ಬೆಂಬಲ",
          "ಪ್ರಸ್ತುತ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "स्टैंड-अप इंडिया उद्यमिता ऋण योजना (Stand-Up India)",
        "shortDescription": "महिला, अनुसूचित जाति और अनुसूचित जनजाति के उद्यमियों को नया व्यवसाय शुरू करने के लिए बैंक ऋण।",
        "benefits": [
          "नए उद्यम हेतु ₹10 लाख से ₹1 करोड़ तक का संस्थागत बैंक ऋण",
          "वर्तमान शर्तों और पात्रता के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "స్టాండ్-అప్ ఇండియా పథకం (మహిళలు & SC/ST పారిశ్రామికవేత్తలు)",
        "shortDescription": "మహిళలు మరియు SC/ST పారిశ్రామికవేత్తలు కొత్త గ్రీన్‌ఫీల్డ్ వ్యాపారాలు స్థాపించడానికి ₹10 లక్షల–₹1 కోటి బ్యాంక్ రుణాలు.",
        "benefits": [
          "తయారీ, సేవలు లేదా వాణిజ్య రంగాలలో కొత్త వ్యాపారాలకు సంస్థాగత రుణ సహాయం",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult entrepreneur (Age 18+)"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman",
          "general"
        ],
        "required": false,
        "label": "Woman or SC/ST greenfield entrepreneur"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm 51% ownership and greenfield project criteria on Stand-Up Mitra"
      }
    ]
  },
  {
    "_id": "cen-033",
    "id": "cen-033",
    "slug": "cen-033-pm-kusum-solar-irrigation-scheme",
    "title": "PM-KUSUM Solar Agricultural Pump Scheme",
    "shortDescription": "Central subsidy supporting farmers to install standalone off-grid solar water pumps and solarize existing grid-connected irrigation pumps.",
    "category": "agriculture",
    "level": "central",
    "state": "All",
    "benefits": [
      "Combined central & state capital subsidy reducing diesel and daytime power expenses",
      "Reliable daytime solar irrigation plus option to sell surplus solar power in feeder mode",
      "See the official page for current subsidy percentages and conditions."
    ],
    "documentsRequired": [
      "Agricultural land ownership record (RTC / Khatauni)",
      "Aadhaar card & bank passbook",
      "Existing agricultural electricity connection bill (for solarization component)"
    ],
    "applyUrl": "https://pmkusum.mnre.gov.in/",
    "sourceUrl": "https://pmkusum.mnre.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪಿಎಂ-ಕುಸುಮ್ ಸೌರ ಕೃಷಿ ಪಂಪ್‌ಸೆಟ್ ಯೋಜನೆ (PM-KUSUM)",
        "shortDescription": "ರೈತರಿಗೆ ಸೌರಶಕ್ತಿ ಚಾಲಿತ ನೀರಾವರಿ ಪಂಪ್‌ಸೆಟ್ ಅಳವಡಿಸಲು ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರದಿಂದ ಸಹಾಯಧನ.",
        "benefits": [
          "ಸೋಲಾರ್ ಕೃಷಿ ಪಂಪ್ ಅಳವಡಿಕೆಗೆ ಭಾರೀ ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "पीएम-कुसुम सौर कृषि पंप योजना (PM-KUSUM)",
        "shortDescription": "किसानों को सोलर सिंचाई पंप लगाने और मौजूदा पंपों के सौरीकरण के लिए केंद्रीय व राज्य सब्सिडी।",
        "benefits": [
          "सोलर पंप स्थापना पर सरकारी पूंजी सब्सिडी",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "పిఎం-కుసుమ్ సోలార్ వ్యవసాయ పంపు పథకం (PM-KUSUM)",
        "shortDescription": "రైతుల పొలాల్లో సోలార్ వ్యవసాయ పంపులు మరియు గ్రిడ్-కనెక్టెడ్ సోలార్ ప్లాంట్ల ఏర్పాటుకు సబ్సిడీ.",
        "benefits": [
          "సోలార్ పంప్‌సెట్ ఏర్పాటుపై కేంద్ర & రాష్ట్ర ప్రభుత్వ సంయుక్త సబ్సిడీ",
          "పగటిపూట నమ్మకమైన సాగునీటి విద్యుత్ మరియు అదనపు విద్యుత్ ఆదాయం"
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer"
        ],
        "required": true,
        "label": "Agricultural farmer or FPO"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Adult applicant (Age 18+)"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm state nodal implementing agency window on PM-KUSUM portal"
      }
    ]
  },
  {
    "_id": "cen-034",
    "id": "cen-034",
    "slug": "cen-034-national-apprenticeship-promotion-scheme",
    "title": "National Apprenticeship Promotion Scheme (NAPS-2)",
    "shortDescription": "Central financial stipend support enabling youth to complete industry-certified on-the-job apprenticeship training across establishments.",
    "category": "employment",
    "level": "central",
    "state": "All",
    "benefits": [
      "Direct DBT government stipend contribution credited directly to apprentice bank accounts",
      "Hands-on industry certification recognized across manufacturing, IT, and service employers",
      "See the official page for current stipend rules and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card seeded with active bank account",
      "ITI / Diploma / Graduate / Class 10-12 marks sheet",
      "Apprenticeship India candidate registration"
    ],
    "applyUrl": "https://www.apprenticeshipindia.gov.in/",
    "sourceUrl": "https://www.apprenticeshipindia.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ರಾಷ್ಟ್ರೀಯ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಉತ್ತೇಜನಾ ಯೋಜನೆ (NAPS-2)",
        "shortDescription": "ಯುವಕರಿಗೆ ಕೈಗಾರಿಕೆ ಮತ್ತು ಸೇವಾ ಸಂಸ್ಥೆಗಳಲ್ಲಿ ನೇರ ತರಬೇತಿಯೊಂದಿಗೆ ಮಾಸಿಕ ಸ್ಟೈಪೆಂಡ್ ನೆರವು.",
        "benefits": [
          "ತರಬೇತಿ ಅವಧಿಯಲ್ಲಿ ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಸರ್ಕಾರಿ ಸ್ಟೈಪೆಂಡ್ ನೆರವು",
          "ಪ್ರಸ್ತುತ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "राष्ट्रीय शिक्षुता प्रोत्साहन योजना (NAPS-2)",
        "shortDescription": "युवाओं को उद्योगों में व्यावहारिक प्रशिक्षण और प्रत्यक्ष मासिक स्टाइपेंड सहायता प्रदान करने वाली योजना।",
        "benefits": [
          "प्रशिक्षुओं के खाते में सीधे डीबीटी स्टाइपेंड सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "జాతీయ అప్రెంటిస్‌షిప్ ప్రోత్సాహక పథకం (NAPS-2)",
        "shortDescription": "యువతకు పరిశ్రమలలో ప్రత్యక్ష పని అనుభవంతో పాటు నెలవారీ స్టైపెండ్ అందించే పథకం.",
        "benefits": [
          "అప్రెంటిస్‌షిప్ శిక్షణతో పాటు నెలవారీ DBT స్టైపెండ్ సహాయం",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "age",
        "op": "gte",
        "value": 16,
        "required": true,
        "label": "Minimum age 16 years"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 35,
        "required": true,
        "label": "Youth / early-career apprentice"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm active apprenticeship contract on Apprenticeship India"
      }
    ]
  },
  {
    "_id": "cen-035",
    "id": "cen-035",
    "slug": "cen-035-janani-suraksha-yojana",
    "title": "Janani Suraksha Yojana (JSY Safe Motherhood)",
    "shortDescription": "Centrally sponsored safe-motherhood intervention encouraging institutional delivery in public and accredited hospitals through cash assistance.",
    "category": "women_child",
    "level": "central",
    "state": "All",
    "benefits": [
      "Direct cash incentive disbursed upon institutional childbirth with ASHA worker support",
      "Reduces maternal and neonatal risks by ensuring skilled medical delivery care",
      "See the official page for rural/urban amounts and conditions."
    ],
    "documentsRequired": [
      "MCP (Mother & Child Protection) card & hospital delivery slip",
      "Aadhaar card & bank account passbook",
      "BPL / SC / ST certificate where applicable"
    ],
    "applyUrl": "https://nhm.gov.in/",
    "sourceUrl": "https://nhm.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಜನನಿ ಸುರಕ್ಷಾ ಯೋಜನೆ (Janani Suraksha Yojana)",
        "shortDescription": "ಗರ್ಭಿಣಿಯರಿಗೆ ಸುರಕ್ಷಿತ ಆಸ್ಪತ್ರೆ ಹೆರಿಗೆಯನ್ನು ಉತ್ತೇಜಿಸಲು ಕೇಂದ್ರ ಸರ್ಕಾರದ ನೇರ ಆರ್ಥಿಕ ನೆರವು.",
        "benefits": [
          "ಸರ್ಕಾರಿ ಮತ್ತು ಮಾನ್ಯತೆ ಪಡೆದ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಹೆರಿಗೆಗೆ ನಗದು ಪ್ರೋತ್ಸಾಹಧನ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "जननी सुरक्षा योजना (JSY सुरक्षित मातृत्व)",
        "shortDescription": "गरीब गर्भवती महिलाओं को सुरक्षित संस्थागत प्रसव के लिए नकद सहायता देने वाली राष्ट्रीय स्वास्थ्य योजना।",
        "benefits": [
          "सरकारी या मान्यता प्राप्त अस्पताल में प्रसव पर प्रत्यक्ष नकद सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "జనని సురక్షా యోజన (JSY - సురక్షిత ప్రసవ పథకం)",
        "shortDescription": "పేద గర్భిణీ స్త్రీలకు ప్రభుత్వ ఆసుపత్రులలో సురక్షిత ప్రసవాన్ని ప్రోత్సహించే నగదు సహాయం.",
        "benefits": [
          "ప్రభుత్వ లేదా గుర్తింపు పొందిన ఆసుపత్రిలో ప్రసవానికి ప్రత్యక్ష నగదు ప్రోత్సాహకం",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Pregnant woman beneficiary"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income / BPL / SC / ST household"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm state-specific LPS/HPS eligibility rules via ASHA/NHM"
      }
    ]
  },
  {
    "_id": "cen-036",
    "id": "cen-036",
    "slug": "cen-036-pm-yasasvi-scholarship-scheme",
    "title": "PM YASASVI Scholarship for OBC, EBC & DNT Students",
    "shortDescription": "Central pre-matric and post-matric merit-cum-means scholarship helping OBC, EBC, and DNT students cover school and hostel expenses.",
    "category": "education",
    "level": "central",
    "state": "All",
    "benefits": [
      "Annual DBT academic and hostel allowance from Class 9 through Class 12 & higher study",
      "Supports meritorious students in top-ranked and government-recognized schools",
      "See the official page for current scholarship slabs and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card & bank account passbook",
      "Valid OBC / EBC / DNT caste-category & family income certificate",
      "Previous academic year marks card & school/NSP bonafide"
    ],
    "applyUrl": "https://yet.nta.ac.in/",
    "sourceUrl": "https://scholarships.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "kn": {
        "title": "ಪಿಎಂ ಯಶಸ್ವಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆ (PM YASASVI)",
        "shortDescription": "ಒಬಿಸಿ, ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ ಮತ್ತು ಅಲೆಮಾರಿ ವರ್ಗಗಳ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ಮತ್ತು ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
        "benefits": [
          "ಶಾಲಾ ಶುಲ್ಕ ಮತ್ತು ಹಾಸ್ಟೆಲ್ ವೆಚ್ಚಗಳಿಗೆ ವಾರ್ಷಿಕ ನೇರ ವಿದ್ಯಾರ್ಥಿವೇತನ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "पीएम यशस्वी छात्रवृत्ति योजना (PM YASASVI)",
        "shortDescription": "ओबीसी, ईबीसी और डीएनटी वर्ग के मेधावी छात्रों को पढ़ाई व छात्रावास खर्च के लिए केंद्रीय छात्रवृत्ति।",
        "benefits": [
          "कक्षा 9 से 12 एवं उच्च शिक्षा के लिए वार्षिक डीबीटी छात्रवृत्ति",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      },
      "te": {
        "title": "పిఎం యశస్వి స్కాలర్‌షిప్ పథకం (PM YASASVI)",
        "shortDescription": "OBC, EBC మరియు DNT వర్గాల ప్రతిభావంతులైన 9–12వ తరగతి విద్యార్థులకు పాఠశాల మరియు హాస్టల్ స్కాలర్‌షిప్.",
        "benefits": [
          "పాఠశాల ఫీజులు మరియు హాస్టల్ ఖర్చులకు వార్షిక స్కాలర్‌షిప్ (DBT)",
          "ప్రస్తుత నిబంధనల కోసం అధికారిక పేజీని చూడండి."
        ]
      }
    },
    "rules": [
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student"
        ],
        "required": true,
        "label": "Enrolled student"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Household within notified income ceiling"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 24,
        "required": true,
        "label": "Student age"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm eligible community list & NSP deadline on official portal"
      }
    ]
  },
  {
    "_id": "ap-001",
    "id": "ap-001",
    "slug": "ap-001-talliki-vandanam-education-assistance",
    "title": "Talliki Vandanam (తల్లికి వందనం - School Education Support)",
    "shortDescription": "Annual financial assistance per school-going child from Class 1 to 12 in Andhra Pradesh, credited to the mother or guardian bank account.",
    "category": "women_child",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Annual direct benefit transfer per eligible school-going student studying in Classes 1 to 12",
      "Supports household school uniform, books, and educational expenses",
      "See the official page for current amounts and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card of mother/guardian and student",
      "Andhra Pradesh Rice Card / BPL household card",
      "School enrollment & attendance certificate (UDISE)",
      "Aadhaar-seeded bank account passbook of mother/guardian"
    ],
    "applyUrl": "https://gramawardsachivalayam.ap.gov.in/",
    "sourceUrl": "https://ap.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "తల్లికి వందనం పథకం (Talliki Vandanam)",
        "shortDescription": "ఆంధ్రప్రదేశ్‌లో 1 నుండి 12వ తరగతి వరకు చదువుతున్న ప్రతి విద్యార్థికి తల్లి లేదా సంరక్షకుల ఖాతాలో వార్షిక ఆర్థిక సహాయం.",
        "benefits": [
          "1 నుండి 12వ తరగతి వరకు చదువుతున్న అర్హులైన విద్యార్థుల తల్లులకు వార్షిక నగదు సహాయం (DBT)",
          "పాఠశాల పుస్తకాలు, యూనిఫామ్ మరియు చదువు ఖర్చులకు కుటుంబ ఆసరా",
          "ప్రస్తుత మొత్తం మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ತಲ್ಲಿಕಿ ವಂದನಂ ಯೋಜನೆ (Talliki Vandanam - AP)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ 1 ರಿಂದ 12ನೇ ತರಗತಿ ಶಾಲಾ ಮಕ್ಕಳಿಗೆ ತಾಯಂದಿರ ಖಾತೆಗೆ ವಾರ್ಷಿಕ ಶಿಕ್ಷಣ ಆರ್ಥಿಕ ನೆರವು.",
        "benefits": [
          "ಅರ್ಹ ಶಾಲಾ ವಿದ್ಯಾರ್ಥಿಗಳ ತಾಯಂದಿರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ವಾರ್ಷಿಕ ನೇರ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "तल्लिकि वंदनम योजना (Talliki Vandanam - AP)",
        "shortDescription": "आंध्र प्रदेश में कक्षा 1 से 12 तक पढ़ने वाले बच्चों की माताओं के खाते में वार्षिक शिक्षा सहायता।",
        "benefits": [
          "पात्र स्कूली छात्रों की माता/अभिभावक के खाते में वार्षिक प्रत्यक्ष सहायता (DBT)",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Resident of Andhra Pradesh"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman",
          "student",
          "child"
        ],
        "required": true,
        "label": "Mother/guardian of school-going student"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Eligible Rice Card / low-income household"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm attendance & UDISE rules at Grama/Ward Sachivalayam"
      }
    ]
  },
  {
    "_id": "ap-002",
    "id": "ap-002",
    "slug": "ap-002-ntr-bharosa-social-security-pension",
    "title": "NTR Bharosa Pension Scheme (ఎన్టీఆర్ భరోసా పెన్షన్ పథకం)",
    "shortDescription": "Monthly social security pension delivered for senior citizens, widows, and vulnerable citizens across Andhra Pradesh.",
    "category": "senior_citizens",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Monthly social security pension disbursed directly to eligible elderly and widow beneficiaries",
      "Doorstep or direct bank pension disbursement via Village/Ward Secretariat network",
      "See the official page for current amounts and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card & age proof (60+ years for old-age pension)",
      "Andhra Pradesh Rice Card / BPL household proof",
      "Bank passbook or registered pensioner ID"
    ],
    "applyUrl": "https://sspensions.ap.gov.in/",
    "sourceUrl": "https://gramawardsachivalayam.ap.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "ఎన్టీఆర్ భరోసా సామాజిక భద్రతా పెన్షన్ పథకం",
        "shortDescription": "ఆంధ్రప్రదేశ్‌లోని అర్హులైన వృద్ధులు, వితంతువులు మరియు అభాగ్యులకు నెలవారీ సామాజిక భద్రతా పెన్షన్.",
        "benefits": [
          "వృద్ధులు మరియు అర్హులైన లబ్ధిదారులకు ప్రతి నెలా భరోసా పెన్షన్",
          "గ్రామ/వార్డు సచివాలయ వ్యవస్థ ద్వారా పెన్షన్ పంపిణీ",
          "ప్రస్తుత మొత్తం మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ಎನ್‌ಟಿಆರ್ ಭರೋಸಾ ಪಿಂಚಣಿ ಯೋಜನೆ (NTR Bharosa - AP)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಅರ್ಹ ಫಲಾನುಭವಿಗಳಿಗೆ ಮಾಸಿಕ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ.",
        "benefits": [
          "ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "एनटीआर भरोसा पेंशन योजना (NTR Bharosa - AP)",
        "shortDescription": "आंध्र प्रदेश के वरिष्ठ नागरिकों और पात्र लाभार्थियों के लिए मासिक सामाजिक सुरक्षा पेंशन।",
        "benefits": [
          "वरिष्ठ नागरिकों व पात्र परिवारों को मासिक पेंशन सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Resident of Andhra Pradesh"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 60,
        "required": true,
        "label": "Senior citizen (Age 60+)"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "senior_citizen"
        ],
        "required": true,
        "label": "Senior citizen / vulnerable household"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Low-income Rice Card family"
      }
    ]
  },
  {
    "_id": "ap-003",
    "id": "ap-003",
    "slug": "ap-003-annadata-sukhibhava-farmer-support",
    "title": "Annadata Sukhibhava (అన్నదాత సుఖీభవ - Farmer Input Support)",
    "shortDescription": "State agricultural investment and crop input financial assistance for landholding and tenant farmers in Andhra Pradesh.",
    "category": "agriculture",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Annual farm input cash support transferred directly to farmer bank accounts alongside PM-KISAN",
      "Supports seeds, fertilizers, and seasonal cultivation costs",
      "See the official page for current amounts and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card & e-KYC verification",
      "Pattadar Passbook / Webland record or CCRC tenant farmer card",
      "Aadhaar-linked bank account passbook"
    ],
    "applyUrl": "https://annadatasukhibhava.ap.gov.in/",
    "sourceUrl": "https://apagrisnet.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "అన్నదాత సుఖీభవ (రైతు పెట్టుబడి సహాయ పథకం)",
        "shortDescription": "ఆంధ్రప్రదేశ్‌లోని భూమి కలిగిన రైతులు మరియు కౌలు రైతులకు వార్షిక వ్యవసాయ పెట్టుబడి ఆర్థిక సహాయం.",
        "benefits": [
          "రైతుల బ్యాంక్ ఖాతాలకు నేరుగా వార్షిక పంట పెట్టుబడి సహాయం (DBT)",
          "విత్తనాలు, ఎరువులు మరియు సాగు ఖర్చులకు అండ",
          "ప్రస్తుత మొత్తం మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ಅನ್ನದಾತ ಸುಖೀಭವ ರೈತ ನೆರವು ಯೋಜನೆ (Annadata Sukhibhava - AP)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ ರೈತರು ಮತ್ತು ಗೇಣಿ ರೈತರಿಗೆ ವಾರ್ಷಿಕ ಕೃಷಿ ಹೂಡಿಕೆ ಆರ್ಥಿಕ ನೆರವು.",
        "benefits": [
          "ರೈತರ ಬ್ಯಾಂಕ್ ಖಾತೆಗಳಿಗೆ ವಾರ್ಷಿಕ ನೇರ ಕೃಷಿ ಹೂಡಿಕೆ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "अन्नदाता सुखीभव किसान सहायता योजना (Annadata Sukhibhava - AP)",
        "shortDescription": "आंध्र प्रदेश के किसानों और बटाईदार किसानों के लिए वार्षिक कृषि निवेश सहायता।",
        "benefits": [
          "किसानों के बैंक खाते में वार्षिक प्रत्यक्ष कृषि सहायता (DBT)",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Farmer resident in Andhra Pradesh"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer"
        ],
        "required": true,
        "label": "Agricultural farmer / tenant cultivator"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm Webland / CCRC registration via Rythu Seva Kendra"
      }
    ]
  },
  {
    "_id": "ap-004",
    "id": "ap-004",
    "slug": "ap-004-deepam-2-free-lpg-cylinders",
    "title": "Deepam-2 Free LPG Cylinder Scheme (దీపం-2 ఉచిత గ్యాస్ పథకం)",
    "shortDescription": "Subsidy reimbursement for free annual domestic LPG cylinder refills for eligible BPL / Rice Card families in Andhra Pradesh.",
    "category": "women_child",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Direct bank subsidy reimbursement covering eligible annual domestic LPG cylinder refills",
      "Reduces clean cooking fuel expenses for women-headed and BPL households",
      "See the official page for current amounts and conditions."
    ],
    "documentsRequired": [
      "Domestic LPG consumer connection number & gas agency passbook",
      "Andhra Pradesh Rice Card",
      "Aadhaar-linked bank account of woman/household consumer"
    ],
    "applyUrl": "https://gramawardsachivalayam.ap.gov.in/",
    "sourceUrl": "https://civilsupplies.ap.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "దీపం-2 ఉచిత ఎల్పీజీ గ్యాస్ సిలిండర్ పథకం",
        "shortDescription": "ఆంధ్రప్రదేశ్‌లోని అర్హులైన తెల్ల రేషన్/రైస్ కార్డు కుటుంబాలకు ఉచిత గృహ వినియోగ గ్యాస్ సిలిండర్ల రీయింబర్స్‌మెంట్.",
        "benefits": [
          "అర్హులైన కుటుంబాలకు వార్షిక ఉచిత గ్యాస్ సిలిండర్ రీయింబర్స్‌మెంట్ (DBT)",
          "వంట ఇంధన ఖర్చుల నుండి గృహిణులకు ఆర్థిక ఉపశమనం",
          "ప్రస్తుత మొత్తం మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ದೀಪಂ-2 ಉಚಿತ ಎಲ್‌ಪಿಜಿ ಸಿಲಿಂಡರ್ ಯೋಜನೆ (Deepam-2 - AP)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ವಾರ್ಷಿಕ ಉಚಿತ ಗೃಹ ಬಳಕೆ ಎಲ್‌ಪಿಜಿ ಸಿಲಿಂಡರ್ ಮರುಪಾವತಿ ಯೋಜನೆ.",
        "benefits": [
          "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ವಾರ್ಷಿಕ ಉಚಿತ ಗ್ಯಾಸ್ ಸಿಲಿಂಡರ್ ಸಬ್ಸಿಡಿ ಮರುಪಾವತಿ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "दीपम-2 मुफ्त एलपीजी सिलेंडर योजना (Deepam-2 - AP)",
        "shortDescription": "आंध्र प्रदेश के पात्र परिवारों के लिए वार्षिक मुफ्त घरेलू गैस सिलेंडर सब्सिडी योजना।",
        "benefits": [
          "पात्र परिवारों को घरेलू एलपीजी सिलेंडर रिफिल पर प्रत्यक्ष सब्सिडी वापसी",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Resident of Andhra Pradesh"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman",
          "general"
        ],
        "required": true,
        "label": "Eligible domestic LPG consumer household"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Eligible Rice Card household"
      }
    ]
  },
  {
    "_id": "ap-005",
    "id": "ap-005",
    "slug": "ap-005-ap-free-bus-travel-women",
    "title": "AP Free RTC Bus Travel for Women (మహిళలకు ఉచిత బస్సు ప్రయాణం)",
    "shortDescription": "Zero-fare APSRTC bus travel scheme enabling women residents in Andhra Pradesh to travel affordably for work, education, and healthcare.",
    "category": "women_child",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Zero-ticket travel on eligible APSRTC ordinary and metro/express bus services",
      "Reduces daily commute costs for working women, students, and senior women",
      "See the official page for current bus service categories and conditions."
    ],
    "documentsRequired": [
      "Valid Aadhaar card / Andhra Pradesh residence ID showing identity",
      "Zero-fare bus ticket issued on board APSRTC buses"
    ],
    "applyUrl": "https://www.apsrtc.ap.gov.in/",
    "sourceUrl": "https://ap.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "ఆంధ్రప్రదేశ్ మహిళలకు ఉచిత ఆర్టీసీ బస్సు ప్రయాణ పథకం",
        "shortDescription": "ఆంధ్రప్రదేశ్ నివాసితులైన మహిళలు చదువు, ఉద్యోగం మరియు ఆరోగ్య అవసరాల కోసం ఆర్టీసీ బస్సుల్లో ఉచితంగా ప్రయాణించే పథకం.",
        "benefits": [
          "అర్హులైన ఏపీఎస్ఆర్టీసీ బస్సు సర్వీసులలో మహిళలకు జీరో-టికెట్ ఉచిత ప్రయాణం",
          "విద్యార్థినులు మరియు ఉద్యోగినులకు రోజువారీ ప్రయాణ ఖర్చుల ఆదా",
          "ప్రస్తుత బస్సు సేవలు మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ಆಂಧ್ರಪ್ರದೇಶ ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ ಯೋಜನೆ",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ ಮಹಿಳಾ ನಿವಾಸಿಗಳಿಗೆ ಎಪಿಎಸ್‌ಆರ್‌ಟಿಸಿ ಬಸ್‌ಗಳಲ್ಲಿ ಶೂನ್ಯ-ಶುಲ್ಕ ಪ್ರಯಾಣ ಸೌಲಭ್ಯ.",
        "benefits": [
          "ಅರ್ಹ ಎಪಿಎಸ್‌ಆರ್‌ಟಿಸಿ ಬಸ್‌ಗಳಲ್ಲಿ ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ ಪ್ರಯಾಣ",
          "ಪ್ರಸ್ತುತ ಸೇವೆಗಳು ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "आंध्र प्रदेश महिला मुफ्त बस यात्रा योजना",
        "shortDescription": "आंध्र प्रदेश की निवासी महिलाओं के लिए एपीएसआरटीसी बसों में निशुल्क यात्रा सुविधा।",
        "benefits": [
          "पात्र एपीएसआरटीसी बस सेवाओं में महिलाओं के लिए निशुल्क टिकट यात्रा",
          "वर्तमान बस श्रेणियों व शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Woman resident of Andhra Pradesh"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "woman"
        ],
        "required": true,
        "label": "Woman passenger"
      }
    ]
  },
  {
    "_id": "ap-006",
    "id": "ap-006",
    "slug": "ap-006-jnanabhumi-post-matric-scholarship",
    "title": "Jnanabhumi Post-Matric Scholarship (జ్ఞానభూమి పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్)",
    "shortDescription": "State tuition fee reimbursement and maintenance scholarship portal for SC, ST, BC, EBC, Kapu, and Minority students in Andhra Pradesh.",
    "category": "education",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Full or partial tuition fee reimbursement and academic maintenance allowance for higher education",
      "Covers ITI, polytechnic, degree, engineering, medical, and postgraduate courses",
      "See the official Jnanabhumi portal for current income limits and slabs."
    ],
    "documentsRequired": [
      "Aadhaar card & Jnanabhumi student biometric authentication",
      "Caste certificate & integrated income certificate (Meeseva)",
      "Previous qualifying examination marks memo & college admission/CET allotment",
      "Active Aadhaar-seeded bank passbook"
    ],
    "applyUrl": "https://jnanabhumi.ap.gov.in/",
    "sourceUrl": "https://jnanabhumi.ap.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "జ్ఞానభూమి పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ & ఫీజు రీయింబర్స్‌మెంట్",
        "shortDescription": "ఆంధ్రప్రదేశ్‌లోని SC, ST, BC, EBC, కాపు మరియు మైనారిటీ విద్యార్థులకు ఉన్నత విద్య ఫీజు రీయింబర్స్‌మెంట్ మరియు వసతి సహాయం.",
        "benefits": [
          "డిగ్రీ, ఇంజనీరింగ్, పాలిటెక్నిక్, మెడికల్ మరియు పీజీ కోర్సులకు ట్యూషన్ ఫీజు & నిర్వహణ సహాయం",
          "జ్ఞానభూమి పోర్టల్ ద్వారా పారదర్శక దరఖాస్తు మరియు చెల్లింపు",
          "ప్రస్తుత ఆదాయ పరిమితులు మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ಜ್ಞಾನಭೂಮಿ ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ (Jnanabhumi - AP)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ ಉನ್ನತ ಶಿಕ್ಷಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್.",
        "benefits": [
          "ಉನ್ನತ ಶಿಕ್ಷಣ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ನಿರ್ವಹಣಾ ಭತ್ಯೆ",
          "ಪ್ರಸ್ತುತ ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "ज्ञानभूमि पोस्ट-मैट्रिक छात्रवृत्ति (Jnanabhumi - AP)",
        "shortDescription": "आंध्र प्रदेश के उच्च शिक्षा छात्रों के लिए ट्यूशन शुल्क प्रतिपूर्ति और छात्रवृत्ति पोर्टल।",
        "benefits": [
          "डिग्री, इंजीनियरिंग व पीजी छात्रों के लिए फीस प्रतिपूर्ति व भत्ता सहायता",
          "वर्तमान शर्तों के लिए आधिकारिक पोर्टल देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Domicile / student of Andhra Pradesh"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student"
        ],
        "required": true,
        "label": "Post-matric / college student"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Family within notified income threshold"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 30,
        "required": true,
        "label": "Student age"
      }
    ]
  },
  {
    "_id": "ap-007",
    "id": "ap-007",
    "slug": "ap-007-dr-ntr-vaidya-seva-health-assurance",
    "title": "Dr. NTR Vaidya Seva (డా. ఎన్టీఆర్ వైద్య సేవ ఆరోగ్య భీమా)",
    "shortDescription": "Cashless tertiary and secondary hospitalization coverage for eligible low- and middle-income families across empanelled hospitals in Andhra Pradesh.",
    "category": "healthcare",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Cashless inpatient surgeries, diagnostics, and critical medical procedures at network hospitals",
      "Covers major cardiac, oncology, orthopaedic, renal, and maternal treatments",
      "See the official page for current annual coverage limits and package list."
    ],
    "documentsRequired": [
      "Dr. NTR Vaidya Seva Health Card / AP Rice Card",
      "Aadhaar card of patient and family members",
      "Doctor referral & clinical diagnostic reports"
    ],
    "applyUrl": "https://drntrvaidyaseva.ap.gov.in/",
    "sourceUrl": "https://drntrvaidyaseva.ap.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "డా. ఎన్టీఆర్ వైద్య సేవ (ఉచిత ఆరోగ్య భీమా పథకం)",
        "shortDescription": "ఆంధ్రప్రదేశ్‌లోని అర్హులైన కుటుంబాలకు నెట్‌వర్క్ ఆసుపత్రులలో నగదు రహిత శస్త్రచికిత్స మరియు వైద్య చికిత్స భరోసా.",
        "benefits": [
          "ఎంప్యానెల్ ఆసుపత్రులలో ప్రధాన శస్త్రచికిత్సలు మరియు వైద్య చికిత్సలకు నగదు రహిత కవరేజ్",
          "గుండె, క్యాన్సర్, కిడ్నీ మరియు ఇతర క్లిష్ట వ్యాధుల చికిత్సలకు రక్షణ",
          "ప్రస్తుత కవరేజ్ పరిమితులు మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ಡಾ. ಎನ್‌ಟಿಆರ್ ವೈದ್ಯ ಸೇವಾ ಆರೋಗ್ಯ ಯೋಜನೆ (Dr. NTR Vaidya Seva - AP)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಭದ್ರತೆ.",
        "benefits": [
          "ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ ಸೌಲಭ್ಯ",
          "ಪ್ರಸ್ತುತ ಕವರೇಜ್ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "डॉ. एनटीआर वैद्य सेवा स्वास्थ्य योजना (Dr. NTR Vaidya Seva - AP)",
        "shortDescription": "आंध्र प्रदेश के पात्र परिवारों के लिए सूचीबद्ध अस्पतालों में कैशलेस चिकित्सा व सर्जरी बीमा।",
        "benefits": [
          "नेटवर्क अस्पतालों में प्रमुख सर्जरी व गंभीर बीमारियों का कैशलेस उपचार",
          "वर्तमान कवरेज सीमा व शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Resident family of Andhra Pradesh"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Eligible Rice Card / health card family"
      }
    ]
  },
  {
    "_id": "ap-008",
    "id": "ap-008",
    "slug": "ap-008-ntr-housing-gruha-nirmana",
    "title": "NTR Housing / AP Pedalandariki Illu (ఎన్టీఆర్ గృహ నిర్మాణ పథకం)",
    "shortDescription": "Rural and urban pucca house construction subsidy and house-site housing support for houseless families in Andhra Pradesh.",
    "category": "housing",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Financial subsidy for constructing an all-weather pucca house in convergence with PMAY",
      "Phased construction payments linked to foundation, lintel, and roof stages",
      "See the official AP Housing Corporation portal for current unit assistance and conditions."
    ],
    "documentsRequired": [
      "Aadhaar card of household applicant",
      "Andhra Pradesh Rice Card & houseless declaration",
      "House-site patta / land possession document",
      "Bank account passbook"
    ],
    "applyUrl": "https://housing.ap.gov.in/",
    "sourceUrl": "https://ap.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "ఎన్టీఆర్ గృహ నిర్మాణ పథకం (పేదలందరికీ ఇల్లు - AP)",
        "shortDescription": "ఆంధ్రప్రదేశ్‌లోని ఇల్లు లేని పేద కుటుంబాలకు పక్కా ఇంటి నిర్మాణం కోసం రాష్ట్ర మరియు PMAY ఆర్థిక సబ్సిడీ.",
        "benefits": [
          "దశలవారీగా ఇంటి నిర్మాణానికి నేరుగా బ్యాంక్ ఖాతాలోకి ఆర్థిక సబ్సిడీ",
          "గ్రామీణ మరియు పట్టణ నిరుపేద కుటుంబాలకు పక్కా గృహ నిర్మాణ సహాయం",
          "ప్రస్తుత మొత్తం మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ಎನ್‌ಟಿಆರ್ ಗೃಹ ನಿರ್ಮಾಣ ಯೋಜನೆ (AP Housing Scheme)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ ವಸತಿ ರಹಿತ ಕುಟುಂಬಗಳಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಾಣಕ್ಕಾಗಿ ಆರ್ಥಿಕ ಸಹಾಯಧನ.",
        "benefits": [
          "ಮನೆ ನಿರ್ಮಾಣದ ವಿವಿಧ ಹಂತಗಳಲ್ಲಿ ಸಬ್ಸಿಡಿ ನೆರವು",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "एनटीआर आवास योजना (AP Housing - सभी को घर)",
        "shortDescription": "आंध्र प्रदेश के आवासहीन परिवारों को पक्के मकान निर्माण के लिए वित्तीय सब्सिडी।",
        "benefits": [
          "निर्माण के चरणों के अनुसार सीधे बैंक खाते में आवास अनुदान",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पोर्टल देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Resident of Andhra Pradesh"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "EWS / LIG / BPL houseless family"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm house-site patta / beneficiary survey at Sachivalayam"
      }
    ]
  },
  {
    "_id": "ap-009",
    "id": "ap-009",
    "slug": "ap-009-apssdc-skill-employment-training",
    "title": "APSSDC Skill & Youth Employment Program (నైపుణ్యం & యువ ఉపాధి)",
    "shortDescription": "Free industry-aligned vocational skill training, apprenticeship linkage, and placement support for Andhra Pradesh youth.",
    "category": "employment",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Free technical, IT, manufacturing, and healthcare skill courses across AP Skill Hubs",
      "Certification and job fair / industry placement assistance upon completion",
      "See the official APSSDC portal for open training batches and eligibility."
    ],
    "documentsRequired": [
      "Aadhaar card & Andhra Pradesh residence proof",
      "Educational qualification certificates (SSC / Intermediate / ITI / Degree)",
      "Passport-size photograph & mobile number"
    ],
    "applyUrl": "https://www.apssdc.in/",
    "sourceUrl": "https://www.apssdc.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "APSSDC నైపుణ్యాభివృద్ధి మరియు యువ ఉపాధి శిక్షణ",
        "shortDescription": "ఆంధ్రప్రదేశ్ యువతకు ఉచిత వృత్తి నైపుణ్య శిక్షణ, సర్టిఫికేషన్ మరియు పరిశ్రమలలో ఉద్యోగ కల్పన సహాయం.",
        "benefits": [
          "స్కిల్ హబ్స్ ద్వారా IT, తయారీ మరియు సేవా రంగాలలో ఉచిత నైపుణ్య శిక్షణ",
          "శిక్షణ పూర్తి చేసిన వారికి ఉద్యోగ మేళాలు మరియు ప్లేస్‌మెంట్ సహాయం",
          "ప్రస్తుత బ్యాచ్‌లు మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "APSSDC ಕೌಶಲ್ಯ ತರಬೇತಿ ಮತ್ತು ಯುವ ಉದ್ಯೋಗ ಯೋಜನೆ (AP)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ ಯುವಜನರಿಗೆ ಉಚಿತ ಉದ್ಯೋಗ ಆಧಾರಿತ ಕೌಶಲ್ಯ ತರಬೇತಿ ಮತ್ತು ಉದ್ಯೋಗ ನೆರವು.",
        "benefits": [
          "ಉಚಿತ ವೃತ್ತಿಪರ ತರಬೇತಿ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ",
          "ಪ್ರಸ್ತುತ ಕೋರ್ಸ್‌ಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "APSSDC कौशल विकास एवं युवा रोजगार कार्यक्रम (AP)",
        "shortDescription": "आंध्र प्रदेश के युवाओं को निशुल्क व्यावसायिक कौशल प्रशिक्षण और रोजगार प्लेसमेंट सहायता।",
        "benefits": [
          "स्किल हब पर निशुल्क उद्योग-उन्मुख प्रशिक्षण व प्रमाणन",
          "वर्तमान बैच व पात्रता के लिए आधिकारिक पोर्टल देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Youth resident of Andhra Pradesh"
      },
      {
        "field": "age",
        "op": "gte",
        "value": 18,
        "required": true,
        "label": "Minimum age 18"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 35,
        "required": true,
        "label": "Youth age up to 35"
      }
    ]
  },
  {
    "_id": "ap-010",
    "id": "ap-010",
    "slug": "ap-010-ntr-bharosa-divyangula-disability-pension",
    "title": "NTR Bharosa Divyangula Pension (దివ్యాంగుల భరోసా పెన్షన్)",
    "shortDescription": "Monthly financial support pension for persons with certified benchmark disabilities holding a valid SADAREM certificate in Andhra Pradesh.",
    "category": "healthcare",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Monthly disability welfare pension disbursed directly for certified PwD beneficiaries",
      "Higher tiered assistance for multi-disability and severe disability categories",
      "See the official page for current pension slabs and SADAREM rules."
    ],
    "documentsRequired": [
      "Valid SADAREM disability certificate (40% or above benchmark disability)",
      "Aadhaar card & Andhra Pradesh Rice Card",
      "Bank passbook or pension verification receipt"
    ],
    "applyUrl": "https://sspensions.ap.gov.in/",
    "sourceUrl": "https://gramawardsachivalayam.ap.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "ఎన్టీఆర్ భరోసా దివ్యాంగుల పెన్షన్ పథకం (SADAREM)",
        "shortDescription": "ఆంధ్రప్రదేశ్‌లో సదరం (SADAREM) సర్టిఫికేట్ ఉన్న దివ్యాంగులకు నెలవారీ ఆర్థిక భరోసా పెన్షన్.",
        "benefits": [
          "అర్హులైన దివ్యాంగులకు ప్రతి నెలా ప్రత్యేక పెన్షన్ సహాయం",
          "తీవ్రమైన వైకల్యం ఉన్నవారికి అదనపు పెన్షన్ శ్రేణి",
          "ప్రస్తుత మొత్తం మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ಎನ್‌ಟಿಆರ್ ಭರೋಸಾ ದಿವ್ಯಾಂಗ ಪಿಂಚಣಿ ಯೋಜನೆ (AP)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ SADAREM ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರುವ ವಿಶೇಷ ಚೇತನರಿಗೆ ಮಾಸಿಕ ಆರ್ಥಿಕ ನೆರವು.",
        "benefits": [
          "ಅರ್ಹ ದಿವ್ಯಾಂಗರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ ಸೌಲಭ್ಯ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "एनटीआर भरोसा दिव्यांगजन पेंशन योजना (AP)",
        "shortDescription": "आंध्र प्रदेश के SADAREM प्रमाणित दिव्यांगजनों के लिए मासिक सामाजिक सुरक्षा पेंशन।",
        "benefits": [
          "पात्र दिव्यांगजनों को प्रतिमाह पेंशन सहायता",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Resident of Andhra Pradesh"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "disabled"
        ],
        "required": true,
        "label": "Person with certified disability"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle"
        ],
        "required": true,
        "label": "Eligible household income"
      }
    ]
  },
  {
    "_id": "ap-011",
    "id": "ap-011",
    "slug": "ap-011-matsyakara-bharosa-fishermen-relief",
    "title": "Matsyakara Bharosa Fishermen Relief (మత్స్యకార భరోసా పథకం)",
    "shortDescription": "Annual financial livelihood relief for marine fisherman families in coastal Andhra Pradesh during the annual sea-fishing ban period.",
    "category": "agriculture",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Annual seasonal ban livelihood compensation credited to eligible fishermen families",
      "Supports coastal fishing households during the no-fishing conservation months",
      "See the official page for current relief amounts and vessel registration conditions."
    ],
    "documentsRequired": [
      "Fisherman biometric ID & boat/vessel registration certificate",
      "Aadhaar card & Andhra Pradesh coastal district residence proof",
      "Aadhaar-linked bank account passbook"
    ],
    "applyUrl": "https://gramawardsachivalayam.ap.gov.in/",
    "sourceUrl": "https://fisheries.ap.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "మత్స్యకార భరోసా (మత్స్యకారుల జీవనోపాధి సహాయం - AP)",
        "shortDescription": "ఆంధ్రప్రదేశ్ తీర ప్రాంత మత్స్యకార కుటుంబాలకు వేట నిషేధ కాలంలో వార్షిక జీవనోపాధి ఆర్థిక సహాయం.",
        "benefits": [
          "వేట నిషేధ సమయంలో మత్స్యకార కుటుంబాలకు వార్షిక ఆర్థిక భరోసా (DBT)",
          "తీర ప్రాంత మత్స్యకారుల ఆదాయ భద్రతకు రాష్ట్ర ప్రభుత్వ అండ",
          "ప్రస్తుత మొత్తం మరియు షరతుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ಮತ್ಸ್ಯಕಾರ ಭರೋಸಾ ಮೀನುಗಾರರ ನೆರವು ಯೋಜನೆ (AP)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ ಕರಾವಳಿ ಮೀನುಗಾರ ಕುಟುಂಬಗಳಿಗೆ ಮೀನುಗಾರಿಕೆ ನಿಷೇಧ ಅವಧಿಯಲ್ಲಿ ವಾರ್ಷಿಕ ಜೀವನೋಪಾಯ ನೆರವು.",
        "benefits": [
          "ಮೀನುಗಾರಿಕೆ ನಿಷೇಧ ಅವಧಿಯಲ್ಲಿ ವಾರ್ಷಿಕ ಆರ್ಥಿಕ ಪರಿಹಾರ",
          "ಪ್ರಸ್ತುತ ಮೊತ್ತ ಮತ್ತು ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "मत्स्यकारा भरोसा मछुआरा सहायता योजना (AP)",
        "shortDescription": "तटीय आंध्र प्रदेश के मछुआरा परिवारों को मत्स्य आखेट प्रतिबंध अवधि के दौरान वार्षिक आजीविका सहायता।",
        "benefits": [
          "मछली पकड़ने के प्रतिबंध काल में वार्षिक आर्थिक सहायता (DBT)",
          "वर्तमान राशि और शर्तों के लिए आधिकारिक पृष्ठ देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Resident of coastal Andhra Pradesh"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "farmer",
          "general"
        ],
        "required": true,
        "label": "Registered marine fisherman / allied primary producer"
      },
      {
        "field": "officialConfirmation",
        "op": "eq",
        "value": "confirmed",
        "required": false,
        "label": "Confirm Fisheries Department biometric registration"
      }
    ]
  },
  {
    "_id": "ap-012",
    "id": "ap-012",
    "slug": "ap-012-ambedkar-overseas-vidya-nidhi",
    "title": "Ambedkar Overseas Vidya Nidhi (అంబేద్కర్ విదేశీ విద్యా నిధి)",
    "shortDescription": "Overseas higher education scholarship supporting eligible SC, ST, BC, EBC, Kapu, and Minority students from Andhra Pradesh for master’s and PhD study abroad.",
    "category": "education",
    "level": "state",
    "state": "Andhra Pradesh",
    "benefits": [
      "Tuition and living financial assistance for eligible students admitted to top global universities",
      "Covers postgraduate and doctoral courses across approved international institutions",
      "See the official Jnanabhumi Overseas portal for current university rankings and grant caps."
    ],
    "documentsRequired": [
      "Unconditional admission offer letter from an eligible foreign university",
      "Valid Indian passport & visa / TOEFL / IELTS / GRE / GMAT scorecard",
      "AP caste, income & nativity certificates",
      "Undergraduate marks memos & Aadhaar card"
    ],
    "applyUrl": "https://jnanabhumi.ap.gov.in/",
    "sourceUrl": "https://jnanabhumi.ap.gov.in/",
    "isActive": true,
    "verified": false,
    "lastVerified": null,
    "isSample": false,
    "translations": {
      "te": {
        "title": "డా. బి.ఆర్. అంబేద్కర్ విదేశీ విద్యా నిధి స్కాలర్‌షిప్",
        "shortDescription": "ఆంధ్రప్రదేశ్‌కు చెందిన అర్హులైన SC, ST, BC, EBC, కాపు మరియు మైనారిటీ విద్యార్థులకు విదేశీ ఉన్నత విద్య స్కాలర్‌షిప్.",
        "benefits": [
          "ప్రపంచంలోని ప్రముఖ విశ్వవిద్యాలయాల్లో పోస్ట్‌గ్రాడ్యుయేట్ మరియు పీహెచ్‌డీ చదువులకు ఆర్థిక సహాయం",
          "జ్ఞానభూమి పోర్టల్ ద్వారా పారదర్శక ఎంపిక మరియు విడతలవారీ గ్రాంట్",
          "ప్రస్తుత అర్హతలు మరియు గరిష్ట పరిమితుల కోసం అధికారిక పేజీని చూడండి."
        ]
      },
      "kn": {
        "title": "ಅಂಬೇಡ್ಕರ್ ವಿದೇಶಿ ವಿದ್ಯಾ ನಿಧಿ ವಿದ್ಯಾರ್ಥಿವೇತನ (AP)",
        "shortDescription": "ಆಂಧ್ರಪ್ರದೇಶದ ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದೇಶಿ ಉನ್ನತ ಶಿಕ್ಷಣ ಮತ್ತು ಪಿಎಚ್‌ಡಿ ಅಧ್ಯಯನಕ್ಕಾಗಿ ವಿದ್ಯಾರ್ಥಿವೇತನ.",
        "benefits": [
          "ಮಾನ್ಯತೆ ಪಡೆದ ವಿದೇಶಿ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಲ್ಲಿ ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕೆ ಆರ್ಥಿಕ ಅನುದಾನ",
          "ಪ್ರಸ್ತುತ ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪುಟವನ್ನು ನೋಡಿ."
        ]
      },
      "hi": {
        "title": "अंबेडकर विदेश विद्या निधि छात्रवृत्ति (AP)",
        "shortDescription": "आंध्र प्रदेश के पात्र छात्रों को विदेश में स्नातकोत्तर और पीएचडी अध्ययन के लिए छात्रवृत्ति सहायता।",
        "benefits": [
          "शीर्ष विदेशी विश्वविद्यालयों में उच्च शिक्षा के लिए वित्तीय अनुदान",
          "वर्तमान शर्तों व विश्वविद्यालय सूची के लिए आधिकारिक पोर्टल देखें।"
        ]
      }
    },
    "rules": [
      {
        "field": "state",
        "op": "in",
        "value": [
          "Andhra Pradesh",
          "All"
        ],
        "required": true,
        "label": "Native / domicile student of Andhra Pradesh"
      },
      {
        "field": "category",
        "op": "includesAny",
        "value": [
          "student"
        ],
        "required": true,
        "label": "Eligible postgraduate/doctoral student"
      },
      {
        "field": "incomeRange",
        "op": "in",
        "value": [
          "low",
          "lower_middle",
          "middle"
        ],
        "required": true,
        "label": "Family within overseas scholarship income cap"
      },
      {
        "field": "age",
        "op": "lte",
        "value": 35,
        "required": true,
        "label": "Applicant age up to 35"
      }
    ]
  }
];
