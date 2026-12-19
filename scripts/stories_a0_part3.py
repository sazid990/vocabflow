import sys
sys.path.insert(0, r"vocabflow\scripts")
from story_helpers import make_word_tiles

STORIES_PART_3 = [
    # =========================================================================
    # UNIT 15: House & Living
    # =========================================================================
    {
        "unit_id": "u015",
        "batch_index": 0,
        "episode_title_en": "Warm Reception",
        "episode_title_bn": "আন্তরিক অভ্যর্থনা",
        "target_words": ["Thank you", "Thanks", "Welcome", "Yes", "Believe"],
        "story_lines": [
            {
                "en": "\"Welcome to our guest cottage,\" the host said with a smile.",
                "bn": "\"আমাদের অতিথি কুটিরে আপনাকে স্বাগতম,\" আয়োজক হেসে বললেন।",
                "used_words": ["Welcome"]
            },
            {
                "en": "\"Yes, the cottage looks wonderful,\" Tanvir replied happily.",
                "bn": "\"হ্যাঁ, কুটিরটি দেখতে দারুণ লাগছে,\" তানভীর খুশিমনে উত্তর দিল।",
                "used_words": ["Yes"]
            },
            {
                "en": "\"Thank you so much for traveling so far today.\"",
                "bn": "\"আজ এতটা পথ ভ্রমণ করে আসার জন্য আপনাকে অনেক ধন্যবাদ।\"",
                "used_words": ["Thank you"]
            },
            {
                "en": "\"Many thanks, we are very excited to stay here.\"",
                "bn": "\"অনেক ধন্যবাদ, আমরা এখানে থাকতে পেরে খুবই আনন্দিত।\"",
                "used_words": ["Thanks"]
            },
            {
                "en": "\"I believe you will enjoy the quiet garden behind the cottage.\"",
                "bn": "\"আমি বিশ্বাস করি পেছনের শান্ত বাগানটি আপনার খুব পছন্দ হবে।\"",
                "used_words": ["Believe"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আপনাকে অনেক ধন্যবাদ।",
                "expected_en": "Thank you very much.",
                "accepted_variants": ["Thank you so much.", "Many thanks."],
                "required_keywords": ["thank", "you"],
                "word_tiles": make_word_tiles("Thank you very much.")
            },
            {
                "prompt_bn": "হ্যাঁ, আমি আপনাকে বিশ্বাস করি।",
                "expected_en": "Yes, I believe you.",
                "accepted_variants": ["Yes, I do believe you."],
                "required_keywords": ["yes", "believe"],
                "word_tiles": make_word_tiles("Yes, I believe you.")
            },
            {
                "prompt_bn": "আমাদের বাড়িতে আপনাকে স্বাগতম।",
                "expected_en": "Welcome to our home.",
                "accepted_variants": ["Welcome to our house."],
                "required_keywords": ["welcome", "our"],
                "word_tiles": make_word_tiles("Welcome to our home.")
            }
        ]
    },
    {
        "unit_id": "u015",
        "batch_index": 1,
        "episode_title_en": "Hotel Arrival",
        "episode_title_bn": "হোটেলে পৌঁছানো",
        "target_words": ["Best friends", "Check-in", "Order", "Reason", "Close"],
        "story_lines": [
            {
                "en": "Two best friends arrived at the reception desk together.",
                "bn": "দুই সবচেয়ে ভালো বন্ধু একসাথে রিসেপশন ডেস্কে পৌঁছাল।",
                "used_words": ["Best friends"]
            },
            {
                "en": "\"We need to complete our check-in before noon,\" Arif said.",
                "bn": "\"দুপুরের আগেই আমাদের চেক-ইন সম্পন্ন করতে হবে,\" আরিফ বলল।",
                "used_words": ["Check-in"]
            },
            {
                "en": "The receptionist asked for the reason of their visit to the town.",
                "bn": "রিসেপশনিস্ট তাদের শহরে আসার কারণ জানতে চাইলেন।",
                "used_words": ["Reason"]
            },
            {
                "en": "\"Please close the front glass door because the wind is blowing hard.\"",
                "bn": "\"সামনের কাঁচের দরজাটি দয়া করে বন্ধ করুন কারণ বাতাস জোরে বইছে।\"",
                "used_words": ["Close"]
            },
            {
                "en": "\"Now we can order some hot tea while we wait.\"",
                "bn": "\"এখন আমরা অপেক্ষা করার ফাঁকে কিছু গরম চা অর্ডার করতে পারি।\"",
                "used_words": ["Order"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তারা দুজন সবচেয়ে ভালো বন্ধু।",
                "expected_en": "They are best friends.",
                "accepted_variants": ["They are the best friends."],
                "required_keywords": ["best", "friends"],
                "word_tiles": make_word_tiles("They are best friends.")
            },
            {
                "prompt_bn": "দয়া করে দরজা বন্ধ করো।",
                "expected_en": "Please close the door.",
                "accepted_variants": ["Close the door, please."],
                "required_keywords": ["close", "door"],
                "word_tiles": make_word_tiles("Please close the door.")
            },
            {
                "prompt_bn": "দেরি করার কারণ কী?",
                "expected_en": "What is the reason for being late?",
                "accepted_variants": ["What is the reason?", "Why are you late?"],
                "required_keywords": ["reason"],
                "word_tiles": make_word_tiles("What is the reason for being late?")
            }
        ]
    },
    {
        "unit_id": "u015",
        "batch_index": 2,
        "episode_title_en": "Inspecting the Room",
        "episode_title_bn": "রুম দেখা",
        "target_words": ["Door", "Over", "Room", "Well", "Bedroom"],
        "story_lines": [
            {
                "en": "Arif pushed open the heavy wooden door of their suite.",
                "bn": "আরিফ তাদের স্যুইটের ভারী কাঠের দরজাটি ঠেলে খুলল।",
                "used_words": ["Door"]
            },
            {
                "en": "The living room was clean and filled with natural light.",
                "bn": "বসার ঘরটি ছিল পরিষ্কার এবং প্রাকৃতিক আলোয় ভরা।",
                "used_words": ["Room"]
            },
            {
                "en": "The spacious bedroom had a comfortable king-size mattress.",
                "bn": "প্রশস্ত শোবার ঘরটিতে একটি আরামদায়ক কিং-সাইজ তোশক ছিল।",
                "used_words": ["Bedroom"]
            },
            {
                "en": "Everything in the apartment was arranged very well.",
                "bn": "অ্যাপার্টমেন্টের সবকিছু খুব সুন্দরভাবে ও সঠিকভাবে সাজানো ছিল।",
                "used_words": ["Well"]
            },
            {
                "en": "\"Our long journey is finally over, so let us rest.\"",
                "bn": "\"আমাদের দীর্ঘ ভ্রমণ অবশেষে শেষ হলো, তাই চলো বিশ্রাম নিই।\"",
                "used_words": ["Over"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "শোবার ঘরটি বেশ বড়।",
                "expected_en": "The bedroom is quite big.",
                "accepted_variants": ["The bedroom is very large.", "The bedroom is spacious."],
                "required_keywords": ["bedroom"],
                "word_tiles": make_word_tiles("The bedroom is quite big.")
            },
            {
                "prompt_bn": "মিটিং শেষ হয়েছে।",
                "expected_en": "The meeting is over.",
                "accepted_variants": ["The meeting is finished."],
                "required_keywords": ["meeting", "over"],
                "word_tiles": make_word_tiles("The meeting is over.")
            },
            {
                "prompt_bn": "তুমি কাজটি ভালোভাবেই করেছো।",
                "expected_en": "You did the work very well.",
                "accepted_variants": ["You did it well."],
                "required_keywords": ["well"],
                "word_tiles": make_word_tiles("You did the work very well.")
            }
        ]
    },
    {
        "unit_id": "u015",
        "batch_index": 3,
        "episode_title_en": "Settling In",
        "episode_title_bn": "গুছিয়ে নেওয়া",
        "target_words": ["Home", "House", "Key", "Lock", "Soap"],
        "story_lines": [
            {
                "en": "\"This cozy house feels like a warm home already,\" Tanvir remarked.",
                "bn": "\"এই আরামদায়ক বাড়িটি এখনই একটি উষ্ণ গৃহের মতো মনে হচ্ছে,\" তানভীর মন্তব্য করল।",
                "used_words": ["House", "Home"]
            },
            {
                "en": "He placed the shiny brass key safely onto the bedside table.",
                "bn": "সে চকচকে পিতলের চাবিটি সাবধানে বেডসাইড টেবিলের উপর রাখল।",
                "used_words": ["Key"]
            },
            {
                "en": "\"Do not forget to lock the balcony door before sleeping.\"",
                "bn": "\"ঘুমানোর আগে বারান্দার দরজায় তালা দিতে ভুলে যেও না।\"",
                "used_words": ["Lock"]
            },
            {
                "en": "In the washroom, fresh lavender soap was provided in a ceramic dish.",
                "bn": "ওয়াশরুমে একটি সিরামিক পাত্রে তাজা ল্যাভেন্ডার সাবান রাখা ছিল।",
                "used_words": ["Soap"]
            },
            {
                "en": "After washing his hands, he felt completely refreshed and ready.",
                "bn": "হাত ধোয়ার পর সে নিজেকে সম্পূর্ণ সতেজ ও প্রস্তুত বোধ করল।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমার রুমের চাবি কোথায়?",
                "expected_en": "Where is my room key?",
                "accepted_variants": ["Where is the room key?"],
                "required_keywords": ["where", "key"],
                "word_tiles": make_word_tiles("Where is my room key?")
            },
            {
                "prompt_bn": "সাবান দিয়ে তোমার হাত ধোও।",
                "expected_en": "Wash your hands with soap.",
                "accepted_variants": ["Wash your hands using soap."],
                "required_keywords": ["wash", "hands", "soap"],
                "word_tiles": make_word_tiles("Wash your hands with soap.")
            },
            {
                "prompt_bn": "আমি বাড়ি যেতে চাই।",
                "expected_en": "I want to go home.",
                "accepted_variants": ["I want to return home."],
                "required_keywords": ["want", "home"],
                "word_tiles": make_word_tiles("I want to go home.")
            }
        ]
    },

    # =========================================================================
    # UNIT 16: House & Objects
    # =========================================================================
    {
        "unit_id": "u016",
        "batch_index": 0,
        "episode_title_en": "Packing for the Trip",
        "episode_title_bn": "ভ্রমণের প্রস্তুতি",
        "target_words": ["Towel", "Bag", "Bed", "Book", "Bus"],
        "story_lines": [
            {
                "en": "Sohan packed a clean towel into his leather travel bag.",
                "bn": "সোহান তার চামড়ার ভ্রমণ ব্যাগে একটি পরিষ্কার তোয়ালে ভরে নিল।",
                "used_words": ["Towel", "Bag"]
            },
            {
                "en": "He smoothed the bed sheets neatly before leaving the room.",
                "bn": "রুম ছাড়ার আগে সে বিছানার চাদর পরিপাটি করে টেনে দিল।",
                "used_words": ["Bed"]
            },
            {
                "en": "He picked up an interesting book to read during the trip.",
                "bn": "ভ্রমণে পড়ার জন্য সে একটি চমৎকার বই হাতে নিল।",
                "used_words": ["Book"]
            },
            {
                "en": "\"Our morning bus will depart from the terminal in thirty minutes.\"",
                "bn": "\"আমাদের সকালের বাস ত্রিশ মিনিটের মধ্যে টার্মিনাল থেকে ছাড়বে।\"",
                "used_words": ["Bus"]
            },
            {
                "en": "He hurried outside so he would not miss his scheduled departure.",
                "bn": "সে দ্রুত বাইরে চলে এল যাতে সময়মতো রওনা দিতে পারে।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমাকে একটা শুকনো তোয়ালে দাও।",
                "expected_en": "Give me a dry towel.",
                "accepted_variants": ["Please give me a dry towel."],
                "required_keywords": ["give", "towel"],
                "word_tiles": make_word_tiles("Give me a dry towel.")
            },
            {
                "prompt_bn": "বাসটি কখন ছাড়বে?",
                "expected_en": "When will the bus leave?",
                "accepted_variants": ["When does the bus depart?"],
                "required_keywords": ["when", "bus", "leave"],
                "word_tiles": make_word_tiles("When will the bus leave?")
            },
            {
                "prompt_bn": "বিছানার ওপর বইটি রাখো।",
                "expected_en": "Put the book on the bed.",
                "accepted_variants": ["Place the book on the bed."],
                "required_keywords": ["book", "bed"],
                "word_tiles": make_word_tiles("Put the book on the bed.")
            }
        ]
    },
    {
        "unit_id": "u016",
        "batch_index": 1,
        "episode_title_en": "Living Room Pets",
        "episode_title_bn": "বসার ঘরের পোষা প্রাণী",
        "target_words": ["Car", "Cat", "Dog", "Floor", "Pen"],
        "story_lines": [
            {
                "en": "A black car pulled up quietly outside the open driveway.",
                "bn": "খোলা ড্রাইভওয়ের বাইরে নিঃশব্দে একটি কালো গাড়ি থামল।",
                "used_words": ["Car"]
            },
            {
                "en": "Inside the parlor, a playful cat chased a rubber ball.",
                "bn": "ড্রয়িংরুমের ভেতর একটি চঞ্চল বিড়াল একটি রবারের বলের পেছনে ছুটছিল।",
                "used_words": ["Cat"]
            },
            {
                "en": "The faithful brown dog barked softly to greet the guests.",
                "bn": "বিশ্বস্ত বাদামি কুকুরটি অতিথিদের শুভেচ্ছা জানিয়ে মৃদু ঘেউ ঘেউ করল।",
                "used_words": ["Dog"]
            },
            {
                "en": "A blue pen rolled under the wooden cabinet on the polished floor.",
                "bn": "চকচকে মেঝের ওপর একটি নীল কলম গড়িয়ে কাঠের ক্যাবিনেটের নিচে চলে গেল।",
                "used_words": ["Pen", "Floor"]
            },
            {
                "en": "Everyone smiled at the lively animals running around happily.",
                "bn": "আনন্দে ছুটোছুটি করা প্রাণীদের দেখে সবাই হেসে ফেলল।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "বিড়ালটি মেঝের ওপর ঘুমাচ্ছে।",
                "expected_en": "The cat is sleeping on the floor.",
                "accepted_variants": ["A cat is sleeping on the floor."],
                "required_keywords": ["cat", "sleeping", "floor"],
                "word_tiles": make_word_tiles("The cat is sleeping on the floor.")
            },
            {
                "prompt_bn": "কুকুরটি গাড়ি দেখে ঘেউ ঘেউ করল।",
                "expected_en": "The dog barked at the car.",
                "accepted_variants": ["The dog barked seeing the car."],
                "required_keywords": ["dog", "car"],
                "word_tiles": make_word_tiles("The dog barked at the car.")
            },
            {
                "prompt_bn": "আমার একটি লেখার কলম দরকার।",
                "expected_en": "I need a writing pen.",
                "accepted_variants": ["I need a pen to write."],
                "required_keywords": ["need", "pen"],
                "word_tiles": make_word_tiles("I need a writing pen.")
            }
        ]
    },
    {
        "unit_id": "u016",
        "batch_index": 2,
        "episode_title_en": "Evening on the Roof",
        "episode_title_bn": "ছাদে কাটানো সন্ধ্যা",
        "target_words": ["Phone", "Roof", "Star", "Sun", "Mind"],
        "story_lines": [
            {
                "en": "As evening approached, the golden sun sank slowly behind the hills.",
                "bn": "সন্ধ্যা ঘনিয়ে আসতেই সোনালি সূর্য ধীরে ধীরে পাহাড়ের পেছনে ডুবে গেল।",
                "used_words": ["Sun"]
            },
            {
                "en": "Rumi stepped onto the open roof to enjoy the cool breeze.",
                "bn": "রুমি ঠান্ডা বাতাস উপভোগ করতে খোলা ছাদে উঠে এলো।",
                "used_words": ["Roof"]
            },
            {
                "en": "The first bright star appeared in the darkening twilight sky.",
                "bn": "অন্ধকার হতে থাকা গোধূলির আকাশে প্রথম উজ্জ্বল তারাটি ফুটে উঠল।",
                "used_words": ["Star"]
            },
            {
                "en": "He put his mobile phone on silent mode to clear his busy mind.",
                "bn": "ব্যস্ত মনকে শান্ত করতে সে তার মোবাইল ফোনটি সাইলেন্ট মোডে রাখল।",
                "used_words": ["Phone", "Mind"]
            },
            {
                "en": "The peaceful night sky brought him total calm and relief.",
                "bn": "শান্ত রাতের আকাশ তার মনে পুরোপুরি স্বস্তি এনে দিল।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "সূর্য পশ্চিমে অস্ত যায়।",
                "expected_en": "The sun sets in the west.",
                "accepted_variants": ["The sun goes down in the west."],
                "required_keywords": ["sun", "west"],
                "word_tiles": make_word_tiles("The sun sets in the west.")
            },
            {
                "prompt_bn": "আমার ফোনটি সাইলেন্ট করা আছে।",
                "expected_en": "My phone is on silent.",
                "accepted_variants": ["My phone is muted."],
                "required_keywords": ["phone", "silent"],
                "word_tiles": make_word_tiles("My phone is on silent.")
            },
            {
                "prompt_bn": "তুমি কি কিছু মনে করবে?",
                "expected_en": "Do you mind?",
                "accepted_variants": ["Would you mind?"],
                "required_keywords": ["mind"],
                "word_tiles": make_word_tiles("Do you mind?")
            }
        ]
    },
    {
        "unit_id": "u016",
        "batch_index": 3,
        "episode_title_en": "By the Village Pond",
        "episode_title_bn": "গ্রামের পুকুরপাড়ে",
        "target_words": ["Pond", "Because", "Call", "Chair", "Found"],
        "story_lines": [
            {
                "en": "A grandfather sat comfortably on a wooden chair beside the pond.",
                "bn": "পুকুরের পাশে একজন দাদা কাঠের চেয়ারে আরাম করে বসেছিলেন।",
                "used_words": ["Chair", "Pond"]
            },
            {
                "en": "He smiled because the afternoon weather was pleasantly cool.",
                "bn": "তিনি হাসলেন কারণ বিকেলের আবহাওয়া ছিল চমৎকার ঠান্ডা।",
                "used_words": ["Because"]
            },
            {
                "en": "Suddenly, he received an urgent call from his grandson.",
                "bn": "হঠাৎ তিনি তার নাতির কাছ থেকে একটি জরুরি ফোন কল পেলেন।",
                "used_words": ["Call"]
            },
            {
                "en": "The boy shouted that he found his lost eyeglasses near the veranda.",
                "bn": "ছেলেটি চিৎকার করে বলল সে বারান্দার কাছে তার হারিয়ে যাওয়া চশমা খুঁজে পেয়েছে।",
                "used_words": ["Found"]
            },
            {
                "en": "The old man laughed with great joy at the good news.",
                "bn": "ভালো খবরটি শুনে বৃদ্ধ আনন্দ সহকারে হেসে উঠলেন।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি একটি আরামদায়ক চেয়ারে বসেছিলাম।",
                "expected_en": "I sat on a comfortable chair.",
                "accepted_variants": ["I was sitting on a chair."],
                "required_keywords": ["sat", "chair"],
                "word_tiles": make_word_tiles("I sat on a comfortable chair.")
            },
            {
                "prompt_bn": "আমি আমার চাবি খুঁজে পেয়েছি।",
                "expected_en": "I found my key.",
                "accepted_variants": ["I have found my keys."],
                "required_keywords": ["found", "key"],
                "word_tiles": make_word_tiles("I found my key.")
            },
            {
                "prompt_bn": "আমাকে পরে ফোন করো।",
                "expected_en": "Call me later.",
                "accepted_variants": ["Give me a call later."],
                "required_keywords": ["call", "later"],
                "word_tiles": make_word_tiles("Call me later.")
            }
        ]
    },

    # =========================================================================
    # UNIT 17: Leadership & Influence
    # =========================================================================
    {
        "unit_id": "u017",
        "batch_index": 0,
        "episode_title_en": "Resolving a Disagreement",
        "episode_title_bn": "ভুল বোঝাবুঝি মেটানো",
        "target_words": ["Friends", "One at a time", "Read", "Said", "Sorry"],
        "story_lines": [
            {
                "en": "Three close friends gathered around the small study table.",
                "bn": "তিনজন ঘনিষ্ঠ বন্ধু পড়ার ছোট টেবিলের চারপাশে জড়ো হলো।",
                "used_words": ["Friends"]
            },
            {
                "en": "\"Please speak one at a time so everyone can listen,\" Nabil said.",
                "bn": "\"দয়া করে একবারে একজন করে বলো যাতে সবাই শুনতে পায়,\" নাবিল বলল।",
                "used_words": ["One at a time", "Said"]
            },
            {
                "en": "\"I am truly sorry for arriving late today,\" Fahim admitted.",
                "bn": "\"আজ দেরি করে আসার জন্য আমি সত্যিই দুঃখিত,\" ফাহিম স্বীকার করল।",
                "used_words": ["Sorry"]
            },
            {
                "en": "Nabil read the meeting guidelines aloud from his notebook.",
                "bn": "নাবিল তার খাতা থেকে সভার নির্দেশিকাগুলো উচ্চস্বরে পড়ে শোনাল।",
                "used_words": ["Read"]
            },
            {
                "en": "With honest words, their mutual tension disappeared completely.",
                "bn": "আন্তরিক কথার মাধ্যমে তাদের পারস্পরিক ভুল বোঝাবুঝি পুরোপুরি দূর হয়ে গেল।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "দেরি করার জন্য আমি দুঃখিত।",
                "expected_en": "I am sorry for being late.",
                "accepted_variants": ["Sorry for being late."],
                "required_keywords": ["sorry", "late"],
                "word_tiles": make_word_tiles("I am sorry for being late.")
            },
            {
                "prompt_bn": "একবারে একজন করে রুমে আসুন।",
                "expected_en": "Come into the room one at a time.",
                "accepted_variants": ["Please enter one at a time."],
                "required_keywords": ["one", "time"],
                "word_tiles": make_word_tiles("Come into the room one at a time.")
            },
            {
                "prompt_bn": "প্রতিদিন একটি করে বই পড়ো।",
                "expected_en": "Read a book every day.",
                "accepted_variants": ["Read one book every day."],
                "required_keywords": ["read", "book"],
                "word_tiles": make_word_tiles("Read a book every day.")
            }
        ]
    },
    {
        "unit_id": "u017",
        "batch_index": 1,
        "episode_title_en": "Starting a New Project",
        "episode_title_bn": "নতুন প্রকল্প শুরু",
        "target_words": ["Start over", "Start small", "Team", "Tell me a story", "Together"],
        "story_lines": [
            {
                "en": "Our creative team gathered in the workshop this morning.",
                "bn": "আমাদের সৃজনশীল দলটি আজ সকালে কর্মশালায় সমবেত হলো।",
                "used_words": ["Team"]
            },
            {
                "en": "\"We should start small with a simple prototype first,\" the mentor advised.",
                "bn": "\"আমাদের প্রথমে একটি সাধারণ মডেল দিয়ে ছোট থেকে শুরু করা উচিত,\" পরামর্শদাতা বললেন।",
                "used_words": ["Start small"]
            },
            {
                "en": "\"If the initial draft fails, we can simply start over without worry.\"",
                "bn": "\"প্রথম খসড়াটি ব্যর্থ হলে আমরা কোনো চিন্তা ছাড়াই নতুন করে শুরু করতে পারব।\"",
                "used_words": ["Start over"]
            },
            {
                "en": "\"Tell me a story about how your idea came to life,\" she asked.",
                "bn": "\"আমাকে একটা গল্প বলো কীভাবে তোমার ধারণাটি জন্ম নিয়েছিল,\" তিনি জানতে চাইলেন।",
                "used_words": ["Tell me a story"]
            },
            {
                "en": "Working together, the members felt confident and inspired.",
                "bn": "একসাথে কাজ করে সদস্যরা আত্মবিশ্বাসী ও অনুপ্রাণিত বোধ করল।",
                "used_words": ["Together"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "চলো একসাথে কাজ শুরু করি।",
                "expected_en": "Let us work together.",
                "accepted_variants": ["Let's work together."],
                "required_keywords": ["work", "together"],
                "word_tiles": make_word_tiles("Let us work together.")
            },
            {
                "prompt_bn": "আমাদের দল খুব শক্তিশালী।",
                "expected_en": "Our team is very strong.",
                "accepted_variants": ["Our team is strong."],
                "required_keywords": ["our", "team"],
                "word_tiles": make_word_tiles("Our team is very strong.")
            },
            {
                "prompt_bn": "ভয় পেয়ো না, ছোট থেকে শুরু করো।",
                "expected_en": "Do not fear, start small.",
                "accepted_variants": ["Don't worry, start small."],
                "required_keywords": ["start", "small"],
                "word_tiles": make_word_tiles("Do not fear, start small.")
            }
        ]
    },
    {
        "unit_id": "u017",
        "batch_index": 2,
        "episode_title_en": "Listening Patiently",
        "episode_title_bn": "ধৈর্য ধরে শোনা",
        "target_words": ["Wait", "Happy", "Mean well", "Question", "Story"],
        "story_lines": [
            {
                "en": "\"Please wait here for five minutes,\" the project lead requested.",
                "bn": "\"দয়া করে এখানে পাঁচ মিনিট অপেক্ষা করুন,\" প্রকল্প প্রধান অনুরোধ করলেন।",
                "used_words": ["Wait"]
            },
            {
                "en": "A young intern asked a thoughtful question about the workflow.",
                "bn": "একজন তরুণ ইন্টার্ন কাজের ধারা সম্পর্কে একটি চিন্তাশীল প্রশ্ন করল।",
                "used_words": ["Question"]
            },
            {
                "en": "The manager shared an inspiring story from his early career.",
                "bn": "ম্যানেজার তার শুরুর দিকের ক্যারিয়ার থেকে একটি অনুপ্রেরণামূলক গল্প শোনালেন।",
                "used_words": ["Story"]
            },
            {
                "en": "\"I know our senior critics mean well with their honest advice.\"",
                "bn": "\"আমি জানি আমাদের অভিজ্ঞ সমালোচকরা আন্তরিকভাবে ভালো চান তাদের সৎ উপদেশের মাধ্যমে।\"",
                "used_words": ["Mean well"]
            },
            {
                "en": "The whole office looked happy after the productive discussion.",
                "bn": "ফলপ্রসূ আলোচনার পর পুরো অফিসের সবাইকে খুব সুখী দেখাল।",
                "used_words": ["Happy"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমার একটি গুরুত্বপূর্ণ প্রশ্ন আছে।",
                "expected_en": "I have an important question.",
                "accepted_variants": ["I have a question."],
                "required_keywords": ["have", "question"],
                "word_tiles": make_word_tiles("I have an important question.")
            },
            {
                "prompt_bn": "এখানে কিছুক্ষণ অপেক্ষা করুন।",
                "expected_en": "Wait here for a while.",
                "accepted_variants": ["Please wait here for some time."],
                "required_keywords": ["wait", "here"],
                "word_tiles": make_word_tiles("Wait here for a while.")
            },
            {
                "prompt_bn": "আমরা সবাই খুব সুখী।",
                "expected_en": "We are all very happy.",
                "accepted_variants": ["We are happy."],
                "required_keywords": ["we", "happy"],
                "word_tiles": make_word_tiles("We are all very happy.")
            }
        ]
    },
    {
        "unit_id": "u017",
        "batch_index": 3,
        "episode_title_en": "Preparing for Departure",
        "episode_title_bn": "যাত্রার প্রস্তুতি",
        "target_words": ["Take off", "Buy", "Report", "Look", "Future"],
        "story_lines": [
            {
                "en": "\"Our morning flight will take off at ten sharp,\" the supervisor said.",
                "bn": "\"আমাদের সকালের ফ্লাইট ঠিক দশটায় উড্ডয়ন করবে বা আকাশে উড়বে,\" সুপারভাইজার বললেন।",
                "used_words": ["Take off"]
            },
            {
                "en": "\"Did you submit the quarterly sales report to the director?\"",
                "bn": "\"তুমি কি পরিচালকের কাছে ত্রৈমাসিক বিক্রির প্রতিবেদন বা রিপোর্ট জমা দিয়েছো?\"",
                "used_words": ["Report"]
            },
            {
                "en": "\"I will buy some fresh fruit and bottled water for the trip.\"",
                "bn": "\"ভ্রমণের জন্য আমি কিছু তাজা ফল এবং বোতলজাত পানি কিনে নেব।\"",
                "used_words": ["Buy"]
            },
            {
                "en": "Everyone admired his sharp, professional look in his new suit.",
                "bn": "নতুন স্যুটে তার স্মার্ট এবং পেশাদার চেহারা বা লুকের সবাই প্রশংসা করল।",
                "used_words": ["Look"]
            },
            {
                "en": "\"With this contract signed, our company has a bright future ahead.\"",
                "bn": "\"এই চুক্তি সই হওয়ার মাধ্যমে আমাদের কোম্পানির সামনে একটি উজ্জ্বল ভবিষ্যৎ রয়েছে।\"",
                "used_words": ["Future"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমাদের একটি উজ্জ্বল ভবিষ্যৎ আছে।",
                "expected_en": "We have a bright future.",
                "accepted_variants": ["We have a great future."],
                "required_keywords": ["bright", "future"],
                "word_tiles": make_word_tiles("We have a bright future.")
            },
            {
                "prompt_bn": "আমি একটি নতুন ল্যাপটপ কিনতে চাই।",
                "expected_en": "I want to buy a new laptop.",
                "accepted_variants": ["I need to buy a laptop."],
                "required_keywords": ["buy", "laptop"],
                "word_tiles": make_word_tiles("I want to buy a new laptop.")
            },
            {
                "prompt_bn": "বিমানটি কখন আকাশে উড়বে?",
                "expected_en": "When will the plane take off?",
                "accepted_variants": ["When does the plane take off?"],
                "required_keywords": ["take", "off"],
                "word_tiles": make_word_tiles("When will the plane take off?")
            }
        ]
    },

    # =========================================================================
    # UNIT 18: Numbers & Quantities
    # =========================================================================
    {
        "unit_id": "u018",
        "batch_index": 0,
        "episode_title_en": "Parting Notes",
        "episode_title_bn": "বিদায় বেলার চিঠি",
        "target_words": ["Friend", "Goodbye", "Moon", "Number", "Paper"],
        "story_lines": [
            {
                "en": "My dear friend wrote a short note on a blank sheet of paper.",
                "bn": "আমার প্রিয় বন্ধু কাগজের একটি সাদা পাতায় একটি ছোট নোট লিখল।",
                "used_words": ["Friend", "Paper"]
            },
            {
                "en": "He scribbled his new telephone number clearly at the bottom.",
                "bn": "সে নিচের দিকে তার নতুন টেলিফোন নম্বরটি পরিষ্কারভাবে লিখে দিল।",
                "used_words": ["Number"]
            },
            {
                "en": "Outside the window, a glowing silver moon shone high in the sky.",
                "bn": "জানালার বাইরে আকাশে একটি রূপালী চাঁদ উজ্জ্বলভাবে জ্বলছিল।",
                "used_words": ["Moon"]
            },
            {
                "en": "\"Goodbye for now, until we meet again next summer,\" he said.",
                "bn": "\"আপাতত বিদায়, আগামী গ্রীষ্মে আবার দেখা না হওয়া পর্যন্ত,\" সে বলল।",
                "used_words": ["Goodbye"]
            },
            {
                "en": "We shook hands warmly with smiles on our faces.",
                "bn": "আমরা হাসিমুখে উষ্ণ করমর্দন করলাম।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমাকে তোমার ফোন নম্বর দাও।",
                "expected_en": "Give me your phone number.",
                "accepted_variants": ["Give me your number."],
                "required_keywords": ["number"],
                "word_tiles": make_word_tiles("Give me your phone number.")
            },
            {
                "prompt_bn": "বিদায়, নিজের যত্ন নিও।",
                "expected_en": "Goodbye, take care of yourself.",
                "accepted_variants": ["Goodbye, take care."],
                "required_keywords": ["goodbye"],
                "word_tiles": make_word_tiles("Goodbye, take care of yourself.")
            },
            {
                "prompt_bn": "সে আমার সবচেয়ে ভালো বন্ধু।",
                "expected_en": "He is my best friend.",
                "accepted_variants": ["She is my best friend."],
                "required_keywords": ["friend"],
                "word_tiles": make_word_tiles("He is my best friend.")
            }
        ]
    },
    {
        "unit_id": "u018",
        "batch_index": 1,
        "episode_title_en": "Morning Agreement",
        "episode_title_bn": "সকালের চুক্তি",
        "target_words": ["Rise", "Deal", "Love", "Table", "Eight"],
        "story_lines": [
            {
                "en": "Farmers rise early each morning as the sun warms the fields.",
                "bn": "কৃষকেরা প্রতিদিন ভোরে ঘুম থেকে ওঠে যখন সূর্য মাঠকে উষ্ণ করে।",
                "used_words": ["Rise"]
            },
            {
                "en": "They sat around a large wooden table in the village community hall.",
                "bn": "তারা গ্রামের কমিউনিটি হলের একটি বড় কাঠের টেবিলের চারপাশে বসল।",
                "used_words": ["Table"]
            },
            {
                "en": "Exactly eight local growers were present at the morning meeting.",
                "bn": "সকালের সভায় ঠিক আটজন স্থানীয় চাষি উপস্থিত ছিলেন।",
                "used_words": ["Eight"]
            },
            {
                "en": "They finalized a fair trade deal to supply fresh vegetables directly.",
                "bn": "সরাসরি তাজা শাকসবজি সরবরাহের জন্য তারা একটি ন্যায্য চুক্তি সম্পন্ন করল।",
                "used_words": ["Deal"]
            },
            {
                "en": "Their deep love for organic farming showed in every spoken word.",
                "bn": "জৈব কৃষির প্রতি তাদের গভীর ভালোবাসা প্রতিটি কথায় প্রকাশ পেল।",
                "used_words": ["Love"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "টেবিলের ওপর আটটি আপেল আছে।",
                "expected_en": "There are eight apples on the table.",
                "accepted_variants": ["Eight apples are on the table."],
                "required_keywords": ["eight", "table"],
                "word_tiles": make_word_tiles("There are eight apples on the table.")
            },
            {
                "prompt_bn": "এটি একটি চমৎকার চুক্তি।",
                "expected_en": "This is a great deal.",
                "accepted_variants": ["That is a good deal."],
                "required_keywords": ["deal"],
                "word_tiles": make_word_tiles("This is a great deal.")
            },
            {
                "prompt_bn": "আমি আমার পরিবারকে ভালোবাসি।",
                "expected_en": "I love my family.",
                "accepted_variants": ["I love my parents."],
                "required_keywords": ["love", "family"],
                "word_tiles": make_word_tiles("I love my family.")
            }
        ]
    },
    {
        "unit_id": "u018",
        "batch_index": 2,
        "episode_title_en": "Counting the Savings",
        "episode_title_bn": "জমানো টাকা গোনা",
        "target_words": ["Eighteen", "Eighty", "Eleven", "Fifteen", "Fifty"],
        "story_lines": [
            {
                "en": "Tareq had eleven coins saved in his piggy bank.",
                "bn": "তারেকের মাটির ব্যাংকে এগারোটি মুদ্রা জমানো ছিল।",
                "used_words": ["Eleven"]
            },
            {
                "en": "He exchanged fifteen small tokens for fifty paper notes.",
                "bn": "সে পঞ্চাশটি কাগজের নোটের বিনিময়ে পনেরোটি ছোট টোকেন বদল করল।",
                "used_words": ["Fifteen", "Fifty"]
            },
            {
                "en": "His sister was eighteen years old and kept track of the ledger.",
                "bn": "তার বোনের বয়স ছিল আঠারো বছর এবং সে হিসাবের খাতা সংরক্ষণ করত।",
                "used_words": ["Eighteen"]
            },
            {
                "en": "Together, they counted eighty crisp bills in their savings box.",
                "bn": "একসাথে তারা তাদের সঞ্চয় বাক্সে আশিটি নতুন নোট গণনা করল।",
                "used_words": ["Eighty"]
            },
            {
                "en": "They felt proud of their disciplined financial habits.",
                "bn": "নিয়মিত সঞ্চয়ের অভ্যাসের জন্য তারা গর্বিত বোধ করল।",
                "used_words": []
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তার বয়স এখন আঠারো বছর।",
                "expected_en": "He is eighteen years old now.",
                "accepted_variants": ["She is eighteen years old."],
                "required_keywords": ["eighteen", "years"],
                "word_tiles": make_word_tiles("He is eighteen years old now.")
            },
            {
                "prompt_bn": "এই বইটির দাম পঞ্চাশ টাকা।",
                "expected_en": "The price of this book is fifty taka.",
                "accepted_variants": ["This book costs fifty taka."],
                "required_keywords": ["fifty", "book"],
                "word_tiles": make_word_tiles("The price of this book is fifty taka.")
            },
            {
                "prompt_bn": "ঘড়িতে এখন এগারোটা বাজে।",
                "expected_en": "It is eleven o'clock now.",
                "accepted_variants": ["The time is eleven."],
                "required_keywords": ["eleven"],
                "word_tiles": make_word_tiles("It is eleven o'clock now.")
            }
        ]
    },
    {
        "unit_id": "u018",
        "batch_index": 3,
        "episode_title_en": "Dividing the Market Share",
        "episode_title_bn": "বাজারের ভাগাভাগি",
        "target_words": ["Five", "Forty", "Four", "Fourteen", "Half"],
        "story_lines": [
            {
                "en": "There were four boxes of sweet mangoes on the kitchen counter.",
                "bn": "রান্নাঘরের কাউন্টারে মিষ্টি আমের চারটি বাক্স ছিল।",
                "used_words": ["Four"]
            },
            {
                "en": "Each large carton contained five kilograms of golden fruit.",
                "bn": "প্রতিটি বড় কার্টনে পাঁচ কেজি করে সোনালি ফল রাখা ছিল।",
                "used_words": ["Five"]
            },
            {
                "en": "The merchant sold fourteen baskets to local families this afternoon.",
                "bn": "আজ বিকেলে ব্যবসায়ী স্থানীয় পরিবারের কাছে চৌদ্দটি ঝুড়ি বিক্রি করলেন।",
                "used_words": ["Fourteen"]
            },
            {
                "en": "The total batch cost forty taka per unit after discount.",
                "bn": "ছাড়ের পর পুরো ব্যাচের দাম প্রতি ইউনিটে চল্লিশ টাকা পড়ল।",
                "used_words": ["Forty"]
            },
            {
                "en": "He generously gave half of the last carton to his neighbor.",
                "bn": "তিনি উদারভাবে শেষ কার্টনের অর্ধেক তার প্রতিবেশীকে দিয়ে দিলেন।",
                "used_words": ["Half"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমাকে অর্ধেক গ্লাস পানি দাও।",
                "expected_en": "Give me half a glass of water.",
                "accepted_variants": ["Give me half glass water."],
                "required_keywords": ["half", "water"],
                "word_tiles": make_word_tiles("Give me half a glass of water.")
            },
            {
                "prompt_bn": "আমার কাছে পাঁচটি লাল কলম আছে।",
                "expected_en": "I have five red pens.",
                "accepted_variants": ["I have five pens."],
                "required_keywords": ["five", "pens"],
                "word_tiles": make_word_tiles("I have five red pens.")
            },
            {
                "prompt_bn": "রুমটিতে চারজন মানুষ বসে আছেন।",
                "expected_en": "Four people are sitting in the room.",
                "accepted_variants": ["There are four people in the room."],
                "required_keywords": ["four", "room"],
                "word_tiles": make_word_tiles("Four people are sitting in the room.")
            }
        ]
    },

    # =========================================================================
    # UNIT 19: Numbers & Quantities
    # =========================================================================
    {
        "unit_id": "u019",
        "batch_index": 0,
        "episode_title_en": "Big Ambitions",
        "episode_title_bn": "বড় স্বপ্ন",
        "target_words": ["Hundred", "Million", "Nine", "Nineteen", "Ninety"],
        "story_lines": [
            {
                "en": "The young entrepreneur had nineteen creative ideas sketched in his diary.",
                "bn": "তরুণ উদ্যোক্তার ডায়েরিতে উনিশটি সৃজনশীল ধারণা আঁকা ছিল।",
                "used_words": ["Nineteen"]
            },
            {
                "en": "He hired nine talented programmers to build the mobile app.",
                "bn": "মোবাইল অ্যাপটি তৈরি করতে সে নয়জন প্রতিভাবান প্রোগ্রামার নিয়োগ করল।",
                "used_words": ["Nine"]
            },
            {
                "en": "In the first month, ninety local shops registered on the platform.",
                "bn": "প্রথম মাসেই নব্বইটি স্থানীয় দোকান প্ল্যাটফর্মে নিবন্ধন করল।",
                "used_words": ["Ninety"]
            },
            {
                "en": "Soon, more than one hundred positive reviews arrived daily.",
                "bn": "শীঘ্রই প্রতিদিন একশরও বেশি ইতিবাচক রিভিউ আসতে লাগল।",
                "used_words": ["Hundred"]
            },
            {
                "en": "His ambitious goal was to reach one million active users nationwide.",
                "bn": "তার বড় লক্ষ্য ছিল দেশব্যাপী দশ লাখ বা এক মিলিয়ন সক্রিয় ব্যবহারকারীর কাছে পৌঁছানো।",
                "used_words": ["Million"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "এই ঝুড়িতে একশটি কমলা আছে।",
                "expected_en": "There are one hundred oranges in this basket.",
                "accepted_variants": ["There are a hundred oranges here."],
                "required_keywords": ["hundred", "oranges"],
                "word_tiles": make_word_tiles("There are one hundred oranges in this basket.")
            },
            {
                "prompt_bn": "আমার ভাইয়ের বয়স উনিশ বছর।",
                "expected_en": "My brother is nineteen years old.",
                "accepted_variants": ["My brother is nineteen."],
                "required_keywords": ["brother", "nineteen"],
                "word_tiles": make_word_tiles("My brother is nineteen years old.")
            },
            {
                "prompt_bn": "ক্লাসে নয়জন শিক্ষার্থী উপস্থিত আছে।",
                "expected_en": "Nine students are present in the class.",
                "accepted_variants": ["There are nine students in class."],
                "required_keywords": ["nine", "students"],
                "word_tiles": make_word_tiles("Nine students are present in the class.")
            }
        ]
    },
    {
        "unit_id": "u019",
        "batch_index": 1,
        "episode_title_en": "The Counting Game",
        "episode_title_bn": "গণনার খেলা",
        "target_words": ["One", "Second", "Seven", "Seventeen", "Seventy"],
        "story_lines": [
            {
                "en": "There is only one golden trophy waiting on the stage.",
                "bn": "মঞ্চের ওপর শুধুমাত্র একটিমাত্র সোনালি ট্রফি অপেক্ষা করছে।",
                "used_words": ["One"]
            },
            {
                "en": "The runner crossed the finish line in second place with pride.",
                "bn": "দৌড়বিদ গর্বের সাথে দ্বিতীয় স্থানে ফিনিশ লাইন অতিক্রম করল।",
                "used_words": ["Second"]
            },
            {
                "en": "A team of seven athletes represented the small district.",
                "bn": "সাতজন অ্যাথলেটের একটি দল ছোট জেলাটির প্রতিনিধিত্ব করেছিল।",
                "used_words": ["Seven"]
            },
            {
                "en": "Seventeen schools took part in the annual athletics tournament.",
                "bn": "বার্ষিক অ্যাথলেটিক্স প্রতিযোগিতায় সতেরোটি স্কুল অংশ নিয়েছিল।",
                "used_words": ["Seventeen"]
            },
            {
                "en": "More than seventy cheering fans waved colorful flags from the stands.",
                "bn": "গ্যালারি থেকে সত্তরটিরও বেশি উৎসাহী সমর্থক রঙিন পতাকা নাড়ছিল।",
                "used_words": ["Seventy"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তিনি প্রতিযোগিতায় দ্বিতীয় স্থান পেয়েছেন।",
                "expected_en": "He got second place in the competition.",
                "accepted_variants": ["He came second in the contest."],
                "required_keywords": ["second", "place"],
                "word_tiles": make_word_tiles("He got second place in the competition.")
            },
            {
                "prompt_bn": "সপ্তাহে সাত দিন থাকে।",
                "expected_en": "There are seven days in a week.",
                "accepted_variants": ["A week has seven days."],
                "required_keywords": ["seven", "days", "week"],
                "word_tiles": make_word_tiles("There are seven days in a week.")
            },
            {
                "prompt_bn": "আমাকে এক কাপ চা দিন।",
                "expected_en": "Give me one cup of tea.",
                "accepted_variants": ["Give me a cup of tea."],
                "required_keywords": ["one", "cup", "tea"],
                "word_tiles": make_word_tiles("Give me one cup of tea.")
            }
        ]
    },
    {
        "unit_id": "u019",
        "batch_index": 2,
        "episode_title_en": "Inventory Count",
        "episode_title_bn": "মালামাল গণনা",
        "target_words": ["Six", "Sixteen", "Sixty", "Ten", "Third"],
        "story_lines": [
            {
                "en": "The storekeeper unpacked six cardboard crates of school notebooks.",
                "bn": "দোকানদার স্কুলের খাতার ছয়টি কার্ডবোর্ডের বাক্স খুললেন।",
                "used_words": ["Six"]
            },
            {
                "en": "Each crate contained ten wrapped bundles of stationery.",
                "bn": "প্রতিটি বাক্সে স্টেশনারির দশটি করে মোড়ানো বান্ডিল ছিল।",
                "used_words": ["Ten"]
            },
            {
                "en": "Sixteen customers lined up outside as soon as the store opened.",
                "bn": "দোকান খোলার সাথে সাথেই বাইরে ষোলোজন ক্রেতা সারিবদ্ধ হলেন।",
                "used_words": ["Sixteen"]
            },
            {
                "en": "The third person in line bought two dozen pens.",
                "bn": "লাইনের তৃতীয় ব্যক্তিটি দুই ডজন কলম কিনলেন।",
                "used_words": ["Third"]
            },
            {
                "en": "Within sixty minutes, most of the fresh stock was sold out.",
                "bn": "ষাট মিনিটের মধ্যেই বেশিরভাগ নতুন পণ্য বিক্রি হয়ে গেল।",
                "used_words": ["Sixty"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "তিনি তৃতীয় তলায় বাস করেন।",
                "expected_en": "He lives on the third floor.",
                "accepted_variants": ["She lives on the third floor."],
                "required_keywords": ["third", "floor"],
                "word_tiles": make_word_tiles("He lives on the third floor.")
            },
            {
                "prompt_bn": "এক ঘণ্টায় ষাট মিনিট থাকে।",
                "expected_en": "There are sixty minutes in an hour.",
                "accepted_variants": ["An hour has sixty minutes."],
                "required_keywords": ["sixty", "minutes"],
                "word_tiles": make_word_tiles("There are sixty minutes in an hour.")
            },
            {
                "prompt_bn": "আমার কাছে দশটি মার্বেল আছে।",
                "expected_en": "I have ten marbles.",
                "accepted_variants": ["I have ten coins."],
                "required_keywords": ["ten"],
                "word_tiles": make_word_tiles("I have ten marbles.")
            }
        ]
    },
    {
        "unit_id": "u019",
        "batch_index": 3,
        "episode_title_en": "The Final Bill",
        "episode_title_bn": "চূড়ান্ত হিসাব",
        "target_words": ["Thirteen", "Thirty", "Thousand", "Three", "Total"],
        "story_lines": [
            {
                "en": "Three accountants sat together to verify the annual budget sheet.",
                "bn": "বার্ষিক বাজেট শিট যাচাই করতে তিনজন হিসাবরক্ষক একসাথে বসলেন।",
                "used_words": ["Three"]
            },
            {
                "en": "They reviewed thirteen invoices submitted by the logistics team.",
                "bn": "তারা পরিবহন দলের জমা দেওয়া তেরোটি চালান পর্যালোচনা করলেন।",
                "used_words": ["Thirteen"]
            },
            {
                "en": "The audit took thirty hours of meticulous calculations.",
                "bn": "অডিট করতে ত্রিশ ঘণ্টার সূক্ষ্ম হিসাব-নিকাশ করতে হলো।",
                "used_words": ["Thirty"]
            },
            {
                "en": "The company saved several thousand dollars through prudent management.",
                "bn": "সতর্ক ব্যবস্থাপনার মাধ্যমে কোম্পানিটি কয়েক হাজার ডলার সাশ্রয় করল।",
                "used_words": ["Thousand"]
            },
            {
                "en": "The total surplus was praised by the executive board.",
                "bn": "মোট উদ্বৃত্ত অর্থের জন্য পরিচালনা পর্ষদ সবার প্রশংসা করল।",
                "used_words": ["Total"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "মোট কত টাকা হয়েছে?",
                "expected_en": "What is the total amount?",
                "accepted_variants": ["What is the total bill?", "How much is the total?"],
                "required_keywords": ["total"],
                "word_tiles": make_word_tiles("What is the total amount?")
            },
            {
                "prompt_bn": "তার বয়স এখন ত্রিশ বছর।",
                "expected_en": "He is thirty years old now.",
                "accepted_variants": ["She is thirty years old."],
                "required_keywords": ["thirty", "years"],
                "word_tiles": make_word_tiles("He is thirty years old now.")
            },
            {
                "prompt_bn": "সেখানে তিন হাজার মানুষ উপস্থিত ছিল।",
                "expected_en": "Three thousand people were present there.",
                "accepted_variants": ["Three thousand people were there."],
                "required_keywords": ["three", "thousand", "people"],
                "word_tiles": make_word_tiles("Three thousand people were present there.")
            }
        ]
    },

    # =========================================================================
    # UNIT 20: Prepositions & Directions
    # =========================================================================
    {
        "unit_id": "u020",
        "batch_index": 0,
        "episode_title_en": "Counting Remaining Stock",
        "episode_title_bn": "বাকি পণ্য গণনা",
        "target_words": ["Twelve", "Twenty", "Two", "Zero", "All"],
        "story_lines": [
            {
                "en": "Two clerks began counting the inventory before closing the depot.",
                "bn": "ডিপো বন্ধ করার আগে দুইজন কেরানি মালামাল গণনা শুরু করলেন।",
                "used_words": ["Two"]
            },
            {
                "en": "There were twelve ceramic bowls stacked carefully in the crate.",
                "bn": "বাক্সের মধ্যে সাবধানে বারোটি সিরামিকের বাটি সাজিয়ে রাখা ছিল।",
                "used_words": ["Twelve"]
            },
            {
                "en": "Twenty stainless steel spoons were packed in the upper drawer.",
                "bn": "কুড়ি বা বিশটি স্টেইনলেস স্টিলের চামচ ওপরের ড্রয়ারে প্যাক করা ছিল।",
                "used_words": ["Twenty"]
            },
            {
                "en": "There were zero broken plates found during the entire inspection.",
                "bn": "পুরো পরিদর্শনে শূন্য বা একটিও ভাঙা প্লেট পাওয়া যায়নি।",
                "used_words": ["Zero"]
            },
            {
                "en": "All items were neatly documented in the digital ledger.",
                "bn": "সব জিনিসপত্র ডিজিটাল রেজিস্ট্রারে পরিপাটি করে নথিভুক্ত করা হলো।",
                "used_words": ["All"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "সবাই সভায় উপস্থিত ছিল।",
                "expected_en": "All were present at the meeting.",
                "accepted_variants": ["Everyone was present at the meeting."],
                "required_keywords": ["all", "present"],
                "word_tiles": make_word_tiles("All were present at the meeting.")
            },
            {
                "prompt_bn": "বাক্সটিতে বিশটি পেন্সিল আছে।",
                "expected_en": "There are twenty pencils in the box.",
                "accepted_variants": ["Twenty pencils are in the box."],
                "required_keywords": ["twenty", "pencils"],
                "word_tiles": make_word_tiles("There are twenty pencils in the box.")
            },
            {
                "prompt_bn": "এক বছরে বারো মাস হয়।",
                "expected_en": "There are twelve months in a year.",
                "accepted_variants": ["A year has twelve months."],
                "required_keywords": ["twelve", "months"],
                "word_tiles": make_word_tiles("There are twelve months in a year.")
            }
        ]
    },
    {
        "unit_id": "u020",
        "batch_index": 1,
        "episode_title_en": "Early Morning Routine",
        "episode_title_bn": "ভোরের রুটিন",
        "target_words": ["Both", "Few", "Many", "Much", "Get up"],
        "story_lines": [
            {
                "en": "I get up early at dawn to listen to the birds sing.",
                "bn": "পাখিদের গান শোনার জন্য আমি ভোরে বিছানা ছেড়ে উঠি।",
                "used_words": ["Get up"]
            },
            {
                "en": "Both my brother and I enjoy walking in the garden.",
                "bn": "আমার ভাই এবং আমি উভয়ই বাগানে হাঁটতে পছন্দ করি।",
                "used_words": ["Both"]
            },
            {
                "en": "A few morning joggers were already stretching by the lake.",
                "bn": "কয়েকজন সকালের দৌড়বিদ ইতিমধ্যে হ্রদের পাশে গা গরম করছিলেন।",
                "used_words": ["Few"]
            },
            {
                "en": "Many colorful butterflies fluttered around the flowering bushes.",
                "bn": "অনেক রঙিন প্রজাপতি ফুলের ঝোপের চারপাশে উড়ে বেড়াচ্ছিল।",
                "used_words": ["Many"]
            },
            {
                "en": "Without much effort, the morning breeze refreshed our spirits.",
                "bn": "বেশি কোনো চেষ্টা ছাড়াই সকালের বাতাস আমাদের মনকে সতেজ করে তুলল।",
                "used_words": ["Much"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি প্রতিদিন ভোরে ঘুম থেকে উঠি।",
                "expected_en": "I get up early every day.",
                "accepted_variants": ["I wake up early every day."],
                "required_keywords": ["get", "up", "early"],
                "word_tiles": make_word_tiles("I get up early every day.")
            },
            {
                "prompt_bn": "আমরা উভয়ই ফুটবল ভালোবাসি।",
                "expected_en": "Both of us love football.",
                "accepted_variants": ["We both love football."],
                "required_keywords": ["both", "football"],
                "word_tiles": make_word_tiles("Both of us love football.")
            },
            {
                "prompt_bn": "সেখানে অনেক মানুষ ছিল।",
                "expected_en": "There were many people there.",
                "accepted_variants": ["Many people were present."],
                "required_keywords": ["many", "people"],
                "word_tiles": make_word_tiles("There were many people there.")
            }
        ]
    },
    {
        "unit_id": "u020",
        "batch_index": 2,
        "episode_title_en": "Leaving the House",
        "episode_title_bn": "ঘর থেকে বের হওয়া",
        "target_words": ["Put on", "Turn off", "Turn on", "Thought", "At"],
        "story_lines": [
            {
                "en": "Kamal woke up at seven in the morning.",
                "bn": "কামাল সকাল সাতটায় ঘুম থেকে উঠল।",
                "used_words": ["At"]
            },
            {
                "en": "He put on his warm wool sweater against the chilly wind.",
                "bn": "ঠান্ডা বাতাসের হাত থেকে বাঁচতে সে তার গরম উলের সোয়েটার পরিধান করল।",
                "used_words": ["Put on"]
            },
            {
                "en": "He decided to turn on the kitchen lamp to prepare his tea.",
                "bn": "চা বানানোর জন্য সে রান্নাঘরের বাতিটি চালু করার সিদ্ধান্ত নিল।",
                "used_words": ["Turn on"]
            },
            {
                "en": "Before stepping out, he made sure to turn off all electrical heaters.",
                "bn": "বাইরে পা রাখার আগে সে নিশ্চিত করল যাতে সব হিটার বন্ধ করা হয়।",
                "used_words": ["Turn off"]
            },
            {
                "en": "A sudden pleasant thought brought a wide smile to his face.",
                "bn": "একটি হঠাৎ সুন্দর চিন্তা তার মুখে এক চিলতে হাসি ফুটিয়ে তুলল।",
                "used_words": ["Thought"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "বাইরে যাওয়ার আগে জ্যাকেটটি গায়ে দাও।",
                "expected_en": "Put on your jacket before going out.",
                "accepted_variants": ["Put on the jacket before going outside."],
                "required_keywords": ["put", "on", "jacket"],
                "word_tiles": make_word_tiles("Put on your jacket before going out.")
            },
            {
                "prompt_bn": "দয়া করে লাইটটি বন্ধ করুন।",
                "expected_en": "Please turn off the light.",
                "accepted_variants": ["Turn off the light, please."],
                "required_keywords": ["turn", "off", "light"],
                "word_tiles": make_word_tiles("Please turn off the light.")
            },
            {
                "prompt_bn": "ফ্যানটি চালু করো।",
                "expected_en": "Turn on the fan.",
                "accepted_variants": ["Please turn on the fan."],
                "required_keywords": ["turn", "on", "fan"],
                "word_tiles": make_word_tiles("Turn on the fan.")
            }
        ]
    },
    {
        "unit_id": "u020",
        "batch_index": 3,
        "episode_title_en": "Finding the Route",
        "episode_title_bn": "সঠিক পথ খোঁজা",
        "target_words": ["Between", "Down", "Far", "In", "Left"],
        "story_lines": [
            {
                "en": "The travelers walked down the scenic stone stairway.",
                "bn": "ভ্রমণকারীরা মনোরম পাথুরে সিঁড়ি বেয়ে নিচে নামল।",
                "used_words": ["Down"]
            },
            {
                "en": "The destination was situated in a quiet valley.",
                "bn": "গন্তব্যটি একটি শান্ত উপত্যকার মধ্যে অবস্থিত ছিল।",
                "used_words": ["In"]
            },
            {
                "en": "The hotel stood nestled between two pine-covered hills.",
                "bn": "হোটেলটি পাইন বনে ঢাকা দুটি পাহাড়ের মাঝে অবস্থিত ছিল।",
                "used_words": ["Between"]
            },
            {
                "en": "\"Take a sharp left turn at the wooden signpost,\" the guide directed.",
                "bn": "\"কাঠের দিকনির্দেশক চিহ্নে এসে বাম দিকে ঘুরুন,\" গাইড নির্দেশ দিলেন।",
                "used_words": ["Left"]
            },
            {
                "en": "\"Do not worry, the cottage is not far from here.\"",
                "bn": "\"চিন্তা করবেন না, কুটিরটি এখান থেকে খুব বেশি দূরে নয়।\"",
                "used_words": ["Far"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "বাসস্টপ এখান থেকে দূরে নয়।",
                "expected_en": "The bus stop is not far from here.",
                "accepted_variants": ["The bus stand is not far."],
                "required_keywords": ["not", "far", "here"],
                "word_tiles": make_word_tiles("The bus stop is not far from here.")
            },
            {
                "prompt_bn": "পরবর্তী মোড়ে বাঁয়ে ঘুরুন।",
                "expected_en": "Turn left at the next corner.",
                "accepted_variants": ["Take a left at the next turning."],
                "required_keywords": ["left", "turn"],
                "word_tiles": make_word_tiles("Turn left at the next corner.")
            },
            {
                "prompt_bn": "সে দুই বন্ধুর মাঝে বসল।",
                "expected_en": "He sat between two friends.",
                "accepted_variants": ["She sat between two friends."],
                "required_keywords": ["between", "friends"],
                "word_tiles": make_word_tiles("He sat between two friends.")
            }
        ]
    },

    # =========================================================================
    # UNIT 21: Pronouns & Grammar
    # =========================================================================
    {
        "unit_id": "u021",
        "batch_index": 0,
        "episode_title_en": "Searching for the Missing Pen",
        "episode_title_bn": "কলম খোঁজা",
        "target_words": ["Near", "On", "Under", "Up", "Am"],
        "story_lines": [
            {
                "en": "\"I am looking for my silver fountain pen,\" Asif said.",
                "bn": "\"আমি আমার রূপালী ফাউন্টেন কলমটি খুঁজছি,\" আসিফ বলল।",
                "used_words": ["Am"]
            },
            {
                "en": "He checked on the polished study desk first.",
                "bn": "সে প্রথমে চকচকে পড়ার টেবিলের উপরে খুঁজল।",
                "used_words": ["On"]
            },
            {
                "en": "He looked under the heavy leather armchair next.",
                "bn": "এরপর সে ভারী চামড়ার আরামকেদারার নিচে দেখল।",
                "used_words": ["Under"]
            },
            {
                "en": "He searched near the tall window overlooking the garden.",
                "bn": "সে বাগান দেখা যায় এমন উঁচু জানালার কাছে খুঁজল।",
                "used_words": ["Near"]
            },
            {
                "en": "Finally, he reached up to the top bookshelf and retrieved it safely.",
                "bn": "অবশেষে সে উপরের বুকশেলফে হাত বাড়িয়ে কলমটি নিরাপদে বের করে আনল।",
                "used_words": ["Up"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি একজন ছাত্র।",
                "expected_en": "I am a student.",
                "accepted_variants": ["I'm a student."],
                "required_keywords": ["am", "student"],
                "word_tiles": make_word_tiles("I am a student.")
            },
            {
                "prompt_bn": "বিড়ালটি খাটের নিচে আছে।",
                "expected_en": "The cat is under the bed.",
                "accepted_variants": ["A cat is under the bed."],
                "required_keywords": ["cat", "under", "bed"],
                "word_tiles": make_word_tiles("The cat is under the bed.")
            },
            {
                "prompt_bn": "বইটি টেবিলের উপরে রাখো।",
                "expected_en": "Put the book on the table.",
                "accepted_variants": ["Place the book on the table."],
                "required_keywords": ["book", "on", "table"],
                "word_tiles": make_word_tiles("Put the book on the table.")
            }
        ]
    },
    {
        "unit_id": "u021",
        "batch_index": 1,
        "episode_title_en": "Discussing Abilities",
        "episode_title_bn": "সক্ষমতা নিয়ে কথা বলা",
        "target_words": ["Are", "Be", "Can", "Could", "Did"],
        "story_lines": [
            {
                "en": "\"You are very good at learning new languages,\" the teacher observed.",
                "bn": "\"আপনি নতুন ভাষা শেখায় বেশ দক্ষ,\" শিক্ষক মন্তব্য করলেন।",
                "used_words": ["Are"]
            },
            {
                "en": "\"Try to be patient with your daily grammar practice.\"",
                "bn": "\"আপনার প্রতিদিনের ব্যাকরণ অনুশীলনে ধৈর্যশীল হতে বা থাকতে চেষ্টা করুন।\"",
                "used_words": ["Be"]
            },
            {
                "en": "\"I can speak simple conversational English already.\"",
                "bn": "\"আমি ইতিমধ্যে সহজ কথ্য ইংরেজি বলতে পারি।\"",
                "used_words": ["Can"]
            },
            {
                "en": "\"Earlier this year, I could barely pronounce basic phrases.\"",
                "bn": "\"এই বছরের শুরুতে আমি সাধারণ বাক্যগুলোও ঠিকমতো উচ্চারণ করতে পারতাম না।\"",
                "used_words": ["Could"]
            },
            {
                "en": "\"You did an outstanding job completing today's assignment.\"",
                "bn": "\"আজকের বাড়ির কাজ সম্পন্ন করে তুমি চমৎকার কাজ করেছো।\"",
                "used_words": ["Did"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আপনি কি আমাকে সাহায্য করতে পারেন?",
                "expected_en": "Can you help me?",
                "accepted_variants": ["Could you help me?"],
                "required_keywords": ["can", "help", "me"],
                "word_tiles": make_word_tiles("Can you help me?")
            },
            {
                "prompt_bn": "ধৈর্যশীল হও।",
                "expected_en": "Be patient.",
                "accepted_variants": ["Please be patient."],
                "required_keywords": ["be", "patient"],
                "word_tiles": make_word_tiles("Be patient.")
            },
            {
                "prompt_bn": "তুমি কি গতকাল কাজটি করেছিলে?",
                "expected_en": "Did you do the work yesterday?",
                "accepted_variants": ["Did you finish the work yesterday?"],
                "required_keywords": ["did", "work"],
                "word_tiles": make_word_tiles("Did you do the work yesterday?")
            }
        ]
    },
    {
        "unit_id": "u021",
        "batch_index": 2,
        "episode_title_en": "Sharing Responsibilities",
        "episode_title_bn": "দায়িত্ব ভাগ করে নেওয়া",
        "target_words": ["Do", "Does", "Had", "Has", "Have"],
        "story_lines": [
            {
                "en": "\"I have several household chores to complete today,\" Salma said.",
                "bn": "\"আজ আমার ঘরের বেশ কিছু কাজ করার আছে,\" সালমা বলল।",
                "used_words": ["Have"]
            },
            {
                "en": "Her younger brother has soccer practice at four in the afternoon.",
                "bn": "তার ছোট ভাইয়ের বিকেল চারটায় ফুটবল অনুশীলন আছে।",
                "used_words": ["Has"]
            },
            {
                "en": "Yesterday they had plenty of spare time to relax.",
                "bn": "গতকাল তাদের বিশ্রাম নেওয়ার জন্য প্রচুর অবসর সময় ছিল।",
                "used_words": ["Had"]
            },
            {
                "en": "\"Does anyone need help with dusting the shelves?\"",
                "bn": "\"তাকগুলো পরিষ্কার করার কাজে কি কারও সাহায্যের প্রয়োজন আছে?\"",
                "used_words": ["Does"]
            },
            {
                "en": "\"We will do all our cleaning tasks happily together.\"",
                "bn": "\"আমরা হাসিমুখে একসাথে আমাদের সব পরিষ্কারের কাজ করব।\"",
                "used_words": ["Do"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমার একটি লাল গাড়ি আছে।",
                "expected_en": "I have a red car.",
                "accepted_variants": ["I have got a red car."],
                "required_keywords": ["have", "car"],
                "word_tiles": make_word_tiles("I have a red car.")
            },
            {
                "prompt_bn": "তার কি কোনো প্রশ্ন আছে?",
                "expected_en": "Does he have any question?",
                "accepted_variants": ["Does she have any questions?"],
                "required_keywords": ["does", "have", "question"],
                "word_tiles": make_word_tiles("Does he have any question?")
            },
            {
                "prompt_bn": "তুমি কি তোমার হোমওয়ার্ক করো?",
                "expected_en": "Do you do your homework?",
                "accepted_variants": ["Do you complete your homework?"],
                "required_keywords": ["do", "homework"],
                "word_tiles": make_word_tiles("Do you do your homework?")
            }
        ]
    },
    {
        "unit_id": "u021",
        "batch_index": 3,
        "episode_title_en": "Talking About Family",
        "episode_title_bn": "পরিবারের কথা বলা",
        "target_words": ["He", "Her", "Him", "His", "I"],
        "story_lines": [
            {
                "en": "\"I love introducing my family to new neighbors,\" Rashed said.",
                "bn": "\"আমি নতুন প্রতিবেশীদের সাথে আমার পরিবারের পরিচয় করিয়ে দিতে ভালোবাসি,\" রাশেদ বলল।",
                "used_words": ["I"]
            },
            {
                "en": "He works as an architect in the capital city.",
                "bn": "তিনি বা সে রাজধানী শহরে একজন স্থপতি হিসেবে কাজ করেন।",
                "used_words": ["He"]
            },
            {
                "en": "His daughter designs beautiful graphics for children's books.",
                "bn": "তার মেয়ে শিশুদের বইয়ের জন্য সুন্দর গ্রাফিক্স ডিজাইন করে।",
                "used_words": ["His"]
            },
            {
                "en": "We invited her to visit our studio this weekend.",
                "bn": "আমরা এই সপ্তাহে তাকে আমাদের স্টুডিওতে আসার আমন্ত্রণ জানিয়েছি।",
                "used_words": ["Her"]
            },
            {
                "en": "Everyone congratulated him warmly on his recent promotion.",
                "bn": "সবাই তার সাম্প্রতিক পদোন্নতির জন্য তাকে আন্তরিক অভিনন্দন জানাল।",
                "used_words": ["Him"]
            }
        ],
        "conversions": [
            {
                "prompt_bn": "আমি তাকে চিনি।",
                "expected_en": "I know him.",
                "accepted_variants": ["I know her."],
                "required_keywords": ["know"],
                "word_tiles": make_word_tiles("I know him.")
            },
            {
                "prompt_bn": "সে প্রতিদিন স্কুলে যায়।",
                "expected_en": "He goes to school every day.",
                "accepted_variants": ["She goes to school every day."],
                "required_keywords": ["goes", "school"],
                "word_tiles": make_word_tiles("He goes to school every day.")
            },
            {
                "prompt_bn": "এটি তার নতুন গাড়ি।",
                "expected_en": "This is his new car.",
                "accepted_variants": ["This is her new car."],
                "required_keywords": ["new", "car"],
                "word_tiles": make_word_tiles("This is his new car.")
            }
        ]
    }
]
