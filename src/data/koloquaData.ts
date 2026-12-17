import {
  FeaturedArticle,
  KoloquaCategory,
  KoloquaEntry,
  TrendingItem,
  WordGame,
} from '../types/dictionary';
import item13Img from '../assets/images/liberian_item13_feast_1797463733057.jpg';
import pepperJarImg from '../assets/images/liberian_pepper_jar_1797463733380.jpg';
import waterPiakoImg from '../assets/images/liberian_rainy_season_1797463732664.jpg';
import streetHustleImg from '../assets/images/monrovia_street_hustle_1797463732623.jpg';

export const KOLOQUA_CATEGORIES: KoloquaCategory[] = [
  'word',
  'phrase',
  'expression',
  'slang',
  'proverb',
  'idiom',
];

export const LIBERIAN_COUNTIES: string[] = [
  'Nationwide',
  'Montserrado',
  'Bong county',
  'Maryland',
  'Nimba',
  'Grand Bassa',
  'Margibi',
  'Lofa',
  'Grand Gedeh',
  'Sinoe',
  'Grand Cape Mount',
  'Bomi',
  'Gbarpolu',
  'River Cess',
  'River Gee',
  'Grand Kru',
];

export const PARTS_OF_SPEECH: string[] = [
  'noun',
  'verb',
  'adjective',
  'adverb',
  'phrase',
  'expression',
  'interjection',
];

