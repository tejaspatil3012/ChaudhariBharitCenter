import menuData from './menuData.json';

export const SITE_URL = 'https://chaudharibharitcenter.vercel.app';
export const LAST_MODIFIED_DATE = '2026-12-12';

export const BUSINESS_INFO = {
  name: 'Chaudhari Bharit Center',
  alternateName: 'चौधरी भरीत सेंटर',
  url: `${SITE_URL}/`,
  ogImage: `${SITE_URL}/images/og-preview.jpg`,
  phones: ['+919403576310', '+919545331352'],
  instagramProfileUrl: 'https://www.instagram.com/chaudhari_bharit_center',
  instagramLinkUrl: 'https://www.instagram.com/chaudhari_bharit_center?mdxt=a3kzN3NtZ2l5anFj',
  googleMapsUrl:
    'https://www.google.com/maps/place/Chaudhari+bharit+center/@21.2080841,75.5762519,17z/data=!3m1!4b1!4m6!4m5!1s0x3bd903005866f0f7:0x8b03bd3e0b826e65!8m2!3d21.2080841!4d75.5762519!16s%2Fg%2F11yylmwbnt',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?cid=10017058070380834405&z=17&ie=UTF8&iwloc=&output=embed',
  geo: {
    latitude: 21.2080841,
    longitude: 75.5762519
  },
  address: {
    streetAddress: 'Opposite Radhakrishna Traders, Yawal Chopda Road',
    addressLocality: 'Kingaon',
    addressRegion: 'Maharashtra',
    addressSubregion: 'Taluka Yawal, District Jalgaon',
    addressCountry: 'IN'
  }
};

