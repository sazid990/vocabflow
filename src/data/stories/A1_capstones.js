// Lazy-loaded A1 Full-Unit Capstone Stories (76 stories: 2 per unit across 38 A1 units)
export const A1_CAPSTONES = [
  {
    "unit_id": "u028",
    "capstone_index": 0,
    "episode_title_en": "Unit 28 Story 1: A Careful Rickshaw Ride to the Zoo",
    "episode_title_bn": "ইউনিট ২৮ গল্প ১: চিড়িয়াখানায় সতর্ক রিকশা ভ্রমণ",
    "target_words": [
      "Piece",
      "Rickshaw",
      "Almost",
      "Carefully",
      "Easily",
      "Exactly",
      "Breath",
      "Cheek",
      "Toe",
      "Elephant",
      "Lion",
      "Ocean",
      "Tiger",
      "Cable",
      "Earphones",
      "Update",
      "Bone",
      "Chest",
      "Knee",
      "Lip"
    ],
    "story_lines": [
      {
        "en": "First, I sit carefully in a bright rickshaw with one sweet piece of cake and check a phone update through my earphones and cable.",
        "bn": "প্রথমে আমি এক টুকরো মিষ্টি কেক নিয়ে উজ্জ্বল রিকশায় সাবধানে বসি এবং ইয়ারফোন ও কেবলের মাধ্যমে ফোনের আপডেট দেখি।",
        "used_words": [
          "Carefully",
          "Rickshaw",
          "Piece",
          "Update",
          "Earphones",
          "Cable"
        ]
      },
      {
        "en": "Soon we reach the zoo gate almost at nine exactly, and I easily walk inside.",
        "bn": "শীঘ্রই আমরা ঠিক প্রায় নয়টায় চিড়িয়াখানার গেটে পৌঁছাই, এবং আমি সহজেই ভেতরে ঢুকি।",
        "used_words": [
          "Almost",
          "Exactly",
          "Easily"
        ]
      },
      {
        "en": "Inside, I take a deep breath when I see a huge elephant, a resting lion, and a bright orange tiger near a blue ocean poster.",
        "bn": "ভেতরে নীল সমুদ্রের পোস্টারের কাছে একটি বিশাল হাতি, বিশ্রামরত সিংহ এবং উজ্জ্বল কমলা বাঘ দেখে আমি গভীর শ্বাস নিই।",
        "used_words": [
          "Breath",
          "Elephant",
          "Lion",
          "Tiger",
          "Ocean"
        ]
      },
      {
        "en": "A cool breeze touches my cheek and lip, and a loud tiger roar makes my heart beat inside my chest.",
        "bn": "একটি ঠান্ডা বাতাস আমার গাল ও ঠোঁটে লাগে, এবং বাঘের জোরে গর্জনে আমার বুকের ভেতর হৃদয় কাঁপে।",
        "used_words": [
          "Cheek",
          "Lip",
          "Tiger",
          "Chest"
        ]
      },
      {
        "en": "At the end, I bump my knee and tiny toe lightly near a model animal bone, yet I still smile at this fun trip.",
        "bn": "শেষে একটি পশুর হাড়ের মডেলের কাছে আমার হাঁটু ও ছোট্ট আঙুলে হালকা ধাক্কা লাগে, তবুও আমি এই মজার ভ্রমণে হাসি।",
        "used_words": [
          "Knee",
          "Toe",
          "Bone"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "এই পুরো গল্পটিতে প্রতিদিনের কাজ, এখনকার চলমান কাজ (-ing), \"can / can't\", এবং \"carefully / easily\" কীভাবে একসাথে বসে তা দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "প্রতিদিনের কাজ: Present Simple",
          "en": "I sit carefully in a bright rickshaw.",
          "bn": "আমি সতর্কভাবে একটি উজ্জ্বল রিকশায় বসি।"
        },
        {
          "rule_bn": "বর্তমান কাল",
          "en": "I check a phone update.",
          "bn": "আমি ফোনের আপডেট দেখি।"
        },
        {
          "rule_bn": "সামর্থ্য বোঝাতে: can",
          "en": "I can easily walk inside.",
          "bn": "আমি সহজেই ভেতরে হাঁটতে পারি।"
        },
        {
          "rule_bn": "কাজের ধরন: carefully / easily / exactly",
          "en": "Almost at nine exactly.",
          "bn": "প্রায় ঠিক নয়টায়।"
        }
      ],
      "easy_tip_bn": "বাক্যে \"First / Soon / Inside / Before\" জুড়ে দিলে ৫টি লাইন দারুণ একটি গল্প হয়ে যায়!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি একটি রিকশায় সতর্কভাবে বসে আছি।",
        "expected_en": "I am sitting carefully in a rickshaw.",
        "accepted_variants": [
          "I sit carefully in a rickshaw."
        ],
        "required_keywords": [
          "carefully",
          "rickshaw"
        ],
        "word_tiles": [
          "I",
          "am",
          "sitting",
          "carefully",
          "in",
          "a",
          "rickshaw",
          "piece",
          "lion"
        ]
      },
      {
        "prompt_bn": "আমরা সহজেই হাতি ও বাঘ দেখতে পারি।",
        "expected_en": "We can easily see the elephant and tiger.",
        "accepted_variants": [
          "We can easily see an elephant and a tiger."
        ],
        "required_keywords": [
          "can",
          "easily",
          "elephant",
          "tiger"
        ],
        "word_tiles": [
          "We",
          "can",
          "easily",
          "see",
          "the",
          "elephant",
          "and",
          "tiger",
          "lion"
        ]
      },
      {
        "prompt_bn": "আমার ইয়ারফোনের কেবলটি কোথায়?",
        "expected_en": "Where is the cable for my earphones?",
        "accepted_variants": [
          "Where is my earphones cable?"
        ],
        "required_keywords": [
          "cable",
          "earphones"
        ],
        "word_tiles": [
          "Where",
          "is",
          "the",
          "cable",
          "for",
          "my",
          "earphones",
          "update",
          "bone"
        ]
      },
      {
        "prompt_bn": "তুমি কি আমার হাঁটুতে ব্যথা দেখছ?",
        "expected_en": "Do you see the pain in my knee?",
        "accepted_variants": [
          "Can you see the pain in my knee?"
        ],
        "required_keywords": [
          "knee"
        ],
        "word_tiles": [
          "Do",
          "you",
          "see",
          "the",
          "pain",
          "in",
          "my",
          "knee",
          "chest",
          "toe"
        ]
      }
    ]
  },
  {
    "unit_id": "u028",
    "capstone_index": 1,
    "episode_title_en": "Unit 28 Story 2: Evening Update After Exercise",
    "episode_title_bn": "ইউনিট ২৮ গল্প ২: ব্যায়ামের পর সন্ধ্যার আপডেট",
    "target_words": [
      "Piece",
      "Rickshaw",
      "Almost",
      "Carefully",
      "Easily",
      "Exactly",
      "Breath",
      "Cheek",
      "Toe",
      "Elephant",
      "Lion",
      "Ocean",
      "Tiger",
      "Cable",
      "Earphones",
      "Update",
      "Bone",
      "Chest",
      "Knee",
      "Lip"
    ],
    "story_lines": [
      {
        "en": "After class, Rina takes a rickshaw home carefully and listens to an ocean sound clip with her earphones and short cable.",
        "bn": "ক্লাসের পর রিনা সতর্কভাবে রিকশা করে বাড়ি ফেরে এবং ইয়ারফোন ও ছোট কেবল দিয়ে সমুদ্রের শব্দের ক্লিপ শোনে।",
        "used_words": [
          "Rickshaw",
          "Carefully",
          "Ocean",
          "Earphones",
          "Cable"
        ]
      },
      {
        "en": "At home, she reads an app update about a baby elephant, a strong lion, and a quiet tiger in a wildlife park.",
        "bn": "বাসায় ফিরে সে একটি বন্যপ্রাণী পার্কের ছোট হাতি, শক্তিশালী সিংহ ও শান্ত বাঘ সম্পর্কে অ্যাপের আপডেট পড়ে।",
        "used_words": [
          "Update",
          "Elephant",
          "Lion",
          "Tiger"
        ]
      },
      {
        "en": "Then she eats one small piece of warm mango almost at six exactly before her light stretch.",
        "bn": "তারপর হালকা শরীরচর্চার আগে ঠিক ছয়টার কাছাকাছি সে এক ছোট টুকরো পাকা আম খায়।",
        "used_words": [
          "Piece",
          "Almost",
          "Exactly"
        ]
      },
      {
        "en": "She moves her knee and toe easily, keeps her chest tall, and takes a slow breath.",
        "bn": "সে সহজেই তার হাঁটু ও পায়ের আঙুল নাড়ায়, বুক সোজা রাখে এবং ধীরে শ্বাস নেয়।",
        "used_words": [
          "Knee",
          "Toe",
          "Easily",
          "Chest",
          "Breath"
        ]
      },
      {
        "en": "Finally, she rubs a cool towel on her cheek and lip, feeling glad that every bone rests comfortably tonight.",
        "bn": "শেষে সে তার গাল ও ঠোঁটে ঠান্ডা তোয়ালে বুলিয়ে খুশি হয় যে আজ রাতে শরীরের প্রতিটি হাড় আরামে বিশ্রাম পাচ্ছে।",
        "used_words": [
          "Cheek",
          "Lip",
          "Bone"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "নিয়মিত অভ্যাস, ক্রিয়া বিশেষণ (carefully, easily), সময় বলা এবং শরীরের অঙ্গের সাথে \"my / her\" ব্যবহার করা হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "he/she হলে ক্রিয়ার শেষে -s",
          "en": "Rina takes a rickshaw home.",
          "bn": "রিনা রিকশায় বাড়ি ফেরে।"
        },
        {
          "rule_bn": "কীভাবে কাজ হয়: carefully / easily",
          "en": "She moves her knee easily.",
          "bn": "সে সহজে তার হাঁটু নাড়ায়।"
        },
        {
          "rule_bn": "কার জিনিস: her / my",
          "en": "Her earphones and short cable.",
          "bn": "তার ইয়ারফোন ও ছোট কেবল।"
        },
        {
          "rule_bn": "ঠিক সময় ও পরিমাণ",
          "en": "Almost at six exactly.",
          "bn": "প্রায় ঠিক ছয়টায়।"
        }
      ],
      "easy_tip_bn": "প্রতিদিনের কাজ বলার সময় \"she/he\" হলে ভার্বের শেষে \"-s\" যোগ করতে ভুলো না!"
    },
    "conversions": [
      {
        "prompt_bn": "সে ধীরে একটি গভীর শ্বাস নেয়।",
        "expected_en": "She takes a deep breath slowly.",
        "accepted_variants": [
          "He takes a deep breath slowly."
        ],
        "required_keywords": [
          "breath",
          "slowly"
        ],
        "word_tiles": [
          "She",
          "takes",
          "a",
          "deep",
          "breath",
          "slowly",
          "chest",
          "lip"
        ]
      },
      {
        "prompt_bn": "এই সিংহটি সমুদ্রের কাছে থাকে না।",
        "expected_en": "This lion does not live near the ocean.",
        "accepted_variants": [
          "This lion doesn't live near the ocean."
        ],
        "required_keywords": [
          "lion",
          "ocean"
        ],
        "word_tiles": [
          "This",
          "lion",
          "does",
          "not",
          "live",
          "near",
          "the",
          "ocean",
          "tiger"
        ]
      },
      {
        "prompt_bn": "আমি এখন নতুন আপডেটটি পড়ছি।",
        "expected_en": "I am reading the new update now.",
        "accepted_variants": [
          "I read the new update now."
        ],
        "required_keywords": [
          "reading",
          "update"
        ],
        "word_tiles": [
          "I",
          "am",
          "reading",
          "the",
          "new",
          "update",
          "now",
          "cable",
          "piece"
        ]
      },
      {
        "prompt_bn": "তার গাল ও ঠোঁট পরিষ্কার।",
        "expected_en": "Her cheek and lip are clean.",
        "accepted_variants": [
          "His cheek and lip are clean."
        ],
        "required_keywords": [
          "cheek",
          "lip"
        ],
        "word_tiles": [
          "Her",
          "cheek",
          "and",
          "lip",
          "are",
          "clean",
          "bone",
          "knee"
        ]
      }
    ]
  },
  {
    "unit_id": "u029",
    "capstone_index": 0,
    "episode_title_en": "Unit 29 Story 1: Opening Day at the Corner Shop",
    "episode_title_bn": "ইউনিট ২৯ গল্প ১: কোণার দোকানের উদ্বোধনের দিন",
    "target_words": [
      "Skin",
      "Thumb",
      "Ancient",
      "Beyond",
      "Connection",
      "Generation",
      "Journey",
      "Opening day",
      "Steel",
      "Street artist",
      "Structure",
      "Survey",
      "Address",
      "Apparently",
      "Apply",
      "Broke",
      "Calling",
      "Cash",
      "Choose",
      "Corner"
    ],
    "story_lines": [
      {
        "en": "First, our shop journey begins on opening day at the sunny corner near an ancient brick gate.",
        "bn": "প্রথমে একটি প্রাচীন ইটের গেটের কাছে রোদেলা কোণায় উদ্বোধনের দিনে আমাদের দোকানের যাত্রা শুরু হয়।",
        "used_words": [
          "Journey",
          "Opening day",
          "Corner",
          "Ancient"
        ]
      },
      {
        "en": "A strong steel structure holds the sign, and our young generation feels a warm connection beyond business.",
        "bn": "একটি শক্ত ইস্পাতের কাঠামো সাইনবোর্ডটি ধরে রাখে, আর আমাদের তরুণ প্রজন্ম ব্যবসার বাইরেও এক উষ্ণ সম্পর্ক অনুভব করে।",
        "used_words": [
          "Steel",
          "Structure",
          "Generation",
          "Connection",
          "Beyond"
        ]
      },
      {
        "en": "Apparently, a friendly street artist paints bright colors near our address, and guests fill a quick survey.",
        "bn": "দৃশ্যত, একজন বন্ধুত্বপূর্ণ রাস্তার শিল্পী আমাদের ঠিকানার কাছে উজ্জ্বল রঙ করেন, এবং অতিথিরা দ্রুত একটি জরিপ পূরণ করেন।",
        "used_words": [
          "Apparently",
          "Street artist",
          "Address",
          "Survey"
        ]
      },
      {
        "en": "Customers often choose neat hand cream for dry skin and tap a thumb on our easy card reader or pay cash.",
        "bn": "ক্রেতারা প্রায়ই শুষ্ক ত্বকের জন্য সুন্দর হ্যান্ড ক্রিম বেছে নেয় এবং আমাদের সহজ কার্ড রিডারে বুড়ো আঙুল ছোঁয়ায় অথবা নগদ টাকা দেয়।",
        "used_words": [
          "Choose",
          "Skin",
          "Thumb",
          "Cash"
        ]
      },
      {
        "en": "Even when a fan is broke today, our calling stays open and neighbors can apply for weekend help anytime.",
        "bn": "আজ একটি ফ্যান ভাঙা থাকলেও আমাদের যোগাযোগ খোলা থাকে এবং প্রতিবেশীরা যেকোনো সময় সাপ্তাহিক সাহায্যের জন্য আবেদন করতে পারে।",
        "used_words": [
          "Broke",
          "Calling",
          "Apply"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "মালিকানা (our / my), কতবার ঘটে (often), অনুরোধ (can apply), এবং বাস্তব কথোপকথনের \"don't / doesn't\" নিয়ম এখানে একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "কার জিনিস: our / my",
          "en": "Our shop journey begins on opening day.",
          "bn": "উদ্বোধনের দিনে আমাদের দোকানের যাত্রা শুরু হয়।"
        },
        {
          "rule_bn": "প্রায়ই ঘটে: often",
          "en": "Customers often choose hand cream.",
          "bn": "ক্রেতারা প্রায়ই হ্যান্ড ক্রিম বেছে নেয়।"
        },
        {
          "rule_bn": "সামর্থ্য ও সুযোগ: can",
          "en": "Neighbors can apply for weekend help.",
          "bn": "প্রতিবেশীরা সাপ্তাহিক সাহায্যের জন্য আবেদন করতে পারে।"
        },
        {
          "rule_bn": "সঠিক অবস্থান: at / near",
          "en": "At the sunny corner near an ancient gate.",
          "bn": "প্রাচীন গেটের কাছে রোদেলা কোণায়।"
        }
      ],
      "easy_tip_bn": "\"our\" = আমাদের, \"often\" = প্রায়ই — দুটিই ছোট বাক্যকে জীবন্ত করে তোলে!"
    },
    "conversions": [
      {
        "prompt_bn": "আমাদের দোকানটি এই কোণার কাছে আছে।",
        "expected_en": "Our shop is near this corner.",
        "accepted_variants": [
          "Our store is near this corner."
        ],
        "required_keywords": [
          "our",
          "corner"
        ],
        "word_tiles": [
          "Our",
          "shop",
          "is",
          "near",
          "this",
          "corner",
          "cash",
          "address"
        ]
      },
      {
        "prompt_bn": "তুমি কি আমাকে তোমার ঠিকানা দিতে পারো?",
        "expected_en": "Can you give me your address?",
        "accepted_variants": [
          "Can you tell me your address?"
        ],
        "required_keywords": [
          "can",
          "address"
        ],
        "word_tiles": [
          "Can",
          "you",
          "give",
          "me",
          "your",
          "address",
          "survey",
          "cash"
        ]
      },
      {
        "prompt_bn": "সে সবসময় নগদ টাকা পছন্দ করে না।",
        "expected_en": "She doesn't always choose cash.",
        "accepted_variants": [
          "She does not always choose cash."
        ],
        "required_keywords": [
          "choose",
          "cash"
        ],
        "word_tiles": [
          "She",
          "doesn't",
          "always",
          "choose",
          "cash",
          "apply",
          "broke"
        ]
      },
      {
        "prompt_bn": "আমি একটি নতুন কাজের জন্য আবেদন করছি।",
        "expected_en": "I am applying for a new job.",
        "accepted_variants": [
          "I apply for a new job."
        ],
        "required_keywords": [
          "applying",
          "job"
        ],
        "word_tiles": [
          "I",
          "am",
          "applying",
          "for",
          "a",
          "new",
          "job",
          "survey",
          "steel"
        ]
      }
    ]
  },
  {
    "unit_id": "u029",
    "capstone_index": 1,
    "episode_title_en": "Unit 29 Story 2: A Street Artist Builds a Brand",
    "episode_title_bn": "ইউনিট ২৯ গল্প ২: একজন পথশিল্পীর ব্র্যান্ড গড়া",
    "target_words": [
      "Skin",
      "Thumb",
      "Ancient",
      "Beyond",
      "Connection",
      "Generation",
      "Journey",
      "Opening day",
      "Steel",
      "Street artist",
      "Structure",
      "Survey",
      "Address",
      "Apparently",
      "Apply",
      "Broke",
      "Calling",
      "Cash",
      "Choose",
      "Corner"
    ],
    "story_lines": [
      {
        "en": "Farid is a clever street artist. He starts a tiny studio journey near the park corner.",
        "bn": "ফরিদ একজন দক্ষ রাস্তার শিল্পী। সে পার্কের কোণে ছোট একটি স্টুডিও যাত্রা শুরু করে।",
        "used_words": [
          "Street artist",
          "Journey",
          "Corner"
        ]
      },
      {
        "en": "He paints warm ancient patterns on a steel structure so every generation sees a proud connection to art.",
        "bn": "সে একটি ইস্পাতের কাঠামোতে সুন্দর প্রাচীন নকশা আঁকে যাতে প্রতিটি প্রজন্ম শিল্পের সাথে এক গর্বের সম্পর্ক দেখে।",
        "used_words": [
          "Ancient",
          "Steel",
          "Structure",
          "Generation",
          "Connection"
        ]
      },
      {
        "en": "Apparently, his calling brings people from beyond the town to check the address and fill out a short survey.",
        "bn": "সম্ভবত তার ডাক বা আবেগ শহরের বাইরের মানুষদেরও ঠিকানা দেখে একটি ছোট জরিপ পূরণ করতে নিয়ে আসে।",
        "used_words": [
          "Apparently",
          "Calling",
          "Beyond",
          "Address",
          "Survey"
        ]
      },
      {
        "en": "On opening day, friends smile as they apply paint gently, wash color off skin and thumb, and help count cash.",
        "bn": "উদ্বোধনের দিনে বন্ধুরা হাসে যখন তারা আলতো করে রঙ লাগায়, ত্বক ও বুড়ো আঙুল থেকে রঙ ধোয় এবং নগদ টাকা গুনতে সাহায্য করে।",
        "used_words": [
          "Opening day",
          "Apply",
          "Skin",
          "Thumb",
          "Cash"
        ]
      },
      {
        "en": "Even when his old brush is broke, customers still choose his honest work. His heart stays bright.",
        "bn": "পুরনো তুলি ভাঙা থাকলেও ক্রেতারা তার সৎ কাজ বেছে নেয়। তার মন উজ্জ্বল থাকে।",
        "used_words": [
          "Broke",
          "Choose"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "মানুষের পেশা বলা, \"his\" মালিকানা, এবং \"because / when\" দিয়ে সহজ কারণ দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "কার কাজ: his / her",
          "en": "His calling brings people.",
          "bn": "তার ডাক মানুষকে নিয়ে আসে।"
        },
        {
          "rule_bn": "প্রতিদিনের সত্য: Present Simple",
          "en": "Customers choose his honest work.",
          "bn": "ক্রেতারা তার সৎ কাজ বেছে নেয়।"
        },
        {
          "rule_bn": "সময়ের কথা: on opening day",
          "en": "On opening day, friends smile.",
          "bn": "উদ্বোধনের দিনে বন্ধুরা হাসে।"
        },
        {
          "rule_bn": "অবস্থা বলা: is broke",
          "en": "Even when his old brush is broke.",
          "bn": "এমনকি তার পুরোনো তুলি ভাঙা হলেও।"
        }
      ],
      "easy_tip_bn": "\"on opening day\" ও \"at the corner\" — নির্দিষ্ট দিন ও জায়গায় ছোট preposition মনে রেখো!"
    },
    "conversions": [
      {
        "prompt_bn": "তিনি আমাদের শহরের একজন পথশিল্পী।",
        "expected_en": "He is a street artist in our town.",
        "accepted_variants": [
          "She is a street artist in our town."
        ],
        "required_keywords": [
          "street artist",
          "town"
        ],
        "word_tiles": [
          "He",
          "is",
          "a",
          "street",
          "artist",
          "in",
          "our",
          "town",
          "steel",
          "survey"
        ]
      },
      {
        "prompt_bn": "আমার পুরোনো কলমটি নষ্ট হয়ে গেছে।",
        "expected_en": "My old pen is broke.",
        "accepted_variants": [
          "The old pen is broke."
        ],
        "required_keywords": [
          "old",
          "pen",
          "broke"
        ],
        "word_tiles": [
          "My",
          "old",
          "pen",
          "is",
          "broke",
          "cash",
          "thumb",
          "skin"
        ]
      },
      {
        "prompt_bn": "আমরা একটি ছোট জরিপ করছি।",
        "expected_en": "We are doing a short survey.",
        "accepted_variants": [
          "We do a short survey."
        ],
        "required_keywords": [
          "survey"
        ],
        "word_tiles": [
          "We",
          "are",
          "doing",
          "a",
          "short",
          "survey",
          "corner",
          "ancient"
        ]
      },
      {
        "prompt_bn": "তারা এই নকশাটি বেছে নেয় না।",
        "expected_en": "They don't choose this design.",
        "accepted_variants": [
          "They do not choose this design."
        ],
        "required_keywords": [
          "choose",
          "design"
        ],
        "word_tiles": [
          "They",
          "don't",
          "choose",
          "this",
          "design",
          "cash",
          "beyond"
        ]
      }
    ]
  },
  {
    "unit_id": "u030",
    "capstone_index": 0,
    "episode_title_en": "Unit 30 Story 1: Lost ID on a Busy City Day",
    "episode_title_bn": "ইউনিট ৩০ গল্প ১: ব্যস্ত শহরের দিনে হারানো আইডি",
    "target_words": [
      "Corporate",
      "Faith",
      "Forgot",
      "ID",
      "Long-distance",
      "Loss",
      "Machine",
      "Page",
      "Regular",
      "Science",
      "Status",
      "Sugar",
      "Sweet",
      "Tried",
      "Wonderful",
      "Worth",
      "Police",
      "Belt",
      "Skirt",
      "Trousers"
    ],
    "story_lines": [
      {
        "en": "This morning, Kabir wears dark trousers with a neat belt, and his sister wears a blue skirt to a corporate science fair.",
        "bn": "আজ সকালে কবির একটি পরিপাটি বেল্টসহ গাঢ় প্যান্ট পরে, এবং তার বোন একটি কর্পোরেট বিজ্ঞান মেলায় নীল স্কার্ট পরে।",
        "used_words": [
          "Trousers",
          "Belt",
          "Skirt",
          "Corporate",
          "Science"
        ]
      },
      {
        "en": "At the gate, he sees he forgot his ID card and feels a sudden loss during his long-distance bus trip.",
        "bn": "গেটে সে দেখে সে তার আইডি কার্ড ভুলে গেছে এবং দূরপাল্লার বাস ভ্রমণে হঠাৎ ক্ষতি বোধ করে।",
        "used_words": [
          "Forgot",
          "ID",
          "Loss",
          "Long-distance"
        ]
      },
      {
        "en": "He keeps calm faith, uses a help machine with tried steps, and prints a fresh status page with help from the friendly police.",
        "bn": "সে শান্ত বিশ্বাস রাখে, পরীক্ষিত ধাপে সাহায্য যন্ত্র ব্যবহার করে এবং বন্ধুত্বপূর্ণ পুলিশের সাহায্যে একটি নতুন স্ট্যাটাস পাতা প্রিন্ট করে।",
        "used_words": [
          "Faith",
          "Tried",
          "Machine",
          "Status",
          "Page",
          "Police"
        ]
      },
      {
        "en": "After that, they take a regular tea break with just a little sugar and one sweet snack.",
        "bn": "এরপর তারা একটু চিনি ও একটি মিষ্টি নাশতাসহ নিয়মিত চায়ের বিরতি নেয়।",
        "used_words": [
          "Regular",
          "Sugar",
          "Sweet"
        ]
      },
      {
        "en": "By afternoon, Kabir smiles. The wonderful fair is worth every careful step.",
        "bn": "বিকেলে কবির হাসে। চমৎকার মেলাটি প্রতিটি যত্নশীল পদক্ষেপের যোগ্য।",
        "used_words": [
          "Wonderful",
          "Worth"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"never / usually\", নামের আগে গুণের শব্দ (regular, sweet), এবং \"police / trousers\"-এর সাথে বহুবচনের নিয়ম একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "গুণের শব্দ নামের আগে",
          "en": "A regular tea break.",
          "bn": "একটি নিয়মিত চায়ের বিরতি।"
        },
        {
          "rule_bn": "অতীতের সহজ কথা: forgot / tried",
          "en": "He forgot his ID and tried the machine.",
          "bn": "সে তার আইডি ভুলে গেল ও মেশিন চেষ্টা করল।"
        },
        {
          "rule_bn": "একসাথে বহুবচন: police / trousers",
          "en": "The police are helpful; trousers are dark.",
          "bn": "পুলিশ সাহায্যকারী; প্যান্ট গাঢ় রঙের।"
        },
        {
          "rule_bn": "অনুভূতি ও মূল্য: wonderful / worth",
          "en": "The wonderful fair is worth it.",
          "bn": "চমৎকার মেলাটি দারুণ সার্থক।"
        }
      ],
      "easy_tip_bn": "\"trousers\" ও \"police\"-এর পরে কখনো \"is\" নয়, সবসময় \"are\" ব্যবহার করো!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি আমার আইডি কার্ড ভুলে গেছি।",
        "expected_en": "I forgot my ID card.",
        "accepted_variants": [
          "I forgot my ID."
        ],
        "required_keywords": [
          "forgot",
          "id"
        ],
        "word_tiles": [
          "I",
          "forgot",
          "my",
          "ID",
          "card",
          "page",
          "belt",
          "sugar"
        ]
      },
      {
        "prompt_bn": "পুলিশ খুব সাহায্যকারী।",
        "expected_en": "The police are very helpful.",
        "accepted_variants": [
          "Police are very helpful."
        ],
        "required_keywords": [
          "police",
          "helpful"
        ],
        "word_tiles": [
          "The",
          "police",
          "are",
          "very",
          "helpful",
          "regular",
          "sweet"
        ]
      },
      {
        "prompt_bn": "আমি চায়ে কখনো বেশি চিনি নিই না।",
        "expected_en": "I never take too much sugar in tea.",
        "accepted_variants": [
          "I never put too much sugar in tea."
        ],
        "required_keywords": [
          "never",
          "sugar",
          "tea"
        ],
        "word_tiles": [
          "I",
          "never",
          "take",
          "too",
          "much",
          "sugar",
          "in",
          "tea",
          "sweet"
        ]
      },
      {
        "prompt_bn": "আমার কালো প্যান্টটি পরিষ্কার।",
        "expected_en": "My black trousers are clean.",
        "accepted_variants": [
          "The black trousers are clean."
        ],
        "required_keywords": [
          "trousers",
          "clean"
        ],
        "word_tiles": [
          "My",
          "black",
          "trousers",
          "are",
          "clean",
          "skirt",
          "belt"
        ]
      }
    ]
  },
  {
    "unit_id": "u030",
    "capstone_index": 1,
    "episode_title_en": "Unit 30 Story 2: A Regular City Cafe Morning",
    "episode_title_bn": "ইউনিট ৩০ গল্প ২: শহরের ক্যাফেতে নিয়মিত সকাল",
    "target_words": [
      "Corporate",
      "Faith",
      "Forgot",
      "ID",
      "Long-distance",
      "Loss",
      "Machine",
      "Page",
      "Regular",
      "Science",
      "Status",
      "Sugar",
      "Sweet",
      "Tried",
      "Wonderful",
      "Worth",
      "Police",
      "Belt",
      "Skirt",
      "Trousers"
    ],
    "story_lines": [
      {
        "en": "Usually, Mila takes a regular walk past the corporate office tower in clean trousers, a neat belt, and a warm science book.",
        "bn": "সাধারণত মিলা পরিষ্কার প্যান্ট, সুন্দর বেল্ট ও একটি ভালো বিজ্ঞানের বই নিয়ে কর্পোরেট অফিস টাওয়ারের পাশ দিয়ে নিয়মিত হাঁটে।",
        "used_words": [
          "Regular",
          "Corporate",
          "Trousers",
          "Belt",
          "Science"
        ]
      },
      {
        "en": "Today her friend in a green skirt visits from a long-distance town and forgets nothing except one office ID.",
        "bn": "আজ সবুজ স্কার্ট পরা তার বন্ধু দূরপাল্লার শহর থেকে আসে এবং একটি অফিস আইডি ছাড়া কিছুই ভোলে না।",
        "used_words": [
          "Skirt",
          "Long-distance",
          "ID"
        ]
      },
      {
        "en": "She checks her bag, sees she forgot her ticket too, yet she keeps faith after a small loss and checks the status page.",
        "bn": "সে তার ব্যাগ দেখে, বুঝতে পারে সেও টিকিট ভুলে গেছে, তবুও ছোট ক্ষতির পর বিশ্বাস রাখে এবং স্ট্যাটাস পাতাটি দেখে।",
        "used_words": [
          "Forgot",
          "Faith",
          "Loss",
          "Status",
          "Page"
        ]
      },
      {
        "en": "The police point them to a cafe machine, and they enjoy a tried warm tea with a sweet spoon of sugar.",
        "bn": "পুলিশ তাদের একটি ক্যাফে মেশিনের দিকে দেখান, এবং তারা মিষ্টি চামচ চিনিসহ একটি পরীক্ষিত গরম চা উপভোগ করে।",
        "used_words": [
          "Police",
          "Machine",
          "Tried",
          "Sweet",
          "Sugar"
        ]
      },
      {
        "en": "Sitting together, they agree the wonderful morning is truly worth the early wake-up.",
        "bn": "একসাথে বসে তারা একমত হয় যে চমৎকার সকালটি সত্যিই ভোরে ওঠার যোগ্য।",
        "used_words": [
          "Wonderful",
          "Worth"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "সাধারণ অভ্যাস (usually), বহুবচন শব্দ (trousers, police), ও নামের আগের বর্ণনা (wonderful morning) সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "সাধারণ অভ্যাস: usually",
          "en": "Usually, Mila takes a regular walk.",
          "bn": "সাধারণত মিলা নিয়মিত হাঁটতে যায়।"
        },
        {
          "rule_bn": "গুণের শব্দ: wonderful / sweet",
          "en": "The wonderful morning is worth it.",
          "bn": "চমৎকার সকালটি দারুণ সার্থক।"
        },
        {
          "rule_bn": "একসাথে বহুবচন: police",
          "en": "The police point them to a cafe.",
          "bn": "পুলিশ তাদের একটি ক্যাফে দেখান।"
        },
        {
          "rule_bn": "সঠিক শব্দ: sugar / machine",
          "en": "A sweet spoon of sugar.",
          "bn": "এক মিষ্টি চামচ চিনি।"
        }
      ],
      "easy_tip_bn": "\"usually\" বাক্যের একদম শুরুতেও বসাতে পারো (Usually, I walk...)!"
    },
    "conversions": [
      {
        "prompt_bn": "সাধারণত আমি নিয়মিত সকালে হাঁটি।",
        "expected_en": "Usually, I take a regular morning walk.",
        "accepted_variants": [
          "I usually take a regular morning walk."
        ],
        "required_keywords": [
          "usually",
          "regular",
          "walk"
        ],
        "word_tiles": [
          "Usually",
          "I",
          "take",
          "a",
          "regular",
          "morning",
          "walk",
          "status"
        ]
      },
      {
        "prompt_bn": "এই চায়ে মিষ্টি চিনি আছে।",
        "expected_en": "This tea has sweet sugar.",
        "accepted_variants": [
          "There is sweet sugar in this tea."
        ],
        "required_keywords": [
          "sweet",
          "sugar"
        ],
        "word_tiles": [
          "This",
          "tea",
          "has",
          "sweet",
          "sugar",
          "machine",
          "loss"
        ]
      },
      {
        "prompt_bn": "মেশিনটি আজ ভালো কাজ করছে।",
        "expected_en": "The machine is working well today.",
        "accepted_variants": [
          "This machine works well today."
        ],
        "required_keywords": [
          "machine",
          "working"
        ],
        "word_tiles": [
          "The",
          "machine",
          "is",
          "working",
          "well",
          "today",
          "status",
          "page"
        ]
      },
      {
        "prompt_bn": "এই বিজ্ঞান বইটি সত্যিই পড়ার যোগ্য।",
        "expected_en": "This science book is really worth reading.",
        "accepted_variants": [
          "This science book is worth reading."
        ],
        "required_keywords": [
          "science",
          "worth"
        ],
        "word_tiles": [
          "This",
          "science",
          "book",
          "is",
          "really",
          "worth",
          "reading",
          "wonderful"
        ]
      }
    ]
  },
  {
    "unit_id": "u031",
    "capstone_index": 0,
    "episode_title_en": "Unit 31 Story 1: An Honest Talk in the Kitchen",
    "episode_title_bn": "ইউনিট ৩১ গল্প ১: রান্নাঘরে একটি সৎ আলাপ",
    "target_words": [
      "Boots",
      "Collar",
      "Sandals",
      "Sheet",
      "Sleeve",
      "Slippers",
      "Circle",
      "Silver",
      "Square",
      "Triangle",
      "Agree",
      "Avoid",
      "Base",
      "Digital",
      "Drama",
      "Drama queen",
      "Financial",
      "Grammar",
      "Honest",
      "Kitchen"
    ],
    "story_lines": [
      {
        "en": "First, my sister puts her boots and sandals near the door, wears soft slippers, and walks into our sunny kitchen.",
        "bn": "প্রথমে আমার বোন তার বুট ও স্যান্ডেল দরজার কাছে রেখে নরম স্লিপার পরে রোদেলা রান্নাঘরে ঢোকে।",
        "used_words": [
          "Boots",
          "Sandals",
          "Slippers",
          "Kitchen"
        ]
      },
      {
        "en": "She fixes her white collar and neat sleeve, then spreads a clean paper sheet across the table base.",
        "bn": "সে তার সাদা কলার ও পরিপাটি হাতা ঠিক করে, তারপর টেবিলের ভিত্তিতে একটি পরিষ্কার কাগজের শিট বিছায়।",
        "used_words": [
          "Collar",
          "Sleeve",
          "Sheet",
          "Base"
        ]
      },
      {
        "en": "Using a shiny silver pen, she draws a circle, a square, and a triangle beside her grammar notes.",
        "bn": "একটি চকচকে রূপালি কলম দিয়ে সে তার ব্যাকরণ নোটের পাশে একটি বৃত্ত, একটি বর্গ এবং একটি ত্রিভুজ আঁকে।",
        "used_words": [
          "Silver",
          "Circle",
          "Square",
          "Triangle",
          "Grammar"
        ]
      },
      {
        "en": "Then we have an honest digital budget talk to avoid any financial drama during our weekend trip.",
        "bn": "তারপর সাপ্তাহিক ভ্রমণে যেকোনো আর্থিক নাটক এড়াতে আমরা একটি সৎ ডিজিটাল বাজেট আলাপ করি।",
        "used_words": [
          "Honest",
          "Digital",
          "Avoid",
          "Financial",
          "Drama"
        ]
      },
      {
        "en": "I laugh and agree she is never a drama queen when we plan calmly together.",
        "bn": "আমি হেসে একমত হই যে আমরা শান্তভাবে পরিকল্পনা করলে সে কখনো নাটকীয় হয় না।",
        "used_words": [
          "Agree",
          "Drama queen"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "একবচন/বহুবচন (sheet is / boots are), মতামত (I agree / avoid), এবং \"honest\"-এর আগে \"an\" ব্যবহার করা হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "একবচন ও বহুবচন",
          "en": "Boots and sandals near the door.",
          "bn": "দরজার কাছে বুট ও স্যান্ডেল।"
        },
        {
          "rule_bn": "মতামত জানানো: agree / avoid",
          "en": "I agree; we avoid drama.",
          "bn": "আমি একমত; আমরা নাটক এড়াই।"
        },
        {
          "rule_bn": "স্বরধ্বনির আগে \"an\"",
          "en": "An honest digital talk.",
          "bn": "একটি সৎ ডিজিটাল আলাপ।"
        },
        {
          "rule_bn": "আকার ও রঙ নামের আগে",
          "en": "A shiny silver pen.",
          "bn": "একটি চকচকে রূপালি কলম।"
        }
      ],
      "easy_tip_bn": "\"honest\"-এ \"h\" উচ্চারিত হয় না — তাই সবসময় বলো \"an honest talk\"!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি পরিষ্কার শিট ও আমার বুট প্রস্তুত।",
        "expected_en": "A clean sheet and my boots are ready.",
        "accepted_variants": [
          "The sheet is clean and my boots are ready."
        ],
        "required_keywords": [
          "sheet",
          "boots",
          "ready"
        ],
        "word_tiles": [
          "A",
          "clean",
          "sheet",
          "and",
          "my",
          "boots",
          "are",
          "ready",
          "slippers"
        ]
      },
      {
        "prompt_bn": "তুমি কি বৃত্ত নাকি বর্গ পছন্দ করো?",
        "expected_en": "Do you like the circle or the square?",
        "accepted_variants": [
          "Do you prefer a circle or a square?"
        ],
        "required_keywords": [
          "circle",
          "square"
        ],
        "word_tiles": [
          "Do",
          "you",
          "like",
          "the",
          "circle",
          "or",
          "the",
          "square",
          "triangle"
        ]
      },
      {
        "prompt_bn": "আমি তোমার সৎ কথার সাথে একমত।",
        "expected_en": "I agree with your honest words.",
        "accepted_variants": [
          "I agree with you."
        ],
        "required_keywords": [
          "agree",
          "honest"
        ],
        "word_tiles": [
          "I",
          "agree",
          "with",
          "your",
          "honest",
          "words",
          "grammar",
          "avoid"
        ]
      },
      {
        "prompt_bn": "আমরা রান্নাঘরে ব্যাকরণ অনুশীলন করছি।",
        "expected_en": "We are practicing grammar in the kitchen.",
        "accepted_variants": [
          "We practice grammar in the kitchen."
        ],
        "required_keywords": [
          "grammar",
          "kitchen"
        ],
        "word_tiles": [
          "We",
          "are",
          "practicing",
          "grammar",
          "in",
          "the",
          "kitchen",
          "silver"
        ]
      }
    ]
  },
  {
    "unit_id": "u031",
    "capstone_index": 1,
    "episode_title_en": "Unit 31 Story 2: Shapes and Digital Study Notes",
    "episode_title_bn": "ইউনিট ৩১ গল্প ২: আকার ও ডিজিটাল পড়ার নোট",
    "target_words": [
      "Boots",
      "Collar",
      "Sandals",
      "Sheet",
      "Sleeve",
      "Slippers",
      "Circle",
      "Silver",
      "Square",
      "Triangle",
      "Agree",
      "Avoid",
      "Base",
      "Digital",
      "Drama",
      "Drama queen",
      "Financial",
      "Grammar",
      "Honest",
      "Kitchen"
    ],
    "story_lines": [
      {
        "en": "Before breakfast in the kitchen, Sami drops his muddy boots and wet sandals outside and switches to dry slippers.",
        "bn": "রান্নাঘরে সকালের নাশতার আগে সামি তার কাদামাখা বুট ও ভেজা স্যান্ডেল বাইরে রাখে এবং শুকনো স্লিপার পরে।",
        "used_words": [
          "Kitchen",
          "Boots",
          "Slippers",
          "Sandals"
        ]
      },
      {
        "en": "He folds his blue sleeve, checks his shirt collar, and opens a bright digital lesson on one clean sheet.",
        "bn": "সে তার নীল হাতা ভাঁজ করে, শার্টের কলার দেখে এবং একটি পরিষ্কার পাতায় উজ্জ্বল ডিজিটাল পাঠ খোলে।",
        "used_words": [
          "Sleeve",
          "Collar",
          "Digital",
          "Sheet"
        ]
      },
      {
        "en": "On the lesson base, a silver circle, a tiny square, and a neat triangle explain basic grammar steps clearly.",
        "bn": "পাঠের নিচের অংশে একটি রূপালি বৃত্ত, ছোট বর্গ ও সুন্দর ত্রিভুজ সহজ ব্যাকরণের ধাপগুলো স্পষ্টভাবে বোঝায়।",
        "used_words": [
          "Base",
          "Silver",
          "Circle",
          "Square",
          "Triangle",
          "Grammar"
        ]
      },
      {
        "en": "His parents agree that learning early helps avoid financial stress and silly drama later.",
        "bn": "তার মা-বাবা একমত যে আগেভাগে শিখলে পরে আর্থিক চাপ ও অহেতুক নাটক এড়ানো যায়।",
        "used_words": [
          "Agree",
          "Avoid",
          "Financial",
          "Drama"
        ]
      },
      {
        "en": "With an honest smile, his cousin jokes that Sami is never a drama queen about homework.",
        "bn": "একটি সৎ হাসি নিয়ে তার কাজিন মজা করে বলে বাড়ির কাজ নিয়ে সামি কখনো নাটকীয় হয় না।",
        "used_words": [
          "Honest",
          "Drama queen"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "বাক্যে পছন্দ, একবচন/বহুবচন, \"an honest\" ও \"agree / avoid\" ব্যবহার করে সহজ পারিবারিক কথোপকথন সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "স্বরধ্বনির আগে \"an\"",
          "en": "With an honest smile.",
          "bn": "একটি সৎ হাসি নিয়ে।"
        },
        {
          "rule_bn": "মতামত জানানো: agree",
          "en": "His parents agree that learning helps.",
          "bn": "তার মা-বাবা একমত যে শেখা সাহায্য করে।"
        },
        {
          "rule_bn": "নেতিবাচক অভ্যাস: never",
          "en": "Sami is never a drama queen.",
          "bn": "সামি কখনো নাটকীয় হয় না।"
        },
        {
          "rule_bn": "জুতার বহুবচন: boots / sandals / slippers",
          "en": "Muddy boots and dry slippers.",
          "bn": "কাদামাখা বুট ও শুকনো স্লিপার।"
        }
      ],
      "easy_tip_bn": "\"avoid + নাম\" = এড়িয়ে চলা (avoid drama)!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি একটি রূপালি ত্রিভুজ আঁকছি।",
        "expected_en": "I am drawing a silver triangle.",
        "accepted_variants": [
          "I draw a silver triangle."
        ],
        "required_keywords": [
          "silver",
          "triangle"
        ],
        "word_tiles": [
          "I",
          "am",
          "drawing",
          "a",
          "silver",
          "triangle",
          "circle",
          "square"
        ]
      },
      {
        "prompt_bn": "আমরা সাধারণত নাটক এড়িয়ে চলি।",
        "expected_en": "We usually avoid drama.",
        "accepted_variants": [
          "Usually we avoid drama."
        ],
        "required_keywords": [
          "usually",
          "avoid",
          "drama"
        ],
        "word_tiles": [
          "We",
          "usually",
          "avoid",
          "drama",
          "agree",
          "honest",
          "sheet"
        ]
      },
      {
        "prompt_bn": "আমার স্যান্ডেলগুলো দরজার বাইরে আছে।",
        "expected_en": "My sandals are outside the door.",
        "accepted_variants": [
          "The sandals are outside the door."
        ],
        "required_keywords": [
          "sandals",
          "outside"
        ],
        "word_tiles": [
          "My",
          "sandals",
          "are",
          "outside",
          "the",
          "door",
          "boots",
          "slippers"
        ]
      },
      {
        "prompt_bn": "এই শার্টটির কলারটি খুব পরিষ্কার।",
        "expected_en": "The collar of this shirt is very clean.",
        "accepted_variants": [
          "This shirt collar is very clean."
        ],
        "required_keywords": [
          "collar",
          "clean"
        ],
        "word_tiles": [
          "The",
          "collar",
          "of",
          "this",
          "shirt",
          "is",
          "very",
          "clean",
          "sleeve"
        ]
      }
    ]
  },
  {
    "unit_id": "u032",
    "capstone_index": 0,
    "episode_title_en": "Unit 32 Story 1: Growing Peace Step by Step",
    "episode_title_bn": "ইউনিট ৩২ গল্প ১: ধাপে ধাপে শান্তি গড়ে তোলা",
    "target_words": [
      "Knowledge",
      "Leaves",
      "Planet",
      "Reaction",
      "Domestic",
      "Draw",
      "Growth",
      "Memory",
      "Pressure",
      "Signal",
      "Solo",
      "Surface",
      "At last",
      "Day by day",
      "Little by little",
      "Step by step",
      "As soon as possible",
      "At least",
      "Best wishes",
      "By the way"
    ],
    "story_lines": [
      {
        "en": "First, our class builds knowledge about keeping our planet surface green with fresh leaves.",
        "bn": "প্রথমে আমাদের শ্রেণি তাজা পাতা দিয়ে পৃথিবীর পৃষ্ঠ সবুজ রাখার জ্ঞান গড়ে তোলে।",
        "used_words": [
          "Knowledge",
          "Planet",
          "Surface",
          "Leaves"
        ]
      },
      {
        "en": "Sometimes small domestic arguments create pressure, yet we draw calm ideas, not a sharp reaction.",
        "bn": "কখনো ছোট ঘরোয়া তর্ক চাপ সৃষ্টি করে, তবুও আমরা কড়া প্রতিক্রিয়া নয়, শান্ত ভাবনা আঁকি।",
        "used_words": [
          "Domestic",
          "Pressure",
          "Draw",
          "Reaction"
        ]
      },
      {
        "en": "By the way, even a solo learner finds real growth and happy memory when practicing step by step.",
        "bn": "যাই হোক, এমনকি একজন একাকী শিক্ষার্থীও ধাপে ধাপে অনুশীলন করলে আসল বৃদ্ধি ও আনন্দের স্মৃতি খুঁজে পায়।",
        "used_words": [
          "By the way",
          "Solo",
          "Growth",
          "Memory",
          "Step by step"
        ]
      },
      {
        "en": "Day by day and little by little, we wait for a friendly signal and reply as soon as possible.",
        "bn": "দিনে দিনে ও অল্প অল্প করে আমরা বন্ধুত্বপূর্ণ সংকেতের অপেক্ষা করি এবং যত দ্রুত সম্ভব উত্তর দিই।",
        "used_words": [
          "Day by day",
          "Little by little",
          "Signal",
          "As soon as possible"
        ]
      },
      {
        "en": "At last, at least one kind word brings peace, so we close our note with warm best wishes.",
        "bn": "অবশেষে অন্তত একটি সদয় কথা শান্তি নিয়ে আসে, তাই আমরা উষ্ণ শুভকামনা দিয়ে আমাদের নোট শেষ করি।",
        "used_words": [
          "At last",
          "At least",
          "Best wishes"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "মালিকানা (our planet), মাঝে মাঝে (sometimes), ধারাবাহিকতা (Step by step), এবং ভদ্র সংযোগ (By the way / Best wishes) একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "সবার জিনিস: our",
          "en": "Our class builds knowledge.",
          "bn": "আমাদের ক্লাস জ্ঞান গড়ে তোলে।"
        },
        {
          "rule_bn": "মাঝে মাঝে: sometimes",
          "en": "Sometimes domestic talks create pressure.",
          "bn": "মাঝে মাঝে ঘরোয়া কথা চাপ তৈরি করে।"
        },
        {
          "rule_bn": "ধারাবাহিকতা: Step by step",
          "en": "Practicing step by step.",
          "bn": "ধাপে ধাপে অনুশীলন করা।"
        },
        {
          "rule_bn": "ভদ্র সংযোগ: By the way / Best wishes",
          "en": "We close with warm best wishes.",
          "bn": "আমরা উষ্ণ শুভকামনা দিয়ে শেষ করি।"
        }
      ],
      "easy_tip_bn": "\"Step by step\", \"Day by day\", \"Little by little\" — যেকোনো ভালো অভ্যাস বোঝাতে এগুলো খুব কাজের!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি ধাপে ধাপে ইংরেজি শিখছি।",
        "expected_en": "I am learning English step by step.",
        "accepted_variants": [
          "I learn English step by step."
        ],
        "required_keywords": [
          "english",
          "step by step"
        ],
        "word_tiles": [
          "I",
          "am",
          "learning",
          "English",
          "step",
          "by",
          "step",
          "growth",
          "planet"
        ]
      },
      {
        "prompt_bn": "অন্তত আমরা এখন শান্তভাবে কথা বলছি।",
        "expected_en": "At least we are talking calmly now.",
        "accepted_variants": [
          "At least we talk calmly now."
        ],
        "required_keywords": [
          "at least",
          "calmly"
        ],
        "word_tiles": [
          "At",
          "least",
          "we",
          "are",
          "talking",
          "calmly",
          "now",
          "signal"
        ]
      },
      {
        "prompt_bn": "দয়া করে যত দ্রুত সম্ভব উত্তর দাও।",
        "expected_en": "Please reply as soon as possible.",
        "accepted_variants": [
          "Reply as soon as possible."
        ],
        "required_keywords": [
          "reply",
          "as soon as possible"
        ],
        "word_tiles": [
          "Please",
          "reply",
          "as",
          "soon",
          "as",
          "possible",
          "best",
          "wishes"
        ]
      },
      {
        "prompt_bn": "যাই হোক, তোমাকে অনেক শুভকামনা!",
        "expected_en": "By the way, best wishes to you!",
        "accepted_variants": [
          "By the way, best wishes!"
        ],
        "required_keywords": [
          "by the way",
          "best wishes"
        ],
        "word_tiles": [
          "By",
          "the",
          "way",
          "best",
          "wishes",
          "to",
          "you",
          "memory"
        ]
      }
    ]
  },
  {
    "unit_id": "u032",
    "capstone_index": 1,
    "episode_title_en": "Unit 32 Story 2: A Calm Signal After Pressure",
    "episode_title_bn": "ইউনিট ৩২ গল্প ২: চাপের পর শান্ত সংকেত",
    "target_words": [
      "Knowledge",
      "Leaves",
      "Planet",
      "Reaction",
      "Domestic",
      "Draw",
      "Growth",
      "Memory",
      "Pressure",
      "Signal",
      "Solo",
      "Surface",
      "At last",
      "Day by day",
      "Little by little",
      "Step by step",
      "As soon as possible",
      "At least",
      "Best wishes",
      "By the way"
    ],
    "story_lines": [
      {
        "en": "Sometimes a solo project puts too much pressure on a young student inside a busy domestic home.",
        "bn": "মাঝে মাঝে একটি একক প্রজেক্ট ব্যস্ত ঘরোয়া পরিবেশে একজন তরুণ শিক্ষার্থীর ওপর বেশি চাপ ফেলে।",
        "used_words": [
          "Solo",
          "Pressure",
          "Domestic"
        ]
      },
      {
        "en": "So Tania sits under green tree leaves to draw a quiet picture of our blue planet surface.",
        "bn": "তাই তানিয়া আমাদের নীল গ্রহের উপরিভাগের একটি শান্ত ছবি আঁকতে সবুজ গাছের পাতার নিচে বসে।",
        "used_words": [
          "Leaves",
          "Draw",
          "Planet",
          "Surface"
        ]
      },
      {
        "en": "She knows real knowledge and inner growth come day by day, little by little, and step by step.",
        "bn": "সে জানে আসল জ্ঞান ও ভেতরের বৃদ্ধি আসে দিনে দিনে, অল্প অল্প করে ও ধাপে ধাপে।",
        "used_words": [
          "Knowledge",
          "Growth",
          "Day by day",
          "Little by little",
          "Step by step"
        ]
      },
      {
        "en": "When her friend sends a kind signal, not an angry reaction, she replies as soon as possible.",
        "bn": "তার বন্ধু রাগান্বিত প্রতিক্রিয়া নয়, সদয় সংকেত পাঠালে সে যত দ্রুত সম্ভব উত্তর দেয়।",
        "used_words": [
          "Signal",
          "Reaction",
          "As soon as possible"
        ]
      },
      {
        "en": "At last, at least her sweet memory feels bright, and, by the way, she writes best wishes to all her friends.",
        "bn": "অবশেষে অন্তত তার মিষ্টি স্মৃতি উজ্জ্বল লাগে, আর যাই হোক, সে তার সব বন্ধুকে শুভকামনা লেখে।",
        "used_words": [
          "At last",
          "At least",
          "Memory",
          "By the way",
          "Best wishes"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "অভ্যাস (sometimes), কার জিনিস (our / her), এবং প্রতিদিনের সুন্দর সংযোগ বাক্যাংশগুলো যুক্ত করা হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "মাঝে মাঝে: sometimes",
          "en": "Sometimes a solo project brings pressure.",
          "bn": "মাঝে মাঝে একক প্রজেক্ট চাপ আনে।"
        },
        {
          "rule_bn": "মালিকানা: our / her",
          "en": "Her friend sends a kind signal.",
          "bn": "তার বন্ধু একটি সদয় সংকেত পাঠায়।"
        },
        {
          "rule_bn": "ধীরে উন্নতি: Little by little",
          "en": "Growth comes little by little.",
          "bn": "অল্প অল্প করে বৃদ্ধি আসে।"
        },
        {
          "rule_bn": "ভদ্র শেষ কথা: Best wishes",
          "en": "She writes best wishes.",
          "bn": "সে শুভকামনা লেখে।"
        }
      ],
      "easy_tip_bn": "\"At last\" (অবশেষে) আর \"At least\" (অন্তত) — বানানের পার্থক্যটি মন দিয়ে দেখো!"
    },
    "conversions": [
      {
        "prompt_bn": "আমাদের গ্রহটি দিনে দিনে পরিষ্কার হচ্ছে।",
        "expected_en": "Our planet is getting clean day by day.",
        "accepted_variants": [
          "Our planet gets clean day by day."
        ],
        "required_keywords": [
          "planet",
          "day by day"
        ],
        "word_tiles": [
          "Our",
          "planet",
          "is",
          "getting",
          "clean",
          "day",
          "by",
          "day",
          "leaves"
        ]
      },
      {
        "prompt_bn": "অল্প অল্প করে আমার জ্ঞান বাড়ছে।",
        "expected_en": "Little by little my knowledge is growing.",
        "accepted_variants": [
          "My knowledge is growing little by little."
        ],
        "required_keywords": [
          "little by little",
          "knowledge"
        ],
        "word_tiles": [
          "Little",
          "by",
          "little",
          "my",
          "knowledge",
          "is",
          "growing",
          "growth"
        ]
      },
      {
        "prompt_bn": "অবশেষে আমি একটি স্পষ্ট সংকেত দেখি।",
        "expected_en": "At last I see a clear signal.",
        "accepted_variants": [
          "I see a clear signal at last."
        ],
        "required_keywords": [
          "at last",
          "signal"
        ],
        "word_tiles": [
          "At",
          "last",
          "I",
          "see",
          "a",
          "clear",
          "signal",
          "saw",
          "reaction"
        ]
      },
      {
        "prompt_bn": "আমি একটি সবুজ পাতা আঁকছি।",
        "expected_en": "I am drawing a green leaf.",
        "accepted_variants": [
          "I draw a green leaf."
        ],
        "required_keywords": [
          "drawing",
          "leaf"
        ],
        "word_tiles": [
          "I",
          "am",
          "drawing",
          "a",
          "green",
          "leaf",
          "surface",
          "solo"
        ]
      }
    ]
  },
  {
    "unit_id": "u033",
    "capstone_index": 0,
    "episode_title_en": "Unit 33 Story 1: Breakfast Surprise in the Kitchen",
    "episode_title_bn": "ইউনিট ৩৩ গল্প ১: রান্নাঘরে সকালের চমক",
    "target_words": [
      "Congratulations",
      "Never mind",
      "Crime",
      "Emergency",
      "Environment",
      "Interview",
      "Mistake",
      "Mobile",
      "Route",
      "Security",
      "Technical",
      "Kettle",
      "Napkin",
      "Refrigerator",
      "Stove",
      "Teapot",
      "Tray",
      "Curry",
      "Honey",
      "Omelet"
    ],
    "story_lines": [
      {
        "en": "First, Mom hears good news on my mobile about a clean environment interview and shouts, “Congratulations!”",
        "bn": "প্রথমে আমার মোবাইলে পরিচ্ছন্ন পরিবেশের সাক্ষাৎকারের সুখবর শুনে মা চিৎকার করে বলেন, “অভিনন্দন!”",
        "used_words": [
          "Mobile",
          "Environment",
          "Interview",
          "Congratulations"
        ]
      },
      {
        "en": "I check the safe route and security note online, fixing one tiny technical mistake without any emergency or crime drama.",
        "bn": "কোনো জরুরি অবস্থা বা অপরাধের নাটক ছাড়াই আমি অনলাইনে নিরাপদ পথ ও নিরাপত্তার নোট দেখি এবং একটি ছোট প্রযুক্তিগত ভুল ঠিক করি।",
        "used_words": [
          "Route",
          "Security",
          "Technical",
          "Mistake",
          "Emergency",
          "Crime"
        ]
      },
      {
        "en": "Then Dad jokes, “Never mind the slip!” and heats water in a bright kettle beside our kitchen stove.",
        "bn": "তারপর বাবা মজা করে বলেন, \"ভুলটা কিছু না!\" এবং রান্নাঘরের চুলার পাশে উজ্জ্বল কেটলিতে পানি গরম করেন।",
        "used_words": [
          "Never mind",
          "Kettle",
          "Stove"
        ]
      },
      {
        "en": "Next to the refrigerator, he pours tea from a warm teapot onto a neat tray with a clean white napkin.",
        "bn": "ফ্রিজের পাশে তিনি উষ্ণ টিপট থেকে পরিষ্কার সাদা ন্যাপকিনসহ পরিপাটি ট্রেতে চা ঢালেন।",
        "used_words": [
          "Refrigerator",
          "Teapot",
          "Tray",
          "Napkin"
        ]
      },
      {
        "en": "Finally, we celebrate together with spicy curry, sweet golden honey, and a soft hot omelet.",
        "bn": "শেষে আমরা ঝাল তরকারি, মিষ্টি সোনালি মধু ও নরম গরম অমলেট দিয়ে একসাথে উদযাপন করি।",
        "used_words": [
          "Curry",
          "Honey",
          "Omelet"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "অভিনন্দন/সান্ত্বনা (Congratulations / Never mind), জিনিসের অবস্থান (next to / beside), এবং প্রতিদিনের সহজ কাজ একসাথে দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "আনন্দ ও সান্ত্বনা",
          "en": "Congratulations! / Never mind!",
          "bn": "অভিনন্দন! / কিছু মনে কোরো না!"
        },
        {
          "rule_bn": "পাশে অবস্থান: next to / beside",
          "en": "Next to the refrigerator.",
          "bn": "ফ্রিজের পাশে।"
        },
        {
          "rule_bn": "কোনো কিছু দিয়ে: with",
          "en": "With a clean white napkin.",
          "bn": "একটি পরিষ্কার সাদা ন্যাপকিনসহ।"
        },
        {
          "rule_bn": "ছোট চলমান কাজ",
          "en": "He heats water in a kettle.",
          "bn": "তিনি কেটলিতে পানি গরম করেন।"
        }
      ],
      "easy_tip_bn": "\"Next to\" মানে \"একদম পাশে\" — রান্নাঘরের জিনিস দেখাতে দারুণ সহজ!"
    },
    "conversions": [
      {
        "prompt_bn": "অভিনন্দন! তুমি খুব ভালো করছ।",
        "expected_en": "Congratulations! You are doing very well.",
        "accepted_variants": [
          "Congratulations, you are doing well!"
        ],
        "required_keywords": [
          "congratulations",
          "doing"
        ],
        "word_tiles": [
          "Congratulations",
          "You",
          "are",
          "doing",
          "very",
          "well",
          "mistake",
          "tray"
        ]
      },
      {
        "prompt_bn": "কিছু মনে কোরো না, এটা ছোট একটা ভুল।",
        "expected_en": "Never mind, it is a small mistake.",
        "accepted_variants": [
          "Never mind, it is just a small mistake."
        ],
        "required_keywords": [
          "never mind",
          "mistake"
        ],
        "word_tiles": [
          "Never",
          "mind",
          "it",
          "is",
          "a",
          "small",
          "mistake",
          "route"
        ]
      },
      {
        "prompt_bn": "টিপটটি চুলার পাশে আছে।",
        "expected_en": "The teapot is next to the stove.",
        "accepted_variants": [
          "The teapot is beside the stove."
        ],
        "required_keywords": [
          "teapot",
          "stove"
        ],
        "word_tiles": [
          "The",
          "teapot",
          "is",
          "next",
          "to",
          "the",
          "stove",
          "kettle"
        ]
      },
      {
        "prompt_bn": "আমি অমলেট ও মধু পছন্দ করি।",
        "expected_en": "I like omelet and honey.",
        "accepted_variants": [
          "I like honey and omelet."
        ],
        "required_keywords": [
          "omelet",
          "honey"
        ],
        "word_tiles": [
          "I",
          "like",
          "omelet",
          "and",
          "honey",
          "curry",
          "napkin"
        ]
      }
    ]
  },
  {
    "unit_id": "u033",
    "capstone_index": 1,
    "episode_title_en": "Unit 33 Story 2: Calm Prep Before an Interview",
    "episode_title_bn": "ইউনিট ৩৩ গল্প ২: সাক্ষাৎকারের আগে শান্ত প্রস্তুতি",
    "target_words": [
      "Congratulations",
      "Never mind",
      "Crime",
      "Emergency",
      "Environment",
      "Interview",
      "Mistake",
      "Mobile",
      "Route",
      "Security",
      "Technical",
      "Kettle",
      "Napkin",
      "Refrigerator",
      "Stove",
      "Teapot",
      "Tray",
      "Curry",
      "Honey",
      "Omelet"
    ],
    "story_lines": [
      {
        "en": "For her city interview, Saima checks a quiet route and security rules on her mobile.",
        "bn": "শহরের সাক্ষাৎকারের জন্য সাইমা তার মোবাইলে একটি শান্ত পথ ও নিরাপত্তার নিয়ম দেখে।",
        "used_words": [
          "Interview",
          "Route",
          "Security",
          "Mobile"
        ]
      },
      {
        "en": "There is no emergency and no crime news today, and the morning environment outside feels crisp and sunny.",
        "bn": "আজ কোনো জরুরি অবস্থা বা অপরাধের খবর নেই, আর বাইরের সকালের পরিবেশ খুব সতেজ ও রোদেলা।",
        "used_words": [
          "Emergency",
          "Crime",
          "Environment"
        ]
      },
      {
        "en": "She fixes one tiny technical mistake on her slide, and her brother says, “Never mind, you are ready!”",
        "bn": "সে তার স্লাইডে একটি ছোট প্রযুক্তিগত ভুল ঠিক করে, আর তার ভাই বলে, “কিছু মনে কোরো না, তুমি প্রস্তুত!”",
        "used_words": [
          "Technical",
          "Mistake",
          "Never mind"
        ]
      },
      {
        "en": "At breakfast, Mom puts a kettle on the stove, grabs fresh curry from the refrigerator, and sets a teapot, napkin, and tray.",
        "bn": "নাশতায় মা চুলায় কেটলি বসান, ফ্রিজ থেকে তাজা তরকারি নেন এবং একটি টিপট, ন্যাপকিন ও ট্রে সাজান।",
        "used_words": [
          "Kettle",
          "Stove",
          "Curry",
          "Refrigerator",
          "Teapot",
          "Napkin",
          "Tray"
        ]
      },
      {
        "en": "She enjoys a warm omelet and sweet honey and hears, “Congratulations on your hard work!”",
        "bn": "সে গরম অমলেট ও মিষ্টি মধু উপভোগ করে এবং শোনে, \"তোমার পরিশ্রমের জন্য অভিনন্দন!\"",
        "used_words": [
          "Omelet",
          "Honey",
          "Congratulations"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "নেতিবাচক বাক্য (There is no), অভিনন্দন ও সান্ত্বনা, এবং সহজ দৈনন্দিন কাজের ধারাবাহিকতা এখানে তুলে ধরা হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "নেই বোঝাতে: There is no",
          "en": "There is no emergency today.",
          "bn": "আজ কোনো জরুরি অবস্থা নেই।"
        },
        {
          "rule_bn": "সান্ত্বনা ও প্রশংসা",
          "en": "Never mind, you are ready!",
          "bn": "কিছু মনে কোরো না, তুমি প্রস্তুত!"
        },
        {
          "rule_bn": "একসাথে অনেক কাজ",
          "en": "Sets a teapot, napkin, and tray.",
          "bn": "একটি টিপট, ন্যাপকিন ও ট্রে সাজায়।"
        },
        {
          "rule_bn": "কোথা থেকে: from",
          "en": "Fresh curry from the refrigerator.",
          "bn": "ফ্রিজ থেকে তাজা তরকারি।"
        }
      ],
      "easy_tip_bn": "\"There is no ...\" দিয়ে সহজেই বলে দাও কোনো সমস্যা নেই!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি কোনো বড় ভুল চাই না।",
        "expected_en": "I don't want any big mistake.",
        "accepted_variants": [
          "I do not want a big mistake."
        ],
        "required_keywords": [
          "want",
          "mistake"
        ],
        "word_tiles": [
          "I",
          "don't",
          "want",
          "any",
          "big",
          "mistake",
          "route",
          "crime"
        ]
      },
      {
        "prompt_bn": "নিরাপদ পথটি কি শান্ত?",
        "expected_en": "Is the safe route quiet?",
        "accepted_variants": [
          "Is the safe route calm?"
        ],
        "required_keywords": [
          "route",
          "quiet"
        ],
        "word_tiles": [
          "Is",
          "the",
          "safe",
          "route",
          "quiet",
          "mobile",
          "stove"
        ]
      },
      {
        "prompt_bn": "কেতলিটি এখন চুলার ওপর আছে।",
        "expected_en": "The kettle is on the stove now.",
        "accepted_variants": [
          "A kettle is on the stove now."
        ],
        "required_keywords": [
          "kettle",
          "stove"
        ],
        "word_tiles": [
          "The",
          "kettle",
          "is",
          "on",
          "the",
          "stove",
          "now",
          "tray"
        ]
      },
      {
        "prompt_bn": "ফ্রিজে কিছু তাজা তরকারি আছে।",
        "expected_en": "There is some fresh curry in the refrigerator.",
        "accepted_variants": [
          "Fresh curry is in the refrigerator."
        ],
        "required_keywords": [
          "curry",
          "refrigerator"
        ],
        "word_tiles": [
          "There",
          "is",
          "some",
          "fresh",
          "curry",
          "in",
          "the",
          "refrigerator",
          "honey"
        ]
      }
    ]
  },
  {
    "unit_id": "u034",
    "capstone_index": 0,
    "episode_title_en": "Unit 34 Story 1: A Daily Routine From Dawn to Pool",
    "episode_title_bn": "ইউনিট ৩৪ গল্প ১: ভোর থেকে পুল পর্যন্ত প্রতিদিনের অভ্যাস",
    "target_words": [
      "Pancake",
      "Salad",
      "Toast",
      "App",
      "Assistant",
      "Discuss",
      "Executive",
      "Iron",
      "Laugh",
      "Manager",
      "Match",
      "Pick-up line",
      "Politics",
      "Pool",
      "Profile",
      "Signed up",
      "Storm",
      "Bathe",
      "Daily",
      "Dawn"
    ],
    "story_lines": [
      {
        "en": "At cool dawn, Tariq enjoys his daily breakfast with a warm pancake, crisp toast, and a fresh green salad.",
        "bn": "ঠান্ডা ভোরে তারিক একটি গরম প্যানকেক, মচমচে টোস্ট ও তাজা সবুজ সালাদ দিয়ে তার প্রতিদিনের নাশতা উপভোগ করে।",
        "used_words": [
          "Dawn",
          "Daily",
          "Pancake",
          "Toast",
          "Salad"
        ]
      },
      {
        "en": "Next, he checks his work app and online profile. He signed up to iron his shirt early and meet his assistant.",
        "bn": "এরপর সে তার কাজের অ্যাপ ও অনলাইন প্রোফাইল দেখে। সে তাড়াতাড়ি শার্ট ইস্ত্রি করতে ও সহকারীর সাথে দেখা করতে নিবন্ধন করেছে।",
        "used_words": [
          "App",
          "Profile",
          "Signed up",
          "Iron",
          "Assistant"
        ]
      },
      {
        "en": "At the office, the kind manager and busy executive discuss a fun weekend match, not heavy politics.",
        "bn": "অফিসে সদয় ম্যানেজার ও ব্যস্ত এক্সিকিউটিভ ভারী রাজনীতি নয়, একটি মজার সাপ্তাহিক ম্যাচ নিয়ে আলোচনা করেন।",
        "used_words": [
          "Manager",
          "Executive",
          "Discuss",
          "Match",
          "Politics"
        ]
      },
      {
        "en": "Everyone can laugh when the manager jokes about a silly pick-up line from an old movie.",
        "bn": "পুরনো সিনেমার একটি মজার পিক-আপ লাইন নিয়ে ম্যানেজার রসিকতা করলে সবাই হাসতে পারে।",
        "used_words": [
          "Laugh",
          "Pick-up line"
        ]
      },
      {
        "en": "After a short evening storm stops, Tariq skips the cold pool and stays home to bathe in warm water.",
        "bn": "সন্ধ্যার ছোট ঝড় থামার পর তারিক ঠান্ডা পুল বাদ দিয়ে বাসায় থেকে উষ্ণ পানিতে গোসল করে।",
        "used_words": [
          "Storm",
          "Pool",
          "Bathe"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "কাজের পর কাজ (starts to laugh), নির্দিষ্ট সময় (at dawn), আর ঝড়/অবস্থা (in the storm) একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "সময়ের আগে: at dawn",
          "en": "At cool dawn, Tariq enjoys breakfast.",
          "bn": "ঠান্ডা ভোরে তারিক নাশতা উপভোগ করে।"
        },
        {
          "rule_bn": "কাজের পর কাজ: to + ক্রিয়া",
          "en": "Everyone can laugh.",
          "bn": "সবাই হাসতে পারে।"
        },
        {
          "rule_bn": "কার জিনিস: his / daily",
          "en": "His daily breakfast and assistant.",
          "bn": "তার প্রতিদিনের নাশতা ও সহকারী।"
        },
        {
          "rule_bn": "ভদ্র না-বোধক: instead of",
          "en": "A fun match, not politics.",
          "bn": "রাজনীতি নয়, একটি মজার ম্যাচ।"
        }
      ],
      "easy_tip_bn": "\"at dawn\" (ভোরে) এবং \"starts to laugh\" (হাসতে শুরু করে) — প্রতিদিনের কথা বলতে খুব কাজের!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি ভোরে সালাদ ও টোস্ট খাই।",
        "expected_en": "I eat salad and toast at dawn.",
        "accepted_variants": [
          "I have salad and toast at dawn."
        ],
        "required_keywords": [
          "salad",
          "toast",
          "dawn"
        ],
        "word_tiles": [
          "I",
          "eat",
          "salad",
          "and",
          "toast",
          "at",
          "dawn",
          "pancake"
        ]
      },
      {
        "prompt_bn": "সে প্রতিদিন সকালে গোসল করে।",
        "expected_en": "He bathes daily in the morning.",
        "accepted_variants": [
          "He bathes daily."
        ],
        "required_keywords": [
          "bathe",
          "daily"
        ],
        "word_tiles": [
          "He",
          "bathes",
          "daily",
          "in",
          "the",
          "morning",
          "likes",
          "to"
        ]
      },
      {
        "prompt_bn": "ম্যানেজার ও সহকারী এখন আলোচনা করছেন।",
        "expected_en": "The manager and assistant are discussing now.",
        "accepted_variants": [
          "The manager and the assistant are discussing now."
        ],
        "required_keywords": [
          "manager",
          "assistant"
        ],
        "word_tiles": [
          "The",
          "manager",
          "and",
          "assistant",
          "are",
          "discussing",
          "now",
          "pool"
        ]
      },
      {
        "prompt_bn": "আমি একটি নতুন ক্লাবে নিবন্ধন করেছি।",
        "expected_en": "I signed up for a new club.",
        "accepted_variants": [
          "I signed up for the new club."
        ],
        "required_keywords": [
          "signed up",
          "club"
        ],
        "word_tiles": [
          "I",
          "signed",
          "up",
          "for",
          "a",
          "new",
          "club",
          "profile",
          "app"
        ]
      }
    ]
  },
  {
    "unit_id": "u034",
    "capstone_index": 1,
    "episode_title_en": "Unit 34 Story 2: After the Storm Clears",
    "episode_title_bn": "ইউনিট ৩৪ গল্প ২: ঝড় থেমে যাওয়ার পর",
    "target_words": [
      "Pancake",
      "Salad",
      "Toast",
      "App",
      "Assistant",
      "Discuss",
      "Executive",
      "Iron",
      "Laugh",
      "Manager",
      "Match",
      "Pick-up line",
      "Politics",
      "Pool",
      "Profile",
      "Signed up",
      "Storm",
      "Bathe",
      "Daily",
      "Dawn"
    ],
    "story_lines": [
      {
        "en": "This morning, a loud storm passes before dawn, and Nila can bathe warmly and iron her neat dress.",
        "bn": "আজ সকালে ভোরের আগে একটি জোরে ঝড় বয়ে যায়, এবং নীলা উষ্ণভাবে গোসল ও তার পরিপাটি পোশাক ইস্ত্রি করতে পারে।",
        "used_words": [
          "Storm",
          "Dawn",
          "Bathe",
          "Iron"
        ]
      },
      {
        "en": "Then she serves her daily family plate of pancake, crisp toast, and cool cucumber salad.",
        "bn": "তারপর সে তার পরিবারের জন্য প্যানকেক, মচমচে টোস্ট ও ঠান্ডা শসার সালাদের প্রতিদিনের থালা পরিবেশন করে।",
        "used_words": [
          "Daily",
          "Pancake",
          "Toast",
          "Salad"
        ]
      },
      {
        "en": "She opens the sports club app, updates her profile, and sees she signed up beside the neighborhood pool.",
        "bn": "সে স্পোর্টস ক্লাব অ্যাপ খোলে, তার প্রোফাইল আপডেট করে এবং দেখে যে সে পাড়ার পুলের পাশে নিবন্ধন করেছে।",
        "used_words": [
          "App",
          "Profile",
          "Signed up",
          "Pool"
        ]
      },
      {
        "en": "During the break, an executive, a manager, and an assistant discuss our cricket match, not politics.",
        "bn": "বিরতির সময় একজন এক্সিকিউটিভ, ম্যানেজার ও সহকারী রাজনীতি নয়, আমাদের ক্রিকেট ম্যাচ নিয়ে আলোচনা করেন।",
        "used_words": [
          "Executive",
          "Manager",
          "Assistant",
          "Discuss",
          "Match",
          "Politics"
        ]
      },
      {
        "en": "One cheesy pick-up line from the radio makes the entire room laugh brightly together.",
        "bn": "রেডিওর একটি মজার আলাপ শুরুর লাইন পুরো ঘরটিকে একসাথে উজ্জ্বল হাসিতে ভরিয়ে তোলে।",
        "used_words": [
          "Pick-up line",
          "Laugh"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "অ্যাপ ব্যবহার, \"to iron / to bathe\" ক্রিয়া সংযোগ, এবং প্রতিদিনের কাজকে সাবলীলভাবে জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "কাজের পর কাজ: to + ক্রিয়া",
          "en": "She can bathe warmly.",
          "bn": "সে উষ্ণভাবে গোসল করতে পারে।"
        },
        {
          "rule_bn": "সময়ের আগে: before dawn",
          "en": "A loud storm passes before dawn.",
          "bn": "ভোরের আগেই জোরে ঝড় বয়ে যায়।"
        },
        {
          "rule_bn": "স্বরধ্বনির আগে \"an\"",
          "en": "An executive and an assistant.",
          "bn": "একজন নির্বাহী কর্মকর্তা ও একজন সহকারী।"
        },
        {
          "rule_bn": "পছন্দ বোঝাতে: rather than",
          "en": "Our match, not politics.",
          "bn": "রাজনীতি নয়, আমাদের ম্যাচ।"
        }
      ],
      "easy_tip_bn": "\"an executive\", \"an assistant\" — স্বরধ্বনির আগে \"an\" মনে রেখো!"
    },
    "conversions": [
      {
        "prompt_bn": "এই রঙটি আমার পোশাকের সাথে মেলে না।",
        "expected_en": "This color doesn't match my dress.",
        "accepted_variants": [
          "This color does not match my dress."
        ],
        "required_keywords": [
          "match",
          "dress"
        ],
        "word_tiles": [
          "This",
          "color",
          "doesn't",
          "match",
          "my",
          "dress",
          "iron",
          "pool"
        ]
      },
      {
        "prompt_bn": "আমি একটি নতুন প্যানকেক বানাচ্ছি।",
        "expected_en": "I am making a new pancake.",
        "accepted_variants": [
          "I make a new pancake."
        ],
        "required_keywords": [
          "making",
          "pancake"
        ],
        "word_tiles": [
          "I",
          "am",
          "making",
          "a",
          "new",
          "pancake",
          "salad",
          "toast"
        ]
      },
      {
        "prompt_bn": "আমাদের আজকের পরিকল্পনা খুব সহজ।",
        "expected_en": "Today's plan is very simple.",
        "accepted_variants": [
          "Our plan today is very simple."
        ],
        "required_keywords": [
          "plan",
          "simple"
        ],
        "word_tiles": [
          "Today's",
          "plan",
          "is",
          "very",
          "simple",
          "daily",
          "app"
        ]
      },
      {
        "prompt_bn": "তারা কৌতুকে হাসে।",
        "expected_en": "They laugh at the joke.",
        "accepted_variants": [
          "They all laugh at the joke."
        ],
        "required_keywords": [
          "laugh",
          "joke"
        ],
        "word_tiles": [
          "They",
          "laugh",
          "at",
          "the",
          "joke",
          "start",
          "to"
        ]
      }
    ]
  },
  {
    "unit_id": "u035",
    "capstone_index": 0,
    "episode_title_en": "Unit 35 Story 1: Lunch With the Classroom Coach",
    "episode_title_bn": "ইউনিট ৩৫ গল্প ১: ক্লাসরুম কোচের সাথে দুপুরের খাবার",
    "target_words": [
      "Expensive",
      "Huge",
      "Salty",
      "Slim",
      "Sour",
      "Tiny",
      "Delicious",
      "Fresh",
      "Hungry",
      "Meal",
      "Snack",
      "Spicy",
      "Thirsty",
      "Appreciate",
      "Coach",
      "Emergency light",
      "Involved",
      "Platform",
      "Speak up",
      "Classroom"
    ],
    "story_lines": [
      {
        "en": "After practice inside our classroom, our slim coach feels hungry and thirsty beside a huge window.",
        "bn": "ক্লাসরুমের ভেতর অনুশীলনের পর আমাদের ছিপছিপে কোচ বিশাল জানালার পাশে ক্ষুধার্ত ও তৃষ্ণার্ত বোধ করেন।",
        "used_words": [
          "Classroom",
          "Slim",
          "Coach",
          "Hungry",
          "Thirsty",
          "Huge"
        ]
      },
      {
        "en": "We skip an expensive cafe and choose a tiny shop near the train platform with a bright emergency light.",
        "bn": "আমরা দামি ক্যাফে বাদ দিয়ে উজ্জ্বল জরুরি বাতিসহ ট্রেন প্ল্যাটফর্মের কাছে একটি ছোট্ট দোকান বেছে নিই।",
        "used_words": [
          "Expensive",
          "Tiny",
          "Platform",
          "Emergency light"
        ]
      },
      {
        "en": "Everyone involved orders a fresh, delicious meal and one warm spicy snack for the table.",
        "bn": "অংশ নেওয়া সবাই একটি তাজা, সুস্বাদু খাবার এবং টেবিলের জন্য একটি গরম ঝাল নাশতা অর্ডার করে।",
        "used_words": [
          "Involved",
          "Fresh",
          "Delicious",
          "Meal",
          "Spicy",
          "Snack"
        ]
      },
      {
        "en": "One soup tastes a bit salty, and the lemon drink is sour. We smile and share water.",
        "bn": "একটি স্যুপ একটু নোনতা, এবং লেবুর শরবত টক। আমরা হাসি ও পানি ভাগ করি।",
        "used_words": [
          "Salty",
          "Sour"
        ]
      },
      {
        "en": "Coach reminds us to speak up kindly. We truly appreciate every small meal together.",
        "bn": "কোচ আমাদের ভদ্রভাবে কথা বলতে মনে করান। আমরা সত্যিই একসাথে প্রতিটি ছোট খাবারের কদর করি।",
        "used_words": [
          "Speak up",
          "Appreciate",
          "Meal"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "খাবারের স্বাদ বর্ণনা (salty / sour / fresh, delicious), কৃতজ্ঞতা (appreciate), ও একবচন/বহুবচনের নিয়ম একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "একাধিক গুণ একসাথে",
          "en": "A fresh, delicious meal.",
          "bn": "একটি তাজা, সুস্বাদু খাবার।"
        },
        {
          "rule_bn": "স্বাদ বলা: salty / sour / spicy",
          "en": "The lemon drink is sour.",
          "bn": "লেবুর শরবতটি টক।"
        },
        {
          "rule_bn": "কৃতজ্ঞতা জানানো: appreciate",
          "en": "We truly appreciate every meal.",
          "bn": "আমরা প্রতিটি খাবারকে সত্যিই কদর করি।"
        },
        {
          "rule_bn": "ভদ্র নির্দেশ: speak up",
          "en": "Reminders to speak up kindly.",
          "bn": "ভদ্রভাবে স্পষ্ট করে কথা বলার পরামর্শ।"
        }
      ],
      "easy_tip_bn": "খাবারের দুটি গুণ পরপর বলতে মাঝখানে কমা দাও: \"a fresh, delicious meal\"!"
    },
    "conversions": [
      {
        "prompt_bn": "খাবারটি কি নোনতা নাকি টক?",
        "expected_en": "Is the food salty or sour?",
        "accepted_variants": [
          "Is this food salty or sour?"
        ],
        "required_keywords": [
          "salty",
          "sour"
        ],
        "word_tiles": [
          "Is",
          "the",
          "food",
          "salty",
          "or",
          "sour",
          "spicy",
          "huge"
        ]
      },
      {
        "prompt_bn": "আমি একটি তাজা ও সুস্বাদু খাবার চাই।",
        "expected_en": "I want a fresh, delicious meal.",
        "accepted_variants": [
          "I want a fresh and delicious meal."
        ],
        "required_keywords": [
          "fresh",
          "delicious",
          "meal"
        ],
        "word_tiles": [
          "I",
          "want",
          "a",
          "fresh",
          "delicious",
          "meal",
          "tiny",
          "snack"
        ]
      },
      {
        "prompt_bn": "আমি তোমার সাহায্যকে সত্যিই কদর করি।",
        "expected_en": "I truly appreciate your help.",
        "accepted_variants": [
          "I really appreciate your help."
        ],
        "required_keywords": [
          "appreciate",
          "help"
        ],
        "word_tiles": [
          "I",
          "truly",
          "appreciate",
          "your",
          "help",
          "coach",
          "platform"
        ]
      },
      {
        "prompt_bn": "দয়া করে ক্লাসরুমে একটু জোরে কথা বলো।",
        "expected_en": "Please speak up in the classroom.",
        "accepted_variants": [
          "Speak up in the classroom."
        ],
        "required_keywords": [
          "speak up",
          "classroom"
        ],
        "word_tiles": [
          "Please",
          "speak",
          "up",
          "in",
          "the",
          "classroom",
          "slim",
          "huge"
        ]
      }
    ]
  },
  {
    "unit_id": "u035",
    "capstone_index": 1,
    "episode_title_en": "Unit 35 Story 2: Evening Snack on the Platform",
    "episode_title_bn": "ইউনিট ৩৫ গল্প ২: প্ল্যাটফর্মে সন্ধ্যার নাশতা",
    "target_words": [
      "Expensive",
      "Huge",
      "Salty",
      "Slim",
      "Sour",
      "Tiny",
      "Delicious",
      "Fresh",
      "Hungry",
      "Meal",
      "Snack",
      "Spicy",
      "Thirsty",
      "Appreciate",
      "Coach",
      "Emergency light",
      "Involved",
      "Platform",
      "Speak up",
      "Classroom"
    ],
    "story_lines": [
      {
        "en": "Inside the classroom, a tiny power blink turns on the bright emergency light.",
        "bn": "শ্রেণিকক্ষের ভেতরে হালকা বিদ্যুৎ ঝিলিকে উজ্জ্বল জরুরি বাতি জ্বলে ওঠে।",
        "used_words": [
          "Classroom",
          "Tiny",
          "Emergency light"
        ]
      },
      {
        "en": "Soon our hungry team walks onto the wide train platform with our slim, cheerful coach.",
        "bn": "শীঘ্রই আমাদের ক্ষুধার্ত দল ছিপছিপে ও হাসিখুশি কোচের সাথে প্রশস্ত ট্রেন প্ল্যাটফর্মে চলে আসে।",
        "used_words": [
          "Hungry",
          "Platform",
          "Slim",
          "Coach"
        ]
      },
      {
        "en": "A huge food cart sells a fresh, delicious meal and a hot spicy snack that is never expensive.",
        "bn": "একটি বিশাল খাবারের গাড়ি তাজা, সুস্বাদু খাবার আর গরম ঝাল নাশতা বিক্রি করে যা কখনো দামি নয়।",
        "used_words": [
          "Huge",
          "Fresh",
          "Delicious",
          "Meal",
          "Spicy",
          "Snack",
          "Expensive"
        ]
      },
      {
        "en": "The chips taste slightly salty, the mango drink is sweet and sour, and every thirsty friend drinks cool water.",
        "bn": "চিপস একটু নোনতা লাগে, আমের শরবত মিষ্টি ও টক হয়, আর প্রতিটি তৃষ্ণার্ত বন্ধু ঠান্ডা পানি পান করে।",
        "used_words": [
          "Salty",
          "Sour",
          "Thirsty"
        ]
      },
      {
        "en": "We speak up together so everyone involved knows how much we appreciate the warm evening.",
        "bn": "আমরা একসাথে স্পষ্টভাবে বলি যাতে অংশ নেওয়া সবাই বুঝতে পারে আমরা এই উষ্ণ সন্ধ্যাকে কতটা কদর করি।",
        "used_words": [
          "Speak up",
          "Involved",
          "Appreciate"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "নামের আগের একাধিক গুণ, স্বাদ ও অনুভূতি, এবং \"never expensive\" এর মতো সহজ না-বোধক নিয়ম দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "খাবারের বর্ণনা",
          "en": "A hot spicy snack.",
          "bn": "একটি গরম ঝাল নাশতা।"
        },
        {
          "rule_bn": "না-বোধক: never",
          "en": "That is never expensive.",
          "bn": "যা কখনো দামি নয়।"
        },
        {
          "rule_bn": "অনুভূতি ও প্রয়োজন",
          "en": "Every thirsty friend drinks water.",
          "bn": "প্রতিটি তৃষ্ণার্ত বন্ধু পানি খায়।"
        },
        {
          "rule_bn": "সবাই মিলে কাজ: speak up",
          "en": "We speak up together.",
          "bn": "আমরা একসাথে স্পষ্ট করে বলি।"
        }
      ],
      "easy_tip_bn": "\"never\" বসলে আলাদা করে \"not\" বসাবে না!"
    },
    "conversions": [
      {
        "prompt_bn": "এই দোকানটি কখনো খুব দামি নয়।",
        "expected_en": "This shop is never very expensive.",
        "accepted_variants": [
          "This store is never very expensive."
        ],
        "required_keywords": [
          "never",
          "expensive"
        ],
        "word_tiles": [
          "This",
          "shop",
          "is",
          "never",
          "very",
          "expensive",
          "huge",
          "tiny"
        ]
      },
      {
        "prompt_bn": "আমি এখন খুব ক্ষুধার্ত ও তৃষ্ণার্ত।",
        "expected_en": "I am very hungry and thirsty now.",
        "accepted_variants": [
          "I feel very hungry and thirsty now."
        ],
        "required_keywords": [
          "hungry",
          "thirsty"
        ],
        "word_tiles": [
          "I",
          "am",
          "very",
          "hungry",
          "and",
          "thirsty",
          "now",
          "meal"
        ]
      },
      {
        "prompt_bn": "কোচ এখন প্ল্যাটফর্মে আছেন।",
        "expected_en": "The coach is on the platform now.",
        "accepted_variants": [
          "Our coach is on the platform now."
        ],
        "required_keywords": [
          "coach",
          "platform"
        ],
        "word_tiles": [
          "The",
          "coach",
          "is",
          "on",
          "the",
          "platform",
          "now",
          "classroom"
        ]
      },
      {
        "prompt_bn": "এই ঝাল নাশতাটি খুব সুস্বাদু।",
        "expected_en": "This spicy snack is very delicious.",
        "accepted_variants": [
          "This spicy snack is delicious."
        ],
        "required_keywords": [
          "spicy",
          "snack",
          "delicious"
        ],
        "word_tiles": [
          "This",
          "spicy",
          "snack",
          "is",
          "very",
          "delicious",
          "sour",
          "salty"
        ]
      }
    ]
  },
  {
    "unit_id": "u036",
    "capstone_index": 0,
    "episode_title_en": "Unit 36 Story 1: Getting Ready for College Hill Trip",
    "episode_title_bn": "ইউনিট ৩৬ গল্প ১: কলেজের পাহাড় ভ্রমণের প্রস্তুতি",
    "target_words": [
      "College",
      "Math",
      "Gate",
      "Hill",
      "Mud",
      "Sand",
      "Stair",
      "Wave",
      "Yard",
      "Supply line",
      "Will to fight",
      "Borrow",
      "Connect",
      "Mix",
      "Pack",
      "Stir",
      "Stretch",
      "Switch",
      "Wrap",
      "Access"
    ],
    "story_lines": [
      {
        "en": "For college, I wake up early to stretch, flip the light switch, stir warm tea, and wrap fresh bread.",
        "bn": "কলেজের জন্য আমি ভোরে উঠে হাত-পা প্রসারিত করি, বাতির সুইচ চাপি, গরম চা নাড়ি ও তাজা রুটি মুড়িয়ে নিই।",
        "used_words": [
          "College",
          "Stretch",
          "Switch",
          "Stir",
          "Wrap"
        ]
      },
      {
        "en": "Next I finish my math notes, borrow a clean bag from my sister, pack a snack, and connect my phone access.",
        "bn": "এরপর আমি গণিত নোট শেষ করি, বোনের কাছ থেকে পরিষ্কার ব্যাগ ধার নিই, নাশতা গোছাই ও ফোনের অ্যাক্সেস যুক্ত করি।",
        "used_words": [
          "Math",
          "Borrow",
          "Pack",
          "Connect",
          "Access"
        ]
      },
      {
        "en": "Soon friends mix fruit juice inside the sunny yard near the front gate and keep a neat water supply line ready.",
        "bn": "শীঘ্রই বন্ধুরা সামনের গেটের কাছে রোদেলা উঠোনে ফলের রস মেশায় এবং একটি পরিপাটি পানির সরবরাহ পথ প্রস্তুত রাখে।",
        "used_words": [
          "Mix",
          "Yard",
          "Gate",
          "Supply line"
        ]
      },
      {
        "en": "On our hill walk, there is wet mud beside one stone stair and soft yellow sand near a river wave.",
        "bn": "আমাদের পাহাড়ের হাঁটায় একটি পাথরের সিঁড়ির পাশে ভেজা কাদা ও নদীর ঢেউয়ের কাছে নরম হলুদ বালি আছে।",
        "used_words": [
          "Hill",
          "Mud",
          "Stair",
          "Sand",
          "Wave"
        ]
      },
      {
        "en": "Still, our cheerful team keeps a strong will to fight and enjoys every step together.",
        "bn": "তবুও আমাদের হাসিখুশি দল শক্ত লড়ার ইচ্ছাশক্তি ধরে রাখে এবং একসাথে প্রতিটি ধাপ উপভোগ করে।",
        "used_words": [
          "Will to fight"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"There is\", অবস্থান (in the yard / on the stair), ভদ্র অনুরোধ (Can I borrow?), ও কাজগুলো পরপর সাজানোর নিয়ম ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "কোথাও থাকা: There is",
          "en": "There is wet mud beside one stair.",
          "bn": "একটি সিঁড়ির পাশে ভেজা কাদা আছে।"
        },
        {
          "rule_bn": "অবস্থান: in / near / on",
          "en": "Inside the sunny yard near the gate.",
          "bn": "গেটের কাছে রোদেলা উঠোনের ভেতরে।"
        },
        {
          "rule_bn": "ধার চাওয়া: borrow",
          "en": "I borrow a clean bag.",
          "bn": "আমি একটি পরিষ্কার ব্যাগ ধার নিই।"
        },
        {
          "rule_bn": "সকালের কাজ: পরপর ক্রিয়া",
          "en": "Stretch, stir warm tea, and wrap bread.",
          "bn": "টানটান হই, চা নাড়ি, আর রুটি মুড়াই।"
        }
      ],
      "easy_tip_bn": "নিজের কিছু ধার চাইতে সবসময় বলো: \"Can I borrow ...?\"!"
    },
    "conversions": [
      {
        "prompt_bn": "উঠোনে ও সিঁড়ির ধাপে বালি আছে।",
        "expected_en": "There is sand in the yard and on the stair.",
        "accepted_variants": [
          "Sand is in the yard and on the stair."
        ],
        "required_keywords": [
          "sand",
          "yard",
          "stair"
        ],
        "word_tiles": [
          "There",
          "is",
          "sand",
          "in",
          "the",
          "yard",
          "and",
          "on",
          "the",
          "stair",
          "mud"
        ]
      },
      {
        "prompt_bn": "আমি কি তোমার গণিতের খাতা ধার নিতে পারি?",
        "expected_en": "Can I borrow your math notebook?",
        "accepted_variants": [
          "Can I borrow your math book?"
        ],
        "required_keywords": [
          "can",
          "borrow",
          "math"
        ],
        "word_tiles": [
          "Can",
          "I",
          "borrow",
          "your",
          "math",
          "notebook",
          "college",
          "pack"
        ]
      },
      {
        "prompt_bn": "সে প্রতিদিন সকালে শরীর টানটান করে।",
        "expected_en": "She stretches every morning.",
        "accepted_variants": [
          "He stretches every morning."
        ],
        "required_keywords": [
          "stretches",
          "morning"
        ],
        "word_tiles": [
          "She",
          "stretches",
          "every",
          "morning",
          "stir",
          "wrap",
          "switch"
        ]
      },
      {
        "prompt_bn": "আমি এখন রুটিটি মুড়িয়ে নিচ্ছি।",
        "expected_en": "I am wrapping the bread now.",
        "accepted_variants": [
          "I wrap the bread now."
        ],
        "required_keywords": [
          "wrapping",
          "bread"
        ],
        "word_tiles": [
          "I",
          "am",
          "wrapping",
          "the",
          "bread",
          "now",
          "mix",
          "pack"
        ]
      }
    ]
  },
  {
    "unit_id": "u036",
    "capstone_index": 1,
    "episode_title_en": "Unit 36 Story 2: Teamwork Across the Muddy Yard",
    "episode_title_bn": "ইউনিট ৩৬ গল্প ২: কাদামাখা উঠোনে দলগত কাজ",
    "target_words": [
      "College",
      "Math",
      "Gate",
      "Hill",
      "Mud",
      "Sand",
      "Stair",
      "Wave",
      "Yard",
      "Supply line",
      "Will to fight",
      "Borrow",
      "Connect",
      "Mix",
      "Pack",
      "Stir",
      "Stretch",
      "Switch",
      "Wrap",
      "Access"
    ],
    "story_lines": [
      {
        "en": "At our college camp on a small hill, heavy rain leaves soft mud and wet sand beside the front gate.",
        "bn": "একটি ছোট পাহাড়ে আমাদের কলেজ ক্যাম্পে ভারী বৃষ্টি সামনের গেটের পাশে নরম কাদা ও ভেজা বালি রেখে যায়।",
        "used_words": [
          "College",
          "Hill",
          "Mud",
          "Sand",
          "Gate"
        ]
      },
      {
        "en": "We walk down every stone stair into the yard, wave to the team, and check the supply line together.",
        "bn": "আমরা প্রতিটি পাথরের সিঁড়ি বেয়ে উঠোনে নেমে দলটিকে হাত নাড়ি এবং একসাথে সরবরাহ পথ পরীক্ষা করি।",
        "used_words": [
          "Stair",
          "Yard",
          "Wave",
          "Supply line"
        ]
      },
      {
        "en": "Inside, we turn on the main switch, connect quick internet access, and review two easy math problems.",
        "bn": "ভেতরে আমরা মূল সুইচ চালু করি, দ্রুত ইন্টারনেট প্রবেশাধিকার যুক্ত করি এবং দুটি সহজ গণিত সমস্যা ঝালাই করি।",
        "used_words": [
          "Switch",
          "Connect",
          "Access",
          "Math"
        ]
      },
      {
        "en": "Next, friends borrow a kettle to stir hot milk, mix sweet oats, pack fruit, and wrap warm buns.",
        "bn": "এরপর বন্ধুরা গরম দুধ নাড়তে একটি কেটলি ধার নেয়, মিষ্টি ওটস মেশায়, ফল গোছায় ও গরম বান মুড়িয়ে নেয়।",
        "used_words": [
          "Borrow",
          "Stir",
          "Mix",
          "Pack",
          "Wrap"
        ]
      },
      {
        "en": "Together we stretch our legs and smile. Our will to fight keeps every day bright.",
        "bn": "একসাথে আমরা পা প্রসারিত করি ও হাসি। আমাদের লড়াইয়ের ইচ্ছাশক্তি প্রতিটি দিন উজ্জ্বল রাখে।",
        "used_words": [
          "Stretch",
          "Will to fight"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "কলেজ ক্যাম্পের দৈনন্দিন কাজ, অবস্থান (on / into / beside), এবং ক্রিয়াপদের সঠিক বানান ও ব্যবহার এখানে যুক্ত করা হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "বানান নিয়ম: -ing / -es",
          "en": "stretch → stretches, wrap → wrapping",
          "bn": "বানানের ছোট পরিবর্তন।"
        },
        {
          "rule_bn": "অবস্থান: beside / into",
          "en": "Down every stair into the yard.",
          "bn": "প্রতিটি সিঁড়ি বেয়ে উঠোনের ভেতরে।"
        },
        {
          "rule_bn": "একসাথে অনেক কাজ",
          "en": "Stir milk, mix oats, and pack fruit.",
          "bn": "দুধ নাড়ি, ওটস মেশাই ও ফল গোছাই।"
        },
        {
          "rule_bn": "অঙ্গভঙ্গি ও সামর্থ্য",
          "en": "We wave to the team.",
          "bn": "আমরা দলটির দিকে হাত নাড়ি।"
        }
      ],
      "easy_tip_bn": "\"wave to\" মানে হাত নাড়া, আর \"borrow\" মানে ধার নেওয়া!"
    },
    "conversions": [
      {
        "prompt_bn": "আমরা এখন আমাদের ব্যাগ গোছাচ্ছি।",
        "expected_en": "We are packing our bags now.",
        "accepted_variants": [
          "We are packing our bag now."
        ],
        "required_keywords": [
          "packing",
          "bags"
        ],
        "word_tiles": [
          "We",
          "are",
          "packing",
          "our",
          "bags",
          "now",
          "connect",
          "mix"
        ]
      },
      {
        "prompt_bn": "দয়া করে সুইচটি চালু করে দুধ নাড়া দাও।",
        "expected_en": "Please turn on the switch and stir the milk.",
        "accepted_variants": [
          "Turn on the switch and stir the milk."
        ],
        "required_keywords": [
          "switch",
          "stir",
          "milk"
        ],
        "word_tiles": [
          "Please",
          "turn",
          "on",
          "the",
          "switch",
          "and",
          "stir",
          "the",
          "milk",
          "mix"
        ]
      },
      {
        "prompt_bn": "তারা সবসময় সরবরাহ পথ খোলা রাখে।",
        "expected_en": "They always keep the supply line open.",
        "accepted_variants": [
          "We always keep the supply line open."
        ],
        "required_keywords": [
          "always",
          "supply line"
        ],
        "word_tiles": [
          "They",
          "always",
          "keep",
          "the",
          "supply",
          "line",
          "open",
          "gate",
          "wave"
        ]
      },
      {
        "prompt_bn": "তাদের লড়ার ইচ্ছাশক্তি কখনো থামে না।",
        "expected_en": "Their will to fight never stops.",
        "accepted_variants": [
          "Our will to fight never stops."
        ],
        "required_keywords": [
          "will to fight",
          "never"
        ],
        "word_tiles": [
          "Their",
          "will",
          "to",
          "fight",
          "never",
          "stops",
          "hill",
          "sand"
        ]
      }
    ]
  },
  {
    "unit_id": "u037",
    "capstone_index": 0,
    "episode_title_en": "Unit 37 Story 1: A Dear Guest and a Turning Point",
    "episode_title_bn": "ইউনিট ৩৭ গল্প ১: প্রিয় অতিথি ও নতুন মোড়",
    "target_words": [
      "Contact info",
      "Dear",
      "Delivered",
      "Description",
      "Experience",
      "Focus",
      "Guide",
      "Incredible",
      "Pure",
      "Role",
      "Step through",
      "Turning point",
      "Value",
      "Guest",
      "Council",
      "Doubt",
      "Expect",
      "Fall",
      "Familiar",
      "Leadership"
    ],
    "story_lines": [
      {
        "en": "Today a delivered box arrives for my dear grandmother with clear contact info and a short description on top.",
        "bn": "আজ স্পষ্ট যোগাযোগের তথ্য ও ওপরের ছোট বর্ণনাসহ একটি ডেলিভারি করা বাক্স আমার প্রিয় দাদির কাছে পৌঁছায়।",
        "used_words": [
          "Delivered",
          "Dear",
          "Contact info",
          "Description"
        ]
      },
      {
        "en": "Soon a warm family guest from our local council arrives with an incredible guide book from his own experience.",
        "bn": "শীঘ্রই আমাদের স্থানীয় পরিষদের একজন উষ্ণ পারিবারিক অতিথি তার নিজের অভিজ্ঞতা থেকে তৈরি দারুণ একটি নির্দেশিকা বই নিয়ে আসেন।",
        "used_words": [
          "Guest",
          "Council",
          "Incredible",
          "Guide",
          "Experience"
        ]
      },
      {
        "en": "That familiar visit feels like a turning point as he explains the pure value of calm leadership and focus.",
        "bn": "সেই পরিচিত সাক্ষাৎটি একটি নতুন মোড়ের মতো লাগে যখন তিনি শান্ত নেতৃত্ব ও মনোযোগের খাঁটি মূল্য বোঝান।",
        "used_words": [
          "Familiar",
          "Turning point",
          "Pure",
          "Value",
          "Leadership",
          "Focus"
        ]
      },
      {
        "en": "He reminds us that everyone has a role, so never doubt yourself even when you expect a fall.",
        "bn": "তিনি আমাদের মনে করিয়ে দেন যে সবারই একটি ভূমিকা আছে, তাই পতনের আশা থাকলেও কখনো নিজেকে সন্দেহ কোরো না।",
        "used_words": [
          "Role",
          "Doubt",
          "Expect",
          "Fall"
        ]
      },
      {
        "en": "With steady focus, we can step through every new day with brave, pure hearts.",
        "bn": "স্থির মনোযোগ নিয়ে আমরা সাহসী ও খাঁটি মন দিয়ে প্রতিটি নতুন দিনের ভেতর দিয়ে এগিয়ে যেতে পারি।",
        "used_words": [
          "Focus",
          "Step through",
          "Pure"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"an incredible\" নিয়ম, নিষেধ (never doubt), পরিবারের চিরন্তন শিক্ষা, ও \"can step through\" একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "স্বরধ্বনির আগে \"an\"",
          "en": "An incredible guide book.",
          "bn": "একটি দারুণ নির্দেশিকা বই।"
        },
        {
          "rule_bn": "সাহস দেওয়া: never doubt",
          "en": "Never doubt yourself.",
          "bn": "কখনো নিজেকে সন্দেহ কোরো না।"
        },
        {
          "rule_bn": "মালিকানা: his / our",
          "en": "From his own experience.",
          "bn": "তার নিজের অভিজ্ঞতা থেকে।"
        },
        {
          "rule_bn": "সামর্থ্য: can step through",
          "en": "We can step through every new day.",
          "bn": "আমরা প্রতিটি নতুন দিন পার হতে পারি।"
        }
      ],
      "easy_tip_bn": "\"incredible\"-এর শুরুতে \"i\", তাই আগে সবসময় \"an incredible\"!"
    },
    "conversions": [
      {
        "prompt_bn": "তুমি কি এই ছোট বর্ণনাটি পড়ছ?",
        "expected_en": "Are you reading this short description?",
        "accepted_variants": [
          "Do you read this short description?"
        ],
        "required_keywords": [
          "reading",
          "description"
        ],
        "word_tiles": [
          "Are",
          "you",
          "reading",
          "this",
          "short",
          "description",
          "guest",
          "pure"
        ]
      },
      {
        "prompt_bn": "এটি একটি দারুণ নির্দেশিকা বই।",
        "expected_en": "This is an incredible guide book.",
        "accepted_variants": [
          "It is an incredible guide book."
        ],
        "required_keywords": [
          "incredible",
          "guide"
        ],
        "word_tiles": [
          "This",
          "is",
          "an",
          "incredible",
          "guide",
          "book",
          "role",
          "focus"
        ]
      },
      {
        "prompt_bn": "আমাদের মা-বাবা সবসময় খাঁটি মূল্যবোধ শেখান।",
        "expected_en": "Our parents always teach pure values.",
        "accepted_variants": [
          "Our parents always teach pure value."
        ],
        "required_keywords": [
          "always",
          "pure"
        ],
        "word_tiles": [
          "Our",
          "parents",
          "always",
          "teach",
          "pure",
          "values",
          "doubt",
          "fall"
        ]
      },
      {
        "prompt_bn": "তুমি কি তোমার নিজের নেতৃত্বকে সন্দেহ করো?",
        "expected_en": "Do you doubt your own leadership?",
        "accepted_variants": [
          "Do you doubt your leadership?"
        ],
        "required_keywords": [
          "doubt",
          "leadership"
        ],
        "word_tiles": [
          "Do",
          "you",
          "doubt",
          "your",
          "own",
          "leadership",
          "council",
          "guest"
        ]
      }
    ]
  },
  {
    "unit_id": "u037",
    "capstone_index": 1,
    "episode_title_en": "Unit 37 Story 2: Pure Leadership at Our Home Council",
    "episode_title_bn": "ইউনিট ৩৭ গল্প ২: আমাদের পারিবারিক সভায় খাঁটি নেতৃত্ব",
    "target_words": [
      "Contact info",
      "Dear",
      "Delivered",
      "Description",
      "Experience",
      "Focus",
      "Guide",
      "Incredible",
      "Pure",
      "Role",
      "Step through",
      "Turning point",
      "Value",
      "Guest",
      "Council",
      "Doubt",
      "Expect",
      "Fall",
      "Familiar",
      "Leadership"
    ],
    "story_lines": [
      {
        "en": "Every Sunday evening, our dear family holds a warm council where every guest shares one pure experience.",
        "bn": "প্রতি রবিবার সন্ধ্যায় আমাদের প্রিয় পরিবার একটি উষ্ণ সভা করে যেখানে প্রতিটি অতিথি একটি খাঁটি অভিজ্ঞতা ভাগ করে।",
        "used_words": [
          "Dear",
          "Council",
          "Guest",
          "Pure",
          "Experience"
        ]
      },
      {
        "en": "Tonight a delivered card brings familiar contact info and a clear description of our community leadership club.",
        "bn": "আজ রাতে পৌঁছে দেওয়া একটি কার্ডে পরিচিত যোগাযোগের তথ্য ও আমাদের কমিউনিটি নেতৃত্ব ক্লাবের স্পষ্ট বর্ণনা আসে।",
        "used_words": [
          "Delivered",
          "Familiar",
          "Contact info",
          "Description",
          "Leadership"
        ]
      },
      {
        "en": "My mother gives calm focus and explains the role of a guide during an incredible turning point in life.",
        "bn": "আমার মা শান্ত মনোযোগ দেন এবং জীবনের একটি দারুণ মোড়ের সময় নির্দেশকের ভূমিকা ব্যাখ্যা করেন।",
        "used_words": [
          "Focus",
          "Role",
          "Guide",
          "Incredible",
          "Turning point"
        ]
      },
      {
        "en": "Do not expect zero trouble or fear a small fall; just value honesty when doubt appears.",
        "bn": "শূন্য সমস্যা আশা কোরো না বা ছোট পতনকে ভয় পেও না; সন্দেহ দেখা দিলে শুধু সততাকে মূল্য দাও।",
        "used_words": [
          "Expect",
          "Fall",
          "Value",
          "Doubt"
        ]
      },
      {
        "en": "Together, our family can step through tomorrow with strong leadership and hope.",
        "bn": "একসাথে আমাদের পরিবার শক্ত নেতৃত্ব ও আশা নিয়ে আগামীকাল পার করতে পারে।",
        "used_words": [
          "Step through",
          "Leadership"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "সাপ্তাহিক পারিবারিক অভ্যাস (Every Sunday), ভদ্র নিষেধ (Do not expect), ও \"our / my\" মালিকানা এখানে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "নিয়মিত অভ্যাস: Every Sunday",
          "en": "Every Sunday, our family holds a council.",
          "bn": "প্রতি রবিবার আমাদের পরিবার একটি সভা করে।"
        },
        {
          "rule_bn": "নিষেধ: Do not + ক্রিয়া",
          "en": "Do not expect zero trouble.",
          "bn": "শূন্য সমস্যা আশা কোরো না।"
        },
        {
          "rule_bn": "স্বরধ্বনির আগে \"an\"",
          "en": "An incredible turning point.",
          "bn": "একটি দারুণ নতুন মোড়।"
        },
        {
          "rule_bn": "সামর্থ্য: can",
          "en": "Our family can step through tomorrow.",
          "bn": "আমাদের পরিবার আগামীকাল পার হতে পারে।"
        }
      ],
      "easy_tip_bn": "\"Do not fear / Do not expect\" — সহজ উপদেশ দেওয়ার দারুণ ধরন!"
    },
    "conversions": [
      {
        "prompt_bn": "দয়া করে আমার যোগাযোগের তথ্য রাখো।",
        "expected_en": "Please keep my contact info.",
        "accepted_variants": [
          "Keep my contact info."
        ],
        "required_keywords": [
          "keep",
          "contact info"
        ],
        "word_tiles": [
          "Please",
          "keep",
          "my",
          "contact",
          "info",
          "dear",
          "guest",
          "role"
        ]
      },
      {
        "prompt_bn": "ডেলিভারি করা পার্সেলটি আজ আসে।",
        "expected_en": "The delivered parcel arrives today.",
        "accepted_variants": [
          "Today the delivered parcel arrives."
        ],
        "required_keywords": [
          "delivered",
          "parcel"
        ],
        "word_tiles": [
          "The",
          "delivered",
          "parcel",
          "arrives",
          "today",
          "is",
          "familiar"
        ]
      },
      {
        "prompt_bn": "আমার কাছে তোমার অভিজ্ঞতা খুব মূল্যবান।",
        "expected_en": "I value your experience a lot.",
        "accepted_variants": [
          "I value your experience."
        ],
        "required_keywords": [
          "value",
          "experience"
        ],
        "word_tiles": [
          "I",
          "value",
          "your",
          "experience",
          "a",
          "lot",
          "guide",
          "doubt"
        ]
      },
      {
        "prompt_bn": "এই পরিচিত ঘরটি আমাদের পরিবারের।",
        "expected_en": "This familiar room is our family room.",
        "accepted_variants": [
          "This familiar room belongs to our family."
        ],
        "required_keywords": [
          "familiar",
          "our",
          "family"
        ],
        "word_tiles": [
          "This",
          "familiar",
          "room",
          "is",
          "our",
          "family",
          "room",
          "focus"
        ]
      }
    ]
  },
  {
    "unit_id": "u038",
    "capstone_index": 0,
    "episode_title_en": "Unit 38 Story 1: Wildlife Vision in the Sky and Forest",
    "episode_title_bn": "ইউনিট ৩৮ গল্প ১: আকাশ ও বনে বন্যপ্রাণীর দৃষ্টিভঙ্গি",
    "target_words": [
      "Learn",
      "Project",
      "Self-doubt",
      "Sky",
      "Sound system",
      "Strength",
      "Trial",
      "Vision",
      "Butterfly",
      "Crab",
      "Deer",
      "Honeybee",
      "Lizard",
      "Monkey",
      "Owl",
      "Pigeon",
      "Rabbit",
      "Sparrow",
      "Spider",
      "Turtle"
    ],
    "story_lines": [
      {
        "en": "First, our class starts a wildlife project to learn about creatures beneath the blue sky and test a small sound system.",
        "bn": "প্রথমে নীল আকাশের নিচের প্রাণীদের সম্পর্কে শিখতে আমাদের ক্লাস একটি বন্যপ্রাণীর প্রজেক্ট শুরু করে এবং একটি ছোট শব্দযন্ত্র পরীক্ষা করে।",
        "used_words": [
          "Project",
          "Learn",
          "Sky",
          "Sound system"
        ]
      },
      {
        "en": "Without self-doubt, our clean park trial shows real strength and vision as we spot a butterfly, a honeybee, and a tiny spider.",
        "bn": "আত্ম-সন্দেহ ছাড়াই আমাদের পরিচ্ছন্ন পার্কের পরীক্ষা আসল শক্তি ও দৃষ্টিভঙ্গি দেখায় যখন আমরা একটি প্রজাপতি, মৌমাছি ও ছোট্ট মাকড়সা দেখি।",
        "used_words": [
          "Self-doubt",
          "Trial",
          "Strength",
          "Vision",
          "Butterfly",
          "Honeybee",
          "Spider"
        ]
      },
      {
        "en": "Near the wet stones, a shy crab walks sideways beside a slow turtle, and a small lizard rests in warm sun.",
        "bn": "ভেজা পাথরের কাছে একটি লাজুক কাঁকড়া ধীর কচ্ছপের পাশে বাঁকা হয়ে হাঁটে, এবং একটি ছোট টিকটিকি উষ্ণ রোদে বিশ্রাম নেয়।",
        "used_words": [
          "Crab",
          "Turtle",
          "Lizard"
        ]
      },
      {
        "en": "Soon a gentle deer watches our pet rabbit hop near a funny monkey hanging above them.",
        "bn": "শীঘ্রই একটি শান্ত হরিণ ওপরে ঝুলে থাকা মজার বানরের কাছে আমাদের পোষা খরগোশটিকে লাফাতে দেখে।",
        "used_words": [
          "Deer",
          "Rabbit",
          "Monkey"
        ]
      },
      {
        "en": "By dusk, a grey pigeon and a sparrow fly home, and a quiet owl always wakes up on the branch.",
        "bn": "সন্ধ্যায় একটি ধূসর কবুতর ও একটি চড়ুই বাসায় ফেরে, এবং একটি শান্ত পেঁচা সবসময় ডালে জেগে ওঠে।",
        "used_words": [
          "Pigeon",
          "Sparrow",
          "Owl"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "চলমান কাজ (am/is/are + -ing), নিয়মিত কাজ (walks / rests), এবং \"always / often / never\" ব্যবহার করে বন্যপ্রাণীর গল্প সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "প্রতিদিনের কাজ: -s",
          "en": "A shy crab walks sideways.",
          "bn": "একটি লাজুক কাঁকড়া পাশে হাঁটে।"
        },
        {
          "rule_bn": "এখন যা চলছে: -ing",
          "en": "A monkey hanging above them.",
          "bn": "একটি বানর তাদের ওপরে ঝুলছে।"
        },
        {
          "rule_bn": "সবসময়ের অভ্যাস: always",
          "en": "A quiet owl always wakes up.",
          "bn": "একটি শান্ত পেঁচা সবসময় জেগে ওঠে।"
        },
        {
          "rule_bn": "অবস্থান: near / beneath",
          "en": "Beneath the blue sky near stones.",
          "bn": "পাথরের কাছে নীল আকাশের নিচে।"
        }
      ],
      "easy_tip_bn": "\"always\" সবসময় মূল কাজের ঠিক আগেই বসে!"
    },
    "conversions": [
      {
        "prompt_bn": "পেঁচাটি সবসময় রাতে জেগে থাকে।",
        "expected_en": "The owl always wakes up at night.",
        "accepted_variants": [
          "An owl always wakes up at night."
        ],
        "required_keywords": [
          "owl",
          "always",
          "night"
        ],
        "word_tiles": [
          "The",
          "owl",
          "always",
          "wakes",
          "up",
          "at",
          "night",
          "pigeon",
          "deer"
        ]
      },
      {
        "prompt_bn": "কচ্ছপটি ধীরে চলে কিন্তু কখনো থামে না।",
        "expected_en": "The turtle moves slowly but never stops.",
        "accepted_variants": [
          "A turtle moves slowly but never stops."
        ],
        "required_keywords": [
          "turtle",
          "never"
        ],
        "word_tiles": [
          "The",
          "turtle",
          "moves",
          "slowly",
          "but",
          "never",
          "stops",
          "crab"
        ]
      },
      {
        "prompt_bn": "সে একটি সুন্দর প্রজাপতি দেখছে।",
        "expected_en": "She is watching a pretty butterfly.",
        "accepted_variants": [
          "She watches a pretty butterfly."
        ],
        "required_keywords": [
          "butterfly"
        ],
        "word_tiles": [
          "She",
          "is",
          "watching",
          "a",
          "pretty",
          "butterfly",
          "honeybee",
          "spider"
        ]
      },
      {
        "prompt_bn": "শব্দযন্ত্রটি এখন ভালো কাজ করছে।",
        "expected_en": "The sound system is working well now.",
        "accepted_variants": [
          "The sound system works well now."
        ],
        "required_keywords": [
          "sound system",
          "working"
        ],
        "word_tiles": [
          "The",
          "sound",
          "system",
          "is",
          "working",
          "well",
          "now",
          "sky"
        ]
      }
    ]
  },
  {
    "unit_id": "u038",
    "capstone_index": 1,
    "episode_title_en": "Unit 38 Story 2: A Sunny Garden Trial Day",
    "episode_title_bn": "ইউনিট ৩৮ গল্প ২: রোদেলা বাগানের পরীক্ষার দিন",
    "target_words": [
      "Learn",
      "Project",
      "Self-doubt",
      "Sky",
      "Sound system",
      "Strength",
      "Trial",
      "Vision",
      "Butterfly",
      "Crab",
      "Deer",
      "Honeybee",
      "Lizard",
      "Monkey",
      "Owl",
      "Pigeon",
      "Rabbit",
      "Sparrow",
      "Spider",
      "Turtle"
    ],
    "story_lines": [
      {
        "en": "This morning, Rina sets up a small sound system for a garden trial project with real vision and quiet strength.",
        "bn": "আজ সকালে রিনা আসল দৃষ্টিভঙ্গি ও শান্ত শক্তি নিয়ে বাগানের পরীক্ষার প্রজেক্টের জন্য একটি ছোট শব্দযন্ত্র বসায়।",
        "used_words": [
          "Sound system",
          "Trial",
          "Project",
          "Vision",
          "Strength"
        ]
      },
      {
        "en": "She drops her self-doubt as children learn how a honeybee, butterfly, and spider help plants under the open sky.",
        "bn": "শিশুরা যখন খোলা আকাশের নিচে মৌমাছি, প্রজাপতি ও মাকড়সা কীভাবে গাছকে সাহায্য করে তা শেখে, তখন তার আত্ম-সন্দেহ চলে যায়।",
        "used_words": [
          "Self-doubt",
          "Learn",
          "Honeybee",
          "Butterfly",
          "Spider",
          "Sky"
        ]
      },
      {
        "en": "On the roof, a sparrow and pigeon chirp, and a warm lizard climbs near a rabbit chewing fresh carrots.",
        "bn": "ছাদে একটি চড়ুই ও কবুতর কিচিরমিচির করে, এবং তাজা গাজর চিবানো খরগোশের কাছে একটি টিকটিকি চড়ে।",
        "used_words": [
          "Sparrow",
          "Pigeon",
          "Lizard",
          "Rabbit"
        ]
      },
      {
        "en": "In a picture board nearby, kids compare a fast monkey, a shy deer, a tiny red crab, and a calm turtle.",
        "bn": "পাশের একটি ছবির বোর্ডে শিশুরা একটি দ্রুত বানর, লাজুক হরিণ, ছোট্ট লাল কাঁকড়া ও শান্ত কচ্ছপের তুলনা করে।",
        "used_words": [
          "Monkey",
          "Deer",
          "Crab",
          "Turtle"
        ]
      },
      {
        "en": "Before night falls, they draw one wise owl to finish their favorite wildlife project.",
        "bn": "রাত নামার আগে তারা তাদের প্রিয় বন্যপ্রাণীর প্রজেক্ট শেষ করতে একটি বুদ্ধিমান পেঁচা আঁকে।",
        "used_words": [
          "Owl",
          "Project"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রশ্ন করা (Do you see?), বর্তমান কাল (climbs, compares), ও \"often / never\" অভ্যাস একসাথে শেখা হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "প্রতিদিনের কাজ: -s",
          "en": "A lizard climbs near a rabbit.",
          "bn": "একটি টিকটিকি খরগোশের কাছে ওঠে।"
        },
        {
          "rule_bn": "কোনো কিছুর অবস্থান",
          "en": "On the roof / under the sky.",
          "bn": "ছাদের ওপর / আকাশের নিচে।"
        },
        {
          "rule_bn": "অনেক প্রাণীর কথা: compare",
          "en": "Kids compare a monkey and deer.",
          "bn": "শিশুরা বানর ও হরিণের তুলনা করে।"
        },
        {
          "rule_bn": "কাজের কারণ: to + ক্রিয়া",
          "en": "Draw one owl to finish.",
          "bn": "শেষ করতে একটি পেঁচা আঁকে।"
        }
      ],
      "easy_tip_bn": "\"a / an\" + গুণের শব্দ + প্রাণীর নাম: যেমন \"a shy deer\"!"
    },
    "conversions": [
      {
        "prompt_bn": "আমাদের খরগোশটি প্রায়ই উঠোনে লাফায়।",
        "expected_en": "Our rabbit often hops in the yard.",
        "accepted_variants": [
          "My rabbit often hops in the yard."
        ],
        "required_keywords": [
          "rabbit",
          "often"
        ],
        "word_tiles": [
          "Our",
          "rabbit",
          "often",
          "hops",
          "in",
          "the",
          "yard",
          "sparrow",
          "owl"
        ]
      },
      {
        "prompt_bn": "তুমি কি গাছে বানরটি দেখতে পাও?",
        "expected_en": "Do you see the monkey in the tree?",
        "accepted_variants": [
          "Can you see the monkey in the tree?"
        ],
        "required_keywords": [
          "monkey",
          "tree"
        ],
        "word_tiles": [
          "Do",
          "you",
          "see",
          "the",
          "monkey",
          "in",
          "the",
          "tree",
          "deer"
        ]
      },
      {
        "prompt_bn": "হরিণটি শান্তভাবে পানি পান করছে।",
        "expected_en": "The deer is drinking water quietly.",
        "accepted_variants": [
          "A deer is drinking water quietly."
        ],
        "required_keywords": [
          "deer",
          "drinking"
        ],
        "word_tiles": [
          "The",
          "deer",
          "is",
          "drinking",
          "water",
          "quietly",
          "lizard",
          "crab"
        ]
      },
      {
        "prompt_bn": "ছাদে কি একটি কবুতর আছে?",
        "expected_en": "Is there a pigeon on the roof?",
        "accepted_variants": [
          "Is a pigeon on the roof?"
        ],
        "required_keywords": [
          "pigeon",
          "roof"
        ],
        "word_tiles": [
          "Is",
          "there",
          "a",
          "pigeon",
          "on",
          "the",
          "roof",
          "spider",
          "trial"
        ]
      }
    ]
  },
  {
    "unit_id": "u039",
    "capstone_index": 0,
    "episode_title_en": "Unit 39 Story 1: Cooking Away Every Worry",
    "episode_title_bn": "ইউনিট ৩৯ গল্প ১: রান্নায় সব চিন্তা দূর করা",
    "target_words": [
      "Angry",
      "Excited",
      "Glad",
      "Worried",
      "Bake",
      "Cheese",
      "Chili",
      "Garlic",
      "Ginger",
      "Accepted",
      "Aid",
      "Alternative",
      "Complete",
      "Conflict",
      "Fail",
      "Fear",
      "Gift",
      "Gone",
      "Impact",
      "Issue"
    ],
    "story_lines": [
      {
        "en": "At first, Nila feels worried, yet excited. She is never angry over one tiny issue and can bake a dinner cake.",
        "bn": "শুরুতে নীলা চিন্তিত, তবুও উত্তেজিত বোধ করে। ছোট একটি সমস্যায় সে কখনো রাগে না এবং রাতের খাবারের কেক বেক করতে পারে।",
        "used_words": [
          "Worried",
          "Excited",
          "Bake",
          "Angry",
          "Issue"
        ]
      },
      {
        "en": "Her brother brings kind aid, and she keeps the accepted spice mix for a complete soup with garlic, ginger, chili, and soft cheese.",
        "bn": "তার ভাই সদয় সাহায্য আনে, এবং সে রসুন, আদা, মরিচ ও নরম চিজসহ একটি সম্পূর্ণ স্যুপের জন্য গ্রহণ করা মশলার মিশ্রণ রাখে।",
        "used_words": [
          "Aid",
          "Accepted",
          "Complete",
          "Garlic",
          "Ginger",
          "Chili",
          "Cheese"
        ]
      },
      {
        "en": "When a small conflict happens over salt, Mom suggests a tasty alternative, and their meals never fail.",
        "bn": "লবণ নিয়ে ছোট একটি দ্বন্দ্ব হলে মা একটি সুস্বাদু বিকল্পের পরামর্শ দেন, এবং তাদের খাবার কখনো নষ্ট হয় না।",
        "used_words": [
          "Conflict",
          "Alternative",
          "Fail"
        ]
      },
      {
        "en": "Soon her fear is completely gone, and she wraps a warm slice as a sweet gift for her neighbor.",
        "bn": "শীঘ্রই তার ভয় পুরোপুরি চলে যায়, আর সে প্রতিবেশীর জন্য মিষ্টি উপহার হিসেবে একটি গরম টুকরো মুড়িয়ে নেয়।",
        "used_words": [
          "Fear",
          "Gone",
          "Gift"
        ]
      },
      {
        "en": "Everyone is glad. One caring meal makes a huge positive impact on the whole evening.",
        "bn": "সবাই আনন্দিত। একটি যত্নশীল খাবার পুরো সন্ধ্যায় দারুণ ইতিবাচক প্রভাব ফেলে।",
        "used_words": [
          "Glad",
          "Impact"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "মনের অবস্থা (worried / glad / angry), \"Do you like?\", \"can\" এর সহজ রূপ, এবং \"my / her\" মালিকানা একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "অনুভূতির শব্দ: is / feels",
          "en": "Everyone is glad; Nila feels worried.",
          "bn": "সবাই খুশি; নীলা চিন্তিত বোধ করে।"
        },
        {
          "rule_bn": "নেতিবাচক: will never",
          "en": "Their meal never fails.",
          "bn": "তাদের খাবার কখনো নষ্ট হয় না।"
        },
        {
          "rule_bn": "মালিকানা: her / their",
          "en": "Her fear is gone.",
          "bn": "তার ভয় চলে গেছে।"
        },
        {
          "rule_bn": "উদ্দেশ্য বোঝাতে: to + ক্রিয়া",
          "en": "Accepted aid to complete soup.",
          "bn": "স্যুপ শেষ করতে সাহায্য গ্রহণ করল।"
        }
      ],
      "easy_tip_bn": "\"my fear\", \"your gift\", \"her brother\" — মালিকানা শব্দ নামের ঠিক আগে!"
    },
    "conversions": [
      {
        "prompt_bn": "তুমি কি পনির আর মরিচ পছন্দ করো?",
        "expected_en": "Do you like cheese and chili?",
        "accepted_variants": [
          "Do you like chili and cheese?"
        ],
        "required_keywords": [
          "cheese",
          "chili"
        ],
        "word_tiles": [
          "Do",
          "you",
          "like",
          "cheese",
          "and",
          "chili",
          "garlic",
          "ginger"
        ]
      },
      {
        "prompt_bn": "আমি আজ আমার কাজটি শেষ করতে পারি।",
        "expected_en": "I can complete my work today.",
        "accepted_variants": [
          "I can complete my task today."
        ],
        "required_keywords": [
          "can",
          "complete"
        ],
        "word_tiles": [
          "I",
          "can",
          "complete",
          "my",
          "work",
          "today",
          "fail",
          "aid"
        ]
      },
      {
        "prompt_bn": "আমার সব ভয় এখন চলে গেছে।",
        "expected_en": "All my fear is gone now.",
        "accepted_variants": [
          "My fear is gone now."
        ],
        "required_keywords": [
          "fear",
          "gone"
        ],
        "word_tiles": [
          "All",
          "my",
          "fear",
          "is",
          "gone",
          "now",
          "gift",
          "issue"
        ]
      },
      {
        "prompt_bn": "সে পরীক্ষা নিয়ে চিন্তিত নয়।",
        "expected_en": "She is not worried about the test.",
        "accepted_variants": [
          "She isn't worried about the test."
        ],
        "required_keywords": [
          "worried",
          "test"
        ],
        "word_tiles": [
          "She",
          "is",
          "not",
          "worried",
          "about",
          "the",
          "test",
          "angry",
          "glad"
        ]
      }
    ]
  },
  {
    "unit_id": "u039",
    "capstone_index": 1,
    "episode_title_en": "Unit 39 Story 2: A Gift That Ended a Conflict",
    "episode_title_bn": "ইউনিট ৩৯ গল্প ২: যে উপহার একটি দ্বন্দ্ব শেষ করল",
    "target_words": [
      "Angry",
      "Excited",
      "Glad",
      "Worried",
      "Bake",
      "Cheese",
      "Chili",
      "Garlic",
      "Ginger",
      "Accepted",
      "Aid",
      "Alternative",
      "Complete",
      "Conflict",
      "Fail",
      "Fear",
      "Gift",
      "Gone",
      "Impact",
      "Issue"
    ],
    "story_lines": [
      {
        "en": "Today two cousins feel angry and worried over a small kitchen issue and a dinner fail.",
        "bn": "আজ দুই কাজিন ছোট একটি রান্নাঘরের সমস্যা ও খাবার নষ্ট হওয়ার আশঙ্কায় রাগ ও চিন্তিত বোধ করে।",
        "used_words": [
          "Angry",
          "Issue",
          "Worried",
          "Fail"
        ]
      },
      {
        "en": "They skip conflict, keep the accepted kind aid from Uncle Rahim, and pick a tasty alternative.",
        "bn": "তারা দ্বন্দ্ব এড়ায়, রহিম চাচার গ্রহণ করা সদয় সাহায্য রাখে এবং একটি সুস্বাদু বিকল্প বেছে নেয়।",
        "used_words": [
          "Conflict",
          "Accepted",
          "Aid",
          "Alternative"
        ]
      },
      {
        "en": "Excited again, they bake warm bread with soft cheese and simmer fresh garlic, yellow ginger, and one red chili.",
        "bn": "আবার উত্তেজিত হয়ে তারা নরম চিজসহ গরম রুটি বেক করে এবং তাজা রসুন, হলুদ আদা ও একটি লাল মরিচ সেদ্ধ করে।",
        "used_words": [
          "Excited",
          "Bake",
          "Cheese",
          "Garlic",
          "Ginger",
          "Chili"
        ]
      },
      {
        "en": "Soon all fear is gone, and they send a complete plate over as a thoughtful gift.",
        "bn": "শীঘ্রই সব ভয় চলে যায় এবং তারা একটি পূর্ণ থালা সুন্দর উপহার হিসেবে পাঠিয়ে দেয়।",
        "used_words": [
          "Fear",
          "Gone",
          "Complete",
          "Gift"
        ]
      },
      {
        "en": "Both feel deeply glad. One forgiving gesture leaves a lasting impact.",
        "bn": "দুজনেই গভীরভাবে খুশি। একটি ক্ষমাশীল আচরণ দীর্ঘস্থায়ী প্রভাব ফেলে।",
        "used_words": [
          "Glad",
          "Impact"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "অনুভূতি প্রকাশ (angry / excited / glad), \"Do you have?\", ও \"always uses\" অভ্যাস একসাথে দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "মনের ভাব: feel glad",
          "en": "Both feel deeply glad.",
          "bn": "দুজনেই খুব আনন্দিত বোধ করে।"
        },
        {
          "rule_bn": "প্রশ্ন ও উত্তর",
          "en": "Are you baking a cake today?",
          "bn": "তুমি কি আজ কেক বেক করছ?"
        },
        {
          "rule_bn": "সামর্থ্য: can",
          "en": "A kind gift can help.",
          "bn": "একটি সদয় উপহার সাহায্য করতে পারে।"
        },
        {
          "rule_bn": "সমস্যা নেই: gone",
          "en": "Soon all fear is gone.",
          "bn": "শীঘ্রই সব ভয় চলে যায়।"
        }
      ],
      "easy_tip_bn": "\"instead of + নাম\" মানে \"বদলে\" (instead of conflict = দ্বন্দ্বের বদলে)!"
    },
    "conversions": [
      {
        "prompt_bn": "তুমি কি আজ কেক বেক করছ?",
        "expected_en": "Are you baking a cake today?",
        "accepted_variants": [
          "Do you bake a cake today?"
        ],
        "required_keywords": [
          "cake",
          "today"
        ],
        "word_tiles": [
          "Are",
          "you",
          "baking",
          "a",
          "cake",
          "today",
          "glad",
          "bake"
        ]
      },
      {
        "prompt_bn": "সে সবসময় রসুন ও আদা ব্যবহার করে।",
        "expected_en": "He always uses garlic and ginger.",
        "accepted_variants": [
          "She always uses garlic and ginger."
        ],
        "required_keywords": [
          "always",
          "garlic",
          "ginger"
        ],
        "word_tiles": [
          "He",
          "always",
          "uses",
          "garlic",
          "and",
          "ginger",
          "cheese",
          "chili"
        ]
      },
      {
        "prompt_bn": "এই উপহারটির একটি বড় প্রভাব আছে।",
        "expected_en": "This gift has a big impact.",
        "accepted_variants": [
          "That gift has a big impact."
        ],
        "required_keywords": [
          "gift",
          "impact"
        ],
        "word_tiles": [
          "This",
          "gift",
          "has",
          "a",
          "big",
          "impact",
          "fear",
          "issue"
        ]
      },
      {
        "prompt_bn": "আজ আমি খুব খুশি।",
        "expected_en": "I am very glad today.",
        "accepted_variants": [
          "I am glad today."
        ],
        "required_keywords": [
          "glad",
          "today"
        ],
        "word_tiles": [
          "I",
          "am",
          "very",
          "glad",
          "today",
          "to",
          "see"
        ]
      }
    ]
  },
  {
    "unit_id": "u040",
    "capstone_index": 0,
    "episode_title_en": "Unit 40 Story 1: Arif’s First Online Live Session",
    "episode_title_bn": "ইউনিট ৪০ গল্প ১: আরিফের প্রথম সরাসরি অনলাইন ক্লাস",
    "target_words": [
      "Judge",
      "Real test",
      "Simple plan",
      "Situation",
      "Step forward",
      "Voice note",
      "Break-up",
      "Content",
      "Cute",
      "Emotional damage",
      "Fan",
      "Likes",
      "Live session",
      "Pop-up",
      "Queen",
      "Real thoughts",
      "Schedule",
      "Secure",
      "Views",
      "Allowed"
    ],
    "story_lines": [
      {
        "en": "Before his first live session, Arif writes a simple plan and a secure weekly schedule for his cute study content.",
        "bn": "তার প্রথম সরাসরি অনলাইন ক্লাসের আগে আরিফ তার মিষ্টি স্টাডি কনটেন্টের জন্য একটি সাধারণ পরিকল্পনা ও নিরাপদ সাপ্তাহিক সময়সূচি লেখে।",
        "used_words": [
          "Live session",
          "Simple plan",
          "Secure",
          "Schedule",
          "Cute",
          "Content"
        ]
      },
      {
        "en": "It feels like a real test in a new situation, yet he decides not to judge himself and takes one brave step forward.",
        "bn": "নতুন পরিস্থিতিতে এটি একটি প্রকৃত পরীক্ষার মতো লাগে, তবুও সে নিজেকে বিচার না করার সিদ্ধান্ত নেয় এবং সাহস করে এক ধাপ এগিয়ে যায়।",
        "used_words": [
          "Real test",
          "Situation",
          "Judge",
          "Step forward"
        ]
      },
      {
        "en": "Only allowed helpers can open his folder, and his smart sister acts like the queen of tech fixes when a pop-up appears.",
        "bn": "শুধু অনুমোদিত সহকারীরাই তার ফোল্ডার খুলতে পারে, আর হঠাৎ পপ-আপ দেখা দিলে তার বুদ্ধিমান বোন টেক সমস্যার রাণীর মতো কাজ করে।",
        "used_words": [
          "Allowed",
          "Queen",
          "Pop-up"
        ]
      },
      {
        "en": "During the chat, one loyal fan sends a funny voice note joking about a silly break-up and fake emotional damage.",
        "bn": "আলাপের সময় একজন বিশ্বস্ত ভক্ত একটি মজার ভয়েস নোট পাঠিয়ে মজার সম্পর্কচ্ছেদ ও কাল্পনিক মানসিক আঘাত নিয়ে কৌতুক করে।",
        "used_words": [
          "Fan",
          "Voice note",
          "Break-up",
          "Emotional damage"
        ]
      },
      {
        "en": "Honestly, the video shares real thoughts and receives warm likes and steady views from happy learners.",
        "bn": "সত্যি বলতে, ভিডিওটি বাস্তব ভাবনা ভাগ করে এবং খুশি শিক্ষার্থীদের কাছ থেকে উষ্ণ লাইক ও স্থায়ী ভিউ পায়।",
        "used_words": [
          "Real thoughts",
          "Likes",
          "Views"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "উপদেশ (Don't judge), \"always\" কোথায় বসে, \"many\" + বহুবচন (likes / views), এবং \"Are we allowed to?\" একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "নিষেধ বা উপদেশ: not to / Don't",
          "en": "Decides not to judge himself.",
          "bn": "নিজেকে বিচার না করার সিদ্ধান্ত নেয়।"
        },
        {
          "rule_bn": "অনুমতি: allowed",
          "en": "Only allowed helpers can open it.",
          "bn": "শুধু অনুমোদিত সহকারীরাই এটি খুলতে পারে।"
        },
        {
          "rule_bn": "বহুবচন: likes / views",
          "en": "Warm likes and steady views.",
          "bn": "উষ্ণ লাইক ও নিয়মিত ভিউ।"
        },
        {
          "rule_bn": "কখন ও কোথায়: Before / During",
          "en": "During the chat, one fan writes.",
          "bn": "আলাপের সময় একজন ভক্ত লেখে।"
        }
      ],
      "easy_tip_bn": "\"likes\" ও \"views\" গোনা যায় — তাই এদের আগে \"many\" বসাতে পারো!"
    },
    "conversions": [
      {
        "prompt_bn": "মানুষকে খুব তাড়াতাড়ি বিচার করো না।",
        "expected_en": "Don't judge people too fast.",
        "accepted_variants": [
          "Do not judge people too fast."
        ],
        "required_keywords": [
          "judge"
        ],
        "word_tiles": [
          "Don't",
          "judge",
          "people",
          "too",
          "fast",
          "plan",
          "test"
        ]
      },
      {
        "prompt_bn": "আমরা আজ রাতে একটি লাইভ সেশন করছি।",
        "expected_en": "We are having a live session tonight.",
        "accepted_variants": [
          "We are doing a live session tonight."
        ],
        "required_keywords": [
          "live session",
          "tonight"
        ],
        "word_tiles": [
          "We",
          "are",
          "having",
          "a",
          "live",
          "session",
          "tonight",
          "fan"
        ]
      },
      {
        "prompt_bn": "এই ভিডিওটি অনেক লাইক পাচ্ছে।",
        "expected_en": "This video is getting many likes.",
        "accepted_variants": [
          "This video gets many likes."
        ],
        "required_keywords": [
          "video",
          "likes"
        ],
        "word_tiles": [
          "This",
          "video",
          "is",
          "getting",
          "many",
          "likes",
          "views"
        ]
      },
      {
        "prompt_bn": "আমাদের কি এখানে ছবি তোলা অনুমোদিত?",
        "expected_en": "Are we allowed to take photos here?",
        "accepted_variants": [
          "Is it allowed to take photos here?"
        ],
        "required_keywords": [
          "allowed",
          "photos"
        ],
        "word_tiles": [
          "Are",
          "we",
          "allowed",
          "to",
          "take",
          "photos",
          "here",
          "secure"
        ]
      }
    ]
  },
  {
    "unit_id": "u040",
    "capstone_index": 1,
    "episode_title_en": "Unit 40 Story 2: Mina’s Secure Study Schedule",
    "episode_title_bn": "ইউনিট ৪০ গল্প ২: মিনার নিরাপদ পড়ার সময়সূচি",
    "target_words": [
      "Judge",
      "Real test",
      "Simple plan",
      "Situation",
      "Step forward",
      "Voice note",
      "Break-up",
      "Content",
      "Cute",
      "Emotional damage",
      "Fan",
      "Likes",
      "Live session",
      "Pop-up",
      "Queen",
      "Real thoughts",
      "Schedule",
      "Secure",
      "Views",
      "Allowed"
    ],
    "story_lines": [
      {
        "en": "Mina builds a calm schedule and secure page where only allowed members can share real thoughts.",
        "bn": "মিনা একটি শান্ত সময়সূচি ও নিরাপদ পেজ তৈরি করে যেখানে শুধু অনুমোদিত সদস্যরাই আসল চিন্তাধারা ভাগ করতে পারে।",
        "used_words": [
          "Schedule",
          "Secure",
          "Allowed",
          "Real thoughts"
        ]
      },
      {
        "en": "She follows a simple plan for cute English content, not worrying about likes or high views.",
        "bn": "সে লাইক বা বেশি ভিউ নিয়ে চিন্তা না করে সুন্দর ইংরেজি কনটেন্টের একটি সহজ পরিকল্পনা অনুসরণ করে।",
        "used_words": [
          "Simple plan",
          "Cute",
          "Content",
          "Likes",
          "Views"
        ]
      },
      {
        "en": "Today a small pop-up breaks her screen during a live session, making the situation feel like a real test.",
        "bn": "আজ একটি সরাসরি অনলাইন ক্লাসের সময় ছোট পপ-আপ তার স্ক্রিন ঢেকে দেয়, ফলে পরিস্থিতিটি একটি প্রকৃত পরীক্ষার মতো লাগে।",
        "used_words": [
          "Pop-up",
          "Live session",
          "Situation",
          "Real test"
        ]
      },
      {
        "en": "One cheerful fan sends a voice note calling it funny emotional damage after a fake break-up skit.",
        "bn": "একজন হাসিখুশি ভক্ত একটি ভয়েস নোট পাঠিয়ে নকল সম্পর্কচ্ছেদের অভিনয়ের পর একে মজার মানসিক আঘাত বলে ডাকে।",
        "used_words": [
          "Fan",
          "Voice note",
          "Emotional damage",
          "Break-up"
        ]
      },
      {
        "en": "Mina smiles like a calm queen, chooses not to judge herself, and takes her next step forward proudly.",
        "bn": "মিনা শান্ত রাণীর মতো হাসে, নিজেকে বিচার না করার সিদ্ধান্ত নেয় এবং গর্বের সাথে পরের ধাপে এগিয়ে যায়।",
        "used_words": [
          "Queen",
          "Judge",
          "Step forward"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "নিয়মিত অভ্যাস (follows, builds), নিষেধ (not to judge), এবং চলমান কাজ একসাথে জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "she হলে ক্রিয়ার শেষে -s",
          "en": "Mina builds a calm schedule.",
          "bn": "মিনা একটি শান্ত সময়সূচি তৈরি করে।"
        },
        {
          "rule_bn": "always এর জায়গা",
          "en": "Her content is always cute.",
          "bn": "তার কনটেন্ট সবসময় মিষ্টি।"
        },
        {
          "rule_bn": "বিকল্প বলা: instead of",
          "en": "Simple plans, not high views.",
          "bn": "বেশি ভিউ নয়, সহজ পরিকল্পনা।"
        },
        {
          "rule_bn": "সামর্থ্য: can",
          "en": "Allowed members can share thoughts.",
          "bn": "অনুমোদিত সদস্যরা চিন্তা ভাগ করতে পারে।"
        }
      ],
      "easy_tip_bn": "\"always\" মূল কাজের আগে, আর \"is / are\"-এর পরে বসে!"
    },
    "conversions": [
      {
        "prompt_bn": "তার কনটেন্ট সবসময় খুব মিষ্টি ও সহজ।",
        "expected_en": "Her content is always very cute and simple.",
        "accepted_variants": [
          "Her content is always cute and simple."
        ],
        "required_keywords": [
          "content",
          "always",
          "cute"
        ],
        "word_tiles": [
          "Her",
          "content",
          "is",
          "always",
          "very",
          "cute",
          "and",
          "simple",
          "fan"
        ]
      },
      {
        "prompt_bn": "আমি এখন একটি ভয়েস নোট পাঠাচ্ছি।",
        "expected_en": "I am sending a voice note now.",
        "accepted_variants": [
          "I send a voice note now."
        ],
        "required_keywords": [
          "sending",
          "voice note"
        ],
        "word_tiles": [
          "I",
          "am",
          "sending",
          "a",
          "voice",
          "note",
          "now",
          "schedule"
        ]
      },
      {
        "prompt_bn": "আমার একটি পরিষ্কার সময়সূচি আছে।",
        "expected_en": "I have a clear schedule.",
        "accepted_variants": [
          "I have a clean schedule."
        ],
        "required_keywords": [
          "have",
          "schedule"
        ],
        "word_tiles": [
          "I",
          "have",
          "a",
          "clear",
          "schedule",
          "secure",
          "allowed"
        ]
      },
      {
        "prompt_bn": "এটি তার জন্য একটি প্রকৃত পরীক্ষা।",
        "expected_en": "This is a real test for him.",
        "accepted_variants": [
          "This is a real test for her."
        ],
        "required_keywords": [
          "real test"
        ],
        "word_tiles": [
          "This",
          "is",
          "a",
          "real",
          "test",
          "for",
          "him",
          "judge"
        ]
      }
    ]
  },
  {
    "unit_id": "u041",
    "capstone_index": 0,
    "episode_title_en": "Unit 41 Story 1: Friends Ready for the Winter Program",
    "episode_title_bn": "ইউনিট ৪১ গল্প ১: শীতকালীন অনুষ্ঠানের জন্য প্রস্তুত বন্ধুরা",
    "target_words": [
      "Competition",
      "Confidence",
      "Creative",
      "Draft",
      "Eye contact",
      "Fly",
      "Funding",
      "Honestly",
      "Imagine",
      "Land",
      "Meant to be",
      "Officer",
      "Popular",
      "Powerful",
      "Practice",
      "Present",
      "Program",
      "Public speaking",
      "Selected",
      "Snow-covered"
    ],
    "story_lines": [
      {
        "en": "Two close friends join a popular winter competition and program as selected speakers, and they present a creative draft.",
        "bn": "দুই ঘনিষ্ঠ বন্ধু নির্বাচিত বক্তা হিসেবে একটি জনপ্রিয় শীতকালীন প্রতিযোগিতা ও অনুষ্ঠানে অংশ নেয়, এবং তারা একটি সৃজনশীল খসড়া উপস্থাপন করে।",
        "used_words": [
          "Selected",
          "Popular",
          "Competition",
          "Program",
          "Present",
          "Creative",
          "Draft"
        ]
      },
      {
        "en": "Honestly, they imagine a fun trip to fly far away and land inside a quiet snow-covered village.",
        "bn": "সত্যি বলতে, তারা দূরে উড়ে গিয়ে বরফে ঢাকা একটি শান্ত গ্রামে নামার মজার ভ্রমণের কল্পনা করে।",
        "used_words": [
          "Honestly",
          "Imagine",
          "Fly",
          "Land",
          "Snow-covered"
        ]
      },
      {
        "en": "A kind community officer helps arrange small funding for their posters and cheers their daily practice.",
        "bn": "একজন সদয় কমিউনিটি কর্মকর্তা তাদের পোস্টারের জন্য অল্প অর্থায়নের ব্যবস্থা করেন এবং তাদের প্রতিদিনের অনুশীলনে উৎসাহ দেন।",
        "used_words": [
          "Officer",
          "Funding",
          "Practice"
        ]
      },
      {
        "en": "During public speaking, good eye contact builds calm confidence and gives their voices a powerful, warm tone.",
        "bn": "জনসম্মুখে কথা বলার সময় চোখে চোখ রাখা শান্ত আত্মবিশ্বাস গড়ে তোলে এবং তাদের কণ্ঠে একটি শক্তিশালী ও উষ্ণ সুর দেয়।",
        "used_words": [
          "Public speaking",
          "Eye contact",
          "Confidence",
          "Powerful"
        ]
      },
      {
        "en": "After the applause, they smile. Their friendship is truly meant to be.",
        "bn": "হাততালির পর তারা হাসে। তাদের বন্ধুত্ব সত্যিই চিরস্থায়ী হওয়ার মতো।",
        "used_words": [
          "Meant to be"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রশ্ন (Are you going? / does), মালিকানা (her / our), ও \"at the program\" এর মতো সঠিক ব্যবহার একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "অনুষ্ঠানের আগে: at / for",
          "en": "Selected for a popular program.",
          "bn": "একটি জনপ্রিয় অনুষ্ঠানের জন্য নির্বাচিত।"
        },
        {
          "rule_bn": "মালিকানা: their / her / our",
          "en": "Their voices have a powerful tone.",
          "bn": "তাদের কণ্ঠে শক্তিশালী সুর আছে।"
        },
        {
          "rule_bn": "ভবিষ্যতের ইচ্ছা: will present",
          "en": "They present a creative draft.",
          "bn": "তারা একটি সৃজনশীল খসড়া উপস্থাপন করে।"
        },
        {
          "rule_bn": "সময়ের সাথে: During",
          "en": "During public speaking, keep eye contact.",
          "bn": "জনসম্মুখে কথা বলার সময় চোখে চোখ রাখো।"
        }
      ],
      "easy_tip_bn": "\"During + নাম\" মানে \"চলাকালীন\" (During public speaking)!"
    },
    "conversions": [
      {
        "prompt_bn": "সে একটি সৃজনশীল খসড়া লিখছে।",
        "expected_en": "She is writing a creative draft.",
        "accepted_variants": [
          "He is writing a creative draft."
        ],
        "required_keywords": [
          "creative",
          "draft"
        ],
        "word_tiles": [
          "She",
          "is",
          "writing",
          "a",
          "creative",
          "draft",
          "program",
          "officer"
        ]
      },
      {
        "prompt_bn": "ভালো চোখে চোখ রাখলে আত্মবিশ্বাস বাড়ে।",
        "expected_en": "Good eye contact builds confidence.",
        "accepted_variants": [
          "Good eye contact gives confidence."
        ],
        "required_keywords": [
          "eye contact",
          "confidence"
        ],
        "word_tiles": [
          "Good",
          "eye",
          "contact",
          "builds",
          "confidence",
          "popular",
          "powerful"
        ]
      },
      {
        "prompt_bn": "বিমানটি কখন অবতরণ করে?",
        "expected_en": "When does the plane land?",
        "accepted_variants": [
          "When is the plane landing?"
        ],
        "required_keywords": [
          "plane",
          "land"
        ],
        "word_tiles": [
          "When",
          "does",
          "the",
          "plane",
          "land",
          "fly",
          "funding"
        ]
      },
      {
        "prompt_bn": "তুমি কি অনুষ্ঠানে গল্পটি উপস্থাপন করবে?",
        "expected_en": "Can you present the story at the program?",
        "accepted_variants": [
          "Do you present the story at the program?"
        ],
        "required_keywords": [
          "present",
          "program"
        ],
        "word_tiles": [
          "Can",
          "you",
          "present",
          "the",
          "story",
          "at",
          "the",
          "program",
          "selected"
        ]
      }
    ]
  },
  {
    "unit_id": "u041",
    "capstone_index": 1,
    "episode_title_en": "Unit 41 Story 2: A Powerful Team Practice",
    "episode_title_bn": "ইউনিট ৪১ গল্প ২: একটি শক্তিশালী দলগত অনুশীলন",
    "target_words": [
      "Competition",
      "Confidence",
      "Creative",
      "Draft",
      "Eye contact",
      "Fly",
      "Funding",
      "Honestly",
      "Imagine",
      "Land",
      "Meant to be",
      "Officer",
      "Popular",
      "Powerful",
      "Practice",
      "Present",
      "Program",
      "Public speaking",
      "Selected",
      "Snow-covered"
    ],
    "story_lines": [
      {
        "en": "Before the school competition, Kamal checks a creative draft for our popular music and story program.",
        "bn": "স্কুল প্রতিযোগিতার আগে কামাল আমাদের জনপ্রিয় গান ও গল্পের অনুষ্ঠানের জন্য একটি সৃজনশীল খসড়া দেখে নেয়।",
        "used_words": [
          "Competition",
          "Creative",
          "Draft",
          "Popular",
          "Program"
        ]
      },
      {
        "en": "Honestly, we save small funding each month and imagine a trip to fly and land near snow-covered hills.",
        "bn": "সত্যি বলতে, আমরা প্রতি মাসে অল্প অর্থায়ন জমাই এবং বরফে ঢাকা পাহাড়ের কাছে উড়ে গিয়ে নামার ভ্রমণের কল্পনা করি।",
        "used_words": [
          "Honestly",
          "Funding",
          "Imagine",
          "Fly",
          "Land",
          "Snow-covered"
        ]
      },
      {
        "en": "A helpful park officer listens to our public speaking practice and teaches us to keep steady eye contact.",
        "bn": "একজন সাহায্যকারী পার্ক কর্মকর্তা আমাদের জনসম্মুখে কথা বলার অনুশীলন শোনেন এবং চোখে চোখ রাখতে শেখান।",
        "used_words": [
          "Officer",
          "Public speaking",
          "Practice",
          "Eye contact"
        ]
      },
      {
        "en": "Soon our confidence feels powerful, and our selected team can present the opening talk together.",
        "bn": "শীঘ্রই আমাদের আত্মবিশ্বাস শক্তিশালী লাগে, এবং আমাদের নির্বাচিত দল একসাথে শুরুর বক্তব্য উপস্থাপন করতে পারে।",
        "used_words": [
          "Confidence",
          "Powerful",
          "Selected",
          "Present"
        ]
      },
      {
        "en": "Walking off stage smiling, every friend knows this team is meant to be.",
        "bn": "হাসতে হাসতে মঞ্চ ছাড়ার সময় প্রতিটি বন্ধু জানে এই দলটি একসাথে থাকারই জন্য।",
        "used_words": [
          "Meant to be"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "মালিকানা (our / us), প্রশ্ন করা (Are you going?), ও প্রতিদিনের অনুশীলন (listens, teaches) সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "আমাদের: our",
          "en": "Our confidence feels powerful.",
          "bn": "আমাদের আত্মবিশ্বাস শক্তিশালী লাগে।"
        },
        {
          "rule_bn": "একজন ব্যক্তি: -s / -es",
          "en": "An officer listens and teaches us.",
          "bn": "একজন কর্মকর্তা শোনেন ও আমাদের শেখান।"
        },
        {
          "rule_bn": "নিয়মিত কাজ: save",
          "en": "We save small funding each month.",
          "bn": "আমরা প্রতি মাসে অল্প অর্থায়ন জমাই।"
        },
        {
          "rule_bn": "নির্বাচিত দল: selected",
          "en": "Our selected team can present together.",
          "bn": "আমাদের নির্বাচিত দল একসাথে উপস্থাপন করতে পারে।"
        }
      ],
      "easy_tip_bn": "\"save\" = জমানো, \"teach\" → \"teaches\" (শেষে -ch থাকলে -es)!"
    },
    "conversions": [
      {
        "prompt_bn": "তারা প্রতিদিন সকালে অনুশীলন করে।",
        "expected_en": "They practice every morning.",
        "accepted_variants": [
          "They always practice in the morning."
        ],
        "required_keywords": [
          "practice",
          "morning"
        ],
        "word_tiles": [
          "They",
          "practice",
          "every",
          "morning",
          "competition",
          "officer"
        ]
      },
      {
        "prompt_bn": "এই গানটি আমাদের স্কুলে খুব জনপ্রিয়।",
        "expected_en": "This song is very popular at our school.",
        "accepted_variants": [
          "This song is popular at our school."
        ],
        "required_keywords": [
          "song",
          "popular"
        ],
        "word_tiles": [
          "This",
          "song",
          "is",
          "very",
          "popular",
          "at",
          "our",
          "school",
          "creative"
        ]
      },
      {
        "prompt_bn": "সত্যি বলতে, আমাদের অর্থায়ন দরকার।",
        "expected_en": "Honestly, we need funding.",
        "accepted_variants": [
          "Honestly, we really need funding."
        ],
        "required_keywords": [
          "honestly",
          "funding"
        ],
        "word_tiles": [
          "Honestly",
          "we",
          "need",
          "funding",
          "more",
          "draft"
        ]
      },
      {
        "prompt_bn": "সে জনসম্মুখে কথা বলার অনুশীলন করছে।",
        "expected_en": "He is practicing public speaking.",
        "accepted_variants": [
          "She is practicing public speaking."
        ],
        "required_keywords": [
          "practicing",
          "public speaking"
        ],
        "word_tiles": [
          "He",
          "is",
          "practicing",
          "public",
          "speaking",
          "program",
          "present"
        ]
      }
    ]
  },
  {
    "unit_id": "u042",
    "capstone_index": 0,
    "episode_title_en": "Unit 42 Story 1: Rest After a Long Train Ride",
    "episode_title_bn": "ইউনিট ৪২ গল্প ১: দীর্ঘ ট্রেন ভ্রমণের পর বিশ্রাম",
    "target_words": [
      "Stage",
      "Stupid",
      "Window seat",
      "Writer",
      "Dark",
      "Details",
      "Dinner",
      "Dry",
      "Exercise",
      "Fever",
      "Headache",
      "Master",
      "Meant",
      "Medicine",
      "Painting",
      "Pill",
      "Screen",
      "Share",
      "Tired",
      "Window/Glass"
    ],
    "story_lines": [
      {
        "en": "On a dark evening train, a tired writer sits in his favorite window seat laughing at a stupid stage joke in his notebook.",
        "bn": "এক অন্ধকার সন্ধ্যার ট্রেনে একজন ক্লান্ত লেখক তার প্রিয় জানালার পাশের সিটে বসে খাতার একটি বোকা মঞ্চ কৌতুক দেখে হাসছে।",
        "used_words": [
          "Dark",
          "Tired",
          "Writer",
          "Window seat",
          "Stupid",
          "Stage"
        ]
      },
      {
        "en": "Soon he feels a light fever, a dry throat, and a dull headache, so he skips his bright phone screen.",
        "bn": "শীঘ্রই তার হালকা জ্বর, শুষ্ক গলা ও হালকা মাথাব্যথা লাগে, তাই সে তার উজ্জ্বল ফোনের স্ক্রিন বন্ধ রাখে।",
        "used_words": [
          "Fever",
          "Dry",
          "Headache",
          "Screen"
        ]
      },
      {
        "en": "The kind train master checks the medicine details meant for adults and brings one small pill with water.",
        "bn": "সদয় ট্রেন মাস্টার বড়দের জন্য নির্ধারিত ওষুধের বিস্তারিত দেখেন এবং পানিসহ একটি ছোট বড়ি নিয়ে আসেন।",
        "used_words": [
          "Master",
          "Medicine",
          "Details",
          "Meant",
          "Pill"
        ]
      },
      {
        "en": "Looking through the clean Window/Glass and at a calm wall painting, he skips heavy exercise and enjoys a light dinner.",
        "bn": "পরিষ্কার জানালার গ্লাস ও দেয়ালের একটি শান্ত চিত্রের দিকে তাকিয়ে সে ভারী ব্যায়াম বাদ দিয়ে হালকা রাতের খাবার খায়।",
        "used_words": [
          "Window/Glass",
          "Painting",
          "Exercise",
          "Dinner"
        ]
      },
      {
        "en": "Later his cousin comes to share warm milk, and the writer finally rests peacefully.",
        "bn": "পরে তার কাজিন গরম দুধ ভাগ করে নিতে আসে, আর লেখকটি অবশেষে শান্তিতে বিশ্রাম নেয়।",
        "used_words": [
          "Share",
          "Writer"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "সমস্যা বলা (I have a fever), \"my headache / his favorite\", \"for\" ব্যবহার ও \"never looks at\" নিয়ম সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "রোগ বা কষ্ট বলা: have / feels",
          "en": "He feels a light fever and headache.",
          "bn": "তার হালকা জ্বর ও মাথাব্যথা লাগে।"
        },
        {
          "rule_bn": "তাকানো: look at / through",
          "en": "Looking through the clean Window/Glass.",
          "bn": "পরিষ্কার জানালার গ্লাস দিয়ে তাকিয়ে।"
        },
        {
          "rule_bn": "মালিকানা: his / my",
          "en": "His favorite window seat.",
          "bn": "তার প্রিয় জানালার পাশের সিট।"
        },
        {
          "rule_bn": "বিশ্রাম ও কাজ: to share",
          "en": "His cousin comes to share milk.",
          "bn": "তার কাজিন দুধ ভাগ করতে আসে।"
        }
      ],
      "easy_tip_bn": "\"medicine for my headache\" — \"জন্য\" বোঝাতে মাঝখানে \"for\" বসাও!"
    },
    "conversions": [
      {
        "prompt_bn": "আমার আজ হালকা জ্বর আছে।",
        "expected_en": "I have a light fever today.",
        "accepted_variants": [
          "I have a mild fever today."
        ],
        "required_keywords": [
          "fever",
          "today"
        ],
        "word_tiles": [
          "I",
          "have",
          "a",
          "light",
          "fever",
          "today",
          "dry",
          "pill"
        ]
      },
      {
        "prompt_bn": "আমি মাথাব্যথার জন্য ওষুধ নিচ্ছি।",
        "expected_en": "I am taking medicine for my headache.",
        "accepted_variants": [
          "I take medicine for my headache."
        ],
        "required_keywords": [
          "medicine",
          "headache"
        ],
        "word_tiles": [
          "I",
          "am",
          "taking",
          "medicine",
          "for",
          "my",
          "headache",
          "dinner"
        ]
      },
      {
        "prompt_bn": "রাতে সে কখনো ফোনের স্ক্রিন দেখে না।",
        "expected_en": "He never looks at the phone screen at night.",
        "accepted_variants": [
          "She never looks at the phone screen at night."
        ],
        "required_keywords": [
          "never",
          "screen",
          "night"
        ],
        "word_tiles": [
          "He",
          "never",
          "looks",
          "at",
          "the",
          "phone",
          "screen",
          "at",
          "night",
          "tired"
        ]
      },
      {
        "prompt_bn": "আমি সবসময় জানালার পাশের সিট পছন্দ করি।",
        "expected_en": "I always prefer the window seat.",
        "accepted_variants": [
          "I always like the window seat."
        ],
        "required_keywords": [
          "always",
          "window seat"
        ],
        "word_tiles": [
          "I",
          "always",
          "prefer",
          "the",
          "window",
          "seat",
          "writer",
          "stage"
        ]
      }
    ]
  },
  {
    "unit_id": "u042",
    "capstone_index": 1,
    "episode_title_en": "Unit 42 Story 2: Healthy Evening Habits at Home",
    "episode_title_bn": "ইউনিট ৪২ গল্প ২: বাসায় সন্ধ্যার সুস্থ অভ্যাস",
    "target_words": [
      "Stage",
      "Stupid",
      "Window seat",
      "Writer",
      "Dark",
      "Details",
      "Dinner",
      "Dry",
      "Exercise",
      "Fever",
      "Headache",
      "Master",
      "Meant",
      "Medicine",
      "Painting",
      "Pill",
      "Screen",
      "Share",
      "Tired",
      "Window/Glass"
    ],
    "story_lines": [
      {
        "en": "Before it gets dark, Rafi does light exercise beside his room Window/Glass and watches a bird like a painting outside.",
        "bn": "অন্ধকার হওয়ার আগে রাফি তার ঘরের জানালার গ্লাসের পাশে হালকা ব্যায়াম করে এবং বাইরে চিত্রের মতো একটি পাখি দেখে।",
        "used_words": [
          "Dark",
          "Exercise",
          "Window/Glass",
          "Painting"
        ]
      },
      {
        "en": "Today he feels tired with a dry cough, mild fever, and headache from a long screen time.",
        "bn": "আজ দীর্ঘ স্ক্রিন সময়ের পর শুকনো কাশি, হালকা জ্বর ও মাথাব্যথা নিয়ে সে ক্লান্ত বোধ করে।",
        "used_words": [
          "Tired",
          "Dry",
          "Fever",
          "Headache",
          "Screen"
        ]
      },
      {
        "en": "His mom reads the medicine details meant for recovery and reminds him about his evening pill.",
        "bn": "তার মা সুস্থতার জন্য নির্ধারিত ওষুধের বিবরণ পড়েন এবং সন্ধ্যার বড়ির কথা মনে করিয়ে দেন।",
        "used_words": [
          "Medicine",
          "Details",
          "Meant",
          "Pill"
        ]
      },
      {
        "en": "Over warm soup dinner, his parents share funny stories about a writer, a train master, and a stage actor’s stupid hat.",
        "bn": "গরম স্যুপের রাতের খাবারে তার মা-বাবা একজন লেখক, ট্রেন মাস্টার ও মঞ্চ অভিনেতার বোকা টুপি নিয়ে মজার গল্প ভাগ করেন।",
        "used_words": [
          "Dinner",
          "Share",
          "Writer",
          "Master",
          "Stage",
          "Stupid"
        ]
      },
      {
        "en": "Soon Rafi smiles warmly and dreams of his next calm window seat journey.",
        "bn": "শীঘ্রই রাফি উষ্ণভাবে হাসে এবং তার পরের শান্ত জানালার পাশের সিটের যাত্রার স্বপ্ন দেখে।",
        "used_words": [
          "Window seat"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "গতকালের অসুস্থতা (felt tired), প্রশ্ন (Do you exercise?), ও \"not to forget\" এর মতো দৈনন্দিন কথা এখানে দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "অতীতের অনুভূতি: felt",
          "en": "Today he feels tired.",
          "bn": "আজ সে ক্লান্ত বোধ করে।"
        },
        {
          "rule_bn": "ভদ্র পরামর্শ: not to forget",
          "en": "Reminds him about the pill.",
          "bn": "তাকে বড়ির কথা মনে করিয়ে দেন।"
        },
        {
          "rule_bn": "সময়ের আগে: Before",
          "en": "Before it gets dark.",
          "bn": "অন্ধকার হওয়ার আগে।"
        },
        {
          "rule_bn": "প্রতিদিনের কাজ: shares",
          "en": "His dad shares funny stories.",
          "bn": "তার বাবা মজার গল্প ভাগ করেন।"
        }
      ],
      "easy_tip_bn": "\"too long\" মানে \"বেশি সময় ধরে\" — যেমন: staring at a screen too long!"
    },
    "conversions": [
      {
        "prompt_bn": "তুমি কি প্রতিদিন সকালে ব্যায়াম করো?",
        "expected_en": "Do you exercise every morning?",
        "accepted_variants": [
          "Do you do exercise every morning?"
        ],
        "required_keywords": [
          "exercise",
          "morning"
        ],
        "word_tiles": [
          "Do",
          "you",
          "exercise",
          "every",
          "morning",
          "fever",
          "dry"
        ]
      },
      {
        "prompt_bn": "আমি আজ খুব ক্লান্ত।",
        "expected_en": "I am very tired today.",
        "accepted_variants": [
          "I feel very tired today."
        ],
        "required_keywords": [
          "tired",
          "today"
        ],
        "word_tiles": [
          "I",
          "am",
          "very",
          "tired",
          "today",
          "pill",
          "dark"
        ]
      },
      {
        "prompt_bn": "আমরা কি ফলের জুস ভাগ করে নিতে পারি?",
        "expected_en": "Can we share the fruit juice?",
        "accepted_variants": [
          "Can we share some fruit juice?"
        ],
        "required_keywords": [
          "can",
          "share"
        ],
        "word_tiles": [
          "Can",
          "we",
          "share",
          "the",
          "fruit",
          "juice",
          "dinner",
          "screen"
        ]
      },
      {
        "prompt_bn": "দেয়ালের এই চিত্রটি খুব শান্ত।",
        "expected_en": "This painting on the wall is very calm.",
        "accepted_variants": [
          "This painting on the wall is calm."
        ],
        "required_keywords": [
          "painting",
          "calm"
        ],
        "word_tiles": [
          "This",
          "painting",
          "on",
          "the",
          "wall",
          "is",
          "very",
          "calm",
          "stage"
        ]
      }
    ]
  },
  {
    "unit_id": "u043",
    "capstone_index": 0,
    "episode_title_en": "Unit 43 Story 1: Saturday Cleaning Inside Our New Flat",
    "episode_title_bn": "ইউনিট ৪৩ গল্প ১: আমাদের নতুন ফ্ল্যাটের ভেতর শনিবারের পরিচ্ছন্নতা",
    "target_words": [
      "Exist",
      "Finally",
      "Flat",
      "Inside",
      "Magic",
      "Quiet",
      "Shape",
      "Touch",
      "Truth",
      "Basin",
      "Broom",
      "Bucket",
      "Comb",
      "Dustbin",
      "Glue",
      "Hanger",
      "Mop",
      "Scissors",
      "Shave",
      "Shower"
    ],
    "story_lines": [
      {
        "en": "Finally, our family moves inside a sunny flat, and quiet magic and peace exist in every clean room.",
        "bn": "অবশেষে আমাদের পরিবার একটি রোদেলা ফ্ল্যাটে ওঠে, এবং প্রতিটি পরিষ্কার ঘরে শান্ত জাদু ও প্রশান্তি থাকে।",
        "used_words": [
          "Finally",
          "Inside",
          "Flat",
          "Quiet",
          "Magic",
          "Exist"
        ]
      },
      {
        "en": "On Saturday, we grab a broom, a blue bucket, and a wet mop, tossing loose paper into the neat dustbin.",
        "bn": "শনিবার আমরা একটি ঝাড়ু, নীল বালতি ও ভেজা মপ হাতে নিই এবং আলগা কাগজগুলো সুন্দর ডাস্টবিনে ফেলি।",
        "used_words": [
          "Broom",
          "Bucket",
          "Mop",
          "Dustbin"
        ]
      },
      {
        "en": "Dad fixes one frame shape with strong glue and sharp scissors and tells us not to touch wet paint.",
        "bn": "বাবা শক্ত আঠা ও ধারালো কাঁচি দিয়ে একটি ফ্রেম ঠিক করেন এবং আমাদের ভেজা রঙ না ছুঁতে বলেন।",
        "used_words": [
          "Shape",
          "Glue",
          "Scissors",
          "Touch"
        ]
      },
      {
        "en": "After a cool shower and a careful shave at the clean basin, he finds his small comb on the shelf.",
        "bn": "পরিষ্কার বেসিনে ঠান্ডা ঝরনা গোসল ও সতর্ক শেভ করার পর তিনি তাকের ওপর তার ছোট চিরুনিটি খুঁজে পান।",
        "used_words": [
          "Shower",
          "Shave",
          "Basin",
          "Comb"
        ]
      },
      {
        "en": "He hangs his shirt on a wooden hanger, and to tell the truth, our fresh flat feels like home.",
        "bn": "তিনি তার শার্টটি কাঠের হ্যাঙ্গারে ঝুলিয়ে রাখেন, আর সত্যি বলতে, আমাদের তাজা ফ্ল্যাটটি আপন বাড়ির মতো লাগে।",
        "used_words": [
          "Hanger",
          "Truth",
          "Flat"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "জিনিস খোঁজা (Where is my?), নিষেধ (Please don't touch), ও অবস্থান (on the hanger / inside) একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "ভদ্র নিষেধ: not to / Please don't",
          "en": "Telling us not to touch wet paint.",
          "bn": "আমাদের ভেজা রঙ না ছুঁতে বলছেন।"
        },
        {
          "rule_bn": "সঠিক অবস্থান: on / at / into",
          "en": "On a wooden hanger; at the basin.",
          "bn": "কাঠের হ্যাঙ্গারে; বেসিনের পাশে।"
        },
        {
          "rule_bn": "কী দিয়ে: with",
          "en": "With strong glue and sharp scissors.",
          "bn": "শক্ত আঠা ও ধারালো কাঁচি দিয়ে।"
        },
        {
          "rule_bn": "অবশেষে: finally",
          "en": "Finally, our family moves inside.",
          "bn": "অবশেষে আমাদের পরিবার ভেতরে ওঠে।"
        }
      ],
      "easy_tip_bn": "\"scissors\" সবসময় \"-s\" নিয়ে বসে — কখনো \"a scissor\" বোলো না!"
    },
    "conversions": [
      {
        "prompt_bn": "দয়া করে ভেজা আয়নাটি ছুঁয়ো না।",
        "expected_en": "Please don't touch the wet mirror.",
        "accepted_variants": [
          "Please do not touch the wet mirror."
        ],
        "required_keywords": [
          "touch",
          "mirror"
        ],
        "word_tiles": [
          "Please",
          "don't",
          "touch",
          "the",
          "wet",
          "mirror",
          "basin",
          "flat"
        ]
      },
      {
        "prompt_bn": "আমার ছোট চিরুনিটি কোথায়?",
        "expected_en": "Where is my small comb?",
        "accepted_variants": [
          "Where is my comb?"
        ],
        "required_keywords": [
          "where",
          "comb"
        ],
        "word_tiles": [
          "Where",
          "is",
          "my",
          "small",
          "comb",
          "broom",
          "mop"
        ]
      },
      {
        "prompt_bn": "জামাটি হ্যাঙ্গারে আছে।",
        "expected_en": "The shirt is on the hanger.",
        "accepted_variants": [
          "My shirt is on the hanger."
        ],
        "required_keywords": [
          "shirt",
          "hanger"
        ],
        "word_tiles": [
          "The",
          "shirt",
          "is",
          "on",
          "the",
          "hanger",
          "dustbin",
          "glue"
        ]
      },
      {
        "prompt_bn": "আমি প্রতি সকালে একটি দ্রুত গোসল করি।",
        "expected_en": "I take a quick shower every morning.",
        "accepted_variants": [
          "I take a shower every morning."
        ],
        "required_keywords": [
          "shower",
          "morning"
        ],
        "word_tiles": [
          "I",
          "take",
          "a",
          "quick",
          "shower",
          "every",
          "morning",
          "shave"
        ]
      }
    ]
  },
  {
    "unit_id": "u043",
    "capstone_index": 1,
    "episode_title_en": "Unit 43 Story 2: A Quiet Morning Routine at Home",
    "episode_title_bn": "ইউনিট ৪৩ গল্প ২: বাসায় একটি শান্ত সকালের অভ্যাস",
    "target_words": [
      "Exist",
      "Finally",
      "Flat",
      "Inside",
      "Magic",
      "Quiet",
      "Shape",
      "Touch",
      "Truth",
      "Basin",
      "Broom",
      "Bucket",
      "Comb",
      "Dustbin",
      "Glue",
      "Hanger",
      "Mop",
      "Scissors",
      "Shave",
      "Shower"
    ],
    "story_lines": [
      {
        "en": "At dawn, quiet magic feels like it can exist inside our tidy flat before the busy city wakes.",
        "bn": "ভোরে ব্যস্ত শহর জাগার আগে আমাদের গোছানো ফ্ল্যাটের ভেতর শান্ত জাদু আছে বলে মনে হয়।",
        "used_words": [
          "Quiet",
          "Magic",
          "Exist",
          "Inside",
          "Flat"
        ]
      },
      {
        "en": "Imran washes his face at the white basin, takes a warm shower, finishes a neat shave, and uses his comb.",
        "bn": "ইমরান সাদা বেসিনে মুখ ধোয়, গরম ঝরনা গোসল করে, পরিপাটি শেভ শেষ করে এবং চিরুনি ব্যবহার করে।",
        "used_words": [
          "Basin",
          "Shower",
          "Shave",
          "Comb"
        ]
      },
      {
        "en": "He places his clean shirt on a hanger and asks his brother not to touch the sharp scissors or open glue.",
        "bn": "সে তার পরিষ্কার শার্টটি হ্যাঙ্গারে রাখে এবং ভাইকে ধারালো কাঁচি বা খোলা আঠা না ছুঁতে বলে।",
        "used_words": [
          "Hanger",
          "Touch",
          "Scissors",
          "Glue"
        ]
      },
      {
        "en": "Together they sweep with a broom, fill a bucket, wipe the floor with a mop, and empty the dustbin.",
        "bn": "একসাথে তারা ঝাড়ু দিয়ে ঝাড় দেয়, বালতি ভরে, মপ দিয়ে মেঝে মোছে এবং ডাস্টবিন খালি করে।",
        "used_words": [
          "Broom",
          "Bucket",
          "Mop",
          "Dustbin"
        ]
      },
      {
        "en": "Finally, every corner is back in good shape, and to tell the truth, teamwork always wins.",
        "bn": "অবশেষে প্রতিটি কোণা সুন্দর অবস্থায় ফিরে আসে, আর সত্যি বলতে, দলগত কাজ সবসময় জেতে।",
        "used_words": [
          "Finally",
          "Shape",
          "Truth"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রতিদিনের কাজ পরপর বলা, \"can exist\", \"always wins\", এবং \"in good shape\" একসাথে দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "প্রশ্ন: Does ... exist?",
          "en": "Does quiet magic exist here?",
          "bn": "এখানে কি শান্ত জাদু আছে?"
        },
        {
          "rule_bn": "একজনের কাজ: -s",
          "en": "Imran washes and uses his comb.",
          "bn": "ইমরান ধোয় ও চিরুনি ব্যবহার করে।"
        },
        {
          "rule_bn": "নিয়মিত সত্য: always",
          "en": "Teamwork always wins.",
          "bn": "দলগত কাজ সবসময় জেতে।"
        },
        {
          "rule_bn": "দিয়ে কাজ করা: with",
          "en": "Sweep with a broom.",
          "bn": "ঝাড়ু দিয়ে ঝাড় দাও।"
        }
      ],
      "easy_tip_bn": "\"in good shape\" মানে \"ভালো অবস্থায় আছে\"!"
    },
    "conversions": [
      {
        "prompt_bn": "দয়া করে কাগজটি ডাস্টবিনে রাখো।",
        "expected_en": "Please put the paper in the dustbin.",
        "accepted_variants": [
          "Put the paper in the dustbin."
        ],
        "required_keywords": [
          "paper",
          "dustbin"
        ],
        "word_tiles": [
          "Please",
          "put",
          "the",
          "paper",
          "in",
          "the",
          "dustbin",
          "bucket"
        ]
      },
      {
        "prompt_bn": "সে একটি ঝাড়ু ও বালতি ব্যবহার করছে।",
        "expected_en": "He is using a broom and a bucket.",
        "accepted_variants": [
          "She is using a broom and a bucket."
        ],
        "required_keywords": [
          "broom",
          "bucket"
        ],
        "word_tiles": [
          "He",
          "is",
          "using",
          "a",
          "broom",
          "and",
          "a",
          "bucket",
          "mop"
        ]
      },
      {
        "prompt_bn": "তুমি কি কাঁচিটি দিতে পারো?",
        "expected_en": "Can you pass the scissors?",
        "accepted_variants": [
          "Can you give the scissors?"
        ],
        "required_keywords": [
          "can",
          "scissors"
        ],
        "word_tiles": [
          "Can",
          "you",
          "pass",
          "the",
          "scissors",
          "glue",
          "comb"
        ]
      },
      {
        "prompt_bn": "সে সবসময় সত্য কথা বলে।",
        "expected_en": "He always tells the truth.",
        "accepted_variants": [
          "She always tells the truth."
        ],
        "required_keywords": [
          "always",
          "truth"
        ],
        "word_tiles": [
          "He",
          "always",
          "tells",
          "the",
          "truth",
          "magic",
          "quiet"
        ]
      }
    ]
  },
  {
    "unit_id": "u044",
    "capstone_index": 0,
    "episode_title_en": "Unit 44 Story 1: Safe Home Evening With a Classmate",
    "episode_title_bn": "ইউনিট ৪৪ গল্প ১: সহপাঠীর সাথে বাসায় নিরাপদ সন্ধ্যা",
    "target_words": [
      "Sponge",
      "Tape",
      "Thread",
      "Trash",
      "Ceiling",
      "Lamp",
      "Pillow",
      "Sofa",
      "Sweep",
      "Wipe",
      "Band-aid",
      "Bulb",
      "Matchstick",
      "Plug",
      "Classmate",
      "Doctor",
      "Driver",
      "Farmer",
      "Nurse",
      "Behavior"
    ],
    "story_lines": [
      {
        "en": "Before my classmate arrives, I sweep the floor, wipe the table, wash plates with a sponge, and carry out the trash.",
        "bn": "আমার সহপাঠী আসার আগে আমি মেঝে ঝাড়ু দিই, টেবিল মুছি, স্পঞ্জ দিয়ে প্লেট ধুই এবং ময়লা বাইরে ফেলে দিই।",
        "used_words": [
          "Classmate",
          "Sweep",
          "Wipe",
          "Sponge",
          "Trash"
        ]
      },
      {
        "en": "Dad fixes a bag strap with thread and tape, checks a bright ceiling bulb, and places a soft pillow on our sofa beside the lamp.",
        "bn": "বাবা সুতা ও টেপ দিয়ে ব্যাগের ফিতা ঠিক করেন, সিলিংয়ের উজ্জ্বল বাল্ব দেখেন এবং ল্যাম্পের পাশে সোফায় নরম বালিশ রাখেন।",
        "used_words": [
          "Thread",
          "Tape",
          "Ceiling",
          "Bulb",
          "Pillow",
          "Sofa",
          "Lamp"
        ]
      },
      {
        "en": "He teaches us never to touch a wet electric plug or play with any matchstick inside the house.",
        "bn": "তিনি আমাদের কখনো ভেজা বৈদ্যুতিক প্লাগ না ছুঁতে এবং ঘরের ভেতর দিয়াশলাই কাঠি নিয়ে না খেলতে শেখান।",
        "used_words": [
          "Plug",
          "Matchstick"
        ]
      },
      {
        "en": "When I get a tiny paper cut, my classmate kindly passes a clean band-aid right away.",
        "bn": "কাগজে আমার আঙুল একটু কেটে গেলে আমার সহপাঠী সঙ্গে সঙ্গে একটি পরিষ্কার ব্যান্ড-এইড এগিয়ে দেয়।",
        "used_words": [
          "Classmate",
          "Band-aid"
        ]
      },
      {
        "en": "Later we read a book celebrating the kind behavior of every farmer, driver, doctor, and nurse in our town.",
        "bn": "পরে আমরা আমাদের শহরের প্রতিটি কৃষক, চালক, ডাক্তার ও নার্সের সদয় আচরণ নিয়ে একটি বই পড়ি।",
        "used_words": [
          "Behavior",
          "Farmer",
          "Driver",
          "Doctor",
          "Nurse"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"with\" ব্যবহার, অনুরোধ (Can you?), \"never\" দিয়ে নিরাপদ অভ্যাস, ও \"is / are\" পার্থক্য একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "কী দিয়ে: with",
          "en": "Wash plates with a sponge.",
          "bn": "স্পঞ্জ দিয়ে প্লেট ধোয়া।"
        },
        {
          "rule_bn": "নিরাপদ অভ্যাস: never",
          "en": "Never touch a wet plug.",
          "bn": "কখনো ভেজা প্লাগ ছুঁয়ো না।"
        },
        {
          "rule_bn": "মালিকানা: our / my",
          "en": "My classmate; our sofa.",
          "bn": "আমার সহপাঠী; আমাদের সোফা।"
        },
        {
          "rule_bn": "বহুবচন তালিকা",
          "en": "Farmer, driver, doctor, and nurse.",
          "bn": "কৃষক, চালক, ডাক্তার ও নার্স।"
        }
      ],
      "easy_tip_bn": "\"never\" এর সাথে আলাদা \"not\" লাগে না — বলো \"never play\"!"
    },
    "conversions": [
      {
        "prompt_bn": "সে একটি স্পঞ্জ দিয়ে প্লেট ধুচ্ছে।",
        "expected_en": "She is washing plates with a sponge.",
        "accepted_variants": [
          "He is washing plates with a sponge."
        ],
        "required_keywords": [
          "washing",
          "sponge"
        ],
        "word_tiles": [
          "She",
          "is",
          "washing",
          "plates",
          "with",
          "a",
          "sponge",
          "tape",
          "trash"
        ]
      },
      {
        "prompt_bn": "আমরা কখনো দিয়াশলাই কাঠি নিয়ে খেলি না।",
        "expected_en": "We never play with a matchstick.",
        "accepted_variants": [
          "We never play with matchsticks."
        ],
        "required_keywords": [
          "never",
          "matchstick"
        ],
        "word_tiles": [
          "We",
          "never",
          "play",
          "with",
          "a",
          "matchstick",
          "plug",
          "bulb"
        ]
      },
      {
        "prompt_bn": "নরম বালিশটি সোফার ওপর আছে।",
        "expected_en": "The soft pillow is on the sofa.",
        "accepted_variants": [
          "A soft pillow is on the sofa."
        ],
        "required_keywords": [
          "pillow",
          "sofa"
        ],
        "word_tiles": [
          "The",
          "soft",
          "pillow",
          "is",
          "on",
          "the",
          "sofa",
          "lamp"
        ]
      },
      {
        "prompt_bn": "নার্স ও চালক কি এখানে আছেন?",
        "expected_en": "Are the nurse and driver here?",
        "accepted_variants": [
          "Are the nurse and the driver here?"
        ],
        "required_keywords": [
          "nurse",
          "driver"
        ],
        "word_tiles": [
          "Are",
          "the",
          "nurse",
          "and",
          "driver",
          "here",
          "doctor",
          "farmer"
        ]
      }
    ]
  },
  {
    "unit_id": "u044",
    "capstone_index": 1,
    "episode_title_en": "Unit 44 Story 2: Caring Behavior for Helpful Workers",
    "episode_title_bn": "ইউনিট ৪৪ গল্প ২: উপকারী মানুষদের প্রতি যত্নশীল আচরণ",
    "target_words": [
      "Sponge",
      "Tape",
      "Thread",
      "Trash",
      "Ceiling",
      "Lamp",
      "Pillow",
      "Sofa",
      "Sweep",
      "Wipe",
      "Band-aid",
      "Bulb",
      "Matchstick",
      "Plug",
      "Classmate",
      "Doctor",
      "Driver",
      "Farmer",
      "Nurse",
      "Behavior"
    ],
    "story_lines": [
      {
        "en": "Every morning, a friendly farmer, a careful driver, a calm nurse, and a kind doctor show warm behavior to everyone.",
        "bn": "প্রতিদিন সকালে একজন বন্ধুত্বপূর্ণ কৃষক, সতর্ক চালক, শান্ত নার্স ও সদয় ডাক্তার সবার প্রতি উষ্ণ আচরণ দেখান।",
        "used_words": [
          "Farmer",
          "Driver",
          "Nurse",
          "Doctor",
          "Behavior"
        ]
      },
      {
        "en": "At home, my classmate and I sweep and wipe near the sofa, adjust the pillow, and turn on the table lamp.",
        "bn": "বাসায় আমি ও আমার সহপাঠী সোফার কাছে ঝাড়ু দিই ও মুছি, বালিশ গুছাই এবং টেবিল ল্যাম্প জ্বালাই।",
        "used_words": [
          "Classmate",
          "Sweep",
          "Wipe",
          "Sofa",
          "Pillow",
          "Lamp"
        ]
      },
      {
        "en": "Mom washes cups with a sponge, ties a loose button with thread, seals a box with tape, and moves out the trash.",
        "bn": "মা স্পঞ্জ দিয়ে কাপ ধোন, সুতা দিয়ে আলগা বোতাম বাঁধেন, টেপ দিয়ে বাক্স আটকান এবং ময়লা সরান।",
        "used_words": [
          "Sponge",
          "Thread",
          "Tape",
          "Trash"
        ]
      },
      {
        "en": "Dad checks the high ceiling bulb carefully and keeps every plug dry and every matchstick high out of reach.",
        "bn": "বাবা উঁচু সিলিংয়ের বাল্বটি সাবধানে দেখেন এবং প্রতিটি প্লাগ শুকনো ও দিয়াশলাই কাঠি হাতের নাগালের বাইরে রাখেন।",
        "used_words": [
          "Ceiling",
          "Bulb",
          "Plug",
          "Matchstick"
        ]
      },
      {
        "en": "When my finger gets a tiny scratch, one simple band-aid keeps me smiling again.",
        "bn": "আমার আঙুলে একটু আঁচড় লাগলে একটি সাধারণ ব্যান্ড-এইড আমাকে আবার হাসিখুশি রাখে।",
        "used_words": [
          "Band-aid"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "বহুবচনের ক্রিয়া (show / sweep), \"with\" উপকরণ, এবং বাসার নিরাপদ অভ্যাসগুলো স্পষ্টভাবে দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "অনেক মানুষ হলে ক্রিয়ায় -s নেই",
          "en": "A nurse and doctor show behavior.",
          "bn": "একজন নার্স ও ডাক্তার আচরণ দেখান।"
        },
        {
          "rule_bn": "একজনের কাজ: -s / -es",
          "en": "Mom washes cups with a sponge.",
          "bn": "মা স্পঞ্জ দিয়ে কাপ ধোন।"
        },
        {
          "rule_bn": "অনুরোধ: Can you wipe?",
          "en": "Can you wipe the table?",
          "bn": "তুমি কি টেবিলটি মুছতে পারো?"
        },
        {
          "rule_bn": "প্রয়োজন: need",
          "en": "I need a small band-aid.",
          "bn": "আমার একটি ছোট ব্যান্ড-এইড দরকার।"
        }
      ],
      "easy_tip_bn": "\"Mom washes\" (-es), কিন্তু \"My classmate and I sweep\" (কোনো -s নেই)!"
    },
    "conversions": [
      {
        "prompt_bn": "আমাদের একটু সুতা ও টেপ দরকার।",
        "expected_en": "We need some thread and tape.",
        "accepted_variants": [
          "We need some tape and thread."
        ],
        "required_keywords": [
          "thread",
          "tape"
        ],
        "word_tiles": [
          "We",
          "need",
          "some",
          "thread",
          "and",
          "tape",
          "trash",
          "sponge"
        ]
      },
      {
        "prompt_bn": "আমার একটি ছোট ব্যান্ড-এইড দরকার।",
        "expected_en": "I need a small band-aid.",
        "accepted_variants": [
          "I need a band-aid."
        ],
        "required_keywords": [
          "need",
          "band-aid"
        ],
        "word_tiles": [
          "I",
          "need",
          "a",
          "small",
          "band-aid",
          "bulb",
          "plug"
        ]
      },
      {
        "prompt_bn": "তুমি কি টেবিলটি মুছে দিতে পারো?",
        "expected_en": "Can you wipe the table?",
        "accepted_variants": [
          "Can you please wipe the table?"
        ],
        "required_keywords": [
          "can",
          "wipe",
          "table"
        ],
        "word_tiles": [
          "Can",
          "you",
          "wipe",
          "the",
          "table",
          "sweep",
          "sofa"
        ]
      },
      {
        "prompt_bn": "সে একজন সদয় ডাক্তার ও তার আচরণ ভালো।",
        "expected_en": "He is a kind doctor and his behavior is good.",
        "accepted_variants": [
          "She is a kind doctor and her behavior is good."
        ],
        "required_keywords": [
          "doctor",
          "behavior"
        ],
        "word_tiles": [
          "He",
          "is",
          "a",
          "kind",
          "doctor",
          "and",
          "his",
          "behavior",
          "is",
          "good",
          "nurse"
        ]
      }
    ]
  },
  {
    "unit_id": "u045",
    "capstone_index": 0,
    "episode_title_en": "Unit 45 Story 1: Young Leaders in Training Phase",
    "episode_title_bn": "ইউনিট ৪৫ গল্প ১: প্রশিক্ষণ ধাপে তরুণ নেতারা",
    "target_words": [
      "Display",
      "Listening",
      "Named",
      "Phase",
      "Presence",
      "Title",
      "Training",
      "Slice",
      "Spread",
      "Cave",
      "Album",
      "Blame",
      "Board",
      "Conversation",
      "Cup",
      "Distance",
      "Email",
      "Fault",
      "Hoping",
      "Hospital"
    ],
    "story_lines": [
      {
        "en": "Our weekend training club, named Kind Leaders, begins its first phase with a bright title display and careful listening.",
        "bn": "আমাদের সাপ্তাহিক প্রশিক্ষণ ক্লাব ‘কাইন্ড লিডার্স’ একটি উজ্জ্বল শিরোনাম প্রদর্শন ও মনোযোগ দিয়ে শোনার মাধ্যমে প্রথম ধাপ শুরু করে।",
        "used_words": [
          "Training",
          "Named",
          "Phase",
          "Title",
          "Display",
          "Listening"
        ]
      },
      {
        "en": "A calm presence fills the room as we watch a video about a cool mountain cave and share a bread slice with spread.",
        "bn": "একটি ঠান্ডা পাহাড়ি গুহার ভিডিও দেখার ও মাখানো রুটির ফালি ভাগ করে নেওয়ার সময় শান্ত উপস্থিতি ঘরটি ভরিয়ে দেয়।",
        "used_words": [
          "Presence",
          "Cave",
          "Slice",
          "Spread"
        ]
      },
      {
        "en": "Soon we enjoy a cup of tea and an honest conversation beside an old photo album leaning on a wooden board.",
        "bn": "শীঘ্রই আমরা কাঠের বোর্ডে হেলান দেওয়া পুরোনো ছবির অ্যালবামের পাশে এক কাপ চা ও সৎ আলাপ উপভোগ করি।",
        "used_words": [
          "Cup",
          "Conversation",
          "Album",
          "Board"
        ]
      },
      {
        "en": "People never blame a friend when mistakes happen. Sickness or slips are never anyone’s fault.",
        "bn": "ভুল হলে মানুষ কখনো বন্ধুকে দোষ দেয় না। অসুস্থতা বা ভুল কখনো কারও দোষ নয়।",
        "used_words": [
          "Blame",
          "Fault"
        ]
      },
      {
        "en": "Even from a long distance, we send a warm email to our uncle at the city hospital, hoping he feels well soon.",
        "bn": "দীর্ঘ দূরত্ব থেকেও আমরা শহরের হাসপাতালে আমাদের চাচাকে উষ্ণ ইমেইল পাঠাই, আশা করি তিনি শীঘ্রই ভালো বোধ করবেন।",
        "used_words": [
          "Distance",
          "Email",
          "Hospital",
          "Hoping"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "মালিকানা (our / anyone's), \"What is ...?\", \"have a conversation\", ও চলমান আশা (hoping) একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "মালিকানা অ্যাপস্ট্রোফি 's",
          "en": "It is never anyone's fault.",
          "bn": "এটি কখনো কারও দোষ নয়।"
        },
        {
          "rule_bn": "আলাপ বা চা খাওয়া: enjoy / have",
          "en": "We enjoy a cup of tea.",
          "bn": "আমরা এক কাপ চা উপভোগ করি।"
        },
        {
          "rule_bn": "অব্যক্ত চলমান: listening / hoping",
          "en": "Hoping he feels well soon.",
          "bn": "আশা করছি তিনি শীঘ্রই ভালো বোধ করবেন।"
        },
        {
          "rule_bn": "দূরত্ব ও জায়গা: from / at",
          "en": "From a distance at the hospital.",
          "bn": "হাসপাতালে দূর থেকে।"
        }
      ],
      "easy_tip_bn": "\"have a conversation\" ও \"a cup of tea\" — দুটিই প্রতিদিন কাজে লাগে!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি এখন মনোযোগ দিয়ে শুনছি।",
        "expected_en": "I am listening carefully now.",
        "accepted_variants": [
          "I am listening now."
        ],
        "required_keywords": [
          "listening"
        ],
        "word_tiles": [
          "I",
          "am",
          "listening",
          "carefully",
          "now",
          "phase",
          "title"
        ]
      },
      {
        "prompt_bn": "এই বইটির শিরোনাম কী?",
        "expected_en": "What is the title of this book?",
        "accepted_variants": [
          "What is the book title?"
        ],
        "required_keywords": [
          "title",
          "book"
        ],
        "word_tiles": [
          "What",
          "is",
          "the",
          "title",
          "of",
          "this",
          "book",
          "cave"
        ]
      },
      {
        "prompt_bn": "এটি কারও দোষ নয়।",
        "expected_en": "It is not anyone's fault.",
        "accepted_variants": [
          "It isn't anyone's fault."
        ],
        "required_keywords": [
          "fault"
        ],
        "word_tiles": [
          "It",
          "is",
          "not",
          "anyone's",
          "fault",
          "blame",
          "cup"
        ]
      },
      {
        "prompt_bn": "আমরা আশা করছি সে শীঘ্রই ভালো বোধ করবে।",
        "expected_en": "We are hoping she feels well soon.",
        "accepted_variants": [
          "We are hoping he feels well soon.",
          "We hope she feels well soon."
        ],
        "required_keywords": [
          "hoping",
          "soon"
        ],
        "word_tiles": [
          "We",
          "are",
          "hoping",
          "she",
          "feels",
          "well",
          "soon",
          "better",
          "hospital"
        ]
      }
    ]
  },
  {
    "unit_id": "u045",
    "capstone_index": 1,
    "episode_title_en": "Unit 45 Story 2: Kind Email From a Quiet Break",
    "episode_title_bn": "ইউনিট ৪৫ গল্প ২: শান্ত বিরতি থেকে সদয় ইমেইল",
    "target_words": [
      "Display",
      "Listening",
      "Named",
      "Phase",
      "Presence",
      "Title",
      "Training",
      "Slice",
      "Spread",
      "Cave",
      "Album",
      "Blame",
      "Board",
      "Conversation",
      "Cup",
      "Distance",
      "Email",
      "Fault",
      "Hoping",
      "Hospital"
    ],
    "story_lines": [
      {
        "en": "During a calm phase of our training named Bright Voice, our mentor keeps a neat display board with each weekly title.",
        "bn": "‘ব্রাইট ভয়েস’ নামের প্রশিক্ষণের শান্ত ধাপে আমাদের মেন্টর প্রতিটি সাপ্তাহিক শিরোনামসহ একটি পরিপাটি প্রদর্শন বোর্ড রাখেন।",
        "used_words": [
          "Phase",
          "Training",
          "Named",
          "Display",
          "Board",
          "Title"
        ]
      },
      {
        "en": "At the start of our conversation, everyone practices warm listening and appreciates the gentle presence of friends.",
        "bn": "কথোপকথনের শুরুতে সবাই মনোযোগ দিয়ে শোনে এবং বন্ধুদের কোমল উপস্থিতির কদর করে।",
        "used_words": [
          "Conversation",
          "Listening",
          "Presence"
        ]
      },
      {
        "en": "At snack time, I take a cup of tea, spread sweet jam over a bread slice, and show an old album picture from a hill cave.",
        "bn": "নাশতার সময় আমি এক কাপ চা নিই, রুটির ফালিতে মিষ্টি জ্যাম মাখাই এবং পাহাড়ি গুহার একটি পুরোনো অ্যালবামের ছবি দেখাই।",
        "used_words": [
          "Cup",
          "Spread",
          "Slice",
          "Album",
          "Cave"
        ]
      },
      {
        "en": "We never blame others or fight over a small fault. Kindness solves it fast.",
        "bn": "আমরা কখনো অন্যকে দোষ দিই না বা ছোট ভুলে ঝগড়া করি না। দয়া দ্রুত তা সমাধান করে।",
        "used_words": [
          "Blame",
          "Fault"
        ]
      },
      {
        "en": "Finally, I send an email across the distance to a teacher at the hospital, hoping she rests well tonight.",
        "bn": "শেষে আমি দূরত্ব পেরিয়ে হাসপাতালে থাকা একজন শিক্ষককে একটি ইমেইল পাঠাই, আশা করি তিনি আজ রাতে ভালো বিশ্রাম নেবেন।",
        "used_words": [
          "Email",
          "Distance",
          "Hospital",
          "Hoping"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "চলমান কাজ (listening / hoping), \"never\" নিষেধ, ও \"a cup of / a slice of\" পরিমাণ বলা দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "পরিমাণ বলা: of",
          "en": "A cup of tea; a slice of bread.",
          "bn": "এক কাপ চা; এক ফালি রুটি।"
        },
        {
          "rule_bn": "নিষেধ: never to blame",
          "en": "We learn never to blame others.",
          "bn": "আমরা অন্যদের দোষ না দিতে শিখি।"
        },
        {
          "rule_bn": "এখনকার কাজ: sending / hoping",
          "en": "Hoping she rests well tonight.",
          "bn": "আশা করছি তিনি আজ রাতে ভালো বিশ্রাম নেবেন।"
        },
        {
          "rule_bn": "মালিকানা: our / her",
          "en": "Our mentor keeps a neat display.",
          "bn": "আমাদের মেন্টর সুন্দর প্রদর্শন রাখেন।"
        }
      ],
      "easy_tip_bn": "\"Don't blame my friend\" = আমার বন্ধুকে দোষ দিও না!"
    },
    "conversions": [
      {
        "prompt_bn": "আমার বন্ধুকে দোষ দিও না।",
        "expected_en": "Don't blame my friend.",
        "accepted_variants": [
          "Do not blame my friend."
        ],
        "required_keywords": [
          "blame",
          "friend"
        ],
        "word_tiles": [
          "Don't",
          "blame",
          "my",
          "friend",
          "fault",
          "album"
        ]
      },
      {
        "prompt_bn": "আমরা একটি ভালো আলাপ করছি।",
        "expected_en": "We are having a good conversation.",
        "accepted_variants": [
          "We have a good conversation."
        ],
        "required_keywords": [
          "conversation"
        ],
        "word_tiles": [
          "We",
          "are",
          "having",
          "a",
          "good",
          "conversation",
          "cup",
          "board"
        ]
      },
      {
        "prompt_bn": "আমি একটি রুটির ফালি নিচ্ছি।",
        "expected_en": "I am taking a slice of bread.",
        "accepted_variants": [
          "I take a slice of bread."
        ],
        "required_keywords": [
          "slice",
          "bread"
        ],
        "word_tiles": [
          "I",
          "am",
          "taking",
          "a",
          "slice",
          "of",
          "bread",
          "spread"
        ]
      },
      {
        "prompt_bn": "আমি একটি সংক্ষিপ্ত ইমেইল পাঠাচ্ছি।",
        "expected_en": "I am sending a short email.",
        "accepted_variants": [
          "I send a short email."
        ],
        "required_keywords": [
          "sending",
          "email"
        ],
        "word_tiles": [
          "I",
          "am",
          "sending",
          "a",
          "short",
          "email",
          "distance",
          "hospital"
        ]
      }
    ]
  },
  {
    "unit_id": "u046",
    "capstone_index": 0,
    "episode_title_en": "Unit 46 Story 1: A Peaceful Sunday Journal",
    "episode_title_bn": "ইউনিট ৪৬ গল্প ১: একটি শান্ত রবিবারের ডায়েরি",
    "target_words": [
      "Journal",
      "Matters",
      "Miss",
      "Missed",
      "Missed you",
      "Needed",
      "Note",
      "Notice",
      "Paper bird",
      "Peace",
      "Realize",
      "Responsibility",
      "Rest",
      "Smile",
      "Sunday",
      "Direction",
      "Discussion",
      "Escape",
      "Failure",
      "Field"
    ],
    "story_lines": [
      {
        "en": "On a quiet Sunday morning, Sara writes in her journal. Caring for her own rest truly matters.",
        "bn": "একটি শান্ত রবিবারের সকালে সারা তার জার্নালে লেখে। নিজের বিশ্রামের যত্ন সত্যিই গুরুত্বপূর্ণ।",
        "used_words": [
          "Sunday",
          "Journal",
          "Rest",
          "Matters"
        ]
      },
      {
        "en": "She folds a tiny paper bird beside a warm note saying “I missed you today!” Her sister can notice it and smile.",
        "bn": "সে একটি উষ্ণ নোটের পাশে ছোট কাগজের পাখি ভাঁজ করে, তাতে লেখা \"আজ তোমাকে খুব মিস করেছি!\" তার বোন এটি দেখে হাসতে পারে।",
        "used_words": [
          "Paper bird",
          "Note",
          "Missed you",
          "Missed",
          "Notice",
          "Smile"
        ]
      },
      {
        "en": "Today she does not miss their walk. Both really needed quiet peace together.",
        "bn": "আজ সে তাদের হাঁটা মিস করে না। দুজনেরই একসাথে শান্ত প্রশান্তির দরকার ছিল।",
        "used_words": [
          "Miss",
          "Needed",
          "Peace"
        ]
      },
      {
        "en": "Later on the green field, a calm team discussion helps everyone realize their own responsibility.",
        "bn": "পরে সবুজ মাঠে শান্ত দলীয় আলোচনা সবাইকে তাদের নিজের দায়িত্ব বুঝতে সাহায্য করে।",
        "used_words": [
          "Field",
          "Discussion",
          "Realize",
          "Responsibility"
        ]
      },
      {
        "en": "They never escape one failure; they pick a bright new direction with warm smiles.",
        "bn": "তারা একটি ব্যর্থতা থেকে পালিয়ে যায় না; তারা উষ্ণ হাসি নিয়ে একটি উজ্জ্বল নতুন দিক বেছে নেয়।",
        "used_words": [
          "Escape",
          "Failure",
          "Direction"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রশ্ন (Does she write?), দরকার ছিল (needed), বারের আগে \"on Sunday\", ও \"to / from\" দিক একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "বারের আগে: on Sunday",
          "en": "On a quiet Sunday morning.",
          "bn": "একটি শান্ত রবিবারের সকালে।"
        },
        {
          "rule_bn": "অতীতে দরকার ছিল: needed",
          "en": "Both really needed quiet peace.",
          "bn": "দুজনেরই শান্তির প্রয়োজন ছিল।"
        },
        {
          "rule_bn": "মালিকানা: her / their",
          "en": "In her journal; their responsibility.",
          "bn": "তার ডায়েরিতে; তাদের দায়িত্ব।"
        },
        {
          "rule_bn": "ভালো অভ্যাস: realize / smile",
          "en": "Helps everyone realize and smile.",
          "bn": "সবাইকে উপলব্ধি করতে ও হাসতে সাহায্য করে।"
        }
      ],
      "easy_tip_bn": "\"need\" = এখন দরকার, \"needed\" = আগে দরকার ছিল!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি আজ তোমাকে অনেক মিস করেছি।",
        "expected_en": "I missed you a lot today.",
        "accepted_variants": [
          "I missed you today."
        ],
        "required_keywords": [
          "missed you",
          "today"
        ],
        "word_tiles": [
          "I",
          "missed",
          "you",
          "a",
          "lot",
          "today",
          "journal",
          "rest"
        ]
      },
      {
        "prompt_bn": "তুমি কি রবিবারে বিশ্রাম নাও?",
        "expected_en": "Do you rest on Sunday?",
        "accepted_variants": [
          "Do you take rest on Sunday?"
        ],
        "required_keywords": [
          "rest",
          "sunday"
        ],
        "word_tiles": [
          "Do",
          "you",
          "rest",
          "on",
          "Sunday",
          "smile",
          "peace"
        ]
      },
      {
        "prompt_bn": "এটি আমাদের সবার দায়িত্ব।",
        "expected_en": "This is our responsibility.",
        "accepted_variants": [
          "It is our responsibility."
        ],
        "required_keywords": [
          "our",
          "responsibility"
        ],
        "word_tiles": [
          "This",
          "is",
          "our",
          "responsibility",
          "field",
          "note"
        ]
      },
      {
        "prompt_bn": "ব্যর্থতা থেকে পালিও না।",
        "expected_en": "Don't escape from failure.",
        "accepted_variants": [
          "Do not escape from failure."
        ],
        "required_keywords": [
          "escape",
          "failure"
        ],
        "word_tiles": [
          "Don't",
          "escape",
          "from",
          "failure",
          "direction",
          "discussion"
        ]
      }
    ]
  },
  {
    "unit_id": "u046",
    "capstone_index": 1,
    "episode_title_en": "Unit 46 Story 2: A New Direction After Discussion",
    "episode_title_bn": "ইউনিট ৪৬ গল্প ২: আলোচনার পর নতুন দিক",
    "target_words": [
      "Journal",
      "Matters",
      "Miss",
      "Missed",
      "Missed you",
      "Needed",
      "Note",
      "Notice",
      "Paper bird",
      "Peace",
      "Realize",
      "Responsibility",
      "Rest",
      "Smile",
      "Sunday",
      "Direction",
      "Discussion",
      "Escape",
      "Failure",
      "Field"
    ],
    "story_lines": [
      {
        "en": "After a tough match on the green field, our coach starts a calm discussion on Sunday to restore peace.",
        "bn": "সবুজ মাঠে একটি কঠিন ম্যাচের পর শান্তি ফেরাতে আমাদের কোচ রবিবার একটি শান্ত আলোচনা শুরু করেন।",
        "used_words": [
          "Field",
          "Discussion",
          "Sunday",
          "Peace"
        ]
      },
      {
        "en": "He helps us realize that one failure is never something to escape, and every teammate takes honest responsibility.",
        "bn": "তিনি আমাদের উপলব্ধি করান যে একটি ব্যর্থতা কখনো পালানোর বিষয় নয়, এবং প্রতিটি সতীর্থ সৎ দায়িত্ব নেয়।",
        "used_words": [
          "Realize",
          "Failure",
          "Escape",
          "Responsibility"
        ]
      },
      {
        "en": "Soon we pick a clear direction, give our legs good rest, and never miss a moment to notice effort and smile.",
        "bn": "শীঘ্রই আমরা একটি স্পষ্ট দিক বেছে নিই, পাকে ভালো বিশ্রাম দিই, আর চেষ্টা খেয়াল করে হাসতে কখনো ভুলি না।",
        "used_words": [
          "Direction",
          "Rest",
          "Miss",
          "Notice",
          "Smile"
        ]
      },
      {
        "en": "Back home, I fold a paper bird with a sweet note saying “Missed you!” for my dear friend.",
        "bn": "বাসায় ফিরে আমি আমার প্রিয় বন্ধুর জন্য \"মিস করেছি!\" লেখা একটি মিষ্টি নোটসহ কাগজের পাখি ভাঁজ করি।",
        "used_words": [
          "Paper bird",
          "Note",
          "Missed you",
          "Missed"
        ]
      },
      {
        "en": "In my evening journal, I write that kindness always matters when someone needed a gentle friend.",
        "bn": "সন্ধ্যার জার্নালে আমি লিখি কারও কোমল বন্ধুর দরকার হলে দয়া সবসময় গুরুত্বপূর্ণ।",
        "used_words": [
          "Journal",
          "Matters",
          "Needed"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "বারের আগে \"on\", অভ্যাস (never miss), ও \"Does she write?\" প্রশ্ন নিয়ম একসাথে জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "প্রশ্ন: Does she write?",
          "en": "Does she write in her journal?",
          "bn": "সে কি তার ডায়েরিতে লেখে?"
        },
        {
          "rule_bn": "বারের আগে: on",
          "en": "A calm discussion on Sunday.",
          "bn": "রবিবারে একটি শান্ত আলোচনা।"
        },
        {
          "rule_bn": "অতীতে দরকার ছিল: needed",
          "en": "Someone needed a gentle friend.",
          "bn": "কারও একজন নরম বন্ধুর দরকার ছিল।"
        },
        {
          "rule_bn": "নিয়মিত সত্য: always matters",
          "en": "Kindness always matters most.",
          "bn": "দয়াই সবসময় সবচেয়ে গুরুত্বপূর্ণ।"
        }
      ],
      "easy_tip_bn": "\"Does\" দিয়ে প্রশ্ন করলে মূল ক্রিয়া থেকে \"-s\" উঠে যায়!"
    },
    "conversions": [
      {
        "prompt_bn": "সে কি প্রতিদিন তার ডায়েরিতে লেখে?",
        "expected_en": "Does she write in her journal every day?",
        "accepted_variants": [
          "Does he write in his journal every day?"
        ],
        "required_keywords": [
          "does",
          "journal"
        ],
        "word_tiles": [
          "Does",
          "she",
          "write",
          "in",
          "her",
          "journal",
          "every",
          "day",
          "note"
        ]
      },
      {
        "prompt_bn": "আমি একটি সুন্দর কাগজের পাখি বানাচ্ছি।",
        "expected_en": "I am making a pretty paper bird.",
        "accepted_variants": [
          "I make a pretty paper bird."
        ],
        "required_keywords": [
          "paper bird"
        ],
        "word_tiles": [
          "I",
          "am",
          "making",
          "a",
          "pretty",
          "paper",
          "bird",
          "peace"
        ]
      },
      {
        "prompt_bn": "আমরা এখন মাঠে যাচ্ছি।",
        "expected_en": "We are going to the field now.",
        "accepted_variants": [
          "We go to the field now."
        ],
        "required_keywords": [
          "going",
          "field"
        ],
        "word_tiles": [
          "We",
          "are",
          "going",
          "to",
          "the",
          "field",
          "now",
          "rest"
        ]
      },
      {
        "prompt_bn": "আজ আমাদের একটু শান্তি দরকার ছিল।",
        "expected_en": "We needed some peace today.",
        "accepted_variants": [
          "Today we needed some peace."
        ],
        "required_keywords": [
          "needed",
          "peace"
        ],
        "word_tiles": [
          "We",
          "needed",
          "some",
          "peace",
          "today",
          "smile",
          "miss"
        ]
      }
    ]
  },
  {
    "unit_id": "u047",
    "capstone_index": 0,
    "episode_title_en": "Unit 47 Story 1: A Massive Opportunity at the Library",
    "episode_title_bn": "ইউনিট ৪৭ গল্প ১: লাইব্রেরিতে একটি বিশাল সুযোগ",
    "target_words": [
      "Massive",
      "Opportunity",
      "Pain",
      "Protect",
      "Reference",
      "Social energy",
      "Weak",
      "Access level",
      "Brain",
      "British square",
      "Dangerous",
      "Demand",
      "Flow of ideas",
      "Hold the charge",
      "Library access",
      "Minute",
      "Mobile command",
      "Out of size",
      "Self-study",
      "Sell"
    ],
    "story_lines": [
      {
        "en": "With a warm teacher reference, Tarek receives a massive opportunity and free library access with access level one.",
        "bn": "শিক্ষকের একটি উষ্ণ সুপারিশ নিয়ে তারেক একটি বিশাল সুযোগ ও প্রথম স্তরের প্রবেশাধিকারসহ বিনামূল্যে লাইব্রেরি ব্যবহারের সুযোগ পায়।",
        "used_words": [
          "Reference",
          "Massive",
          "Opportunity",
          "Library access",
          "Access level"
        ]
      },
      {
        "en": "After a loud festival makes his social energy weak, he spends one quiet minute on self-study to rest his brain.",
        "bn": "একটি কোলাহলপূর্ণ উৎসব তার সামাজিক শক্তি কমিয়ে দিলে মস্তিষ্ককে বিশ্রাম দিতে সে এক শান্ত মিনিট স্ব-অধ্যয়নে কাটায়।",
        "used_words": [
          "Social energy",
          "Weak",
          "Minute",
          "Self-study",
          "Brain"
        ]
      },
      {
        "en": "There is big demand for history books about a British square and mobile command tent, and soldiers hold the charge.",
        "bn": "ব্রিটিশ স্কয়ার ও মোবাইল কমান্ড তাঁবুর ইতিহাসের বইয়ের বড় চাহিদা আছে, এবং সৈনিকরা দায়িত্ব ধরে রাখে।",
        "used_words": [
          "Demand",
          "British square",
          "Mobile command",
          "Hold the charge"
        ]
      },
      {
        "en": "Soon a smooth flow of ideas reminds him that blind anger is dangerous and we always protect young minds from pain.",
        "bn": "শীঘ্রই ভাবনার মসৃণ প্রবাহ তাকে মনে করায় যে অন্ধ রাগ বিপজ্জনক এবং আমরা সবসময় তরুণ মনকে কষ্ট থেকে রক্ষা করি।",
        "used_words": [
          "Flow of ideas",
          "Dangerous",
          "Protect",
          "Pain"
        ]
      },
      {
        "en": "Back home, we sell an old out of size jacket cheaply, and another student stays warm.",
        "bn": "বাসায় আমরা মাপমতো না হওয়া একটি পুরনো জ্যাকেট কম দামে বিক্রি করি, এবং আরেক শিক্ষার্থী উষ্ণ থাকে।",
        "used_words": [
          "Sell",
          "Out of size"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রশ্ন (Do you have?), \"an old ...\", \"have / has\", ও \"this / these\" একসাথে ব্যবহার করে গল্পটি সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "একজনের সাথে has / receives",
          "en": "Tarek receives a massive opportunity.",
          "bn": "তারেক একটি বিশাল সুযোগ পায়।"
        },
        {
          "rule_bn": "স্বরধ্বনির আগে: an",
          "en": "An old out of size jacket.",
          "bn": "একটি পুরোনো মাপের বাইরের জ্যাকেট।"
        },
        {
          "rule_bn": "কোনো কিছু থাকা: There is",
          "en": "There is big demand for books.",
          "bn": "বইগুলোর খুব চাহিদা আছে।"
        },
        {
          "rule_bn": "সামর্থ্য: can",
          "en": "Another student can stay warm.",
          "bn": "আরেকজন শিক্ষার্থী উষ্ণ থাকতে পারে।"
        }
      ],
      "easy_tip_bn": "\"our team\" বা \"he/she\" হলে \"has\", আর \"I/we/they\" হলে \"have\"!"
    },
    "conversions": [
      {
        "prompt_bn": "এটি আমাদের জন্য একটি বিশাল সুযোগ।",
        "expected_en": "This is a massive opportunity for us.",
        "accepted_variants": [
          "It is a massive opportunity for us."
        ],
        "required_keywords": [
          "massive",
          "opportunity"
        ],
        "word_tiles": [
          "This",
          "is",
          "a",
          "massive",
          "opportunity",
          "for",
          "us",
          "pain"
        ]
      },
      {
        "prompt_bn": "আমাদের কি এখন লাইব্রেরি ব্যবহারের সুযোগ আছে?",
        "expected_en": "Do we have library access now?",
        "accepted_variants": [
          "Do we have library access?"
        ],
        "required_keywords": [
          "library access"
        ],
        "word_tiles": [
          "Do",
          "we",
          "have",
          "library",
          "access",
          "now",
          "demand"
        ]
      },
      {
        "prompt_bn": "আমরা এই পুরোনো বইগুলো বিক্রি করতে পারি।",
        "expected_en": "We can sell these old books.",
        "accepted_variants": [
          "We can sell this old book."
        ],
        "required_keywords": [
          "can",
          "sell"
        ],
        "word_tiles": [
          "We",
          "can",
          "sell",
          "these",
          "old",
          "books",
          "minute"
        ]
      },
      {
        "prompt_bn": "সেই রাস্তাটি রাতে খুব বিপজ্জনক।",
        "expected_en": "That road is very dangerous at night.",
        "accepted_variants": [
          "This road is very dangerous at night."
        ],
        "required_keywords": [
          "dangerous",
          "night"
        ],
        "word_tiles": [
          "That",
          "road",
          "is",
          "very",
          "dangerous",
          "at",
          "night",
          "weak"
        ]
      }
    ]
  },
  {
    "unit_id": "u047",
    "capstone_index": 1,
    "episode_title_en": "Unit 47 Story 2: Flow of Ideas Through Self-Study",
    "episode_title_bn": "ইউনিট ৪৭ গল্প ২: নিজের পড়াশোনায় চিন্তার প্রবাহ",
    "target_words": [
      "Massive",
      "Opportunity",
      "Pain",
      "Protect",
      "Reference",
      "Social energy",
      "Weak",
      "Access level",
      "Brain",
      "British square",
      "Dangerous",
      "Demand",
      "Flow of ideas",
      "Hold the charge",
      "Library access",
      "Minute",
      "Mobile command",
      "Out of size",
      "Self-study",
      "Sell"
    ],
    "story_lines": [
      {
        "en": "Every evening, Anika uses her library access with access level two to protect one peaceful minute for self-study.",
        "bn": "প্রতি সন্ধ্যায় আনিকা নিজের পড়াশোনার জন্য একটি শান্ত মিনিট রক্ষা করতে দ্বিতীয় স্তরের প্রবেশাধিকারসহ লাইব্রেরি ব্যবহার করে।",
        "used_words": [
          "Library access",
          "Access level",
          "Protect",
          "Minute",
          "Self-study"
        ]
      },
      {
        "en": "Even when her social energy feels weak, reading refreshes her brain and starts a gentle flow of ideas.",
        "bn": "তার সামাজিক শক্তি দুর্বল লাগলেও পড়া তার মস্তিষ্ককে সতেজ করে এবং চিন্তার একটি সুন্দর প্রবাহ শুরু করে।",
        "used_words": [
          "Social energy",
          "Weak",
          "Brain",
          "Flow of ideas"
        ]
      },
      {
        "en": "One display book shows a British square and a mobile command map, and teams hold the charge safely.",
        "bn": "একটি প্রদর্শনী বই একটি ব্রিটিশ স্কয়ার ও মোবাইল কমান্ড মানচিত্র দেখায়, এবং দলগুলো নিরাপদে দায়িত্ব ধরে রাখে।",
        "used_words": [
          "British square",
          "Mobile command",
          "Hold the charge"
        ]
      },
      {
        "en": "With strong demand for good stories and a kind teacher reference, she never fears dangerous doubt or small pain.",
        "bn": "ভালো গল্পের বড় চাহিদা ও শিক্ষকের সদয় সুপারিশ থাকায় সে কখনো বিপজ্জনক সন্দেহ বা ছোট কষ্টকে ভয় পায় না।",
        "used_words": [
          "Demand",
          "Reference",
          "Dangerous",
          "Pain"
        ]
      },
      {
        "en": "We sell out of size notebooks cheaply and turn a small hobby into a massive opportunity.",
        "bn": "আমরা মাপমতো না হওয়া খাতা কম দামে বিক্রি করি এবং ছোট একটি শখকে বিশাল সুযোগে পরিণত করি।",
        "used_words": [
          "Sell",
          "Out of size",
          "Massive",
          "Opportunity"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রতিদিনের অভ্যাস (uses, refreshes), \"never fears\", ও \"these / this\" দিয়ে সহজ গল্প বলা হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "she হলে ক্রিয়ার শেষে -s",
          "en": "Anika uses her library access.",
          "bn": "আনিকা তার লাইব্রেরি সুযোগ ব্যবহার করে।"
        },
        {
          "rule_bn": "না-বোধক: never",
          "en": "She never fears small pain.",
          "bn": "সে কখনো ছোট কষ্টকে ভয় পায় না।"
        },
        {
          "rule_bn": "মালিকানা: her",
          "en": "Reading refreshes her brain.",
          "bn": "পড়া তার মস্তিষ্ক সতেজ করে।"
        },
        {
          "rule_bn": "কাজের উদ্দেশ্য: to",
          "en": "Uses access to protect one minute.",
          "bn": "এক মিনিট রক্ষা করতে ব্যবহার করে।"
        }
      ],
      "easy_tip_bn": "\"never\" থাকলেও \"he / she\"-এর পরের কাজে \"-s\" থাকে (She never fears)!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি প্রতিদিন নিজের পড়াশোনা করি।",
        "expected_en": "I do self-study every day.",
        "accepted_variants": [
          "Every day I do self-study."
        ],
        "required_keywords": [
          "self-study"
        ],
        "word_tiles": [
          "I",
          "do",
          "self-study",
          "every",
          "day",
          "minute",
          "sell"
        ]
      },
      {
        "prompt_bn": "আমার মস্তিষ্ক আজ একটু দুর্বল লাগছে।",
        "expected_en": "My brain feels a bit weak today.",
        "accepted_variants": [
          "My brain feels weak today."
        ],
        "required_keywords": [
          "brain",
          "weak"
        ],
        "word_tiles": [
          "My",
          "brain",
          "feels",
          "a",
          "bit",
          "weak",
          "today",
          "pain"
        ]
      },
      {
        "prompt_bn": "তোমার কি একটি ভালো সুপারিশ আছে?",
        "expected_en": "Do you have a good reference?",
        "accepted_variants": [
          "Do you have a reference?"
        ],
        "required_keywords": [
          "do",
          "reference"
        ],
        "word_tiles": [
          "Do",
          "you",
          "have",
          "a",
          "good",
          "reference",
          "demand"
        ]
      },
      {
        "prompt_bn": "আমাদের দলে চিন্তার ভালো প্রবাহ আছে।",
        "expected_en": "Our team has a good flow of ideas.",
        "accepted_variants": [
          "We have a good flow of ideas."
        ],
        "required_keywords": [
          "flow of ideas"
        ],
        "word_tiles": [
          "Our",
          "team",
          "has",
          "a",
          "good",
          "flow",
          "of",
          "ideas",
          "brain"
        ]
      }
    ]
  },
  {
    "unit_id": "u048",
    "capstone_index": 0,
    "episode_title_en": "Unit 48 Story 1: Always Available for the Crew",
    "episode_title_bn": "ইউনিট ৪৮ গল্প ১: টিমের জন্য সবসময় পাশে থাকা",
    "target_words": [
      "Store",
      "Trade",
      "Afraid",
      "Available",
      "Hurt",
      "Individual",
      "Justice",
      "Lie",
      "Text",
      "Version",
      "Worry",
      "Carry",
      "Cream",
      "Crew",
      "Damage",
      "Dark room",
      "Fix",
      "Forward",
      "Properly",
      "Surprise"
    ],
    "story_lines": [
      {
        "en": "For a weekend book trade near the corner store, Mila sends a text to Rafi. She is always available when he feels afraid or hurt.",
        "bn": "কোণার দোকানের কাছে সাপ্তাহিক বই বিনিময়ের জন্য মিলা রাফিকে মেসেজ পাঠায়। সে ভয় বা কষ্ট পেলে মিলা সবসময় পাশে থাকে।",
        "used_words": [
          "Trade",
          "Store",
          "Text",
          "Available",
          "Afraid",
          "Hurt"
        ]
      },
      {
        "en": "She knows every individual deserves justice, so she promises never to lie and shares an honest version of the plan.",
        "bn": "সে জানে প্রতিটি ব্যক্তি ন্যায়বিচারের যোগ্য, তাই সে কখনো মিথ্যা না বলার প্রতিশ্রুতি দেয় এবং পরিকল্পনার একটি সৎ রূপ ভাগ করে।",
        "used_words": [
          "Individual",
          "Justice",
          "Lie",
          "Version"
        ]
      },
      {
        "en": "Do not worry; our kind crew can carry light boxes carefully to prevent any damage and pass sweet cream buns.",
        "bn": "চিন্তা কোরো না; আমাদের সদয় দল কোনো ক্ষতি ঠেকাতে হালকা বাক্স সাবধানে বহন করতে পারে এবং মিষ্টি ক্রিম বান দিতে পারে।",
        "used_words": [
          "Worry",
          "Crew",
          "Carry",
          "Damage",
          "Cream"
        ]
      },
      {
        "en": "When the lights blink into a quiet dark room, Dad steps in to fix the fuse properly.",
        "bn": "আলো নিভে একটি শান্ত অন্ধকার রুম হয়ে গেলে বাবা এগিয়ে এসে ফিউজটি ঠিকভাবে মেরামত করেন।",
        "used_words": [
          "Dark room",
          "Fix",
          "Properly"
        ]
      },
      {
        "en": "I forward one bright photo to our group, and everyone smiles at the sweet cake surprise on the table.",
        "bn": "আমি আমাদের গ্রুপে একটি উজ্জ্বল ছবি ফরওয়ার্ড করি, আর টেবিলে মিষ্টি কেকের চমক দেখে সবাই হাসে।",
        "used_words": [
          "Forward",
          "Surprise"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "ব্যস্ত/ফ্রি জিজ্ঞাসা (Are you available?), কখনো না (never lie), একক দল (our crew is), ও \"properly\" ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "সাহস দেওয়া: Do not worry",
          "en": "Do not worry; our crew helps.",
          "bn": "চিন্তা কোরো না; আমাদের টিম সাহায্য করে।"
        },
        {
          "rule_bn": "কখনো না: never to lie",
          "en": "Promises never to lie.",
          "bn": "কখনো মিথ্যা না বলার প্রতিশ্রুতি দেয়।"
        },
        {
          "rule_bn": "কীভাবে: properly",
          "en": "Fix the fuse properly.",
          "bn": "ফিউজটি ঠিকভাবে মেরামত করো।"
        },
        {
          "rule_bn": "প্রতিদিনের কাজ: forward / carry",
          "en": "I forward one bright photo.",
          "bn": "আমি একটি উজ্জ্বল ছবি ফরওয়ার্ড করি।"
        }
      ],
      "easy_tip_bn": "\"Our crew is ...\" — \"crew\" পুরো দল বোঝালে একবচনের মতো \"is\" বসে!"
    },
    "conversions": [
      {
        "prompt_bn": "তুমি কি আজ বিকেলে ফ্রি আছ?",
        "expected_en": "Are you available this afternoon?",
        "accepted_variants": [
          "Are you free this afternoon?"
        ],
        "required_keywords": [
          "available",
          "afternoon"
        ],
        "word_tiles": [
          "Are",
          "you",
          "available",
          "this",
          "afternoon",
          "store",
          "trade"
        ]
      },
      {
        "prompt_bn": "আমি কখনো বন্ধুকে মিথ্যা বলি না।",
        "expected_en": "I never lie to a friend.",
        "accepted_variants": [
          "I never lie to my friends."
        ],
        "required_keywords": [
          "never",
          "lie"
        ],
        "word_tiles": [
          "I",
          "never",
          "lie",
          "to",
          "a",
          "friend",
          "text",
          "hurt"
        ]
      },
      {
        "prompt_bn": "সে ঘড়িটি ঠিকভাবে মেরামত করতে পারে।",
        "expected_en": "He can fix the watch properly.",
        "accepted_variants": [
          "She can fix the watch properly."
        ],
        "required_keywords": [
          "can",
          "fix",
          "properly"
        ],
        "word_tiles": [
          "He",
          "can",
          "fix",
          "the",
          "watch",
          "properly",
          "damage"
        ]
      },
      {
        "prompt_bn": "আমার কাছে তোমার জন্য একটি ছোট চমক আছে।",
        "expected_en": "I have a small surprise for you.",
        "accepted_variants": [
          "I have a little surprise for you."
        ],
        "required_keywords": [
          "surprise",
          "you"
        ],
        "word_tiles": [
          "I",
          "have",
          "a",
          "small",
          "surprise",
          "for",
          "you",
          "crew"
        ]
      }
    ]
  },
  {
    "unit_id": "u048",
    "capstone_index": 1,
    "episode_title_en": "Unit 48 Story 2: An Honest Text and a Cream Surprise",
    "episode_title_bn": "ইউনিট ৪৮ গল্প ২: একটি সৎ মেসেজ ও ক্রিমের চমক",
    "target_words": [
      "Store",
      "Trade",
      "Afraid",
      "Available",
      "Hurt",
      "Individual",
      "Justice",
      "Lie",
      "Text",
      "Version",
      "Worry",
      "Carry",
      "Cream",
      "Crew",
      "Damage",
      "Dark room",
      "Fix",
      "Forward",
      "Properly",
      "Surprise"
    ],
    "story_lines": [
      {
        "en": "Tania sends an honest text saying she is available to help carry bags from the neighborhood store.",
        "bn": "তানিয়া একটি সৎ মেসেজ পাঠিয়ে জানায় যে পাড়ার দোকান থেকে ব্যাগ বহনে সাহায্য করতে সে প্রস্তুত আছে।",
        "used_words": [
          "Text",
          "Available",
          "Carry",
          "Store"
        ]
      },
      {
        "en": "She is never afraid, and we trade proud silence for justice calmly, so no individual feels hurt or left out.",
        "bn": "সে কখনো ভয় পায় না, এবং আমরা শান্তভাবে অহংকারী নীরবতার বদলে ন্যায়বিচার বেছে নিই, যাতে কোনো ব্যক্তি কষ্ট না পায়।",
        "used_words": [
          "Afraid",
          "Trade",
          "Justice",
          "Individual",
          "Hurt"
        ]
      },
      {
        "en": "Her crew asks her for a clear version of the checklist to forward. They never lie or worry about extra effort.",
        "bn": "তার দল তাকে পাঠানোর জন্য চেকলিস্টের একটি স্পষ্ট সংস্করণ চায়। তারা কখনো মিথ্যা বলে না বা অতিরিক্ত পরিশ্রম নিয়ে চিন্তা করে না।",
        "used_words": [
          "Crew",
          "Forward",
          "Version",
          "Lie",
          "Worry"
        ]
      },
      {
        "en": "Inside a cool dark room, they fix the fan properly and check every paper sign for rain damage.",
        "bn": "একটি ঠান্ডা অন্ধকার রুমের ভেতর তারা ফ্যানটি ঠিকভাবে মেরামত করে এবং বৃষ্টির ক্ষতির জন্য প্রতিটি কাগজের সাইন দেখে।",
        "used_words": [
          "Dark room",
          "Fix",
          "Properly",
          "Damage"
        ]
      },
      {
        "en": "When the bright lamp clicks on, a plate of sweet cream pastry waits as a warm surprise.",
        "bn": "উজ্জ্বল বাতি জ্বলে উঠলে একটি উষ্ণ চমক হিসেবে মিষ্টি ক্রিম পেস্ট্রির থালা অপেক্ষা করে।",
        "used_words": [
          "Cream",
          "Surprise"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "মালিকানা (her crew), \"never afraid\", ও \"can fix properly\" এর মতো ব্যবহারিক নিয়ম একসাথে জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "কখনো ভয় পাই না: never afraid",
          "en": "She is never afraid.",
          "bn": "সে কখনো ভয় পায় না।"
        },
        {
          "rule_bn": "অনুরোধ: Please forward",
          "en": "Forward a clear version.",
          "bn": "একটি স্পষ্ট রূপ ফরওয়ার্ড করো।"
        },
        {
          "rule_bn": "কাজের ধরন: properly",
          "en": "They fix the fan properly.",
          "bn": "তারা ফ্যানটি ঠিকভাবে মেরামত করে।"
        },
        {
          "rule_bn": "দিয়ে ও জন্য: for / from",
          "en": "Check signs for rain damage.",
          "bn": "বৃষ্টির ক্ষতির জন্য সাইনগুলো দেখো।"
        }
      ],
      "easy_tip_bn": "\"Please don't worry too much\" — কাউকে শান্ত করতে খুব সুন্দর বাক্য!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি ভুল করতে ভয় পাই না।",
        "expected_en": "I am not afraid of mistakes.",
        "accepted_variants": [
          "I am not afraid of a mistake."
        ],
        "required_keywords": [
          "not",
          "afraid"
        ],
        "word_tiles": [
          "I",
          "am",
          "not",
          "afraid",
          "of",
          "mistakes",
          "to",
          "make"
        ]
      },
      {
        "prompt_bn": "দয়া করে বেশি চিন্তা করো না।",
        "expected_en": "Please don't worry too much.",
        "accepted_variants": [
          "Please do not worry too much."
        ],
        "required_keywords": [
          "worry"
        ],
        "word_tiles": [
          "Please",
          "don't",
          "worry",
          "too",
          "much",
          "carry",
          "hurt"
        ]
      },
      {
        "prompt_bn": "আমি কি এই বাক্সটি বহন করতে পারি?",
        "expected_en": "Can I carry this box?",
        "accepted_variants": [
          "Can I carry that box?"
        ],
        "required_keywords": [
          "can",
          "carry",
          "box"
        ],
        "word_tiles": [
          "Can",
          "I",
          "carry",
          "this",
          "box",
          "cream",
          "fix"
        ]
      },
      {
        "prompt_bn": "দয়া করে মেসেজটি আমাকে ফরওয়ার্ড করো।",
        "expected_en": "Please forward the message to me.",
        "accepted_variants": [
          "Forward the message to me."
        ],
        "required_keywords": [
          "forward",
          "message"
        ],
        "word_tiles": [
          "Please",
          "forward",
          "the",
          "message",
          "to",
          "me",
          "text",
          "store"
        ]
      }
    ]
  },
  {
    "unit_id": "u049",
    "capstone_index": 0,
    "episode_title_en": "Unit 49 Story 1: A Clever Box for Every Calm Moment",
    "episode_title_bn": "ইউনিট ৪৯ গল্প ১: প্রতিটি শান্ত মুহূর্তের জন্য চতুর বাক্স",
    "target_words": [
      "Alive",
      "Background",
      "Challenge",
      "Charge",
      "Dream",
      "Famous",
      "Hero",
      "Info",
      "Investigation",
      "Literally",
      "Lucky",
      "Moment",
      "Property",
      "Sound",
      "Staff",
      "Strategy",
      "Clever",
      "Box",
      "Cost",
      "Cover"
    ],
    "story_lines": [
      {
        "en": "Every morning, Nabila takes a quiet moment to charge her mind, and soft rain plays in the background.",
        "bn": "প্রতিদিন সকালে নাবিলা মনকে চাঙ্গা করতে একটি শান্ত মুহূর্ত নেয়, এবং পেছনে মৃদু বৃষ্টি পড়ে।",
        "used_words": [
          "Moment",
          "Charge",
          "Background"
        ]
      },
      {
        "en": "She reads helpful self-care info and keeps a clever strategy that does not cost anything at all.",
        "bn": "সে উপকারী আত্মযত্নের তথ্য পড়ে এবং এমন একটি চতুর কৌশল রাখে যার কোনো খরচই নেই।",
        "used_words": [
          "Info",
          "Clever",
          "Strategy",
          "Cost"
        ]
      },
      {
        "en": "Inside a small wooden box with a blue cover, happy notes keep her big dream alive through every challenge.",
        "bn": "নীল মলাটওয়ালা একটি ছোট কাঠের বাক্সের ভেতর আনন্দের চিরকুট প্রতিটি চ্যালেঞ্জে তার বড় স্বপ্নকে জীবিত রাখে।",
        "used_words": [
          "Box",
          "Cover",
          "Dream",
          "Alive",
          "Challenge"
        ]
      },
      {
        "en": "Everyone can be a hero at home, not only famous people; friendly park staff protect community property, and every sound feels calm.",
        "bn": "শুধু বিখ্যাত মানুষেরাই নয়, সবাই নায়ক হতে পারে; বন্ধুত্বপূর্ণ পার্ক কর্মীরা সবার সম্পত্তি রক্ষা করে, এবং প্রতিটি শব্দ শান্ত লাগে।",
        "used_words": [
          "Famous",
          "Hero",
          "Staff",
          "Property",
          "Sound"
        ]
      },
      {
        "en": "After a short sleep investigation, warm milk literally helps her wake up feeling lucky and bright.",
        "bn": "ঘুমের ছোট্ট খোঁজখবর নেওয়ার পর গরম দুধ সত্যিই বাস্তবভাবে তাকে সৌভাগ্যবান ও উজ্জ্বল অনুভব করে ঘুম থেকে উঠতে সাহায্য করে।",
        "used_words": [
          "Investigation",
          "Literally",
          "Lucky"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "বিপরীত ভাব (but), গুণের শব্দ (clever strategy), \"feel lucky\", ও দাম জিজ্ঞাসা (How much does ... cost?) সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "অনুভূতি বলা: feel",
          "en": "Wake up feeling lucky and bright.",
          "bn": "সৌভাগ্যবান ও উজ্জ্বল বোধ করে জেগে ওঠে।"
        },
        {
          "rule_bn": "গুণ নামের আগে",
          "en": "A clever strategy; blue cover.",
          "bn": "একটি চতুর কৌশল; নীল মলাট।"
        },
        {
          "rule_bn": "খরচ না হওয়া: does not cost",
          "en": "Does not cost anything at all.",
          "bn": "কোনো খরচই হয় না।"
        },
        {
          "rule_bn": "অবস্থান: inside / in",
          "en": "Inside a small wooden box.",
          "bn": "একটি ছোট কাঠের বাক্সের ভেতরে।"
        }
      ],
      "easy_tip_bn": "\"How much does this box cost?\" = এই বাক্সটির দাম কত?"
    },
    "conversions": [
      {
        "prompt_bn": "এই চ্যালেঞ্জটি সহজ নয় কিন্তু আমি চেষ্টা করতে পারি।",
        "expected_en": "This challenge is not easy but I can try.",
        "accepted_variants": [
          "This challenge isn't easy, but I can try."
        ],
        "required_keywords": [
          "challenge",
          "can",
          "try"
        ],
        "word_tiles": [
          "This",
          "challenge",
          "is",
          "not",
          "easy",
          "but",
          "I",
          "can",
          "try",
          "hero"
        ]
      },
      {
        "prompt_bn": "আমি আজ খুব সৌভাগ্যবান বোধ করছি।",
        "expected_en": "I feel very lucky today.",
        "accepted_variants": [
          "I feel lucky today."
        ],
        "required_keywords": [
          "lucky",
          "today"
        ],
        "word_tiles": [
          "I",
          "feel",
          "very",
          "lucky",
          "today",
          "alive",
          "sound"
        ]
      },
      {
        "prompt_bn": "এই বাক্সটির দাম কত?",
        "expected_en": "How much does this box cost?",
        "accepted_variants": [
          "What does this box cost?"
        ],
        "required_keywords": [
          "box",
          "cost"
        ],
        "word_tiles": [
          "How",
          "much",
          "does",
          "this",
          "box",
          "cost",
          "cover",
          "info"
        ]
      },
      {
        "prompt_bn": "এটি একটি খুব চতুর কৌশল।",
        "expected_en": "This is a very clever strategy.",
        "accepted_variants": [
          "This is a clever strategy."
        ],
        "required_keywords": [
          "clever",
          "strategy"
        ],
        "word_tiles": [
          "This",
          "is",
          "a",
          "very",
          "clever",
          "strategy",
          "dream",
          "staff"
        ]
      }
    ]
  },
  {
    "unit_id": "u049",
    "capstone_index": 1,
    "episode_title_en": "Unit 49 Story 2: Our Everyday Neighborhood Hero",
    "episode_title_bn": "ইউনিট ৪৯ গল্প ২: আমাদের পাড়ার প্রতিদিনের নায়ক",
    "target_words": [
      "Alive",
      "Background",
      "Challenge",
      "Charge",
      "Dream",
      "Famous",
      "Hero",
      "Info",
      "Investigation",
      "Literally",
      "Lucky",
      "Moment",
      "Property",
      "Sound",
      "Staff",
      "Strategy",
      "Clever",
      "Box",
      "Cost",
      "Cover"
    ],
    "story_lines": [
      {
        "en": "At our clean park property, the kind staff work quietly like a real hero, never chasing famous praise.",
        "bn": "আমাদের পরিষ্কার পার্ক সম্পত্তিতে সদয় কর্মীরা খ্যাতির পেছনে না ছুটে নীরবে সত্যিকারের নায়কের মতো কাজ করেন।",
        "used_words": [
          "Property",
          "Staff",
          "Hero",
          "Famous"
        ]
      },
      {
        "en": "They share useful info with neighbors and run a friendly investigation to fix any noisy background sound.",
        "bn": "তারা প্রতিবেশীদের সাথে উপকারী তথ্য ভাগ করে এবং পেছনের যেকোনো বিরক্তিকর শব্দ ঠিক করতে বন্ধুত্বপূর্ণ খোঁজখবর নেয়।",
        "used_words": [
          "Info",
          "Investigation",
          "Background",
          "Sound"
        ]
      },
      {
        "en": "Their clever strategy literally keeps every bench and green tree alive at very low cost.",
        "bn": "তাদের চতুর কৌশলটি সত্যিই বাস্তবভাবে খুব কম খরচে প্রতিটি বেঞ্চ ও সবুজ গাছকে জীবিত রাখে।",
        "used_words": [
          "Clever",
          "Strategy",
          "Literally",
          "Alive",
          "Cost"
        ]
      },
      {
        "en": "We sit for a lucky moment holding a small gift box with a nice cover to charge our minds.",
        "bn": "মনকে চাঙ্গা করতে একটি সুন্দর মলাটের ছোট উপহারের বাক্স ধরে আমরা একটি সৌভাগ্যের মুহূর্ত কাটাই।",
        "used_words": [
          "Lucky",
          "Moment",
          "Box",
          "Cover",
          "Charge"
        ]
      },
      {
        "en": "Each big dream grows peacefully, even when a busy week brings a hard challenge.",
        "bn": "একটি ব্যস্ত সপ্তাহ কঠিন চ্যালেঞ্জ নিয়ে এলেও প্রতিটি বড় স্বপ্ন শান্তিতে বড় হয়।",
        "used_words": [
          "Dream",
          "Challenge"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "মানুষের গুণ বলা (clever, lucky), \"staff work\" বহুবচন ক্রিয়া, ও \"but / even when\" সংযোগ এখানে দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "বহুবচন: the staff work",
          "en": "The kind staff work quietly.",
          "bn": "সদয় কর্মীরা নীরবে কাজ করে।"
        },
        {
          "rule_bn": "কীভাবে কাজ হয়: quietly / literally",
          "en": "Literally keeps every tree alive.",
          "bn": "সত্যিই প্রতিটি গাছকে সজীব রাখে।"
        },
        {
          "rule_bn": "নেতিবাচক ইচ্ছা: never wants",
          "en": "Never chasing famous praise.",
          "bn": "খ্যাতির পেছনে কখনো ছোটে না।"
        },
        {
          "rule_bn": "কাজের কারণ: to charge",
          "en": "Sit for a moment to charge our minds.",
          "bn": "মন চাঙ্গা করতে একটু বসি।"
        }
      ],
      "easy_tip_bn": "\"at very low cost\" মানে \"খুব কম খরচে\"!"
    },
    "conversions": [
      {
        "prompt_bn": "সে আমাদের শহরের একজন বিখ্যাত গায়ক।",
        "expected_en": "He is a famous singer in our town.",
        "accepted_variants": [
          "She is a famous singer in our town."
        ],
        "required_keywords": [
          "famous",
          "singer"
        ],
        "word_tiles": [
          "He",
          "is",
          "a",
          "famous",
          "singer",
          "in",
          "our",
          "town",
          "lucky"
        ]
      },
      {
        "prompt_bn": "বইটির মলাটটি খুব সুন্দর।",
        "expected_en": "The cover of the book is very nice.",
        "accepted_variants": [
          "The book cover is very nice."
        ],
        "required_keywords": [
          "cover",
          "book"
        ],
        "word_tiles": [
          "The",
          "cover",
          "of",
          "the",
          "book",
          "is",
          "very",
          "nice",
          "box"
        ]
      },
      {
        "prompt_bn": "তুমি কি পাখির নরম শব্দ শুনতে পাও?",
        "expected_en": "Can you hear the soft sound of birds?",
        "accepted_variants": [
          "Do you hear the soft sound of birds?"
        ],
        "required_keywords": [
          "sound",
          "birds"
        ],
        "word_tiles": [
          "Can",
          "you",
          "hear",
          "the",
          "soft",
          "sound",
          "of",
          "birds",
          "staff"
        ]
      },
      {
        "prompt_bn": "সে সবসময় তার স্বপ্নকে বাঁচিয়ে রাখে।",
        "expected_en": "She always keeps her dream alive.",
        "accepted_variants": [
          "He always keeps his dream alive."
        ],
        "required_keywords": [
          "always",
          "dream",
          "alive"
        ],
        "word_tiles": [
          "She",
          "always",
          "keeps",
          "her",
          "dream",
          "alive",
          "charge"
        ]
      }
    ]
  },
  {
    "unit_id": "u050",
    "capstone_index": 0,
    "episode_title_en": "Unit 50 Story 1: Checking the Bill at the Summer Sale",
    "episode_title_bn": "ইউনিট ৫০ গল্প ১: গ্রীষ্মের মূল্যছাড়ে বিল যাচাই করা",
    "target_words": [
      "Forever",
      "Glass",
      "Identity",
      "Letters",
      "Release",
      "Released",
      "Return",
      "Ring",
      "Bill",
      "Price",
      "Sale",
      "Twinkle",
      "Dive",
      "Float",
      "Rub",
      "Sink",
      "Splash",
      "Argument",
      "Camera",
      "Changed"
    ],
    "story_lines": [
      {
        "en": "At the bank counter behind clear glass, a clerk checks my identity and letters to release my savings card safely forever.",
        "bn": "পরিষ্কার কাঁচের পেছনে ব্যাংক কাউন্টারে একজন কর্মী চিরদিনের জন্য নিরাপদে আমার সঞ্চয় কার্ড ছাড়তে পরিচয় ও চিঠিগুলো দেখেন।",
        "used_words": [
          "Glass",
          "Identity",
          "Letters",
          "Release",
          "Forever"
        ]
      },
      {
        "en": "Next, Salma visits a summer sale for a silver ring, checks the price and bill, and gets her return money released fast.",
        "bn": "এরপর সালমা রুপোর আংটির জন্য গ্রীষ্মের সেলে যায়, দাম ও বিল দেখে এবং দ্রুত তার ফেরত টাকা পেয়ে যায়।",
        "used_words": [
          "Sale",
          "Ring",
          "Price",
          "Bill",
          "Return",
          "Released"
        ]
      },
      {
        "en": "By the town lake, children float gently and take a tiny dive, and they never rub their eyes after a water splash.",
        "bn": "শহরের হ্রদে বাচ্চারা হালকাভাবে ভাসে ও ছোট ডুব দেয়, এবং পানির ছিটার পর তারা কখনো চোখ ঘষে না।",
        "used_words": [
          "Float",
          "Dive",
          "Rub",
          "Splash"
        ]
      },
      {
        "en": "Two brothers almost have an argument when heavy bags sink near Dad’s camera, yet one keeps a changed calm tone.",
        "bn": "বাবার ক্যামেরার কাছে ভারী ব্যাগ ডুবে গেলে দুই ভাইয়ের প্রায় তর্ক হয়, তবুও একজন পরিবর্তিত শান্ত সুর বজায় রাখে।",
        "used_words": [
          "Argument",
          "Sink",
          "Camera",
          "Changed"
        ]
      },
      {
        "en": "By nightfall, bright stars twinkle overhead, and everyone laughs together peacefully.",
        "bn": "সন্ধ্যায় মাথার ওপরে উজ্জ্বল তারা জ্বলে, এবং সবাই শান্তিপূর্ণভাবে একসাথে হাসে।",
        "used_words": [
          "Twinkle"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "দোকানের প্রশ্ন (price of / return), বহুবচনের সাথে \"-s\" নেই (stars twinkle), ও \"an argument\" একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "স্বরধ্বনির আগে: an",
          "en": "Almost have an argument.",
          "bn": "প্রায় একটি তর্ক হয়ে যায়।"
        },
        {
          "rule_bn": "বহুবচন: stars twinkle",
          "en": "Bright stars twinkle overhead.",
          "bn": "মাথার ওপরে উজ্জ্বল তারা মিটমিট করে।"
        },
        {
          "rule_bn": "কীভাবে করা: calmly",
          "en": "Changed his tone calmly.",
          "bn": "শান্তভাবে তার সুর বদলাল।"
        },
        {
          "rule_bn": "কাজের উদ্দেশ্য: to release / float",
          "en": "Children float before a dive.",
          "bn": "ডুবের আগে বাচ্চারা ভাসে।"
        }
      ],
      "easy_tip_bn": "\"stars twinkle\" — নামে \"-s\" থাকলে কাজে \"-s\" থাকে না!"
    },
    "conversions": [
      {
        "prompt_bn": "এই আংটিটির দাম কত?",
        "expected_en": "What is the price of this ring?",
        "accepted_variants": [
          "What is the price of the ring?"
        ],
        "required_keywords": [
          "price",
          "ring"
        ],
        "word_tiles": [
          "What",
          "is",
          "the",
          "price",
          "of",
          "this",
          "ring",
          "bill"
        ]
      },
      {
        "prompt_bn": "আমি কি এই বইটি ফেরত দিতে পারি?",
        "expected_en": "Can I return this book?",
        "accepted_variants": [
          "Can I return the book?"
        ],
        "required_keywords": [
          "can",
          "return",
          "book"
        ],
        "word_tiles": [
          "Can",
          "I",
          "return",
          "this",
          "book",
          "sale",
          "price"
        ]
      },
      {
        "prompt_bn": "রাতে তারাগুলো মিটমিট করে।",
        "expected_en": "The stars twinkle at night.",
        "accepted_variants": [
          "Stars twinkle at night."
        ],
        "required_keywords": [
          "stars",
          "twinkle",
          "night"
        ],
        "word_tiles": [
          "The",
          "stars",
          "twinkle",
          "at",
          "night",
          "float",
          "dive"
        ]
      },
      {
        "prompt_bn": "তর্ক করো না, শান্ত থাকো।",
        "expected_en": "Don't start an argument, stay calm.",
        "accepted_variants": [
          "Do not start an argument, stay calm."
        ],
        "required_keywords": [
          "argument",
          "calm"
        ],
        "word_tiles": [
          "Don't",
          "start",
          "an",
          "argument",
          "stay",
          "calm",
          "camera"
        ]
      }
    ]
  },
  {
    "unit_id": "u050",
    "capstone_index": 1,
    "episode_title_en": "Unit 50 Story 2: Safe Camera and Careful Spending",
    "episode_title_bn": "ইউনিট ৫০ গল্প ২: নিরাপদ ক্যামেরা ও সতর্ক খরচ",
    "target_words": [
      "Forever",
      "Glass",
      "Identity",
      "Letters",
      "Release",
      "Released",
      "Return",
      "Ring",
      "Bill",
      "Price",
      "Sale",
      "Twinkle",
      "Dive",
      "Float",
      "Rub",
      "Sink",
      "Splash",
      "Argument",
      "Camera",
      "Changed"
    ],
    "story_lines": [
      {
        "en": "For the big sale, we protect our identity letters safely forever and keep a clean glass bottle.",
        "bn": "বড় সেলের জন্য আমরা চিরতরে আমাদের পরিচয়পত্র ও চিঠি নিরাপদ রাখি এবং একটি পরিষ্কার কাচের বোতল রাখি।",
        "used_words": [
          "Sale",
          "Identity",
          "Letters",
          "Forever",
          "Glass"
        ]
      },
      {
        "en": "At the counter, Dad reads the bill price carefully, and we return one silver ring for a released refund.",
        "bn": "কাউন্টারে বাবা সাবধানে বিলের দাম পড়েন, এবং ফেরত টাকার জন্য আমরা একটি রুপোর আংটি ফেরত দিই।",
        "used_words": [
          "Bill",
          "Price",
          "Return",
          "Ring",
          "Released"
        ]
      },
      {
        "en": "Later we promise never to release private details, avoiding any silly argument beside our old family camera.",
        "bn": "পরে আমরা কখনো ব্যক্তিগত তথ্য প্রকাশ না করার প্রতিশ্রুতি দিই এবং পুরোনো পারিবারিক ক্যামেরার পাশে অহেতুক তর্ক এড়াই।",
        "used_words": [
          "Release",
          "Argument",
          "Camera"
        ]
      },
      {
        "en": "By the pool, kids dive and splash, watch plastic balls float, make sure keys do not sink, and never rub soapy eyes.",
        "bn": "পুলের পাশে বাচ্চারা ডুব দেয় ও পানি ছেটায়, প্লাস্টিকের বল ভাসতে দেখে, চাবি ডুবতে দেয় না ও সাবানমাখা চোখ কখনো ঘষে না।",
        "used_words": [
          "Dive",
          "Splash",
          "Float",
          "Sink",
          "Rub"
        ]
      },
      {
        "en": "Soon our calm mood stays changed into peace, and stars twinkle brightly above the quiet town.",
        "bn": "শীঘ্রই আমাদের শান্ত মন শান্তিতে বদলে থাকে, এবং নীরব শহরের ওপরে তারা উজ্জ্বলভাবে জ্বলে।",
        "used_words": [
          "Changed",
          "Twinkle"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "কাজের ধারাবাহিকতা, \"always keep\", \"is checking\", ও \"can you float?\" প্রশ্ন নিয়ম একসাথে জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "ভালো অভ্যাস: never to",
          "en": "Promise never to release details.",
          "bn": "কখনো তথ্য প্রকাশ না করার প্রতিশ্রুতি।"
        },
        {
          "rule_bn": "বহুবচন: stars twinkle",
          "en": "Stars twinkle brightly.",
          "bn": "তারাগুলো উজ্জ্বলভাবে জ্বলে।"
        },
        {
          "rule_bn": "কোনো কিছু দিয়ে: by / at",
          "en": "By the pool; at the counter.",
          "bn": "পুলের পাশে; কাউন্টারে।"
        },
        {
          "rule_bn": "অবস্থা বদলানো: changed",
          "en": "Our mood changed into peace.",
          "bn": "আমাদের মন শান্তিতে বদলে গেল।"
        }
      ],
      "easy_tip_bn": "\"What is the price of ...?\" দোকানে সবচেয়ে দরকারি প্রশ্ন!"
    },
    "conversions": [
      {
        "prompt_bn": "ব্যাংকটি আমার পরিচয় পরীক্ষা করছে।",
        "expected_en": "The bank is checking my identity.",
        "accepted_variants": [
          "The bank checks my identity."
        ],
        "required_keywords": [
          "checking",
          "identity"
        ],
        "word_tiles": [
          "The",
          "bank",
          "is",
          "checking",
          "my",
          "identity",
          "bill",
          "glass"
        ]
      },
      {
        "prompt_bn": "তুমি কি পানিতে ভাসতে পারো?",
        "expected_en": "Can you float on the water?",
        "accepted_variants": [
          "Can you float in the water?"
        ],
        "required_keywords": [
          "can",
          "float",
          "water"
        ],
        "word_tiles": [
          "Can",
          "you",
          "float",
          "on",
          "the",
          "water",
          "sink",
          "splash"
        ]
      },
      {
        "prompt_bn": "আমার ক্যামেরাটি এখন শুকনো আছে।",
        "expected_en": "My camera is dry now.",
        "accepted_variants": [
          "The camera is dry now."
        ],
        "required_keywords": [
          "camera",
          "dry"
        ],
        "word_tiles": [
          "My",
          "camera",
          "is",
          "dry",
          "now",
          "ring",
          "bill"
        ]
      },
      {
        "prompt_bn": "সে তার পরিকল্পনা পরিবর্তন করেছে।",
        "expected_en": "He changed his plan.",
        "accepted_variants": [
          "She changed her plan."
        ],
        "required_keywords": [
          "changed",
          "plan"
        ],
        "word_tiles": [
          "He",
          "changed",
          "his",
          "plan",
          "release",
          "sale"
        ]
      }
    ]
  },
  {
    "unit_id": "u051",
    "capstone_index": 0,
    "episode_title_en": "Unit 51 Story 1: Clues in the Missing Friday Letter",
    "episode_title_bn": "ইউনিট ৫১ গল্প ১: শুক্রবারের নিখোঁজ চিঠির সূত্র",
    "target_words": [
      "Condition",
      "Critical",
      "Currently",
      "Decision",
      "Deep web",
      "Feed",
      "Film camera",
      "Final",
      "Path",
      "Accident",
      "Friday",
      "Letter",
      "Married",
      "Memory Prison",
      "Missing",
      "Promise",
      "Proper",
      "Safe zone",
      "Serious",
      "Smoke"
    ],
    "story_lines": [
      {
        "en": "Currently, our mystery club reads about a critical online decision to stay away from the scary deep web and noisy video feed.",
        "bn": "বর্তমানে আমাদের রহস্য ক্লাব ভীতিকর গভীর ওয়েব ও কোলাহলপূর্ণ ভিডিও প্রবাহ থেকে দূরে থাকার একটি গুরুত্বপূর্ণ অনলাইন সিদ্ধান্ত সম্পর্কে পড়ছে।",
        "used_words": [
          "Currently",
          "Critical",
          "Decision",
          "Deep web",
          "Feed"
        ]
      },
      {
        "en": "By accident, Nafi spots a film camera in fair condition showing a final secret forest path behind his house.",
        "bn": "দুর্ঘটনাবশত নাফি ভালো অবস্থার একটি ফিল্ম ক্যামেরা দেখতে পায়, যা তার বাড়ির পেছনের শেষ গোপন বনের পথ দেখায়।",
        "used_words": [
          "Accident",
          "Film camera",
          "Condition",
          "Final",
          "Path"
        ]
      },
      {
        "en": "On Friday, Grandma’s old married letter is missing, and my cousin jokes our attic is a Memory Prison for old pages.",
        "bn": "শুক্রবারে দাদির পুরনো বিবাহিত চিঠিটি খুঁজে পাওয়া যাচ্ছে না, এবং আমার কাজিন মজা করে বলে আমাদের চিলেকোঠা পুরনো পাতার স্মৃতি কারাগার।",
        "used_words": [
          "Friday",
          "Married",
          "Letter",
          "Missing",
          "Memory Prison"
        ]
      },
      {
        "en": "Soon grey smoke drifts from a pan, so Dad turns serious and leads everyone calmly to the balcony safe zone.",
        "bn": "শীঘ্রই কড়াই থেকে ধূসর ধোঁয়া উঠলে বাবা গুরুত্বসহকারে দেখেন এবং সবাইকে শান্তভাবে বারান্দার নিরাপদ এলাকায় নিয়ে যান।",
        "used_words": [
          "Smoke",
          "Serious",
          "Safe zone"
        ]
      },
      {
        "en": "Using a proper dry towel, he turns off the heat and asks us for a calm promise about stoves.",
        "bn": "একটি উপযুক্ত শুকনো তোয়ালে ব্যবহার করে তিনি তাপ বন্ধ করেন এবং চুলা নিয়ে আমাদের কাছে শান্ত প্রতিজ্ঞা চান।",
        "used_words": [
          "Proper",
          "Promise"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"currently\", \"has / have\", বারের আগে \"on Friday\", ও \"Please stay in...\" নির্দেশ একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "এখন চলছে: currently",
          "en": "Currently, our club reads a mystery.",
          "bn": "বর্তমানে আমাদের ক্লাব একটি রহস্য গল্প পড়ে।"
        },
        {
          "rule_bn": "বারের আগে: on Friday",
          "en": "On Friday, Grandma's letter is missing.",
          "bn": "শুক্রবারে দাদির চিঠিটি নিখোঁজ।"
        },
        {
          "rule_bn": "মালিকানা: 's / her",
          "en": "Grandma's old married letter.",
          "bn": "দাদির পুরোনো বিয়ের চিঠি।"
        },
        {
          "rule_bn": "উপকরণ: using / with",
          "en": "Using a proper dry towel.",
          "bn": "একটি উপযুক্ত শুকনো তোয়ালে ব্যবহার করে।"
        }
      ],
      "easy_tip_bn": "\"on Friday\", \"in good condition\", \"stay in the safe zone\" — সব ছোট preposition একসাথে মনে রেখো!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি বর্তমানে একটি বই পড়ছি।",
        "expected_en": "I am currently reading a book.",
        "accepted_variants": [
          "Currently I am reading a book."
        ],
        "required_keywords": [
          "currently",
          "reading"
        ],
        "word_tiles": [
          "I",
          "am",
          "currently",
          "reading",
          "a",
          "book",
          "final",
          "path"
        ]
      },
      {
        "prompt_bn": "তার একটি পুরোনো ফিল্ম ক্যামেরা আছে।",
        "expected_en": "He has an old film camera.",
        "accepted_variants": [
          "She has an old film camera."
        ],
        "required_keywords": [
          "has",
          "film camera"
        ],
        "word_tiles": [
          "He",
          "has",
          "an",
          "old",
          "film",
          "camera",
          "smoke",
          "feed"
        ]
      },
      {
        "prompt_bn": "তারা শুক্রবারে একটি চিঠি লেখে।",
        "expected_en": "They write a letter on Friday.",
        "accepted_variants": [
          "On Friday they write a letter."
        ],
        "required_keywords": [
          "letter",
          "friday"
        ],
        "word_tiles": [
          "They",
          "write",
          "a",
          "letter",
          "on",
          "Friday",
          "missing"
        ]
      },
      {
        "prompt_bn": "দয়া করে নিরাপদ এলাকায় থাকো।",
        "expected_en": "Please stay in the safe zone.",
        "accepted_variants": [
          "Stay in the safe zone."
        ],
        "required_keywords": [
          "stay",
          "safe zone"
        ],
        "word_tiles": [
          "Please",
          "stay",
          "in",
          "the",
          "safe",
          "zone",
          "proper"
        ]
      }
    ]
  },
  {
    "unit_id": "u051",
    "capstone_index": 1,
    "episode_title_en": "Unit 51 Story 2: A Promise Inside the Safe Zone",
    "episode_title_bn": "ইউনিট ৫১ গল্প ২: নিরাপদ এলাকার ভেতর একটি প্রতিশ্রুতি",
    "target_words": [
      "Condition",
      "Critical",
      "Currently",
      "Decision",
      "Deep web",
      "Feed",
      "Film camera",
      "Final",
      "Path",
      "Accident",
      "Friday",
      "Letter",
      "Married",
      "Memory Prison",
      "Missing",
      "Promise",
      "Proper",
      "Safe zone",
      "Serious",
      "Smoke"
    ],
    "story_lines": [
      {
        "en": "This Friday, a serious smoke alarm stops our noisy video feed and sends us out to the garden safe zone.",
        "bn": "এই শুক্রবার একটি গুরুতর ধোঁয়ার সংকেত আমাদের কোলাহলপূর্ণ ভিডিও প্রবাহ থামিয়ে দেয় এবং আমাদের বাগানের নিরাপদ এলাকায় পাঠিয়ে দেয়।",
        "used_words": [
          "Friday",
          "Serious",
          "Smoke",
          "Feed",
          "Safe zone"
        ]
      },
      {
        "en": "We make a proper decision to avoid any accident and promise never to click critical deep web links.",
        "bn": "আমরা যেকোনো দুর্ঘটনা এড়াতে একটি উপযুক্ত সিদ্ধান্ত নিই এবং কখনো গুরুত্বপূর্ণ গভীর ওয়েবের লিংকে ক্লিক না করার প্রতিশ্রুতি দিই।",
        "used_words": [
          "Proper",
          "Decision",
          "Accident",
          "Promise",
          "Critical",
          "Deep web"
        ]
      },
      {
        "en": "Currently, everything outside is in calm condition along the stone path leading behind our house.",
        "bn": "বর্তমানে আমাদের বাড়ির পেছনের পাথরের পথ বরাবর বাইরের সবকিছু শান্ত অবস্থায় আছে।",
        "used_words": [
          "Currently",
          "Condition",
          "Path"
        ]
      },
      {
        "en": "Beside a film camera box, my sister finds the missing married letter inside a funny Memory Prison.",
        "bn": "একটি ফিল্ম ক্যামেরার বাক্সের পাশে আমার বোন মজার স্মৃতি কারাগারের ভেতরে হারানো বিবাহিত চিঠিটি খুঁজে পায়।",
        "used_words": [
          "Film camera",
          "Missing",
          "Married",
          "Letter",
          "Memory Prison"
        ]
      },
      {
        "en": "Holding the final yellow page warmly, we laugh. The mystery ends happily.",
        "bn": "শেষ হলুদ পাতাটি উষ্ণভাবে ধরে আমরা হাসি। রহস্যটি আনন্দের সাথে শেষ হয়।",
        "used_words": [
          "Final"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"This Friday\", \"never to click\", \"currently\", ও \"an accident\" নিয়মগুলো একসাথে ব্যবহার করা হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "স্বরধ্বনির আগে: an",
          "en": "Avoid any accident; an old letter.",
          "bn": "যেকোনো দুর্ঘটনা এড়ানো।"
        },
        {
          "rule_bn": "কখনো না: never to",
          "en": "Promise never to click bad links.",
          "bn": "খারাপ লিংকে কখনো ক্লিক না করার প্রতিশ্রুতি।"
        },
        {
          "rule_bn": "বর্তমান অবস্থা: currently",
          "en": "Currently, everything is calm.",
          "bn": "বর্তমানে সবকিছু শান্ত।"
        },
        {
          "rule_bn": "জায়গা ও পথ: along / beside",
          "en": "Beside a film camera box.",
          "bn": "একটি ফিল্ম ক্যামেরার বাক্সের পাশে।"
        }
      ],
      "easy_tip_bn": "\"My brother is married\" → প্রশ্ন করতে বলো \"Is my brother married?\"!"
    },
    "conversions": [
      {
        "prompt_bn": "এটি একটি খুব গুরুত্বপূর্ণ সিদ্ধান্ত।",
        "expected_en": "This is a very critical decision.",
        "accepted_variants": [
          "This is a critical decision."
        ],
        "required_keywords": [
          "critical",
          "decision"
        ],
        "word_tiles": [
          "This",
          "is",
          "a",
          "very",
          "critical",
          "decision",
          "proper"
        ]
      },
      {
        "prompt_bn": "আমার একটি প্রিয় চিঠি হারিয়ে গেছে।",
        "expected_en": "One favorite letter of mine is missing.",
        "accepted_variants": [
          "My favorite letter is missing."
        ],
        "required_keywords": [
          "letter",
          "missing"
        ],
        "word_tiles": [
          "One",
          "favorite",
          "letter",
          "of",
          "mine",
          "is",
          "missing",
          "smoke"
        ]
      },
      {
        "prompt_bn": "আমার ভাই কি বিবাহিত?",
        "expected_en": "Is my brother married?",
        "accepted_variants": [
          "Is your brother married?"
        ],
        "required_keywords": [
          "brother",
          "married"
        ],
        "word_tiles": [
          "Is",
          "my",
          "brother",
          "married",
          "Friday",
          "final"
        ]
      },
      {
        "prompt_bn": "আমি একটি সৎ প্রতিশ্রুতি করছি।",
        "expected_en": "I am making an honest promise.",
        "accepted_variants": [
          "I make an honest promise."
        ],
        "required_keywords": [
          "promise"
        ],
        "word_tiles": [
          "I",
          "am",
          "making",
          "an",
          "honest",
          "promise",
          "accident"
        ]
      }
    ]
  },
  {
    "unit_id": "u052",
    "capstone_index": 0,
    "episode_title_en": "Unit 52 Story 1: Sunrise Walk and Nature Speech",
    "episode_title_bn": "ইউনিট ৫২ গল্প ১: সূর্যোদয়ের হাঁটা ও প্রকৃতির বক্তব্য",
    "target_words": [
      "Song",
      "Subject",
      "Track",
      "Traffic",
      "Attempt",
      "Enjoy",
      "Joke",
      "Performance",
      "Position",
      "Press",
      "Speech",
      "Test subject",
      "Usual",
      "Weather",
      "Winning",
      "Branch",
      "Nest",
      "Root",
      "Stream",
      "Sunrise"
    ],
    "story_lines": [
      {
        "en": "At cool sunrise, unlike our usual busy weather, we walk past a singing stream where one thick root holds a branch and cozy bird nest.",
        "bn": "ঠান্ডা সূর্যোদয়ের সময় আমাদের সাধারণ ব্যস্ত আবহাওয়ার বিপরীতে আমরা একটি বয়ে চলা ঝর্ণা ধারার পাশ দিয়ে হাঁটি যেখানে একটি মোটা শিকড় ডাল ও আরামদায়ক পাখির বাসা ধরে রাখে।",
        "used_words": [
          "Sunrise",
          "Usual",
          "Weather",
          "Stream",
          "Root",
          "Branch",
          "Nest"
        ]
      },
      {
        "en": "Riding through slow city traffic, Maya listens to a calm nature song and can track green trees for her favorite subject.",
        "bn": "ধীর শহরের যানজটে চলার সময় মায়া শান্ত প্রকৃতির গান শোনে এবং তার প্রিয় বিষয়ের জন্য সবুজ গাছের হিসাব রাখতে পারে।",
        "used_words": [
          "Traffic",
          "Song",
          "Track",
          "Subject"
        ]
      },
      {
        "en": "At school, her small bean plant is our science test subject, and we attempt a bright stage show.",
        "bn": "স্কুলে তার ছোট শিম গাছটি আমাদের বিজ্ঞানের পরীক্ষার বিষয়, এবং আমরা একটি উজ্জ্বল মঞ্চ পরিবেশনার চেষ্টা করি।",
        "used_words": [
          "Test subject",
          "Attempt"
        ]
      },
      {
        "en": "Each friend takes a neat position before I press play so everyone can enjoy our funny joke and green performance.",
        "bn": "আমি প্লে বোতামে চাপ দেওয়ার আগে প্রতিটি বন্ধু সুন্দর অবস্থান নেয় যাতে সবাই আমাদের মজার কৌতুক ও সবুজ অভিনয় উপভোগ করতে পারে।",
        "used_words": [
          "Position",
          "Press",
          "Enjoy",
          "Joke",
          "Performance"
        ]
      },
      {
        "en": "Finally, Nadia gives a winning speech about clean water, and the whole hall claps joyfully.",
        "bn": "শেষে নাদিয়া পরিষ্কার পানি নিয়ে একটি বিজয়ী বক্তব্য দেয় এবং পুরো হলটি আনন্দে হাততালি দেয়।",
        "used_words": [
          "Winning",
          "Speech"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"listen to\", নির্দেশ (Please press), আবহাওয়া ও বক্তব্য বলা, ও \"There is\" ব্যবহার একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "শোনা: listen to",
          "en": "Maya listens to a nature song.",
          "bn": "মায়া একটি প্রকৃতির গান শোনে।"
        },
        {
          "rule_bn": "বক্তব্য দেওয়া: give a speech",
          "en": "Nadia gives a winning speech.",
          "bn": "নাদিয়া একটি বিজয়ী বক্তব্য দেয়।"
        },
        {
          "rule_bn": "মালিকানা: her / our",
          "en": "For her favorite subject.",
          "bn": "তার প্রিয় বিষয়ের জন্য।"
        },
        {
          "rule_bn": "উদ্দেশ্য: so ... can",
          "en": "So everyone can enjoy our show.",
          "bn": "যাতে সবাই আমাদের অনুষ্ঠান উপভোগ করতে পারে।"
        }
      ],
      "easy_tip_bn": "\"give a speech\" (বক্তব্য দেওয়া) ও \"listen to\" — দুটিই কখনো ভুলবে না!"
    },
    "conversions": [
      {
        "prompt_bn": "সকালে রাস্তায় অনেক যানজট থাকে।",
        "expected_en": "There is heavy traffic on the road in the morning.",
        "accepted_variants": [
          "There is a lot of traffic on the road in the morning."
        ],
        "required_keywords": [
          "traffic",
          "road",
          "morning"
        ],
        "word_tiles": [
          "There",
          "is",
          "heavy",
          "traffic",
          "on",
          "the",
          "road",
          "in",
          "the",
          "morning",
          "song"
        ]
      },
      {
        "prompt_bn": "সে একটি নতুন গান শুনছে।",
        "expected_en": "She is listening to a new song.",
        "accepted_variants": [
          "He is listening to a new song."
        ],
        "required_keywords": [
          "listening",
          "song"
        ],
        "word_tiles": [
          "She",
          "is",
          "listening",
          "to",
          "a",
          "new",
          "song",
          "speech"
        ]
      },
      {
        "prompt_bn": "আজকের আবহাওয়া খুব সুন্দর।",
        "expected_en": "The weather is very nice today.",
        "accepted_variants": [
          "Today's weather is very nice."
        ],
        "required_keywords": [
          "weather",
          "today"
        ],
        "word_tiles": [
          "The",
          "weather",
          "is",
          "very",
          "nice",
          "today",
          "usual"
        ]
      },
      {
        "prompt_bn": "ডালের ওপরে একটি ছোট পাখির বাসা আছে।",
        "expected_en": "There is a small nest on the branch.",
        "accepted_variants": [
          "A small nest is on the branch."
        ],
        "required_keywords": [
          "nest",
          "branch"
        ],
        "word_tiles": [
          "There",
          "is",
          "a",
          "small",
          "nest",
          "on",
          "the",
          "branch",
          "root"
        ]
      }
    ]
  },
  {
    "unit_id": "u052",
    "capstone_index": 1,
    "episode_title_en": "Unit 52 Story 2: Winning Day by the Clear Stream",
    "episode_title_bn": "ইউনিট ৫২ গল্প ২: পরিষ্কার ঝর্ণা ধারায় বিজয়ী দিন",
    "target_words": [
      "Song",
      "Subject",
      "Track",
      "Traffic",
      "Attempt",
      "Enjoy",
      "Joke",
      "Performance",
      "Position",
      "Press",
      "Speech",
      "Test subject",
      "Usual",
      "Weather",
      "Winning",
      "Branch",
      "Nest",
      "Root",
      "Stream",
      "Sunrise"
    ],
    "story_lines": [
      {
        "en": "Before city traffic wakes, our class leaves early under bright sunrise weather to enjoy the clear forest stream.",
        "bn": "শহরের যানজট জাগার আগে পরিষ্কার বনের ঝর্ণা ধারা উপভোগ করতে আমাদের ক্লাস উজ্জ্বল সূর্যোদয়ের আবহাওয়ায় তাড়াতাড়ি বের হয়।",
        "used_words": [
          "Traffic",
          "Sunrise",
          "Weather",
          "Enjoy",
          "Stream"
        ]
      },
      {
        "en": "We sit in a usual circle near a strong tree root to track one safe bird nest high on a leafy branch.",
        "bn": "পাতাভরা ডালে একটি নিরাপদ পাখির বাসা খেয়াল করতে আমরা শক্ত গাছের শিকড়ের কাছে আমাদের সাধারণ গোল হয়ে বসি।",
        "used_words": [
          "Usual",
          "Root",
          "Track",
          "Nest",
          "Branch"
        ]
      },
      {
        "en": "A small moss leaf becomes our nature subject and test subject as we attempt clean sketch drawings.",
        "bn": "আমরা পরিষ্কার স্কেচ আঁকার চেষ্টা করতে গিয়ে একটি ছোট শ্যাওলা পাতা আমাদের প্রকৃতির বিষয় ও পরীক্ষার বিষয় হয়ে ওঠে।",
        "used_words": [
          "Subject",
          "Test subject",
          "Attempt"
        ]
      },
      {
        "en": "After lunch, I press record from a quiet position, and friends tell a funny joke and sing a happy song.",
        "bn": "দুপুরের খাবারের পর আমি একটি শান্ত জায়গা থেকে রেকর্ড চাপি, এবং বন্ধুরা মজার কৌতুক বলে ও খুশির গান গায়।",
        "used_words": [
          "Press",
          "Position",
          "Joke",
          "Song"
        ]
      },
      {
        "en": "Our warm outdoor performance ends with one short speech celebrating our winning green team.",
        "bn": "আমাদের বিজয়ী সবুজ দলকে উদযাপন করা একটি ছোট বক্তব্য দিয়ে আমাদের উষ্ণ বাইরের অনুষ্ঠানটি শেষ হয়।",
        "used_words": [
          "Performance",
          "Speech",
          "Winning"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "সময়ের আগে \"under / after\", \"There is\" অবস্থান, এবং \"always tells / gives\" অভ্যাসগুলো জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "উপভোগ করা: to enjoy",
          "en": "Leaves early to enjoy the stream.",
          "bn": "ঝর্ণা ধারা উপভোগ করতে তাড়াতাড়ি বের হয়।"
        },
        {
          "rule_bn": "কৌতুক বলা: tell a joke",
          "en": "Friends tell a funny joke.",
          "bn": "বন্ধুরা একটি মজার কৌতুক বলে।"
        },
        {
          "rule_bn": "কীভাবে শেষ হলো: with",
          "en": "Ends with one short speech.",
          "bn": "একটি ছোট বক্তব্য দিয়ে শেষ হয়।"
        },
        {
          "rule_bn": "অবস্থান: high on a branch",
          "en": "High on a leafy branch.",
          "bn": "পাতাভরা ডালের অনেক ওপরে।"
        }
      ],
      "easy_tip_bn": "\"tell a joke\" (কৌতুক বলা) এবং \"sing a song\" (গান গাওয়া) — চমৎকার দুটি জোড়া!"
    },
    "conversions": [
      {
        "prompt_bn": "দয়া করে সবুজ বোতামটি চাপো।",
        "expected_en": "Please press the green button.",
        "accepted_variants": [
          "Press the green button."
        ],
        "required_keywords": [
          "press",
          "button"
        ],
        "word_tiles": [
          "Please",
          "press",
          "the",
          "green",
          "button",
          "position",
          "track"
        ]
      },
      {
        "prompt_bn": "সে একটি সংক্ষিপ্ত বক্তব্য দিচ্ছে।",
        "expected_en": "She is giving a short speech.",
        "accepted_variants": [
          "He is giving a short speech."
        ],
        "required_keywords": [
          "giving",
          "speech"
        ],
        "word_tiles": [
          "She",
          "is",
          "giving",
          "a",
          "short",
          "speech",
          "attempt"
        ]
      },
      {
        "prompt_bn": "আমরা সূর্যোদয়ের সময় ঝর্ণা ধারায় হাঁটি।",
        "expected_en": "We walk by the stream at sunrise.",
        "accepted_variants": [
          "We walk near the stream at sunrise."
        ],
        "required_keywords": [
          "stream",
          "sunrise"
        ],
        "word_tiles": [
          "We",
          "walk",
          "by",
          "the",
          "stream",
          "at",
          "sunrise",
          "branch"
        ]
      },
      {
        "prompt_bn": "গাছের শিকড়টি খুব শক্ত।",
        "expected_en": "The root of the tree is very strong.",
        "accepted_variants": [
          "The tree root is very strong."
        ],
        "required_keywords": [
          "root",
          "strong"
        ],
        "word_tiles": [
          "The",
          "root",
          "of",
          "the",
          "tree",
          "is",
          "very",
          "strong",
          "nest"
        ]
      }
    ]
  },
  {
    "unit_id": "u053",
    "capstone_index": 0,
    "episode_title_en": "Unit 53 Story 1: Active Mornings and Smart Plans",
    "episode_title_bn": "ইউনিট ৫৩ গল্প ১: সক্রিয় সকাল ও বুদ্ধিমান পরিকল্পনা",
    "target_words": [
      "Puddle",
      "Active",
      "Classic",
      "Clearly",
      "Determined",
      "Electric",
      "Final year",
      "Plan",
      "Royal",
      "Treat",
      "War zone",
      "Call back",
      "Hold on",
      "Pick up",
      "Hop",
      "Jog",
      "Yawn",
      "Budget",
      "Claim",
      "Crazy"
    ],
    "story_lines": [
      {
        "en": "Even in her final year, Dina stays active, suppresses a sleepy yawn, and goes for an early jog past a shiny puddle.",
        "bn": "শেষ বর্ষেও দিনা সক্রিয় থাকে, ঘুমন্ত হাই থামিয়ে একটি চকচকে ডোবার পাশ দিয়ে সকালের জগিংয়ে বের হয়।",
        "used_words": [
          "Final year",
          "Active",
          "Yawn",
          "Jog",
          "Puddle"
        ]
      },
      {
        "en": "Friends claim waking early sounds crazy, yet her determined mind thinks clearly and reads one classic book under an electric lamp.",
        "bn": "বন্ধুরা দাবি করে ভোরে ওঠা পাগলামি, তবুও তার দৃঢ়সঙ্কল্প মন স্পষ্টভাবে ভাবে এবং বৈদ্যুতিক বাতির নিচে একটি ক্লাসিক বই পড়ে।",
        "used_words": [
          "Claim",
          "Crazy",
          "Determined",
          "Clearly",
          "Classic",
          "Electric"
        ]
      },
      {
        "en": "At home, the toy floor looks like a noisy war zone, and her nephew can hop across soft rugs.",
        "bn": "বাসায় খেলনার মেঝে একটি কোলাহলপূর্ণ যুদ্ধক্ষেত্রের মতো দেখায়, এবং তার ভাইপো নরম মাদুরের ওপর দিয়ে লাফাতে পারে।",
        "used_words": [
          "War zone",
          "Hop"
        ]
      },
      {
        "en": "When her phone rings, she says “Hold on!” to pick up loose blocks and can call back soon.",
        "bn": "ফোন বাজলে সে ছড়ানো ব্লক তোলার জন্য \"একটু দাঁড়াও!\" বলে এবং শীঘ্রই আবার কল করতে পারে।",
        "used_words": [
          "Hold on",
          "Pick up",
          "Call back"
        ]
      },
      {
        "en": "With a smart budget and simple plan, she saves for a royal evening tea treat for her family.",
        "bn": "বুদ্ধিমান বাজেট ও সহজ পরিকল্পনা নিয়ে সে পরিবারের জন্য একটি রাজকীয় সন্ধ্যার চায়ের ট্রিটের টাকা জমায়।",
        "used_words": [
          "Budget",
          "Plan",
          "Royal",
          "Treat"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"clearly\" এর মতো ক্রিয়া বিশেষণ, \"in her final year\", ফ্রেজাল ভার্ব (hold on / pick up / call back) ও প্রশ্ন নিয়ম সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "কীভাবে কাজ হয়: clearly",
          "en": "Her mind thinks clearly.",
          "bn": "তার মন স্পষ্টভাবে চিন্তা করে।"
        },
        {
          "rule_bn": "দুটি শব্দের ক্রিয়া",
          "en": "Hold on, pick up, and call back.",
          "bn": "অপেক্ষা করো, তোলো, ও আবার কল করো।"
        },
        {
          "rule_bn": "বর্ষ বলা: in her final year",
          "en": "Even in her final year.",
          "bn": "এমনকি তার শেষ বর্ষেও।"
        },
        {
          "rule_bn": "স্বরধ্বনির আগে: an",
          "en": "Under an electric lamp.",
          "bn": "একটি বৈদ্যুতিক বাতির নিচে।"
        }
      ],
      "easy_tip_bn": "\"hold on\" = একটু দাঁড়াও, \"pick up\" = তুলে নাও, \"call back\" = পরে আবার কল করো!"
    },
    "conversions": [
      {
        "prompt_bn": "দয়া করে স্পষ্টভাবে কথা বলো।",
        "expected_en": "Please speak clearly.",
        "accepted_variants": [
          "Speak clearly please."
        ],
        "required_keywords": [
          "speak",
          "clearly"
        ],
        "word_tiles": [
          "Please",
          "speak",
          "clearly",
          "active",
          "puddle"
        ]
      },
      {
        "prompt_bn": "সে কি তার শেষ বর্ষে আছে?",
        "expected_en": "Is she in her final year?",
        "accepted_variants": [
          "Is he in his final year?"
        ],
        "required_keywords": [
          "final year"
        ],
        "word_tiles": [
          "Is",
          "she",
          "in",
          "her",
          "final",
          "year",
          "plan"
        ]
      },
      {
        "prompt_bn": "দয়া করে একটু অপেক্ষা করো, আমি আসছি।",
        "expected_en": "Please hold on, I am coming.",
        "accepted_variants": [
          "Hold on, I am coming."
        ],
        "required_keywords": [
          "hold on",
          "coming"
        ],
        "word_tiles": [
          "Please",
          "hold",
          "on",
          "I",
          "am",
          "coming",
          "hop"
        ]
      },
      {
        "prompt_bn": "আমি প্রতিদিন সকালে পার্কে জগিং করি।",
        "expected_en": "I jog in the park every morning.",
        "accepted_variants": [
          "Every morning I jog in the park."
        ],
        "required_keywords": [
          "jog",
          "park",
          "morning"
        ],
        "word_tiles": [
          "I",
          "jog",
          "in",
          "the",
          "park",
          "every",
          "morning",
          "yawn"
        ]
      }
    ]
  },
  {
    "unit_id": "u053",
    "capstone_index": 1,
    "episode_title_en": "Unit 53 Story 2: Call Back After My Morning Jog",
    "episode_title_bn": "ইউনিট ৫৩ গল্প ২: সকালের জগিংয়ের পর আবার কল",
    "target_words": [
      "Puddle",
      "Active",
      "Classic",
      "Clearly",
      "Determined",
      "Electric",
      "Final year",
      "Plan",
      "Royal",
      "Treat",
      "War zone",
      "Call back",
      "Hold on",
      "Pick up",
      "Hop",
      "Jog",
      "Yawn",
      "Budget",
      "Claim",
      "Crazy"
    ],
    "story_lines": [
      {
        "en": "Before breakfast, Grandpa follows a classic active plan, and I hop beside each rain puddle on our jog.",
        "bn": "সকালের নাশতার আগে দাদু একটি ক্লাসিক সক্রিয় পরিকল্পনা অনুসরণ করেন, এবং আমি দৌড়ানোর সময় প্রতিটি গর্তের পাশে লাফাই।",
        "used_words": [
          "Classic",
          "Active",
          "Plan",
          "Hop",
          "Puddle",
          "Jog"
        ]
      },
      {
        "en": "After one big yawn, I see clearly why his determined focus beats crazy last-minute rush.",
        "bn": "একটি বড় হাই তোলার পর আমি স্পষ্টভাবে বুঝতে পারি কেন তার দৃঢ়সঙ্কল্প মনোযোগ শেষ মুহূর্তের পাগলাটে তাড়াহুড়োর চেয়ে ভালো।",
        "used_words": [
          "Yawn",
          "Clearly",
          "Determined",
          "Crazy"
        ]
      },
      {
        "en": "Inside our messy desk war zone, we pick up pens under an electric lamp to check our final year study budget.",
        "bn": "আমাদের এলোমেলো ডেস্কের যুদ্ধক্ষেত্রের ভেতর শেষ বর্ষের পড়ার বাজেট দেখতে আমরা বৈদ্যুতিক বাতির নিচে কলমগুলো তুলে নিই।",
        "used_words": [
          "War zone",
          "Pick up",
          "Electric",
          "Final year",
          "Budget"
        ]
      },
      {
        "en": "When my aunt calls, I say “Hold on!” and can call back right after our math check.",
        "bn": "আমার খালা কল করলে আমি \"একটু দাঁড়াও!\" বলি এবং গণিত যাচাইয়ের ঠিক পরেই আবার কল করতে পারি।",
        "used_words": [
          "Hold on",
          "Call back"
        ]
      },
      {
        "en": "Friends sometimes claim saving is boring, yet a royal home treat feels extra sweet once exams finish.",
        "bn": "বন্ধুরা কখনো দাবি করে সঞ্চয় একঘেয়ে, তবুও পরীক্ষা শেষে রাজকীয় ঘরোয়া খাবার দারুণ মিষ্টি লাগে।",
        "used_words": [
          "Claim",
          "Royal",
          "Treat"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রতিদিনের কাজ, \"an electric\", \"pick up / call back\", ও \"Are you yawning?\" নিয়মগুলো জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "উদ্দেশ্য: to check",
          "en": "Pick up pens to check our budget.",
          "bn": "আমাদের বাজেট দেখতে কলম তুলে নিই।"
        },
        {
          "rule_bn": "স্পষ্ট কাজ: clearly",
          "en": "I see clearly why focus works.",
          "bn": "মনোযোগ কেন কাজ করে আমি স্পষ্টভাবে দেখি।"
        },
        {
          "rule_bn": "ভদ্র অপেক্ষা: Hold on",
          "en": "I say Hold on and call back.",
          "bn": "আমি একটু দাঁড়াতে বলে আবার কল করি।"
        },
        {
          "rule_bn": "স্বরধ্বনির আগে: an",
          "en": "Under an electric lamp.",
          "bn": "একটি বৈদ্যুতিক বাতির নিচে।"
        }
      ],
      "easy_tip_bn": "\"budget\" = খরচ-জমার হিসাব, \"treat\" = আনন্দের খাবারের আয়োজন!"
    },
    "conversions": [
      {
        "prompt_bn": "সে খুব সক্রিয় ও দৃঢ়সঙ্কল্প।",
        "expected_en": "He is very active and determined.",
        "accepted_variants": [
          "She is very active and determined."
        ],
        "required_keywords": [
          "active",
          "determined"
        ],
        "word_tiles": [
          "He",
          "is",
          "very",
          "active",
          "and",
          "determined",
          "classic"
        ]
      },
      {
        "prompt_bn": "আমি পরে তোমাকে আবার ফোন করতে পারি।",
        "expected_en": "I can call back later.",
        "accepted_variants": [
          "I can call you back later."
        ],
        "required_keywords": [
          "can",
          "call back"
        ],
        "word_tiles": [
          "I",
          "can",
          "call",
          "back",
          "later",
          "pick",
          "up"
        ]
      },
      {
        "prompt_bn": "আমাদের এই মাসে একটি ছোট বাজেট আছে।",
        "expected_en": "We have a small budget this month.",
        "accepted_variants": [
          "We have a small budget."
        ],
        "required_keywords": [
          "budget",
          "month"
        ],
        "word_tiles": [
          "We",
          "have",
          "a",
          "small",
          "budget",
          "this",
          "month",
          "treat"
        ]
      },
      {
        "prompt_bn": "তুমি কি এখন ক্লাসে হাই তুলছ?",
        "expected_en": "Are you yawning in class now?",
        "accepted_variants": [
          "Do you yawn in class?"
        ],
        "required_keywords": [
          "class"
        ],
        "word_tiles": [
          "Are",
          "you",
          "yawning",
          "in",
          "class",
          "now",
          "jog"
        ]
      }
    ]
  },
  {
    "unit_id": "u054",
    "capstone_index": 0,
    "episode_title_en": "Unit 54 Story 1: Solo Trip Across an Island Map",
    "episode_title_bn": "ইউনিট ৫৪ গল্প ১: দ্বীপের মানচিত্রে একক ভ্রমণ",
    "target_words": [
      "Debate",
      "Review",
      "Study table",
      "Terms",
      "Weekend",
      "Zone",
      "Historical",
      "Island",
      "Network",
      "Salt flat",
      "Solo trip",
      "Target",
      "Above",
      "Below",
      "East",
      "North",
      "South",
      "Straight",
      "West",
      "Handsome"
    ],
    "story_lines": [
      {
        "en": "Before the weekend, Sajid sits at his study table to review debate terms and plan a calm solo trip target.",
        "bn": "সপ্তাহান্তের আগে সাজিদ তার পড়ার টেবিলে বসে বিতর্কের শর্তাবলি পর্যালোচনা করে এবং একটি শান্ত একক ভ্রমণের লক্ষ্য ঠিক করে।",
        "used_words": [
          "Weekend",
          "Study table",
          "Review",
          "Debate",
          "Terms",
          "Solo trip",
          "Target"
        ]
      },
      {
        "en": "His map shows a historical island zone with a bright white salt flat where the mobile network is weak.",
        "bn": "তার মানচিত্রে একটি ঐতিহাসিক দ্বীপ এলাকা ও উজ্জ্বল সাদা লবণের সমতল ভূমি দেখানো আছে যেখানে মোবাইল সিগন্যাল দুর্বল।",
        "used_words": [
          "Historical",
          "Island",
          "Zone",
          "Salt flat",
          "Network"
        ]
      },
      {
        "en": "Early in the morning, clouds drift above the hill, and a cool river shines far below near the east sunrise.",
        "bn": "ভোরে পাহাড়ের ওপরে মেঘ ভাসে, এবং পূর্বের সূর্যোদয়ের কাছে নিচে একটি ঠান্ডা নদী ঝলমল করে।",
        "used_words": [
          "Above",
          "Below",
          "East"
        ]
      },
      {
        "en": "A handsome stone sign at the gate tells visitors to go straight between the north lake and the south field.",
        "bn": "গেটের কাছে একটি চমৎকার পাথরের সাইন দর্শনার্থীদের উত্তর দিকের হ্রদ ও দক্ষিণ দিকের মাঠের মাঝখান দিয়ে সোজা যেতে বলে।",
        "used_words": [
          "Handsome",
          "Straight",
          "North",
          "South"
        ]
      },
      {
        "en": "By dusk, orange light fades softly in the west, ending his happy map journey right on time.",
        "bn": "সন্ধ্যার মধ্যে পশ্চিম দিকে কমলা আলো নরমভাবে মিলিয়ে যায়, ঠিক সময়েই তার আনন্দের মানচিত্র ভ্রমণ শেষ হয়।",
        "used_words": [
          "West"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "বহুবচনে \"are\", \"has / is\" বর্ণনা, দিকের আগে \"in the east / west\", ও \"Go straight\" একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "দিক বলা: in the east / west",
          "en": "Light fades softly in the west.",
          "bn": "পশ্চিম দিকে আলো নরমভাবে মিলিয়ে যায়।"
        },
        {
          "rule_bn": "অবস্থান: above / below",
          "en": "Clouds above; river below.",
          "bn": "ওপরে মেঘ; নিচে নদী।"
        },
        {
          "rule_bn": "রাস্তা দেখানো: go straight",
          "en": "Tells visitors to go straight.",
          "bn": "দর্শনার্থীদের সোজা যেতে বলে।"
        },
        {
          "rule_bn": "জায়গার গুণ: has / is",
          "en": "The mobile network is weak.",
          "bn": "মোবাইল সিগন্যাল দুর্বল।"
        }
      ],
      "easy_tip_bn": "\"above\" = ওপরে, \"below\" = নিচে, \"straight\" = সোজা!"
    },
    "conversions": [
      {
        "prompt_bn": "আমার বইগুলো পড়ার টেবিলের ওপর আছে।",
        "expected_en": "My books are on the study table.",
        "accepted_variants": [
          "The books are on the study table."
        ],
        "required_keywords": [
          "books",
          "study table"
        ],
        "word_tiles": [
          "My",
          "books",
          "are",
          "on",
          "the",
          "study",
          "table",
          "debate"
        ]
      },
      {
        "prompt_bn": "সূর্য পূর্ব দিকে ওঠে।",
        "expected_en": "The sun rises in the east.",
        "accepted_variants": [
          "Sun rises in the east."
        ],
        "required_keywords": [
          "sun",
          "rises",
          "east"
        ],
        "word_tiles": [
          "The",
          "sun",
          "rises",
          "in",
          "the",
          "east",
          "west",
          "above"
        ]
      },
      {
        "prompt_bn": "স্কুলটি উত্তর দিকে সোজা যাও।",
        "expected_en": "Go straight north to the school.",
        "accepted_variants": [
          "Go straight to the north."
        ],
        "required_keywords": [
          "straight",
          "north"
        ],
        "word_tiles": [
          "Go",
          "straight",
          "north",
          "to",
          "the",
          "school",
          "south"
        ]
      },
      {
        "prompt_bn": "এই দ্বীপে একটি ঐতিহাসিক জায়গা আছে।",
        "expected_en": "This island has a historical place.",
        "accepted_variants": [
          "There is a historical place on this island."
        ],
        "required_keywords": [
          "island",
          "historical"
        ],
        "word_tiles": [
          "This",
          "island",
          "has",
          "a",
          "historical",
          "place",
          "zone"
        ]
      }
    ]
  },
  {
    "unit_id": "u054",
    "capstone_index": 1,
    "episode_title_en": "Unit 54 Story 2: Finding Every Direction Before Sunset",
    "episode_title_bn": "ইউনিট ৫৪ গল্প ২: সূর্যাস্তের আগে প্রতিটি দিক চেনা",
    "target_words": [
      "Debate",
      "Review",
      "Study table",
      "Terms",
      "Weekend",
      "Zone",
      "Historical",
      "Island",
      "Network",
      "Salt flat",
      "Solo trip",
      "Target",
      "Above",
      "Below",
      "East",
      "North",
      "South",
      "Straight",
      "West",
      "Handsome"
    ],
    "story_lines": [
      {
        "en": "This weekend, our study table holds map cards as we review simple terms for our school geography debate.",
        "bn": "এই সপ্তাহান্তে স্কুলের ভূগোল বিতর্কের সহজ শর্তগুলো ঝালাই করতে আমাদের পড়ার টেবিলে মানচিত্রের কার্ড রাখা আছে।",
        "used_words": [
          "Weekend",
          "Study table",
          "Review",
          "Terms",
          "Debate"
        ]
      },
      {
        "en": "One lesson describes a solo trip to a quiet island with a wide salt flat inside a historical zone.",
        "bn": "একটি পাঠে ঐতিহাসিক এলাকার ভেতর প্রশস্ত লবণের সমতলসহ একটি শান্ত দ্বীপে একক ভ্রমণের বর্ণনা আছে।",
        "used_words": [
          "Solo trip",
          "Island",
          "Salt flat",
          "Historical",
          "Zone"
        ]
      },
      {
        "en": "Without strong phone network, travelers check the target path straight ahead between north hills and south farms.",
        "bn": "শক্ত ফোন সিগন্যাল ছাড়া ভ্রমণকারীরা উত্তরের পাহাড় ও দক্ষিণের খামারের মাঝখান দিয়ে সোজা সামনের লক্ষ্যের পথ দেখেন।",
        "used_words": [
          "Network",
          "Target",
          "Straight",
          "North",
          "South"
        ]
      },
      {
        "en": "Above them fly white sea birds, and boats glide slowly below near the bright east shore.",
        "bn": "তাদের ওপরে সাদা সামুদ্রিক পাখি ওড়ে, এবং উজ্জ্বল পূর্ব তীরের কাছে নিচে নৌকাগুলো ধীরে ভেসে চলে।",
        "used_words": [
          "Above",
          "Below",
          "East"
        ]
      },
      {
        "en": "Beside a handsome old bench, they watch the warm sunset sink peacefully in the west.",
        "bn": "একটি চমৎকার পুরোনো বেঞ্চের পাশে বসে তারা পশ্চিম দিকে উষ্ণ সূর্যাস্তকে শান্তিতে ডুবতে দেখে।",
        "used_words": [
          "Handsome",
          "West"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "চার দিক (north, south, east, west), অবস্থান (above / below), ও বহুবচন ক্রিয়া একসাথে দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "দিকের নাম: in the west",
          "en": "Sink peacefully in the west.",
          "bn": "পশ্চিম দিকে শান্তিতে ডোবে।"
        },
        {
          "rule_bn": "কোনো কিছু ছাড়া: Without",
          "en": "Without strong phone network.",
          "bn": "শক্ত ফোন সিগন্যাল ছাড়া।"
        },
        {
          "rule_bn": "বহুবচন: boats glide",
          "en": "Boats glide slowly below.",
          "bn": "নিচে নৌকাগুলো ধীরে ভেসে চলে।"
        },
        {
          "rule_bn": "কাজের উদ্দেশ্য: as we review",
          "en": "As we review simple terms.",
          "bn": "যখন আমরা সহজ শর্তাবলি ঝালাই করি।"
        }
      ],
      "easy_tip_bn": "\"north / south / east / west\" — চার দিকই ছোট হাতের অক্ষরে লেখা যায়, আর আগে \"in the\" বসে!"
    },
    "conversions": [
      {
        "prompt_bn": "মেঘগুলো পাহাড়ের ওপরে আছে।",
        "expected_en": "The clouds are above the hill.",
        "accepted_variants": [
          "Clouds are above the hill."
        ],
        "required_keywords": [
          "clouds",
          "above",
          "hill"
        ],
        "word_tiles": [
          "The",
          "clouds",
          "are",
          "above",
          "the",
          "hill",
          "below"
        ]
      },
      {
        "prompt_bn": "নদীটি সেতুর নিচে বয়ে যায়।",
        "expected_en": "The river flows below the bridge.",
        "accepted_variants": [
          "A river flows below the bridge."
        ],
        "required_keywords": [
          "river",
          "below",
          "bridge"
        ],
        "word_tiles": [
          "The",
          "river",
          "flows",
          "below",
          "the",
          "bridge",
          "east"
        ]
      },
      {
        "prompt_bn": "সূর্য পশ্চিম দিকে অস্ত যায়।",
        "expected_en": "The sun sets in the west.",
        "accepted_variants": [
          "Sun sets in the west."
        ],
        "required_keywords": [
          "sun",
          "west"
        ],
        "word_tiles": [
          "The",
          "sun",
          "sets",
          "in",
          "the",
          "west",
          "north"
        ]
      },
      {
        "prompt_bn": "আমরা সপ্তাহান্তে আমাদের পাঠ পর্যালোচনা করি।",
        "expected_en": "We review our lessons on the weekend.",
        "accepted_variants": [
          "We review our lessons at the weekend."
        ],
        "required_keywords": [
          "review",
          "weekend"
        ],
        "word_tiles": [
          "We",
          "review",
          "our",
          "lessons",
          "on",
          "the",
          "weekend",
          "target"
        ]
      }
    ]
  },
  {
    "unit_id": "u055",
    "capstone_index": 0,
    "episode_title_en": "Unit 55 Story 1: A Pleasant Forest Date and Kind Choice",
    "episode_title_bn": "ইউনিট ৫৫ গল্প ১: মনোরম বন ভ্রমণ ও সদয় পছন্দ",
    "target_words": [
      "Pleasant",
      "Shiny",
      "Quite",
      "5-star review",
      "Audience",
      "Feelings",
      "Google",
      "Post",
      "Reply",
      "Seen",
      "Switch seat",
      "Trouble",
      "Choice",
      "Chosen",
      "Coffee cup",
      "Crowd",
      "Date",
      "Favorite",
      "Follow",
      "Forest"
    ],
    "story_lines": [
      {
        "en": "On our favorite Saturday date, we leave the noisy crowd behind to follow a peaceful trail inside the forest.",
        "bn": "আমাদের প্রিয় শনিবারের তারিখে আমরা কোলাহলপূর্ণ ভিড় পেছনে ফেলে বনের ভেতরের একটি শান্ত পথ অনুসরণ করি।",
        "used_words": [
          "Favorite",
          "Date",
          "Crowd",
          "Follow",
          "Forest"
        ]
      },
      {
        "en": "The air feels quite pleasant, and later a shiny cafe welcomes a warm audience after a small town show.",
        "bn": "বাতাসটা বেশ মনোরম লাগে, এবং পরে একটি চকচকে ক্যাফে ছোট শহরের অনুষ্ঠানের পর উষ্ণ শ্রোতাদের স্বাগত জানায়।",
        "used_words": [
          "Quite",
          "Pleasant",
          "Shiny",
          "Audience"
        ]
      },
      {
        "en": "Beside my coffee cup, I gladly switch seat for a polite lady. Kindness is zero trouble and my chosen choice.",
        "bn": "কফি কাপের পাশে আমি আনন্দের সাথে একজন ভদ্র নারীর জন্য আসন বদলাই। দয়া কোনো ঝামেলা নয় এবং আমার নির্বাচিত পছন্দ।",
        "used_words": [
          "Coffee cup",
          "Switch seat",
          "Trouble",
          "Chosen",
          "Choice"
        ]
      },
      {
        "en": "My friend checks one quick post, uses Google for a new word, and respects everyone’s feelings with a kind reply.",
        "bn": "আমার বন্ধু একটি দ্রুত পোস্ট দেখে, নতুন শব্দের জন্য গুগল ব্যবহার করে এবং একটি সদয় উত্তরের সাথে সবার অনুভূতিকে সম্মান করে।",
        "used_words": [
          "Post",
          "Google",
          "Feelings",
          "Reply"
        ]
      },
      {
        "en": "Sometimes a message shows seen for a minute, yet our happy group leaves a kind 5-star review together.",
        "bn": "কখনো একটি মেসেজ এক মিনিট \"সিন\" দেখায়, তবুও আমাদের খুশি দল একসাথে সদয় ৫-স্টার রিভিউ দেয়।",
        "used_words": [
          "Seen",
          "5-star review"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"quite pleasant\", \"always / can\", ভদ্র অনুরোধ (Can you ... with me?), ও তারিখ জিজ্ঞাসা একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "গুণের জোর: quite",
          "en": "The air feels quite pleasant.",
          "bn": "বাতাসটা বেশ মনোরম লাগে।"
        },
        {
          "rule_bn": "মালিকানা: our / my / 's",
          "en": "Respects everyone's feelings.",
          "bn": "সবার অনুভূতিকে সম্মান করে।"
        },
        {
          "rule_bn": "দিয়ে বা সাথে: with",
          "en": "Switch seat with me.",
          "bn": "আমার সাথে সিট বদলাও।"
        },
        {
          "rule_bn": "অভ্যাস ও ফলাফল",
          "en": "Our group leaves a 5-star review.",
          "bn": "আমাদের দল একটি ৫ তারকার রিভিউ দেয়।"
        }
      ],
      "easy_tip_bn": "\"quite pleasant\" = বেশ মনোরম, \"zero trouble\" = একদমই ঝামেলা নয়!"
    },
    "conversions": [
      {
        "prompt_bn": "আজকের সন্ধ্যাটি বেশ মনোরম।",
        "expected_en": "This evening is quite pleasant.",
        "accepted_variants": [
          "Tonight is quite pleasant."
        ],
        "required_keywords": [
          "quite",
          "pleasant"
        ],
        "word_tiles": [
          "This",
          "evening",
          "is",
          "quite",
          "pleasant",
          "shiny",
          "crowd"
        ]
      },
      {
        "prompt_bn": "তুমি কি আমার সাথে সিট বদলাতে পারো?",
        "expected_en": "Can you switch seat with me?",
        "accepted_variants": [
          "Can we switch seat?"
        ],
        "required_keywords": [
          "can",
          "switch seat"
        ],
        "word_tiles": [
          "Can",
          "you",
          "switch",
          "seat",
          "with",
          "me",
          "date"
        ]
      },
      {
        "prompt_bn": "আজকের তারিখ কত?",
        "expected_en": "What is the date today?",
        "accepted_variants": [
          "What is today's date?"
        ],
        "required_keywords": [
          "date",
          "today"
        ],
        "word_tiles": [
          "What",
          "is",
          "the",
          "date",
          "today",
          "forest",
          "choice"
        ]
      },
      {
        "prompt_bn": "আমি একটি ৫ তারকার রিভিউ দিচ্ছি।",
        "expected_en": "I am giving a 5-star review.",
        "accepted_variants": [
          "I give a 5-star review."
        ],
        "required_keywords": [
          "5-star review"
        ],
        "word_tiles": [
          "I",
          "am",
          "giving",
          "a",
          "5-star",
          "review",
          "reply"
        ]
      }
    ]
  },
  {
    "unit_id": "u055",
    "capstone_index": 1,
    "episode_title_en": "Unit 55 Story 2: Kind Reply After a Forest Walk",
    "episode_title_bn": "ইউনিট ৫৫ গল্প ২: বনে হাঁটার পর সদয় উত্তর",
    "target_words": [
      "Pleasant",
      "Shiny",
      "Quite",
      "5-star review",
      "Audience",
      "Feelings",
      "Google",
      "Post",
      "Reply",
      "Seen",
      "Switch seat",
      "Trouble",
      "Choice",
      "Chosen",
      "Coffee cup",
      "Crowd",
      "Date",
      "Favorite",
      "Follow",
      "Forest"
    ],
    "story_lines": [
      {
        "en": "Inside the shiny theater, the joyful audience shares a warm 5-star review about the pleasant music.",
        "bn": "চকচকে থিয়েটারের ভেতরে আনন্দিত দর্শকরা মনোরম গান নিয়ে একটি উষ্ণ ৫-স্টার রিভিউ ভাগ করে।",
        "used_words": [
          "Shiny",
          "Audience",
          "5-star review",
          "Pleasant"
        ]
      },
      {
        "en": "Lina pours tea beside her coffee cup, checks one quiet date on her phone, and avoids the busy evening crowd.",
        "bn": "লিনা তার কফির কাপের পাশে চা ঢালে, ফোনে একটি শান্ত তারিখ দেখে নেয় এবং সন্ধ্যার ব্যস্ত ভিড় এড়িয়ে চলে।",
        "used_words": [
          "Coffee cup",
          "Date",
          "Crowd"
        ]
      },
      {
        "en": "She reads a kind post, uses Google when unsure, and sends a thoughtful reply that honors real feelings, not seen silence.",
        "bn": "সে একটি সদয় পোস্ট পড়ে, অনিশ্চিত হলে গুগল ব্যবহার করে এবং সিন নীরবতা নয়, বাস্তব অনুভূতিকে সম্মান করা একটি চিন্তাশীল উত্তর পাঠায়।",
        "used_words": [
          "Post",
          "Google",
          "Reply",
          "Feelings",
          "Seen"
        ]
      },
      {
        "en": "On the bus, she gives a switch seat without any trouble. Kindness is always her favorite choice.",
        "bn": "বাসে সে কোনো ঝামেলা ছাড়াই আসন বদল করে দেয়। দয়া সবসময় তার প্রিয় পছন্দ।",
        "used_words": [
          "Switch seat",
          "Trouble",
          "Favorite",
          "Choice"
        ]
      },
      {
        "en": "Soon she walks to follow the quite peaceful path inside her chosen green forest.",
        "bn": "শীঘ্রই সে তার বেছে নেওয়া সবুজ বনের ভেতরে বেশ শান্ত পথটি অনুসরণ করে হাঁটে।",
        "used_words": [
          "Follow",
          "Quite",
          "Chosen",
          "Forest"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রতিদিনের দয়ালু অভ্যাস, \"always her favorite\", ও \"Can you / I can\" গঠন এখানে স্পষ্টভাবে দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "নিয়মিত কাজ: -s",
          "en": "Lina reads and sends a reply.",
          "bn": "লিনা পড়ে ও একটি উত্তর পাঠায়।"
        },
        {
          "rule_bn": "সবসময়ের পছন্দ: always",
          "en": "Kindness is always her choice.",
          "bn": "দয়া সবসময় তার পছন্দ।"
        },
        {
          "rule_bn": "অতিরিক্ত ঝামেলা নেই",
          "en": "Without any trouble.",
          "bn": "কোনো ঝামেলা ছাড়াই।"
        },
        {
          "rule_bn": "বেশ শান্ত: quite",
          "en": "The quite peaceful path.",
          "bn": "বেশ শান্ত পথটি।"
        }
      ],
      "easy_tip_bn": "\"What is the date today?\" — আজকের তারিখ জিজ্ঞাসা করতে প্রতিদিন ব্যবহার করো!"
    },
    "conversions": [
      {
        "prompt_bn": "সে সবসময় আমার মেসেজের দ্রুত উত্তর দেয়।",
        "expected_en": "She always sends a quick reply.",
        "accepted_variants": [
          "He always sends a quick reply."
        ],
        "required_keywords": [
          "always",
          "reply"
        ],
        "word_tiles": [
          "She",
          "always",
          "sends",
          "a",
          "quick",
          "reply",
          "seen"
        ]
      },
      {
        "prompt_bn": "আমি গুগলে এই শব্দটি খুঁজতে পারি।",
        "expected_en": "I can Google this word.",
        "accepted_variants": [
          "I can Google that word."
        ],
        "required_keywords": [
          "can",
          "google",
          "word"
        ],
        "word_tiles": [
          "I",
          "can",
          "Google",
          "this",
          "word",
          "post",
          "coffee"
        ]
      },
      {
        "prompt_bn": "এই বনটি আমার প্রিয় জায়গা।",
        "expected_en": "This forest is my favorite place.",
        "accepted_variants": [
          "That forest is my favorite place."
        ],
        "required_keywords": [
          "forest",
          "favorite",
          "place"
        ],
        "word_tiles": [
          "This",
          "forest",
          "is",
          "my",
          "favorite",
          "place",
          "date"
        ]
      },
      {
        "prompt_bn": "আমার কফির কাপটি এখন গরম।",
        "expected_en": "My coffee cup is hot now.",
        "accepted_variants": [
          "The coffee cup is hot now."
        ],
        "required_keywords": [
          "coffee cup",
          "hot"
        ],
        "word_tiles": [
          "My",
          "coffee",
          "cup",
          "is",
          "hot",
          "now",
          "shiny"
        ]
      }
    ]
  },
  {
    "unit_id": "u056",
    "capstone_index": 0,
    "episode_title_en": "Unit 56 Story 1: Surprised Teacher and the Notice Board",
    "episode_title_bn": "ইউনিট ৫৬ গল্প ১: অবাক হওয়া শিক্ষক ও নোটিশ বোর্ড",
    "target_words": [
      "Hair",
      "Heard",
      "Map",
      "Outside",
      "Radio",
      "Ready",
      "Slowly",
      "Surprised",
      "Teacher",
      "Wall",
      "Build",
      "Don’t ask",
      "Final result",
      "Intelligence",
      "Notice board",
      "Risk",
      "Smart enough",
      "Strange",
      "Talking",
      "Calculator"
    ],
    "story_lines": [
      {
        "en": "Outside in the village yard, wind moves Grandpa’s white hair, and we heard old music from his radio beside a paper map.",
        "bn": "বাইরে গ্রামের উঠোনে বাতাস দাদুর সাদা চুল নাড়ে, এবং কাগজের মানচিত্রের পাশে তার রেডিওতে আমরা পুরনো গান শুনি।",
        "used_words": [
          "Outside",
          "Hair",
          "Heard",
          "Radio",
          "Map"
        ]
      },
      {
        "en": "At school, our teacher walks slowly inside, sees every desk ready, and feels surprised by bright paintings on the wall.",
        "bn": "স্কুলে আমাদের শিক্ষক ধীরে ধীরে ভেতরে আসেন, প্রতিটি ডেস্ক প্রস্তুত দেখেন এবং দেয়ালের উজ্জ্বল ছবি দেখে অবাক হন।",
        "used_words": [
          "Teacher",
          "Slowly",
          "Ready",
          "Surprised",
          "Wall"
        ]
      },
      {
        "en": "Soon students stop talking near the notice board to read the final result, joking “Don’t ask!” about their messy notes.",
        "bn": "শীঘ্রই শিক্ষার্থীরা নোটিশ বোর্ডের কাছে কথা বলা থামিয়ে চূড়ান্ত ফলাফল পড়ে এবং এলোমেলো নোট নিয়ে মজা করে বলে “বোলোই না!”",
        "used_words": [
          "Talking",
          "Notice board",
          "Final result",
          "Don’t ask"
        ]
      },
      {
        "en": "One boy finds a strange button on an old calculator, yet he avoids silly risk and reads the guide first.",
        "bn": "একজন ছেলে একটি পুরোনো ক্যালকুলেটরে অদ্ভুত বোতাম খুঁজে পায়, তবুও সে অকারণ ঝুঁকি এড়িয়ে আগে নির্দেশিকা পড়ে।",
        "used_words": [
          "Strange",
          "Calculator",
          "Risk"
        ]
      },
      {
        "en": "Everyone is smart enough to see that steady habits build real intelligence over time.",
        "bn": "সবাই এটা বোঝার মতো যথেষ্ট বুদ্ধিমান যে নিয়মিত অভ্যাসই সময়ের সাথে আসল বুদ্ধিমত্তা গড়ে তোলে।",
        "used_words": [
          "Smart enough",
          "Build",
          "Intelligence"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"hair\" একবচন, \"ready for\", \"on the notice board\", ও \"smart enough\" এর সঠিক অবস্থান একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "একবচন: hair is",
          "en": "Her hair is long and clean.",
          "bn": "তার চুল লম্বা ও পরিষ্কার।"
        },
        {
          "rule_bn": "অবস্থান: on the wall / board",
          "en": "Paintings on the wall; notice board.",
          "bn": "দেয়ালের ওপর ছবি; নোটিশ বোর্ড।"
        },
        {
          "rule_bn": "enough-এর জায়গা",
          "en": "Everyone is smart enough.",
          "bn": "সবাই যথেষ্ট বুদ্ধিমান।"
        },
        {
          "rule_bn": "ধীরে কাজ: slowly",
          "en": "Our teacher walks slowly.",
          "bn": "আমাদের শিক্ষক ধীরে হাঁটেন।"
        }
      ],
      "easy_tip_bn": "\"enough\" সবসময় গুণের পরে বসে (smart enough), কখনো আগে নয়!"
    },
    "conversions": [
      {
        "prompt_bn": "তার চুল খুব লম্বা ও পরিষ্কার।",
        "expected_en": "Her hair is very long and clean.",
        "accepted_variants": [
          "His hair is very long and clean."
        ],
        "required_keywords": [
          "hair",
          "clean"
        ],
        "word_tiles": [
          "Her",
          "hair",
          "is",
          "very",
          "long",
          "and",
          "clean",
          "map"
        ]
      },
      {
        "prompt_bn": "আমি এখন স্কুলের জন্য প্রস্তুত।",
        "expected_en": "I am ready for school now.",
        "accepted_variants": [
          "I am ready for school."
        ],
        "required_keywords": [
          "ready",
          "school"
        ],
        "word_tiles": [
          "I",
          "am",
          "ready",
          "for",
          "school",
          "now",
          "wall"
        ]
      },
      {
        "prompt_bn": "চূড়ান্ত ফলাফলটি নোটিশ বোর্ডে আছে।",
        "expected_en": "The final result is on the notice board.",
        "accepted_variants": [
          "Our final result is on the notice board."
        ],
        "required_keywords": [
          "final result",
          "notice board"
        ],
        "word_tiles": [
          "The",
          "final",
          "result",
          "is",
          "on",
          "the",
          "notice",
          "board",
          "risk"
        ]
      },
      {
        "prompt_bn": "সে এটি সমাধান করার মতো যথেষ্ট বুদ্ধিমান।",
        "expected_en": "He is smart enough to solve it.",
        "accepted_variants": [
          "She is smart enough to solve it."
        ],
        "required_keywords": [
          "smart enough",
          "solve"
        ],
        "word_tiles": [
          "He",
          "is",
          "smart",
          "enough",
          "to",
          "solve",
          "it",
          "strange"
        ]
      }
    ]
  },
  {
    "unit_id": "u056",
    "capstone_index": 1,
    "episode_title_en": "Unit 56 Story 2: Village Radio and Smart Quiz Day",
    "episode_title_bn": "ইউনিট ৫৬ গল্প ২: গ্রামের রেডিও ও স্মার্ট কুইজের দিন",
    "target_words": [
      "Hair",
      "Heard",
      "Map",
      "Outside",
      "Radio",
      "Ready",
      "Slowly",
      "Surprised",
      "Teacher",
      "Wall",
      "Build",
      "Don’t ask",
      "Final result",
      "Intelligence",
      "Notice board",
      "Risk",
      "Smart enough",
      "Strange",
      "Talking",
      "Calculator"
    ],
    "story_lines": [
      {
        "en": "Outside for school, I brush my hair and laugh when Grandpa’s radio tells how someone heard a strange owl.",
        "bn": "স্কুলের জন্য বাইরে বের হয়ে আমি চুল আঁচড়াই এবং দাদুর রেডিওতে অদ্ভুত পেঁচা শোনার গল্প শুনে হাসি।",
        "used_words": [
          "Outside",
          "Hair",
          "Radio",
          "Heard",
          "Strange"
        ]
      },
      {
        "en": "I pack a neat village map and a clean calculator, and I stay ready when our kind teacher arrives slowly.",
        "bn": "আমি একটি পরিপাটি গ্রামের মানচিত্র ও পরিষ্কার ক্যালকুলেটর গুছাই, এবং আমাদের সদয় শিক্ষক ধীরে পৌঁছালে প্রস্তুত থাকি।",
        "used_words": [
          "Map",
          "Calculator",
          "Ready",
          "Teacher",
          "Slowly"
        ]
      },
      {
        "en": "Classmates stop talking beside the classroom wall and look surprised at the bright chart on the notice board.",
        "bn": "সহপাঠীরা শ্রেণিকক্ষের দেয়ালের পাশে কথা বলা থামিয়ে দেয় এবং নোটিশ বোর্ডের উজ্জ্বল চার্ট দেখে অবাক হয়।",
        "used_words": [
          "Talking",
          "Wall",
          "Surprised",
          "Notice board"
        ]
      },
      {
        "en": "One friend sighs “Don’t ask!” about a silly math risk, yet our final result proves daily practice works.",
        "bn": "এক বন্ধু একটি মজার গণিত ঝুঁকি নিয়ে “বোলোই না!” বলে দীর্ঘশ্বাস ফেলে, তবুও আমাদের চূড়ান্ত ফলাফল প্রমাণ করে প্রতিদিনের অনুশীলন কাজ করে।",
        "used_words": [
          "Don’t ask",
          "Risk",
          "Final result"
        ]
      },
      {
        "en": "Every student is smart enough to build quiet confidence and steady intelligence step by step.",
        "bn": "প্রতিটি শিক্ষার্থীই ধাপে ধাপে শান্ত আত্মবিশ্বাস ও স্থির বুদ্ধিমত্তা গড়ে তোলার মতো যথেষ্ট বুদ্ধিমান।",
        "used_words": [
          "Smart enough",
          "Build",
          "Intelligence"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"stop talking\", \"ready for\", \"on the notice board\", ও \"smart enough\" এর মতো ব্যবহারিক নিয়ম একসাথে জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "কাজের পর -ing: stop talking",
          "en": "Classmates stop talking.",
          "bn": "সহপাঠীরা কথা বলা থামায়।"
        },
        {
          "rule_bn": "জায়গা বলা: beside / on",
          "en": "Beside the wall; on the notice board.",
          "bn": "দেয়ালের পাশে; নোটিশ বোর্ডে।"
        },
        {
          "rule_bn": "প্রস্তুত হওয়া: ready",
          "en": "So I stay ready.",
          "bn": "যাতে আমি প্রস্তুত থাকি।"
        },
        {
          "rule_bn": "enough নিয়ম",
          "en": "Smart enough to build confidence.",
          "bn": "আত্মবিশ্বাস গড়ার মতো যথেষ্ট বুদ্ধিমান।"
        }
      ],
      "easy_tip_bn": "\"teacher is walking slowly\" — এখন ঘটছে বোঝাতে \"is + -ing\"!"
    },
    "conversions": [
      {
        "prompt_bn": "শিক্ষকটি ধীরে ধীরে হাঁটছেন।",
        "expected_en": "The teacher is walking slowly.",
        "accepted_variants": [
          "Our teacher is walking slowly."
        ],
        "required_keywords": [
          "teacher",
          "walking",
          "slowly"
        ],
        "word_tiles": [
          "The",
          "teacher",
          "is",
          "walking",
          "slowly",
          "radio",
          "map"
        ]
      },
      {
        "prompt_bn": "তারা এখন ক্লাসের বাইরে কথা বলছে।",
        "expected_en": "They are talking outside the class now.",
        "accepted_variants": [
          "They are talking outside class now."
        ],
        "required_keywords": [
          "talking",
          "outside"
        ],
        "word_tiles": [
          "They",
          "are",
          "talking",
          "outside",
          "the",
          "class",
          "now",
          "ready"
        ]
      },
      {
        "prompt_bn": "আমরা বাইরে একটি সুন্দর গান শুনলাম।",
        "expected_en": "We heard a nice song outside.",
        "accepted_variants": [
          "We heard a lovely song outside."
        ],
        "required_keywords": [
          "heard",
          "outside"
        ],
        "word_tiles": [
          "We",
          "heard",
          "a",
          "nice",
          "song",
          "outside",
          "wall"
        ]
      },
      {
        "prompt_bn": "আমি একটি নতুন ক্যালকুলেটর ব্যবহার করছি।",
        "expected_en": "I am using a new calculator.",
        "accepted_variants": [
          "I use a new calculator."
        ],
        "required_keywords": [
          "using",
          "calculator"
        ],
        "word_tiles": [
          "I",
          "am",
          "using",
          "a",
          "new",
          "calculator",
          "risk"
        ]
      }
    ]
  },
  {
    "unit_id": "u057",
    "capstone_index": 0,
    "episode_title_en": "Unit 57 Story 1: A Rainbow Discovery and Future Note",
    "episode_title_bn": "ইউনিট ৫৭ গল্প ১: রংধনু আবিষ্কার ও ভবিষ্যতের চিঠি",
    "target_words": [
      "Chalk",
      "Dictionary",
      "Marker",
      "Ruler",
      "Textbook",
      "Accept",
      "Episode",
      "Fill",
      "Location",
      "Minor",
      "Weird",
      "Rainbow",
      "Greet",
      "Hug",
      "Invite",
      "Express",
      "Future self",
      "Heavy",
      "Kept",
      "Potential"
    ],
    "story_lines": [
      {
        "en": "Inside our science room, white chalk marks the board, and a heavy textbook, dictionary, ruler, and blue marker sit on my desk.",
        "bn": "আমাদের বিজ্ঞান ঘরের ভেতরে সাদা চক বোর্ডে দাগ দেয়, এবং আমার ডেস্কে ভারী পাঠ্যবই, অভিধান, স্কেল ও নীল মার্কার আছে।",
        "used_words": [
          "Chalk",
          "Heavy",
          "Textbook",
          "Dictionary",
          "Ruler",
          "Marker"
        ]
      },
      {
        "en": "During a fun episode, we fill cups with water, label each location, and calmly accept one minor spill.",
        "bn": "একটি মজার পর্বে আমরা কাপগুলোতে পানি ভরি, প্রতিটি অবস্থান চিহ্নিত করি এবং একটি ছোট পানি পড়ার ভুল শান্তভাবে মেনে নিই।",
        "used_words": [
          "Episode",
          "Fill",
          "Location",
          "Accept",
          "Minor"
        ]
      },
      {
        "en": "Soon a weird yellow sky gives way to a bright rainbow, so I run out to greet neighbors, invite friends, and give my sister a hug.",
        "bn": "শীঘ্রই অদ্ভুত হলুদ আকাশ সরে গিয়ে উজ্জ্বল রংধনু ওঠে, তাই আমি প্রতিবেশীদের অভিবাদন জানাতে, বন্ধুদের ডাকতে ও বোনকে জড়িয়ে ধরতে বাইরে দৌড়াই।",
        "used_words": [
          "Weird",
          "Rainbow",
          "Greet",
          "Invite",
          "Hug"
        ]
      },
      {
        "en": "Back inside, I smile at the old notebook I kept and write one page to express hope to my future self.",
        "bn": "ভেতরে ফিরে আমি যত্নে রাখা পুরোনো খাতাটির দিকে তাকিয়ে হাসি এবং ভবিষ্যৎ নিজের কাছে আশা প্রকাশ করতে এক পাতা লিখি।",
        "used_words": [
          "Kept",
          "Express",
          "Future self"
        ]
      },
      {
        "en": "Every small lesson shows how much bright potential grows inside a curious student.",
        "bn": "প্রতিটি ছোট পাঠ দেখিয়ে দেয় একজন কৌতূহলী শিক্ষার্থীর ভেতর কত উজ্জ্বল সম্ভাবনা বেড়ে ওঠে।",
        "used_words": [
          "Potential"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"near / borrow\", \"fill ... with ...\", \"everyone\" এর সাথে একবচন, ও \"I can express\" একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "ভরা: fill ... with ...",
          "en": "We fill cups with water.",
          "bn": "আমরা কাপগুলোতে পানি ভরি।"
        },
        {
          "rule_bn": "অতীত: kept",
          "en": "The notebook I kept.",
          "bn": "যে খাতাটি আমি রেখেছিলাম।"
        },
        {
          "rule_bn": "উদ্দেশ্য: to greet / invite",
          "en": "Run out to greet neighbors.",
          "bn": "প্রতিবেশীদের অভিবাদন জানাতে বাইরে দৌড়াই।"
        },
        {
          "rule_bn": "সামর্থ্য ও সম্ভাবনা",
          "en": "Bright potential grows inside.",
          "bn": "ভেতরে উজ্জ্বল সম্ভাবনা বাড়ে।"
        }
      ],
      "easy_tip_bn": "\"fill the cup with clean water\" — মাঝখানে \"with\" দিতে ভুলবে না!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি কি তোমার স্কেলটি ধার নিতে পারি?",
        "expected_en": "Can I borrow your ruler?",
        "accepted_variants": [
          "Can I take your ruler?"
        ],
        "required_keywords": [
          "can",
          "ruler"
        ],
        "word_tiles": [
          "Can",
          "I",
          "borrow",
          "your",
          "ruler",
          "chalk",
          "marker"
        ]
      },
      {
        "prompt_bn": "দয়া করে কাপটি পরিষ্কার পানি দিয়ে ভরো।",
        "expected_en": "Please fill the cup with clean water.",
        "accepted_variants": [
          "Fill the cup with clean water."
        ],
        "required_keywords": [
          "fill",
          "cup",
          "water"
        ],
        "word_tiles": [
          "Please",
          "fill",
          "the",
          "cup",
          "with",
          "clean",
          "water",
          "minor"
        ]
      },
      {
        "prompt_bn": "সে সবসময় হাসি দিয়ে সবাইকে অভিবাদন জানায়।",
        "expected_en": "She always greets everyone with a smile.",
        "accepted_variants": [
          "He always greets everyone with a smile."
        ],
        "required_keywords": [
          "always",
          "smile"
        ],
        "word_tiles": [
          "She",
          "always",
          "greets",
          "everyone",
          "with",
          "a",
          "smile",
          "hug"
        ]
      },
      {
        "prompt_bn": "আমি আমার ধারণা সহজভাবে প্রকাশ করতে পারি।",
        "expected_en": "I can express my ideas simply.",
        "accepted_variants": [
          "I can express my ideas easily."
        ],
        "required_keywords": [
          "can",
          "express",
          "ideas"
        ],
        "word_tiles": [
          "I",
          "can",
          "express",
          "my",
          "ideas",
          "simply",
          "heavy"
        ]
      }
    ]
  },
  {
    "unit_id": "u057",
    "capstone_index": 1,
    "episode_title_en": "Unit 57 Story 2: Potential Inside a Science Episode",
    "episode_title_bn": "ইউনিট ৫৭ গল্প ২: বিজ্ঞানের পর্বে লুকানো সম্ভাবনা",
    "target_words": [
      "Chalk",
      "Dictionary",
      "Marker",
      "Ruler",
      "Textbook",
      "Accept",
      "Episode",
      "Fill",
      "Location",
      "Minor",
      "Weird",
      "Rainbow",
      "Greet",
      "Hug",
      "Invite",
      "Express",
      "Future self",
      "Heavy",
      "Kept",
      "Potential"
    ],
    "story_lines": [
      {
        "en": "For a Friday science episode, we invite classmates to our room and greet each one with a warm hug.",
        "bn": "শুক্রবারের বিজ্ঞান পর্বের জন্য আমরা সহপাঠীদের ঘরে আমন্ত্রণ জানাই এবং উষ্ণ আলিঙ্গনে সবাইকে স্বাগত জানাই।",
        "used_words": [
          "Episode",
          "Invite",
          "Greet",
          "Hug"
        ]
      },
      {
        "en": "I kept a neat textbook, small dictionary, straight ruler, white chalk, and marker ready near our study table.",
        "bn": "আমি আমাদের পড়ার টেবিলের কাছে একটি পরিপাটি পাঠ্যবই, ছোট অভিধান, সোজা স্কেল, সাদা চক ও মার্কার তৈরি রেখেছিলাম।",
        "used_words": [
          "Kept",
          "Textbook",
          "Dictionary",
          "Ruler",
          "Chalk",
          "Marker"
        ]
      },
      {
        "en": "We fill one glass jar at a bright window location, laugh at a weird cloud shape, and accept one minor slip calmly.",
        "bn": "আমরা উজ্জ্বল জানালার পাশে একটি কাঁচের জার ভরি, অদ্ভুত মেঘের আকৃতি দেখে হাসি এবং একটি ছোট ভুল শান্তভাবে মেনে নিই।",
        "used_words": [
          "Fill",
          "Location",
          "Weird",
          "Accept",
          "Minor"
        ]
      },
      {
        "en": "Suddenly a full rainbow arches outside, turning even a heavy week light and joyful.",
        "bn": "হঠাৎ বাইরে একটি পূর্ণ রংধনু ভেসে ওঠে, যা একটি ভারী সপ্তাহকেও হালকা ও আনন্দের করে তোলে।",
        "used_words": [
          "Rainbow",
          "Heavy"
        ]
      },
      {
        "en": "That evening, I write to my future self to express how much potential grows when friends learn together.",
        "bn": "সেই সন্ধ্যায় আমি ভবিষ্যৎ নিজের কাছে লিখি এটা প্রকাশ করতে যে বন্ধুরা একসাথে শিখলে কত সম্ভাবনা বাড়ে।",
        "used_words": [
          "Future self",
          "Express",
          "Potential"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "মালিকানা (our / my), বহুবচনের কাজ (we invite / greet), ও \"fill / accept / express\" ক্রিয়া একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "কাছে অবস্থান: near",
          "en": "Ready near our study table.",
          "bn": "আমাদের পড়ার টেবিলের কাছে প্রস্তুত।"
        },
        {
          "rule_bn": "সমস্যা নয়: accept",
          "en": "Accept one minor slip calmly.",
          "bn": "একটি ছোট ভুল শান্তভাবে মেনে নাও।"
        },
        {
          "rule_bn": "এখন দেখছি: rainbow",
          "en": "A full rainbow arches outside.",
          "bn": "বাইরে একটি পূর্ণ রংধনু ভেসে ওঠে।"
        },
        {
          "rule_bn": "কাজের ফল: potential",
          "en": "How much potential grows.",
          "bn": "কত সম্ভাবনা বেড়ে ওঠে।"
        }
      ],
      "easy_tip_bn": "\"Can I invite my friend?\" = আমি কি আমার বন্ধুকে আমন্ত্রণ জানাতে পারি?"
    },
    "conversions": [
      {
        "prompt_bn": "অভিধানটি পাঠ্যবইয়ের পাশে আছে।",
        "expected_en": "The dictionary is near the textbook.",
        "accepted_variants": [
          "A dictionary is near the textbook."
        ],
        "required_keywords": [
          "dictionary",
          "textbook"
        ],
        "word_tiles": [
          "The",
          "dictionary",
          "is",
          "near",
          "the",
          "textbook",
          "ruler"
        ]
      },
      {
        "prompt_bn": "আমরা আকাশে একটি উজ্জ্বল রংধনু দেখছি।",
        "expected_en": "We are looking at a bright rainbow.",
        "accepted_variants": [
          "We see a bright rainbow."
        ],
        "required_keywords": [
          "bright",
          "rainbow"
        ],
        "word_tiles": [
          "We",
          "are",
          "looking",
          "at",
          "a",
          "bright",
          "rainbow",
          "weird"
        ]
      },
      {
        "prompt_bn": "আমি এই ছোট ভুলটি মেনে নিই।",
        "expected_en": "I accept this minor mistake.",
        "accepted_variants": [
          "I accept the minor mistake."
        ],
        "required_keywords": [
          "accept",
          "minor"
        ],
        "word_tiles": [
          "I",
          "accept",
          "this",
          "minor",
          "mistake",
          "episode",
          "heavy"
        ]
      },
      {
        "prompt_bn": "তোমার অনেক ভালো সম্ভাবনা আছে।",
        "expected_en": "You have great potential.",
        "accepted_variants": [
          "You have good potential."
        ],
        "required_keywords": [
          "have",
          "potential"
        ],
        "word_tiles": [
          "You",
          "have",
          "great",
          "potential",
          "kept",
          "express"
        ]
      }
    ]
  },
  {
    "unit_id": "u058",
    "capstone_index": 0,
    "episode_title_en": "Unit 58 Story 1: Steady Progress and a Full Moon Study",
    "episode_title_bn": "ইউনিট ৫৮ গল্প ১: নিয়মিত অগ্রগতি ও পূর্ণিমায় পড়াশোনা",
    "target_words": [
      "Progress",
      "Scared",
      "Short-cut",
      "Talent",
      "Holiday",
      "Across",
      "Along",
      "Center",
      "Towards",
      "Answer",
      "Band",
      "Business trip",
      "Catch",
      "Department",
      "Emotional",
      "Exchange",
      "Foreign",
      "Forget",
      "Full moon",
      "Group study"
    ],
    "story_lines": [
      {
        "en": "During the winter holiday, Rafi stops feeling scared and builds real talent and progress with no lazy short-cut.",
        "bn": "শীতের ছুটিতে রাফি ভয় পাওয়া বন্ধ করে এবং কোনো অলস শর্টকাট ছাড়াই আসল প্রতিভা ও অগ্রগতি গড়ে তোলে।",
        "used_words": [
          "Holiday",
          "Scared",
          "Talent",
          "Progress",
          "Short-cut"
        ]
      },
      {
        "en": "Each morning he runs along the line, kicks across the grass towards the center, and gives fans a cheerful answer.",
        "bn": "প্রতিদিন সকালে সে দাগ বরাবর দৌড়ায়, ঘাসের ওপারে কেন্দ্রের দিকে বল কিক করে এবং ভক্তদের হাসিখুশি উত্তর দেয়।",
        "used_words": [
          "Along",
          "Across",
          "Towards",
          "Center",
          "Answer"
        ]
      },
      {
        "en": "Later his uncle returns from a department business trip just in time to catch an emotional school band show.",
        "bn": "পরে তার চাচা বিভাগের ব্যবসায়িক সফর থেকে ঠিক সময়ে ফিরে এসে স্কুলের আবেগঘন ব্যান্ড সংগীতের অনুষ্ঠান ধরেন।",
        "used_words": [
          "Department",
          "Business trip",
          "Catch",
          "Emotional",
          "Band"
        ]
      },
      {
        "en": "At night under a glowing full moon, friends gather for happy group study to exchange neat foreign word cards.",
        "bn": "রাতে উজ্জ্বল পূর্ণিমার নিচে বন্ধুরা সুন্দর বিদেশি শব্দের কার্ড আদান-প্রদান করতে আনন্দের দলগত পড়াশোনায় বসে।",
        "used_words": [
          "Full moon",
          "Group study",
          "Exchange",
          "Foreign"
        ]
      },
      {
        "en": "Learning together helps Rafi never forget a single word before Monday arrives.",
        "bn": "একসাথে শেখা রাফিকে সোমবার আসার আগে একটি শব্দও কখনো ভুলে যেতে দেয় না।",
        "used_words": [
          "Forget"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"scared of\", পথ ও দিক (along / across / towards), \"their band\", ও \"Please don't forget\" একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "পথ ও দিক: along / across / towards",
          "en": "Runs along the line towards center.",
          "bn": "দাগ বরাবর কেন্দ্রের দিকে দৌড়ায়।"
        },
        {
          "rule_bn": "ভয় বা ছুটির নিয়ম",
          "en": "During the winter holiday.",
          "bn": "শীতের ছুটির সময়।"
        },
        {
          "rule_bn": "না ভোলার অভ্যাস: never forget",
          "en": "Helps Rafi never forget a word.",
          "bn": "রাফিকে কখনো শব্দ ভুলতে দেয় না।"
        },
        {
          "rule_bn": "একসাথে কাজ: exchange / catch",
          "en": "Exchange neat foreign word cards.",
          "bn": "সুন্দর বিদেশি শব্দের কার্ড আদান-প্রদান।"
        }
      ],
      "easy_tip_bn": "\"along\" = বরাবর, \"across\" = ওপারে, \"towards\" = দিকে!"
    },
    "conversions": [
      {
        "prompt_bn": "আমরা ছুটিতে ভালো অগ্রগতি করছি।",
        "expected_en": "We are making good progress on holiday.",
        "accepted_variants": [
          "We make good progress on holiday."
        ],
        "required_keywords": [
          "progress",
          "holiday"
        ],
        "word_tiles": [
          "We",
          "are",
          "making",
          "good",
          "progress",
          "on",
          "holiday",
          "talent"
        ]
      },
      {
        "prompt_bn": "তারা মাঠের কেন্দ্রের দিকে দৌড়াচ্ছে।",
        "expected_en": "They are running towards the center of the field.",
        "accepted_variants": [
          "They run towards the center of the field."
        ],
        "required_keywords": [
          "towards",
          "center"
        ],
        "word_tiles": [
          "They",
          "are",
          "running",
          "towards",
          "the",
          "center",
          "of",
          "the",
          "field",
          "across"
        ]
      },
      {
        "prompt_bn": "আমি কি সকালের বাসটি ধরতে পারি?",
        "expected_en": "Can I catch the morning bus?",
        "accepted_variants": [
          "Can I catch that morning bus?"
        ],
        "required_keywords": [
          "can",
          "catch",
          "bus"
        ],
        "word_tiles": [
          "Can",
          "I",
          "catch",
          "the",
          "morning",
          "bus",
          "band",
          "answer"
        ]
      },
      {
        "prompt_bn": "দয়া করে তোমার হোমওয়ার্ক ভুলে যেও না।",
        "expected_en": "Please don't forget your homework.",
        "accepted_variants": [
          "Please do not forget your homework."
        ],
        "required_keywords": [
          "forget",
          "homework"
        ],
        "word_tiles": [
          "Please",
          "don't",
          "forget",
          "your",
          "homework",
          "foreign",
          "moon"
        ]
      }
    ]
  },
  {
    "unit_id": "u058",
    "capstone_index": 1,
    "episode_title_en": "Unit 58 Story 2: Across the Field Towards the Band Show",
    "episode_title_bn": "ইউনিট ৫৮ গল্প ২: মাঠ পেরিয়ে ব্যান্ড অনুষ্ঠানের দিকে",
    "target_words": [
      "Progress",
      "Scared",
      "Short-cut",
      "Talent",
      "Holiday",
      "Across",
      "Along",
      "Center",
      "Towards",
      "Answer",
      "Band",
      "Business trip",
      "Catch",
      "Department",
      "Emotional",
      "Exchange",
      "Foreign",
      "Forget",
      "Full moon",
      "Group study"
    ],
    "story_lines": [
      {
        "en": "Right after a short holiday, friends hold a lively group study to exchange foreign word tips and never forget one answer.",
        "bn": "ছোট ছুটির ঠিক পরেই বন্ধুরা বিদেশি শব্দের টিপস আদান-প্রদান করতে ও একটি উত্তরও না ভুলতে প্রাণবন্ত দলগত পড়াশোনা করে।",
        "used_words": [
          "Holiday",
          "Group study",
          "Exchange",
          "Foreign",
          "Forget",
          "Answer"
        ]
      },
      {
        "en": "They never take a lazy short-cut. Steady progress shows real talent even when someone feels scared.",
        "bn": "তারা কখনো অলস শর্টকাট নেয় না। কেউ ভয় পেলেও ধারাবাহিক অগ্রগতি সত্যিকারের প্রতিভা দেখায়।",
        "used_words": [
          "Short-cut",
          "Progress",
          "Talent",
          "Scared"
        ]
      },
      {
        "en": "At sunset, everyone walks along the park wall, crosses across the road, and heads towards the town center.",
        "bn": "সূর্যাস্তের সময় সবাই পার্কের দেয়াল বরাবর হাঁটে, রাস্তা পার হয় এবং শহরের কেন্দ্রের দিকে এগিয়ে যায়।",
        "used_words": [
          "Along",
          "Across",
          "Towards",
          "Center"
        ]
      },
      {
        "en": "There, coworkers from the local department arrive from a business trip to catch the emotional live band song.",
        "bn": "সেখানে স্থানীয় বিভাগের সহকর্মীরা ব্যবসায়িক সফর থেকে সরাসরি ব্যান্ডের আবেগঘন গানটি ধরতে চলে আসে।",
        "used_words": [
          "Department",
          "Business trip",
          "Catch",
          "Emotional",
          "Band"
        ]
      },
      {
        "en": "Clapping under the bright full moon, the whole crowd smiles warmly together.",
        "bn": "উজ্জ্বল পূর্ণিমার নিচে হাততালি দিতে দিতে পুরো ভিড়টি একসাথে উষ্ণভাবে হাসে।",
        "used_words": [
          "Full moon"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "নিয়মিত অভ্যাস (never take), \"on a business trip\", ও দিকনির্দেশক শব্দ (along / across / towards) সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "অভ্যাস: never take",
          "en": "They never take a short-cut.",
          "bn": "তারা কখনো শর্টকাট নেয় না।"
        },
        {
          "rule_bn": "ভয় পাওয়া: scared of",
          "en": "My brother is scared of the dark.",
          "bn": "আমার ভাই অন্ধকারকে ভয় পায়।"
        },
        {
          "rule_bn": "দিকের ধাপ: along / across / towards",
          "en": "Walks along the wall towards center.",
          "bn": "দেয়াল বরাবর কেন্দ্রের দিকে হাঁটে।"
        },
        {
          "rule_bn": "পূর্ণিমার নিচে: under",
          "en": "Under the bright full moon.",
          "bn": "উজ্জ্বল পূর্ণিমার নিচে।"
        }
      ],
      "easy_tip_bn": "\"I am learning a foreign language\" — এখনকার কাজ বলার সবচেয়ে সহজ গঠন!"
    },
    "conversions": [
      {
        "prompt_bn": "আমার ছোট ভাই অন্ধকার নিয়ে ভয় পায়।",
        "expected_en": "My little brother is scared of the dark.",
        "accepted_variants": [
          "My brother is scared of the dark."
        ],
        "required_keywords": [
          "scared",
          "dark"
        ],
        "word_tiles": [
          "My",
          "little",
          "brother",
          "is",
          "scared",
          "of",
          "the",
          "dark",
          "band"
        ]
      },
      {
        "prompt_bn": "আমার বাবা একটি ব্যবসায়িক সফরে আছেন।",
        "expected_en": "My father is on a business trip.",
        "accepted_variants": [
          "My dad is on a business trip."
        ],
        "required_keywords": [
          "business trip"
        ],
        "word_tiles": [
          "My",
          "father",
          "is",
          "on",
          "a",
          "business",
          "trip",
          "center"
        ]
      },
      {
        "prompt_bn": "আমরা আজ রাতে দলগত পড়াশোনা করছি।",
        "expected_en": "We are doing group study tonight.",
        "accepted_variants": [
          "We are having group study tonight."
        ],
        "required_keywords": [
          "group study",
          "tonight"
        ],
        "word_tiles": [
          "We",
          "are",
          "doing",
          "group",
          "study",
          "tonight",
          "moon"
        ]
      },
      {
        "prompt_bn": "আমি একটি নতুন বিদেশি ভাষা শিখছি।",
        "expected_en": "I am learning a new foreign language.",
        "accepted_variants": [
          "I learn a new foreign language."
        ],
        "required_keywords": [
          "learning",
          "foreign"
        ],
        "word_tiles": [
          "I",
          "am",
          "learning",
          "a",
          "new",
          "foreign",
          "language",
          "catch"
        ]
      }
    ]
  },
  {
    "unit_id": "u059",
    "capstone_index": 0,
    "episode_title_en": "Unit 59 Story 1: Rare Books and Equal Sport",
    "episode_title_bn": "ইউনিট ৫৯ গল্প ১: বিরল বই ও সমান খেলাধুলা",
    "target_words": [
      "Library",
      "Marriage",
      "Neither",
      "Pair",
      "Rare",
      "Sometimes",
      "Soul",
      "Voice",
      "Hobby",
      "Player",
      "Sport",
      "Bodies",
      "Climate",
      "Engineering",
      "Equal",
      "Equipment",
      "Honor",
      "King",
      "Natural defense",
      "Political"
    ],
    "story_lines": [
      {
        "en": "At the quiet town library, a young pair finds one rare book on an old royal marriage, and neither friend rushes a page.",
        "bn": "শান্ত শহরের গ্রন্থাগারে এক জুটি তরুণ বন্ধু একটি পুরোনো রাজকীয় বিবাহের বিরল বই খুঁজে পায়, আর দুইজনের কেউই একটি পাতাও তাড়াহুড়ো করে উল্টায় না।",
        "used_words": [
          "Library",
          "Pair",
          "Rare",
          "Marriage",
          "Neither"
        ]
      },
      {
        "en": "Inside, they read about a wise king with great honor during political trouble, using hills as natural defense and simple equipment.",
        "bn": "ভেতরে তারা রাজনৈতিক সমস্যার সময় পাহাড়কে প্রাকৃতিক প্রতিরক্ষা ও সাধারণ সরঞ্জাম হিসেবে ব্যবহার করা একজন সম্মানিত জ্ঞানী রাজার কথা পড়ে।",
        "used_words": [
          "King",
          "Honor",
          "Political",
          "Natural defense",
          "Equipment"
        ]
      },
      {
        "en": "Later they talk about their favorite hobby and daily sport. Clever stadium engineering keeps players cool in a hot climate.",
        "bn": "পরে তারা তাদের প্রিয় শখ ও প্রতিদিনের খেলাধুলা নিয়ে কথা বলে। দক্ষ স্টেডিয়াম ইঞ্জিনিয়ারিং গরম জলবায়ুতে খেলোয়াড়দের ঠান্ডা রাখে।",
        "used_words": [
          "Hobby",
          "Sport",
          "Engineering",
          "Climate"
        ]
      },
      {
        "en": "Active games strengthen our bodies, and every player deserves equal respect and fair rules.",
        "bn": "সক্রিয় খেলা আমাদের দেহকে শক্তিশালী করে, এবং প্রতিটি খেলোয়াড়ের সমান সম্মান ও ন্যায্য নিয়ম প্রাপ্য।",
        "used_words": [
          "Bodies",
          "Player",
          "Equal"
        ]
      },
      {
        "en": "Sometimes singing with a gentle voice after play fills a tired soul with deep peace.",
        "bn": "মাঝে মাঝে খেলার পর নরম কণ্ঠস্বরে গান গাওয়া ক্লান্ত আত্মাকে গভীর শান্তিতে ভরে তোলে।",
        "used_words": [
          "Sometimes",
          "Voice",
          "Soul"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"Neither\" একবচন, \"sometimes\", \"Do you play a sport?\", ও \"equipment\" সবসময় একবচনের নিয়ম সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "neither + একবচন",
          "en": "Neither friend rushes a page.",
          "bn": "দুই বন্ধুর কেউই পাতা তাড়াহুড়ো করে না।"
        },
        {
          "rule_bn": "মাঝে মাঝে: sometimes",
          "en": "Sometimes singing fills a soul.",
          "bn": "মাঝে মাঝে গান গাওয়া আত্মা ভরিয়ে দেয়।"
        },
        {
          "rule_bn": "একবচন শব্দ: equipment",
          "en": "Simple equipment without -s.",
          "bn": "সাধারণ যন্ত্রপাতি (-s ছাড়াই)।"
        },
        {
          "rule_bn": "কারণ ও ফল: because",
          "en": "Engineering keeps players cool.",
          "bn": "ইঞ্জিনিয়ারিং খেলোয়াড়দের ঠান্ডা রাখে।"
        }
      ],
      "easy_tip_bn": "\"equipment\"-এ কখনো \"-s\" লাগাবে না, আর \"Neither\" মানে দুজনের কেউই না!"
    },
    "conversions": [
      {
        "prompt_bn": "দুই বন্ধুর কেউই দেরি করে না।",
        "expected_en": "Neither friend is late.",
        "accepted_variants": [
          "Neither one is late."
        ],
        "required_keywords": [
          "neither",
          "late"
        ],
        "word_tiles": [
          "Neither",
          "friend",
          "is",
          "late",
          "wants",
          "to"
        ]
      },
      {
        "prompt_bn": "আমি মাঝে মাঝে সন্ধ্যায় গান গাই।",
        "expected_en": "I sometimes sing in the evening.",
        "accepted_variants": [
          "Sometimes I sing in the evening."
        ],
        "required_keywords": [
          "sometimes",
          "sing",
          "evening"
        ],
        "word_tiles": [
          "I",
          "sometimes",
          "sing",
          "in",
          "the",
          "evening",
          "voice",
          "soul"
        ]
      },
      {
        "prompt_bn": "সবাই সমান সম্মান পায়।",
        "expected_en": "Everyone gets equal respect.",
        "accepted_variants": [
          "Everybody gets equal respect."
        ],
        "required_keywords": [
          "equal",
          "respect"
        ],
        "word_tiles": [
          "Everyone",
          "gets",
          "equal",
          "respect",
          "should",
          "get"
        ]
      },
      {
        "prompt_bn": "আমাদের কাছে ভালো খেলার যন্ত্রপাতি আছে।",
        "expected_en": "We have good sports equipment.",
        "accepted_variants": [
          "We have good equipment."
        ],
        "required_keywords": [
          "have",
          "equipment"
        ],
        "word_tiles": [
          "We",
          "have",
          "good",
          "sports",
          "equipment",
          "climate",
          "king"
        ]
      }
    ]
  },
  {
    "unit_id": "u059",
    "capstone_index": 1,
    "episode_title_en": "Unit 59 Story 2: Hobby, Voice, and Honor Together",
    "episode_title_bn": "ইউনিট ৫৯ গল্প ২: শখ, কণ্ঠস্বর ও সম্মান একসাথে",
    "target_words": [
      "Library",
      "Marriage",
      "Neither",
      "Pair",
      "Rare",
      "Sometimes",
      "Soul",
      "Voice",
      "Hobby",
      "Player",
      "Sport",
      "Bodies",
      "Climate",
      "Engineering",
      "Equal",
      "Equipment",
      "Honor",
      "King",
      "Natural defense",
      "Political"
    ],
    "story_lines": [
      {
        "en": "Sometimes a gentle hobby heals the soul, and our pair of friends sings in a soft voice outside the town library.",
        "bn": "কখনো একটি কোমল শখ মনকে ভালো করে, এবং আমাদের বন্ধু জুটি শহরের গ্রন্থাগারের বাইরে নরম স্বরে গান গায়।",
        "used_words": [
          "Sometimes",
          "Hobby",
          "Soul",
          "Pair",
          "Voice",
          "Library"
        ]
      },
      {
        "en": "Neither friend plays just to win; they love their daily sport, keep healthy bodies, and protect clean equipment.",
        "bn": "দুই বন্ধুর কেউই শুধু জেতার জন্য খেলে না; তারা প্রতিদিনের খেলাধুলা ভালোবাসে, সুস্থ দেহ রাখে ও পরিষ্কার যন্ত্রপাতি রক্ষা করে।",
        "used_words": [
          "Neither",
          "Sport",
          "Bodies",
          "Equipment"
        ]
      },
      {
        "en": "Every player earns equal respect under our warm climate, and smart engineering keeps the open court safe.",
        "bn": "আমাদের উষ্ণ জলবায়ুতে প্রতিটি খেলোয়াড় সমান সম্মান পায়, এবং স্মার্ট ইঞ্জিনিয়ারিং খোলা মাঠ নিরাপদ রাখে।",
        "used_words": [
          "Player",
          "Equal",
          "Climate",
          "Engineering"
        ]
      },
      {
        "en": "Back in class, they read a rare story about a king’s peaceful marriage and clever natural defense against political unrest.",
        "bn": "ক্লাসে ফিরে তারা একজন রাজার শান্তিপূর্ণ বিবাহ ও রাজনৈতিক অস্থিরতার বিরুদ্ধে চতুর প্রাকৃতিক প্রতিরক্ষার বিরল গল্প পড়ে।",
        "used_words": [
          "Rare",
          "King",
          "Marriage",
          "Natural defense",
          "Political"
        ]
      },
      {
        "en": "Both agree that true honor comes from kindness on every field and in every home.",
        "bn": "দুজনেই একমত যে আসল সম্মান আসে প্রতিটি মাঠে ও প্রতিটি বাড়িতে দয়ার মাধ্যমে।",
        "used_words": [
          "Honor"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "বহুবচনের কাজ (they love / protect), \"Do you play a sport?\", \"sometimes\", ও \"honor\" ব্যবহার একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "মাঝে মাঝে: sometimes",
          "en": "Sometimes a hobby heals the soul.",
          "bn": "মাঝে মাঝে একটি শখ আত্মাকে শান্ত করে।"
        },
        {
          "rule_bn": "প্রশ্ন: Do you play ...?",
          "en": "Do you play a sport every day?",
          "bn": "তুমি কি প্রতিদিন খেলা খেলো?"
        },
        {
          "rule_bn": "মালিকানা: our / their",
          "en": "Our warm climate; their sport.",
          "bn": "আমাদের উষ্ণ জলবায়ু; তাদের খেলা।"
        },
        {
          "rule_bn": "উদ্দেশ্য: to win / earn",
          "en": "Plays not just to win.",
          "bn": "শুধু জেতার জন্য খেলে না।"
        }
      ],
      "easy_tip_bn": "\"What is your favorite hobby?\" — নতুন বন্ধুর সাথে কথা শুরু করার দারুণ প্রশ্ন!"
    },
    "conversions": [
      {
        "prompt_bn": "তোমার প্রিয় শখ কী?",
        "expected_en": "What is your favorite hobby?",
        "accepted_variants": [
          "What is your hobby?"
        ],
        "required_keywords": [
          "favorite",
          "hobby"
        ],
        "word_tiles": [
          "What",
          "is",
          "your",
          "favorite",
          "hobby",
          "sport",
          "rare"
        ]
      },
      {
        "prompt_bn": "তুমি কি প্রতিদিন কোনো খেলাধুলা করো?",
        "expected_en": "Do you play a sport every day?",
        "accepted_variants": [
          "Do you play any sport every day?"
        ],
        "required_keywords": [
          "play",
          "sport"
        ],
        "word_tiles": [
          "Do",
          "you",
          "play",
          "a",
          "sport",
          "every",
          "day",
          "player"
        ]
      },
      {
        "prompt_bn": "পাহাড়গুলো একটি প্রাকৃতিক প্রতিরক্ষা দেয়।",
        "expected_en": "The hills give a natural defense.",
        "accepted_variants": [
          "Hills give a natural defense."
        ],
        "required_keywords": [
          "hills",
          "natural defense"
        ],
        "word_tiles": [
          "The",
          "hills",
          "give",
          "a",
          "natural",
          "defense",
          "king"
        ]
      },
      {
        "prompt_bn": "তিনি সম্মানের সাথে সবার সেবা করেন।",
        "expected_en": "He serves everyone with honor.",
        "accepted_variants": [
          "She serves everyone with honor."
        ],
        "required_keywords": [
          "serves",
          "honor"
        ],
        "word_tiles": [
          "He",
          "serves",
          "everyone",
          "with",
          "honor",
          "voice"
        ]
      }
    ]
  },
  {
    "unit_id": "u060",
    "capstone_index": 0,
    "episode_title_en": "Unit 60 Story 1: Respect, Messages, and a Hill Trip",
    "episode_title_bn": "ইউনিট ৬০ গল্প ১: সম্মান, বার্তা ও পাহাড় ভ্রমণ",
    "target_words": [
      "Respect",
      "Appear",
      "Behind",
      "Block",
      "Broken",
      "Contact",
      "Dress",
      "Energy bar",
      "Foundation",
      "Message",
      "Positive",
      "Process",
      "Quickly",
      "Response",
      "Shared",
      "Signal fire",
      "Standing",
      "Strike",
      "Stuck",
      "Trip"
    ],
    "story_lines": [
      {
        "en": "For our tech club trip, we move a broken sign behind the lab so it cannot block the door, showing respect as neat labels appear.",
        "bn": "আমাদের টেক ক্লাব ভ্রমণের জন্য আমরা ল্যাবের পেছনে একটি ভাঙা সাইন সরাই যাতে দরজা বন্ধ না হয়, আর পরিপাটি লেবেল দেখিয়ে সম্মান দেখাই।",
        "used_words": [
          "Trip",
          "Broken",
          "Behind",
          "Block",
          "Respect",
          "Appear"
        ]
      },
      {
        "en": "Good habits form our foundation, so Maya wears a neat blue dress, packs an energy bar, and checks mentor contact info to send a quick message.",
        "bn": "ভালো অভ্যাস আমাদের ভিত্তি গড়ে, তাই মায়া একটি পরিপাটি নীল পোশাক পরে, একটি শক্তির খাবার রাখে এবং দ্রুত বার্তা পাঠাতে মেন্টরের যোগাযোগ নম্বর দেখে নেয়।",
        "used_words": [
          "Foundation",
          "Dress",
          "Energy bar",
          "Contact",
          "Message"
        ]
      },
      {
        "en": "Our teacher shared a quiz link that can process answers quickly and send a positive response right away.",
        "bn": "আমাদের শিক্ষক একটি কুইজ লিংক শেয়ার করেছেন যা দ্রুত উত্তর বিশ্লেষণ করে সঙ্গে সঙ্গেই আশাবাদী প্রতিক্রিয়া পাঠায়।",
        "used_words": [
          "Shared",
          "Process",
          "Quickly",
          "Positive",
          "Response"
        ]
      },
      {
        "en": "During the ride, one bike chain gets stuck in mud, so everyone stops standing still and lifts the wheel calmly.",
        "bn": "যাত্রার সময় একটি সাইকেলের চেইন কাদায় আটকে যায়, তাই সবাই শুধু দাঁড়িয়ে থাকা বন্ধ করে শান্তভাবে চাকাটি তোলে।",
        "used_words": [
          "Stuck",
          "Standing"
        ]
      },
      {
        "en": "A spark can strike dry grass near a signal fire, so we flash phone lights safely and continue smiling.",
        "bn": "সংকেত আগুনের কাছে শুকনো ঘাসে ফুলকি লাগতে পারে, তাই আমরা নিরাপদে ফোনের আলো জ্বালাই এবং হাসতে থাকি।",
        "used_words": [
          "Signal fire",
          "Strike"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"behind the door\", \"is wearing\", \"quickly\", ও \"go on a trip\" একসাথে সাজিয়ে গল্পটি তৈরি হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "অবস্থান: behind",
          "en": "A broken sign behind the lab.",
          "bn": "ল্যাবের পেছনে একটি ভাঙা সাইন।"
        },
        {
          "rule_bn": "কাজের ধরন: quickly",
          "en": "Process answers quickly.",
          "bn": "দ্রুত উত্তর বিশ্লেষণ করে।"
        },
        {
          "rule_bn": "পোশাক পরা: wears / is wearing",
          "en": "Maya wears a neat blue dress.",
          "bn": "মায়া একটি পরিপাটি নীল পোশাক পরে।"
        },
        {
          "rule_bn": "বিকল্প: instead of",
          "en": "Flash phone lights safely.",
          "bn": "নিরাপদে ফোনের আলো জ্বালাও।"
        }
      ],
      "easy_tip_bn": "\"go on a trip\" (ভ্রমণে যাওয়া) ও \"behind\" (পেছনে) প্রতিদিন কাজে লাগে!"
    },
    "conversions": [
      {
        "prompt_bn": "ভাঙা চেয়ারটি দরজার পেছনে আছে।",
        "expected_en": "The broken chair is behind the door.",
        "accepted_variants": [
          "A broken chair is behind the door."
        ],
        "required_keywords": [
          "broken",
          "behind",
          "door"
        ],
        "word_tiles": [
          "The",
          "broken",
          "chair",
          "is",
          "behind",
          "the",
          "door",
          "respect"
        ]
      },
      {
        "prompt_bn": "সে একটি সুন্দর পোশাক পরেছে।",
        "expected_en": "She is wearing a nice dress.",
        "accepted_variants": [
          "She wears a nice dress."
        ],
        "required_keywords": [
          "wearing",
          "dress"
        ],
        "word_tiles": [
          "She",
          "is",
          "wearing",
          "a",
          "nice",
          "dress",
          "message"
        ]
      },
      {
        "prompt_bn": "সে সবসময় খুব দ্রুত কাজ করে।",
        "expected_en": "She always works very quickly.",
        "accepted_variants": [
          "She always works quickly."
        ],
        "required_keywords": [
          "always",
          "quickly"
        ],
        "word_tiles": [
          "She",
          "always",
          "works",
          "very",
          "quickly",
          "shared"
        ]
      },
      {
        "prompt_bn": "আমরা একটি মজার ভ্রমণে যাচ্ছি।",
        "expected_en": "We are going on a fun trip.",
        "accepted_variants": [
          "We go on a fun trip."
        ],
        "required_keywords": [
          "going",
          "trip"
        ],
        "word_tiles": [
          "We",
          "are",
          "going",
          "on",
          "a",
          "fun",
          "trip",
          "stuck"
        ]
      }
    ]
  },
  {
    "unit_id": "u060",
    "capstone_index": 1,
    "episode_title_en": "Unit 60 Story 2: A Positive Response When Stuck",
    "episode_title_bn": "ইউনিট ৬০ গল্প ২: আটকে পড়ার সময় আশাবাদী প্রতিক্রিয়া",
    "target_words": [
      "Respect",
      "Appear",
      "Behind",
      "Block",
      "Broken",
      "Contact",
      "Dress",
      "Energy bar",
      "Foundation",
      "Message",
      "Positive",
      "Process",
      "Quickly",
      "Response",
      "Shared",
      "Signal fire",
      "Standing",
      "Strike",
      "Stuck",
      "Trip"
    ],
    "story_lines": [
      {
        "en": "Right after a morning storm, broken branches block the road behind our bus during our science trip.",
        "bn": "সকালের ঝড়ের ঠিক পর বিজ্ঞান ভ্রমণে আমাদের বাসের পেছনে ভাঙা ডালগুলো রাস্তা আটকে রাখে।",
        "used_words": [
          "Broken",
          "Block",
          "Behind",
          "Trip"
        ]
      },
      {
        "en": "Nobody sits stuck or standing sadly; instead we show respect, share one energy bar, and check our team contact list.",
        "bn": "কেউ মনমরা হয়ে আটকে বা দাঁড়িয়ে থাকে না; বরং আমরা সম্মান দেখাই, একটি শক্তির খাবার ভাগ করি ও আমাদের দলের যোগাযোগ তালিকা দেখি।",
        "used_words": [
          "Stuck",
          "Standing",
          "Respect",
          "Energy bar",
          "Contact"
        ]
      },
      {
        "en": "A girl in a bright dress sends a shared message so clear signs appear on our helper app.",
        "bn": "উজ্জ্বল পোশাক পরা একটি মেয়ে একটি শেয়ার করা বার্তা পাঠায় যাতে আমাদের সাহায্য অ্যাপে স্পষ্ট সংকেত দেখা দেয়।",
        "used_words": [
          "Dress",
          "Shared",
          "Message",
          "Appear"
        ]
      },
      {
        "en": "Helpers process the note quickly and send a positive response: lightning can strike tall trees near any signal fire.",
        "bn": "সহকারীরা দ্রুত নোটটি প্রক্রিয়া করে এবং একটি ইতিবাচক প্রতিক্রিয়া পাঠায়: যেকোনো সংকেত আগুনের কাছে বজ্রপাত উঁচু গাছে আঘাত করতে পারে।",
        "used_words": [
          "Process",
          "Quickly",
          "Positive",
          "Response",
          "Strike",
          "Signal fire"
        ]
      },
      {
        "en": "Calm teamwork is always a strong foundation for every safe journey.",
        "bn": "শান্ত দলগত কাজ সবসময় প্রতিটি নিরাপদ যাত্রার শক্ত ভিত্তি।",
        "used_words": [
          "Foundation"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "নেতিবাচক বাক্য (Nobody sits), \"quickly\", ও \"Please don't block\" নির্দেশ একসাথে জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "Nobody + একবচন",
          "en": "Nobody sits stuck sadly.",
          "bn": "কেউ মনমরা হয়ে আটকে থাকে না।"
        },
        {
          "rule_bn": "দিয়ে ও সাথে: in / with",
          "en": "A girl in a bright dress.",
          "bn": "উজ্জ্বল পোশাক পরা একটি মেয়ে।"
        },
        {
          "rule_bn": "কাজের ধরন: quickly",
          "en": "Helpers process the note quickly.",
          "bn": "সাহায্যকারীরা দ্রুত নোটটি দেখে।"
        },
        {
          "rule_bn": "সর্বদা সত্য: always",
          "en": "Teamwork is always the foundation.",
          "bn": "দলগত কাজই সবসময় ভিত্তি।"
        }
      ],
      "easy_tip_bn": "\"in a bright dress\" — পোশাক পরা বোঝাতে \"in\"ও ব্যবহার করা যায়!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি সবসময় আমার শিক্ষকদের সম্মান করি।",
        "expected_en": "I always respect my teachers.",
        "accepted_variants": [
          "I always respect my teacher."
        ],
        "required_keywords": [
          "always",
          "respect"
        ],
        "word_tiles": [
          "I",
          "always",
          "respect",
          "my",
          "teachers",
          "block",
          "positive"
        ]
      },
      {
        "prompt_bn": "দয়া করে রাস্তাটি বন্ধ করো না।",
        "expected_en": "Please don't block the path.",
        "accepted_variants": [
          "Please do not block the path."
        ],
        "required_keywords": [
          "block",
          "path"
        ],
        "word_tiles": [
          "Please",
          "don't",
          "block",
          "the",
          "path",
          "broken"
        ]
      },
      {
        "prompt_bn": "আমরা একটি আশাবাদী প্রতিক্রিয়া পাই।",
        "expected_en": "We get a positive response.",
        "accepted_variants": [
          "We receive a positive response."
        ],
        "required_keywords": [
          "positive",
          "response"
        ],
        "word_tiles": [
          "We",
          "get",
          "a",
          "positive",
          "response",
          "got",
          "message"
        ]
      },
      {
        "prompt_bn": "সে দরজার কাছে দাঁড়িয়ে আছে।",
        "expected_en": "He is standing near the door.",
        "accepted_variants": [
          "She is standing near the door."
        ],
        "required_keywords": [
          "standing",
          "door"
        ],
        "word_tiles": [
          "He",
          "is",
          "standing",
          "near",
          "the",
          "door",
          "behind"
        ]
      }
    ]
  },
  {
    "unit_id": "u061",
    "capstone_index": 0,
    "episode_title_en": "Unit 61 Story 1: Learning Online From Our Village",
    "episode_title_bn": "ইউনিট ৬১ গল্প ১: আমাদের গ্রাম থেকে অনলাইনে শেখা",
    "target_words": [
      "Trust",
      "Village",
      "Wake up",
      "Computer",
      "File",
      "Internet",
      "Mouse",
      "Online",
      "Search",
      "Website",
      "Wifi",
      "Chapter",
      "Consonant",
      "Paragraph",
      "Rhyme",
      "Vowel",
      "Crowded",
      "Deep",
      "Gas",
      "Loose"
    ],
    "story_lines": [
      {
        "en": "In our quiet village, I wake up early, trust my daily plan, and open one study file on our computer.",
        "bn": "আমাদের শান্ত গ্রামে আমি ভোরে জেগে উঠি, প্রতিদিনের পরিকল্পনায় বিশ্বাস করি এবং কম্পিউটারে একটি পড়ার ফাইল খুলি।",
        "used_words": [
          "Village",
          "Wake up",
          "Trust",
          "File",
          "Computer"
        ]
      },
      {
        "en": "With fast internet and steady Wifi, I move the black mouse online to search a safe learning website.",
        "bn": "দ্রুত ইন্টারনেট ও স্থির ওয়াইফাই দিয়ে আমি নিরাপদ শেখার ওয়েবসাইট খুঁজতে অনলাইনে কালো মাউসটি নাড়াই।",
        "used_words": [
          "Internet",
          "Wifi",
          "Mouse",
          "Online",
          "Search",
          "Website"
        ]
      },
      {
        "en": "Soon I read a short chapter. Its first paragraph explains every consonant, vowel, and playful rhyme clearly.",
        "bn": "শীঘ্রই আমি একটি ছোট অধ্যায় পড়ি। এর প্রথম অনুচ্ছেদ প্রতিটি ব্যঞ্জনবর্ণ, স্বরবর্ণ ও মজার ছন্দ স্পষ্টভাবে বোঝায়।",
        "used_words": [
          "Chapter",
          "Paragraph",
          "Consonant",
          "Vowel",
          "Rhyme"
        ]
      },
      {
        "en": "Later on a crowded bus, I spot one loose button as the driver presses the gas past a deep puddle.",
        "bn": "পরে ভিড়ের বাসে চালক একটি গভীর ডোবার পাশ দিয়ে অ্যাক্সিলারেটর চাপলে আমি একটি আলগা বোতাম দেখতে পাই।",
        "used_words": [
          "Crowded",
          "Loose",
          "Gas",
          "Deep"
        ]
      },
      {
        "en": "Even without strong Wifi on the road, deep focus keeps my English growing.",
        "bn": "রাস্তায় শক্ত ওয়াইফাই না থাকলেও গভীর মনোযোগ আমার ইংরেজি বাড়িয়ে চলে।",
        "used_words": [
          "Wifi",
          "Deep"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "সময়ের আগে \"at\", \"search for\", পড়ার শব্দগুলো (chapter / paragraph), ও \"a bit loose\" একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "সময়ের আগে: at",
          "en": "I wake up at six every morning.",
          "bn": "আমি প্রতিদিন সকাল ছয়টায় উঠি।"
        },
        {
          "rule_bn": "খোঁজা: search for",
          "en": "Searching for a good website.",
          "bn": "একটি ভালো ওয়েবসাইট খুঁজছি।"
        },
        {
          "rule_bn": "অল্প বোঝাতে: a bit",
          "en": "My shirt is a bit loose.",
          "bn": "আমার শার্টটি একটু ঢিলেঢালা।"
        },
        {
          "rule_bn": "দিয়ে ও ছাড়া: with / without",
          "en": "With Wifi / without Wifi.",
          "bn": "ওয়াইফাই দিয়ে / ওয়াইফাই ছাড়া।"
        }
      ],
      "easy_tip_bn": "\"search for\" = খুঁজে বেড়ানো, \"without\" = ছাড়া!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি প্রতিদিন সকাল ছয়টায় ঘুম থেকে উঠি।",
        "expected_en": "I wake up at six every morning.",
        "accepted_variants": [
          "Every morning I wake up at six."
        ],
        "required_keywords": [
          "wake up",
          "six",
          "morning"
        ],
        "word_tiles": [
          "I",
          "wake",
          "up",
          "at",
          "six",
          "every",
          "morning",
          "village"
        ]
      },
      {
        "prompt_bn": "আমি একটি ভালো ওয়েবসাইট খুঁজছি।",
        "expected_en": "I am searching for a good website.",
        "accepted_variants": [
          "I search for a good website."
        ],
        "required_keywords": [
          "website"
        ],
        "word_tiles": [
          "I",
          "am",
          "searching",
          "for",
          "a",
          "good",
          "website",
          "Wifi"
        ]
      },
      {
        "prompt_bn": "এই অধ্যায়টিতে একটি সুন্দর ছড়া আছে।",
        "expected_en": "This chapter has a nice rhyme.",
        "accepted_variants": [
          "There is a nice rhyme in this chapter."
        ],
        "required_keywords": [
          "chapter",
          "rhyme"
        ],
        "word_tiles": [
          "This",
          "chapter",
          "has",
          "a",
          "nice",
          "rhyme",
          "vowel"
        ]
      },
      {
        "prompt_bn": "বাজারটি আজ খুব ভিড়যুক্ত।",
        "expected_en": "The market is very crowded today.",
        "accepted_variants": [
          "The market is crowded today."
        ],
        "required_keywords": [
          "market",
          "crowded"
        ],
        "word_tiles": [
          "The",
          "market",
          "is",
          "very",
          "crowded",
          "today",
          "deep"
        ]
      }
    ]
  },
  {
    "unit_id": "u061",
    "capstone_index": 1,
    "episode_title_en": "Unit 61 Story 2: Offline Rhyme When Wifi Slows",
    "episode_title_bn": "ইউনিট ৬১ গল্প ২: ওয়াইফাই ধীর হলে ছড়া পড়া",
    "target_words": [
      "Trust",
      "Village",
      "Wake up",
      "Computer",
      "File",
      "Internet",
      "Mouse",
      "Online",
      "Search",
      "Website",
      "Wifi",
      "Chapter",
      "Consonant",
      "Paragraph",
      "Rhyme",
      "Vowel",
      "Crowded",
      "Deep",
      "Gas",
      "Loose"
    ],
    "story_lines": [
      {
        "en": "Even when our home Wifi and internet slow down, I trust my offline computer file to keep lessons moving.",
        "bn": "আমাদের বাসার ওয়াইফাই ও ইন্টারনেট ধীর হয়ে গেলেও পাঠ চালিয়ে যেতে আমি আমার অফলাইন কম্পিউটার ফাইলে বিশ্বাস করি।",
        "used_words": [
          "Wifi",
          "Internet",
          "Trust",
          "Computer",
          "File"
        ]
      },
      {
        "en": "Before the busy market gets crowded, I wake up in our village and stop using the mouse on every noisy website online.",
        "bn": "ব্যস্ত বাজারে ভিড় হওয়ার আগে আমি আমাদের গ্রামে ঘুম থেকে উঠি এবং অনলাইনে প্রতিটি কোলাহলপূর্ণ ওয়েবসাইটে মাউস ঘোরানো বন্ধ করি।",
        "used_words": [
          "Crowded",
          "Wake up",
          "Village",
          "Mouse",
          "Website",
          "Online"
        ]
      },
      {
        "en": "I skip a random search and read a calm chapter paragraph with one easy consonant, one bright vowel, and a fun rhyme.",
        "bn": "আমি এলোমেলো খোঁজ বাদ দিই এবং একটি সহজ ব্যঞ্জনবর্ণ, উজ্জ্বল স্বরবর্ণ ও মজার ছন্দসহ শান্ত অধ্যায়ের অনুচ্ছেদ পড়ি।",
        "used_words": [
          "Search",
          "Chapter",
          "Paragraph",
          "Consonant",
          "Vowel",
          "Rhyme"
        ]
      },
      {
        "en": "Later my dad drives carefully past a deep canal, checks a loose bag strap, and stops to check the gas.",
        "bn": "পরে বাবা একটি গভীর খালের পাশ দিয়ে সাবধানে গাড়ি চালান, আলগা ব্যাগের ফিতা দেখেন এবং গ্যাস দেখতে থামেন।",
        "used_words": [
          "Deep",
          "Loose",
          "Gas"
        ]
      },
      {
        "en": "Quiet habits beat fast screens when we want deep learning.",
        "bn": "গভীর শেখা চাইলে শান্ত অভ্যাস দ্রুত স্ক্রিনকে হারায়।",
        "used_words": [
          "Deep"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"This chapter has\", \"don't trust\", \"on the table\", ও \"a bit loose\" নিয়মগুলো একসাথে জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "না-বোধক: don't",
          "en": "I don't trust this file.",
          "bn": "আমি এই ফাইলটি বিশ্বাস করি না।"
        },
        {
          "rule_bn": "বিকল্প: instead of",
          "en": "Skip a random search.",
          "bn": "এলোমেলো খোঁজ বাদ দাও।"
        },
        {
          "rule_bn": "স্বরধ্বনির নিয়ম",
          "en": "One consonant and one vowel.",
          "bn": "একটি ব্যঞ্জনবর্ণ ও একটি স্বরবর্ণ।"
        },
        {
          "rule_bn": "এখনকার অবস্থা: is fast",
          "en": "Our Wifi is very fast today.",
          "bn": "আমাদের ওয়াইফাই আজ খুব দ্রুত।"
        }
      ],
      "easy_tip_bn": "\"vowel\" = স্বরবর্ণ (a, e, i, o, u), \"consonant\" = বাকি সব বর্ণ!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি এই ফাইলটি বিশ্বাস করি না।",
        "expected_en": "I don't trust this file.",
        "accepted_variants": [
          "I do not trust this file."
        ],
        "required_keywords": [
          "trust",
          "file"
        ],
        "word_tiles": [
          "I",
          "don't",
          "trust",
          "this",
          "file",
          "mouse",
          "online"
        ]
      },
      {
        "prompt_bn": "আমাদের ওয়াইফাই আজ খুব দ্রুত।",
        "expected_en": "Our Wifi is very fast today.",
        "accepted_variants": [
          "Our Wifi is fast today."
        ],
        "required_keywords": [
          "wifi",
          "fast"
        ],
        "word_tiles": [
          "Our",
          "Wifi",
          "is",
          "very",
          "fast",
          "today",
          "gas"
        ]
      },
      {
        "prompt_bn": "আমি এই ছোট অনুচ্ছেদটি পড়ছি।",
        "expected_en": "I am reading this short paragraph.",
        "accepted_variants": [
          "I read this short paragraph."
        ],
        "required_keywords": [
          "reading",
          "paragraph"
        ],
        "word_tiles": [
          "I",
          "am",
          "reading",
          "this",
          "short",
          "paragraph",
          "rhyme"
        ]
      },
      {
        "prompt_bn": "আমার শার্টটি একটু ঢিলেঢালা।",
        "expected_en": "My shirt is a bit loose.",
        "accepted_variants": [
          "My shirt is loose."
        ],
        "required_keywords": [
          "shirt",
          "loose"
        ],
        "word_tiles": [
          "My",
          "shirt",
          "is",
          "a",
          "bit",
          "loose",
          "deep"
        ]
      }
    ]
  },
  {
    "unit_id": "u062",
    "capstone_index": 0,
    "episode_title_en": "Unit 62 Story 1: Building Our Garden Stage Together",
    "episode_title_bn": "ইউনিট ৬২ গল্প ১: একসাথে আমাদের বাগানের মঞ্চ তৈরি",
    "target_words": [
      "Sharp",
      "Tight",
      "Wide",
      "Carpet",
      "Clay",
      "Ladder",
      "Mat",
      "Paintbrush",
      "Rubber",
      "Rug",
      "Basket",
      "Brick",
      "Cotton",
      "Rope",
      "Stone",
      "Wood",
      "Actor",
      "Actress",
      "Fisherman",
      "Postman"
    ],
    "story_lines": [
      {
        "en": "First we cover the wide carpet with a mat, roll up our rug, and shape soft clay with a tight apron.",
        "bn": "প্রথমে আমরা প্রশস্ত কার্পেটটি মাদুর দিয়ে ঢাকি, গালিচা গুটাই এবং আটসাঁট অ্যাপ্রন পরে নরম মাটি গড়ি।",
        "used_words": [
          "Wide",
          "Carpet",
          "Mat",
          "Rug",
          "Clay",
          "Tight"
        ]
      },
      {
        "en": "Dad keeps every sharp tool high up, climbs a ladder in rubber gloves, and paints the wood frame with a clean paintbrush.",
        "bn": "বাবা প্রতিটি ধারালো যন্ত্র ওপরে রাখেন, রবারের দস্তানা পরে মইয়ে ওঠেন এবং পরিষ্কার রঙের তুলি দিয়ে কাঠের ফ্রেম রঙ করেন।",
        "used_words": [
          "Sharp",
          "Ladder",
          "Rubber",
          "Wood",
          "Paintbrush"
        ]
      },
      {
        "en": "Outside in light cotton shirts, we carry each brick and stone inside a basket and mark a line with thin rope.",
        "bn": "বাইরে হালকা সুতির শার্ট পরে আমরা ঝুড়িতে প্রতিটি ইট ও পাথর বহন করি এবং পাতলা দড়ি দিয়ে একটি দাগ টানি।",
        "used_words": [
          "Cotton",
          "Brick",
          "Stone",
          "Basket",
          "Rope"
        ]
      },
      {
        "en": "On that stage, one actor plays a cheerful postman, and a clever actress plays a kind fisherman daughter.",
        "bn": "সেই মঞ্চে একজন অভিনেতা হাসিখুশি ডাকপিয়নের চরিত্র করে, এবং একজন দক্ষ অভিনেত্রী সদয় জেলের মেয়ের চরিত্র করে।",
        "used_words": [
          "Actor",
          "Postman",
          "Actress",
          "Fisherman"
        ]
      },
      {
        "en": "In the evening, everyone cheers loudly for our teamwork and wood stage.",
        "bn": "সন্ধ্যায় সবাই আমাদের দলগত কাজ ও কাঠের মঞ্চের জন্য জোরে হাততালি দেয়।",
        "used_words": [
          "Wood"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "বর্ণনার গুণ (sharp / tight / wide), \"Please give me\", \"full of\", ও \"made of\" একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "গুণ বলা: is + গুণ",
          "en": "This knife is very sharp.",
          "bn": "এই ছুরিটি খুব ধারালো।"
        },
        {
          "rule_bn": "কী দিয়ে তৈরি: made of",
          "en": "Make from strong wood.",
          "bn": "শক্ত কাঠ দিয়ে বানানো।"
        },
        {
          "rule_bn": "কোনো কিছু দিয়ে: with",
          "en": "Paints with a clean paintbrush.",
          "bn": "পরিষ্কার তুলি দিয়ে রঙ করে।"
        },
        {
          "rule_bn": "ভদ্র অনুরোধ: Please give me",
          "en": "Please give me the paintbrush.",
          "bn": "দয়া করে আমাকে তুলিটি দাও।"
        }
      ],
      "easy_tip_bn": "\"full of\" = ভর্তি/ভরা, \"made of\" = তৈরি!"
    },
    "conversions": [
      {
        "prompt_bn": "এই ছুরিটি খুব ধারালো।",
        "expected_en": "This knife is very sharp.",
        "accepted_variants": [
          "This knife is sharp."
        ],
        "required_keywords": [
          "knife",
          "sharp"
        ],
        "word_tiles": [
          "This",
          "knife",
          "is",
          "very",
          "sharp",
          "wide",
          "clay"
        ]
      },
      {
        "prompt_bn": "দয়া করে আমাকে রঙের তুলিটি দাও।",
        "expected_en": "Please give me the paintbrush.",
        "accepted_variants": [
          "Give me the paintbrush."
        ],
        "required_keywords": [
          "give",
          "paintbrush"
        ],
        "word_tiles": [
          "Please",
          "give",
          "me",
          "the",
          "paintbrush",
          "ladder",
          "mat"
        ]
      },
      {
        "prompt_bn": "ঝুড়িটি ফলের সাথে ভরা।",
        "expected_en": "The basket is full of fruit.",
        "accepted_variants": [
          "A basket is full of fruit."
        ],
        "required_keywords": [
          "basket",
          "full",
          "fruit"
        ],
        "word_tiles": [
          "The",
          "basket",
          "is",
          "full",
          "of",
          "fruit",
          "brick"
        ]
      },
      {
        "prompt_bn": "আমরা শক্ত কাঠ দিয়ে এই টেবিলটি বানাই।",
        "expected_en": "We make this table from strong wood.",
        "accepted_variants": [
          "We build this table from strong wood."
        ],
        "required_keywords": [
          "table",
          "wood"
        ],
        "word_tiles": [
          "We",
          "make",
          "this",
          "table",
          "from",
          "strong",
          "wood",
          "is",
          "made"
        ]
      }
    ]
  },
  {
    "unit_id": "u062",
    "capstone_index": 1,
    "episode_title_en": "Unit 62 Story 2: Postman, Fisherman, and Workshop Day",
    "episode_title_bn": "ইউনিট ৬২ গল্প ২: ডাকপিয়ন, জেলে ও কর্মশালার দিন",
    "target_words": [
      "Sharp",
      "Tight",
      "Wide",
      "Carpet",
      "Clay",
      "Ladder",
      "Mat",
      "Paintbrush",
      "Rubber",
      "Rug",
      "Basket",
      "Brick",
      "Cotton",
      "Rope",
      "Stone",
      "Wood",
      "Actor",
      "Actress",
      "Fisherman",
      "Postman"
    ],
    "story_lines": [
      {
        "en": "Every morning, our village postman walks down the wide stone lane beside a fisherman weaving a basket with strong rope.",
        "bn": "প্রতিদিন সকালে আমাদের গ্রামের ডাকপিয়ন একজন জেলের পাশ দিয়ে চওড়া পাথরের গলি ধরে হাঁটেন, যিনি শক্ত দড়ি দিয়ে ঝুড়ি বোনেন।",
        "used_words": [
          "Postman",
          "Wide",
          "Stone",
          "Fisherman",
          "Basket",
          "Rope"
        ]
      },
      {
        "en": "Inside our workshop in cotton clothes, we stack red brick and smooth wood and keep every sharp blade away.",
        "bn": "সুতির পোশাকে কর্মশালার ভেতরে আমরা লাল ইট ও মসৃণ কাঠ সাজাই এবং প্রতিটি ধারালো ব্লেড দূরে রাখি।",
        "used_words": [
          "Cotton",
          "Brick",
          "Wood",
          "Sharp"
        ]
      },
      {
        "en": "Near a woven mat, a soft rug, and a warm carpet, two kids shape tiny clay cups tied with tight tape labels.",
        "bn": "একটি বোনা মাদুর, নরম ছোট গালিচা ও উষ্ণ কার্পেটের কাছে দুটি শিশু শক্ত টেপের লেবেল লাগানো ছোট্ট মাটির কাপ গড়ে।",
        "used_words": [
          "Mat",
          "Rug",
          "Carpet",
          "Clay",
          "Tight"
        ]
      },
      {
        "en": "Dad leans a wooden ladder, wears rubber boots, and hands a paintbrush to an actor and actress preparing props.",
        "bn": "বাবা কাঠের মই হেলান দিয়ে রাখেন, রবারের বুট পরেন এবং নাটকের জিনিস বানানো একজন অভিনেতা ও অভিনেত্রীর হাতে তুলি দেন।",
        "used_words": [
          "Ladder",
          "Rubber",
          "Paintbrush",
          "Actor",
          "Actress"
        ]
      },
      {
        "en": "Together, tools and teamwork turn simple clay and wood into joyful art.",
        "bn": "একসাথে যন্ত্রপাতি ও দলগত কাজ সাধারণ মাটি ও কাঠকে আনন্দময় শিল্পে পরিণত করে।",
        "used_words": [
          "Clay",
          "Wood"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রতিদিনের কাজ, \"is wearing\", \"full of\", ও \"a bit tight\" ব্যবহার করে সহজ কর্মশালার গল্প তৈরি হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "নিয়মিত কাজ: -s",
          "en": "The postman brings letters daily.",
          "bn": "ডাকপিয়ন প্রতিদিন চিঠি আনেন।"
        },
        {
          "rule_bn": "পরিমাণ ও অল্প: a bit",
          "en": "This shoe is a bit tight.",
          "bn": "এই জুতাটি একটু আঁটসাঁট।"
        },
        {
          "rule_bn": "দিয়ে তৈরি/বাঁধা: with",
          "en": "Tie the box with rope.",
          "bn": "দড়ি দিয়ে বাক্সটি বাঁধো।"
        },
        {
          "rule_bn": "দুজন মানুষের কাজ",
          "en": "Two kids shape tiny clay cups.",
          "bn": "দুটি শিশু ছোট্ট মাটির কাপ গড়ে।"
        }
      ],
      "easy_tip_bn": "\"made of wood\" = কাঠের তৈরি, \"wearing cotton\" = সুতির পোশাক পরা!"
    },
    "conversions": [
      {
        "prompt_bn": "আমাদের বসার ঘরে একটি চওড়া কার্পেট আছে।",
        "expected_en": "We have a wide carpet in our room.",
        "accepted_variants": [
          "There is a wide carpet in our room."
        ],
        "required_keywords": [
          "wide",
          "carpet"
        ],
        "word_tiles": [
          "We",
          "have",
          "a",
          "wide",
          "carpet",
          "in",
          "our",
          "room",
          "rug"
        ]
      },
      {
        "prompt_bn": "বাবা এখন মইটি ব্যবহার করছেন।",
        "expected_en": "Dad is using the ladder now.",
        "accepted_variants": [
          "Father is using the ladder now."
        ],
        "required_keywords": [
          "using",
          "ladder"
        ],
        "word_tiles": [
          "Dad",
          "is",
          "using",
          "the",
          "ladder",
          "now",
          "rubber"
        ]
      },
      {
        "prompt_bn": "তুমি কি দড়ি দিয়ে বাক্সটি বাঁধতে পারো?",
        "expected_en": "Can you tie the box with rope?",
        "accepted_variants": [
          "Can you tie the box with a rope?"
        ],
        "required_keywords": [
          "can",
          "tie",
          "rope"
        ],
        "word_tiles": [
          "Can",
          "you",
          "tie",
          "the",
          "box",
          "with",
          "rope",
          "cotton"
        ]
      },
      {
        "prompt_bn": "সে একজন খুব ভালো অভিনেত্রী।",
        "expected_en": "She is a very good actress.",
        "accepted_variants": [
          "She is a good actress."
        ],
        "required_keywords": [
          "good",
          "actress"
        ],
        "word_tiles": [
          "She",
          "is",
          "a",
          "very",
          "good",
          "actress",
          "actor"
        ]
      }
    ]
  },
  {
    "unit_id": "u063",
    "capstone_index": 0,
    "episode_title_en": "Unit 63 Story 1: A Unique Festival Group Project",
    "episode_title_bn": "ইউনিট ৬৩ গল্প ১: একটি অনন্য উৎসবের দলবদ্ধ কাজ",
    "target_words": [
      "Design",
      "Draft box",
      "Fall in love",
      "Festival",
      "Freedom",
      "Giant",
      "Golden",
      "Meaning",
      "Particular",
      "Prior",
      "Record",
      "Safe space",
      "Taste",
      "Unique",
      "Victory",
      "Double-check",
      "Group project",
      "Hotel",
      "Message box",
      "Professional"
    ],
    "story_lines": [
      {
        "en": "Before our spring festival, Saima opens her draft box to polish a bright poster design that sparks freedom and makes guests fall in love with art.",
        "bn": "বসন্ত উৎসবের আগে সাইমা স্বাধীনতার অনুভূতি জাগানো ও অতিথিদের শিল্পের প্রেমে ফেলতে তার খসড়া বাক্স খুলে একটি উজ্জ্বল পোস্টার নকশা সুন্দর করে।",
        "used_words": [
          "Festival",
          "Draft box",
          "Design",
          "Freedom",
          "Fall in love"
        ]
      },
      {
        "en": "Checking one prior note, she explains the golden meaning of a giant lantern in one particular warm corner.",
        "bn": "একটি পূর্ববর্তী নোট দেখে নিয়ে সে একটি নির্দিষ্ট উষ্ণ কোণায় বিশাল লণ্ঠনের সোনালি অর্থ ব্যাখ্যা করে।",
        "used_words": [
          "Prior",
          "Golden",
          "Meaning",
          "Giant",
          "Particular"
        ]
      },
      {
        "en": "Our speaking club is a safe space where every unique taste can record a short voice clip and celebrate small victory.",
        "bn": "আমাদের স্পিকিং ক্লাব একটি নিরাপদ স্থান যেখানে প্রতিটি অনন্য রুচি ছোট ভয়েস ক্লিপ রেকর্ড করে ছোট বিজয় উদযাপন করতে পারে।",
        "used_words": [
          "Safe space",
          "Unique",
          "Taste",
          "Record",
          "Victory"
        ]
      },
      {
        "en": "After our group project about a local hotel, we always double-check our note inside the class message box.",
        "bn": "একটি স্থানীয় হোটেল নিয়ে দলীয় প্রকল্পের পর আমরা সবসময় ক্লাসের মেসেজ বাক্সে আমাদের নোট দুবার যাচাই করি।",
        "used_words": [
          "Group project",
          "Hotel",
          "Double-check",
          "Message box"
        ]
      },
      {
        "en": "Sending clear, professional updates builds real trust across the whole team.",
        "bn": "স্পষ্ট ও পেশাদার আপডেট পাঠানো পুরো দলের মধ্যে আসল বিশ্বাস গড়ে তোলে।",
        "used_words": [
          "Professional"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"at this festival\", \"What is the meaning of?\", \"a unique\" নিয়ম, ও \"your work\" একসাথে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "উৎসবের আগে: at",
          "en": "We have fun at this festival.",
          "bn": "আমরা এই উৎসবে আনন্দ করি।"
        },
        {
          "rule_bn": "a unique (ইউ উচ্চারণ)",
          "en": "Every unique taste.",
          "bn": "প্রতিটি অনন্য রুচি।"
        },
        {
          "rule_bn": "সবসময়ের অভ্যাস: always",
          "en": "We always double-check our note.",
          "bn": "আমরা সবসময় আমাদের নোট যাচাই করি।"
        },
        {
          "rule_bn": "কোনো কিছুর অর্থ: of",
          "en": "The meaning of a giant lantern.",
          "bn": "একটি বিশাল লণ্ঠনের অর্থ।"
        }
      ],
      "easy_tip_bn": "\"unique\"-এর আগে \"an\" নয়, সবসময় \"a unique\"!"
    },
    "conversions": [
      {
        "prompt_bn": "এই নকশাটি খুব সুন্দর ও সহজ।",
        "expected_en": "This design is very nice and simple.",
        "accepted_variants": [
          "That design is very nice and simple."
        ],
        "required_keywords": [
          "design",
          "simple"
        ],
        "word_tiles": [
          "This",
          "design",
          "is",
          "very",
          "nice",
          "and",
          "simple",
          "festival"
        ]
      },
      {
        "prompt_bn": "এই শব্দটির অর্থ কী?",
        "expected_en": "What is the meaning of this word?",
        "accepted_variants": [
          "What is this word meaning?"
        ],
        "required_keywords": [
          "meaning",
          "word"
        ],
        "word_tiles": [
          "What",
          "is",
          "the",
          "meaning",
          "of",
          "this",
          "word",
          "golden"
        ]
      },
      {
        "prompt_bn": "তার একটি ব্যতিক্রমী গল্পের রুচি আছে।",
        "expected_en": "She has a unique taste in stories.",
        "accepted_variants": [
          "He has a unique taste in stories."
        ],
        "required_keywords": [
          "unique",
          "taste"
        ],
        "word_tiles": [
          "She",
          "has",
          "a",
          "unique",
          "taste",
          "in",
          "stories",
          "victory"
        ]
      },
      {
        "prompt_bn": "দয়া করে তোমার কাজটি আবার যাচাই করো।",
        "expected_en": "Please double-check your work.",
        "accepted_variants": [
          "Double-check your work."
        ],
        "required_keywords": [
          "double-check",
          "work"
        ],
        "word_tiles": [
          "Please",
          "double-check",
          "your",
          "work",
          "hotel",
          "prior"
        ]
      }
    ]
  },
  {
    "unit_id": "u063",
    "capstone_index": 1,
    "episode_title_en": "Unit 63 Story 2: Victory Inside a Safe Space",
    "episode_title_bn": "ইউনিট ৬৩ গল্প ২: নিরাপদ স্থানের ভেতর বিজয়",
    "target_words": [
      "Design",
      "Draft box",
      "Fall in love",
      "Festival",
      "Freedom",
      "Giant",
      "Golden",
      "Meaning",
      "Particular",
      "Prior",
      "Record",
      "Safe space",
      "Taste",
      "Unique",
      "Victory",
      "Double-check",
      "Group project",
      "Hotel",
      "Message box",
      "Professional"
    ],
    "story_lines": [
      {
        "en": "For our group project near the city hotel, we create a warm safe space where learners record one clip and feel quiet freedom.",
        "bn": "শহরের হোটেলের কাছে আমাদের দলবদ্ধ কাজের জন্য আমরা একটি উষ্ণ নিরাপদ স্থান তৈরি করি যেখানে শিক্ষার্থীরা একটি ক্লিপ রেকর্ড করে ও শান্ত স্বাধীনতা অনুভব করে।",
        "used_words": [
          "Group project",
          "Hotel",
          "Safe space",
          "Record",
          "Freedom"
        ]
      },
      {
        "en": "Before each festival week, I check my draft box and message box to double-check every professional detail.",
        "bn": "প্রতিটি উৎসবের সপ্তাহের আগে আমি প্রতিটি পেশাদার তথ্য আবার যাচাই করতে আমার খসড়া বাক্স ও মেসেজ বাক্স দেখে নিই।",
        "used_words": [
          "Festival",
          "Draft box",
          "Message box",
          "Double-check",
          "Professional"
        ]
      },
      {
        "en": "Our prior plan uses one giant golden banner with a clean design that gives deep meaning to the event.",
        "bn": "আমাদের পূর্ববর্তী পরিকল্পনায় পরিষ্কার নকশাসহ একটি বিশাল সোনালি ব্যানার ব্যবহার হয় যা আয়োজনটিকে গভীর অর্থ দেয়।",
        "used_words": [
          "Prior",
          "Giant",
          "Golden",
          "Design",
          "Meaning"
        ]
      },
      {
        "en": "Everyone loves one particular song. Its unique taste helps even shy students fall in love with speaking.",
        "bn": "সবাই একটি নির্দিষ্ট গান ভালোবাসে। এর অনন্য স্বাদ লাজুক শিক্ষার্থীদেরও কথা বলতে ভালোবাসতে সাহায্য করে।",
        "used_words": [
          "Particular",
          "Unique",
          "Taste",
          "Fall in love"
        ]
      },
      {
        "en": "Cheering together on the final day feels like a true team victory.",
        "bn": "শেষ দিনে একসাথে উল্লাস করা একটি সত্যিকারের দলগত বিজয়ের মতো লাগে।",
        "used_words": [
          "Victory"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "চলমান কাজ (I am recording), \"our / my\", ও \"do a group project\" একসাথে জুড়ে দেওয়া হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "কাজটি: do a group project",
          "en": "We are doing a group project.",
          "bn": "আমরা একটি দলবদ্ধ কাজ করছি।"
        },
        {
          "rule_bn": "খসড়া বাক্সের ভেতর: in",
          "en": "I keep my notes in the draft box.",
          "bn": "আমি খসড়া বাক্সে নোট রাখি।"
        },
        {
          "rule_bn": "কারণ বলা: because",
          "en": "Its unique taste helps.",
          "bn": "এর অনন্য স্বাদ সাহায্য করে।"
        },
        {
          "rule_bn": "অভিনব: unique",
          "en": "A unique taste in stories.",
          "bn": "গল্পের একটি অনন্য রুচি।"
        }
      ],
      "easy_tip_bn": "\"double-check\" = দুইবার ভালো করে যাচাই করে নেওয়া!"
    },
    "conversions": [
      {
        "prompt_bn": "আমরা একটি দলবদ্ধ কাজ করছি।",
        "expected_en": "We are doing a group project.",
        "accepted_variants": [
          "We are working on a group project."
        ],
        "required_keywords": [
          "group project"
        ],
        "word_tiles": [
          "We",
          "are",
          "doing",
          "a",
          "group",
          "project",
          "design"
        ]
      },
      {
        "prompt_bn": "এই ক্লাসটি আমাদের জন্য একটি নিরাপদ স্থান।",
        "expected_en": "This class is a safe space for us.",
        "accepted_variants": [
          "Our class is a safe space for us."
        ],
        "required_keywords": [
          "safe space"
        ],
        "word_tiles": [
          "This",
          "class",
          "is",
          "a",
          "safe",
          "space",
          "for",
          "us",
          "freedom"
        ]
      },
      {
        "prompt_bn": "আমি এখন আমার কণ্ঠ রেকর্ড করছি।",
        "expected_en": "I am recording my voice now.",
        "accepted_variants": [
          "I record my voice now."
        ],
        "required_keywords": [
          "recording",
          "voice"
        ],
        "word_tiles": [
          "I",
          "am",
          "recording",
          "my",
          "voice",
          "now",
          "taste"
        ]
      },
      {
        "prompt_bn": "আমরা একটি বিশাল সোনালি চাঁদ দেখছি।",
        "expected_en": "We are looking at a giant golden moon.",
        "accepted_variants": [
          "We see a giant golden moon."
        ],
        "required_keywords": [
          "giant",
          "golden",
          "moon"
        ],
        "word_tiles": [
          "We",
          "are",
          "looking",
          "at",
          "a",
          "giant",
          "golden",
          "moon",
          "prior"
        ]
      }
    ]
  },
  {
    "unit_id": "u064",
    "capstone_index": 0,
    "episode_title_en": "Unit 64 Story 1: Vacation Market Stop Before the Airport",
    "episode_title_bn": "ইউনিট ৬৪ গল্প ১: বিমানবন্দরের আগে ছুটির বাজার",
    "target_words": [
      "Vacation",
      "Voice message",
      "Airport",
      "Motorcycle",
      "Seat",
      "Speed",
      "Area",
      "Bunch",
      "Dozen",
      "Kilogram",
      "Kilometer",
      "Liter",
      "Meter",
      "Garage",
      "Launch",
      "Parking",
      "Petrol",
      "Taxi",
      "Cabbage",
      "Carrot"
    ],
    "story_lines": [
      {
        "en": "For our vacation, we leave the brick garage by yellow taxi, pass a slow motorcycle, stop for petrol, and reach wide market parking.",
        "bn": "আমাদের ছুটির জন্য আমরা হলুদ ট্যাক্সিতে ইটের গ্যারেজ ছাড়ি, ধীর মোটরসাইকেল পার হই, পেট্রোলের জন্য থামি এবং প্রশস্ত বাজারের পার্কিংয়ে পৌঁছাই।",
        "used_words": [
          "Vacation",
          "Garage",
          "Taxi",
          "Motorcycle",
          "Petrol",
          "Parking"
        ]
      },
      {
        "en": "Walking at a calm speed through the clean area, Mom buys a bunch of bananas, a dozen eggs, and one kilogram of apples.",
        "bn": "পরিষ্কার এলাকায় শান্ত গতিতে হাঁটতে হাঁটতে মা এক থোকা কলা, এক ডজন ডিম ও এক কিলোগ্রাম আপেল কেনেন।",
        "used_words": [
          "Speed",
          "Area",
          "Bunch",
          "Dozen",
          "Kilogram"
        ]
      },
      {
        "en": "She adds one crisp cabbage, a sweet carrot, one liter of drinking water, and a short two meter rope.",
        "bn": "তিনি একটি টাটকা বাঁধাকপি, মিষ্টি গাজর, এক লিটার খাবার পানি এবং দুই মিটার ছোট দড়ি যোগ করেন।",
        "used_words": [
          "Cabbage",
          "Carrot",
          "Liter",
          "Meter"
        ]
      },
      {
        "en": "Just one kilometer past the river launch, we arrive right on time at the bright city airport.",
        "bn": "নদীর লঞ্চ থেকে মাত্র এক কিলোমিটার পেরিয়ে ঠিক সময়েই আমরা উজ্জ্বল শহরের বিমানবন্দরে পৌঁছে যাই।",
        "used_words": [
          "Kilometer",
          "Launch",
          "Airport"
        ]
      },
      {
        "en": "From my comfy window seat, I send one joyful voice message to Grandma on my trip.",
        "bn": "আমার আরামদায়ক জানালার আসন থেকে আমি ভ্রমণে দাদিকে একটি আনন্দময় ভয়েস মেসেজ পাঠাই।",
        "used_words": [
          "Seat",
          "Voice message"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "\"going to the airport\", পরিমাণ (a bunch of / one kilogram of), দূরত্ব (one kilometer away), ও \"Is there ... here?\" সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "পরিমাণ বলা: of",
          "en": "A bunch of bananas; one liter of water.",
          "bn": "এক থোকা কলা; এক লিটার পানি।"
        },
        {
          "rule_bn": "of ছাড়া: dozen",
          "en": "A dozen eggs.",
          "bn": "এক ডজন ডিম।"
        },
        {
          "rule_bn": "জায়গায় পৌঁছানো: at",
          "en": "Arrive at the bright city airport.",
          "bn": "উজ্জ্বল শহরের বিমানবন্দরে পৌঁছাই।"
        },
        {
          "rule_bn": "দূরত্ব ও গতি",
          "en": "One kilometer past; calm speed.",
          "bn": "এক কিলোমিটার পেরিয়ে; শান্ত গতি।"
        }
      ],
      "easy_tip_bn": "\"a dozen eggs\"-এ \"of\" নেই, কিন্তু \"kilogram / liter / bunch\"-এর পরে \"of\" বসে!"
    },
    "conversions": [
      {
        "prompt_bn": "আমরা এখন বিমানবন্দরে যাচ্ছি।",
        "expected_en": "We are going to the airport now.",
        "accepted_variants": [
          "We go to the airport now."
        ],
        "required_keywords": [
          "going",
          "airport"
        ],
        "word_tiles": [
          "We",
          "are",
          "going",
          "to",
          "the",
          "airport",
          "now",
          "seat"
        ]
      },
      {
        "prompt_bn": "আমার এক ডজন ডিম দরকার।",
        "expected_en": "I need a dozen eggs.",
        "accepted_variants": [
          "I need one dozen eggs."
        ],
        "required_keywords": [
          "need",
          "dozen",
          "eggs"
        ],
        "word_tiles": [
          "I",
          "need",
          "a",
          "dozen",
          "eggs",
          "bunch",
          "liter"
        ]
      },
      {
        "prompt_bn": "স্কুলটি এক কিলোমিটার দূরে।",
        "expected_en": "The school is one kilometer away.",
        "accepted_variants": [
          "Our school is one kilometer away."
        ],
        "required_keywords": [
          "school",
          "kilometer",
          "away"
        ],
        "word_tiles": [
          "The",
          "school",
          "is",
          "one",
          "kilometer",
          "away",
          "meter"
        ]
      },
      {
        "prompt_bn": "এখানে কি ভালো পার্কিং আছে?",
        "expected_en": "Is there good parking here?",
        "accepted_variants": [
          "Is there parking here?"
        ],
        "required_keywords": [
          "parking",
          "here"
        ],
        "word_tiles": [
          "Is",
          "there",
          "good",
          "parking",
          "here",
          "petrol",
          "taxi"
        ]
      }
    ]
  },
  {
    "unit_id": "u064",
    "capstone_index": 1,
    "episode_title_en": "Unit 64 Story 2: One Kilometer to the Evening Launch",
    "episode_title_bn": "ইউনিট ৬৪ গল্প ২: সন্ধ্যার লঞ্চের দিকে এক কিলোমিটার",
    "target_words": [
      "Vacation",
      "Voice message",
      "Airport",
      "Motorcycle",
      "Seat",
      "Speed",
      "Area",
      "Bunch",
      "Dozen",
      "Kilogram",
      "Kilometer",
      "Liter",
      "Meter",
      "Garage",
      "Launch",
      "Parking",
      "Petrol",
      "Taxi",
      "Cabbage",
      "Carrot"
    ],
    "story_lines": [
      {
        "en": "After our airport vacation, Dad checks our motorcycle inside the garage and fills petrol carefully.",
        "bn": "বিমানবন্দর ছুটির পর বাবা গ্যারেজের ভেতরে আমাদের মোটরসাইকেল দেখেন এবং সাবধানে পেট্রোল ভরেন।",
        "used_words": [
          "Airport",
          "Vacation",
          "Motorcycle",
          "Garage",
          "Petrol"
        ]
      },
      {
        "en": "We skip speeding and ride a taxi at safe speed to a quiet parking area one kilometer away.",
        "bn": "আমরা দ্রুত গতি এড়াই এবং এক কিলোমিটার দূরে একটি শান্ত পার্কিং এলাকায় নিরাপদ গতিতে ট্যাক্সিতে যাই।",
        "used_words": [
          "Taxi",
          "Speed",
          "Parking",
          "Area",
          "Kilometer"
        ]
      },
      {
        "en": "There Mom selects one kilogram of apples, a bunch of bananas, a dozen eggs, a cabbage, and a sweet orange carrot.",
        "bn": "সেখানে মা এক কেজি আপেল, এক থোকা কলা, এক ডজন ডিম, একটি বাঁধাকপি ও একটি মিষ্টি কমলা গাজর বেছে নেন।",
        "used_words": [
          "Kilogram",
          "Bunch",
          "Dozen",
          "Cabbage",
          "Carrot"
        ]
      },
      {
        "en": "We also grab one liter of water and a three meter cloth cord for the evening river launch.",
        "bn": "সন্ধ্যার নদীর লঞ্চের জন্য আমরা এক লিটার পানি ও তিন মিটার কাপড়ের দড়িও নিই।",
        "used_words": [
          "Liter",
          "Meter",
          "Launch"
        ]
      },
      {
        "en": "Sitting comfortably in my seat, I send a happy voice message telling everyone we are safely home.",
        "bn": "আমার আসনে আরামে বসে আমি একটি আনন্দের ভয়েস বার্তা পাঠিয়ে সবাইকে জানাই যে আমরা নিরাপদে বাড়ি ফিরছি।",
        "used_words": [
          "Seat",
          "Voice message"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A1 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "পরিবহনের সাথে \"by / on / inside\", পরিমাণ একক (liter / meter / kilogram), ও \"I can send\" নিয়ম একসাথে দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "ভেতরে ও গতি: inside / at",
          "en": "Inside the garage at safe speed.",
          "bn": "গ্যারেজের ভেতরে নিরাপদ গতিতে।"
        },
        {
          "rule_bn": "দূরত্ব: away",
          "en": "One kilometer away.",
          "bn": "এক কিলোমিটার দূরে।"
        },
        {
          "rule_bn": "পরিমাণ বলা: of",
          "en": "One liter of water.",
          "bn": "এক লিটার পানি।"
        },
        {
          "rule_bn": "সামর্থ্য: can",
          "en": "I can send a voice message.",
          "bn": "আমি একটি ভয়েস বার্তা পাঠাতে পারি।"
        }
      ],
      "easy_tip_bn": "\"at safe speed\" = নিরাপদ গতিতে, \"one kilometer away\" = এক কিলোমিটার দূরে!"
    },
    "conversions": [
      {
        "prompt_bn": "দয়া করে আমাকে এক কেজি আপেল দাও।",
        "expected_en": "Please give me one kilogram of apples.",
        "accepted_variants": [
          "Please give me a kilogram of apples."
        ],
        "required_keywords": [
          "kilogram",
          "apples"
        ],
        "word_tiles": [
          "Please",
          "give",
          "me",
          "one",
          "kilogram",
          "of",
          "apples",
          "bunch"
        ]
      },
      {
        "prompt_bn": "আমার এক লিটার পানি দরকার।",
        "expected_en": "I need one liter of water.",
        "accepted_variants": [
          "I need a liter of water."
        ],
        "required_keywords": [
          "liter",
          "water"
        ],
        "word_tiles": [
          "I",
          "need",
          "one",
          "liter",
          "of",
          "water",
          "meter"
        ]
      },
      {
        "prompt_bn": "আমি একটি তাজা বাঁধাকপি ও গাজর কিনছি।",
        "expected_en": "I am buying a fresh cabbage and a carrot.",
        "accepted_variants": [
          "I am buying a cabbage and a carrot."
        ],
        "required_keywords": [
          "cabbage",
          "carrot"
        ],
        "word_tiles": [
          "I",
          "am",
          "buying",
          "a",
          "fresh",
          "cabbage",
          "and",
          "a",
          "carrot",
          "taxi"
        ]
      },
      {
        "prompt_bn": "আমি একটি ভয়েস বার্তা পাঠাতে পারি।",
        "expected_en": "I can send a voice message.",
        "accepted_variants": [
          "I can send you a voice message."
        ],
        "required_keywords": [
          "can",
          "voice message"
        ],
        "word_tiles": [
          "I",
          "can",
          "send",
          "a",
          "voice",
          "message",
          "seat"
        ]
      }
    ]
  },
  {
    "unit_id": "u065",
    "capstone_index": 0,
    "episode_title_en": "Unit 65 Story 1: Fruit Feast at the Artist Apartment",
    "episode_title_bn": "ইউনিট ৬৫ গল্প ১: শিল্পীর ফ্ল্যাটে ফলের ভোজ",
    "target_words": [
      "Cauliflower",
      "Coconut",
      "Cucumber",
      "Flour",
      "Grapes",
      "Guava",
      "Lemon",
      "Papaya",
      "Peanut",
      "Peas",
      "Watermelon",
      "Office",
      "Alone",
      "Apartment",
      "Artist",
      "Clear",
      "Cycle",
      "Dead",
      "Drop",
      "Entry"
    ],
    "story_lines": [
      {
        "en": "From her office, my artist aunt welcomes us into her cozy apartment and never eats alone.",
        "bn": "তার অফিস থেকে এসে আমার শিল্পী খালা আমাদের তার আরামদায়ক অ্যাপার্টমেন্টে স্বাগত জানান এবং কখনো একা খান না।",
        "used_words": [
          "Office",
          "Artist",
          "Apartment",
          "Alone"
        ]
      },
      {
        "en": "In her kitchen sit fresh cauliflower, crisp cucumber, green peas, wheat flour, and a cool green coconut.",
        "bn": "তার রান্নাঘরে রাখা আছে তাজা ফুলকপি, টাটকা শসা, সবুজ মটরশুঁটি, গমের ময়দা এবং একটি ঠান্ডা সবুজ ডাব।",
        "used_words": [
          "Cauliflower",
          "Cucumber",
          "Peas",
          "Flour",
          "Coconut"
        ]
      },
      {
        "en": "We slice sweet watermelon, ripe papaya, and fresh guava with two drops of sour lemon beside purple grapes and crunchy peanut snacks.",
        "bn": "আমরা বেগুনি আঙ্গুর ও মচমচে চীনাবাদামের নাশতার পাশে দুই ফোঁটা টক লেবু দিয়ে মিষ্টি তরমুজ, পাকা পেঁপে ও তাজা পেয়ারা কাটি।",
        "used_words": [
          "Watermelon",
          "Papaya",
          "Guava",
          "Lemon",
          "Grapes",
          "Peanut"
        ]
      },
      {
        "en": "Before my phone battery goes dead, I admire one bright rain drop outside and write a short journal entry.",
        "bn": "আমার ফোনের ব্যাটারি বন্ধ হওয়ার আগে আমি বাইরে একটি উজ্জ্বল বৃষ্টির ফোঁটা দেখি এবং একটি ছোট দিনপঞ্জি লিখি।",
        "used_words": [
          "Dead",
          "Drop",
          "Entry"
        ]
      },
      {
        "en": "With such a clear daily study cycle, we finish all of A1 smiling and proud!",
        "bn": "এমন পরিষ্কার প্রতিদিনের পড়ার চক্র নিয়ে আমরা হাসতে হাসতে ও গর্বের সাথে পুরো A1 শেষ করি!",
        "used_words": [
          "Clear",
          "Cycle"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "পুরো A1 এর সহজ গ্রামার রিভিউ",
      "summary_bn": "পুরো গল্পটি \"some flour\" (অগণনীয়), \"in an apartment / at the office\", \"I am writing\", এবং সব A1 অভ্যাস একসাথে মিলিয়ে সাজানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "অগণনীয় খাবার: some",
          "en": "We need some flour and a coconut.",
          "bn": "আমাদের একটু ময়দা ও একটি ডাব দরকার।"
        },
        {
          "rule_bn": "বাসা ও অফিস: in / at",
          "en": "In an apartment; at the office.",
          "bn": "একটি ফ্ল্যাটে; অফিসে।"
        },
        {
          "rule_bn": "কখনো না: never",
          "en": "She never eats alone.",
          "bn": "তিনি কখনো একা খান না।"
        },
        {
          "rule_bn": "এখন ও নিয়মিত: am writing / write",
          "en": "I write a short journal entry.",
          "bn": "আমি একটি ছোট দিনপঞ্জি লিখি।"
        }
      ],
      "easy_tip_bn": "অভিনন্দন! A1-এর সব ৩৮টি ইউনিট ও ৭৬টি পূর্ণ গল্পের জন্য তুমি এখন দারুণভাবে প্রস্তুত!"
    },
    "conversions": [
      {
        "prompt_bn": "আমাদের একটু ময়দা ও একটি ডাব দরকার।",
        "expected_en": "We need some flour and a coconut.",
        "accepted_variants": [
          "We need flour and a coconut."
        ],
        "required_keywords": [
          "flour",
          "coconut"
        ],
        "word_tiles": [
          "We",
          "need",
          "some",
          "flour",
          "and",
          "a",
          "coconut",
          "grapes"
        ]
      },
      {
        "prompt_bn": "আমি একটি তাজা পেয়ারা ও পেঁপে খাচ্ছি।",
        "expected_en": "I am eating a fresh guava and papaya.",
        "accepted_variants": [
          "I am eating a guava and a papaya."
        ],
        "required_keywords": [
          "guava",
          "papaya"
        ],
        "word_tiles": [
          "I",
          "am",
          "eating",
          "a",
          "fresh",
          "guava",
          "and",
          "papaya",
          "lemon"
        ]
      },
      {
        "prompt_bn": "আমার খালা একটি শান্ত ফ্ল্যাটে থাকেন।",
        "expected_en": "My aunt lives in a quiet apartment.",
        "accepted_variants": [
          "My aunt lives in a calm apartment."
        ],
        "required_keywords": [
          "lives",
          "apartment"
        ],
        "word_tiles": [
          "My",
          "aunt",
          "lives",
          "in",
          "a",
          "quiet",
          "apartment",
          "office"
        ]
      },
      {
        "prompt_bn": "আজ আকাশটি খুব পরিষ্কার।",
        "expected_en": "The sky is very clear today.",
        "accepted_variants": [
          "The sky is clear today."
        ],
        "required_keywords": [
          "sky",
          "clear",
          "today"
        ],
        "word_tiles": [
          "The",
          "sky",
          "is",
          "very",
          "clear",
          "today",
          "drop"
        ]
      }
    ]
  },
  {
    "unit_id": "u065",
    "capstone_index": 1,
    "episode_title_en": "Unit 65 Story 2: A Clear Final Entry to Celebrate A1",
    "episode_title_bn": "ইউনিট ৬৫ গল্প ২: A1 উদযাপনে পরিষ্কার শেষ দিনপঞ্জি",
    "target_words": [
      "Cauliflower",
      "Coconut",
      "Cucumber",
      "Flour",
      "Grapes",
      "Guava",
      "Lemon",
      "Papaya",
      "Peanut",
      "Peas",
      "Watermelon",
      "Office",
      "Alone",
      "Apartment",
      "Artist",
      "Clear",
      "Cycle",
      "Dead",
      "Drop",
      "Entry"
    ],
    "story_lines": [
      {
        "en": "Before my tablet goes dead tonight, I watch a clear rain drop outside my apartment window and smile at one artist painting nearby.",
        "bn": "আজ রাতে আমার ট্যাবলেট বন্ধ হওয়ার আগে আমি ফ্ল্যাটের জানালার বাইরে একটি পরিষ্কার বৃষ্টির ফোঁটা দেখি এবং কাছে একজন শিল্পীকে আঁকতে দেখে হাসি।",
        "used_words": [
          "Dead",
          "Clear",
          "Drop",
          "Apartment",
          "Artist"
        ]
      },
      {
        "en": "At home from the office, Mom never cooks alone; we prepare cauliflower, green peas, fresh cucumber, and soft bread flour together.",
        "bn": "অফিস থেকে বাসায় মা কখনো একা রান্না করেন না; আমরা একসাথে ফুলকপি, সবুজ মটর, তাজা শসা ও নরম রুটির আটা প্রস্তুত করি।",
        "used_words": [
          "Office",
          "Alone",
          "Cauliflower",
          "Peas",
          "Cucumber",
          "Flour"
        ]
      },
      {
        "en": "Beside a cold coconut, we share juicy watermelon, ripe papaya, crisp guava, purple grapes, sweet lemon, and one crunchy peanut bowl.",
        "bn": "একটি ঠান্ডা ডাবের পাশে আমরা রসালো তরমুজ, পাকা পেঁপে, টাটকা পেয়ারা, বেগুনি আঙ্গুর, মিষ্টি লেবু ও মচমচে চীনাবাদামের বাটি ভাগ করি।",
        "used_words": [
          "Coconut",
          "Watermelon",
          "Papaya",
          "Guava",
          "Grapes",
          "Lemon",
          "Peanut"
        ]
      },
      {
        "en": "Every meal reminds me how a small healthy cycle makes study days joyful and calm.",
        "bn": "প্রতিটি খাবার আমাকে মনে করিয়ে দেয় কীভাবে একটি ছোট স্বাস্থ্যকর চক্র পড়ার দিনগুলোকে আনন্দময় ও শান্ত করে তোলে।",
        "used_words": [
          "Cycle"
        ]
      },
      {
        "en": "Now I finish my final A1 journal entry with pride and look forward to A2!",
        "bn": "এখন আমি গর্বের সাথে আমার শেষ A1 দিনপঞ্জি লিখি এবং A2-এর দিকে তাকিয়ে থাকি!",
        "used_words": [
          "Entry"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "পুরো A1 যাত্রার চূড়ান্ত গ্রামার ঝালাই",
      "summary_bn": "প্রতিদিনের কাজ, এখনকার কাজ (-ing), প্রশ্ন (Do / Does), সামর্থ্য (can), ও মালিকানা — সবকিছু একসাথে ব্যবহার হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "প্রশ্ন: Do you / Does she",
          "en": "Does she work alone at the office?",
          "bn": "সে কি অফিসে একা কাজ করে?"
        },
        {
          "rule_bn": "চলমান কাজ: -ing",
          "en": "I am writing a new entry now.",
          "bn": "আমি এখন একটি নতুন দিনপঞ্জি লিখছি।"
        },
        {
          "rule_bn": "অভ্যাস: often / never",
          "en": "Mom never cooks alone.",
          "bn": "মা কখনো একা রান্না করেন না।"
        },
        {
          "rule_bn": "স্বাদ ও গুণ: but / and",
          "en": "The lemon is sour but fresh.",
          "bn": "লেবুটি টক কিন্তু তাজা।"
        }
      ],
      "easy_tip_bn": "প্রতিদিন একটু করে পড়ার চক্র (cycle) ধরে রাখলে ইংরেজি সাবলীল হওয়া একদম সহজ!"
    },
    "conversions": [
      {
        "prompt_bn": "তুমি কি মিষ্টি আঙ্গুর পছন্দ করো?",
        "expected_en": "Do you like sweet grapes?",
        "accepted_variants": [
          "Do you like grapes?"
        ],
        "required_keywords": [
          "like",
          "grapes"
        ],
        "word_tiles": [
          "Do",
          "you",
          "like",
          "sweet",
          "grapes",
          "flour",
          "peas"
        ]
      },
      {
        "prompt_bn": "আমরা একটি ঠান্ডা তরমুজ ভাগ করে খাচ্ছি।",
        "expected_en": "We are sharing a cold watermelon.",
        "accepted_variants": [
          "We share a cold watermelon."
        ],
        "required_keywords": [
          "sharing",
          "watermelon"
        ],
        "word_tiles": [
          "We",
          "are",
          "sharing",
          "a",
          "cold",
          "watermelon",
          "alone"
        ]
      },
      {
        "prompt_bn": "সে কি অফিসে একা কাজ করে?",
        "expected_en": "Does she work alone at the office?",
        "accepted_variants": [
          "Does he work alone at the office?"
        ],
        "required_keywords": [
          "alone",
          "office"
        ],
        "word_tiles": [
          "Does",
          "she",
          "work",
          "alone",
          "at",
          "the",
          "office",
          "artist"
        ]
      },
      {
        "prompt_bn": "আমি এখন একটি নতুন দিনপঞ্জি লিখছি।",
        "expected_en": "I am writing a new entry now.",
        "accepted_variants": [
          "I write a new entry now."
        ],
        "required_keywords": [
          "writing",
          "entry"
        ],
        "word_tiles": [
          "I",
          "am",
          "writing",
          "a",
          "new",
          "entry",
          "now",
          "cycle"
        ]
      }
    ]
  }
];
