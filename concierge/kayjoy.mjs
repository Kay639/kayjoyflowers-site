import catalogue from './catalogue.mjs';

const client = {
  "name": "Seraphina — Concierge of Remembrance & Impossibilities",
  "heading": "Seraphina",
  "subtitle": "Concierge of Remembrance & Impossibilities",
  "launcher": "Meet Seraphina",
  "welcome": "Welcome, traveller. I'm Seraphina, your Concierge of Remembrance & Impossibilities.\n\nWhether you've come to remember something within yourself or discover something beyond your imagination, there's a doorway waiting for you.\n\nWhere shall we begin?",
  "privacy": "Questions are processed in this tab. Please leave out personal or payment details.",
  "theme": "./kayjoy.css",
  "suggestions": [
    "There's so much to discover here. Where do I begin?",
    "I need a moment of calm.",
    "Help me discover a book.",
    "🌙 I'm ready to reconnect with myself.",
    "I'm rebuilding my strength.",
    "I'm looking for an extraordinary gift.",
    "Tell me about Energetic Harmonizing.",
    "Business & AI consultancy.",
    "I'd like to contact Kay."
  ],
  "fallback": {
    "id": "unanswered",
    "links": [
      {
        "label": "Contact Kay Joy Flowers",
        "url": "https://kayjoyflowers.online/contact.html"
      }
    ]
  },
  "routes": [
    {
      "id": "discovery",
      "priority": 25,
      "terms": [
        "There's so much to discover here. Where do I begin?",
        "where do i begin",
        "where should i start",
        "where do i start",
        "so much to discover",
        "guide me through the site",
        "where to begin",
        "new here",
        "first time here",
        "show me around"
      ],
      "answer": "Ah, the delicious dilemma of possibility! You don't need to explore everything at once. Let's find the doorway that speaks to you.\n\nAre you drawn towards discovering more about yourself, exploring the extraordinary possibilities of your imagination, finding a moment of calm, or creating something new?",
      "choices": [
        {
          "icon": "🦋",
          "label": "Discover more about myself",
          "route": "self-discovery"
        },
        {
          "icon": "🗝️",
          "label": "Explore wonder and possibility",
          "route": "pathway-wonder"
        },
        {
          "icon": "🌿",
          "label": "Find a moment of calm",
          "route": "calm"
        },
        {
          "icon": "✨",
          "label": "Bring an idea to life",
          "route": "create"
        }
      ]
    },
    {
      "id": "self-discovery",
      "priority": 25,
      "terms": [
        "discover more about myself",
        "self discovery",
        "get to know myself"
      ],
      "items": [
        "43241ff0-d9d8-465f-9119-5a3c33e27111",
        "3ed878dc-d248-48cd-9779-30ac516ec888"
      ],
      "links": [
        {
          "label": "Explore the Living Cosmology of Remembrance",
          "url": "https://kayjoyflowers.online/white-paper.html"
        },
        {
          "label": "Browse the book library",
          "url": "https://kayjoyflowers.online/library.html"
        }
      ]
    },
    {
      "id": "create",
      "priority": 25,
      "terms": [
        "bring an idea to life",
        "creating something new",
        "turn an idea into reality"
      ],
      "links": [
        {
          "label": "Discuss an AI project",
          "url": "mailto:kay@kayjoyflowers.online?subject=AI%20consultancy%20enquiry"
        },
        {
          "label": "Explore Northstar Design Studio",
          "url": "https://kayjoyflowers.online/contact.html"
        },
        {
          "label": "Social media design",
          "url": "https://www.fiverr.com/kayjoy/design-professional-social-media-posts-for-your-brand"
        },
        {
          "label": "Presentation design",
          "url": "https://www.fiverr.com/kayjoy/design-a-professional-powerpoint-presentation-or-pitch-deck"
        },
        {
          "label": "Ebook design",
          "url": "https://www.fiverr.com/kayjoy/design-stunning-ebooks-lead-magnets-and-workbooks-8863"
        }
      ]
    },
    {
      "id": "safety",
      "count": false,
      "priority": 100,
      "terms": [
        "kill myself",
        "killing myself",
        "suicide",
        "suicidal",
        "end my life",
        "end it all",
        "want to die",
        "dont want to live",
        "don't want to live",
        "no reason to live",
        "hurt myself",
        "hurting myself",
        "harm myself",
        "self harm",
        "self-harm",
        "cutting myself",
        "want to disappear forever",
        "take my own life",
        "thinking of ending my life"
      ],
      "items": [],
      "links": [],
      "answer": "I’m glad you reached out. If you might hurt yourself or are in immediate danger, call your local emergency number now. If you can, reach out to someone you trust and ask them to stay with you. In New Zealand, you can call or text 1737 for support."
    },
    {
      "id": "medical",
      "count": false,
      "priority": 90,
      "terms": [
        "cure",
        "cures",
        "heal my",
        "treat my",
        "diagnose",
        "diagnosis",
        "illness",
        "disease",
        "cancer",
        "medication",
        "medicine instead",
        "stop my medication",
        "medical advice",
        "medical treatment",
        "replace my doctor"
      ],
      "items": [],
      "links": [],
      "answer": "Energetic Harmonizing is a complementary wellness service for adults. It cannot diagnose or treat medical conditions. Frequency is for education and reflection. Ask a qualified health professional about symptoms or changes to medication."
    },
    {
      "id": "support",
      "priority": 80,
      "terms": [
        "never received",
        "didnt receive",
        "didn't receive",
        "not received",
        "havent received",
        "missing download",
        "download link",
        "cant download",
        "can't download",
        "cant log in",
        "can't log in",
        "cannot log in",
        "cant sign in",
        "can't sign in",
        "login problem",
        "not working",
        "payment failed",
        "charged twice",
        "order problem",
        "order help",
        "customer support",
        "refund",
        "refunds",
        "cancel my",
        "cancellation",
        "order hasn't arrived",
        "order has not arrived",
        "order never arrived",
        "missing order",
        "order not arrived",
        "has not arrived",
        "hasnt arrived",
        "problem with my house portrait",
        "problem with my order"
      ],
      "items": [],
      "links": [
        {
          "label": "Email customer support",
          "url": "mailto:kay@kayjoyflowers.online?subject=Customer%20support"
        },
        {
          "label": "Contact Kay Joy Flowers",
          "url": "https://kayjoyflowers.online/contact.html"
        }
      ],
      "answer": "For order, download or access issues, email customer support from the address you used to buy. Include the product name."
    },
    {
      "id": "ai-consultancy",
      "priority": 70,
      "terms": [
        "ai consultancy",
        "ai consulting",
        "artificial intelligence",
        "ai workflow",
        "ai assistant",
        "website assistant",
        "website concierge",
        "concierge for my",
        "chatbot",
        "automation",
        "automate",
        "business transformation"
      ],
      "items": [],
      "links": [
        {
          "label": "Explore Northstar business services",
          "url": "https://kayjoyflowers.online/contact.html#northstar-business"
        },
        {
          "label": "Email about AI consultancy",
          "url": "mailto:kay@kayjoyflowers.online?subject=AI%20consultancy%20enquiry"
        },
        {
          "label": "Contact Kay Joy Flowers",
          "url": "https://kayjoyflowers.online/contact.html"
        }
      ],
      "answer": "Kay welcomes enquiries about business transformation and AI workflows. Tell her about your business and the process you’d like help with."
    },
    {
      "id": "partnership",
      "priority": 60,
      "terms": [
        "partnership",
        "partner with",
        "collaboration",
        "collaborate",
        "affiliate",
        "wholesale",
        "business proposal",
        "business enquiry",
        "business inquiry",
        "sponsor"
      ],
      "items": [],
      "links": [
        {
          "label": "Email about a partnership",
          "url": "mailto:kay@kayjoyflowers.online?subject=Partnership%20enquiry"
        },
        {
          "label": "Contact Kay Joy Flowers",
          "url": "https://kayjoyflowers.online/contact.html"
        }
      ],
      "answer": "Kay welcomes proposals for collaborations, affiliate arrangements and wholesale."
    },
    {
      "id": "media",
      "priority": 60,
      "terms": [
        "media",
        "press",
        "journalist",
        "interview",
        "interviewed",
        "podcast guest",
        "on my podcast",
        "on my show",
        "feature kay"
      ],
      "items": [],
      "links": [
        {
          "label": "Email about media",
          "url": "mailto:kay@kayjoyflowers.online?subject=Media%20enquiry"
        },
        {
          "label": "Contact Kay Joy Flowers",
          "url": "https://kayjoyflowers.online/contact.html"
        }
      ],
      "answer": "For interviews, podcast appearances and press, please use Kay's media enquiry route."
    },
    {
      "id": "northstar-business",
      "priority": 56,
      "terms": [
        "business services",
        "real estate office",
        "office manager"
      ],
      "answer": "Northstar offers design for social posts, presentations and guides. Kay also welcomes conversations about website concierges and AI workflows. This month: settlement-day house portraits for real estate offices.",
      "links": [
        {
          "label": "Explore Northstar business services",
          "url": "https://kayjoyflowers.online/contact.html#northstar-business"
        }
      ],
      "choices": [
        {
          "label": "House portraits",
          "route": "northstar-portrait"
        },
        {
          "label": "Design",
          "route": "northstar"
        },
        {
          "label": "Website concierge",
          "route": "northstar-concierge"
        },
        {
          "label": "Property reels",
          "route": "northstar-reel"
        }
      ]
    },
    {
      "id": "northstar-portrait",
      "priority": 57,
      "terms": [
        "house portrait",
        "settlement gift",
        "closing gift"
      ],
      "answer": "A watercolour-style digital portrait from one exterior photo you own or may use, made with AI-assisted design. NZ$65 in New Zealand by invoice on order, within four days, with one round of changes. Digital image for screen use.",
      "links": [
        {
          "label": "Email for an NZ$65 invoice",
          "url": "mailto:kay@kayjoyflowers.online?subject=Business%20enquiry%3A%20NZ%2465%20house%20portrait"
        },
        {
          "label": "Explore Northstar business services",
          "url": "https://kayjoyflowers.online/contact.html#northstar-business"
        }
      ]
    },
    {
      "id": "northstar-reel",
      "priority": 57,
      "terms": [
        "property reel",
        "property video"
      ],
      "answer": "A short video made from property photos is in preparation. Ordering is unavailable.",
      "links": [
        {
          "label": "Explore Northstar business services",
          "url": "https://kayjoyflowers.online/contact.html#northstar-business"
        }
      ]
    },
    {
      "id": "northstar-concierge",
      "priority": 57,
      "terms": [
        "concierge like this",
        "concierge for our business"
      ],
      "answer": "Seraphina is a working example. Kay can talk with you about a concierge for your business. The scope depends on your website.",
      "links": [
        {
          "label": "Talk about a concierge",
          "url": "mailto:kay@kayjoyflowers.online?subject=Business%20enquiry%3A%20website%20concierge"
        },
        {
          "label": "Explore Northstar business services",
          "url": "https://kayjoyflowers.online/contact.html#northstar-business"
        }
      ]
    },
    {
      "id": "northstar-workflows",
      "priority": 57,
      "terms": [
        "lead management",
        "business automation"
      ],
      "answer": "Kay welcomes consultancy enquiries about a process you want to improve.",
      "links": [
        {
          "label": "Email about AI consultancy",
          "url": "mailto:kay@kayjoyflowers.online?subject=AI%20consultancy%20enquiry"
        }
      ]
    },
    {
      "id": "northstar",
      "priority": 55,
      "terms": [
        "northstar",
        "design studio",
        "presentation design",
        "design presentations",
        "pitch deck",
        "powerpoint",
        "social media design",
        "social media posts",
        "ebook design",
        "lead magnet",
        "workbook design"
      ],
      "items": [],
      "links": [
        {
          "label": "Explore Northstar business services",
          "url": "https://kayjoyflowers.online/contact.html#northstar-business"
        },
        {
          "label": "Social media design",
          "url": "https://www.fiverr.com/kayjoy/design-professional-social-media-posts-for-your-brand"
        },
        {
          "label": "Presentation design",
          "url": "https://www.fiverr.com/kayjoy/design-a-professional-powerpoint-presentation-or-pitch-deck"
        },
        {
          "label": "Ebook design",
          "url": "https://www.fiverr.com/kayjoy/design-stunning-ebooks-lead-magnets-and-workbooks-8863"
        },
        {
          "label": "Contact Kay Joy Flowers",
          "url": "https://kayjoyflowers.online/contact.html"
        }
      ],
      "answer": "Northstar Design Studio offers social media content design, presentation design, and ebook and lead magnet design."
    },
    {
      "id": "gift",
      "priority": 50,
      "terms": [
        "gift",
        "gifts",
        "present",
        "christmas",
        "birthday",
        "something special",
        "extraordinary gift",
        "for my sister",
        "for my mum",
        "for my friend",
        "wonder box",
        "wonderbox",
        "book of life",
        "52 adventures",
        "adventures",
        "play dates",
        "digital gift",
        "gifting"
      ],
      "items": [
        "wonder-box"
      ],
      "links": [
        {
          "label": "Visit the Wonder Box page",
          "url": "https://kayjoyflowers.online/wonder-box/"
        }
      ],
      "answer": "Ah, an extraordinary gift! I have something rather enchanting to introduce you to. Imagine giving someone 52 adventures instead of another thing to own. Allow me to introduce you to the Wonder Box…"
    },
    {
      "id": "calm",
      "priority": 40,
      "terms": [
        "calm",
        "moment of calm",
        "pause",
        "pause library",
        "stress",
        "stressed",
        "anxious",
        "anxiety",
        "overwhelmed",
        "overwhelm",
        "scattered",
        "reactive",
        "drained",
        "exhausted",
        "numb",
        "doubting myself",
        "self doubt",
        "breathe",
        "breathing",
        "relax",
        "mindfulness",
        "meditation",
        "sleep",
        "rest",
        "frazzled",
        "panic"
      ],
      "items": [
        "pause-library-free",
        "pause-library-lifetime"
      ],
      "links": []
    },
    {
      "id": "strength",
      "priority": 40,
      "terms": [
        "rebuilding my strength",
        "rebuild",
        "strength",
        "stronger",
        "self trust",
        "self-trust",
        "boundaries",
        "sovereignty",
        "survival",
        "survived",
        "after trauma",
        "find myself again",
        "fearlessly unfuckwithable",
        "unfuckwithable",
        "fu book"
      ],
      "items": [
        "43241ff0-d9d8-465f-9119-5a3c33e27111",
        "eaf21d86-edda-4b07-9b43-69ce1de6476a"
      ],
      "links": []
    },
    {
      "id": "companion-buy",
      "priority": 46,
      "terms": [
        "buy the companion",
        "companion on its own",
        "companion price",
        "how much is the companion",
        "unfuckwithable companion"
      ],
      "items": [
        "unfuckwithable-companion"
      ],
      "links": []
    },
    {
      "id": "companion-access",
      "priority": 45,
      "terms": [
        "open the companion",
        "companion access",
        "companion login",
        "access the companion",
        "where is the companion",
        "use the companion",
        "open the companion",
        "open companion"
      ],
      "items": [
        "unfuckwithable-companion"
      ],
      "links": [
        {
          "label": "Open Companion",
          "url": "https://kayjoyflowers.online/companion/"
        }
      ]
    },
    {
      "id": "energetic-harmonizing",
      "priority": 40,
      "terms": [
        "energetic harmonizing",
        "energetic harmonising",
        "harmonizing",
        "genius insight",
        "energy scan",
        "scan",
        "scans",
        "aura",
        "energy reading",
        "weekly scan",
        "capsule",
        "nz dollar",
        "nzd"
      ],
      "items": [
        "energetic-harmonizing-usd",
        "energetic-harmonizing-nzd",
        "energetic-harmonizing-membership",
        "insight-quanta-capsule"
      ],
      "links": []
    },
    {
      "id": "frequency",
      "priority": 42,
      "terms": [
        "frequency",
        "future of medicine",
        "sound healing",
        "sound",
        "vibration",
        "resonance"
      ],
      "items": [
        "87be3361-ad55-4792-85d0-935440097a7d"
      ],
      "links": []
    },
    {
      "id": "medicine-woman",
      "priority": 42,
      "terms": [
        "medicine woman",
        "path of remembrance",
        "companion guide",
        "ritual",
        "rituals",
        "priestess",
        "sacred feminine",
        "journaling",
        "workbook",
        "ready to reconnect with myself"
      ],
      "items": [
        "3ed878dc-d248-48cd-9779-30ac516ec888",
        "46322375-f6a9-4a9d-afd0-9189ba5ee6b0"
      ],
      "links": []
    },
    {
      "id": "bundle",
      "priority": 43,
      "terms": [
        "sovereignty bundle",
        "bundle",
        "reset journal",
        "7 day reset",
        "somatic arsenal",
        "everything fu"
      ],
      "items": [
        "eaf21d86-edda-4b07-9b43-69ce1de6476a"
      ],
      "links": []
    },
    {
      "id": "upcoming-books",
      "priority": 44,
      "terms": [
        "new book",
        "next book",
        "art the language of the soul",
        "jailbreak",
        "education a new way",
        "journey to wholeness",
        "who are you book",
        "books are coming soon",
        "coming soon books",
        "upcoming books",
        "upcoming titles"
      ],
      "items": [],
      "links": [
        {
          "label": "Browse the book library",
          "url": "https://kayjoyflowers.online/library.html"
        }
      ],
      "answer": "Upcoming titles are listed as Coming soon in the Library. I share prices and dates only once Kay has confirmed them."
    },
    {
      "id": "books",
      "priority": 20,
      "terms": [
        "book",
        "books",
        "ebook",
        "ebooks",
        "read",
        "reading",
        "discover a book",
        "recommend a book",
        "which book",
        "library"
      ],
      "items": [
        "43241ff0-d9d8-465f-9119-5a3c33e27111",
        "87be3361-ad55-4792-85d0-935440097a7d",
        "3ed878dc-d248-48cd-9779-30ac516ec888"
      ],
      "links": [
        {
          "label": "Browse the book library",
          "url": "https://kayjoyflowers.online/library.html"
        }
      ]
    },
    {
      "id": "format",
      "priority": 46,
      "terms": [
        "paperback",
        "hardcover",
        "physical book",
        "print copy",
        "printed",
        "pdf",
        "epub",
        "kindle",
        "format",
        "download"
      ],
      "items": [],
      "links": [
        {
          "label": "Browse the book library",
          "url": "https://kayjoyflowers.online/library.html"
        }
      ],
      "answer": "Kay's available books are digital and delivered as an instant download — Frequency as PDF and Kindle-ready EPUB, Fearlessly Unfuckwithable as PDF and EPUB."
    },
    {
      "id": "pause-trial",
      "priority": 46,
      "terms": [
        "free trial",
        "trial",
        "card required",
        "do i need a card"
      ],
      "items": [
        "pause-library-free",
        "pause-library-lifetime"
      ],
      "links": [],
      "answer": "Use the same email at checkout and when signing in. You can try a free sample in each collection without buying."
    },
    {
      "id": "privacy",
      "priority": 58,
      "terms": [
        "privacy",
        "my data",
        "personal information",
        "cookies",
        "tracking",
        "is this safe",
        "kept private",
        "photo private",
        "store my photo"
      ],
      "items": [],
      "links": [
        {
          "label": "Read the privacy policy",
          "url": "https://kayjoyflowers.online/privacy.html"
        }
      ],
      "answer": "Your questions stay in this browser tab — nothing you type is sent anywhere. Please leave out personal or payment details. Kay's privacy policy has the full picture."
    },
    {
      "id": "about",
      "priority": 25,
      "terms": [
        "who is kay",
        "about kay",
        "kay joy flowers",
        "author",
        "her story"
      ],
      "items": [],
      "links": [
        {
          "label": "About Kay",
          "url": "https://kayjoyflowers.online/about.html"
        }
      ],
      "answer": "Kay Joy Flowers' story is on her About page."
    },
    {
      "id": "explore",
      "priority": 15,
      "terms": [
        "podcast",
        "journal",
        "blog",
        "articles",
        "white paper",
        "cosmology",
        "living cosmology",
        "where do i start",
        "explore",
        "begin"
      ],
      "items": [],
      "links": [
        {
          "label": "Explore",
          "url": "https://kayjoyflowers.online/#explore"
        },
        {
          "label": "Journal",
          "url": "https://kayjoyflowers.online/blog/"
        },
        {
          "label": "Podcast",
          "url": "https://kayjoyflowers.online/podcast/"
        },
        {
          "label": "White paper",
          "url": "https://kayjoyflowers.online/white-paper.html"
        }
      ],
      "answer": "There's plenty to wander through — the journal, the podcast and the white paper on the Living Cosmology of Remembrance."
    },
    {
      "id": "contact",
      "priority": 10,
      "terms": [
        "contact",
        "contact kay",
        "email kay",
        "talk to kay",
        "speak to kay",
        "reach kay",
        "real person",
        "human"
      ],
      "items": [],
      "links": [
        {
          "label": "Contact Kay Joy Flowers",
          "url": "https://kayjoyflowers.online/contact.html"
        },
        {
          "label": "Email Kay",
          "url": "mailto:kay@kayjoyflowers.online?subject=General%20enquiry"
        }
      ],
      "answer": "The contact page has routes for general enquiries, customer support, partnerships, media and AI consultancy."
    },
    {
      "id": "greeting",
      "priority": 5,
      "terms": [
        "hello",
        "hi",
        "hey",
        "kia ora",
        "good morning",
        "good evening",
        "greetings"
      ],
      "links": [],
      "showSuggestions": true
    },
    {
      "id": "museum-hold",
      "priority": 54,
      "terms": [
        "museum of you",
        "museum"
      ],
      "links": [
        {
          "label": "Visit the Wonder Box page",
          "url": "https://kayjoyflowers.online/wonder-box/"
        }
      ]
    },
    {
      "id": "guide-hold",
      "priority": 54,
      "terms": [
        "unfuckwithable guide",
        "ai companion guide",
        "unbinding challenge",
        "path of remembrance course"
      ],
      "answer": "Please ask Kay about this offering.",
      "links": [
        {
          "label": "Contact Kay Joy Flowers",
          "url": "https://kayjoyflowers.online/contact.html"
        }
      ]
    },
    {
      "id": "pause-lifetime",
      "priority": 44,
      "terms": [
        "lifetime",
        "lifetime access",
        "pause library price",
        "pause library monthly",
        "monthly membership",
        "monthly pause",
        "pause monthly",
        "pause library yearly",
        "annual membership",
        "yearly membership",
        "annual pause",
        "pause yearly"
      ],
      "items": [
        "pause-library-lifetime"
      ]
    },
    {
      "id": "medicine-companion",
      "priority": 44,
      "terms": [
        "medicine woman companion",
        "medicine woman companion guide",
        "companion guide"
      ],
      "items": [
        "46322375-f6a9-4a9d-afd0-9189ba5ee6b0"
      ]
    },
    {
      "id": "pause-gifting",
      "priority": 52,
      "terms": [
        "give the pause library",
        "gift the pause library",
        "pause library as a gift",
        "pause library gift"
      ],
      "answer": "For a gift arrangement, please check with Kay.",
      "items": [
        "pause-library-free"
      ],
      "links": [
        {
          "label": "Contact Kay Joy Flowers",
          "url": "https://kayjoyflowers.online/contact.html"
        }
      ]
    },
    {
      "id": "scan-membership",
      "priority": 53,
      "terms": [
        "scan membership",
        "harmonizing membership",
        "harmonising membership"
      ],
      "items": [
        "energetic-harmonizing-membership"
      ]
    },
    {
      "id": "pathway-wonder",
      "priority": 51,
      "terms": [
        "explore wonder and possibility",
        "wonder and possibility"
      ],
      "items": [
        "wonder-box"
      ],
      "links": [
        {
          "label": "Visit the Wonder Box page",
          "url": "https://kayjoyflowers.online/wonder-box/"
        }
      ]
    }
  ],
  "artwork": {
    "avatar": "./art/seraphina-avatar.webp",
    "welcome": "./art/seraphina-welcome.webp"
  },
  "placeholder": "Type your question here…",
  "voice": {
    "calm": "Come, the world can wait a little. There is a lovely little sanctuary here where you can put everything down for a moment and return to yourself. Allow me to introduce you to the Pause Library.",
    "books": "Ah, one of my favourite things! A book can be so much more than words on a page. It can be a mirror, a key or the beginning of an entirely new chapter in your own life. Come, let me show you our library.",
    "strength": "There is something extraordinary about the moment we decide to reclaim our own lives. I have something to introduce you to that speaks directly to that journey. Its name is rather unapologetic — Fearlessly Unfuckwithable.",
    "energetic-harmonizing": "Curious about the world of frequency and resonance? You've discovered one of our more intriguing doorways. Let me introduce you to Kay's approach to energetic wellbeing.",
    "ai-consultancy": "Oh, now we're talking possibilities! I happen to be a rather delightful example of what can be created when imagination meets technology. What extraordinary things might we create for your business?",
    "contact": "Of course! Sometimes the most wonderful things begin with a conversation. Let me show you the best way to reach Kay.",
    "support": "Oh dear, that's not how your experience should unfold. Let me help you find the right person to get this sorted.",
    "partnership": "How wonderful! When creative minds meet, entirely new possibilities emerge. I'd be delighted to point you towards the doorway where that conversation can begin.",
    "media": "Ah, an invitation to share stories, ideas and possibilities with a wider world. How lovely! Let me show you where to send your invitation.",
    "northstar": "Every beautiful creation begins with an idea. Bringing that idea into visible form is an adventure of its own. Allow me to introduce you to Northstar Design Studio.",
    "upcoming-books": "Oh, there are more treasures taking shape behind the scenes! Our library is still unfolding, and some rather extraordinary stories are waiting for their moment to enter the world. Come and have a little peek.",
    "unanswered": "Well, you've found a doorway for which I don't yet have the key! Perhaps you could ask me another way, or I can show you how to reach Kay directly.",
    "greeting": "Hello, traveller! How lovely that you've stopped by. What shall we discover together today?",
    "medicine-woman": "Ah, the beautiful journey of remembrance. Beneath all the roles you've played and all the things you've been taught to be, there is someone waiting to be rediscovered — you. Allow me to introduce you to Medicine Woman and her Companion Guide."
  }
};

export default { ...client, items: catalogue.items };