export const ROUTES = {
  '/': {
    path: '/',
    canonical: `${SITE_URL}/`,
    label: { mr: 'मुख्यपृष्ठ', en: 'Home' },
    title: {
      mr: 'Chaudhari Bharit Center Kingaon | खान्देशी भरीत भाकरी थाली, यावल',
      en: 'Chaudhari Bharit Center Kingaon | Khandeshi Bharit & Bhakri'
    },
    description: {
      mr: 'चौधरी भरीत सेंटर, किनगाव (ता. यावल, जि. जळगाव) येथे अस्सल खान्देशी चुलीवरचे भरीत, भाकरी, पुरी आणि पार्सल सुविधा उपलब्ध.',
      en: 'Enjoy authentic Khandeshi Bharit, Bhakri and Puri at Chaudhari Bharit Center, Kingaon, Maharashtra. Explore our menu and parcel facilities.'
    },
    includeFaqSchema: true
  },
  '/menu': {
    path: '/menu',
    canonical: `${SITE_URL}/menu`,
    label: { mr: 'आमचा मेनू', en: 'Menu' },
    title: {
      mr: 'मेनू व दरपत्रक | चौधरी भरीत सेंटर, किनगाव',
      en: 'Menu & Prices | Chaudhari Bharit Center Kingaon'
    },
    description: {
      mr: 'चौधरी भरीत सेंटरचे संपूर्ण दरपत्रक: भरीत भाकरी थाली (₹१५०), भरीत पुरी थाली (₹१७०), वजनावर भरीत पार्सल, ताकाची व कोकम कढी, शेव भाजी.',
      en: 'Explore the complete menu and prices at Chaudhari Bharit Center Kingaon: Bharit Bhakri Thali (₹150), Bharit Puri Thali (₹170), bharit by weight, kadhi and shev bhaji.'
    },
    includeFaqSchema: false
  },
  '/about': {
    path: '/about',
    canonical: `${SITE_URL}/about`,
    label: { mr: 'आमच्याबद्दल', en: 'About Us' },
    title: {
      mr: 'आमच्याबद्दल | चौधरी भरीत सेंटर, किनगाव',
      en: 'About Us | Chaudhari Bharit Center Kingaon'
    },
    description: {
      mr: 'किनगाव, ता. यावल येथील चौधरी भरीत सेंटरची पारंपरिक खान्देशी पाककला, १००% शुद्ध शाकाहारी घरगुती पद्धत आणि पार्सल सुविधेबद्दल माहिती.',
      en: 'Learn about Chaudhari Bharit Center in Kingaon, Jalgaon—our traditional Khandeshi woodfire cooking, 100% pure vegetarian homemade standards and parcel service.'
    },
    includeFaqSchema: false
  },
  '/khandeshi-bharit': {
    path: '/khandeshi-bharit',
    canonical: `${SITE_URL}/khandeshi-bharit`,
    label: { mr: 'खान्देशी भरीत माहिती', en: 'Khandeshi Bharit Guide' },
    title: {
      mr: 'खान्देशी भरीत म्हणजे काय? | कळण्याची भाकरी आणि खाद्यसंस्कृती',
      en: 'What is Khandeshi Bharit? | Traditional Food Culture Guide'
    },
    description: {
      mr: 'खान्देशी वांग्याचे भरीत, कळण्याची भाकरी, पुरी आणि पारंपरिक खान्देशी खाद्यसंस्कृतीची संपूर्ण माहिती वाचा.',
      en: 'Learn what Khandeshi Bharit is, how woodfire roasting creates its smoky flavour, and the difference between Bharit Bhakri Thali and Bharit Puri Thali.'
    },
    includeFaqSchema: false
  },
  '/gallery': {
    path: '/gallery',
    canonical: `${SITE_URL}/gallery`,
    label: { mr: 'फोटो गॅलरी', en: 'Gallery' },
    title: {
      mr: 'फोटो व व्हिडिओ गॅलरी | चौधरी भरीत सेंटर, किनगाव',
      en: 'Photo & Video Gallery | Chaudhari Bharit Center Kingaon'
    },
    description: {
      mr: 'चौधरी भरीत सेंटर, किनगाव येथील प्रत्यक्ष रेस्टॉरंटचे फोटो, चुलीवर वांगी भाजण्याचे व्हिडिओ आणि अधिकृत मेनू कार्ड पहा.',
      en: 'View real photographs of Chaudhari Bharit Center in Kingaon, woodfire brinjal roasting videos, and our official menu card.'
    },
    includeFaqSchema: false
  },
  '/reviews': {
    path: '/reviews',
    canonical: `${SITE_URL}/reviews`,
    label: { mr: 'ग्राहक अभिप्राय', en: 'Customer Reviews' },
    title: {
      mr: 'ग्राहक अभिप्राय व अनुभव | चौधरी भरीत सेंटर, किनगाव',
      en: 'Customer Reviews & Feedback | Chaudhari Bharit Center Kingaon'
    },
    description: {
      mr: 'चौधरी भरीत सेंटर, किनगाव येथे भेट दिलेल्या ग्राहकांचे प्रत्यक्ष अभिप्राय, व्हिडिओ प्रतिक्रिया आणि अभिप्राय नोंदवण्याची सुविधा.',
      en: 'Read genuine guest feedback and watch dining experience videos from visitors at Chaudhari Bharit Center, Kingaon.'
    },
    includeFaqSchema: false
  },
  '/faq': {
    path: '/faq',
    canonical: `${SITE_URL}/faq`,
    label: { mr: 'नेहमी विचारले जाणारे प्रश्न', en: 'FAQ' },
    title: {
      mr: 'नेहमी विचारले जाणारे प्रश्न (FAQ) | चौधरी भरीत सेंटर, किनगाव',
      en: 'Frequently Asked Questions (FAQ) | Chaudhari Bharit Center Kingaon'
    },
    description: {
      mr: 'चौधरी भरीत सेंटर किनगाव बद्दलचे सर्व प्रश्न: पत्ता, वेळ, थालीचे दर, पार्सल सुविधा, खान्देशी भरीत माहिती आणि संपर्क क्रमांक.',
      en: 'Find clear answers about Chaudhari Bharit Center in Kingaon: location, menu prices, Bharit Bhakri Thali, parcel service and contact numbers.'
    },
    includeFaqSchema: true
  },
  '/contact': {
    path: '/contact',
    canonical: `${SITE_URL}/contact`,
    label: { mr: 'संपर्क', en: 'Contact' },
    title: {
      mr: 'संपर्क, वेळ व पत्ता | चौधरी भरीत सेंटर, किनगाव',
      en: 'Contact, Timings & Directions | Chaudhari Bharit Center Kingaon'
    },
    description: {
      mr: 'राधाकृष्ण ट्रेडर्स समोर, यावल चोपडा रोड, किनगाव ता. यावल जि. जळगाव येथे चौधरी भरीत सेंटरला भेट द्या. दररोज सकाळी १० ते रात्री १० खुले.',
      en: 'Visit Chaudhari Bharit Center opposite Radhakrishna Traders, Yawal Chopda Road, Kingaon, Jalgaon. Open daily 10:00 AM to 10:00 PM.'
    },
    includeFaqSchema: false
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    canonical: `${SITE_URL}/privacy-policy`,
    label: { mr: 'गोपनीयता धोरण', en: 'Privacy Policy' },
    title: {
      mr: 'गोपनीयता आणि अभिप्राय धोरण | चौधरी भरीत सेंटर',
      en: 'Privacy & Feedback Policy | Chaudhari Bharit Center'
    },
    description: {
      mr: 'चौधरी भरीत सेंटरच्या वेबसाइटवर ग्राहकांचे अभिप्राय, बाह्य लिंक्स आणि माहितीच्या गोपनीयतेबाबतचे धोरण.',
      en: 'Read how Chaudhari Bharit Center handles voluntary customer feedback submissions and website privacy.'
    },
    includeFaqSchema: false
  }
};

