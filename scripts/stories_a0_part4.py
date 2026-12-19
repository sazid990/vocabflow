import sys
sys.path.insert(0, r"vocabflow\scripts")
from story_helpers import make_word_tiles

STORIES_PART_4 = [
    # =========================================================================
    # UNIT 22: Pronouns & Grammar
    # =========================================================================
    {
        "unit_id": "u022",
        "batch_index": 0,
        "episode_title_en": "Personal Belongings",
        "episode_title_bn": "ব্যক্তিগত জিনিসপত্র",
        "target_words": ["Is", "It", "Me", "Must", "My"],
        "story_lines": [
            {
                "en": "\"This blue notebook is my favorite personal journal,\" Tania said.",
                "bn": "\"এই নীল খাতাটি আমার প্রিয় ব্যক্তিগত ডায়েরি,\" তানিয়া বলল।",
                "used_words": ["Is", "My"]
            },
            {
                "en": "\"It contains all my study notes from English class.\"",
                "bn": "\"এতে ইংরেজি ক্লাসের আমার সব পড়ার নোট রয়েছে।\"",
                "used_words": ["It"]
            },
            {
                "en": "\"Please pass it to me before the lesson starts.\"",
                "bn": "\"দয়া করে পাঠ শুরু হওয়ার আগে এটি আমাকে দাও।\"",
                "used_words": ["Me"]
            },
            {
                "en": "\"We must review Chapter Three together today.\"",
                "bn": "\"আমাদের আজ অবশ্যই একসাথে তৃতীয় অধ্যায়টি পুনরাবৃত্তি করতে হবে।\"",
                "used_words": ["Must"]
            },
            {
                "en": "Her classmate nodded and handed the book over immediately.",
                "bn": "তার সহপাঠী মাথা নেড়ে সাথে সাথে বইটি এগিয়ে দিল।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "এটি আমার নতুন কলম।",
                "expected_en": "This is my new pen.",
                "accepted_variants": ["It is my new pen."],
                "required_keywords": ["is", "my", "pen"],
                "word_tiles": make_word_tiles("This is my new pen.")
            },
            {
                "prompt_bn": "আমাকে সত্যটা বলো।",
                "expected_en": "Tell me the truth.",
                "accepted_variants": ["Please tell me the truth."],
                "required_keywords": ["tell", "me", "truth"],
                "word_tiles": make_word_tiles("Tell me the truth.")
            },
            {
                "prompt_bn": "তোমাকে অবশ্যই সময়মতো আসতে হবে।",
                "expected_en": "You must come on time.",
                "accepted_variants": ["You must arrive on time."],
                "required_keywords": ["must", "time"],
                "word_tiles": make_word_tiles("You must come on time.")
            }
        ]
    },
    {
        "unit_id": "u022",
        "batch_index": 1,
        "episode_title_en": "Classroom Advice",
        "episode_title_bn": "শ্রেণিকক্ষের পরামর্শ",
        "target_words": ["Our", "She", "Should", "That", "Their"],
        "story_lines": [
            {
                "en": "\"Our teacher explained the grammar rules clearly today,\" Karim noted.",
                "bn": "\"আমাদের শিক্ষক আজ ব্যাকরণের নিয়মগুলো পরিষ্কারভাবে বুঝিয়ে দিলেন,\" করিম লক্ষ্য করল।",
                "used_words": ["Our"]
            },
            {
                "en": "She wrote three example sentences on the board.",
                "bn": "তিনি বা সে বোর্ডের ওপর তিনটি উদাহরণ বাক্য লিখেছিলেন।",
                "used_words": ["She"]
            },
            {
                "en": "\"That white marker writes much better than the black one.\"",
                "bn": "\"ওই সাদা মার্কারটি কালোটির চেয়ে অনেক ভালো লেখে।\"",
                "used_words": ["That"]
            },
            {
                "en": "Students took out their notebooks to copy the examples.",
                "bn": "শিক্ষার্থীরা উদাহরণগুলো লিখতে তাদের খাতা বের করল।",
                "used_words": ["Their"]
            },
            {
                "en": "\"You should practice speaking English every single day.\"",
                "bn": "\"তোমার প্রতিদিন ইংরেজি বলা অনুশীলন করা উচিত।\"",
                "used_words": ["Should"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমাদের একটি সুন্দর বাগান আছে।",
                "expected_en": "We have a beautiful garden.",
                "accepted_variants": ["Our garden is beautiful."],
                "required_keywords": ["garden"],
                "word_tiles": make_word_tiles("We have a beautiful garden.")
            },
            {
                "prompt_bn": "সে প্রতিদিন গান গায়।",
                "expected_en": "She sings every day.",
                "accepted_variants": ["She sings songs every day."],
                "required_keywords": ["she", "sings"],
                "word_tiles": make_word_tiles("She sings every day.")
            },
            {
                "prompt_bn": "তোমার ডাক্তারের কাছে যাওয়া উচিত।",
                "expected_en": "You should go to the doctor.",
                "accepted_variants": ["You should visit a doctor."],
                "required_keywords": ["should", "doctor"],
                "word_tiles": make_word_tiles("You should go to the doctor.")
            }
        ]
    },
    {
        "unit_id": "u022",
        "batch_index": 2,
        "episode_title_en": "Organizing Library Books",
        "episode_title_bn": "লাইব্রেরির বই গোছানো",
        "target_words": ["Them", "These", "They", "This", "Those"],
        "story_lines": [
            {
                "en": "\"This illustrated dictionary belongs on the reference shelf,\" the librarian said.",
                "bn": "\"এই সচিত্র অভিধানটি রেফারেন্সের তাকে রাখার জন্য,\" লাইব্রেরিয়ান বললেন।",
                "used_words": ["This"]
            },
            {
                "en": "\"These science magazines should be stacked right here.\"",
                "bn": "\"এই বিজ্ঞানের পত্রিকাগুলো ঠিক এখানেই সাজিয়ে রাখা উচিত।\"",
                "used_words": ["These"]
            },
            {
                "en": "\"Those history novels over there need new plastic covers.\"",
                "bn": "\"ওখানের ওই ইতিহাসের উপন্যাসগুলোর নতুন প্লাস্টিকের মলাট দরকার।\"",
                "used_words": ["Those"]
            },
            {
                "en": "They worked quietly together to organize the reading room.",
                "bn": "তারা পড়ার ঘরটি গোছানোর জন্য নীরবে একসাথে কাজ করল।",
                "used_words": ["They"]
            },
            {
                "en": "The librarian thanked them warmly for their diligent help.",
                "bn": "লাইব্রেরিয়ান তাদের পরিশ্রমী সাহায্যের জন্য তাদেরকে আন্তরিক ধন্যবাদ জানালেন।",
                "used_words": ["Them"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "এই ফুলগুলো খুব সুন্দর।",
                "expected_en": "These flowers are very beautiful.",
                "accepted_variants": ["These flowers look very nice."],
                "required_keywords": ["these", "flowers"],
                "word_tiles": make_word_tiles("These flowers are very beautiful.")
            },
            {
                "prompt_bn": "তারা প্রতিদিন ফুটবল খেলে।",
                "expected_en": "They play football every day.",
                "accepted_variants": ["They play soccer daily."],
                "required_keywords": ["they", "play", "football"],
                "word_tiles": make_word_tiles("They play football every day.")
            },
            {
                "prompt_bn": "তাদেরকে ভেতরে আসতে বলো।",
                "expected_en": "Tell them to come inside.",
                "accepted_variants": ["Ask them to come in."],
                "required_keywords": ["them", "come"],
                "word_tiles": make_word_tiles("Tell them to come inside.")
            }
        ]
    },
    {
        "unit_id": "u022",
        "batch_index": 3,
        "episode_title_en": "Remembering Old Times",
        "episode_title_bn": "পুরনো দিনের স্মৃতি",
        "target_words": ["Us", "Was", "We", "Were", "Would"],
        "story_lines": [
            {
                "en": "Yesterday was a rainy afternoon in the quiet village.",
                "bn": "গতকাল শান্ত গ্রামে একটি বৃষ্টির বিকেল ছিল।",
                "used_words": ["Was"]
            },
            {
                "en": "We sat together under the shade of the mango tree.",
                "bn": "আমরা একসাথে আমগাছের ছায়ার নিচে বসেছিলাম।",
                "used_words": ["We"]
            },
            {
                "en": "Several village elders were sharing stories of their childhood.",
                "bn": "গ্রামের কয়েকজন প্রবীণ তাদের শৈশবের গল্প শোনাচ্ছিলেন।",
                "used_words": ["Were"]
            },
            {
                "en": "They told us how simple village life used to be.",
                "bn": "তারা আমাদেরকে বলল অতীতের গ্রামীণ জীবন কতটা সহজ ছিল।",
                "used_words": ["Us"]
            },
            {
                "en": "\"We would run across green paddy fields after heavy rain.\"",
                "bn": "\"ভারী বৃষ্টির পর আমরা সবুজ ধানের ক্ষেত জুড়ে ছুটে বেড়াতাম।\"",
                "used_words": ["Would"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমরা খুব খুশি ছিলাম।",
                "expected_en": "We were very happy.",
                "accepted_variants": ["We were happy."],
                "required_keywords": ["we", "were", "happy"],
                "word_tiles": make_word_tiles("We were very happy.")
            },
            {
                "prompt_bn": "গতকাল আবহাওয়া চমৎকার ছিল।",
                "expected_en": "The weather was wonderful yesterday.",
                "accepted_variants": ["Yesterday the weather was great."],
                "required_keywords": ["weather", "was", "yesterday"],
                "word_tiles": make_word_tiles("The weather was wonderful yesterday.")
            },
            {
                "prompt_bn": "আমাদেরকে একটু সাহায্য করুন।",
                "expected_en": "Please help us a little.",
                "accepted_variants": ["Help us a bit, please."],
                "required_keywords": ["help", "us"],
                "word_tiles": make_word_tiles("Please help us a little.")
            }
        ]
    },

    # =========================================================================
    # UNIT 23: Question Words
    # =========================================================================
    {
        "unit_id": "u023",
        "batch_index": 0,
        "episode_title_en": "Asking About the Journey",
        "episode_title_bn": "ভ্রমণ সম্পর্কে জানতে চাওয়া",
        "target_words": ["You", "Your", "How", "How far", "How long"],
        "story_lines": [
            {
                "en": "\"How was your weekend trip to the tea gardens?\" Sumon inquired.",
                "bn": "\"চা বাগানে তোমার বা আপনার ছুটির দিনের সফরটি কেমন ছিল?\" সুমন জানতে চাইল।",
                "used_words": ["How", "Your"]
            },
            {
                "en": "\"Did you enjoy the scenic mountain views from the bus?\"",
                "bn": "\"তুমি বা আপনি কি বাসের জানালা থেকে পাহাড়ের দৃশ্য উপভোগ করেছিলেন?\"",
                "used_words": ["You"]
            },
            {
                "en": "\"How far is the waterfall from the central town square?\"",
                "bn": "\"শহরের কেন্দ্রীয় চত্বর থেকে ঝরনাটি কত দূরে অবস্থিত?\"",
                "used_words": ["How far"]
            },
            {
                "en": "\"How long does the guided hiking tour usually take?\"",
                "bn": "\"গাইডের সাথে হাঁটার ভ্রমণটিতে সাধারণত কতক্ষণ সময় লাগে?\"",
                "used_words": ["How long"]
            },
            {
                "en": "Sumon listened attentively and noted the recommendations.",
                "bn": "সুমন মনোযোগ দিয়ে শুনল এবং সুপারিশগুলো লিখে রাখল।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তুমি কেমন আছো?",
                "expected_en": "How are you?",
                "accepted_variants": ["How are you doing?"],
                "required_keywords": ["how", "are", "you"],
                "word_tiles": make_word_tiles("How are you?")
            },
            {
                "prompt_bn": "স্টেশন কত দূরে?",
                "expected_en": "How far is the station?",
                "accepted_variants": ["How far is the train station?"],
                "required_keywords": ["how", "far", "station"],
                "word_tiles": make_word_tiles("How far is the station?")
            },
            {
                "prompt_bn": "এখানে কতক্ষণ সময় লাগবে?",
                "expected_en": "How long will it take here?",
                "accepted_variants": ["How long will it take?"],
                "required_keywords": ["how", "long", "take"],
                "word_tiles": make_word_tiles("How long will it take here?")
            }
        ]
    },
    {
        "unit_id": "u023",
        "batch_index": 1,
        "episode_title_en": "Shopping Inquiries",
        "episode_title_bn": "কেনাকাটায় জিজ্ঞাসাবাদ",
        "target_words": ["How many", "How much", "What", "When", "Where"],
        "story_lines": [
            {
                "en": "\"What items do you sell at this corner counter?\" the shopper asked.",
                "bn": "\"এই কোণার কাউন্টারে আপনি কী কী পণ্য বিক্রি করেন?\" ক্রেতা জানতে চাইলেন।",
                "used_words": ["What"]
            },
            {
                "en": "\"Where can I find organic green tea leaves in this shop?\"",
                "bn": "\"এই দোকানে আমি কোথায় অর্গানিক সবুজ চা পাতা খুঁজে পাব?\"",
                "used_words": ["Where"]
            },
            {
                "en": "\"When does your grocery store open in the morning?\"",
                "bn": "\"সকালে আপনার মুদি দোকান কখন খোলে?\"",
                "used_words": ["When"]
            },
            {
                "en": "\"How many packets of biscuits are left in that carton?\"",
                "bn": "\"ওই কার্টনে কতগুলো বিস্কুটের প্যাকেট অবশিষ্ট আছে?\"",
                "used_words": ["How many"]
            },
            {
                "en": "\"How much does this ceramic teapot cost after discount?\"",
                "bn": "\"ছাড়ের পর এই সিরামিকের চায়ের কেটলির দাম কত বা কতটুকু?\"",
                "used_words": ["How much"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তোমার নাম কী?",
                "expected_en": "What is your name?",
                "accepted_variants": ["What's your name?"],
                "required_keywords": ["what", "name"],
                "word_tiles": make_word_tiles("What is your name?")
            },
            {
                "prompt_bn": "এই বইটির দাম কত?",
                "expected_en": "How much is this book?",
                "accepted_variants": ["How much does this book cost?"],
                "required_keywords": ["how", "much", "book"],
                "word_tiles": make_word_tiles("How much is this book?")
            },
            {
                "prompt_bn": "তুমি কোথায় থাকো?",
                "expected_en": "Where do you live?",
                "accepted_variants": ["Where are you living?"],
                "required_keywords": ["where", "live"],
                "word_tiles": make_word_tiles("Where do you live?")
            }
        ]
    },
    {
        "unit_id": "u023",
        "batch_index": 2,
        "episode_title_en": "Identifying the Guest",
        "episode_title_bn": "অতিথির পরিচয় জানা",
        "target_words": ["Which", "Who", "Whom", "Whose", "Why"],
        "story_lines": [
            {
                "en": "\"Who is that gentleman standing by the front gate?\" Rony asked.",
                "bn": "\"সামনের গেটের কাছে দাঁড়িয়ে থাকা ওই ভদ্রলোক কে?\" রনি জানতে চাইল।",
                "used_words": ["Who"]
            },
            {
                "en": "\"Which bus did he take from the southern district?\"",
                "bn": "\"দক্ষিণ জেলা থেকে তিনি কোনটি বা কোন বাসে করে এসেছেন?\"",
                "used_words": ["Which"]
            },
            {
                "en": "\"Whose leather briefcase is sitting on the bench?\"",
                "bn": "\"বেঞ্চের ওপর রাখা চামড়ার ব্রিফকেসটি কার?\"",
                "used_words": ["Whose"]
            },
            {
                "en": "\"To whom should I deliver this important welcome envelope?\"",
                "bn": "\"এই গুরুত্বপূর্ণ অভ্যর্থনা খামটি কাকে আমার পৌঁছে দেওয়া উচিত?\"",
                "used_words": ["Whom"]
            },
            {
                "en": "\"Why are we waiting here instead of going inside?\"",
                "bn": "\"ভেতরে না গিয়ে আমরা এখানে কেন অপেক্ষা করছি?\"",
                "used_words": ["Why"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তিনি কে?",
                "expected_en": "Who is he?",
                "accepted_variants": ["Who is she?"],
                "required_keywords": ["who"],
                "word_tiles": make_word_tiles("Who is he?")
            },
            {
                "prompt_bn": "তুমি কেন কাঁদছ?",
                "expected_en": "Why are you crying?",
                "accepted_variants": ["Why are you weeping?"],
                "required_keywords": ["why", "crying"],
                "word_tiles": make_word_tiles("Why are you crying?")
            },
            {
                "prompt_bn": "এই ব্যাগটি কার?",
                "expected_en": "Whose bag is this?",
                "accepted_variants": ["Whose is this bag?"],
                "required_keywords": ["whose", "bag"],
                "word_tiles": make_word_tiles("Whose bag is this?")
            }
        ]
    },
    {
        "unit_id": "u023",
        "batch_index": 3,
        "episode_title_en": "Waiting Patiently",
        "episode_title_bn": "ধৈর্য ধরে অপেক্ষা",
        "target_words": ["Again", "Here", "Maybe", "Really", "Still"],
        "story_lines": [
            {
                "en": "\"Please sit here on the shaded wooden veranda,\" Farhan said.",
                "bn": "\"দয়া করে ছায়াঘেরা কাঠের বারান্দায় এখানে বসুন,\" ফারহান বলল।",
                "used_words": ["Here"]
            },
            {
                "en": "\"Maybe the morning courier will deliver our parcel soon.\"",
                "bn": "\"হয়তো সকালের কুরিয়ার শীঘ্রই আমাদের পার্সেলটি পৌঁছে দেবে।\"",
                "used_words": ["Maybe"]
            },
            {
                "en": "\"The weather outside is really pleasant and breezy today.\"",
                "bn": "\"আজকের বাইরের আবহাওয়া সত্যিই মনোরম এবং মৃদু বাতাসময়।\"",
                "used_words": ["Really"]
            },
            {
                "en": "We are still waiting for our supervisor to call our names.",
                "bn": "সুপারভাইজার আমাদের নাম ডাকার জন্য আমরা এখনও অপেক্ষা করছি।",
                "used_words": ["Still"]
            },
            {
                "en": "\"If they miss our stop, they will call again within minutes.\"",
                "bn": "\"যদি তারা আমাদের স্টপ পার করে যায়, তবে তারা কয়েক মিনিটের মধ্যে আবার কল করবে।\"",
                "used_words": ["Again"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "এখানে এসো।",
                "expected_en": "Come here.",
                "accepted_variants": ["Please come here."],
                "required_keywords": ["come", "here"],
                "word_tiles": make_word_tiles("Come here.")
            },
            {
                "prompt_bn": "হয়তো বৃষ্টি হতে পারে।",
                "expected_en": "Maybe it will rain.",
                "accepted_variants": ["Maybe it might rain."],
                "required_keywords": ["maybe", "rain"],
                "word_tiles": make_word_tiles("Maybe it will rain.")
            },
            {
                "prompt_bn": "আবার চেষ্টা করো।",
                "expected_en": "Try again.",
                "accepted_variants": ["Please try again."],
                "required_keywords": ["try", "again"],
                "word_tiles": make_word_tiles("Try again.")
            }
        ]
    },

    # =========================================================================
    # UNIT 24: Rural Life & Village
    # =========================================================================
    {
        "unit_id": "u024",
        "batch_index": 0,
        "episode_title_en": "Arriving on Time",
        "episode_title_bn": "সময়মতো পৌঁছানো",
        "target_words": ["There", "Too", "Usually", "Very", "Excuse"],
        "story_lines": [
            {
                "en": "There is a quiet cobblestone path leading through the green meadow.",
                "bn": "সবুজ তৃণভূমির মধ্য দিয়ে সেখানে একটি শান্ত পাথুরে পথ চলে গেছে।",
                "used_words": ["There"]
            },
            {
                "en": "The village air is usually very fresh and clean in the morning.",
                "bn": "সকালে গ্রামের বাতাস সাধারণত খুব তাজা এবং পরিষ্কার থাকে।",
                "used_words": ["Usually", "Very"]
            },
            {
                "en": "Do not walk too fast on the damp grass after rainfall.",
                "bn": "বৃষ্টির পর ভেজা ঘাসের ওপর অতিরিক্ত বা খুবই দ্রুত হেঁটো না।",
                "used_words": ["Too"]
            },
            {
                "en": "\"Excuse me, could you direct me toward the community library?\"",
                "bn": "\"আমাকে ক্ষমা করবেন / একটু শুনবেন, আপনি কি কমিউনিটি লাইব্রেরির দিকটা দেখিয়ে দিতে পারবেন?\"",
                "used_words": ["Excuse"]
            },
            {
                "en": "An elderly farmer smiled and pointed toward the village center.",
                "bn": "একজন প্রবীণ কৃষক হাসলেন এবং গ্রামের কেন্দ্রের দিকে আঙুল দেখালেন।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "মাফ করবেন, এখন সময় কত?",
                "expected_en": "Excuse me, what time is it?",
                "accepted_variants": ["Excuse me, what is the time?"],
                "required_keywords": ["excuse", "me", "time"],
                "word_tiles": make_word_tiles("Excuse me, what time is it?")
            },
            {
                "prompt_bn": "চা খুব গরম।",
                "expected_en": "The tea is very hot.",
                "accepted_variants": ["Tea is too hot."],
                "required_keywords": ["tea", "hot"],
                "word_tiles": make_word_tiles("The tea is very hot.")
            },
            {
                "prompt_bn": "আমি সাধারণত ভোরে ঘুম থেকে উঠি।",
                "expected_en": "I usually get up early.",
                "accepted_variants": ["I usually wake up early."],
                "required_keywords": ["usually", "early"],
                "word_tiles": make_word_tiles("I usually get up early.")
            }
        ]
    },
    {
        "unit_id": "u024",
        "batch_index": 1,
        "episode_title_en": "Campus Conversations",
        "episode_title_bn": "ক্যাম্পাসের কথাবার্তা",
        "target_words": ["Life", "Real", "See", "Talk", "University"],
        "story_lines": [
            {
                "en": "Campus life at the historic university was full of energy.",
                "bn": "ঐতিহাসিক বিশ্ববিদ্যালয়ের ক্যাম্পাস জীবন ছিল শক্তিতে ভরপুর।",
                "used_words": ["University", "Life"]
            },
            {
                "en": "Students gathered under the banyan tree to talk about science.",
                "bn": "শিক্ষার্থীরা বিজ্ঞানের বিষয়ে কথা বলতে বটগাছের নিচে জড়ো হলো।",
                "used_words": ["Talk"]
            },
            {
                "en": "\"I can see the tall clock tower standing proudly across the field.\"",
                "bn": "\"আমি মাঠের ওপারে গর্বের সাথে দাঁড়িয়ে থাকা উঁচু ঘড়ির মিনারটি দেখতে পাচ্ছি।\"",
                "used_words": ["See"]
            },
            {
                "en": "\"These research projects provide real practical experience for everyone.\"",
                "bn": "\"এই গবেষণা প্রকল্পগুলো প্রত্যেকের জন্য বাস্তব ও বাস্তবিক অভিজ্ঞতা প্রদান করে।\"",
                "used_words": ["Real"]
            },
            {
                "en": "They enjoyed every moment of their academic adventure.",
                "bn": "তারা তাদের প্রাতিষ্ঠানিক অভিযানের প্রতিটি মুহূর্ত উপভোগ করল।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি তোমাকে পরে দেখতে আসব।",
                "expected_en": "I will see you later.",
                "accepted_variants": ["I'll see you later."],
                "required_keywords": ["see", "you", "later"],
                "word_tiles": make_word_tiles("I will see you later.")
            },
            {
                "prompt_bn": "জীবন সত্যিই সুন্দর।",
                "expected_en": "Life is really beautiful.",
                "accepted_variants": ["Life is very beautiful."],
                "required_keywords": ["life", "beautiful"],
                "word_tiles": make_word_tiles("Life is really beautiful.")
            },
            {
                "prompt_bn": "সে বিশ্ববিদ্যালয়ে পড়াশোনা করে।",
                "expected_en": "He studies at university.",
                "accepted_variants": ["She studies at the university."],
                "required_keywords": ["studies", "university"],
                "word_tiles": make_word_tiles("He studies at university.")
            }
        ]
    },
    {
        "unit_id": "u024",
        "batch_index": 2,
        "episode_title_en": "The Village Schoolhouse",
        "episode_title_bn": "গ্রামের পাঠশালা",
        "target_words": ["Late night", "Blackboard", "Body", "Let go", "Old"],
        "story_lines": [
            {
                "en": "The old primary school stood near the ancient village banyan tree.",
                "bn": "প্রাচীন বটগাছের কাছে পুরনো প্রাথমিক বিদ্যালয়টি দাঁড়িয়ে ছিল।",
                "used_words": ["Old"]
            },
            {
                "en": "A wide wooden blackboard hung on the whitewashed classroom wall.",
                "bn": "চুনকাম করা ক্লাসরুমের দেওয়ালে একটি প্রশস্ত কাঠের ব্ল্যাকবোর্ড ঝুলছিল।",
                "used_words": ["Blackboard"]
            },
            {
                "en": "Gentle morning exercises keep both the mind and body healthy.",
                "bn": "ভোরের হালকা ব্যায়াম মন এবং দেহ উভয়কেই সুস্থ রাখে।",
                "used_words": ["Body"]
            },
            {
                "en": "The teacher told the worried children to let go of their exam fears.",
                "bn": "শিক্ষক চিন্তিত শিশুদের তাদের পরীক্ষার ভয় ছেড়ে দিতে বললেন।",
                "used_words": ["Let go"]
            },
            {
                "en": "He advised against late night cramming before big tests.",
                "bn": "তিনি বড় পরীক্ষার আগে রাত গভীর পর্যন্ত পড়ার ব্যাপারে নিরুৎসাহিত করলেন।",
                "used_words": ["Late night"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "ভয় ছেড়ে দাও এবং এগিয়ে যাও।",
                "expected_en": "Let go of fear and move forward.",
                "accepted_variants": ["Let go of your fear."],
                "required_keywords": ["let", "go", "fear"],
                "word_tiles": make_word_tiles("Let go of fear and move forward.")
            },
            {
                "prompt_bn": "শিক্ষক ব্ল্যাকবোর্ডে লিখছেন।",
                "expected_en": "The teacher is writing on the blackboard.",
                "accepted_variants": ["Teacher writes on the blackboard."],
                "required_keywords": ["teacher", "blackboard"],
                "word_tiles": make_word_tiles("The teacher is writing on the blackboard.")
            },
            {
                "prompt_bn": "এটি একটি পুরনো বাড়ি।",
                "expected_en": "This is an old house.",
                "accepted_variants": ["It is an old home."],
                "required_keywords": ["old", "house"],
                "word_tiles": make_word_tiles("This is an old house.")
            }
        ]
    },
    {
        "unit_id": "u024",
        "batch_index": 3,
        "episode_title_en": "Passing Through the Village",
        "episode_title_bn": "গ্রাম পেরিয়ে যাত্রা",
        "target_words": ["Show up", "Middle", "Through", "Stay", "Take care"],
        "story_lines": [
            {
                "en": "We drove carefully through the lush green countryside roads.",
                "bn": "আমরা সবুজ গ্রামীণ রাস্তার মধ্য দিয়ে সাবধানে গাড়ি চালিয়ে গেলাম।",
                "used_words": ["Through"]
            },
            {
                "en": "A quiet freshwater pond sparkled right in the middle of the village.",
                "bn": "গ্রামের একেবারে মাঝখানে একটি শান্ত মিষ্টি পানির পুকুর ঝিকমিক করছিল।",
                "used_words": ["Middle"]
            },
            {
                "en": "\"You are welcome to stay at our guest cottage overnight.\"",
                "bn": "\"আমাদের অতিথি কুটিরে রাতে থাকার জন্য আপনাকে সাদর আমন্ত্রণ।\"",
                "used_words": ["Stay"]
            },
            {
                "en": "\"Our local tour guide will show up at eight tomorrow morning.\"",
                "bn": "\"আমাদের স্থানীয় ট্যুর গাইড আগামীকাল সকাল আটটায় উপস্থিত হবেন।\"",
                "used_words": ["Show up"]
            },
            {
                "en": "\"Please take care on your travels and have a safe journey.\"",
                "bn": "\"ভ্রমণের সময় দয়া করে নিজের খেয়াল রাখবেন এবং আপনার যাত্রা শুভ হোক।\"",
                "used_words": ["Take care"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "নিজের খেয়াল রেখো।",
                "expected_en": "Take care of yourself.",
                "accepted_variants": ["Please take care."],
                "required_keywords": ["take", "care"],
                "word_tiles": make_word_tiles("Take care of yourself.")
            },
            {
                "prompt_bn": "তিনি সময়মতো উপস্থিত হলেন।",
                "expected_en": "He did show up on time.",
                "accepted_variants": ["He showed up on time.", "She did show up on time."],
                "required_keywords": ["show", "up"],
                "word_tiles": make_word_tiles("He did show up on time.")
            },
            {
                "prompt_bn": "এখানে কিছুক্ষণ থাকো।",
                "expected_en": "Stay here for a while.",
                "accepted_variants": ["Please stay here."],
                "required_keywords": ["stay", "here"],
                "word_tiles": make_word_tiles("Stay here for a while.")
            }
        ]
    },

    # =========================================================================
    # UNIT 25: Time & Calendar
    # =========================================================================
    {
        "unit_id": "u025",
        "batch_index": 0,
        "episode_title_en": "Sports and Melodies",
        "episode_title_bn": "খেলাধুলা ও সুরের মেলা",
        "target_words": ["Cricket", "Football", "Movie", "Music", "Feel"],
        "story_lines": [
            {
                "en": "On sunny weekends, boys play cricket in the open school field.",
                "bn": "রৌদ্রোজ্জ্বল ছুটির দিনে ছেলেরা স্কুলের খোলা মাঠে ক্রিকেট খেলে।",
                "used_words": ["Cricket"]
            },
            {
                "en": "Others prefer to kick a leather football into the net.",
                "bn": "অন্যরা চামড়ার ফুটবল জালে লাথি মেরে গোল দিতে বেশি পছন্দ করে।",
                "used_words": ["Football"]
            },
            {
                "en": "In the evening, the family watched an entertaining animated movie together.",
                "bn": "সন্ধ্যায় পুরো পরিবার একসাথে একটি বিনোদনমূলক অ্যানিমেটেড সিনেমা দেখল।",
                "used_words": ["Movie"]
            },
            {
                "en": "Soft acoustic music played gently in the living room background.",
                "bn": "বসার ঘরের পেছনের আবহে মৃদু অ্যাকোস্টিক সঙ্গীত বেজে চলছিল।",
                "used_words": ["Music"]
            },
            {
                "en": "The peaceful atmosphere made everyone feel completely relaxed.",
                "bn": "শান্ত পরিবেশ সবাইকে সম্পূর্ণ ভারমুক্ত ও স্বস্তিদায়ক অনুভূতি দিল।",
                "used_words": ["Feel"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি ক্রিকেট খেলতে ভালোবাসি।",
                "expected_en": "I love to play cricket.",
                "accepted_variants": ["I love playing cricket."],
                "required_keywords": ["love", "cricket"],
                "word_tiles": make_word_tiles("I love to play cricket.")
            },
            {
                "prompt_bn": "আমি গান শুনতে পছন্দ করি।",
                "expected_en": "I like listening to music.",
                "accepted_variants": ["I like to listen to music."],
                "required_keywords": ["music"],
                "word_tiles": make_word_tiles("I like listening to music.")
            },
            {
                "prompt_bn": "আমি আজ খুব ভালো বোধ করছি।",
                "expected_en": "I feel very good today.",
                "accepted_variants": ["I feel great today."],
                "required_keywords": ["feel", "today"],
                "word_tiles": make_word_tiles("I feel very good today.")
            }
        ]
    },
    {
        "unit_id": "u025",
        "batch_index": 1,
        "episode_title_en": "Determination and Heritage",
        "episode_title_bn": "সংকল্প ও ঐতিহ্য",
        "target_words": ["Heart", "Past", "Will", "Ever", "First"],
        "story_lines": [
            {
                "en": "Kindness flows naturally from a sincere and generous heart.",
                "bn": "একটি আন্তরিক ও উদার হৃদয় থেকে স্বাভাবিকভাবেই মমতা প্রবাহিত হয়।",
                "used_words": ["Heart"]
            },
            {
                "en": "Wise leaders learn valuable lessons from the mistakes of the past.",
                "bn": "জ্ঞানী নেতারা অতীতের ভুলগুলো থেকে মূল্যবান শিক্ষা গ্রহণ করেন।",
                "used_words": ["Past"]
            },
            {
                "en": "With strong will and persistence, obstacles turn into milestones.",
                "bn": "দৃঢ় ইচ্ছাশক্তি এবং নিষ্ঠা থাকলে বাধাও মাইলফলকে পরিণত হয়।",
                "used_words": ["Will"]
            },
            {
                "en": "\"Have you ever climbed to the top of that ancient watchtower?\"",
                "bn": "\"তুমি কি কখনো ওই প্রাচীন ওয়াচটাওয়ারের শীর্ষে উঠেছো?\"",
                "used_words": ["Ever"]
            },
            {
                "en": "Today was his first time admiring the sprawling river view.",
                "bn": "আজই ছিল বিস্তৃত নদীর দৃশ্য দেখে তার মুগ্ধ হওয়ার প্রথম অভিজ্ঞতা।",
                "used_words": ["First"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "এটি আমার প্রথম গাড়ি।",
                "expected_en": "This is my first car.",
                "accepted_variants": ["It is my first car."],
                "required_keywords": ["first", "car"],
                "word_tiles": make_word_tiles("This is my first car.")
            },
            {
                "prompt_bn": "তুমি কি কখনো সেখানে গিয়েছো?",
                "expected_en": "Have you ever been there?",
                "accepted_variants": ["Did you ever go there?"],
                "required_keywords": ["ever", "there"],
                "word_tiles": make_word_tiles("Have you ever been there?")
            },
            {
                "prompt_bn": "অতীত ভুলে যাও এবং সামনে তাকাও।",
                "expected_en": "Forget the past and look ahead.",
                "accepted_variants": ["Forget past mistakes."],
                "required_keywords": ["past"],
                "word_tiles": make_word_tiles("Forget the past and look ahead.")
            }
        ]
    },
    {
        "unit_id": "u025",
        "batch_index": 2,
        "episode_title_en": "Studying the Chronicles",
        "episode_title_bn": "ইতিহাসের পাঠ",
        "target_words": ["Following", "History", "Too long", "Afternoon", "Always"],
        "story_lines": [
            {
                "en": "Students gathered in the reading hall every afternoon after classes.",
                "bn": "ক্লাস শেষে প্রতি বিকেলে শিক্ষার্থীরা রিডিং হলে জড়ো হতো।",
                "used_words": ["Afternoon"]
            },
            {
                "en": "They enjoyed discussing the ancient history of Bengal trade routes.",
                "bn": "তারা বাংলার প্রাচীন বাণিজ্য পথের ইতিহাস আলোচনা করতে ভালোবাসত।",
                "used_words": ["History"]
            },
            {
                "en": "The librarian said, \"Do not spend too long sitting without standing up.\"",
                "bn": "লাইব্রেরিয়ান বললেন, \"না দাঁড়িয়ে একনাগাড়ে অনেক বেশি সময় বসে থেকো না।\"",
                "used_words": ["Too long"]
            },
            {
                "en": "Students were following the guidelines posted on the bulletin board.",
                "bn": "শিক্ষার্থীরা নোটিশ বোর্ডে দেওয়া নির্দেশনাবলি অনুসরণ করছিল।",
                "used_words": ["Following"]
            },
            {
                "en": "True scholars always seek knowledge with humble curiosity.",
                "bn": "প্রকৃত পণ্ডিতেরা সবসময় বিনীত কৌতূহল নিয়ে জ্ঞান অন্বেষণ করেন।",
                "used_words": ["Always"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি সবসময় সত্য কথা বলি।",
                "expected_en": "I always speak the truth.",
                "accepted_variants": ["I always tell the truth."],
                "required_keywords": ["always", "truth"],
                "word_tiles": make_word_tiles("I always speak the truth.")
            },
            {
                "prompt_bn": "আজ বিকেলে দেখা হবে।",
                "expected_en": "See you this afternoon.",
                "accepted_variants": ["I will see you this afternoon."],
                "required_keywords": ["afternoon"],
                "word_tiles": make_word_tiles("See you this afternoon.")
            },
            {
                "prompt_bn": "দেরি করো না, বেশি সময় নিও না।",
                "expected_en": "Do not take too long.",
                "accepted_variants": ["Don't take too long."],
                "required_keywords": ["too", "long"],
                "word_tiles": make_word_tiles("Do not take too long.")
            }
        ]
    },
    {
        "unit_id": "u025",
        "batch_index": 3,
        "episode_title_en": "Daily Schedule",
        "episode_title_bn": "দৈনন্দিন সময়সূচি",
        "target_words": ["Day", "Evening", "Hour", "Late", "Later"],
        "story_lines": [
            {
                "en": "Every new day brings fresh opportunities to learn something new.",
                "bn": "প্রতিটি নতুন দিন নতুন কিছু শেখার তাজা সুযোগ বয়ে আনে।",
                "used_words": ["Day"]
            },
            {
                "en": "He studied English vocabulary for one full hour every morning.",
                "bn": "সে প্রতিদিন সকালে এক পুরো ঘণ্টা ইংরেজি শব্দভাণ্ডার চর্চা করত।",
                "used_words": ["Hour"]
            },
            {
                "en": "\"Do not stay out late when the temperature drops at dusk.\"",
                "bn": "\"গোধূলিতে তাপমাত্রা কমে গেলে বাইরে বেশি রাত বা দেরি করো না।\"",
                "used_words": ["Late"]
            },
            {
                "en": "\"I will finish my grammar exercises later tonight.\"",
                "bn": "\"আমি আমার ব্যাকরণ অনুশীলন আজ রাতে পরে শেষ করব।\"",
                "used_words": ["Later"]
            },
            {
                "en": "A peaceful evening breeze rustled the curtains gently.",
                "bn": "একটি শান্ত সন্ধ্যার বাতাস জানালার পর্দাকে আলতোভাবে নাড়িয়ে দিল।",
                "used_words": ["Evening"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "শুভ সন্ধ্যা, আপনি কেমন আছেন?",
                "expected_en": "Good evening, how are you?",
                "accepted_variants": ["Good evening, how do you do?"],
                "required_keywords": ["good", "evening"],
                "word_tiles": make_word_tiles("Good evening, how are you?")
            },
            {
                "prompt_bn": "আমি তোমাকে পরে ফোন করব।",
                "expected_en": "I will call you later.",
                "accepted_variants": ["I'll call you later."],
                "required_keywords": ["call", "later"],
                "word_tiles": make_word_tiles("I will call you later.")
            },
            {
                "prompt_bn": "দেরি করো না।",
                "expected_en": "Do not be late.",
                "accepted_variants": ["Don't be late."],
                "required_keywords": ["late"],
                "word_tiles": make_word_tiles("Do not be late.")
            }
        ]
    },

    # =========================================================================
    # UNIT 26: Time & Calendar
    # =========================================================================
    {
        "unit_id": "u026",
        "batch_index": 0,
        "episode_title_en": "The Weekly Rhythm",
        "episode_title_bn": "সাপ্তাহিক রুটিন",
        "target_words": ["Midnight", "Monday", "Month", "Morning", "Never"],
        "story_lines": [
            {
                "en": "A brisk walk in the crisp morning air energizes the spirit.",
                "bn": "সকালের নির্মল বাতাসে দ্রুত হাঁটা মনকে চনমনে করে তোলে।",
                "used_words": ["Morning"]
            },
            {
                "en": "Every Monday, the office holds its weekly planning session.",
                "bn": "প্রতি সোমবার অফিস তার সাপ্তাহিক পরিকল্পনা সভার আয়োজন করে।",
                "used_words": ["Monday"]
            },
            {
                "en": "The final month of the quarter requires complete dedication.",
                "bn": "ত্রৈমাসিকের শেষ মাসটিতে পূর্ণ মনোযোগের প্রয়োজন হয়।",
                "used_words": ["Month"]
            },
            {
                "en": "\"Never postpone essential tasks until the last minute,\" the manager said.",
                "bn": "\"কখনোই শেষ মুহূর্ত পর্যন্ত জরুরি কাজ ফেলে রাখবে না,\" ম্যানেজার বললেন।",
                "used_words": ["Never"]
            },
            {
                "en": "By midnight, the whole city was sound asleep under starry skies.",
                "bn": "মধ্যরাতের মধ্যে পুরো শহর তারাময় আকাশের নিচে গভীর ঘুমে আচ্ছন্ন হলো।",
                "used_words": ["Midnight"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "শুভ সকাল, দিনটি শুভ হোক।",
                "expected_en": "Good morning, have a nice day.",
                "accepted_variants": ["Good morning, have a good day."],
                "required_keywords": ["good", "morning"],
                "word_tiles": make_word_tiles("Good morning, have a nice day.")
            },
            {
                "prompt_bn": "আমি সোমবারে দেখা করব।",
                "expected_en": "I will meet on Monday.",
                "accepted_variants": ["I'll see you on Monday."],
                "required_keywords": ["meet", "monday"],
                "word_tiles": make_word_tiles("I will meet on Monday.")
            },
            {
                "prompt_bn": "কখনো হাল ছেড়ো না।",
                "expected_en": "Never give up.",
                "accepted_variants": ["Never lose hope."],
                "required_keywords": ["never", "give", "up"],
                "word_tiles": make_word_tiles("Never give up.")
            }
        ]
    },
    {
        "unit_id": "u026",
        "batch_index": 1,
        "episode_title_en": "Weekend Leisure",
        "episode_title_bn": "ছুটির দিনের ফুরসত",
        "target_words": ["Noon", "Now", "Often", "Saturday", "Season"],
        "story_lines": [
            {
                "en": "The autumn season brings cool dry breezes and clear blue skies.",
                "bn": "শরতের ঋতু শীতল শুষ্ক বাতাস এবং মেঘমুক্ত নীল আকাশ বয়ে আনে।",
                "used_words": ["Season"]
            },
            {
                "en": "Families often take peaceful strolls in the city botanical garden.",
                "bn": "পরিবারগুলো প্রায়ই শহরের বোটানিক্যাল গার্ডেনে শান্ত পদচারণা করে।",
                "used_words": ["Often"]
            },
            {
                "en": "On Saturday, the local open-air farmers market opens early.",
                "bn": "শনিবার স্থানীয় খোলা কৃষিবাজার খুব ভোরে খোলে।",
                "used_words": ["Saturday"]
            },
            {
                "en": "By noon, fresh produce is nearly all purchased by eager shoppers.",
                "bn": "দুপুরের মধ্যে তাজা শাকসবজি প্রায় সবই আগ্রহী ক্রেতারা কিনে নেয়।",
                "used_words": ["Noon"]
            },
            {
                "en": "\"Now we can sit in the shaded gazebo and sip cold lemonade.\"",
                "bn": "\"এখন আমরা ছায়াঘেরা প্যাভিলিয়নে বসে ঠান্ডা লেবুর শরবত পান করতে পারি।\"",
                "used_words": ["Now"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমরা শনিবার দেখা করব।",
                "expected_en": "We will meet on Saturday.",
                "accepted_variants": ["We will see each other on Saturday."],
                "required_keywords": ["meet", "saturday"],
                "word_tiles": make_word_tiles("We will meet on Saturday.")
            },
            {
                "prompt_bn": "সে প্রায়ই এখানে আসে।",
                "expected_en": "He often comes here.",
                "accepted_variants": ["She often comes here."],
                "required_keywords": ["often", "comes", "here"],
                "word_tiles": make_word_tiles("He often comes here.")
            },
            {
                "prompt_bn": "এখন তুমি যেতে পারো।",
                "expected_en": "Now you can go.",
                "accepted_variants": ["You can go now."],
                "required_keywords": ["now", "go"],
                "word_tiles": make_word_tiles("Now you can go.")
            }
        ]
    },
    {
        "unit_id": "u026",
        "batch_index": 2,
        "episode_title_en": "Summer Plans",
        "episode_title_bn": "গ্রীষ্মের পরিকল্পনা",
        "target_words": ["Soon", "Summer", "Thursday", "Today", "Tomorrow"],
        "story_lines": [
            {
                "en": "\"Today is a wonderful sunny day for starting outdoor sports,\" Jamal said.",
                "bn": "\"আজকের দিনটি বাইরের খেলাধুলা শুরু করার জন্য একটি চমৎকার দিন,\" জামাল বলল।",
                "used_words": ["Today"]
            },
            {
                "en": "\"Tomorrow morning we will pack our bags for the beach trip.\"",
                "bn": "\"আগামীকাল সকালে আমরা সমুদ্র সৈকত সফরের জন্য ব্যাগ গুছিয়ে নেব।\"",
                "used_words": ["Tomorrow"]
            },
            {
                "en": "\"Our travel group departs this coming Thursday by express train.\"",
                "bn": "\"আমাদের ভ্রমণ দলটি আগামী বৃহস্পতিবার দ্রুতগামী ট্রেনে রওনা দেবে।\"",
                "used_words": ["Thursday"]
            },
            {
                "en": "The warm summer weather allows for swimming and coastal walks.",
                "bn": "উষ্ণ গ্রীষ্মের আবহাওয়া সাঁতার কাটা এবং উপকূলীয় হাঁটার জন্য উপযুক্ত।",
                "used_words": ["Summer"]
            },
            {
                "en": "\"We will arrive at the sandy ocean shores very soon.\"",
                "bn": "\"আমরা খুব শীঘ্রই বালুময় সমুদ্রের তীরে পৌঁছে যাব।\"",
                "used_words": ["Soon"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আজ আবহাওয়া খুব সুন্দর।",
                "expected_en": "Today the weather is very nice.",
                "accepted_variants": ["The weather is great today."],
                "required_keywords": ["today", "weather"],
                "word_tiles": make_word_tiles("Today the weather is very nice.")
            },
            {
                "prompt_bn": "আমি আগামীকাল ফিরে আসব।",
                "expected_en": "I will return tomorrow.",
                "accepted_variants": ["I'll come back tomorrow."],
                "required_keywords": ["return", "tomorrow"],
                "word_tiles": make_word_tiles("I will return tomorrow.")
            },
            {
                "prompt_bn": "শীঘ্রই দেখা হবে।",
                "expected_en": "See you soon.",
                "accepted_variants": ["Hope to see you soon."],
                "required_keywords": ["see", "soon"],
                "word_tiles": make_word_tiles("See you soon.")
            }
        ]
    },
    {
        "unit_id": "u026",
        "batch_index": 3,
        "episode_title_en": "Passing of the Seasons",
        "episode_title_bn": "ঋতুচক্রের আবর্তন",
        "target_words": ["Tuesday", "Wednesday", "Week", "Winter", "Year"],
        "story_lines": [
            {
                "en": "The chilly winter breeze made everyone wrap in cozy wool shawls.",
                "bn": "শীতের হিমেল বাতাস সবাইকে আরামদায়ক উলের চাদর জড়াতে বাধ্য করল।",
                "used_words": ["Winter"]
            },
            {
                "en": "On Tuesday, the town library organized a storytelling circle.",
                "bn": "মঙ্গলবার শহরের লাইব্রেরিতে গল্প বলার একটি আসর বসেছিল।",
                "used_words": ["Tuesday"]
            },
            {
                "en": "By Wednesday, local artisan stalls filled the cobblestone square.",
                "bn": "বুধবারের মধ্যে স্থানীয় কারিগরদের দোকানে পাথুরে চত্বর ভরে উঠল।",
                "used_words": ["Wednesday"]
            },
            {
                "en": "The festival lasted for one exciting week of cultural performances.",
                "bn": "উৎসবটি সাংস্কৃতিক পরিবেশনার সাথে একটি রোমাঞ্চকর সপ্তাহ ধরে চলল।",
                "used_words": ["Week"]
            },
            {
                "en": "It was hailed as the best community gathering of the entire year.",
                "bn": "পুরো বছরের মধ্যে এটিকে সবচেয়ে সেরা সামাজিক সমাবেশ হিসেবে আখ্যা দেওয়া হলো।",
                "used_words": ["Year"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "এক বছরে বায়ান্ন সপ্তাহ থাকে।",
                "expected_en": "There are fifty-two weeks in a year.",
                "accepted_variants": ["A year has fifty-two weeks."],
                "required_keywords": ["weeks", "year"],
                "word_tiles": make_word_tiles("There are fifty-two weeks in a year.")
            },
            {
                "prompt_bn": "শীতকালে আবহাওয়া ঠান্ডা থাকে।",
                "expected_en": "In winter the weather is cold.",
                "accepted_variants": ["The weather is cold in winter."],
                "required_keywords": ["winter", "cold"],
                "word_tiles": make_word_tiles("In winter the weather is cold.")
            },
            {
                "prompt_bn": "ক্লাসটি বুধবারে অনুষ্ঠিত হবে।",
                "expected_en": "The class will be held on Wednesday.",
                "accepted_variants": ["The class is on Wednesday."],
                "required_keywords": ["class", "wednesday"],
                "word_tiles": make_word_tiles("The class will be held on Wednesday.")
            }
        ]
    },

    # =========================================================================
    # UNIT 27: Travel & Places
    # =========================================================================
    {
        "unit_id": "u027",
        "batch_index": 0,
        "episode_title_en": "Morning at the Bank",
        "episode_title_bn": "সকালে ব্যাংকে আগমন",
        "target_words": ["Yesterday", "Already", "Yet", "Bank", "Bicycle"],
        "story_lines": [
            {
                "en": "Yesterday afternoon, Shamim deposited his savings at the local bank.",
                "bn": "গতকাল বিকেলে শামীম তার সঞ্চয় স্থানীয় ব্যাংকে জমা করল।",
                "used_words": ["Yesterday", "Bank"]
            },
            {
                "en": "He rode his sturdy bicycle to the town market branch.",
                "bn": "সে তার মজবুত সাইকেল চালিয়ে শহরের বাজার শাখায় গেল।",
                "used_words": ["Bicycle"]
            },
            {
                "en": "The teller had already stamped and verified all his paperwork.",
                "bn": "ক্যাশিয়ার ইতিমধ্যে তার সব কাগজপত্র সিলমোহর মেরে যাচাই করেছিলেন।",
                "used_words": ["Already"]
            },
            {
                "en": "\"My new ATM debit card has not arrived yet,\" Shamim inquired.",
                "bn": "\"আমার নতুন এটিএম ডেবিট কার্ড এখনও আসেনি,\" শামীম জানতে চাইল।",
                "used_words": ["Yet"]
            },
            {
                "en": "The manager assured him it would be delivered before Friday.",
                "bn": "ম্যানেজার তাকে আশ্বস্ত করলেন যে এটি শুক্রবারের আগেই পৌঁছে যাবে।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি গতকাল একটি নতুন সাইকেল কিনেছি।",
                "expected_en": "I bought a new bicycle yesterday.",
                "accepted_variants": ["Yesterday I bought a new bicycle."],
                "required_keywords": ["bicycle", "yesterday"],
                "word_tiles": make_word_tiles("I bought a new bicycle yesterday.")
            },
            {
                "prompt_bn": "নিকটতম ব্যাংকটি কোথায়?",
                "expected_en": "Where is the nearest bank?",
                "accepted_variants": ["Where is a bank nearby?"],
                "required_keywords": ["nearest", "bank"],
                "word_tiles": make_word_tiles("Where is the nearest bank?")
            },
            {
                "prompt_bn": "আমি ইতিমধ্যে কাজটি শেষ করেছি।",
                "expected_en": "I have already finished the work.",
                "accepted_variants": ["I already completed the work."],
                "required_keywords": ["already", "finished"],
                "word_tiles": make_word_tiles("I have already finished the work.")
            }
        ]
    },
    {
        "unit_id": "u027",
        "batch_index": 1,
        "episode_title_en": "Riverside Outing",
        "episode_title_bn": "নদীর তীরে ভ্রমণ",
        "target_words": ["Boat", "Bridge", "Country", "Market", "Park"],
        "story_lines": [
            {
                "en": "Our country has countless majestic winding rivers.",
                "bn": "আমাদের দেশে অসংখ্য চমৎকার আঁকাবাঁকা নদী রয়েছে।",
                "used_words": ["Country"]
            },
            {
                "en": "A graceful wooden boat floated gently along the calm stream.",
                "bn": "একটি সুন্দর কাঠের নৌকা শান্ত স্রোতের সাথে ভেসে চলেছিল।",
                "used_words": ["Boat"]
            },
            {
                "en": "We crossed the historic suspension bridge on our way to the market.",
                "bn": "বাজারে যাওয়ার পথে আমরা ঐতিহাসিক ঝুলন্ত সেতু বা ব্রিজ পার হলাম।",
                "used_words": ["Bridge", "Market"]
            },
            {
                "en": "Beside the riverbank, families enjoyed a picnic in the green park.",
                "bn": "নদীর তীরের পাশে সবুজ উদ্যানে বা পার্কে পরিবারগুলো পিকনিক উপভোগ করল।",
                "used_words": ["Park"]
            },
            {
                "en": "The peaceful scenery made our weekend truly unforgettable.",
                "bn": "শান্ত দৃশ্য আমাদের ছুটির দিনটিকে সত্যিই অবিস্মরণীয় করে তুলল।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি আমার দেশকে ভালোবাসি।",
                "expected_en": "I love my country.",
                "accepted_variants": ["I love my homeland."],
                "required_keywords": ["love", "country"],
                "word_tiles": make_word_tiles("I love my country.")
            },
            {
                "prompt_bn": "তারা নৌকা করে নদী পার হলো।",
                "expected_en": "They crossed the river by boat.",
                "accepted_variants": ["They took a boat across the river."],
                "required_keywords": ["crossed", "boat"],
                "word_tiles": make_word_tiles("They crossed the river by boat.")
            },
            {
                "prompt_bn": "শিশুরা পার্কে খেলছে।",
                "expected_en": "Children are playing in the park.",
                "accepted_variants": ["The children are playing in the park."],
                "required_keywords": ["children", "park"],
                "word_tiles": make_word_tiles("Children are playing in the park.")
            }
        ]
    },
    {
        "unit_id": "u027",
        "batch_index": 2,
        "episode_title_en": "Going to Town",
        "episode_title_bn": "শহরের পথে",
        "target_words": ["Plane", "Road", "School", "Ship", "Shop"],
        "story_lines": [
            {
                "en": "The straight paved road connects the village directly to the city.",
                "bn": "সোজা পাকা রাস্তাটি গ্রামটিকে সরাসরি শহরের সাথে যুক্ত করেছে।",
                "used_words": ["Road"]
            },
            {
                "en": "Children in neat blue uniforms walked happily toward their school.",
                "bn": "পরিপাটি নীল ইউনিফর্ম পরা শিশুরা আনন্দের সাথে তাদের বিদ্যালয়ে বা স্কুলে হেঁটে গেল।",
                "used_words": ["School"]
            },
            {
                "en": "A handy corner shop supplied fresh milk, bread, and stationery.",
                "bn": "কোণার সুবিধাজনক দোকানটি তাজা দুধ, পাউরুটি এবং স্টেশনারি সরবরাহ করত।",
                "used_words": ["Shop"]
            },
            {
                "en": "High above the clouds, a commercial passenger plane soared smoothly.",
                "bn": "মেঘের অনেক ওপর দিয়ে একটি বাণিজ্যিক যাত্রীবাহী বিমান মসৃণভাবে উড়ে গেল।",
                "used_words": ["Plane"]
            },
            {
                "en": "Far out in the seaport bay, a giant cargo ship anchored safely.",
                "bn": "সমুদ্রবন্দরের উপসাগরে দূরে একটি বিশাল পণ্যবাহী জাহাজ নিরাপদে নোঙর করল।",
                "used_words": ["Ship"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "রাস্তাটি খুব চওড়া এবং পরিষ্কার।",
                "expected_en": "The road is very wide and clean.",
                "accepted_variants": ["The road is wide and clean."],
                "required_keywords": ["road", "clean"],
                "word_tiles": make_word_tiles("The road is very wide and clean.")
            },
            {
                "prompt_bn": "তিনি একটি দোকানে কাজ করেন।",
                "expected_en": "He works in a shop.",
                "accepted_variants": ["She works in a store."],
                "required_keywords": ["works", "shop"],
                "word_tiles": make_word_tiles("He works in a shop.")
            },
            {
                "prompt_bn": "বিমানটি আকাশে উড়ছে।",
                "expected_en": "The plane is flying in the sky.",
                "accepted_variants": ["An airplane is flying."],
                "required_keywords": ["plane", "flying", "sky"],
                "word_tiles": make_word_tiles("The plane is flying in the sky.")
            }
        ]
    },
    {
        "unit_id": "u027",
        "batch_index": 3,
        "episode_title_en": "At the Railway Station",
        "episode_title_bn": "রেলওয়ে স্টেশনে",
        "target_words": ["Station", "Street", "Ticket", "Town", "Train"],
        "story_lines": [
            {
                "en": "People gathered along the busy main street near the town center.",
                "bn": "শহরের কেন্দ্রের কাছে ব্যস্ত প্রধান রাস্তার ধারে মানুষজন জড়ো হলো।",
                "used_words": ["Street", "Town"]
            },
            {
                "en": "The bustling railway station was packed with excited holiday passengers.",
                "bn": "কোলাহলপূর্ণ রেলওয়ে স্টেশনটি ছুটির দিনের আনন্দিত যাত্রীদের ভিড়ে পূর্ণ ছিল।",
                "used_words": ["Station"]
            },
            {
                "en": "Hasan queued politely at counter number three to purchase his ticket.",
                "bn": "হাসান তার টিকিট কেনার জন্য তিন নম্বর কাউন্টারে ভদ্রভাবে লাইনে দাঁড়াল।",
                "used_words": ["Ticket"]
            },
            {
                "en": "A long passenger train pulled slowly onto platform number two.",
                "bn": "একটি দীর্ঘ যাত্রীবাহী ট্রেন দুই নম্বর প্ল্যাটফর্মে ধীরে ধীরে প্রবেশ করল।",
                "used_words": ["Train"]
            },
            {
                "en": "Everyone boarded safely, ready for an exciting journey home.",
                "bn": "সবাই নিরাপদে ট্রেনে উঠল, বাড়ির উদ্দেশ্যে রোমাঞ্চকর ভ্রমণের জন্য প্রস্তুত হয়ে।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "ট্রেনটি স্টেশনে পৌঁছেছে।",
                "expected_en": "The train has arrived at the station.",
                "accepted_variants": ["The train reached the station."],
                "required_keywords": ["train", "station"],
                "word_tiles": make_word_tiles("The train has arrived at the station.")
            },
            {
                "prompt_bn": "আমার একটি ট্রেনের টিকিট লাগবে।",
                "expected_en": "I need a train ticket.",
                "accepted_variants": ["I need a ticket for the train."],
                "required_keywords": ["need", "ticket"],
                "word_tiles": make_word_tiles("I need a train ticket.")
            },
            {
                "prompt_bn": "এই রাস্তাটি শহরে যায়।",
                "expected_en": "This street leads to the town.",
                "accepted_variants": ["This road goes to town."],
                "required_keywords": ["street", "town"],
                "word_tiles": make_word_tiles("This street leads to the town.")
            }
        ]
    }
]
