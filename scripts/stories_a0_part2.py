"""
stories_a0_part2.py — Stories & Conversions for Units 8–14 (28 Batches)
=======================================================================
"""

from story_helpers import make_word_tiles

STORIES_PART_2 = [
    # ── UNIT 8: DAILY ROUTINES & SEASONS ──
    {
        "unit_id": "u008",
        "batch_index": 0,
        "episode_title_en": "Episode 1: The Active Morning Routine",
        "episode_title_bn": "পর্ব ১: কর্মচঞ্চল সকালের শুরু",
        "target_words": ["Need", "Open", "Run", "Sit", "Sleep"],
        "story_lines": [
            {
                "en": "You need a good night of restful sleep to feel fresh.",
                "bn": "পরদিন সতেজ বোধ করতে রাতে ভালো ঘুম প্রয়োজন।",
                "used_words": ["Need", "Sleep"]
            },
            {
                "en": "Open your bedroom window to let in the early breeze.",
                "bn": "সকালের নির্মল বাতাস আসার জন্য শোবার ঘরের জানালাটি খুলুন।",
                "used_words": ["Open"]
            },
            {
                "en": "He went to the park for a brisk morning run.",
                "bn": "সে সকালের হালকা দৌড়ের জন্য পার্কে গেল।",
                "used_words": ["Run"]
            },
            {
                "en": "After exercising, he decided to sit on a quiet wooden bench.",
                "bn": "ব্যায়ামের পর সে একটি শান্ত কাঠের বেঞ্চে বসার সিদ্ধান্ত নিল।",
                "used_words": ["Sit"]
            },
            {
                "en": "A healthy daily habit ensures peaceful sleep every night.",
                "bn": "স্বাস্থ্যকর দৈনন্দিন অভ্যাস প্রতি রাতে শান্তিময় ঘুম নিশ্চিত করে।",
                "used_words": ["Sleep"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "দরজাটি খোলো।",
                "expected_en": "Open the door.",
                "accepted_variants": ["Please open the door."],
                "required_keywords": ["open", "door"],
                "word_tiles": make_word_tiles("Open the door.", ["sit", "run", "sleep"], seed=201)
            },
            {
                "prompt_bn": "চেয়ারে বসো।",
                "expected_en": "Sit on the chair.",
                "accepted_variants": ["Sit down on the chair."],
                "required_keywords": ["sit", "chair"],
                "word_tiles": make_word_tiles("Sit on the chair.", ["run", "sleep", "need"], seed=202)
            },
            {
                "prompt_bn": "আমার সাহায্য প্রয়োজন।",
                "expected_en": "I need help.",
                "accepted_variants": ["I need some help."],
                "required_keywords": ["need", "help"],
                "word_tiles": make_word_tiles("I need help.", ["open", "sit", "run"], seed=203)
            }
        ]
    },
    {
        "unit_id": "u008",
        "batch_index": 1,
        "episode_title_en": "Episode 2: Walking and Communicating",
        "episode_title_bn": "পর্ব ২: হাঁটাচলা ও কথোপকথন",
        "target_words": ["Speak", "Stop", "Take", "Walk", "Want"],
        "story_lines": [
            {
                "en": "I want to improve my spoken English every single day.",
                "bn": "আমি প্রতিদিন আমার স্পোকেন ইংলিশের উন্নতি করতে চাই।",
                "used_words": ["Want"]
            },
            {
                "en": "Take time to practice pronunciation out loud.",
                "bn": "জোরে জোরে উচ্চারণ অনুশীলনের জন্য কিছুটা সময় নিন।",
                "used_words": ["Take"]
            },
            {
                "en": "Never fear making small mistakes when you speak English.",
                "bn": "ইংরেজি বলার সময় ছোটখাটো ভুলের ভয় করবেন না।",
                "used_words": ["Speak"]
            },
            {
                "en": "Let us walk together along the quiet campus avenue.",
                "bn": "চলুন ক্যাম্পাসের শান্ত পথ ধরে আমরা একসাথে হাঁটি।",
                "used_words": ["Walk"]
            },
            {
                "en": "Do not stop practicing until you feel natural and fluent.",
                "bn": "যতক্ষণ না সাবলীল মনে হয় ততক্ষণ অনুশীলন বন্ধ করবেন না।",
                "used_words": ["Stop"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি ইংরেজি বলতে চাই।",
                "expected_en": "I want to speak English.",
                "accepted_variants": ["I want to speak in English."],
                "required_keywords": ["want", "speak", "english"],
                "word_tiles": make_word_tiles("I want to speak English.", ["walk", "stop", "take"], seed=204)
            },
            {
                "prompt_bn": "এখানে একটু থামো।",
                "expected_en": "Stop here for a moment.",
                "accepted_variants": ["Stop here.", "Please stop here."],
                "required_keywords": ["stop", "here"],
                "word_tiles": make_word_tiles("Stop here for a moment.", ["walk", "take", "speak"], seed=205)
            },
            {
                "prompt_bn": "চলুন হাঁটতে যাই।",
                "expected_en": "Let us go for a walk.",
                "accepted_variants": ["Let's go for a walk."],
                "required_keywords": ["walk", "go"],
                "word_tiles": make_word_tiles("Let us go for a walk.", ["speak", "stop", "want"], seed=206)
            }
        ]
    },
    {
        "unit_id": "u008",
        "batch_index": 2,
        "episode_title_en": "Episode 3: Planning Across the Year",
        "episode_title_bn": "পর্ব ৩: বছরের বিভিন্ন মাসের পরিকল্পনা",
        "target_words": ["Write", "April", "August", "December", "February"],
        "story_lines": [
            {
                "en": "Write down your key annual goals in your study notebook.",
                "bn": "পড়ার খাতায় আপনার বছরের প্রধান লক্ষ্যগুলো লিখে রাখুন।",
                "used_words": ["Write"]
            },
            {
                "en": "In February, we celebrate Mother Language Day with flowers.",
                "bn": "ফেব্রুয়ারি মাসে আমরা ফুল দিয়ে মাতৃভাষা দিবস উদযাপন করি।",
                "used_words": ["February"]
            },
            {
                "en": "Pohela Boishakh welcomes the Bengali New Year in April.",
                "bn": "এপ্রিল মাসে পহেলা বৈশাখ বাংলা নববর্ষকে স্বাগত জানায়।",
                "used_words": ["April"]
            },
            {
                "en": "Heavy monsoon showers fill rural rivers in August.",
                "bn": "আগস্ট মাসে মুষলধারে বর্ষার বৃষ্টি গ্রামীণ নদীগুলো ভরিয়ে তোলে।",
                "used_words": ["August"]
            },
            {
                "en": "Chilly breezes and fragrant blooms arrive in December.",
                "bn": "ডিসেম্বর মাসে মিষ্টি শীতের বাতাস ও সুন্দর ফুলের আগমন ঘটে।",
                "used_words": ["December"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "খাতায় তোমার নাম লেখো।",
                "expected_en": "Write your name in the notebook.",
                "accepted_variants": ["Write your name in the book."],
                "required_keywords": ["write", "name"],
                "word_tiles": make_word_tiles("Write your name in the notebook.", ["april", "december", "read"], seed=207)
            },
            {
                "prompt_bn": "ডিসেম্বর হলো বছরের শেষ মাস।",
                "expected_en": "December is the last month of the year.",
                "accepted_variants": ["December is the final month of the year."],
                "required_keywords": ["december", "month", "year"],
                "word_tiles": make_word_tiles("December is the last month of the year.", ["february", "write", "april"], seed=208)
            },
            {
                "prompt_bn": "একুশে ফেব্রুয়ারি আন্তর্জাতিক মাতৃভাষা দিবস।",
                "expected_en": "February twenty-first is International Mother Language Day.",
                "accepted_variants": ["February 21 is International Mother Language Day."],
                "required_keywords": ["february", "language", "day"],
                "word_tiles": make_word_tiles("February twenty-first is International Mother Language Day.", ["august", "april", "write"], seed=209)
            }
        ]
    },
    {
        "unit_id": "u008",
        "batch_index": 3,
        "episode_title_en": "Episode 4: The Changing Weather Months",
        "episode_title_bn": "পর্ব ৪: ঋতু পরিবর্তনের মাসগুলো",
        "target_words": ["January", "July", "June", "March", "May"],
        "story_lines": [
            {
                "en": "January is usually the coldest month across the northern plains.",
                "bn": "জানুয়ারি সাধারণত উত্তরাঞ্চলে বছরের সবচেয়ে শীতল মাস।",
                "used_words": ["January"]
            },
            {
                "en": "March brings pleasant springtime breezes and singing birds.",
                "bn": "মার্চ মাসে মনোরম বসন্তের হাওয়া ও কোকিলের গান শোনা যায়।",
                "used_words": ["March"]
            },
            {
                "en": "May days grow warm and sweet mangoes begin to ripen.",
                "bn": "মে মাসে দিন গরম হতে থাকে এবং সুস্বাদু আম পাকতে শুরু করে।",
                "used_words": ["May"]
            },
            {
                "en": "The summer monsoon rain typically arrives in June.",
                "bn": "গ্রীষ্মের বর্ষার বৃষ্টি সাধারণত জুন মাসে এসে হাজির হয়।",
                "used_words": ["June"]
            },
            {
                "en": "By July, green paddy fields are submerged in nutrient silt.",
                "bn": "জুলাই মাসের মধ্যে সবুজ ধানের জমিগুলো পলিমাটিতে সমৃদ্ধ হয়।",
                "used_words": ["July"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "জানুয়ারি খুব ঠান্ডা একটি মাস।",
                "expected_en": "January is a very cold month.",
                "accepted_variants": ["January is very cold."],
                "required_keywords": ["january", "cold", "month"],
                "word_tiles": make_word_tiles("January is a very cold month.", ["june", "july", "warm"], seed=210)
            },
            {
                "prompt_bn": "বর্ষাকাল জুন মাসে শুরু হয়।",
                "expected_en": "The rainy season starts in June.",
                "accepted_variants": ["The monsoon starts in June."],
                "required_keywords": ["rainy", "june"],
                "word_tiles": make_word_tiles("The rainy season starts in June.", ["march", "may", "january"], seed=211)
            },
            {
                "prompt_bn": "মার্চে বসন্তকাল আসে।",
                "expected_en": "Spring comes in March.",
                "accepted_variants": ["Springtime arrives in March."],
                "required_keywords": ["spring", "march"],
                "word_tiles": make_word_tiles("Spring comes in March.", ["july", "may", "winter"], seed=212)
            }
        ]
    },

    # ── UNIT 9: DESCRIPTIVE ADJECTIVES ──
    {
        "unit_id": "u009",
        "batch_index": 0,
        "episode_title_en": "Episode 1: Autumn Months and the Morning Sun",
        "episode_title_bn": "পর্ব ১: শরতের দিন ও ভোরের সূর্য",
        "target_words": ["November", "October", "September", "Watch", "Bright"],
        "story_lines": [
            {
                "en": "White floating clouds drift across the blue sky in September.",
                "bn": "সেপ্টেম্বর মাসে নীল আকাশে সাদা মেঘের ভেলা ভেসে বেড়ায়।",
                "used_words": ["September"]
            },
            {
                "en": "The festive autumn air turns crisp in October.",
                "bn": "অক্টোবর মাসে শরতের উৎসবমুখর হাওয়ায় হালকা ঠান্ডা আমেজ আসে।",
                "used_words": ["October"]
            },
            {
                "en": "Winter vegetables begin filling the local market in November.",
                "bn": "নভেম্বর মাসে স্থানীয় বাজারে শীতের তাজা সবজির সমাহার ঘটে।",
                "used_words": ["November"]
            },
            {
                "en": "He checked his silver wrist watch to see the exact time.",
                "bn": "সঠিক সময় দেখতে সে তার রুপালি হাতঘড়ির দিকে তাকাল।",
                "used_words": ["Watch"]
            },
            {
                "en": "The bright morning sun rose over the horizon.",
                "bn": "দিগন্তের ওপর দিয়ে ভোরের উজ্জ্বল রোদ ছড়িয়ে পড়ল।",
                "used_words": ["Bright"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "সূর্য খুব উজ্জ্বল।",
                "expected_en": "The sun is very bright.",
                "accepted_variants": ["The sun shines bright."],
                "required_keywords": ["sun", "bright"],
                "word_tiles": make_word_tiles("The sun is very bright.", ["watch", "october", "dark"], seed=213)
            },
            {
                "prompt_bn": "ঘড়িতে এখন কয়টা বাজে?",
                "expected_en": "What time is on the watch?",
                "accepted_variants": ["What time is it on your watch?"],
                "required_keywords": ["time", "watch"],
                "word_tiles": make_word_tiles("What time is on the watch?", ["bright", "september", "clock"], seed=214)
            },
            {
                "prompt_bn": "নভেম্বরে শীত শুরু হয়।",
                "expected_en": "Winter begins in November.",
                "accepted_variants": ["Winter starts in November."],
                "required_keywords": ["winter", "november"],
                "word_tiles": make_word_tiles("Winter begins in November.", ["watch", "bright", "summer"], seed=215)
            }
        ]
    },
    {
        "unit_id": "u009",
        "batch_index": 1,
        "episode_title_en": "Episode 2: A Busy Day at the Neighborhood Fair",
        "episode_title_bn": "পর্ব ২: পাড়ার মেলায় ব্যস্ত দুপুর",
        "target_words": ["Busy", "Cheap", "Cool", "False", "Fat"],
        "story_lines": [
            {
                "en": "The street fair was filled with busy shopkeepers and customers.",
                "bn": "রাস্তার মেলাটি ব্যস্ত দোকানদার ও ক্রেতাদের ভিড়ে মুখরিত ছিল।",
                "used_words": ["Busy"]
            },
            {
                "en": "Clay pottery items were quite affordable and cheap.",
                "bn": "মাটির তৈরি তৈজসপত্রগুলো বেশ সাশ্রয়ী ও সস্তা ছিল।",
                "used_words": ["Cheap"]
            },
            {
                "en": "A cool breeze offered relief from the afternoon sun.",
                "bn": "বিকেলের রোদ থেকে এক ঝলক শীতল বাতাস সবাইকে শান্তি দিল।",
                "used_words": ["Cool"]
            },
            {
                "en": "A plump fat tabby cat dozed peacefully near the sweets stall.",
                "bn": "মিষ্টির দোকানের কাছে একটি স্বাস্থ্যবান মোটা বিড়াল আরামে ঘুমাচ্ছিল।",
                "used_words": ["Fat"]
            },
            {
                "en": "Never spread a false rumor that hurts honest vendors.",
                "bn": "কোনো সৎ ব্যবসায়ীর ক্ষতি করে এমন মিথ্যা গুজব কখনো ছড়াবেন না।",
                "used_words": ["False"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "বাতাস মনোরম ঠান্ডা।",
                "expected_en": "The wind is cool and pleasant.",
                "accepted_variants": ["The breeze is very cool."],
                "required_keywords": ["cool"],
                "word_tiles": make_word_tiles("The wind is cool and pleasant.", ["busy", "cheap", "fat"], seed=216)
            },
            {
                "prompt_bn": "আমি আজ খুব ব্যস্ত।",
                "expected_en": "I am very busy today.",
                "accepted_variants": ["I'm very busy today."],
                "required_keywords": ["busy", "today"],
                "word_tiles": make_word_tiles("I am very busy today.", ["cheap", "cool", "false"], seed=217)
            },
            {
                "prompt_bn": "এই খবরটি সম্পূর্ণ মিথ্যা।",
                "expected_en": "This news is completely false.",
                "accepted_variants": ["This information is false."],
                "required_keywords": ["news", "false"],
                "word_tiles": make_word_tiles("This news is completely false.", ["busy", "cheap", "true"], seed=218)
            }
        ]
    },
    {
        "unit_id": "u009",
        "batch_index": 2,
        "episode_title_en": "Episode 3: The High Mountain View",
        "episode_title_bn": "পর্ব ৩: উঁচু পাহাড়ের চূড়া থেকে দৃশ্য",
        "target_words": ["High", "Kind", "Long", "Low", "Nice"],
        "story_lines": [
            {
                "en": "We stood atop a high mountain ridge overlooking the green valley.",
                "bn": "সবুজ উপত্যকার দৃশ্য দেখতে আমরা উঁচু পাহাড়ের চূড়ায় দাঁড়ালাম।",
                "used_words": ["High"]
            },
            {
                "en": "A long winding paved road led down toward the river.",
                "bn": "একটি দীর্ঘ আঁকাবাঁকা পাকা পথ নদীর দিকে নেমে গেছে।",
                "used_words": ["Long"]
            },
            {
                "en": "Low clouds drifted along the valley slopes like cotton.",
                "bn": "তুলোর মতো নিচু মেঘ উপত্যকার ঢাল বেয়ে ভেসে বেড়াচ্ছিল।",
                "used_words": ["Low"]
            },
            {
                "en": "A kind local villager offered us warm ginger tea.",
                "bn": "একজন দয়ালু স্থানীয় গ্রামবাসী আমাদের গরম আদা চা খেতে দিলেন।",
                "used_words": ["Kind"]
            },
            {
                "en": "It felt remarkably nice to rest in the fresh air.",
                "bn": "নির্মল বাতাসে কিছুক্ষণ বিশ্রাম নেওয়া সত্যিই খুব চমৎকার লাগল।",
                "used_words": ["Nice"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "পাহাড়টি অনেক উঁচু।",
                "expected_en": "The mountain is very high.",
                "accepted_variants": ["This hill is very high."],
                "required_keywords": ["mountain", "high"],
                "word_tiles": make_word_tiles("The mountain is very high.", ["low", "long", "kind"], seed=219)
            },
            {
                "prompt_bn": "তিনি একজন খুব দয়ালু মানুষ।",
                "expected_en": "He is a very kind person.",
                "accepted_variants": ["She is a very kind person."],
                "required_keywords": ["kind", "person"],
                "word_tiles": make_word_tiles("He is a very kind person.", ["high", "low", "long"], seed=220)
            },
            {
                "prompt_bn": "আপনার সাথে দেখা হয়ে ভালো লাগল।",
                "expected_en": "Nice to meet you.",
                "accepted_variants": ["It is nice to meet you."],
                "required_keywords": ["nice", "meet"],
                "word_tiles": make_word_tiles("Nice to meet you.", ["long", "high", "kind"], seed=221)
            }
        ]
    },
    {
        "unit_id": "u009",
        "batch_index": 3,
        "episode_title_en": "Episode 4: The Qualities of Materials",
        "episode_title_bn": "পর্ব ৪: বিভিন্ন উপকরণের বৈশিষ্ট্য",
        "target_words": ["Soft", "Strong", "Thick", "Thin", "True"],
        "story_lines": [
            {
                "en": "Honesty reflects a true and noble character in a person.",
                "bn": "সততা মানুষের একটি সত্য ও মহৎ চরিত্রকে প্রকাশ করে।",
                "used_words": ["True"]
            },
            {
                "en": "A thick woolen blanket provides warmth on winter nights.",
                "bn": "একটি পুরু উলের কম্বল শীতের রাতে চমৎকার উষ্ণতা দেয়।",
                "used_words": ["Thick"]
            },
            {
                "en": "A light thin cotton cloth is ideal for hot summer afternoons.",
                "bn": "গরমের বিকেলের জন্য পাতলা সুতির কাপড় অত্যন্ত আরামদায়ক।",
                "used_words": ["Thin"]
            },
            {
                "en": "Rest your head upon this soft clean pillow.",
                "bn": "এই নরম পরিষ্কার বালিশে মাথা রেখে শান্তিতে বিশ্রাম নিন।",
                "used_words": ["Soft"]
            },
            {
                "en": "Building strong habits guarantees lifelong learning success.",
                "bn": "মজবুত ভালো অভ্যাস গড়ে তোলা আজীবন সাফল্য নিশ্চিত করে।",
                "used_words": ["Strong"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "এই কথাটি সত্য।",
                "expected_en": "This statement is true.",
                "accepted_variants": ["This is true.", "That is true."],
                "required_keywords": ["true"],
                "word_tiles": make_word_tiles("This statement is true.", ["soft", "strong", "thick"], seed=222)
            },
            {
                "prompt_bn": "বালিশটি খুব নরম।",
                "expected_en": "The pillow is very soft.",
                "accepted_variants": ["This pillow feels very soft."],
                "required_keywords": ["pillow", "soft"],
                "word_tiles": make_word_tiles("The pillow is very soft.", ["hard", "thick", "thin"], seed=223)
            },
            {
                "prompt_bn": "তিনি খুব শক্তিশালী।",
                "expected_en": "He is very strong.",
                "accepted_variants": ["She is very strong."],
                "required_keywords": ["strong"],
                "word_tiles": make_word_tiles("He is very strong.", ["weak", "soft", "thin"], seed=224)
            }
        ]
    },

    # ── UNIT 10: FAMILY & PEOPLE (PART 1) ──
    {
        "unit_id": "u010",
        "batch_index": 0,
        "episode_title_en": "Episode 1: Compassion in the Community",
        "episode_title_bn": "পর্ব ১: সমাজে পারস্পরিক সহানুভূতি",
        "target_words": ["Ugly", "Warm", "Young", "Human", "No service"],
        "story_lines": [
            {
                "en": "Every single human being deserves dignity and kindness.",
                "bn": "প্রতিটি মানুষের মর্যাদা ও সহানুভূতির সাথে বেঁচে থাকার অধিকার আছে।",
                "used_words": ["Human"]
            },
            {
                "en": "Energetic young volunteers organized a community clean-up drive.",
                "bn": "উদ্যমী তরুণ স্বেচ্ছাসেবীরা পাড়া পরিচ্ছন্নতার একটি উদ্যোগ নিল।",
                "used_words": ["Young"]
            },
            {
                "en": "They removed ugly piles of discarded waste from the sidewalk.",
                "bn": "তারা ফুটপাত থেকে কুৎসিত ময়লার স্তূপগুলো সরিয়ে পরিষ্কার করল।",
                "used_words": ["Ugly"]
            },
            {
                "en": "A notice read 'No service' at the old post counter.",
                "bn": "পুরানো ডাকঘরের জানালায় 'No service' নোটিশ টাঙানো ছিল।",
                "used_words": ["No service"]
            },
            {
                "en": "The neighborhood offered a warm cup of tea to every helper.",
                "bn": "পাড়ার মানুষ প্রতিটি কর্মীকে এক কাপ হালকা গরম চা দিয়ে আপ্যায়ন করল।",
                "used_words": ["Warm"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "এক কাপ গরম চা পান করো।",
                "expected_en": "Drink a cup of warm tea.",
                "accepted_variants": ["Have a warm cup of tea."],
                "required_keywords": ["warm", "tea"],
                "word_tiles": make_word_tiles("Drink a cup of warm tea.", ["ugly", "young", "human"], seed=225)
            },
            {
                "prompt_bn": "তরুণরা দেশকে ভালোবাসে।",
                "expected_en": "Young people love their country.",
                "accepted_variants": ["The young love their country."],
                "required_keywords": ["young", "country"],
                "word_tiles": make_word_tiles("Young people love their country.", ["human", "warm", "ugly"], seed=226)
            },
            {
                "prompt_bn": "মানুষকে সম্মান করা উচিত।",
                "expected_en": "We should respect human beings.",
                "accepted_variants": ["Respect every human being."],
                "required_keywords": ["respect", "human"],
                "word_tiles": make_word_tiles("We should respect human beings.", ["warm", "young", "service"], seed=227)
            }
        ]
    },
    {
        "unit_id": "u010",
        "batch_index": 1,
        "episode_title_en": "Episode 2: Overcoming Learning Obstacles",
        "episode_title_bn": "পর্ব ২: শেখার বাধা কাটিয়ে ওঠা",
        "target_words": ["Support", "Turn into", "Wrong", "Student", "Pull"],
        "story_lines": [
            {
                "en": "Every diligent student experiences occasional study hurdles.",
                "bn": "প্রতিটি মনোযোগী শিক্ষার্থীই পড়াশোনায় মাঝে মাঝে ছোটখাটো বাধার মুখে পড়ে।",
                "used_words": ["Student"]
            },
            {
                "en": "Do not be discouraged if your initial answer is wrong.",
                "bn": "প্রথমবারের উত্তর ভুল হলে মন খারাপ করার কোনো কারণ নেই।",
                "used_words": ["Wrong"]
            },
            {
                "en": "Teachers provide supportive guidance and constant support.",
                "bn": "শিক্ষকেরা সর্বদা দিকনির্দেশনা ও সার্বিক সহযোগিতা প্রদান করেন।",
                "used_words": ["Support"]
            },
            {
                "en": "Small disciplined habits turn into remarkable spoken fluency.",
                "bn": "নিয়মিত ছোট ছোট অভ্যাসগুলো অসাধারণ সাবলীলতায় রূপ নেয়।",
                "used_words": ["Turn into"]
            },
            {
                "en": "Pull up a chair and let us review the grammar rules together.",
                "bn": "একটি চেয়ার টেনে বসুন এবং চলুন একসাথে ব্যাকরণের নিয়মগুলো ঝালাই করি।",
                "used_words": ["Pull"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "সে একজন মেধাবী শিক্ষার্থী।",
                "expected_en": "He is a brilliant student.",
                "accepted_variants": ["She is a good student.", "He is a good student."],
                "required_keywords": ["student"],
                "word_tiles": make_word_tiles("He is a brilliant student.", ["wrong", "pull", "support"], seed=228)
            },
            {
                "prompt_bn": "এই উত্তরটি ভুল নয়।",
                "expected_en": "This answer is not wrong.",
                "accepted_variants": ["This answer isn't wrong."],
                "required_keywords": ["answer", "wrong"],
                "word_tiles": make_word_tiles("This answer is not wrong.", ["student", "pull", "support"], seed=229)
            },
            {
                "prompt_bn": "দরজাটি নিজের দিকে টানো।",
                "expected_en": "Pull the door toward yourself.",
                "accepted_variants": ["Pull the door to open."],
                "required_keywords": ["pull", "door"],
                "word_tiles": make_word_tiles("Pull the door toward yourself.", ["push", "student", "wrong"], seed=230)
            }
        ]
    },
    {
        "unit_id": "u010",
        "batch_index": 2,
        "episode_title_en": "Episode 3: A Family Visit to the Countryside",
        "episode_title_bn": "পর্ব ৩: পরিবারসহ গ্রামে বেড়াতে যাওয়া",
        "target_words": ["Push", "Lost", "Aunt", "Baby", "Boy"],
        "story_lines": [
            {
                "en": "Our affectionate aunt welcomed us with warm homemade pitha.",
                "bn": "আমাদের স্নেহময়ী খালা ঘরে তৈরি গরম পিঠা দিয়ে আমাদের বরণ করলেন।",
                "used_words": ["Aunt"]
            },
            {
                "en": "A cheerful little boy ran excitedly into the courtyard.",
                "bn": "একটি হাসিখুশি ছোট ছেলে আনন্দের সাথে উঠোনে দৌড়ে এলো।",
                "used_words": ["Boy"]
            },
            {
                "en": "The sleeping baby smiled peacefully in her wooden cradle.",
                "bn": "ঘুমন্ত শিশুটি কাঠের দোলনায় শুয়ে পরম শান্তিতে হাসল।",
                "used_words": ["Baby"]
            },
            {
                "en": "He had to push open the garden wooden gate to enter.",
                "bn": "বাগানে প্রবেশের জন্য তাকে কাঠের গেটটি সামনের দিকে ঠেলতে হলো।",
                "used_words": ["Push"]
            },
            {
                "en": "The boy had lost his red rubber ball in the green bushes.",
                "bn": "ছেলেটি সবুজ ঝোপঝাড়ের ভেতরে তার লাল রবারের বলটি হারিয়ে ফেলেছিল।",
                "used_words": ["Lost"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "দরজাটিতে ধাক্কা দাও।",
                "expected_en": "Push the door to enter.",
                "accepted_variants": ["Push the door open."],
                "required_keywords": ["push", "door"],
                "word_tiles": make_word_tiles("Push the door to enter.", ["pull", "baby", "boy"], seed=231)
            },
            {
                "prompt_bn": "আমার খালা খুব ভালো রান্না করেন।",
                "expected_en": "My aunt cooks very well.",
                "accepted_variants": ["My aunt is a great cook."],
                "required_keywords": ["aunt", "cooks"],
                "word_tiles": make_word_tiles("My aunt cooks very well.", ["baby", "boy", "push"], seed=232)
            },
            {
                "prompt_bn": "শিশুটিকে শান্তিতে ঘুমাতে দাও।",
                "expected_en": "Let the baby sleep peacefully.",
                "accepted_variants": ["Let the baby sleep."],
                "required_keywords": ["baby", "sleep"],
                "word_tiles": make_word_tiles("Let the baby sleep peacefully.", ["boy", "push", "lost"], seed=233)
            }
        ]
    },
    {
        "unit_id": "u010",
        "batch_index": 3,
        "episode_title_en": "Episode 4: The Joy of Family Bonds",
        "episode_title_bn": "পর্ব ৪: পারিবারিক অটুট বন্ধন",
        "target_words": ["Brother", "Child", "Children", "Daughter", "Family"],
        "story_lines": [
            {
                "en": "Spending quality time with family brings true inner joy.",
                "bn": "পরিবারের সাথে কাটানো সুন্দর সময় মনের ভেতর সত্যিকারের আনন্দ এনে দেয়।",
                "used_words": ["Family"]
            },
            {
                "en": "My elder brother is an honest hardworking university student.",
                "bn": "আমার বড় ভাই একজন সৎ ও পরিশ্রমী বিশ্ববিদ্যালয়ের শিক্ষার্থী।",
                "used_words": ["Brother"]
            },
            {
                "en": "Their eldest daughter excels in classical singing and poetry.",
                "bn": "তাদের বড় মেয়ে গান ও আবৃত্তিতে অত্যন্ত পারদর্শী।",
                "used_words": ["Daughter"]
            },
            {
                "en": "Every child deserves a safe and loving home to thrive.",
                "bn": "বেড়ে ওঠার জন্য প্রতিটি শিশুরই একটি নিরাপদ ও স্নেহময় পরিবেশের অধিকার আছে।",
                "used_words": ["Child"]
            },
            {
                "en": "Happy children played together in the village playground.",
                "bn": "হাসিখুশি শিশুরা গ্রামের মাঠে একসাথে খেলাধুলা করছিল।",
                "used_words": ["Children"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তিনি আমার বড় ভাই।",
                "expected_en": "He is my elder brother.",
                "accepted_variants": ["He is my big brother."],
                "required_keywords": ["elder", "brother"],
                "word_tiles": make_word_tiles("He is my elder brother.", ["daughter", "child", "family"], seed=234)
            },
            {
                "prompt_bn": "তাদের পরিবার খুব সুখী।",
                "expected_en": "Their family is very happy.",
                "accepted_variants": ["Their family is a happy family."],
                "required_keywords": ["family", "happy"],
                "word_tiles": make_word_tiles("Their family is very happy.", ["child", "daughter", "brother"], seed=235)
            },
            {
                "prompt_bn": "শিশুরা বাগানে খেলছে।",
                "expected_en": "The children are playing in the garden.",
                "accepted_variants": ["Children are playing in the garden."],
                "required_keywords": ["children", "garden"],
                "word_tiles": make_word_tiles("The children are playing in the garden.", ["brother", "family", "daughter"], seed=236)
            }
        ]
    },

    # ── UNIT 11: FAMILY & PEOPLE (PART 2) ──
    {
        "unit_id": "u011",
        "batch_index": 0,
        "episode_title_en": "Episode 1: The Elders at Home",
        "episode_title_bn": "পর্ব ১: বাড়িতে গুরুজনদের সান্নিধ্য",
        "target_words": ["Father", "Girl", "Grandfather", "Grandmother", "Husband"],
        "story_lines": [
            {
                "en": "My father taught me the lifelong value of integrity.",
                "bn": "আমার বাবা আমাকে সততার আজীবন মূল্য শিখিয়েছিলেন।",
                "used_words": ["Father"]
            },
            {
                "en": "My grandfather shared captivating childhood stories by the hearth.",
                "bn": "আমার দাদা চুলার পাশে বসে তার শৈশবের চমৎকার গল্প শোনালেন।",
                "used_words": ["Grandfather"]
            },
            {
                "en": "Grandmother prepared delicious sweet rice cakes for the festival.",
                "bn": "দাদিমা উৎসবের জন্য সুস্বাদু মিষ্টি পিঠা তৈরি করলেন।",
                "used_words": ["Grandmother"]
            },
            {
                "en": "A polite young girl offered tea to the gathered guests.",
                "bn": "এক ভদ্র ছোট মেয়ে সমবেত মেহমানদের চা পরিবেশন করল।",
                "used_words": ["Girl"]
            },
            {
                "en": "Her supportive husband helped clear the dining table afterwards.",
                "bn": "তার আন্তরিক স্বামী খাওয়া শেষে ডাইনিং টেবিল পরিষ্কার করতে সাহায্য করলেন।",
                "used_words": ["Husband"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমার বাবা একজন শিক্ষক।",
                "expected_en": "My father is a teacher.",
                "accepted_variants": ["My dad is a teacher."],
                "required_keywords": ["father", "teacher"],
                "word_tiles": make_word_tiles("My father is a teacher.", ["grandfather", "husband", "girl"], seed=237)
            },
            {
                "prompt_bn": "আমার দাদিমা গল্প বলতে ভালোবাসেন।",
                "expected_en": "My grandmother loves telling stories.",
                "accepted_variants": ["Grandmother loves to tell stories."],
                "required_keywords": ["grandmother", "stories"],
                "word_tiles": make_word_tiles("My grandmother loves telling stories.", ["father", "husband", "girl"], seed=238)
            },
            {
                "prompt_bn": "তার স্বামী একজন ডাক্তার।",
                "expected_en": "Her husband is a doctor.",
                "accepted_variants": ["His husband is a doctor."],
                "required_keywords": ["husband", "doctor"],
                "word_tiles": make_word_tiles("Her husband is a doctor.", ["father", "grandfather", "girl"], seed=239)
            }
        ]
    },
    {
        "unit_id": "u011",
        "batch_index": 1,
        "episode_title_en": "Episode 2: The Heart of the Household",
        "episode_title_bn": "পর্ব ২: গৃহকোণের ভালোবাসা",
        "target_words": ["Man", "Mother", "Neighbor", "Parent", "Parents"],
        "story_lines": [
            {
                "en": "Mother always ensures everyone is well fed before dining herself.",
                "bn": "মা নিজে খাওয়ার আগে সবসময় সবার খাওয়া নিশ্চিত করেন।",
                "used_words": ["Mother"]
            },
            {
                "en": "Always show gratitude and deep respect toward your parents.",
                "bn": "আপনার বাবা-মায়ের প্রতি সর্বদা কৃতজ্ঞতা ও গভীর সম্মান প্রদর্শন করুন।",
                "used_words": ["Parents"]
            },
            {
                "en": "Every responsible parent desires a bright future for their offspring.",
                "bn": "প্রতিটি দায়িত্বশীল পিতা-মাতাই সন্তানের সুন্দর ভবিষ্যৎ কামনা করেন।",
                "used_words": ["Parent"]
            },
            {
                "en": "A wise elder man walked through the neighborhood greeting folks.",
                "bn": "একজন প্রবীণ জ্ঞানী মানুষ পাড়ায় কুশল বিনিময় করতে করতে হেঁটে গেলেন।",
                "used_words": ["Man"]
            },
            {
                "en": "Our kind neighbor offered freshly picked guavas from his garden.",
                "bn": "আমাদের দয়ালু প্রতিবেশী তার বাগান থেকে সদ্য পাড়া পেয়ারা উপহার দিলেন।",
                "used_words": ["Neighbor"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "মা রান্নাঘরে আছেন।",
                "expected_en": "Mother is in the kitchen.",
                "accepted_variants": ["Mom is in the kitchen."],
                "required_keywords": ["mother", "kitchen"],
                "word_tiles": make_word_tiles("Mother is in the kitchen.", ["neighbor", "man", "parent"], seed=240)
            },
            {
                "prompt_bn": "বাবা-মাকে সম্মান করো।",
                "expected_en": "Respect your parents.",
                "accepted_variants": ["Always respect your parents."],
                "required_keywords": ["respect", "parents"],
                "word_tiles": make_word_tiles("Respect your parents.", ["neighbor", "man", "mother"], seed=241)
            },
            {
                "prompt_bn": "আমাদের প্রতিবেশীরা খুব সাহায্যকারী।",
                "expected_en": "Our neighbors are very helpful.",
                "accepted_variants": ["Our neighbor is very helpful."],
                "required_keywords": ["neighbor", "helpful"],
                "word_tiles": make_word_tiles("Our neighbors are very helpful.", ["parents", "man", "mother"], seed=242)
            }
        ]
    },
    {
        "unit_id": "u011",
        "batch_index": 2,
        "episode_title_en": "Episode 3: Sibling Harmony in the Village",
        "episode_title_bn": "পর্ব ৩: ভাইবোনের আন্তরিক সম্প্রীতি",
        "target_words": ["People", "Person", "Sister", "Son", "Wife"],
        "story_lines": [
            {
                "en": "My younger sister is preparing diligently for college examinations.",
                "bn": "আমার ছোট বোন কলেজের ফাইনাল পরীক্ষার জন্য মনোযোগ দিয়ে প্রস্তুতি নিচ্ছে।",
                "used_words": ["Sister"]
            },
            {
                "en": "Their eldest son manages the family agricultural farm.",
                "bn": "তাদের বড় ছেলে পারিবারিক কৃষিখামারের দেখাশোনা করে।",
                "used_words": ["Son"]
            },
            {
                "en": "His caring wife runs a handicraft boutique from their house.",
                "bn": "তার স্ত্রী বাড়ি থেকেই একটি চমৎকার হস্তশিল্পের উদ্যোগ পরিচালনা করেন।",
                "used_words": ["Wife"]
            },
            {
                "en": "An honest person commands trust without needing to brag.",
                "bn": "একজন সৎ মানুষ অহংকার ছাড়াই সবার গভীর বিশ্বাস ও আস্থা অর্জন করেন।",
                "used_words": ["Person"]
            },
            {
                "en": "Warm village people always welcome newcomers with open arms.",
                "bn": "সহজ-সরল গ্রামের মানুষ সর্বদা নতুনদের আন্তরিকভাবে আপন করে নেয়।",
                "used_words": ["People"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমার বোন খুব ভালো গান গায়।",
                "expected_en": "My sister sings very well.",
                "accepted_variants": ["My sister is a great singer."],
                "required_keywords": ["sister", "sings"],
                "word_tiles": make_word_tiles("My sister sings very well.", ["son", "wife", "person"], seed=243)
            },
            {
                "prompt_bn": "তিনি একজন ভালো মানুষ।",
                "expected_en": "He is a good person.",
                "accepted_variants": ["She is a good person."],
                "required_keywords": ["good", "person"],
                "word_tiles": make_word_tiles("He is a good person.", ["people", "sister", "wife"], seed=244)
            },
            {
                "prompt_bn": "অনেক মানুষ এখানে উপস্থিত ছিলেন।",
                "expected_en": "Many people were present here.",
                "accepted_variants": ["A lot of people were here."],
                "required_keywords": ["people", "present"],
                "word_tiles": make_word_tiles("Many people were present here.", ["sister", "son", "wife"], seed=245)
            }
        ]
    },
    {
        "unit_id": "u011",
        "batch_index": 3,
        "episode_title_en": "Episode 4: In the Fruit Garden",
        "episode_title_bn": "পর্ব ৪: ফলের বাগানে দুপুর",
        "target_words": ["Woman", "Ant", "Frog", "Apple", "Banana"],
        "story_lines": [
            {
                "en": "An elderly woman plucked ripe fruit from the orchard.",
                "bn": "একজন প্রবীণ নারী ফলের বাগান থেকে পাকা ফল তুললেন।",
                "used_words": ["Woman"]
            },
            {
                "en": "She picked a sweet red apple from the lower branch.",
                "bn": "তিনি নিচের ডাল থেকে একটি মিষ্টি লাল আপেল পেড়ে নিলেন।",
                "used_words": ["Apple"]
            },
            {
                "en": "A bunch of yellow banana hung near the garden shed.",
                "bn": "বাগানের চালার কাছে এক থোকা পাকা হলুদ কলা ঝুলছিল।",
                "used_words": ["Banana"]
            },
            {
                "en": "A tiny industrious ant carried a sugar grain across a leaf.",
                "bn": "একটি ক্ষুদ্র পরিশ্রমী পিঁপড়া পাতার ওপর দিয়ে চিনির দানা বয়ে নিয়ে গেল।",
                "used_words": ["Ant"]
            },
            {
                "en": "A small green frog leaped into the garden puddle.",
                "bn": "একটি ছোট্ট সবুজ ব্যাঙ বাগানের পানির গর্তে লাফিয়ে পড়ল।",
                "used_words": ["Frog"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি প্রতিদিন একটি আপেল খাই।",
                "expected_en": "I eat an apple every day.",
                "accepted_variants": ["I eat an apple daily."],
                "required_keywords": ["eat", "apple", "day"],
                "word_tiles": make_word_tiles("I eat an apple every day.", ["banana", "frog", "ant"], seed=246)
            },
            {
                "prompt_bn": "কলাটি খুব মিষ্টি।",
                "expected_en": "The banana is very sweet.",
                "accepted_variants": ["This banana is very sweet."],
                "required_keywords": ["banana", "sweet"],
                "word_tiles": make_word_tiles("The banana is very sweet.", ["apple", "woman", "frog"], seed=247)
            },
            {
                "prompt_bn": "পুকুরে একটি ব্যাঙ আছে।",
                "expected_en": "There is a frog in the pond.",
                "accepted_variants": ["A frog is in the pond."],
                "required_keywords": ["frog", "pond"],
                "word_tiles": make_word_tiles("There is a frog in the pond.", ["ant", "apple", "woman"], seed=248)
            }
        ]
    },

    # ── UNIT 12: FOOD & DRINKS ──
    {
        "unit_id": "u012",
        "batch_index": 0,
        "episode_title_en": "Episode 1: Preparing a Wholesome Morning Meal",
        "episode_title_bn": "পর্ব ১: পুষ্টিকর সকালের নাশতা",
        "target_words": ["Beef", "Bread", "Breakfast", "Chicken", "Coffee"],
        "story_lines": [
            {
                "en": "Eating a balanced breakfast energizes your entire study day.",
                "bn": "পুষ্টিকর নাশতা খাওয়া সারাদিনের পড়াশোনার চমৎকার শক্তি জোগায়।",
                "used_words": ["Breakfast"]
            },
            {
                "en": "He toasted brown whole-wheat bread on the frying pan.",
                "bn": "সে কড়াইয়ে লাল আটার পাউরুটি হালকা করে সেঁকে নিল।",
                "used_words": ["Bread"]
            },
            {
                "en": "A steaming mug of black coffee stood on the kitchen counter.",
                "bn": "রান্নাঘরের টেবিলে এক মগ ধোঁয়া ওঠা ব্ল্যাক কফি রাখা ছিল।",
                "used_words": ["Coffee"]
            },
            {
                "en": "The cook prepared mild chicken soup for the sick relative.",
                "bn": "অসুস্থ আত্মীয়ের জন্য বাবুর্চি হালকা মুরগির স্যুপ তৈরি করলেন।",
                "used_words": ["Chicken"]
            },
            {
                "en": "For dinner, traditional spiced beef was planned for guests.",
                "bn": "রাতের খাবারের জন্য মেহমানদের জন্য সুস্বাদু গরুর মাংসের আয়োজন করা হলো।",
                "used_words": ["Beef"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "সকালের নাশতা তৈরি আছে।",
                "expected_en": "Breakfast is ready.",
                "accepted_variants": ["The breakfast is ready now."],
                "required_keywords": ["breakfast", "ready"],
                "word_tiles": make_word_tiles("Breakfast is ready.", ["bread", "coffee", "chicken"], seed=249)
            },
            {
                "prompt_bn": "আমি সকালে কফি পান করি।",
                "expected_en": "I drink coffee in the morning.",
                "accepted_variants": ["I have coffee in the morning."],
                "required_keywords": ["drink", "coffee", "morning"],
                "word_tiles": make_word_tiles("I drink coffee in the morning.", ["beef", "bread", "tea"], seed=250)
            },
            {
                "prompt_bn": "পাউরুটির ওপর মাখন লাগাও।",
                "expected_en": "Spread butter on the bread.",
                "accepted_variants": ["Put butter on the bread."],
                "required_keywords": ["bread", "butter"],
                "word_tiles": make_word_tiles("Spread butter on the bread.", ["coffee", "chicken", "beef"], seed=251)
            }
        ]
    },
    {
        "unit_id": "u012",
        "batch_index": 1,
        "episode_title_en": "Episode 2: The Midday Dining Table",
        "episode_title_bn": "পর্ব ২: দুপুরের খাবার টেবিল",
        "target_words": ["Egg", "Fish", "Fruit", "Juice", "Lunch"],
        "story_lines": [
            {
                "en": "The whole family sat down together at two o'clock for lunch.",
                "bn": "দুপুর দুইটায় পুরো পরিবার একসাথে দুপুরের খাবারের টেবিলে বসল।",
                "used_words": ["Lunch"]
            },
            {
                "en": "Fresh river fish was cooked with light turmeric gravy.",
                "bn": "হালকা হলুদের ঝোলে তাজা নদীর মাছ চমৎকার রান্না করা হয়েছিল।",
                "used_words": ["Fish"]
            },
            {
                "en": "He cracked a boiled brown egg onto his warm rice plate.",
                "bn": "সে তার গরম ভাতের প্লেটে একটি সেদ্ধ ডিম ভেঙে নিল।",
                "used_words": ["Egg"]
            },
            {
                "en": "A bowl of seasonal fresh fruit sat in the middle of table.",
                "bn": "টেবিলের ঠিক মাঝখানে এক বাটি মৌসুমি তাজা ফল সাজানো ছিল।",
                "used_words": ["Fruit"]
            },
            {
                "en": "A tall glass of cool lemon juice replenished everyone.",
                "bn": "এক বড় গ্লাস ঠান্ডা লেবুর শরবত সবার ক্লান্তি দূর করে দিল।",
                "used_words": ["Juice"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমরা দুপুরের খাবার খাচ্ছি।",
                "expected_en": "We are having lunch.",
                "accepted_variants": ["We are eating lunch."],
                "required_keywords": ["lunch"],
                "word_tiles": make_word_tiles("We are having lunch.", ["fish", "egg", "fruit"], seed=252)
            },
            {
                "prompt_bn": "বাঙালিরা মাছ খেতে ভালোবাসে।",
                "expected_en": "Bengalis love to eat fish.",
                "accepted_variants": ["Bengali people love fish."],
                "required_keywords": ["eat", "fish"],
                "word_tiles": make_word_tiles("Bengalis love to eat fish.", ["egg", "juice", "fruit"], seed=253)
            },
            {
                "prompt_bn": "তাজা ফলের রস স্বাস্থ্যের জন্য ভালো।",
                "expected_en": "Fresh fruit juice is good for health.",
                "accepted_variants": ["Fresh fruit juice is healthy."],
                "required_keywords": ["fresh", "fruit", "juice", "health"],
                "word_tiles": make_word_tiles("Fresh fruit juice is good for health.", ["lunch", "egg", "fish"], seed=254)
            }
        ]
    },
    {
        "unit_id": "u012",
        "batch_index": 2,
        "episode_title_en": "Episode 3: Cooking with Market Ingredients",
        "episode_title_bn": "পর্ব ৩: বাজারের টাটকা উপাদান দিয়ে রান্না",
        "target_words": ["Mango", "Meat", "Milk", "Oil", "Potato"],
        "story_lines": [
            {
                "en": "She heated two spoons of mustard oil in the cooking pan.",
                "bn": "সে রান্নার কড়াইয়ে দুই চামচ খাঁটি সরিষার তেল গরম করল।",
                "used_words": ["Oil"]
            },
            {
                "en": "Diced golden potato chunks were added to the broth.",
                "bn": "চারকোনা করে কাটা আলুর টুকরোগুলো ঝোলে ছেড়ে দেওয়া হলো।",
                "used_words": ["Potato"]
            },
            {
                "en": "Tender meat simmered gently until juicy and flavorful.",
                "bn": "নরম মাংস ধীমে আঁচে রসালো ও সুস্বাদু না হওয়া পর্যন্ত ফুটল।",
                "used_words": ["Meat"]
            },
            {
                "en": "A cup of warm dairy milk was kept ready for the child.",
                "bn": "বাচ্চার জন্য এক কাপ হালকা গরম খাঁটি দুধ তৈরি রাখা হলো।",
                "used_words": ["Milk"]
            },
            {
                "en": "For dessert, sweet Fazli mango slices were served chilled.",
                "bn": "মিষ্টির জন্য ঠান্ডা সুস্বাদু ফজলি আমের ফালি পরিবেশন করা হলো।",
                "used_words": ["Mango"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আম খুব মিষ্টি ফল।",
                "expected_en": "Mango is a very sweet fruit.",
                "accepted_variants": ["The mango is very sweet."],
                "required_keywords": ["mango", "sweet"],
                "word_tiles": make_word_tiles("Mango is a very sweet fruit.", ["potato", "milk", "meat"], seed=255)
            },
            {
                "prompt_bn": "ঘুমানোর আগে দুধ পান করো।",
                "expected_en": "Drink milk before going to sleep.",
                "accepted_variants": ["Drink milk before sleeping."],
                "required_keywords": ["drink", "milk", "sleep"],
                "word_tiles": make_word_tiles("Drink milk before going to sleep.", ["oil", "mango", "meat"], seed=256)
            },
            {
                "prompt_bn": "আলু ভালোভাবে সিদ্ধ করো।",
                "expected_en": "Boil the potato properly.",
                "accepted_variants": ["Boil the potatoes well."],
                "required_keywords": ["boil", "potato"],
                "word_tiles": make_word_tiles("Boil the potato properly.", ["oil", "mango", "milk"], seed=257)
            }
        ]
    },
    {
        "unit_id": "u012",
        "batch_index": 3,
        "episode_title_en": "Episode 4: The Staples of Everyday Life",
        "episode_title_bn": "পর্ব ৪: নিত্যদিনের মৌলিক খাদ্য",
        "target_words": ["Rice", "Salt", "Tea", "Tomato", "Water"],
        "story_lines": [
            {
                "en": "Clean drinking water is the most vital essential for life.",
                "bn": "বিশুদ্ধ খাবার পানি বেঁচে থাকার জন্য সবচেয়ে অপরিহার্য উপাদান।",
                "used_words": ["Water"]
            },
            {
                "en": "Fragrant steamed rice is the staple food of Bengal.",
                "bn": "সুগন্ধি গরম ভাত হলো আমাদের দেশের প্রধান মৌলিক খাদ্য।",
                "used_words": ["Rice"]
            },
            {
                "en": "Sliced red tomato added a crisp fresh tang to the curry.",
                "bn": "টমেটোর লাল ফালি তরকারিতে এক চমৎকার টক-মিষ্টি স্বাদ আনল।",
                "used_words": ["Tomato"]
            },
            {
                "en": "Add just a pinch of iodized salt to season the lentils.",
                "bn": "ডালে পরিমিত স্বাদ আনতে এক চিমটি আয়োডিনযুক্ত লবণ দিন।",
                "used_words": ["Salt"]
            },
            {
                "en": "A cup of steaming hot milk tea ended the feast delightfully.",
                "bn": "এক কাপ ধোঁয়া ওঠা গরম দুধ চা খাবার পর্বকে চমৎকারভাবে শেষ করল।",
                "used_words": ["Tea"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "দয়া করে আমাকে এক গ্লাস পানি দিন।",
                "expected_en": "Please give me a glass of water.",
                "accepted_variants": ["Give me a glass of water please."],
                "required_keywords": ["give", "glass", "water"],
                "word_tiles": make_word_tiles("Please give me a glass of water.", ["tea", "rice", "salt"], seed=258)
            },
            {
                "prompt_bn": "আপনি কি এক কাপ চা চান?",
                "expected_en": "Do you want a cup of tea?",
                "accepted_variants": ["Would you like a cup of tea?"],
                "required_keywords": ["want", "cup", "tea"],
                "word_tiles": make_word_tiles("Do you want a cup of tea?", ["water", "rice", "salt"], seed=259)
            },
            {
                "prompt_bn": "আমরা প্রতিদিন ভাত খাই।",
                "expected_en": "We eat rice every day.",
                "accepted_variants": ["We eat rice daily."],
                "required_keywords": ["eat", "rice", "day"],
                "word_tiles": make_word_tiles("We eat rice every day.", ["tea", "water", "tomato"], seed=260)
            }
        ]
    },

    # ── UNIT 13: FOOD & KITCHEN ──
    {
        "unit_id": "u013",
        "batch_index": 0,
        "episode_title_en": "Episode 1: Preparing Soup on the Stove",
        "episode_title_bn": "পর্ব ১: চুলায় স্যুপ তৈরি",
        "target_words": ["Boil", "Bottle", "Bowl", "Butter", "Cook"],
        "story_lines": [
            {
                "en": "Grandmother loves to cook nutritious home-made meals.",
                "bn": "দাদিমা পুষ্টিকর ঘরে তৈরি খাবার রান্না করতে খুব ভালোবাসেন।",
                "used_words": ["Cook"]
            },
            {
                "en": "First, boil fresh clean water in the deep metal saucepan.",
                "bn": "প্রথমে গভীর সসপ্যানে কিছুটা পরিষ্কার পানি ভালো করে ফুটিয়ে নিন।",
                "used_words": ["Boil"]
            },
            {
                "en": "Melt a spoonful of creamy yellow butter into the broth.",
                "bn": "স্যুপের ঝোলের মধ্যে এক চামচ খাঁটি মাখন গলিয়ে মিশিয়ে দিন।",
                "used_words": ["Butter"]
            },
            {
                "en": "Refill the glass water bottle from the home filter.",
                "bn": "ঘরের ফিল্টার থেকে কাচের পানির বোতলটিতে পুনরায় পানি ভরে রাখুন।",
                "used_words": ["Bottle"]
            },
            {
                "en": "She poured steaming hot soup into a porcelain bowl.",
                "bn": "তিনি একটি চীনামাটির বাটিতে ধোঁয়া ওঠা গরম স্যুপ ঢেলে দিলেন।",
                "used_words": ["Bowl"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "পানি ভালোভাবে ফুটিয়ে নাও।",
                "expected_en": "Boil the water properly.",
                "accepted_variants": ["Boil the water well."],
                "required_keywords": ["boil", "water"],
                "word_tiles": make_word_tiles("Boil the water properly.", ["butter", "cook", "bottle"], seed=261)
            },
            {
                "prompt_bn": "বাটিতে খাবার রাখো।",
                "expected_en": "Put the food in the bowl.",
                "accepted_variants": ["Place the food in the bowl."],
                "required_keywords": ["food", "bowl"],
                "word_tiles": make_word_tiles("Put the food in the bowl.", ["bottle", "butter", "cook"], seed=262)
            },
            {
                "prompt_bn": "তিনি খুব ভালো রান্না করেন।",
                "expected_en": "She cooks very well.",
                "accepted_variants": ["He cooks very well."],
                "required_keywords": ["cooks", "well"],
                "word_tiles": make_word_tiles("She cooks very well.", ["boil", "bottle", "bowl"], seed=263)
            }
        ]
    },
    {
        "unit_id": "u013",
        "batch_index": 1,
        "episode_title_en": "Episode 2: Chopping Vegetables with Care",
        "episode_title_bn": "পর্ব ২: সাবধানে শাকসবজি কাটা",
        "target_words": ["Cut", "Fork", "Fry", "Knife", "Onion"],
        "story_lines": [
            {
                "en": "Always handle a sharp cutting knife with steady attention.",
                "bn": "একটি ধারালো ছুরি ব্যবহারের সময় সর্বদা বাড়তি সতর্কতা রাখুন।",
                "used_words": ["Knife"]
            },
            {
                "en": "Use the board to cut the purple onion into thin slices.",
                "bn": "কাটিং বোর্ডে রেখে পেঁয়াজটি পাতলা করে কুচিয়ে কেটে নিন।",
                "used_words": ["Cut", "Onion"]
            },
            {
                "en": "Heat the mustard oil to fry the onions until golden brown.",
                "bn": "সরিষার তেল গরম করে পেঁয়াজগুলো সোনালি করে ভেজে নিন।",
                "used_words": ["Fry"]
            },
            {
                "en": "Pick up the crispy fried morsels using a small dessert fork.",
                "bn": "একটি ছোট কাঁটাচামচ দিয়ে মচমচে ভাজা খাবারের টুকরোগুলো তুলে নিন।",
                "used_words": ["Fork"]
            },
            {
                "en": "A fragrant sizzle filled the kitchen with tempting aromas.",
                "bn": "রান্নার মিষ্টি সাঁত সাঁত শব্দে রান্নাঘর লোভনীয় সুবাসে ভরে উঠল।",
                "used_words": ["Fry"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "একটি ধারালো ছুরি দিয়ে এটি কাটো।",
                "expected_en": "Cut it with a sharp knife.",
                "accepted_variants": ["Cut this with a sharp knife."],
                "required_keywords": ["cut", "sharp", "knife"],
                "word_tiles": make_word_tiles("Cut it with a sharp knife.", ["fork", "fry", "onion"], seed=264)
            },
            {
                "prompt_bn": "পেঁয়াজগুলো সোনালি করে ভাজো।",
                "expected_en": "Fry the onions until golden.",
                "accepted_variants": ["Fry the onions golden brown."],
                "required_keywords": ["fry", "onions", "golden"],
                "word_tiles": make_word_tiles("Fry the onions until golden.", ["knife", "fork", "cut"], seed=265)
            },
            {
                "prompt_bn": "খাওয়ার জন্য কাঁটাচামচ ব্যবহার করো।",
                "expected_en": "Use a fork to eat.",
                "accepted_variants": ["Use the fork for eating."],
                "required_keywords": ["fork", "eat"],
                "word_tiles": make_word_tiles("Use a fork to eat.", ["knife", "onion", "fry"], seed=266)
            }
        ]
    },
    {
        "unit_id": "u013",
        "batch_index": 2,
        "episode_title_en": "Episode 3: Serving Dinner on the Table",
        "episode_title_bn": "পর্ব ৩: টেবিলে খাবার পরিবেশন",
        "target_words": ["Pan", "Plate", "Pot", "Soup", "Spoon"],
        "story_lines": [
            {
                "en": "She lifted the deep clay pot carefully from the stove.",
                "bn": "তিনি মাটির রান্নার হাঁড়িটি সাবধানে চুলা থেকে নামিয়ে রাখলেন।",
                "used_words": ["Pot"]
            },
            {
                "en": "The nonstick frying pan remained warm on the counter.",
                "bn": "ননস্টিক কড়াইটি চুলার পাশেই হালকা গরম অবস্থায় রইল।",
                "used_words": ["Pan"]
            },
            {
                "en": "A steaming bowl of vegetable soup smelled delightfully savory.",
                "bn": "এক বাটি ধোঁয়া ওঠা সবজির স্যুপ থেকে লোভনীয় সুবাস ছড়াচ্ছিল।",
                "used_words": ["Soup"]
            },
            {
                "en": "She served fragrant rice onto a white ceramic plate.",
                "bn": "তিনি একটি পরিষ্কার সাদা সিরামিকের প্লেটে গরম ভাত পরিবেশন করলেন।",
                "used_words": ["Plate"]
            },
            {
                "en": "Stir the curry gently with a stainless steel spoon.",
                "bn": "একটি স্টিলের চামচ দিয়ে তরকারিটি আলতোভাবে নেড়ে নিন।",
                "used_words": ["Spoon"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "প্লেটে খাবার রাখো।",
                "expected_en": "Put the food on the plate.",
                "accepted_variants": ["Serve the food on the plate."],
                "required_keywords": ["food", "plate"],
                "word_tiles": make_word_tiles("Put the food on the plate.", ["spoon", "soup", "pot"], seed=267)
            },
            {
                "prompt_bn": "একটি চামচ দিয়ে নাড়াচাড়া করো।",
                "expected_en": "Stir with a spoon.",
                "accepted_variants": ["Stir it with a spoon."],
                "required_keywords": ["stir", "spoon"],
                "word_tiles": make_word_tiles("Stir with a spoon.", ["plate", "soup", "pan"], seed=268)
            },
            {
                "prompt_bn": "স্যুপটি খুব গরম।",
                "expected_en": "The soup is very hot.",
                "accepted_variants": ["This soup is very hot."],
                "required_keywords": ["soup", "hot"],
                "word_tiles": make_word_tiles("The soup is very hot.", ["pot", "pan", "plate"], seed=269)
            }
        ]
    },
    {
        "unit_id": "u013",
        "batch_index": 3,
        "episode_title_en": "Episode 4: Cleaning Up after Group Study",
        "episode_title_bn": "পর্ব ৪: গ্রুপ স্টাডি শেষে গোছগাছ",
        "target_words": ["Wash", "City", "Own", "Group", "Video off"],
        "story_lines": [
            {
                "en": "Our college study group meets twice a week to practice.",
                "bn": "আমাদের পড়ার দল সপ্তাহে দুদিন কথপোকথন চর্চা করতে বসে।",
                "used_words": ["Group"]
            },
            {
                "en": "Members who join from other towns keep their video off.",
                "bn": "অন্য শহর থেকে ইন্টারনেটে যুক্ত সদস্যরা ক্যামেরা 'Video off' রাখেন।",
                "used_words": ["Video off"]
            },
            {
                "en": "Dhaka is a bustling capital city teeming with ambition.",
                "bn": "ঢাকা হলো প্রাণবন্ত উদ্যমে ভরপুর এক ব্যস্ত রাজধানী শহর।",
                "used_words": ["City"]
            },
            {
                "en": "Every learner must take charge of their own daily progress.",
                "bn": "প্রতিটি শিক্ষার্থীকে নিজের অগ্রগতির দায়িত্ব নিজেকেই নিতে হয়।",
                "used_words": ["Own"]
            },
            {
                "en": "Wash your teacups thoroughly before putting them away.",
                "bn": "তুলে রাখার আগে নিজের চায়ের কাপগুলো ভালো করে ধুয়ে নিন।",
                "used_words": ["Wash"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তোমার নিজের কাজ নিজে করো।",
                "expected_en": "Do your own work.",
                "accepted_variants": ["Do your own work yourself."],
                "required_keywords": ["own", "work"],
                "word_tiles": make_word_tiles("Do your own work.", ["wash", "city", "group"], seed=270)
            },
            {
                "prompt_bn": "খাওয়ার পর হাত ধুয়ে নাও।",
                "expected_en": "Wash your hands after eating.",
                "accepted_variants": ["Wash your hand after meals."],
                "required_keywords": ["wash", "hands"],
                "word_tiles": make_word_tiles("Wash your hands after eating.", ["own", "city", "group"], seed=271)
            },
            {
                "prompt_bn": "ঢাকা একটি বড় শহর।",
                "expected_en": "Dhaka is a big city.",
                "accepted_variants": ["Dhaka is a large city."],
                "required_keywords": ["dhaka", "big", "city"],
                "word_tiles": make_word_tiles("Dhaka is a big city.", ["group", "wash", "own"], seed=272)
            }
        ]
    },

    # ── UNIT 14: GREETINGS & BASICS ──
    {
        "unit_id": "u014",
        "batch_index": 0,
        "episode_title_en": "Episode 1: Looking Out the Window",
        "episode_title_bn": "পর্ব ১: জানালার ধারে প্রথম দিন",
        "target_words": ["First time", "Let it go", "Local", "Show", "Window"],
        "story_lines": [
            {
                "en": "He stood beside the wide sunny window looking at the street.",
                "bn": "সে রাস্তার দিকে তাকিয়ে চওড়া রোদেলা জানালার পাশে দাঁড়াল।",
                "used_words": ["Window"]
            },
            {
                "en": "It was his first time visiting this quiet historic town.",
                "bn": "এই শান্ত ঐতিহাসিক শহরে এটি ছিল তার প্রথমবার আসা।",
                "used_words": ["First time"]
            },
            {
                "en": "A friendly local resident offered to show him the way.",
                "bn": "একজন অমায়িক স্থানীয় বাসিন্দা তাকে পথ দেখিয়ে দিতে চাইলেন।",
                "used_words": ["Local", "Show"]
            },
            {
                "en": "He offered to show the historic library building nearby.",
                "bn": "তিনি কাছের প্রাচীন লাইব্রেরি ভবনটি তাকে ঘুরিয়ে দেখালেন।",
                "used_words": ["Show"]
            },
            {
                "en": "If you make a minor navigation error, just let it go.",
                "bn": "পথের কোনো ছোট ভুল হলে তা নিয়ে দুশ্চিন্তা না করে ভুলে যান।",
                "used_words": ["Let it go"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "দয়া করে জানালাটি খোলো।",
                "expected_en": "Please open the window.",
                "accepted_variants": ["Open the window please."],
                "required_keywords": ["open", "window"],
                "word_tiles": make_word_tiles("Please open the window.", ["show", "local", "time"], seed=273)
            },
            {
                "prompt_bn": "আমাকে তোমার টিকিটটি দেখাও।",
                "expected_en": "Show me your ticket.",
                "accepted_variants": ["Please show me your ticket."],
                "required_keywords": ["show", "ticket"],
                "word_tiles": make_word_tiles("Show me your ticket.", ["window", "local", "let"], seed=274)
            },
            {
                "prompt_bn": "এটি আমার প্রথমবার।",
                "expected_en": "This is my first time.",
                "accepted_variants": ["It is my first time here."],
                "required_keywords": ["first", "time"],
                "word_tiles": make_word_tiles("This is my first time.", ["window", "show", "local"], seed=275)
            }
        ]
    },
    {
        "unit_id": "u014",
        "batch_index": 1,
        "episode_title_en": "Episode 2: Polite Daily Exchanges",
        "episode_title_bn": "পর্ব ২: ভদ্র সামাজিক সম্ভাষণ",
        "target_words": ["Alright", "Bye", "Excuse me", "Good afternoon", "Good evening"],
        "story_lines": [
            {
                "en": "'Excuse me, which bus goes to the university?' he asked.",
                "bn": "'মাফ করবেন, কোন বাসটি বিশ্ববিদ্যালয়ে যায়?' সে জিজ্ঞাসা করল।",
                "used_words": ["Excuse me"]
            },
            {
                "en": "'Good afternoon, take bus number seven,' the clerk replied.",
                "bn": "'শুভ দুপুর, সাত নম্বর বাসে উঠুন,' কর্মচারী উত্তর দিলেন।",
                "used_words": ["Good afternoon"]
            },
            {
                "en": "'Alright, thank you very much for your kind help,' he said.",
                "bn": "'ঠিক আছে, আপনার সহযোগিতার জন্য অনেক ধন্যবাদ,' সে বলল।",
                "used_words": ["Alright"]
            },
            {
                "en": "'Good evening, sir,' the conductor greeted him as he boarded.",
                "bn": "'শুভ সন্ধ্যা জনাব,' বাসে উঠতেই কন্ডাক্টর তাকে অভিবাদন জানালেন।",
                "used_words": ["Good evening"]
            },
            {
                "en": "'Bye, have a safe trip home,' the passenger waved.",
                "bn": "'বিদায়, আপনার ভ্রমণ নিরাপদ হোক,' যাত্রী হাত নেড়ে বললেন।",
                "used_words": ["Bye"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "মাফ করবেন, আপনি কি আমাকে সাহায্য করতে পারেন?",
                "expected_en": "Excuse me, can you help me?",
                "accepted_variants": ["Excuse me, could you help me?"],
                "required_keywords": ["excuse", "help"],
                "word_tiles": make_word_tiles("Excuse me, can you help me?", ["alright", "bye", "afternoon"], seed=276)
            },
            {
                "prompt_bn": "সব ঠিক আছে, ধন্যবাদ।",
                "expected_en": "Alright, thank you.",
                "accepted_variants": ["It is alright, thanks."],
                "required_keywords": ["alright", "thank"],
                "word_tiles": make_word_tiles("Alright, thank you.", ["excuse", "bye", "evening"], seed=277)
            },
            {
                "prompt_bn": "শুভ সন্ধ্যা, কেমন আছেন?",
                "expected_en": "Good evening, how are you?",
                "accepted_variants": ["Good evening, how are you doing?"],
                "required_keywords": ["good", "evening", "how"],
                "word_tiles": make_word_tiles("Good evening, how are you?", ["afternoon", "bye", "alright"], seed=278)
            }
        ]
    },
    {
        "unit_id": "u014",
        "batch_index": 2,
        "episode_title_en": "Episode 3: Greetings through Day and Night",
        "episode_title_bn": "পর্ব ৩: দিনরাত্রির সম্ভাষণ",
        "target_words": ["Good morning", "Good night", "Hi", "No", "Of course"],
        "story_lines": [
            {
                "en": "'Hi, wonderful to see you here today!' she smiled.",
                "bn": "'হাই, আজ তোমাকে এখানে দেখে খুব ভালো লাগল!' সে হাসল।",
                "used_words": ["Hi"]
            },
            {
                "en": "'Good morning, let us start our vocabulary drill early.'",
                "bn": "'শুভ সকাল, চলুন আমরা সকাল সকাল শব্দার্থের পাঠ শুরু করি।'",
                "used_words": ["Good morning"]
            },
            {
                "en": "'Do you mind if we practice aloud?' 'No, not at all!'",
                "bn": "'আমরা কি জোরে শব্দ করে পড়তে পারি?' 'না, মোটেও কোনো অসুবিধা নেই!'",
                "used_words": ["No"]
            },
            {
                "en": "'Of course, speaking aloud builds confident pronunciation.'",
                "bn": "'অবশ্যই, জোরে কথা বললে উচ্চারণে আত্মবিশ্বাস বাড়ে।'",
                "used_words": ["Of course"]
            },
            {
                "en": "'Good night, sleep well and rest your mind tonight.'",
                "bn": "'শুভ রাত্রি, শান্তিতে ঘুমাও এবং মনকে পূর্ণ বিশ্রাম দাও।'",
                "used_words": ["Good night"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "শুভ সকাল, আপনার দিনটি ভালো কাটুক!",
                "expected_en": "Good morning, have a great day!",
                "accepted_variants": ["Good morning, have a good day!"],
                "required_keywords": ["good", "morning", "day"],
                "word_tiles": make_word_tiles("Good morning, have a great day!", ["night", "course", "hi"], seed=279)
            },
            {
                "prompt_bn": "অবশ্যই, আমি তোমাকে সাহায্য করব।",
                "expected_en": "Of course, I will help you.",
                "accepted_variants": ["Of course, I can help you."],
                "required_keywords": ["course", "help"],
                "word_tiles": make_word_tiles("Of course, I will help you.", ["morning", "night", "no"], seed=280)
            },
            {
                "prompt_bn": "শুভ রাত্রি, মিষ্টি স্বপ্ন!",
                "expected_en": "Good night, sweet dreams!",
                "accepted_variants": ["Good night, sleep well!"],
                "required_keywords": ["good", "night"],
                "word_tiles": make_word_tiles("Good night, sweet dreams!", ["morning", "course", "hi"], seed=281)
            }
        ]
    },
    {
        "unit_id": "u014",
        "batch_index": 3,
        "episode_title_en": "Episode 4: Concluding the Daily Class",
        "episode_title_bn": "পর্ব ৪: ক্লাসের বিদায়ী সম্ভাষণ",
        "target_words": ["Okay", "Pardon", "Please", "See you", "Sure"],
        "story_lines": [
            {
                "en": "'Please sit down comfortably in your seats,' the teacher said.",
                "bn": "'দয়া করে আপনারা সবাই নিজের আসনে আরাম করে বসুন,' শিক্ষক বললেন।",
                "used_words": ["Please"]
            },
            {
                "en": "'Pardon me, could you explain that third word again?'",
                "bn": "'ক্ষমা করবেন, আপনি কি তৃতীয় শব্দটি আবার বুঝিয়ে বলবেন?'",
                "used_words": ["Pardon"]
            },
            {
                "en": "'Sure, I would be glad to clarify it,' the tutor replied.",
                "bn": "'নিশ্চয়ই, এটি বুঝিয়ে দিতে পারলে আমার ভালোই লাগবে,' শিক্ষক উত্তর দিলেন।",
                "used_words": ["Sure"]
            },
            {
                "en": "'Okay, that explanation makes everything clear now.'",
                "bn": "'ঠিক আছে, আপনার এই ব্যাখ্যায় বিষয়টি এখন পরিষ্কার হয়ে গেল।'",
                "used_words": ["Okay"]
            },
            {
                "en": "'See you tomorrow morning for the next module!' they waved.",
                "bn": "'আগামীকাল সকালে পরবর্তী পাঠের জন্য আবার দেখা হবে!' তারা হাত নাড়ল।",
                "used_words": ["See you"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "দয়া করে আমাকে সাহায্য করুন।",
                "expected_en": "Please help me.",
                "accepted_variants": ["Please help me with this."],
                "required_keywords": ["please", "help"],
                "word_tiles": make_word_tiles("Please help me.", ["pardon", "sure", "okay"], seed=282)
            },
            {
                "prompt_bn": "ক্ষমা করবেন, আমি শুনতে পাইনি।",
                "expected_en": "Pardon me, I could not hear.",
                "accepted_variants": ["Pardon me, I couldn't hear."],
                "required_keywords": ["pardon", "hear"],
                "word_tiles": make_word_tiles("Pardon me, I could not hear.", ["please", "sure", "see"], seed=283)
            },
            {
                "prompt_bn": "আগামীকাল আবার দেখা হবে!",
                "expected_en": "See you tomorrow!",
                "accepted_variants": ["See you again tomorrow!"],
                "required_keywords": ["see", "you", "tomorrow"],
                "word_tiles": make_word_tiles("See you tomorrow!", ["pardon", "sure", "okay"], seed=284)
            }
        ]
    }
]