export const normalizePath = (pathname) => {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return ROUTES[cleaned] ? cleaned : '/';
};

export const FAQ_ITEMS = [
  {
    id: 'faq-what-is-center',
    question: {
      mr: 'चौधरी भरीत सेंटर काय आहे?',
      en: 'What is Chaudhari Bharit Center?'
    },
    answer: {
      mr: 'चौधरी भरीत सेंटर हे किनगाव (ता. यावल, जि. जळगाव, महाराष्ट्र) येथील १००% शुद्ध शाकाहारी स्थानिक खाद्य केंद्र आहे. येथे चुलीवर भाजलेले अस्सल खान्देशी वांग्याचे भरीत, कळण्याची भाकरी, खमंग पुरी, ताकाची व कोकम कढी आणि पार्सल सुविधा उपलब्ध आहे.',
      en: 'Chaudhari Bharit Center is a 100% pure vegetarian local food destination in Kingaon, Taluka Yawal, District Jalgaon, Maharashtra, serving traditional Khandeshi Bharit, Bhakri, and Puri with dine-in and parcel facilities.'
    }
  },
  {
    id: 'faq-what-is-khandeshi-bharit',
    question: {
      mr: 'खान्देशी भरीत म्हणजे काय?',
      en: 'What is Khandeshi Bharit?'
    },
    answer: {
      mr: 'खान्देशी भरीत म्हणजे जळगाव आणि खानदेश भागातील पारंपरिक वांग्याचे भरीत, जे थेट धगधगत्या चुलीवर भाजलेल्या ताज्या वांग्यांपासून तयार केले जाते. त्यामध्ये हिरव्या मिरच्या, लसूण, कोथिंबीर, पातीचा कांदा आणि भाजलेले शेंगदाणे घालून खमंग चव आणली जाते.',
      en: 'Khandeshi Bharit is a traditional regional brinjal dish from the Khandesh region of Maharashtra prepared by roasting fresh eggplants directly over live woodfire coals, mashed and tempered with green chillies, garlic, spring onions, coriander, and roasted peanuts.'
    }
  },
  {
    id: 'faq-difference-thalis',
    question: {
      mr: 'भरीत भाकरी थाली आणि भरीत पुरी थालीमध्ये काय फरक आहे?',
      en: 'What is the difference between Bharit Bhakri Thali and Bharit Puri Thali?'
    },
    answer: {
      mr: 'भरीत भाकरी थालीमध्ये चुलीवरच्या भरीतासोबत पारंपरिक कळण्याची भाकरी वाढली जाते, तर भरीत पुरी थालीमध्ये भरीतासोबत गरमागरम खुसखुशीत पुरी दिली जाते. दोन्ही थाली अनलिमिटेड असून त्यासोबत कढी, ठेचा आणि तोंडी लावणं मिळते.',
      en: 'Bharit Bhakri Thali pairs woodfire-roasted bharit with traditional kalna bhakri, while Bharit Puri Thali serves bharit with crispy hot puris. Both thalis are unlimited and include kadhi, thecha, and traditional sides.'
    }
  },
  {
    id: 'faq-parcel-service',
    question: {
      mr: 'येथे पार्सल सुविधा उपलब्ध आहे का?',
      en: 'Is parcel service available?'
    },
    answer: {
      mr: 'होय, चौधरी भरीत सेंटरमध्ये संपूर्ण पार्सल (टेकअवे) सुविधा उपलब्ध आहे. ग्राहक २५० ग्रॅम, ५०० ग्रॅम आणि १ किलो पॅकिंगमध्ये ताजे भरीत, तसेच ५०० मिली ताकाची कढी, कोकम कढी, भाकरी, पुरी आणि शेव भाजी पार्सल घेऊ शकतात.',
      en: 'Yes, parcel and takeaway service is available at Chaudhari Bharit Center. Customers can pack fresh woodfire-roasted bharit in 250 g, 500 g, and 1 kg portions, along with 500 ml Buttermilk or Kokum Kadhi, bhakri, puri, and shev bhaji.'
    }
  },
  {
    id: 'faq-traditional-food',
    question: {
      mr: 'रेस्टॉरंटमध्ये कोणते पारंपरिक पदार्थ मिळतात?',
      en: 'What traditional food does the restaurant serve?'
    },
    answer: {
      mr: 'चौधरी भरीत सेंटर अस्सल खान्देशी आणि महाराष्ट्रीयन पारंपरिक शाकाहारी पदार्थ देते. यामध्ये चुलीवरचे वांग्याचे भरीत, कळण्याची भाकरी, कळण्याची पुरी, झणझणीत शेव भाजी, गावरान ताकाची कढी, कोकम कढी, राईस प्लेट आणि घरगुती गव्हाची पोळी यांचा समावेश आहे.',
      en: 'The restaurant serves authentic Khandeshi and Maharashtrian pure vegetarian dishes including woodfire Baingan Bharit, Kalnyachi Bhakri, Kalnyachi Puri, Khandeshi Shev Bhaji, spiced Buttermilk Kadhi, Kokum Kadhi, Rice Plate, and homemade wheat chapati.'
    }
  },
  {
    id: 'faq-pure-veg-fresh',
    question: {
      mr: 'येथील सर्व पदार्थ १००% शुद्ध शाकाहारी आणि ताजे असतात का?',
      en: 'Is all food 100% pure vegetarian and freshly prepared?'
    },
    answer: {
      mr: 'होय, चौधरी भरीत सेंटर हे १००% शुद्ध शाकाहारी केंद्र आहे. सर्व पदार्थ पारंपरिक घरगुती पद्धतीने आणि ताज्या घटकांपासून दररोज चुलीवर तयार केले जातात.',
      en: 'Yes, Chaudhari Bharit Center is 100% pure vegetarian. All dishes are prepared fresh daily using traditional homemade recipes and woodfire cooking methods.'
    }
  }
];