export const KOLOQUA_ENTRIES: KoloquaEntry[] = [
  {
    id: 'sample-001',
    slug: 'gbelleh',
    word: 'Gbelleh',
    category: 'word',
    part_of_speech: 'noun',
    pronunciation: 'gbeh-leh',
    ipa: '/ɡbɛ.lɛ/',
    alternative_spellings: ['gbeleh', 'gbelle'],
    definition:
      'Trouble, controversy, problem, or chaos. Often used when someone finds themselves in a difficult or dramatic situation.',
    additional_definitions: [
      'A serious dispute or misunderstanding between people that requires settling.',
    ],
    example: 'My brother in big gbelleh now.',
    example_translation: 'My brother is in big trouble right now.',
    region: 'Montserrado',
    cultural_notes:
      'Widely used across Liberia in everyday conversation to describe serious trouble, drama, or a mess you want to avoid.',
    related_words: ['palava', 'wahala', 'katakata'],
    audio: { url: '', duration_seconds: 1.4, file_format: 'audio/webm' },
    tags: ['everyday', 'trouble'],
    contributor: 'KoloMine Team (Verified)',
    status: 'approved',
  },
  {
    id: 'sample-002',
    slug: 'pepper-jar',
    word: 'Pepper jar',
    category: 'phrase',
    part_of_speech: 'noun',
    pronunciation: 'peh-peh jah',
    ipa: '/pɛ.pɛ dʒɑː/',
    alternative_spellings: ['peppeh jar'],
    definition:
      'A common phrase used to refer to the fleshy, muscular back part of the lower leg, between the knee and ankle (calf in standard English).',
    example: 'After that long football match, my whole pepper jar hurting me.',
    example_translation: 'After that long football match, my calf is hurting.',
    region: 'Maryland',
    cultural_notes:
      'One of Liberia’s most vivid anatomical terms, comparing the rounded shape of the calf muscle to a pepper jar.',
    related_words: ['mata-kpoh'],
    audio: null,
    tags: ['anatomy', 'regional'],
    contributor: 'Augustine K. Davis',
    status: 'approved',
  },
  {
    id: 'sample-003',
    slug: 'satoka',
    word: 'Satoka',
    category: 'word',
    part_of_speech: 'noun',
    pronunciation: 'sah-toh-kah',
    ipa: '/sɑ.toʊ.kɑ/',
    alternative_spellings: ['satokah'],
    definition:
      "An expression referring to one's belongings, luggage, load, or possessions. Can also describe burdens or things someone has to carry, physically or figuratively.",
    example: 'Pack your satoka quick, the car leaving!',
    example_translation: 'Pack your belongings quickly, the car is leaving!',
    region: 'Nationwide',
    cultural_notes:
      'Used both for physical travel bags and for emotional or financial responsibilities someone carries.',
    related_words: ['load', 'water-piako'],
    audio: null,
    tags: ['everyday', 'travel'],
    contributor: 'Melvin Wanho Dennis',
    status: 'approved',
  },
  {
    id: 'sample-004',
    slug: 'la-ay',
    word: 'La ay',
    category: 'word',
    part_of_speech: 'expression',
    pronunciation: 'lah ay',
    ipa: '/lɑ eɪ/',
    alternative_spellings: ['da it', 'la it'],
    definition: "That's it; that's the exact point or outcome.",
    example: 'You finish the whole work already? La ay!',
    example_translation: "You finished all the work already? That's it!",
    region: 'Nationwide',
    cultural_notes:
      'A quick conversational closer or affirmation used when someone nails a point or finishes a task.',
    related_words: ['i-freh'],
    audio: null,
    tags: ['everyday', 'conversation'],
    contributor: 'Beatrice',
    status: 'approved',
  },
  {
    id: 'sample-005',
    slug: 'i-freh',
    word: 'I Freh',
    category: 'slang',
    part_of_speech: 'phrase',
    pronunciation: 'ah freh',
    ipa: '/aɪ frɛ/',
    alternative_spellings: ['I fresh', 'A freh'],
    definition: "I'm doing good / fine; everything is cool with me.",
    example: 'How you doing today? — Man, I freh.',
    example_translation: "How are you doing today? — Man, I'm good.",
    region: 'Montserrado',
    cultural_notes:
      'Common casual greeting response, especially among youth and friends in Monrovia.',
    related_words: ['la-ay', 'item-13'],
    audio: null,
    tags: ['greetings', 'slang'],
    contributor: 'David Kolleh',
    status: 'approved',
  },
  {
    id: 'sample-006',
    slug: 'watin-u-wan-teh-me-la-i-na-hear-ye',
    word: 'Watin u wan teh me la I na hear ye',
    category: 'phrase',
    part_of_speech: 'phrase',
    pronunciation: 'wah-tin yoo wahn teh mee lah ah nah heh yeh',
    alternative_spellings: ['Watin you want tell me'],
    definition:
      "What do you want to tell me that I haven't heard already? Used to show skepticism or familiarity with an old excuse.",
    example: 'Save your story—watin u wan teh me la I na hear ye?',
    example_translation:
      "Save your story—what could you possibly tell me that I haven't heard before?",
    region: 'Bong county',
    cultural_notes:
      'A classic rhetorical comeback when someone tries to repeat an excuse or gossip you already know.',
    related_words: ['gbelleh'],
    audio: null,
    tags: ['conversation', 'regional'],
    contributor: 'Etta',
    status: 'approved',
  },
  {
    id: 'sample-007',
    slug: 'water-piako',
    word: 'Water Piako',
    category: 'phrase',
    part_of_speech: 'noun',
    pronunciation: 'wah-tah pee-ah-koh',
    ipa: '/wɔ.tə pi.ɑ.koʊ/',
    alternative_spellings: ['water pyako'],
    definition:
      'A black rubber school shoe known for being water-resistant and shiny, though it gets very hot and uncomfortable in the scorching sun.',
    example: 'Rain coming down heavy, better wear your Water Piako for school.',
    example_translation:
      'It is raining heavily; you had better wear your rubber school shoes.',
    region: 'Nationwide',
    cultural_notes:
      'Well-known everyday item in Liberian school culture, especially during the rainy season.',
    related_words: ['satoka', 'item-13'],
    audio: null,
    tags: ['culture', 'school'],
    contributor: 'Melvin Wanho Dennis',
    status: 'approved',
  },
  {
    id: 'sample-008',
    slug: 'item-13',
    word: 'Item 13',
    category: 'expression',
    part_of_speech: 'noun',
    pronunciation: 'eye-tem ther-teen',
    ipa: '/aɪ.təm θɜːr.tiːn/',
    alternative_spellings: ['Item Thirteen'],
    definition:
      'A popular Liberian expression referring to food or refreshments served at an event, usually near the end of the program—regardless of whether it is actually the 13th item.',
    example: 'Stay around till the program finish, Item 13 about to come out.',
    example_translation:
      'Stick around until the program ends; the food and refreshments are about to be served.',
    region: 'Nationwide',
    cultural_notes:
      'Iconic Liberian event and celebration slang. Even if a printed program only has 8 items, refreshments are humorously called "Item 13."',
    related_words: ['i-freh', 'water-piako'],
    audio: null,
    tags: ['culture', 'food', 'events'],
    contributor: 'Melvin Wanho Dennis',
    status: 'approved',
  },
  {
    id: 'sample-009',
    slug: 'mata-kpoh',
    word: 'Mata / Kpoh',
    category: 'word',
    part_of_speech: 'noun',
    pronunciation: 'mah-tah / kpoh',
    ipa: '/mɑ.tɑ/ · /kpɔ/',
    alternative_spellings: ['Mata', 'Kpoh'],
    definition:
      'The forehead—the upper part of the face between the eyebrows and the hairline.',
    example: 'He wipe the sweat off his mata before talking.',
    example_translation: 'He wiped the sweat off his forehead before speaking.',
    region: 'Nationwide',
    cultural_notes:
      'Used interchangeably across many Liberian communities when referring to the forehead.',
    related_words: ['pepper-jar'],
    audio: null,
    tags: ['anatomy'],
    contributor: 'Melvin Wanho Dennis',
    status: 'approved',
  },
  {
    id: 'sample-010',
    slug: 'scrapper-on-scra',
    word: 'Scrapper on scra',
    category: 'slang',
    part_of_speech: 'noun',
    pronunciation: 'skrah-pah ohn skrah',
    alternative_spellings: ['scrapper on skra'],
    definition:
      "A humorous Liberian slang expression describing someone who is struggling financially and actively hustling to survive (combining 'scrapper', a hustler or broke person, and 'scra', being broke).",
    example: 'Right now the boy just scrapper on scra, but he still pushing.',
    example_translation:
      'Right now he is broke and hustling hard, but he keeps pushing.',
    region: 'Montserrado',
    cultural_notes:
      'A witty street-level expression capturing resilience and humor even during tough economic times.',
    related_words: ['gbelleh', 'i-freh'],
    audio: null,
    tags: ['slang', 'humor'],
    contributor: 'Melvin Wanho Dennis',
    status: 'approved',
  },
  {
    id: 'sample-011',
    slug: 'softly-softly-catch-monkey',
    word: 'Softly, softly catch monkey',
    category: 'proverb',
    part_of_speech: 'expression',
    pronunciation: 'sahf-lee sahf-lee kach mahn-kee',
    alternative_spellings: ['Soffly soffly catch monkey'],
    definition:
      'Patience, steady effort, and calm strategy succeed where rushing or force would fail.',
    example: 'No rush the business—softly, softly catch monkey.',
    example_translation:
      'Do not rush the project; patience and steady care will get it done right.',
    region: 'Nationwide',
    cultural_notes:
      'A cherished Liberian proverb shared by elders and parents to teach patience and wisdom.',
    related_words: ['la-ay', 'satoka'],
    audio: null,
    tags: ['proverb', 'wisdom'],
    contributor: 'Elder Martha Flomo',
    status: 'approved',
  },
  {
    id: 'sample-012',
    slug: 'empty-bag-cannot-stand-up',
    word: 'Empty bag cannot stand up',
    category: 'proverb',
    part_of_speech: 'expression',
    pronunciation: 'em-tee bag kah-naht stahn up',
    alternative_spellings: ['Empty bag na standing'],
    definition:
      'Someone who has not eaten—or lacks basic preparation and resources—cannot perform at full strength.',
    example: 'Give the workers food first; empty bag cannot stand up.',
    example_translation:
      'Feed the workers before they begin; nobody can work hard on an empty stomach.',
    region: 'Nimba',
    cultural_notes:
      'Commonly spoken across Liberian homes and workplaces to emphasize hospitality, nourishment, and preparation.',
    related_words: ['item-13'],
    audio: null,
    tags: ['proverb', 'hospitality'],
    contributor: 'Josephine Tokpah',
    status: 'approved',
  },
];

