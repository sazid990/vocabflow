"""
stories_a0_part1.py — Stories & Conversions for Units 1–7 (28 Batches)
======================================================================
"""

from story_helpers import make_word_tiles

STORIES_PART_1 = [
    # ── UNIT 1: ANIMALS & NATURE ──
    {
        "unit_id": "u001",
        "batch_index": 0,
        "episode_title_en": "Episode 1: Morning at the Homestead",
        "episode_title_bn": "পর্ব ১: বাড়ির শান্ত উঠোন",
        "target_words": ["Bird", "Cloud", "Cow", "Crow", "Duck"],
        "story_lines": [
            {
                "en": "A sweet little bird sang softly on the tree branch.",
                "bn": "গাছের ডালে বসে একটি ছোট্ট মিষ্টি পাখি গান গাইছিল।",
                "used_words": ["Bird"]
            },
            {
                "en": "A single white cloud floated peacefully across the blue sky.",
                "bn": "নীল আকাশের বুকে একটিমাত্র সাদা মেঘ ভেসে বেড়াচ্ছিল।",
                "used_words": ["Cloud"]
            },
            {
                "en": "The gentle dairy cow chewed grass near the barn.",
                "bn": "শান্ত গাভীটি গোয়ালের কাছে মনের সুখে ঘাস খাচ্ছিল।",
                "used_words": ["Cow"]
            },
            {
                "en": "A clever black crow sat near the pitcher looking for water.",
                "bn": "একটি চালাক কালো কাক কলসির কাছে বসে পানির খোঁজ করছিল।",
                "used_words": ["Crow"]
            },
            {
                "en": "Meanwhile, a white duck paddled smoothly in the pond.",
                "bn": "এদিকে একটি সাদা হাঁস পুকুরের জলে ভেসে সাঁতার কাটছিল।",
                "used_words": ["Duck"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "গাছের ওপর একটি পাখি গান গাইছে।",
                "expected_en": "A bird is singing on the tree.",
                "accepted_variants": ["A bird sings on the tree.", "There is a bird singing on the tree."],
                "required_keywords": ["bird", "tree"],
                "word_tiles": make_word_tiles("A bird is singing on the tree.", ["duck", "crow", "fly"], seed=101)
            },
            {
                "prompt_bn": "গরুটি মাঠে ঘাস খাচ্ছে।",
                "expected_en": "The cow is eating grass in the field.",
                "accepted_variants": ["The cow eats grass in the field."],
                "required_keywords": ["cow", "grass"],
                "word_tiles": make_word_tiles("The cow is eating grass in the field.", ["duck", "bird", "water"], seed=102)
            },
            {
                "prompt_bn": "পুকুরে একটি সাদা হাঁস সাঁতার কাটছে।",
                "expected_en": "A white duck is swimming in the pond.",
                "accepted_variants": ["A white duck swims in the pond."],
                "required_keywords": ["white", "duck", "pond"],
                "word_tiles": make_word_tiles("A white duck is swimming in the pond.", ["crow", "sky", "cloud"], seed=103)
            }
        ]
    },
    {
        "unit_id": "u001",
        "batch_index": 1,
        "episode_title_en": "Episode 2: Walking into the Pasture",
        "episode_title_bn": "পর্ব ২: সবুজ চারণভূমির পথে",
        "target_words": ["Earth", "Flower", "Goat", "Grass", "Horse"],
        "story_lines": [
            {
                "en": "The moist earth smelled fresh after early morning mist.",
                "bn": "ভোরের কুয়াশার পর ভেজা মাটির এক মিষ্টি ঘ্রাণ পাওয়া গেল।",
                "used_words": ["Earth"]
            },
            {
                "en": "A yellow flower bloomed brightly along the walkway.",
                "bn": "পথের পাশে একটি মিষ্টি হলুদ ফুল চমৎকারভাবে ফুটেছিল।",
                "used_words": ["Flower"]
            },
            {
                "en": "A playful young goat skipped around the grassy mound.",
                "bn": "একটি দুরন্ত ছাগলছানা ঘাসের ঢিবির চারপাশ দিয়ে লাফালাফি করছিল।",
                "used_words": ["Goat"]
            },
            {
                "en": "Lush green grass covered the wide open hillside.",
                "bn": "সবুজ তাজা ঘাস পুরো পাহাড়ি চারণভূমিকে ঢেকে রেখেছিল।",
                "used_words": ["Grass"]
            },
            {
                "en": "A strong brown horse galloped freely across the open meadow.",
                "bn": "একটি শক্তিশালী বাদামি ঘোড়া খোলা প্রান্তরে মনের আনন্দে ছুটে চলল।",
                "used_words": ["Horse"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "মাঠে সবুজ ঘাস রয়েছে।",
                "expected_en": "There is green grass in the field.",
                "accepted_variants": ["Green grass grows in the field."],
                "required_keywords": ["green", "grass", "field"],
                "word_tiles": make_word_tiles("There is green grass in the field.", ["horse", "flower", "red"], seed=104)
            },
            {
                "prompt_bn": "ঘোড়াটি খুব দ্রুত দৌড়ায়।",
                "expected_en": "The horse runs very fast.",
                "accepted_variants": ["The horse is running very fast."],
                "required_keywords": ["horse", "fast"],
                "word_tiles": make_word_tiles("The horse runs very fast.", ["goat", "grass", "slow"], seed=105)
            },
            {
                "prompt_bn": "আমি একটি সুন্দর ফুল দেখতে পাচ্ছি।",
                "expected_en": "I see a beautiful flower.",
                "accepted_variants": ["I can see a beautiful flower."],
                "required_keywords": ["see", "beautiful", "flower"],
                "word_tiles": make_word_tiles("I see a beautiful flower.", ["earth", "goat", "red"], seed=106)
            }
        ]
    },
    {
        "unit_id": "u001",
        "batch_index": 2,
        "episode_title_en": "Episode 3: By the River and Distant Hills",
        "episode_title_bn": "পর্ব ৩: নদী আর দূরের পাহাড়",
        "target_words": ["Lake", "Mountain", "Rain", "River", "Rose"],
        "story_lines": [
            {
                "en": "We walked past a tranquil blue lake nestled in the valley.",
                "bn": "আমরা উপত্যকায় অবস্থিত একটি শান্ত নীল হ্রদের পাশ দিয়ে হেঁটে গেলাম।",
                "used_words": ["Lake"]
            },
            {
                "en": "In the distance, a tall green mountain touched the clouds.",
                "bn": "দূরে এক উঁচু সবুজ পাহাড় মেঘের সাথে মিতালী করছিল।",
                "used_words": ["Mountain"]
            },
            {
                "en": "Gentle droplets of rain began to fall from the sky.",
                "bn": "আকাশ থেকে তখন হালকা বৃষ্টির ফোঁটা ঝরতে লাগল।",
                "used_words": ["Rain"]
            },
            {
                "en": "The wide river flowed calmly toward the distant ocean.",
                "bn": "প্রশস্ত নদীটি শান্তভাবে সাগরের দিকে বয়ে চলছিল।",
                "used_words": ["River"]
            },
            {
                "en": "A wild red rose flourished beside the riverside trail.",
                "bn": "নদীর ধারের পথটিতে একটি সুন্দর লাল বুনো গোলাপ ফুটে ছিল।",
                "used_words": ["Rose"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "বাইরে বৃষ্টি হচ্ছে।",
                "expected_en": "It is raining outside.",
                "accepted_variants": ["It rains outside.", "Rain is falling outside."],
                "required_keywords": ["raining", "outside"],
                "word_tiles": make_word_tiles("It is raining outside.", ["lake", "river", "sun"], seed=107)
            },
            {
                "prompt_bn": "নদীটি পাহাড়ের পাশ দিয়ে বয়ে গেছে।",
                "expected_en": "The river flows beside the mountain.",
                "accepted_variants": ["The river runs past the mountain."],
                "required_keywords": ["river", "mountain"],
                "word_tiles": make_word_tiles("The river flows beside the mountain.", ["rose", "lake", "rain"], seed=108)
            },
            {
                "prompt_bn": "এই লাল গোলাপটি খুব সুন্দর।",
                "expected_en": "This red rose is very beautiful.",
                "accepted_variants": ["This red rose looks very beautiful."],
                "required_keywords": ["red", "rose", "beautiful"],
                "word_tiles": make_word_tiles("This red rose is very beautiful.", ["lake", "water", "tree"], seed=109)
            }
        ]
    },
    {
        "unit_id": "u001",
        "batch_index": 3,
        "episode_title_en": "Episode 4: Evening Breeze beneath the Big Tree",
        "episode_title_bn": "পর্ব ৪: বিশাল গাছের ছায়ায় সান্ধ্য বাতাস",
        "target_words": ["Sea", "Sheep", "Tree", "Wind", "Arm"],
        "story_lines": [
            {
                "en": "We sat beneath a massive shady banyan tree to rest.",
                "bn": "আমরা বিশ্রাম নিতে বিশাল এক বটগাছের শীতল ছায়ায় বসলাম।",
                "used_words": ["Tree"]
            },
            {
                "en": "A cool evening wind rustled the leaves softly.",
                "bn": "মনোরম শীতল সান্ধ্য বাতাস গাছের পাতায় মৃদু দোলা দিল।",
                "used_words": ["Wind"]
            },
            {
                "en": "A flock of white sheep grazed quietly down the slope.",
                "bn": "সাদা ভেড়ার একটি দল ঢালে শান্তভাবে ঘাস খাচ্ছিল।",
                "used_words": ["Sheep"]
            },
            {
                "en": "He raised his tired arm to point toward the distant sea.",
                "bn": "সে তার হাত তুলে দূর দিগন্তের নীল সাগরের দিক নির্দেশ করল।",
                "used_words": ["Arm", "Sea"]
            },
            {
                "en": "The open sea looked endless under the golden twilight sky.",
                "bn": "গোধূলির সোনালি আকাশের নিচে সুবিশাল সমুদ্র সীমানাহীন মনে হচ্ছিল।",
                "used_words": ["Sea"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "বাতাস খুব ঠান্ডা।",
                "expected_en": "The wind is very cold.",
                "accepted_variants": ["The wind feels very cold."],
                "required_keywords": ["wind", "cold"],
                "word_tiles": make_word_tiles("The wind is very cold.", ["tree", "sea", "warm"], seed=110)
            },
            {
                "prompt_bn": "গাছের নিচে বসো।",
                "expected_en": "Sit under the tree.",
                "accepted_variants": ["Sit down under the tree."],
                "required_keywords": ["sit", "tree"],
                "word_tiles": make_word_tiles("Sit under the tree.", ["arm", "sheep", "sea"], seed=111)
            },
            {
                "prompt_bn": "আমরা সমুদ্র দেখতে চাই।",
                "expected_en": "We want to see the sea.",
                "accepted_variants": ["We want to look at the sea."],
                "required_keywords": ["want", "see", "sea"],
                "word_tiles": make_word_tiles("We want to see the sea.", ["sheep", "tree", "river"], seed=112)
            }
        ]
    },

    # ── UNIT 2: BODY & HEALTH ──
    {
        "unit_id": "u002",
        "batch_index": 0,
        "episode_title_en": "Episode 1: Morning Health and Senses",
        "episode_title_bn": "পর্ব ১: সকালের শারীরিক অনুভূতি",
        "target_words": ["Back", "Blood", "Ear", "Eye", "Feet"],
        "story_lines": [
            {
                "en": "He opened every eye slowly as the morning alarm rang.",
                "bn": "সকালের অ্যালার্ম বাজতেই সে ধীরে ধীরে চোখ মেলে তাকাল।",
                "used_words": ["Eye"]
            },
            {
                "en": "He listened carefully with each ear to hear the birds chirping.",
                "bn": "পাখিদের মিষ্টি গান শোনার জন্য সে কান খাড়া করল।",
                "used_words": ["Ear"]
            },
            {
                "en": "He stretched his upper back to relieve overnight stiffness.",
                "bn": "রাতের জড়তা কাটাতে সে তার পিঠ ভালো করে টানটান করল।",
                "used_words": ["Back"]
            },
            {
                "en": "He placed both warm feet onto the clean wooden floor.",
                "bn": "সে তার পা দুটো মেঝের ওপর নামিয়ে রাখল।",
                "used_words": ["Feet"]
            },
            {
                "en": "A light morning walk keeps fresh blood circulating smoothly.",
                "bn": "সকালের হালকা হাঁটা রক্ত চলাচল স্বাভাবিক ও সচল রাখে।",
                "used_words": ["Blood"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমার চোখ বন্ধ করো না।",
                "expected_en": "Do not close your eyes.",
                "accepted_variants": ["Don't close your eyes."],
                "required_keywords": ["close", "eyes"],
                "word_tiles": make_word_tiles("Do not close your eyes.", ["ear", "feet", "open"], seed=113)
            },
            {
                "prompt_bn": "সোজা হয়ে পিঠ সোজা রাখো।",
                "expected_en": "Keep your back straight.",
                "accepted_variants": ["Hold your back straight."],
                "required_keywords": ["back", "straight"],
                "word_tiles": make_word_tiles("Keep your back straight.", ["blood", "feet", "hand"], seed=114)
            },
            {
                "prompt_bn": "জুতো খুলে পা পরিষ্কার করো।",
                "expected_en": "Clean your feet after taking off shoes.",
                "accepted_variants": ["Wash your feet after taking off shoes."],
                "required_keywords": ["feet", "clean"],
                "word_tiles": make_word_tiles("Clean your feet after taking off shoes.", ["ear", "eye", "back"], seed=115)
            }
        ]
    },
    {
        "unit_id": "u002",
        "batch_index": 1,
        "episode_title_en": "Episode 2: Getting Ready for the Day",
        "episode_title_bn": "পর্ব ২: কাজের প্রস্তুতি",
        "target_words": ["Finger", "Foot", "Hand", "Head", "Leg"],
        "story_lines": [
            {
                "en": "He washed his right hand thoroughly using fresh water.",
                "bn": "সে বিশুদ্ধ পানি দিয়ে ভালো করে নিজের হাত ধুয়ে নিল।",
                "used_words": ["Hand"]
            },
            {
                "en": "He pointed his index finger toward the calendar on the wall.",
                "bn": "সে দেয়ালে টাঙানো ক্যালেন্ডারের দিকে আঙুল নির্দেশ করল।",
                "used_words": ["Finger"]
            },
            {
                "en": "He nodded his alert head as he recalled his daily tasks.",
                "bn": "দিনের কাজের কথা মনে পড়তেই সে মাথা নেড়ে সায় দিল।",
                "used_words": ["Head"]
            },
            {
                "en": "He slipped a comfortable shoe onto his tired left foot.",
                "bn": "সে তার বাঁ পায়ের পাতায় একটি আরামদায়ক জুতো পরে নিল।",
                "used_words": ["Foot"]
            },
            {
                "en": "Regular walking strengthens every muscle in each leg.",
                "bn": "নিয়মিত হাঁটা পায়ের প্রতিটি পেশিকে শক্তিশালী করে তোলে।",
                "used_words": ["Leg"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "খাওয়ার আগে তোমার হাত ধোও।",
                "expected_en": "Wash your hand before eating.",
                "accepted_variants": ["Wash your hands before eating."],
                "required_keywords": ["wash", "hand", "eating"],
                "word_tiles": make_word_tiles("Wash your hand before eating.", ["head", "leg", "clean"], seed=116)
            },
            {
                "prompt_bn": "আমার মাথায় একটু ব্যথা করছে।",
                "expected_en": "My head hurts a little.",
                "accepted_variants": ["I have a mild headache.", "My head is aching a bit."],
                "required_keywords": ["head", "hurts"],
                "word_tiles": make_word_tiles("My head hurts a little.", ["finger", "foot", "leg"], seed=117)
            },
            {
                "prompt_bn": "সে তার পা নাড়াতে পারছে।",
                "expected_en": "He can move his leg.",
                "accepted_variants": ["He is able to move his leg."],
                "required_keywords": ["move", "leg"],
                "word_tiles": make_word_tiles("He can move his leg.", ["finger", "head", "hand"], seed=118)
            }
        ]
    },
    {
        "unit_id": "u002",
        "batch_index": 2,
        "episode_title_en": "Episode 3: At the Breakfast Table",
        "episode_title_bn": "পর্ব ৩: সকালের নাশতার টেবিলে",
        "target_words": ["Mouth", "Neck", "Nose", "Shoulder", "Stomach"],
        "story_lines": [
            {
                "en": "The rich aroma of warm tea reached his sensitive nose.",
                "bn": "গরম চায়ের লোভনীয় সুবাস তার নাকে এসে পৌঁছাল।",
                "used_words": ["Nose"]
            },
            {
                "en": "He took a small bite of toast and chewed it in his mouth.",
                "bn": "সে টোস্টের এক লোকমা মুখে নিল এবং ধীরে ধীরে চিবিয়ে খেল।",
                "used_words": ["Mouth"]
            },
            {
                "en": "He relaxed his tense neck by rotating his chin gently.",
                "bn": "সে আলতো করে মাথা ঘুরিয়ে ঘাড়ের জড়তা দূর করল।",
                "used_words": ["Neck"]
            },
            {
                "en": "He adjusted the shoulder strap of his leather study bag.",
                "bn": "সে তার চামড়ার ব্যাগের কাঁধের ফিতাটি ঠিক করে নিল।",
                "used_words": ["Shoulder"]
            },
            {
                "en": "Warm ginger tea felt soothing on an empty stomach.",
                "bn": "খালি পেটে হালকা গরম আদা চা খাওয়া বেশ আরামদায়ক মনে হলো।",
                "used_words": ["Stomach"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "কাটার সময় মুখ ঢেকে রাখো।",
                "expected_en": "Cover your mouth when coughing.",
                "accepted_variants": ["Cover your mouth while coughing."],
                "required_keywords": ["cover", "mouth"],
                "word_tiles": make_word_tiles("Cover your mouth when coughing.", ["neck", "nose", "hand"], seed=119)
            },
            {
                "prompt_bn": "ভারী বোঝা কাঁধে নিও না।",
                "expected_en": "Do not carry heavy loads on your shoulder.",
                "accepted_variants": ["Don't carry heavy weight on your shoulder."],
                "required_keywords": ["heavy", "shoulder"],
                "word_tiles": make_word_tiles("Do not carry heavy loads on your shoulder.", ["stomach", "neck", "mouth"], seed=120)
            },
            {
                "prompt_bn": "আমার পেট এখন ভরা।",
                "expected_en": "My stomach is full now.",
                "accepted_variants": ["My stomach feels full now."],
                "required_keywords": ["stomach", "full"],
                "word_tiles": make_word_tiles("My stomach is full now.", ["nose", "neck", "hungry"], seed=121)
            }
        ]
    },
    {
        "unit_id": "u002",
        "batch_index": 3,
        "episode_title_en": "Episode 4: Care at the Community Clinic",
        "episode_title_bn": "পর্ব ৪: কমিউনিটি ক্লিনিকে যত্ন",
        "target_words": ["Teeth", "Tongue", "Tooth", "Community", "Free"],
        "story_lines": [
            {
                "en": "Brushing your white teeth twice daily prevents tooth decay.",
                "bn": "দিনে দুবার দাঁত ব্রাশ করা দাঁতের ক্ষয় রোধ করে।",
                "used_words": ["Teeth", "Tooth"]
            },
            {
                "en": "The clinic doctor asked him to stick out his tongue.",
                "bn": "ক্লিনিকের ডাক্তার তাকে জিভ বের করে দেখাতে বললেন।",
                "used_words": ["Tongue"]
            },
            {
                "en": "He examined a sensitive aching tooth with careful precision.",
                "bn": "তিনি ব্যথাতুর দাঁতটি অত্যন্ত সতর্কতার সাথে পরীক্ষা করলেন।",
                "used_words": ["Tooth"]
            },
            {
                "en": "Our local neighborhood community clinic provides essential medical care.",
                "bn": "আমাদের পাড়ার কমিউনিটি ক্লিনিকটি নিয়মিত স্বাস্থ্যসেবা প্রদান করে।",
                "used_words": ["Community"]
            },
            {
                "en": "Basic routine dental checkups are completely free for all children.",
                "bn": "শিশুদের জন্য দাঁতের প্রাথমিক পরীক্ষা সম্পূর্ণ বিনামূল্যে করা হয়।",
                "used_words": ["Free"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "প্রতিদিন তোমার দাঁত ব্রাশ করো।",
                "expected_en": "Brush your teeth every day.",
                "accepted_variants": ["Brush your teeth daily."],
                "required_keywords": ["brush", "teeth"],
                "word_tiles": make_word_tiles("Brush your teeth every day.", ["tongue", "tooth", "clean"], seed=122)
            },
            {
                "prompt_bn": "এই স্বাস্থ্য পরীক্ষা সম্পূর্ণ বিনামূল্যে।",
                "expected_en": "This health checkup is completely free.",
                "accepted_variants": ["This checkup is totally free."],
                "required_keywords": ["free", "checkup"],
                "word_tiles": make_word_tiles("This health checkup is completely free.", ["community", "teeth", "cost"], seed=123)
            },
            {
                "prompt_bn": "আমাদের সম্প্রদায় সবাইকে সাহায্য করে।",
                "expected_en": "Our community helps everyone.",
                "accepted_variants": ["Our community supports everyone."],
                "required_keywords": ["community", "helps"],
                "word_tiles": make_word_tiles("Our community helps everyone.", ["free", "teeth", "people"], seed=124)
            }
        ]
    },

    # ── UNIT 3: CLOTHES & STYLE ──
    {
        "unit_id": "u003",
        "batch_index": 0,
        "episode_title_en": "Episode 1: Memories of a Family Gathering",
        "episode_title_bn": "পর্ব ১: পারিবারিক মিলনমেলা",
        "target_words": ["Living", "Remember", "Act", "Face", "Family girl"],
        "story_lines": [
            {
                "en": "I always remember the warm laughter of our family reunions.",
                "bn": "পারিবারিক মিলনমেলার সেই মধুর হাসির কথা আমি সবসময় মনে রাখি।",
                "used_words": ["Remember"]
            },
            {
                "en": "Good manners require us to act with kindness and modesty.",
                "bn": "ভদ্রতার দাবি হলো আমাদের নম্রতা ও শালীনতার সাথে আচরণ করা।",
                "used_words": ["Act"]
            },
            {
                "en": "A gentle smile brightened her pleasant calm face.",
                "bn": "একটি মিষ্টি হাসি তার শান্ত চেহারাকে উজ্জ্বল করে তুলল।",
                "used_words": ["Face"]
            },
            {
                "en": "She grew up as a traditional and loving family girl.",
                "bn": "সে একজন ঘরোয়া ও দায়িত্বশীল মেয়ে হিসেবে বড় হয়েছে।",
                "used_words": ["Family girl"]
            },
            {
                "en": "Living in peace with relatives brings genuine happiness.",
                "bn": "আত্মীয়স্বজনের সাথে শান্তিতে বসবাস সত্যিকারের আনন্দ এনে দেয়।",
                "used_words": ["Living"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমার কথা মনে রেখো।",
                "expected_en": "Remember my words.",
                "accepted_variants": ["Please remember what I said."],
                "required_keywords": ["remember", "words"],
                "word_tiles": make_word_tiles("Remember my words.", ["act", "face", "forget"], seed=125)
            },
            {
                "prompt_bn": "সবার সাথে ভালো আচরণ করো।",
                "expected_en": "Act nicely with everyone.",
                "accepted_variants": ["Act politely with all."],
                "required_keywords": ["act", "nicely"],
                "word_tiles": make_word_tiles("Act nicely with everyone.", ["remember", "living", "bad"], seed=126)
            },
            {
                "prompt_bn": "তার মুখে সবসময় হাসি থাকে।",
                "expected_en": "There is always a smile on her face.",
                "accepted_variants": ["She always has a smile on her face."],
                "required_keywords": ["smile", "face"],
                "word_tiles": make_word_tiles("There is always a smile on her face.", ["act", "living", "sad"], seed=127)
            }
        ]
    },
    {
        "unit_id": "u003",
        "batch_index": 1,
        "episode_title_en": "Episode 2: Choosing Outfits for Cold Weather",
        "episode_title_bn": "পর্ব ২: শীতের পোশাকের পছন্দ",
        "target_words": ["Right", "Think", "Cap", "Coat", "Hat"],
        "story_lines": [
            {
                "en": "I think the weather will turn chilly this evening.",
                "bn": "আমার মনে হয় আজ সন্ধ্যায় বেশ ঠান্ডা পড়বে।",
                "used_words": ["Think"]
            },
            {
                "en": "It is right to dress warmly before leaving the house.",
                "bn": "বাড়ি থেকে বের হওয়ার আগে পর্যাপ্ত গরম পোশাক পরা উচিত।",
                "used_words": ["Right"]
            },
            {
                "en": "He put on a woolen sports cap to cover his ears.",
                "bn": "কান ঢেকে রাখতে সে একটি উলের ক্যাপ পরে নিল।",
                "used_words": ["Cap"]
            },
            {
                "en": "His grandfather wore a wide-brimmed classic straw hat.",
                "bn": "তার দাদা একটি চওড়া রোদটুপি মাথায় পরেছিলেন।",
                "used_words": ["Hat"]
            },
            {
                "en": "He hung his heavy black winter coat on the wooden peg.",
                "bn": "সে তার কালো শীতের কোটটি কাঠের হুকে ঝুলিয়ে রাখল।",
                "used_words": ["Coat"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি মনে করি এটা সঠিক।",
                "expected_en": "I think this is right.",
                "accepted_variants": ["I believe this is correct."],
                "required_keywords": ["think", "right"],
                "word_tiles": make_word_tiles("I think this is right.", ["cap", "coat", "wrong"], seed=128)
            },
            {
                "prompt_bn": "বাইরে তোমার টুপি পরে নাও।",
                "expected_en": "Put on your cap outside.",
                "accepted_variants": ["Wear your cap outside."],
                "required_keywords": ["cap", "outside"],
                "word_tiles": make_word_tiles("Put on your cap outside.", ["coat", "hat", "inside"], seed=129)
            },
            {
                "prompt_bn": "এই গরম কোটটি আমার।",
                "expected_en": "This warm coat is mine.",
                "accepted_variants": ["This warm coat belongs to me."],
                "required_keywords": ["warm", "coat", "mine"],
                "word_tiles": make_word_tiles("This warm coat is mine.", ["hat", "cap", "yours"], seed=130)
            }
        ]
    },
    {
        "unit_id": "u003",
        "batch_index": 2,
        "episode_title_en": "Episode 3: Dressing for the City Trip",
        "episode_title_bn": "পর্ব ৩: শহরে যাওয়ার প্রস্তুতি",
        "target_words": ["Jacket", "Pants", "Pocket", "Shirt", "Shoes"],
        "story_lines": [
            {
                "en": "He wore a crisp white cotton shirt to the interview.",
                "bn": "সে সাক্ষাত্কারের জন্য একটি পরিপাটি সাদা সুতির শার্ট পরল।",
                "used_words": ["Shirt"]
            },
            {
                "en": "Dark blue denim pants suited the informal college setting.",
                "bn": "গাঢ় নীল প্যান্ট কলেজের জন্য বেশ মানানসই ছিল।",
                "used_words": ["Pants"]
            },
            {
                "en": "He slipped his travel ticket into his breast pocket.",
                "bn": "সে তার ভ্রমণের টিকিটটি বুকের পকেটে ঢুকিয়ে নিল।",
                "used_words": ["Pocket"]
            },
            {
                "en": "Zip up your warm leather jacket against the cool wind.",
                "bn": "ঠান্ডা বাতাস থেকে বাঁচতে চামড়ার জ্যাকেটের চেইন টেনে নিন।",
                "used_words": ["Jacket"]
            },
            {
                "en": "He polished his black leather shoes until they shone.",
                "bn": "সে তার কালো চামড়ার জুতো জোড়া চকচকে করে পালিশ করল।",
                "used_words": ["Shoes"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "পকেটে চাবিটি রাখো।",
                "expected_en": "Keep the key in your pocket.",
                "accepted_variants": ["Put the key in your pocket."],
                "required_keywords": ["key", "pocket"],
                "word_tiles": make_word_tiles("Keep the key in your pocket.", ["shoes", "jacket", "shirt"], seed=131)
            },
            {
                "prompt_bn": "তার শার্টটি খুব পরিষ্কার।",
                "expected_en": "His shirt is very clean.",
                "accepted_variants": ["Her shirt is very clean."],
                "required_keywords": ["shirt", "clean"],
                "word_tiles": make_word_tiles("His shirt is very clean.", ["pants", "pocket", "dirty"], seed=132)
            },
            {
                "prompt_bn": "আমার নতুন জুতো দরকার।",
                "expected_en": "I need new shoes.",
                "accepted_variants": ["I need a pair of new shoes."],
                "required_keywords": ["need", "new", "shoes"],
                "word_tiles": make_word_tiles("I need new shoes.", ["jacket", "pants", "shirt"], seed=133)
            }
        ]
    },
    {
        "unit_id": "u003",
        "batch_index": 3,
        "episode_title_en": "Episode 4: Packing Accessories into the Bag",
        "episode_title_bn": "পর্ব ৪: ব্যাগে জিনিসপত্র গোছানো",
        "target_words": ["Socks", "Gray", "Round", "Black", "Blue"],
        "story_lines": [
            {
                "en": "He folded two pairs of warm woolen socks neatly.",
                "bn": "সে দুই জোড়া গরম উলের মোজা পরিপাটি করে ভাঁজ করল।",
                "used_words": ["Socks"]
            },
            {
                "en": "He picked out an elegant gray scarf for the morning.",
                "bn": "সকালের জন্য সে একটি মার্জিত ধূসর রঙের মাফলার বেছে নিল।",
                "used_words": ["Gray"]
            },
            {
                "en": "A round silver clock ticked steadily on the desk.",
                "bn": "পড়ার টেবিলে একটি গোল রুপালি ঘড়ি একটানা টিকটিক করছিল।",
                "used_words": ["Round"]
            },
            {
                "en": "He placed his black umbrella into the side pouch.",
                "bn": "সে তার কালো ছাতাটি ব্যাগের পাশের অংশে ঢুকিয়ে রাখল।",
                "used_words": ["Black"]
            },
            {
                "en": "A bright blue notebook completed his travel gear.",
                "bn": "একটি উজ্জ্বল নীল নোটবুক তার ভ্রমণের প্রস্তুতিকে পূর্ণতা দিল।",
                "used_words": ["Blue"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমার কালো মোজা কোথায়?",
                "expected_en": "Where are my black socks?",
                "accepted_variants": ["Where are my black socks located?"],
                "required_keywords": ["where", "black", "socks"],
                "word_tiles": make_word_tiles("Where are my black socks?", ["blue", "gray", "round"], seed=134)
            },
            {
                "prompt_bn": "আকাশ আজ নীল।",
                "expected_en": "The sky is blue today.",
                "accepted_variants": ["The sky looks blue today."],
                "required_keywords": ["sky", "blue", "today"],
                "word_tiles": make_word_tiles("The sky is blue today.", ["gray", "black", "round"], seed=135)
            },
            {
                "prompt_bn": "টেবিলটি গোলাকার।",
                "expected_en": "The table is round.",
                "accepted_variants": ["This table is round in shape."],
                "required_keywords": ["table", "round"],
                "word_tiles": make_word_tiles("The table is round.", ["black", "socks", "square"], seed=136)
            }
        ]
    },

    # ── UNIT 4: COLORS & VISUALS ──
    {
        "unit_id": "u004",
        "batch_index": 0,
        "episode_title_en": "Episode 1: The Artisan's Color Palette",
        "episode_title_bn": "পর্ব ১: শিল্পীর বর্ণিল রঙের প্যালেট",
        "target_words": ["Brown", "Gold", "Green", "Orange", "Pink"],
        "story_lines": [
            {
                "en": "The clay potter shaped rich brown mud into a vase.",
                "bn": "কুমার বাদামি নরম মাটি দিয়ে একটি সুন্দর ফুলদানি গড়লেন।",
                "used_words": ["Brown"]
            },
            {
                "en": "He painted fine gold borders around the ceramic rim.",
                "bn": "তিনি পাত্রটির কিনারায় সোনালি রঙের চমৎকার বর্ডার আঁকলেন।",
                "used_words": ["Gold"]
            },
            {
                "en": "Lush green leaves decorated the middle pattern.",
                "bn": "মাঝখানের অংশে সতেজ সবুজ পাতার নকশা আঁকা হলো।",
                "used_words": ["Green"]
            },
            {
                "en": "A vibrant splash of bright orange resembled the setting sun.",
                "bn": "এক ফোঁটা উজ্জ্বল কমলা রঙ ঠিক ডুবন্ত সূর্যের রূপ ফুটিয়ে তুলল।",
                "used_words": ["Orange"]
            },
            {
                "en": "Soft pink petals finished the floral design.",
                "bn": "কোমল গোলাপি পাপড়িগুলো ফুলের নকশাটিকে পূর্ণতা দিল।",
                "used_words": ["Pink"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "পাতাগুলো সবুজ।",
                "expected_en": "The leaves are green.",
                "accepted_variants": ["These leaves are green."],
                "required_keywords": ["leaves", "green"],
                "word_tiles": make_word_tiles("The leaves are green.", ["brown", "gold", "pink"], seed=137)
            },
            {
                "prompt_bn": "কমলা একটি মিষ্টি ফল।",
                "expected_en": "Orange is a sweet fruit.",
                "accepted_variants": ["An orange is a sweet fruit."],
                "required_keywords": ["orange", "sweet", "fruit"],
                "word_tiles": make_word_tiles("Orange is a sweet fruit.", ["gold", "pink", "brown"], seed=138)
            },
            {
                "prompt_bn": "তার ব্যাগটি বাদামি রঙের।",
                "expected_en": "His bag is brown.",
                "accepted_variants": ["Her bag is brown in color."],
                "required_keywords": ["bag", "brown"],
                "word_tiles": make_word_tiles("His bag is brown.", ["gold", "orange", "pink"], seed=139)
            }
        ]
    },
    {
        "unit_id": "u004",
        "batch_index": 1,
        "episode_title_en": "Episode 2: Painting without Any Problem",
        "episode_title_bn": "পর্ব ২: কোনো সমস্যা ছাড়াই ছবি আঁকা",
        "target_words": ["Purple", "Red", "White", "Yellow", "Problem"],
        "story_lines": [
            {
                "en": "He mixed deep purple paint to shade the shadows.",
                "bn": "ছায়া আঁকার জন্য সে গাঢ় বেগুনি রঙ মিশিয়ে নিল।",
                "used_words": ["Purple"]
            },
            {
                "en": "A striking stroke of bold red defined the horizon.",
                "bn": "এক টানে আঁকা উজ্জ্বল লাল রঙ দিগন্তকে ফুটিয়ে তুলল।",
                "used_words": ["Red"]
            },
            {
                "en": "Pure white highlights made the clouds appear lifelike.",
                "bn": "ধবধবে সাদা রঙের ছোঁয়া মেঘগুলোকে জীবন্ত করে তুলল।",
                "used_words": ["White"]
            },
            {
                "en": "A cheerful yellow glow illuminated the village cottage.",
                "bn": "একটি মিষ্টি হলুদ আলো গ্রামের কুঁড়েঘরটিকে আলোকিত করল।",
                "used_words": ["Yellow"]
            },
            {
                "en": "The artist completed his masterpiece without any problem.",
                "bn": "শিল্পী কোনো সমস্যা ছাড়াই তার সেরা চিত্রকর্মটি সম্পন্ন করলেন।",
                "used_words": ["Problem"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "এখানে কোনো সমস্যা নেই।",
                "expected_en": "There is no problem here.",
                "accepted_variants": ["No problem here."],
                "required_keywords": ["no", "problem"],
                "word_tiles": make_word_tiles("There is no problem here.", ["red", "white", "yellow"], seed=140)
            },
            {
                "prompt_bn": "সূর্যমুখী ফুল হলুদ হয়।",
                "expected_en": "Sunflowers are yellow.",
                "accepted_variants": ["A sunflower is yellow."],
                "required_keywords": ["sunflower", "yellow"],
                "word_tiles": make_word_tiles("Sunflowers are yellow.", ["red", "purple", "white"], seed=141)
            },
            {
                "prompt_bn": "এই সাদা শার্টটি পরো।",
                "expected_en": "Wear this white shirt.",
                "accepted_variants": ["Put on this white shirt."],
                "required_keywords": ["wear", "white", "shirt"],
                "word_tiles": make_word_tiles("Wear this white shirt.", ["problem", "purple", "red"], seed=142)
            }
        ]
    },
    {
        "unit_id": "u004",
        "batch_index": 2,
        "episode_title_en": "Episode 3: Setting up the Gallery Stand",
        "episode_title_bn": "পর্ব ৩: গ্যালারির প্রদর্শনী সাজানো",
        "target_words": ["Stand", "Control", "Light", "For example", "Good luck"],
        "story_lines": [
            {
                "en": "We helped him set up a wooden easel stand in the hall.",
                "bn": "আমরা মিলনায়তনে তাকে একটি কাঠের ছবির স্ট্যান্ড বসাতে সাহায্য করলাম।",
                "used_words": ["Stand"]
            },
            {
                "en": "Bright ceiling fixtures shed ample light upon the art.",
                "bn": "সিলিংয়ের উজ্জ্বল বাতিগুলো ছবির ওপর চমৎকার আলো ফেলল।",
                "used_words": ["Light"]
            },
            {
                "en": "He adjusted the switch to control the hall brightness.",
                "bn": "ঘরের আলোর তীব্রতা নিয়ন্ত্রণ করতে সে সুইচটি ঘোরাল।",
                "used_words": ["Control"]
            },
            {
                "en": "For example, softer lighting highlights fine details.",
                "bn": "উদাহরণস্বরূপ, নরম আলো ছবির সূক্ষ্ম কারুকাজকে ফুটিয়ে তোলে।",
                "used_words": ["For example"]
            },
            {
                "en": "The museum curator smiled and wished him good luck.",
                "bn": "জাদুঘরের কিউরেটর হাসিমুখে তাকে আন্তরিক শুভকামনা জানালেন।",
                "used_words": ["Good luck"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আপনার পরীক্ষার জন্য শুভকামনা!",
                "expected_en": "Good luck with your exam!",
                "accepted_variants": ["Good luck for your exam!"],
                "required_keywords": ["good", "luck", "exam"],
                "word_tiles": make_word_tiles("Good luck with your exam!", ["stand", "light", "control"], seed=143)
            },
            {
                "prompt_bn": "ঘরের আলো জ্বালিয়ে দাও।",
                "expected_en": "Turn on the room light.",
                "accepted_variants": ["Switch on the light in the room."],
                "required_keywords": ["turn", "light"],
                "word_tiles": make_word_tiles("Turn on the room light.", ["stand", "control", "luck"], seed=144)
            },
            {
                "prompt_bn": "সোজা হয়ে দাঁড়াও।",
                "expected_en": "Stand up straight.",
                "accepted_variants": ["Please stand straight."],
                "required_keywords": ["stand", "straight"],
                "word_tiles": make_word_tiles("Stand up straight.", ["control", "light", "luck"], seed=145)
            }
        ]
    },
    {
        "unit_id": "u004",
        "batch_index": 3,
        "episode_title_en": "Episode 4: Welcoming Visitors to the Exhibition",
        "episode_title_bn": "পর্ব ৪: দর্শকদের বরণ করে নেওয়া",
        "target_words": ["I see", "No problem", "Bad", "Beautiful", "Big"],
        "story_lines": [
            {
                "en": "A big crowd of art lovers gathered at the gallery entrance.",
                "bn": "গ্যালারির ফটকে এক বিশাল শিল্পানুরাগী দর্শক সমবেত হলো।",
                "used_words": ["Big"]
            },
            {
                "en": "Every visitor remarked how beautiful the paintings looked.",
                "bn": "প্রতিটি দর্শনার্থী মন্তব্য করলেন ছবিগুলো দেখতে কতই না সুন্দর।",
                "used_words": ["Beautiful"]
            },
            {
                "en": "One guest noticed a tiny smudge, but said it was not bad.",
                "bn": "একজন সামান্য একটি দাগ দেখলেন, তবে বললেন এটা মোটেও খারাপ নয়।",
                "used_words": ["Bad"]
            },
            {
                "en": "'I see what you mean,' the courteous artist replied.",
                "bn": "'আমি বুঝতে পেরেছি আপনি কী বলতে চাইছেন,' ভদ্র শিল্পী উত্তর দিলেন।",
                "used_words": ["I see"]
            },
            {
                "en": "'No problem at all, I can fix it immediately,' he added.",
                "bn": "'কোনো সমস্যাই নেই, আমি এখনি এটি ঠিক করে দিচ্ছি,' তিনি বললেন।",
                "used_words": ["No problem"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "কোনো সমস্যা নেই, আমি সাহায্য করব।",
                "expected_en": "No problem, I will help.",
                "accepted_variants": ["No problem, I can help you."],
                "required_keywords": ["no", "problem", "help"],
                "word_tiles": make_word_tiles("No problem, I will help.", ["bad", "big", "beautiful"], seed=146)
            },
            {
                "prompt_bn": "এটি একটি খুব বড় বাড়ি।",
                "expected_en": "This is a very big house.",
                "accepted_variants": ["This house is very big."],
                "required_keywords": ["big", "house"],
                "word_tiles": make_word_tiles("This is a very big house.", ["bad", "see", "small"], seed=147)
            },
            {
                "prompt_bn": "ফুলগুলো দেখতে খুব সুন্দর।",
                "expected_en": "The flowers look very beautiful.",
                "accepted_variants": ["The flowers are very beautiful."],
                "required_keywords": ["flowers", "beautiful"],
                "word_tiles": make_word_tiles("The flowers look very beautiful.", ["bad", "big", "ugly"], seed=148)
            }
        ]
    },

    # ── UNIT 5: CORE ADJECTIVES ──
    {
        "unit_id": "u005",
        "batch_index": 0,
        "episode_title_en": "Episode 1: Inspecting the Old Farmhouse",
        "episode_title_bn": "পর্ব ১: পুরনো খামারবাড়ি পরিষ্কার করা",
        "target_words": ["Clean", "Cold", "Different", "Dirty", "Easy"],
        "story_lines": [
            {
                "en": "We opened the front windows to let in cold fresh air.",
                "bn": "ঘরের ভেতরে ঠান্ডা নির্মল বাতাস আসার জন্য আমরা সামনের জানালাগুলো খুললাম।",
                "used_words": ["Cold"]
            },
            {
                "en": "The wooden floor was dusty and dirty from disuse.",
                "bn": "অব্যবহৃত থাকার কারণে কাঠের মেঝেটি ধূলিমলিন ও নোংরা ছিল।",
                "used_words": ["Dirty"]
            },
            {
                "en": "Cleaning the main hall was not an easy chore.",
                "bn": "মূল ঘরটি পরিষ্কার করা খুব একটা সহজ কাজ ছিল না।",
                "used_words": ["Easy"]
            },
            {
                "en": "We tried three different methods to wash the tiles.",
                "bn": "টাইলস ধোয়ার জন্য আমরা তিনটি ভিন্ন পদ্ধতি ব্যবহার করে দেখলাম।",
                "used_words": ["Different"]
            },
            {
                "en": "By noon, the entire farmhouse looked bright and clean.",
                "bn": "দুপুরের মধ্যে পুরো বাড়িটি ঝকঝকে ও পরিষ্কার দেখাল।",
                "used_words": ["Clean"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তোমার ঘর পরিষ্কার রাখো।",
                "expected_en": "Keep your room clean.",
                "accepted_variants": ["Keep your room clean and tidy."],
                "required_keywords": ["room", "clean"],
                "word_tiles": make_word_tiles("Keep your room clean.", ["cold", "dirty", "easy"], seed=149)
            },
            {
                "prompt_bn": "পানি খুব ঠান্ডা।",
                "expected_en": "The water is very cold.",
                "accepted_variants": ["This water is very cold."],
                "required_keywords": ["water", "cold"],
                "word_tiles": make_word_tiles("The water is very cold.", ["clean", "easy", "hot"], seed=150)
            },
            {
                "prompt_bn": "এই কাজটি খুব সহজ।",
                "expected_en": "This task is very easy.",
                "accepted_variants": ["This work is very easy.", "This is very easy."],
                "required_keywords": ["easy"],
                "word_tiles": make_word_tiles("This task is very easy.", ["different", "dirty", "hard"], seed=151)
            }
        ]
    },
    {
        "unit_id": "u005",
        "batch_index": 1,
        "episode_title_en": "Episode 2: A Hard Day's Work under the Sun",
        "episode_title_bn": "পর্ব ২: রোদের মধ্যে এক বেলার কঠিন কাজ",
        "target_words": ["Fast", "Full", "Good", "Hard", "Hot"],
        "story_lines": [
            {
                "en": "The midday sun grew remarkably hot over the field.",
                "bn": "মাঠের ওপর দুপুরের রোদ ভীষণ গরম হয়ে উঠল।",
                "used_words": ["Hot"]
            },
            {
                "en": "Working in the vegetable garden was hard physical labor.",
                "bn": "শাকসবজির বাগানে কাজ করা ছিল বেশ পরিশ্রমের কঠিন কাজ।",
                "used_words": ["Hard"]
            },
            {
                "en": "We took a fast five-minute break beneath the mango tree.",
                "bn": "আমরা আমগাছের নিচে দ্রুত পাঁচ মিনিটের একটি ছোট বিরতি নিলাম।",
                "used_words": ["Fast"]
            },
            {
                "en": "Drinking cool lemonade brought back a good spirit.",
                "bn": "ঠান্ডা লেবুর শরবত পান করায় সবার মনে এক ভালো অনুভূতি ফিরে এলো।",
                "used_words": ["Good"]
            },
            {
                "en": "By evening, the wooden fruit crate was completely full.",
                "bn": "সন্ধ্যার মধ্যে কাঠের ফলের ঝুড়িটি পুরোপুরি পূর্ণ হয়ে গেল।",
                "used_words": ["Full"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "চা খুব গরম।",
                "expected_en": "The tea is very hot.",
                "accepted_variants": ["This tea is very hot."],
                "required_keywords": ["tea", "hot"],
                "word_tiles": make_word_tiles("The tea is very hot.", ["cold", "fast", "good"], seed=152)
            },
            {
                "prompt_bn": "তিনি একজন ভালো শিক্ষক।",
                "expected_en": "He is a good teacher.",
                "accepted_variants": ["She is a good teacher."],
                "required_keywords": ["good", "teacher"],
                "word_tiles": make_word_tiles("He is a good teacher.", ["hard", "full", "fast"], seed=153)
            },
            {
                "prompt_bn": "গ্লাসটি পানিতে ভরা।",
                "expected_en": "The glass is full of water.",
                "accepted_variants": ["The glass is full with water."],
                "required_keywords": ["glass", "full", "water"],
                "word_tiles": make_word_tiles("The glass is full of water.", ["hot", "fast", "empty"], seed=154)
            }
        ]
    },
    {
        "unit_id": "u005",
        "batch_index": 2,
        "episode_title_en": "Episode 3: Sharing with the Needy",
        "episode_title_bn": "পর্ব ৩: অভাবীদের পাশে দাঁড়ানো",
        "target_words": ["New", "Poor", "Rich", "Sad", "Safe"],
        "story_lines": [
            {
                "en": "A generous rich farmer donated bags of rice to the village.",
                "bn": "একজন হৃদয়বান ধনী কৃষক গ্রামে কয়েক বস্তা চাল দান করলেন।",
                "used_words": ["Rich"]
            },
            {
                "en": "The relief brought smiles to poor families in the area.",
                "bn": "এই সাহায্য এলাকার দরিদ্র পরিবারগুলোর মুখে হাসি ফুটিয়ে তুলল।",
                "used_words": ["Poor"]
            },
            {
                "en": "No child remained sad on that blessed holiday afternoon.",
                "bn": "সেই আনন্দের ছুটির বিকেলে কোনো শিশুই মন খারাপ করে রইল না।",
                "used_words": ["Sad"]
            },
            {
                "en": "Volunteers handed out warm new blankets for the winter.",
                "bn": "স্বেচ্ছাসেবকেরা শীতের জন্য নতুন গরম কম্বল বিতরণ করলেন।",
                "used_words": ["New"]
            },
            {
                "en": "Everyone slept safe and warm through the chilly night.",
                "bn": "শীতের রাতে সবাই পরম নিরাপদে ও উষ্ণতায় ঘুমিয়ে রইল।",
                "used_words": ["Safe"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "মন খারাপ করো না।",
                "expected_en": "Do not be sad.",
                "accepted_variants": ["Don't be sad.", "Don't feel sad."],
                "required_keywords": ["sad"],
                "word_tiles": make_word_tiles("Do not be sad.", ["rich", "poor", "safe"], seed=155)
            },
            {
                "prompt_bn": "এখানে তুমি সম্পূর্ণ নিরাপদ।",
                "expected_en": "You are completely safe here.",
                "accepted_variants": ["You are totally safe here.", "You are safe here."],
                "required_keywords": ["safe", "here"],
                "word_tiles": make_word_tiles("You are completely safe here.", ["new", "rich", "sad"], seed=156)
            },
            {
                "prompt_bn": "আমার একটি নতুন বই আছে।",
                "expected_en": "I have a new book.",
                "accepted_variants": ["I have got a new book."],
                "required_keywords": ["have", "new", "book"],
                "word_tiles": make_word_tiles("I have a new book.", ["poor", "sad", "safe"], seed=157)
            }
        ]
    },
    {
        "unit_id": "u005",
        "batch_index": 3,
        "episode_title_en": "Episode 4: Comparing the Village Trees",
        "episode_title_bn": "পর্ব ৪: গাছপালা ও চারপাশের রূপ",
        "target_words": ["Same", "Short", "Slow", "Small", "Tall"],
        "story_lines": [
            {
                "en": "A tall palm tree rose proudly above the green meadow.",
                "bn": "সবুজ মাঠের ওপর সগৌরবে দাঁড়িয়ে ছিল এক বিশাল লম্বা তালগাছ।",
                "used_words": ["Tall"]
            },
            {
                "en": "Beside it, a short lemon bush grew in the sunshine.",
                "bn": "তার পাশেই রোদে একটি খাটো লেবু গাছ বেড়ে উঠেছিল।",
                "used_words": ["Short"]
            },
            {
                "en": "A small red ladybug crawled along the green leaf.",
                "bn": "একটি ছোট লাল পোকা সবুজ পাতার ওপর দিয়ে হেঁটে গেল।",
                "used_words": ["Small"]
            },
            {
                "en": "It made slow steady progress towards the tip.",
                "bn": "সে ধীরে ধীরে পাতার ডগার দিকে এগিয়ে যেতে লাগল।",
                "used_words": ["Slow"]
            },
            {
                "en": "Nature teaches us that not all living things have the same pace.",
                "bn": "প্রকৃতি আমাদের শেখায় সকল প্রাণীর চলার গতি এক রকম হয় না।",
                "used_words": ["Same"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "গাছটি অনেক লম্বা।",
                "expected_en": "The tree is very tall.",
                "accepted_variants": ["This tree is very tall."],
                "required_keywords": ["tree", "tall"],
                "word_tiles": make_word_tiles("The tree is very tall.", ["short", "small", "slow"], seed=158)
            },
            {
                "prompt_bn": "সে ধীরে ধীরে হাঁটে।",
                "expected_en": "He walks very slowly.",
                "accepted_variants": ["She walks slowly.", "He walks slow."],
                "required_keywords": ["walks", "slow"],
                "word_tiles": make_word_tiles("He walks very slowly.", ["tall", "same", "fast"], seed=159)
            },
            {
                "prompt_bn": "আমরা একই স্কুলে পড়ি।",
                "expected_en": "We study in the same school.",
                "accepted_variants": ["We go to the same school."],
                "required_keywords": ["same", "school"],
                "word_tiles": make_word_tiles("We study in the same school.", ["short", "small", "tall"], seed=160)
            }
        ]
    },

    # ── UNIT 6: DAILY ACTIONS ──
    {
        "unit_id": "u006",
        "batch_index": 0,
        "episode_title_en": "Episode 1: Greeting the Guest at Dawn",
        "episode_title_bn": "পর্ব ১: ভোরে মেহমানকে অভ্যর্থনা",
        "target_words": ["Early", "Night", "Hello", "Name", "Ask"],
        "story_lines": [
            {
                "en": "He woke up early before the stars faded away.",
                "bn": "রাতের তারা মিলিয়ে যাওয়ার আগেই সে খুব ভোরে ঘুম থেকে উঠল।",
                "used_words": ["Early"]
            },
            {
                "en": "The quiet darkness of the night was replaced by golden dawn.",
                "bn": "রাতের শান্ত অন্ধকার দূর হয়ে সোনালি ভোরের আলো ফুটল।",
                "used_words": ["Night"]
            },
            {
                "en": "'Hello!' called a friendly voice from the front gate.",
                "bn": "'হ্যালো!' সদর ফটক থেকে এক মিষ্টি চেনা কণ্ঠ ডেকে উঠল।",
                "used_words": ["Hello"]
            },
            {
                "en": "The visitor introduced himself and gave his name.",
                "bn": "মেহমান এগিয়ে এসে নিজের পরিচয় ও নাম জানালেন।",
                "used_words": ["Name"]
            },
            {
                "en": "He paused to ask for a glass of clean drinking water.",
                "bn": "তিনি এক গ্লাস খাবার পানি খাওয়ার জন্য বিনীতভাবে জিজ্ঞাসা করলেন।",
                "used_words": ["Ask"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তোমার নাম কী?",
                "expected_en": "What is your name?",
                "accepted_variants": ["What's your name?"],
                "required_keywords": ["what", "name"],
                "word_tiles": make_word_tiles("What is your name?", ["hello", "night", "early"], seed=161)
            },
            {
                "prompt_bn": "আমি সকালে তাড়াতাড়ি ঘুম থেকে উঠি।",
                "expected_en": "I wake up early in the morning.",
                "accepted_variants": ["I get up early in the morning."],
                "required_keywords": ["wake", "early", "morning"],
                "word_tiles": make_word_tiles("I wake up early in the morning.", ["night", "ask", "late"], seed=162)
            },
            {
                "prompt_bn": "তাকে এই প্রশ্নটি জিজ্ঞাসা করো।",
                "expected_en": "Ask him this question.",
                "accepted_variants": ["Ask her this question."],
                "required_keywords": ["ask", "question"],
                "word_tiles": make_word_tiles("Ask him this question.", ["name", "night", "tell"], seed=163)
            }
        ]
    },
    {
        "unit_id": "u006",
        "batch_index": 1,
        "episode_title_en": "Episode 2: Getting Ready for the Drive",
        "episode_title_bn": "পর্ব ২: সকালের প্রস্তুতি ও রওনা",
        "target_words": ["Begin", "Bring", "Brush", "Cry", "Drive"],
        "story_lines": [
            {
                "en": "Remember to brush your teeth before having breakfast.",
                "bn": "সকালের নাশতার আগে অবশ্যই দাঁত ব্রাশ করার কথা মনে রাখবেন।",
                "used_words": ["Brush"]
            },
            {
                "en": "We must begin our morning journey on schedule.",
                "bn": "আমাদের সময়মতো সকালের যাত্রা শুরু করতে হবে।",
                "used_words": ["Begin"]
            },
            {
                "en": "Please bring your rain umbrella just in case it showers.",
                "bn": "বৃষ্টি হতে পারে ভেবে সাথে একটি ছাতা নিয়ে নেবেন।",
                "used_words": ["Bring"]
            },
            {
                "en": "The toddler did not cry when his father stepped into the car.",
                "bn": "বাবা গাড়িতে ওঠার সময় ছোট্ট শিশুটি এতটুকুও কাঁদল না।",
                "used_words": ["Cry"]
            },
            {
                "en": "He started the engine to drive carefully through the village lane.",
                "bn": "গ্রামের পথ ধরে সাবধানে গাড়ি চালাতে সে ইঞ্জিন চালু করল।",
                "used_words": ["Drive"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "কাজটি এখনই শুরু করো।",
                "expected_en": "Begin the work right now.",
                "accepted_variants": ["Begin the work now.", "Start the work right now."],
                "required_keywords": ["begin", "work"],
                "word_tiles": make_word_tiles("Begin the work right now.", ["drive", "brush", "cry"], seed=164)
            },
            {
                "prompt_bn": "আমার বইটি নিয়ে এসো।",
                "expected_en": "Bring my book please.",
                "accepted_variants": ["Please bring my book."],
                "required_keywords": ["bring", "book"],
                "word_tiles": make_word_tiles("Bring my book please.", ["drive", "brush", "take"], seed=165)
            },
            {
                "prompt_bn": "সাবধানে গাড়ি চালাও।",
                "expected_en": "Drive carefully on the road.",
                "accepted_variants": ["Drive carefully."],
                "required_keywords": ["drive", "carefully"],
                "word_tiles": make_word_tiles("Drive carefully on the road.", ["cry", "begin", "fast"], seed=166)
            }
        ]
    },
    {
        "unit_id": "u006",
        "batch_index": 2,
        "episode_title_en": "Episode 3: Checking the Garden before Leaving",
        "episode_title_bn": "পর্ব ৩: বাগান দেখে নেওয়া",
        "target_words": ["Find", "Finish", "Grow", "Hold", "Leave"],
        "story_lines": [
            {
                "en": "Healthy tomato saplings grow rapidly in sunny patches.",
                "bn": "রোদযুক্ত স্থানে টমেটো চারাগাছগুলো খুব দ্রুত বেড়ে ওঠে।",
                "used_words": ["Grow"]
            },
            {
                "en": "He bent down to find any ripe red fruits under the leaves.",
                "bn": "পাতার নিচে কোনো পাকা ফল আছে কি না তা খুঁজতে সে নিচু হলো।",
                "used_words": ["Find"]
            },
            {
                "en": "He paused to finish watering the rose beds thoroughly.",
                "bn": "গোলাপের গোড়ায় পর্যাপ্ত পানি দেওয়ার কাজ সে শেষ করল।",
                "used_words": ["Finish"]
            },
            {
                "en": "He told the helper to hold the watering pipe steadily.",
                "bn": "সে সহকর্মীকে পানির পাইপটি শক্ত করে ধরে রাখতে বলল।",
                "used_words": ["Hold"]
            },
            {
                "en": "It was finally time to leave the front gate for town.",
                "bn": "অবশেষে শহরের উদ্দেশে সদর ফটক ছেড়ে যাওয়ার সময় হলো।",
                "used_words": ["Leave"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তোমার খাবার শেষ করো।",
                "expected_en": "Finish your food now.",
                "accepted_variants": ["Finish your meal.", "Finish your food."],
                "required_keywords": ["finish", "food"],
                "word_tiles": make_word_tiles("Finish your food now.", ["grow", "hold", "leave"], seed=167)
            },
            {
                "prompt_bn": "আমার হাত ধরো।",
                "expected_en": "Hold my hand.",
                "accepted_variants": ["Hold onto my hand."],
                "required_keywords": ["hold", "hand"],
                "word_tiles": make_word_tiles("Hold my hand.", ["find", "grow", "leave"], seed=168)
            },
            {
                "prompt_bn": "আমি আমার চাবি খুঁজে পেয়েছি।",
                "expected_en": "I found my key.",
                "accepted_variants": ["I have found my key."],
                "required_keywords": ["found", "key"],
                "word_tiles": make_word_tiles("I found my key.", ["grow", "hold", "lost"], seed=169)
            }
        ]
    },
    {
        "unit_id": "u006",
        "batch_index": 3,
        "episode_title_en": "Episode 4: Meeting Friends in the Market",
        "episode_title_bn": "পর্ব ৪: বাজারে বন্ধুদের সাথে সাক্ষাৎ",
        "target_words": ["Lose", "Meet", "Pay", "Play", "Put"],
        "story_lines": [
            {
                "en": "He walked to the town square to meet an old schoolmate.",
                "bn": "সে পুরানো সহপাঠীর সাথে দেখা করতে শহরের চত্বরে গেল।",
                "used_words": ["Meet"]
            },
            {
                "en": "He stepped into the bookstore to pay for a dictionary.",
                "bn": "একটি অভিধান কিনতে সে বইয়ের দোকানে গিয়ে দাম পরিশোধ করল।",
                "used_words": ["Pay"]
            },
            {
                "en": "He was careful not to lose his receipt in the crowded shop.",
                "bn": "ভিড়ের দোকানে যেন রসিদটি হারিয়ে না যায় সেদিকে সে খেয়াল রাখল।",
                "used_words": ["Lose"]
            },
            {
                "en": "He took his receipt and put it inside his wallet safely.",
                "bn": "সে রসিদটি নিয়ে সাবধানে নিজের মানিব্যাগে রাখল।",
                "used_words": ["Put"]
            },
            {
                "en": "Nearby, happy children gathered to play cricket in the field.",
                "bn": "কাছেই হাসিখুশি শিশুরা মাঠে ক্রিকেট খেলতে জড়ো হলো।",
                "used_words": ["Play"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "চলুন বিকেলে দেখা করি।",
                "expected_en": "Let us meet in the afternoon.",
                "accepted_variants": ["Let's meet this afternoon."],
                "required_keywords": ["meet", "afternoon"],
                "word_tiles": make_word_tiles("Let us meet in the afternoon.", ["pay", "play", "lose"], seed=170)
            },
            {
                "prompt_bn": "বইটি টেবিলের ওপর রাখো।",
                "expected_en": "Put the book on the table.",
                "accepted_variants": ["Place the book on the table."],
                "required_keywords": ["put", "book", "table"],
                "word_tiles": make_word_tiles("Put the book on the table.", ["play", "lose", "pay"], seed=171)
            },
            {
                "prompt_bn": "শিশুরা মাঠে খেলছে।",
                "expected_en": "Children are playing in the field.",
                "accepted_variants": ["The children play in the field."],
                "required_keywords": ["children", "playing", "field"],
                "word_tiles": make_word_tiles("Children are playing in the field.", ["lose", "pay", "meet"], seed=172)
            }
        ]
    },

    # ── UNIT 7: DAILY VERBS ──
    {
        "unit_id": "u007",
        "batch_index": 0,
        "episode_title_en": "Episode 1: The Evening Study Circle",
        "episode_title_bn": "পর্ব ১: সন্ধ্যার পড়ার আসর",
        "target_words": ["Send", "Sing", "Study", "Tell", "Try"],
        "story_lines": [
            {
                "en": "Students gathered in the study hall to review vocabulary.",
                "bn": "শিক্ষার্থীরা শব্দার্থ অনুশীলনের জন্য পাঠাগারে জড়ো হলো।",
                "used_words": ["Study"]
            },
            {
                "en": "Our tutor said to try pronouncing words aloud every day.",
                "bn": "আমাদের শিক্ষক বললেন প্রতিদিন শব্দগুলো জোরে উচ্চারণ করার চেষ্টা করতে।",
                "used_words": ["Try"]
            },
            {
                "en": "She asked him to tell an uplifting story from his childhood.",
                "bn": "তিনি তাকে শৈশবের একটি অনুপ্রেরণাদায়ী গল্প বলতে বললেন।",
                "used_words": ["Tell"]
            },
            {
                "en": "After study, she began to sing a gentle Bengali folk song.",
                "bn": "পড়ার পর সে মিষ্টি সুরে একটি বাংলা লোকগান গাইতে শুরু করল।",
                "used_words": ["Sing"]
            },
            {
                "en": "He promised to send the audio recording to everyone.",
                "bn": "সে সবাইকে গানের অডিও রেকর্ডিংটি পাঠিয়ে দেওয়ার প্রতিশ্রুতি দিল।",
                "used_words": ["Send"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমাকে সত্য কথা বলো।",
                "expected_en": "Tell me the truth.",
                "accepted_variants": ["Tell me the true story."],
                "required_keywords": ["tell", "truth"],
                "word_tiles": make_word_tiles("Tell me the truth.", ["sing", "study", "send"], seed=173)
            },
            {
                "prompt_bn": "আবার চেষ্টা করো।",
                "expected_en": "Try again with confidence.",
                "accepted_variants": ["Try again.", "Please try again."],
                "required_keywords": ["try", "again"],
                "word_tiles": make_word_tiles("Try again with confidence.", ["sing", "tell", "study"], seed=174)
            },
            {
                "prompt_bn": "আমাকে একটি ইমেল পাঠাও।",
                "expected_en": "Send me an email.",
                "accepted_variants": ["Please send me an email."],
                "required_keywords": ["send", "email"],
                "word_tiles": make_word_tiles("Send me an email.", ["sing", "try", "tell"], seed=175)
            }
        ]
    },
    {
        "unit_id": "u007",
        "batch_index": 1,
        "episode_title_en": "Episode 2: Waking with Winning Determination",
        "episode_title_bn": "পর্ব ২: জয়ের সংকল্প নিয়ে জেগে ওঠা",
        "target_words": ["Understand", "Wake", "Win", "Work", "Come"],
        "story_lines": [
            {
                "en": "Wake up with gratitude and enthusiasm every morning.",
                "bn": "প্রতিদিন সকালে কৃতজ্ঞতা ও উদ্দীপনা নিয়ে ঘুম থেকে জেগে উঠুন।",
                "used_words": ["Wake"]
            },
            {
                "en": "Come join our community morning study circle.",
                "bn": "আমাদের সকালের দলীয় পড়ার আসরে যোগ দিতে আসুন।",
                "used_words": ["Come"]
            },
            {
                "en": "Hard work consistently beats raw untamed talent.",
                "bn": "কঠোর পরিশ্রম সবসময় সুপ্ত প্রতিভাকে ছাড়িয়ে যায়।",
                "used_words": ["Work"]
            },
            {
                "en": "Take time to understand the foundational rules clearly.",
                "bn": "মৌলিক নিয়মগুলো স্পষ্টভাবে বোঝার জন্য কিছুটা সময় নিন।",
                "used_words": ["Understand"]
            },
            {
                "en": "Disciplined learners will surely win the competition.",
                "bn": "নিয়মনিষ্ঠ শিক্ষার্থীরা অবশ্যই প্রতিযোগিতায় জয়লাভ করবে।",
                "used_words": ["Win"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি বিষয়টি বুঝতে পেরেছি।",
                "expected_en": "I understand the matter.",
                "accepted_variants": ["I understand this topic.", "I understand."],
                "required_keywords": ["understand"],
                "word_tiles": make_word_tiles("I understand the matter.", ["win", "work", "wake"], seed=176)
            },
            {
                "prompt_bn": "এখানে এসো এবং বসো।",
                "expected_en": "Come here and sit down.",
                "accepted_variants": ["Come here and sit."],
                "required_keywords": ["come", "here", "sit"],
                "word_tiles": make_word_tiles("Come here and sit down.", ["win", "work", "wake"], seed=177)
            },
            {
                "prompt_bn": "আমরা একসাথে কাজ করি।",
                "expected_en": "We work together every day.",
                "accepted_variants": ["We work together."],
                "required_keywords": ["work", "together"],
                "word_tiles": make_word_tiles("We work together every day.", ["win", "wake", "come"], seed=178)
            }
        ]
    },
    {
        "unit_id": "u007",
        "batch_index": 2,
        "episode_title_en": "Episode 3: Breakfast and Morning News",
        "episode_title_bn": "পর্ব ৩: সকালের নাশতা ও খবরাখবর",
        "target_words": ["Drink", "Eat", "Give", "Go", "Hear"],
        "story_lines": [
            {
                "en": "Eat wholesome food to fuel your body for the day.",
                "bn": "দিনের কাজের শক্তির জন্য পুষ্টিকর খাবার খান।",
                "used_words": ["Eat"]
            },
            {
                "en": "Drink a tall glass of clean water with your meal.",
                "bn": "খাবারের সাথে এক বড় গ্লাস বিশুদ্ধ পানি পান করুন।",
                "used_words": ["Drink"]
            },
            {
                "en": "Give sincere thanks to the cook for preparing breakfast.",
                "bn": "নাশতা প্রস্তুত করার জন্য রাঁধুনিকে আন্তরিক ধন্যবাদ জানান।",
                "used_words": ["Give"]
            },
            {
                "en": "I could hear the morning radio news playing softly.",
                "bn": "আমি সকালের রেডিওর খবর মৃদু সুরে বাজতে শুনতে পাচ্ছিলাম।",
                "used_words": ["Hear"]
            },
            {
                "en": "It was time to go to the classroom for our lesson.",
                "bn": "আমাদের পাঠের জন্য শ্রেণীকক্ষে যাওয়ার সময় হয়ে এলো।",
                "used_words": ["Go"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "প্রচুর পানি পান করো।",
                "expected_en": "Drink plenty of water.",
                "accepted_variants": ["Drink a lot of water."],
                "required_keywords": ["drink", "water"],
                "word_tiles": make_word_tiles("Drink plenty of water.", ["eat", "give", "hear"], seed=179)
            },
            {
                "prompt_bn": "আমাকে বইটি দাও।",
                "expected_en": "Give me the book.",
                "accepted_variants": ["Please give me the book."],
                "required_keywords": ["give", "book"],
                "word_tiles": make_word_tiles("Give me the book.", ["eat", "drink", "go"], seed=180)
            },
            {
                "prompt_bn": "আমরা এখন স্কুলে যাব।",
                "expected_en": "We will go to school now.",
                "accepted_variants": ["We go to school now."],
                "required_keywords": ["go", "school", "now"],
                "word_tiles": make_word_tiles("We will go to school now.", ["hear", "eat", "give"], seed=181)
            }
        ]
    },
    {
        "unit_id": "u007",
        "batch_index": 3,
        "episode_title_en": "Episode 4: Helping around the Neighborhood",
        "episode_title_bn": "পর্ব ৪: পাড়ায় একে অপরকে সাহায্য করা",
        "target_words": ["Help", "Know", "Like", "Listen", "Make"],
        "story_lines": [
            {
                "en": "Always be ready to help your neighbors when in need.",
                "bn": "প্রয়োজনের সময় প্রতিবেশীদের সাহায্য করতে সবসময় প্রস্তুত থাকুন।",
                "used_words": ["Help"]
            },
            {
                "en": "It is encouraging to know that kind actions matter.",
                "bn": "ভালো কাজের যে গভীর মূল্য আছে — এটা জানা অনুপ্রেরণাদায়ক।",
                "used_words": ["Know"]
            },
            {
                "en": "I like spending my weekends volunteering with friends.",
                "bn": "বন্ধুদের সাথে সামাজিক কাজে ছুটির দিন কাটাতে আমি খুব পছন্দ করি।",
                "used_words": ["Like"]
            },
            {
                "en": "Listen attentively to the ideas of elder citizens.",
                "bn": "প্রবীণ নাগরিকদের চমৎকার পরামর্শগুলো মনোযোগ দিয়ে শুনুন।",
                "used_words": ["Listen"]
            },
            {
                "en": "Together, we can make our community cleaner and safer.",
                "bn": "সবাই মিলে আমরা আমাদের পাড়াকে আরও পরিচ্ছন্ন ও নিরাপদ করতে পারি।",
                "used_words": ["Make"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি ইংরেজি শিখতে পছন্দ করি।",
                "expected_en": "I like to learn English.",
                "accepted_variants": ["I like learning English."],
                "required_keywords": ["like", "learn", "english"],
                "word_tiles": make_word_tiles("I like to learn English.", ["help", "listen", "make"], seed=182)
            },
            {
                "prompt_bn": "আমার কথা মনোযোগ দিয়ে শোনো।",
                "expected_en": "Listen to me carefully.",
                "accepted_variants": ["Listen to what I say carefully."],
                "required_keywords": ["listen", "carefully"],
                "word_tiles": make_word_tiles("Listen to me carefully.", ["help", "make", "know"], seed=183)
            },
            {
                "prompt_bn": "দয়া করে আমাকে সাহায্য করুন।",
                "expected_en": "Please help me with this.",
                "accepted_variants": ["Please help me."],
                "required_keywords": ["please", "help"],
                "word_tiles": make_word_tiles("Please help me with this.", ["listen", "know", "like"], seed=184)
            }
        ]
    }
]