export const buildMenuSchema = () => {
  const categoryMap = {};
  menuData.categories
    .filter((c) => c.id !== 'all')
    .forEach((cat) => {
      categoryMap[cat.id] = {
        '@type': 'MenuSection',
        name: cat.name.en,
        description: cat.subtitle?.en,
        hasMenuItem: []
      };
    });

  menuData.items.forEach((item) => {
    const section = categoryMap[item.category];
    if (!section) return;

    if (item.variants && item.variants.length > 0) {
      item.variants.forEach((variant) => {
        section.hasMenuItem.push({
          '@type': 'MenuItem',
          name: `${item.name.en} (${variant.label.en})`,
          description: item.description?.en,
          suitableForDiet: 'https://schema.org/VegetarianDiet',
          offers: {
            '@type': 'Offer',
            price: String(variant.price),
            priceCurrency: 'INR'
          }
        });
      });
    } else {
      section.hasMenuItem.push({
        '@type': 'MenuItem',
        name: item.name.en,
        description: item.description?.en,
        suitableForDiet: 'https://schema.org/VegetarianDiet',
        offers: {
          '@type': 'Offer',
          price: String(item.price),
          priceCurrency: 'INR'
        }
      });
    }
  });

  return {
    '@type': 'Menu',
    '@id': `${SITE_URL}/menu#menu`,
    name: 'Chaudhari Bharit Center Menu',
    url: `${SITE_URL}/menu`,
    inLanguage: ['mr', 'en'],
    hasMenuSection: Object.values(categoryMap)
  };
};