export const POPULAR_SEARCHES: string[] = [
  'gbelleh',
  'item-13',
  'i-freh',
  'pepper-jar',
  'water-piako',
  'satoka',
  'la-ay',
];

export const DAILY_WORD_GAMES: WordGame[] = [
  {
    id: 'koloqua-9',
    title: '9 Words',
    subtitle: 'Unscramble Koloqua roots',
    badge: 'Daily',
    accentColor: '#0057ff',
  },
  {
    id: 'wordfork',
    title: 'WordFork',
    subtitle: 'Pick the right Koloqua gloss',
    badge: 'Quick Play',
    accentColor: '#0049d7',
  },
  {
    id: 'kolo-quiz',
    title: 'Daily Quiz',
    subtitle: 'Test your Monrovia slang',
    badge: '5 Questions',
    accentColor: '#4db251',
  },
];

export const FEATURED_ARTICLES: FeaturedArticle[] = [
  {
    id: 'art-1',
    categoryLabel: 'Liberian Culture',
    title: 'How "Item 13" Became Liberia’s Favorite Program Tradition',
    excerpt:
      'Why refreshments at church, school, and community events are almost always called Item 13—even when there are only eight items on the sheet.',
    readTime: '3 min read',
    accentColor: '#0057ff',
    imageUrl: item13Img,
    imageAlt: 'Community celebration feast table with Liberian rice, fried plantains, stews, and refreshments',
    relatedSlug: 'item-13',
    author: 'Melvin Wanho Dennis',
    publishedDate: 'Updated December 2026',
    body: [
      'Attend almost any formal program in Monrovia, Buchanan, or Gbarnga and you will hear whispered anticipation for "Item 13" as the closing remarks wind down.',
      'Historically, printed event agendas listed speeches, songs, and votes of thanks up to around twelve items—leaving refreshments for the very end. Over time, "Item 13" became affectionate shorthand for food and drinks at any gathering.',
    ],
    sections: [
      {
        heading: 'What does "Item 13" mean?',
        paragraphs: [
          'In Liberian English and Koloqua, "Item 13" refers to the food, snacks, or refreshments served at a community gathering, church service, wedding reception, or graduation ceremony.',
          'Even when an event bulletin only lists seven or eight formal agenda items, guests and MCs alike playfully announce that "Item 13" is coming next.',
        ],
      },
      {
        heading: 'Where did the phrase come from?',
        paragraphs: [
          'Printed church and school programs traditionally followed a formal twelve-part order—opening prayer, welcome remarks, choir selections, keynote address, vote of thanks, and benediction. Refreshments always sat at the end, informally taking slot thirteen.',
          'Over decades, the number stuck in popular culture as a warm code word for fellowship over a meal.',
        ],
        bullets: [
          'Used across all 15 counties, from Montserrado to Maryland.',
          'Often spoken with humor when speeches run long and guests are hungry.',
          'Frequently paired with phrases like "stay around for Item 13."',
        ],
      },
      {
        heading: 'How to use "Item 13" in conversation',
        paragraphs: [
          'You can use "Item 13" as a noun in casual or polite conversation among friends, colleagues, and event hosts.',
        ],
      },
    ],
  },
  {
    id: 'art-2',
    categoryLabel: 'Word Origins',
    title: 'Body Parts in Koloqua: From "Pepper Jar" to "Mata"',
    excerpt:
      'Discover the vivid metaphors behind everyday Liberian terms for the lower leg, forehead, and more.',
    readTime: '4 min read',
    accentColor: '#0049d7',
    imageUrl: pepperJarImg,
    imageAlt: 'Clear glass jar packed with bright red chili peppers on a warm wooden kitchen table',
    relatedSlug: 'pepper-jar',
    author: 'Augustine K. Davis',
    publishedDate: 'December 2026',
    body: [
      'Koloqua shines in visual storytelling. Calling the calf muscle a "pepper jar" immediately paints a picture of its rounded shape.',
      'Across counties like Maryland and Montserrado, local languages blend seamlessly with English roots to create expressive everyday vocabulary.',
    ],
    sections: [
      {
        heading: 'Why "Pepper Jar" describes the calf',
        paragraphs: [
          'In Maryland County and across Liberia, "pepper jar" refers to the fleshy, muscular back part of the lower leg between the knee and ankle. The metaphor compares the rounded muscle to a traditional kitchen pepper jar.',
        ],
      },
      {
        heading: 'Meet "Mata" and "Kpoh"',
        paragraphs: [
          'When talking about the forehead, speakers across Liberia commonly use "mata" or "kpoh" interchangeably in everyday speech.',
        ],
        bullets: [
          'Pepper jar — the calf of the lower leg.',
          'Mata / Kpoh — the forehead above the eyebrows.',
          'Rich anatomical imagery rooted in Liberian daily life.',
        ],
      },
    ],
  },
  {
    id: 'art-3',
    categoryLabel: 'Rainy Season Life',
    title: 'Why Every Liberian Student Knows "Water Piako"',
    excerpt:
      'The story of the shiny black rubber school shoe built to survive heavy downpours.',
    readTime: '2 min read',
    accentColor: '#4db251',
    imageUrl: waterPiakoImg,
    imageAlt: 'Glossy black waterproof school shoes stepping along wet rainy-season pavement',
    relatedSlug: 'water-piako',
    author: 'Melvin Wanho Dennis',
    publishedDate: 'November 2026',
    body: [
      'During Liberia’s rainy season, mud and puddles turn the walk to school into an obstacle course. Water Piako became a household name for durable, waterproof rubber shoes.',
    ],
    sections: [
      {
        heading: 'Built for Monrovia downpours',
        paragraphs: [
          'From May through October, heavy coastal rains transform neighborhood paths and schoolyards. "Water Piako" refers to the glossy, molded black rubber school shoe worn by generations of students to keep feet dry.',
          'Its trademark trade-off is famous too: waterproof in the rain, yet notoriously hot when the afternoon sun breaks through.',
        ],
      },
    ],
  },
  {
    id: 'art-4',
    categoryLabel: 'Street Slang',
    title: 'Decoding "Scrapper on Scra" and Everyday Resilience',
    excerpt:
      'How Liberian youth use humor and wordplay to talk about hustling through tough days.',
    readTime: '3 min read',
    accentColor: '#002670',
    imageUrl: streetHustleImg,
    imageAlt: 'Lively sunlit West African street market scene with colorful umbrellas and vendors',
    relatedSlug: 'scrapper-on-scra',
    author: 'David Kolleh',
    publishedDate: 'November 2026',
    body: [
      'Combining "scrapper" (a hustler) with "scra" (being broke) is classic Koloqua wordplay—turning financial stress into a shared laugh.',
    ],
    sections: [
      {
        heading: 'Wordplay with grit and humor',
        paragraphs: [
          'Monrovia street slang thrives on rhythmic doubling and creative remixing. "Scrapper on scra" pairs "scrapper" (someone out hustling to make ends meet) with "scra" (short on cash).',
          'Far from defeatist, the phrase carries pride in persistence—acknowledging tight times while staying on the move.',
        ],
      },
    ],
  },
  {
    id: 'art-5',
    categoryLabel: 'Everyday Expressions',
    title: 'How to Answer "How You Doing?" with "I Freh" and "La ay"',
    excerpt:
      'Two short, upbeat Koloqua phrases that keep conversations flowing from Red Light to Sinkor.',
    readTime: '3 min read',
    accentColor: '#0057ff',
    relatedSlug: 'i-freh',
    author: 'Beatrice & David Kolleh',
    publishedDate: 'October 2026',
    body: [
      'Great greetings set the tone for the whole day. In Liberia, saying "I Freh" instantly signals that everything is cool, while "La ay" wraps up a point with unmistakable finality.',
    ],
    sections: [
      {
        heading: 'Quick conversational openers & closers',
        paragraphs: [
          'When a friend asks how your day is going, replying "Man, I freh" communicates relaxed confidence.',
          'And once a job is finished or someone nails the exact truth, "La ay!" seals the conversation.',
        ],
        bullets: [
          'I Freh — "I am doing good / everything is fine."',
          'La ay — "That’s it; that’s the exact point."',
        ],
      },
    ],
  },
  {
    id: 'art-6',
    categoryLabel: 'Liberian Culture',
    title: 'Pack Your "Satoka": Travel & Burden Vocabulary in Koloqua',
    excerpt:
      'How one versatile word captures everything from a suitcase on a highway bus to life’s heavier responsibilities.',
    readTime: '3 min read',
    accentColor: '#0049d7',
    relatedSlug: 'satoka',
    author: 'KoloMine Editorial Team',
    publishedDate: 'October 2026',
    body: [
      'Whether loading bags onto a taxi bound for Gbarnga or describing responsibilities at home, "satoka" covers both literal luggage and figurative weight.',
    ],
    sections: [
      {
        heading: 'Literal bags and figurative loads',
        paragraphs: [
          'At transport hubs, drivers and passengers call out to pack your "satoka" before departure. In deeper conversation, elders may also use it for duties or burdens someone carries.',
        ],
      },
    ],
  },
];

export const TRENDING_CULTURAL: TrendingItem[] = [
  {
    slug: 'item-13',
    word: 'Item 13',
    emojis: '🍲🎉',
    categoryTag: 'Pop Culture',
    shortMeaning: 'Food or refreshments served at the end of an event.',
    region: 'Nationwide',
  },
  {
    slug: 'scrapper-on-scra',
    word: 'Scrapper on scra',
    emojis: '💪💵',
    categoryTag: 'Slang',
    shortMeaning: 'Humorous slang for hustling hard while broke.',
    region: 'Montserrado',
  },
  {
    slug: 'i-freh',
    word: 'I Freh',
    emojis: '😎✨',
    categoryTag: 'Expressions',
    shortMeaning: "Casual greeting reply meaning \"I'm doing good.\"",
    region: 'Montserrado',
  },
  {
    slug: 'water-piako',
    word: 'Water Piako',
    emojis: '👞🌧️',
    categoryTag: 'Everyday',
    shortMeaning: 'Shiny black rubber school shoes for rainy-season walks.',
    region: 'Nationwide',
  },
];