export const buildJsonLdGraph = (rawPath = '/', language = 'mr') => {
  const path = normalizePath(rawPath);
  const routeMeta = ROUTES[path] || ROUTES['/'];
  const lang = language === 'en' ? 'en' : 'mr';

  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: BUSINESS_INFO.name,
      alternateName: BUSINESS_INFO.alternateName,
      url: BUSINESS_INFO.url,
      inLanguage: ['mr', 'en'],
      publisher: { '@id': `${SITE_URL}/#restaurant` }
    },
    {
      '@type': 'Restaurant',
      '@id': `${SITE_URL}/#restaurant`,
      name: BUSINESS_INFO.name,
      alternateName: BUSINESS_INFO.alternateName,
      url: BUSINESS_INFO.url,
      image: [BUSINESS_INFO.ogImage, `${SITE_URL}/images/bharit.webp`],
      description:
        'Authentic Khandeshi and traditional Maharashtrian pure vegetarian restaurant in Kingaon, Jalgaon specializing in woodfire roasted Baingan Bharit, Bhakri, Puri, Kadhi, and Shev Bhaji with parcel facilities.',
      telephone: BUSINESS_INFO.phones,
      address: {
        '@type': 'PostalAddress',
        ...BUSINESS_INFO.address
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: BUSINESS_INFO.geo.latitude,
        longitude: BUSINESS_INFO.geo.longitude
      },
      hasMap: BUSINESS_INFO.googleMapsUrl,
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday'
          ],
          opens: '10:00',
          closes: '22:00'
        }
      ],
      servesCuisine: ['Khandeshi', 'Maharashtrian', 'Vegetarian'],
      priceRange: '₹10 - ₹250',
      currenciesAccepted: 'INR',
      paymentAccepted: 'Cash, UPI',
      sameAs: [BUSINESS_INFO.instagramProfileUrl],
      hasMenu: buildMenuSchema(),
      publicAccess: true,
      smokingAllowed: false,
      amenityFeature: [
        {
          '@type': 'LocationFeatureSpecification',
          name: 'Takeaway / Parcel Facility Available',
          value: true
        },
        {
          '@type': 'LocationFeatureSpecification',
          name: 'Pure Vegetarian',
          value: true
        }
      ]
    },
    {
      '@type': 'WebPage',
      '@id': `${routeMeta.canonical}#webpage`,
      url: routeMeta.canonical,
      name: routeMeta.title[lang],
      description: routeMeta.description[lang],
      inLanguage: lang,
      dateModified: LAST_MODIFIED_DATE,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#restaurant` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '#hero-heading',
          '.hero-description',
          '.about-paragraph',
          '.faq-answer'
        ]
      }
    }
  ];

  if (path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${routeMeta.canonical}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: ROUTES['/'].label[lang],
          item: `${SITE_URL}/`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: routeMeta.label[lang],
          item: routeMeta.canonical
        }
      ]
    });
  }

  if (routeMeta.includeFaqSchema) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${routeMeta.canonical}#faq`,
      inLanguage: lang,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question[lang],
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer[lang]
        }
      }))
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
};
