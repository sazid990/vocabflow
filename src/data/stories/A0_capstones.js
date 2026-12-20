// Lazy-loaded A0 Full-Unit Capstone Stories (54 stories: 2 per unit across 27 A0 units)
export const A0_CAPSTONES = [
  {
    "unit_id": "u001",
    "capstone_index": 0,
    "episode_title_en": "Unit 1 Story 1: A Big Cloud and Green Grass",
    "episode_title_bn": "ইউনিট ১ গল্প ১: বড় মেঘ ও সবুজ ঘাস",
    "target_words": [
      "Bird",
      "Cloud",
      "Cow",
      "Crow",
      "Duck",
      "Earth",
      "Flower",
      "Goat",
      "Grass",
      "Horse",
      "Lake",
      "Mountain",
      "Rain",
      "River",
      "Rose",
      "Sea",
      "Sheep",
      "Tree",
      "Wind",
      "Arm"
    ],
    "story_lines": [
      {
        "en": "I see a big white cloud and cool rain.",
        "bn": "আমি একটি বড় সাদা মেঘ এবং ঠান্ডা বৃষ্টি দেখি।",
        "used_words": [
          "Cloud",
          "Rain"
        ]
      },
      {
        "en": "That earth is wet, and green grass is soft.",
        "bn": "ওই মাটি ভেজা, এবং সবুজ ঘাস নরম।",
        "used_words": [
          "Earth",
          "Grass"
        ]
      },
      {
        "en": "A white bird, a black crow, and a small duck see a pink rose and a yellow flower.",
        "bn": "একটি সাদা পাখি, একটি কালো কাক এবং একটি ছোট হাঁস একটি গোলাপি গোলাপ ও একটি হলুদ ফুল দেখে।",
        "used_words": [
          "Bird",
          "Crow",
          "Duck",
          "Rose",
          "Flower"
        ]
      },
      {
        "en": "There is a cow, a goat, a horse, and a white sheep here.",
        "bn": "এখানে একটি গরু, একটি ছাগল, একটি ঘোড়া এবং একটি সাদা ভেড়া আছে।",
        "used_words": [
          "Cow",
          "Goat",
          "Horse",
          "Sheep"
        ]
      },
      {
        "en": "This tree, the lake, the river, the mountain, and the sea are big. That wind is cool, and here is an arm.",
        "bn": "এই গাছটি, হ্রদটি, নদীটি, পাহাড়টি এবং সমুদ্রটি বড়। ওই বাতাসটি ঠান্ডা, এবং এখানে একটি বাহু আছে।",
        "used_words": [
          "Tree",
          "Lake",
          "River",
          "Mountain",
          "Sea",
          "Wind",
          "Arm"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "শুধু Unit 1-এ শেখা নিয়ম (a/the, and, I/we/they, am/is/are, this/that/here/there) দিয়েই পুরো ২০ শব্দের গল্পটি সাজানো।",
      "rules_used": [
        {
          "rule_bn": "a / the ও and",
          "en": "A white bird and a black crow.",
          "bn": "একটি সাদা পাখি ও একটি কালো কাক।"
        },
        {
          "rule_bn": "Subject + Verb",
          "en": "I see a big white cloud.",
          "bn": "আমি একটি বড় সাদা মেঘ দেখি।"
        },
        {
          "rule_bn": "is ও are",
          "en": "The lake and the sea are big.",
          "bn": "হ্রদ ও সমুদ্র বড়।"
        },
        {
          "rule_bn": "this / that / here / there",
          "en": "There is a cow here.",
          "bn": "এখানে একটি গরু আছে।"
        }
      ],
      "easy_tip_bn": "Unit 1 পর্যন্ত শুধু সহজ নাম, is/are আর here/there দিয়েই সুন্দর গল্প হয়!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি সাদা পাখি ও একটি কালো কাক আছে।",
        "expected_en": "There is a white bird and a black crow.",
        "accepted_variants": [
          "A white bird and a black crow are here."
        ],
        "required_keywords": [
          "bird",
          "crow"
        ],
        "word_tiles": [
          "There",
          "is",
          "a",
          "white",
          "bird",
          "and",
          "a",
          "black",
          "crow",
          "duck",
          "cloud"
        ]
      },
      {
        "prompt_bn": "এই গাছটি ও ওই পাহাড়টি বড়।",
        "expected_en": "This tree and that mountain are big.",
        "accepted_variants": [
          "This tree and the mountain are big."
        ],
        "required_keywords": [
          "tree",
          "mountain"
        ],
        "word_tiles": [
          "This",
          "tree",
          "and",
          "that",
          "mountain",
          "are",
          "big",
          "lake",
          "sea"
        ]
      },
      {
        "prompt_bn": "আমি একটি লাল গোলাপ ও সবুজ ঘাস দেখি।",
        "expected_en": "I see a red rose and green grass.",
        "accepted_variants": [
          "I see a rose and green grass."
        ],
        "required_keywords": [
          "rose",
          "grass"
        ],
        "word_tiles": [
          "I",
          "see",
          "a",
          "red",
          "rose",
          "and",
          "green",
          "grass",
          "goat",
          "cow"
        ]
      },
      {
        "prompt_bn": "এখানে একটি ঘোড়া ও একটি ভেড়া আছে।",
        "expected_en": "Here is a horse and a sheep.",
        "accepted_variants": [
          "There is a horse and a sheep here."
        ],
        "required_keywords": [
          "horse",
          "sheep"
        ],
        "word_tiles": [
          "Here",
          "is",
          "a",
          "horse",
          "and",
          "a",
          "sheep",
          "arm",
          "wind"
        ]
      }
    ]
  },
  {
    "unit_id": "u001",
    "capstone_index": 1,
    "episode_title_en": "Unit 1 Story 2: The River and the Rose",
    "episode_title_bn": "ইউনিট ১ গল্প ২: নদী ও গোলাপ",
    "target_words": [
      "Bird",
      "Cloud",
      "Cow",
      "Crow",
      "Duck",
      "Earth",
      "Flower",
      "Goat",
      "Grass",
      "Horse",
      "Lake",
      "Mountain",
      "Rain",
      "River",
      "Rose",
      "Sea",
      "Sheep",
      "Tree",
      "Wind",
      "Arm"
    ],
    "story_lines": [
      {
        "en": "Here is a small red rose and a white flower.",
        "bn": "এখানে একটি ছোট লাল গোলাপ এবং একটি সাদা ফুল আছে।",
        "used_words": [
          "Rose",
          "Flower"
        ]
      },
      {
        "en": "There is soft earth, green grass, and a tall tree.",
        "bn": "ওখানে নরম মাটি, সবুজ ঘাস এবং একটি উঁচু গাছ আছে।",
        "used_words": [
          "Earth",
          "Grass",
          "Tree"
        ]
      },
      {
        "en": "We see a duck, a cow, a goat, a horse, and a sheep.",
        "bn": "আমরা একটি হাঁস, একটি গরু, একটি ছাগল, একটি ঘোড়া ও একটি ভেড়া দেখি।",
        "used_words": [
          "Duck",
          "Cow",
          "Goat",
          "Horse",
          "Sheep"
        ]
      },
      {
        "en": "A white bird and a black crow see a gray cloud and rain.",
        "bn": "একটি সাদা পাখি ও একটি কালো কাক একটি ধূসর মেঘ ও বৃষ্টি দেখে।",
        "used_words": [
          "Bird",
          "Crow",
          "Cloud",
          "Rain"
        ]
      },
      {
        "en": "This lake, that river, the big mountain, and the blue sea are calm, and cool wind cools an arm.",
        "bn": "এই হ্রদ, ওই নদী, বড় পাহাড় ও নীল সমুদ্র শান্ত, এবং ঠান্ডা বাতাস একটি বাহুকে জুড়িয়ে দেয়।",
        "used_words": [
          "Lake",
          "River",
          "Mountain",
          "Sea",
          "Wind",
          "Arm"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "কোনো অজানা নিয়ম ছাড়াই শুধু Unit 1-এর ৬টি সহজ নিয়ম দিয়ে তৈরি একটি বাস্তব প্রকৃতির গল্প।",
      "rules_used": [
        {
          "rule_bn": "Here is / There is",
          "en": "Here is a small red rose.",
          "bn": "এখানে একটি ছোট লাল গোলাপ আছে।"
        },
        {
          "rule_bn": "We see ...",
          "en": "We see a duck and a cow.",
          "bn": "আমরা একটি হাঁস ও একটি গরু দেখি।"
        },
        {
          "rule_bn": "this / that",
          "en": "This lake and that river.",
          "bn": "এই হ্রদ এবং ওই নদী।"
        },
        {
          "rule_bn": "am / is / are",
          "en": "The sea is calm.",
          "bn": "সমুদ্রটি শান্ত।"
        }
      ],
      "easy_tip_bn": "একই সহজ বাক্য বারবার বললেই ইংরেজি বলার ভয় চলে যায়!"
    },
    "conversions": [
      {
        "prompt_bn": "এখানে একটি ছোট লাল গোলাপ আছে।",
        "expected_en": "Here is a small red rose.",
        "accepted_variants": [
          "There is a small red rose here."
        ],
        "required_keywords": [
          "here",
          "rose"
        ],
        "word_tiles": [
          "Here",
          "is",
          "a",
          "small",
          "red",
          "rose",
          "lake",
          "wind"
        ]
      },
      {
        "prompt_bn": "আমরা একটি গরু ও একটি ছাগল দেখি।",
        "expected_en": "We see a cow and a goat.",
        "accepted_variants": [
          "We see a goat and a cow."
        ],
        "required_keywords": [
          "cow",
          "goat"
        ],
        "word_tiles": [
          "We",
          "see",
          "a",
          "cow",
          "and",
          "a",
          "goat",
          "horse",
          "crow"
        ]
      },
      {
        "prompt_bn": "ওই নদীটি ও এই হ্রদটি শান্ত।",
        "expected_en": "That river and this lake are calm.",
        "accepted_variants": [
          "This lake and that river are calm."
        ],
        "required_keywords": [
          "river",
          "lake"
        ],
        "word_tiles": [
          "That",
          "river",
          "and",
          "this",
          "lake",
          "are",
          "calm",
          "sea",
          "rain"
        ]
      },
      {
        "prompt_bn": "মেঘটি ধূসর এবং বৃষ্টি ঠান্ডা।",
        "expected_en": "The cloud is gray and the rain is cool.",
        "accepted_variants": [
          "The cloud is gray, and rain is cool."
        ],
        "required_keywords": [
          "cloud",
          "rain"
        ],
        "word_tiles": [
          "The",
          "cloud",
          "is",
          "gray",
          "and",
          "the",
          "rain",
          "is",
          "cool",
          "tree",
          "arm"
        ]
      }
    ]
  },
  {
    "unit_id": "u002",
    "capstone_index": 0,
    "episode_title_en": "Unit 2 Story 1: Body and Free Community",
    "episode_title_bn": "ইউনিট ২ গল্প ১: শরীর ও মুক্ত সম্প্রদায়",
    "target_words": [
      "Back",
      "Blood",
      "Ear",
      "Eye",
      "Feet",
      "Finger",
      "Foot",
      "Hand",
      "Head",
      "Leg",
      "Mouth",
      "Neck",
      "Nose",
      "Shoulder",
      "Stomach",
      "Teeth",
      "Tongue",
      "Tooth",
      "Community",
      "Free"
    ],
    "story_lines": [
      {
        "en": "A head has an eye, an ear, a nose, and a mouth.",
        "bn": "একটি মাথায় একটি চোখ, একটি কান, একটি নাক ও একটি মুখ আছে।",
        "used_words": [
          "Head",
          "Eye",
          "Ear",
          "Nose",
          "Mouth"
        ]
      },
      {
        "en": "A tongue is in the mouth near clean white teeth and one bright tooth.",
        "bn": "একটি জিভ মুখের ভেতরে পরিষ্কার সাদা দাঁত ও একটি উজ্জ্বল দাঁতের কাছে আছে।",
        "used_words": [
          "Tongue",
          "Mouth",
          "Teeth",
          "Tooth"
        ]
      },
      {
        "en": "The neck is by the shoulder, and blood is in the back and stomach.",
        "bn": "ঘাড়টি কাঁধের পাশে, এবং রক্ত পিঠ ও পেটের ভেতরে আছে।",
        "used_words": [
          "Neck",
          "Shoulder",
          "Blood",
          "Back",
          "Stomach"
        ]
      },
      {
        "en": "A finger is on the hand, and a foot and two feet are at the leg.",
        "bn": "একটি আঙুল হাতের ওপর, এবং একটি পায়ের পাতা ও দুটি পা পায়ের কাছে আছে।",
        "used_words": [
          "Finger",
          "Hand",
          "Foot",
          "Feet",
          "Leg"
        ]
      },
      {
        "en": "Here we have a happy free community with warm friends.",
        "bn": "এখানে উষ্ণ বন্ধুদের নিয়ে আমাদের একটি সুখী মুক্ত সম্প্রদায় আছে।",
        "used_words": [
          "Free",
          "Community"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "Unit 1–2 পর্যন্ত শেখা সব নিয়ম (in/on/at, near/with/by, have/has, plural -s) এখানে একসাথে বসেছে।",
      "rules_used": [
        {
          "rule_bn": "in / on / at",
          "en": "A tongue is in the mouth.",
          "bn": "একটি জিভ মুখের ভেতরে।"
        },
        {
          "rule_bn": "near / with / by",
          "en": "The neck is by the shoulder.",
          "bn": "ঘাড়টি কাঁধের পাশে।"
        },
        {
          "rule_bn": "have / has",
          "en": "A head has an eye and an ear.",
          "bn": "মাথায় একটি চোখ ও কান আছে।"
        },
        {
          "rule_bn": "Plural -s",
          "en": "Two feet and warm friends.",
          "bn": "দুটি পা ও উষ্ণ বন্ধুরা।"
        }
      ],
      "easy_tip_bn": "\"can\" এখনো আসেনি — তাই এখানে শুধু আছে/দেখি/থাকে দিয়ে সহজ বাক্য!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি মাথায় চোখ, কান ও নাক আছে।",
        "expected_en": "A head has an eye, an ear, and a nose.",
        "accepted_variants": [
          "The head has an eye, an ear, and a nose."
        ],
        "required_keywords": [
          "head",
          "eye",
          "ear",
          "nose"
        ],
        "word_tiles": [
          "A",
          "head",
          "has",
          "an",
          "eye",
          "an",
          "ear",
          "and",
          "a",
          "nose",
          "hand",
          "foot"
        ]
      },
      {
        "prompt_bn": "আঙুলটি হাতের ওপর আছে।",
        "expected_en": "The finger is on the hand.",
        "accepted_variants": [
          "A finger is on the hand."
        ],
        "required_keywords": [
          "finger",
          "on",
          "hand"
        ],
        "word_tiles": [
          "The",
          "finger",
          "is",
          "on",
          "the",
          "hand",
          "leg",
          "neck"
        ]
      },
      {
        "prompt_bn": "জিভটি দাঁতের কাছে আছে।",
        "expected_en": "The tongue is near the teeth.",
        "accepted_variants": [
          "A tongue is near the teeth."
        ],
        "required_keywords": [
          "tongue",
          "near",
          "teeth"
        ],
        "word_tiles": [
          "The",
          "tongue",
          "is",
          "near",
          "the",
          "teeth",
          "tooth",
          "mouth"
        ]
      },
      {
        "prompt_bn": "আমরা একটি মুক্ত সম্প্রদায়ে থাকি।",
        "expected_en": "We live in a free community.",
        "accepted_variants": [
          "We are in a free community."
        ],
        "required_keywords": [
          "free",
          "community"
        ],
        "word_tiles": [
          "We",
          "live",
          "in",
          "a",
          "free",
          "community",
          "back",
          "stomach"
        ]
      }
    ]
  },
  {
    "unit_id": "u002",
    "capstone_index": 1,
    "episode_title_en": "Unit 2 Story 2: Head to Feet Care",
    "episode_title_bn": "ইউনিট ২ গল্প ২: মাথা থেকে পায়ের যত্ন",
    "target_words": [
      "Back",
      "Blood",
      "Ear",
      "Eye",
      "Feet",
      "Finger",
      "Foot",
      "Hand",
      "Head",
      "Leg",
      "Mouth",
      "Neck",
      "Nose",
      "Shoulder",
      "Stomach",
      "Teeth",
      "Tongue",
      "Tooth",
      "Community",
      "Free"
    ],
    "story_lines": [
      {
        "en": "Here is a happy friend in a free community.",
        "bn": "এখানে একটি মুক্ত সম্প্রদায়ে একজন খুশি বন্ধু আছে।",
        "used_words": [
          "Free",
          "Community"
        ]
      },
      {
        "en": "The friend has a clean head, a bright eye, an ear, a nose, and a mouth.",
        "bn": "বন্ধুটির একটি পরিষ্কার মাথা, উজ্জ্বল চোখ, একটি কান, একটি নাক ও একটি মুখ আছে।",
        "used_words": [
          "Head",
          "Eye",
          "Ear",
          "Nose",
          "Mouth"
        ]
      },
      {
        "en": "Clean teeth, one strong tooth, and a pink tongue are in the mouth.",
        "bn": "পরিষ্কার দাঁত, একটি শক্ত দাঁত ও একটি গোলাপি জিভ মুখের ভেতরে আছে।",
        "used_words": [
          "Teeth",
          "Tooth",
          "Tongue",
          "Mouth"
        ]
      },
      {
        "en": "The neck, the shoulder, the back, and the stomach have red blood inside.",
        "bn": "ঘাড়, কাঁধ, পিঠ ও পেটের ভেতরে লাল রক্ত আছে।",
        "used_words": [
          "Neck",
          "Shoulder",
          "Back",
          "Stomach",
          "Blood"
        ]
      },
      {
        "en": "A hand with a finger is near the leg, and a foot and feet rest on soft grass.",
        "bn": "আঙুলসহ একটি হাত পায়ের কাছে আছে, এবং একটি পায়ের পাতা ও পা নরম ঘাসের ওপর বিশ্রাম নেয়।",
        "used_words": [
          "Hand",
          "Finger",
          "Leg",
          "Foot",
          "Feet"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রিপোজিশন (in / on / near / with) এবং have/has দিয়ে সহজ শরীরের বর্ণনা।",
      "rules_used": [
        {
          "rule_bn": "has / have",
          "en": "The friend has a clean head.",
          "bn": "বন্ধুটির একটি পরিষ্কার মাথা আছে।"
        },
        {
          "rule_bn": "in / on",
          "en": "Feet rest on soft grass.",
          "bn": "পা নরম ঘাসের ওপর বিশ্রাম নেয়।"
        },
        {
          "rule_bn": "with",
          "en": "A hand with a finger.",
          "bn": "আঙুলসহ একটি হাত।"
        },
        {
          "rule_bn": "a / an / the",
          "en": "An ear and a nose.",
          "bn": "একটি কান এবং একটি নাক।"
        }
      ],
      "easy_tip_bn": "\"an eye\" এবং \"an ear\" — স্বরধ্বনির আগে \"an\"!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি হাত ও একটি আঙুল এখানে আছে।",
        "expected_en": "A hand and a finger are here.",
        "accepted_variants": [
          "Here is a hand and a finger."
        ],
        "required_keywords": [
          "hand",
          "finger"
        ],
        "word_tiles": [
          "A",
          "hand",
          "and",
          "a",
          "finger",
          "are",
          "here",
          "foot",
          "head"
        ]
      },
      {
        "prompt_bn": "লাল রক্ত পেটের ভেতরে আছে।",
        "expected_en": "Red blood is in the stomach.",
        "accepted_variants": [
          "Blood is in the stomach."
        ],
        "required_keywords": [
          "blood",
          "stomach"
        ],
        "word_tiles": [
          "Red",
          "blood",
          "is",
          "in",
          "the",
          "stomach",
          "back",
          "neck"
        ]
      },
      {
        "prompt_bn": "একটি ঘাড় ও একটি কাঁধ ভালো আছে।",
        "expected_en": "A neck and a shoulder are good.",
        "accepted_variants": [
          "The neck and the shoulder are good."
        ],
        "required_keywords": [
          "neck",
          "shoulder"
        ],
        "word_tiles": [
          "A",
          "neck",
          "and",
          "a",
          "shoulder",
          "are",
          "good",
          "ear",
          "eye"
        ]
      },
      {
        "prompt_bn": "দাঁতগুলো পরিষ্কার এবং সাদা।",
        "expected_en": "The teeth are clean and white.",
        "accepted_variants": [
          "Teeth are clean and white."
        ],
        "required_keywords": [
          "teeth",
          "clean"
        ],
        "word_tiles": [
          "The",
          "teeth",
          "are",
          "clean",
          "and",
          "white",
          "tooth",
          "free"
        ]
      }
    ]
  },
  {
    "unit_id": "u003",
    "capstone_index": 0,
    "episode_title_en": "Unit 3 Story 1: Ready in Clean Clothes",
    "episode_title_bn": "ইউনিট ৩ গল্প ১: পরিষ্কার পোশাকে প্রস্তুত",
    "target_words": [
      "Living",
      "Remember",
      "Act",
      "Face",
      "Jeans",
      "Right",
      "Think",
      "Cap",
      "Coat",
      "Hat",
      "Jacket",
      "Pants",
      "Pocket",
      "Shirt",
      "Shoes",
      "Socks",
      "Gray",
      "Round",
      "Black",
      "Blue"
    ],
    "story_lines": [
      {
        "en": "A living bird sits near blue jeans and gray socks.",
        "bn": "একটি জীবন্ত পাখি নীল জিন্স ও ধূসর মোজার কাছে বসে।",
        "used_words": [
          "Living",
          "Jeans",
          "Gray",
          "Socks"
        ]
      },
      {
        "en": "I can remember a warm face, and she can act well.",
        "bn": "আমি একটি উষ্ণ মুখ মনে রাখতে পারি, এবং সে ভালো অভিনয় করতে পারে।",
        "used_words": [
          "Remember",
          "Face",
          "Act"
        ]
      },
      {
        "en": "I think the black cap, the round hat, and the blue coat are right.",
        "bn": "আমি ভাবি কালো ক্যাপ, গোল টুপি ও নীল কোট ঠিক আছে।",
        "used_words": [
          "Think",
          "Black",
          "Cap",
          "Round",
          "Hat",
          "Blue",
          "Coat",
          "Right"
        ]
      },
      {
        "en": "A white shirt, a brown jacket with a pocket, and clean pants are on the bed.",
        "bn": "একটি সাদা শার্ট, পকেটসহ বাদামি জ্যাকেট ও পরিষ্কার প্যান্ট বিছানার ওপর আছে।",
        "used_words": [
          "Shirt",
          "Jacket",
          "Pocket",
          "Pants"
        ]
      },
      {
        "en": "Two black shoes and the socks are by the door.",
        "bn": "দুটি কালো জুতো এবং মোজা দরজার পাশে আছে।",
        "used_words": [
          "Black",
          "Shoes",
          "Socks"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "Unit 3-এ \"can\" যোগ হওয়ার পর সব ১০টি A0 নিয়ম এখন একসাথে চালু!",
      "rules_used": [
        {
          "rule_bn": "can",
          "en": "She can act well.",
          "bn": "সে ভালো অভিনয় করতে পারে।"
        },
        {
          "rule_bn": "Plural -s",
          "en": "Blue jeans, gray socks, black shoes.",
          "bn": "নীল জিন্স, ধূসর মোজা, কালো জুতো।"
        },
        {
          "rule_bn": "রঙ/আকার নামের আগে",
          "en": "A round hat and a blue coat.",
          "bn": "একটি গোল টুপি ও একটি নীল কোট।"
        },
        {
          "rule_bn": "with / on / by",
          "en": "A jacket with a pocket on the bed.",
          "bn": "বিছানার ওপর পকেটসহ একটি জ্যাকেট।"
        }
      ],
      "easy_tip_bn": "Unit 3 থেকে সব ১০টি A0 নিয়মই গল্পে আনন্দে ব্যবহার হবে!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি নীল জিন্স মনে রাখতে পারি।",
        "expected_en": "I can remember blue jeans.",
        "accepted_variants": [
          "I can remember the blue jeans."
        ],
        "required_keywords": [
          "can",
          "remember",
          "jeans"
        ],
        "word_tiles": [
          "I",
          "can",
          "remember",
          "blue",
          "jeans",
          "hat",
          "coat"
        ]
      },
      {
        "prompt_bn": "একটি সাদা শার্ট ও একটি জ্যাকেট বিছানায় আছে।",
        "expected_en": "A white shirt and a jacket are on the bed.",
        "accepted_variants": [
          "A shirt and a jacket are on the bed."
        ],
        "required_keywords": [
          "shirt",
          "jacket"
        ],
        "word_tiles": [
          "A",
          "white",
          "shirt",
          "and",
          "a",
          "jacket",
          "are",
          "on",
          "the",
          "bed",
          "pants",
          "socks"
        ]
      },
      {
        "prompt_bn": "গোল টুপিটি ও কালো ক্যাপটি ঠিক আছে।",
        "expected_en": "The round hat and the black cap are right.",
        "accepted_variants": [
          "A round hat and a black cap are right."
        ],
        "required_keywords": [
          "round",
          "hat",
          "cap"
        ],
        "word_tiles": [
          "The",
          "round",
          "hat",
          "and",
          "the",
          "black",
          "cap",
          "are",
          "right",
          "gray",
          "blue"
        ]
      },
      {
        "prompt_bn": "দুটি ধূসর মোজা ও কালো জুতো এখানে আছে।",
        "expected_en": "Two gray socks and black shoes are here.",
        "accepted_variants": [
          "Gray socks and black shoes are here."
        ],
        "required_keywords": [
          "gray",
          "socks",
          "shoes"
        ],
        "word_tiles": [
          "Two",
          "gray",
          "socks",
          "and",
          "black",
          "shoes",
          "are",
          "here",
          "pocket",
          "face"
        ]
      }
    ]
  },
  {
    "unit_id": "u003",
    "capstone_index": 1,
    "episode_title_en": "Unit 3 Story 2: Blue Shirt and Gray Hat",
    "episode_title_bn": "ইউনিট ৩ গল্প ২: নীল শার্ট ও ধূসর টুপি",
    "target_words": [
      "Living",
      "Remember",
      "Act",
      "Face",
      "Jeans",
      "Right",
      "Think",
      "Cap",
      "Coat",
      "Hat",
      "Jacket",
      "Pants",
      "Pocket",
      "Shirt",
      "Shoes",
      "Socks",
      "Gray",
      "Round",
      "Black",
      "Blue"
    ],
    "story_lines": [
      {
        "en": "She has a blue shirt, dark pants, clean jeans, and a coat.",
        "bn": "তার একটি নীল শার্ট, গাঢ় প্যান্ট, পরিষ্কার জিন্স ও একটি কোট আছে।",
        "used_words": [
          "Blue",
          "Shirt",
          "Pants",
          "Jeans",
          "Coat"
        ]
      },
      {
        "en": "A round gray cap and a black hat are on the shelf, and the plan is right.",
        "bn": "একটি গোল ধূসর ক্যাপ ও একটি কালো টুপি তাকের ওপর আছে, এবং পরিকল্পনাটি ঠিক আছে।",
        "used_words": [
          "Round",
          "Gray",
          "Cap",
          "Black",
          "Hat",
          "Right"
        ]
      },
      {
        "en": "The jacket has a small pocket with a coin.",
        "bn": "জ্যাকেটটিতে একটি মুদ্রাসহ ছোট পকেট আছে।",
        "used_words": [
          "Jacket",
          "Pocket"
        ]
      },
      {
        "en": "Two soft socks and two black shoes sit near the chair.",
        "bn": "দুটি নরম মোজা ও দুটি কালো জুতো চেয়ারের কাছে আছে।",
        "used_words": [
          "Socks",
          "Shoes",
          "Black"
        ]
      },
      {
        "en": "We can think, remember a friendly face, and act well with every living thing.",
        "bn": "আমরা ভাবতে পারি, একটি বন্ধুত্বপূর্ণ মুখ মনে রাখতে পারি এবং প্রতিটি জীবন্ত জিনিসের সাথে ভালো আচরণ করতে পারি।",
        "used_words": [
          "Think",
          "Remember",
          "Face",
          "Act",
          "Living"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "have/has, is/are, রঙ+নাম এবং can দিয়ে তৈরি সহজ পোশাকের গল্প।",
      "rules_used": [
        {
          "rule_bn": "has / have",
          "en": "The jacket has a small pocket.",
          "bn": "জ্যাকেটটিতে একটি ছোট পকেট আছে।"
        },
        {
          "rule_bn": "can",
          "en": "We can think and remember.",
          "bn": "আমরা ভাবতে ও মনে রাখতে পারি।"
        },
        {
          "rule_bn": "Plural -s + are",
          "en": "Two soft socks are near the chair.",
          "bn": "দুটি নরম মোজা চেয়ারের কাছে।"
        },
        {
          "rule_bn": "on / with / near",
          "en": "With a coin on the shelf.",
          "bn": "তাকের ওপর একটি মুদ্রাসহ।"
        }
      ],
      "easy_tip_bn": "shoes / socks / pants / jeans সবসময় বহুবচন!"
    },
    "conversions": [
      {
        "prompt_bn": "জ্যাকেটটিতে একটি ছোট পকেট আছে।",
        "expected_en": "The jacket has a small pocket.",
        "accepted_variants": [
          "A jacket has a small pocket."
        ],
        "required_keywords": [
          "jacket",
          "pocket"
        ],
        "word_tiles": [
          "The",
          "jacket",
          "has",
          "a",
          "small",
          "pocket",
          "coat",
          "hat"
        ]
      },
      {
        "prompt_bn": "আমরা ভালো ভাবতে ও অভিনয় করতে পারি।",
        "expected_en": "We can think and act well.",
        "accepted_variants": [
          "We can act and think well."
        ],
        "required_keywords": [
          "can",
          "think",
          "act"
        ],
        "word_tiles": [
          "We",
          "can",
          "think",
          "and",
          "act",
          "well",
          "face",
          "jeans"
        ]
      },
      {
        "prompt_bn": "ধূসর ক্যাপটি গোল।",
        "expected_en": "The gray cap is round.",
        "accepted_variants": [
          "A gray cap is round."
        ],
        "required_keywords": [
          "gray",
          "cap",
          "round"
        ],
        "word_tiles": [
          "The",
          "gray",
          "cap",
          "is",
          "round",
          "black",
          "blue"
        ]
      },
      {
        "prompt_bn": "কালো জুতো ও নীল প্যান্ট পরিষ্কার।",
        "expected_en": "The black shoes and blue pants are clean.",
        "accepted_variants": [
          "Black shoes and blue pants are clean."
        ],
        "required_keywords": [
          "shoes",
          "pants"
        ],
        "word_tiles": [
          "The",
          "black",
          "shoes",
          "and",
          "blue",
          "pants",
          "are",
          "clean",
          "shirt",
          "socks"
        ]
      }
    ]
  },
  {
    "unit_id": "u004",
    "capstone_index": 0,
    "episode_title_en": "Unit 4 Story 1: Bright Colors, No Problem",
    "episode_title_bn": "ইউনিট ৪ গল্প ১: উজ্জ্বল রঙ, কোনো সমস্যা নেই",
    "target_words": [
      "Brown",
      "Gold",
      "Green",
      "Orange",
      "Pink",
      "Purple",
      "Red",
      "White",
      "Yellow",
      "Problem",
      "Stand",
      "Control",
      "Light",
      "For example",
      "Good luck",
      "I see",
      "No problem",
      "Bad",
      "Beautiful",
      "Big"
    ],
    "story_lines": [
      {
        "en": "I see a big and beautiful garden with brown earth and green grass.",
        "bn": "আমি বাদামি মাটি ও সবুজ ঘাসসহ একটি বড় ও সুন্দর বাগান দেখি।",
        "used_words": [
          "I see",
          "Big",
          "Beautiful",
          "Brown",
          "Green"
        ]
      },
      {
        "en": "There are colorful flowers, for example, red, white, yellow, orange, pink, and purple.",
        "bn": "ওখানে রঙিন ফুল আছে, উদাহরণস্বরূপ লাল, সাদা, হলুদ, কমলা, গোলাপি ও বেগুনি।",
        "used_words": [
          "For example",
          "Red",
          "White",
          "Yellow",
          "Orange",
          "Pink",
          "Purple"
        ]
      },
      {
        "en": "A gold star shines in the warm light.",
        "bn": "একটি সোনালি তারা উষ্ণ আলোতে ঝলমল করে।",
        "used_words": [
          "Gold",
          "Light"
        ]
      },
      {
        "en": "We stand calmly with good control. A small problem ends, and there is no problem here.",
        "bn": "আমরা ভালো নিয়ন্ত্রণ নিয়ে শান্তভাবে দাঁড়াই। একটি ছোট সমস্যা শেষ হয়, এবং এখানে কোনো সমস্যা নেই।",
        "used_words": [
          "Stand",
          "Control",
          "Problem",
          "No problem"
        ]
      },
      {
        "en": "Friends smile at a bad day with warm good luck.",
        "bn": "বন্ধুরা খারাপ দিনেও উষ্ণ শুভকামনা নিয়ে হাসে।",
        "used_words": [
          "Bad",
          "Good luck"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "রঙ ও আকার (big, beautiful), There are, এবং সব ১০টি A0 নিয়মের সহজ ব্যবহার।",
      "rules_used": [
        {
          "rule_bn": "There is / There are",
          "en": "There are colorful flowers.",
          "bn": "ওখানে রঙিন ফুল আছে।"
        },
        {
          "rule_bn": "with / in / at",
          "en": "In the warm light.",
          "bn": "উষ্ণ আলোর ভেতরে।"
        },
        {
          "rule_bn": "রঙের তালিকা + and",
          "en": "Pink and purple flowers.",
          "bn": "গোলাপি ও বেগুনি ফুল।"
        },
        {
          "rule_bn": "সহজ দৈনন্দিন কথা",
          "en": "I see a big garden.",
          "bn": "আমি একটি বড় বাগান দেখি।"
        }
      ],
      "easy_tip_bn": "\"No problem\" এখানে একটি শেখা শব্দগুচ্ছ — দারুণ কাজের!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি একটি বড় ও সুন্দর বাগান দেখি।",
        "expected_en": "I see a big and beautiful garden.",
        "accepted_variants": [
          "I see a beautiful and big garden."
        ],
        "required_keywords": [
          "i see",
          "big",
          "beautiful"
        ],
        "word_tiles": [
          "I",
          "see",
          "a",
          "big",
          "and",
          "beautiful",
          "garden",
          "bad",
          "gold"
        ]
      },
      {
        "prompt_bn": "এখানে কোনো সমস্যা নেই।",
        "expected_en": "There is no problem here.",
        "accepted_variants": [
          "No problem here."
        ],
        "required_keywords": [
          "no problem",
          "here"
        ],
        "word_tiles": [
          "There",
          "is",
          "no",
          "problem",
          "here",
          "light",
          "stand"
        ]
      },
      {
        "prompt_bn": "একটি লাল ফুল ও একটি হলুদ ফুল এখানে আছে।",
        "expected_en": "A red flower and a yellow flower are here.",
        "accepted_variants": [
          "A yellow flower and a red flower are here."
        ],
        "required_keywords": [
          "red",
          "yellow"
        ],
        "word_tiles": [
          "A",
          "red",
          "flower",
          "and",
          "a",
          "yellow",
          "flower",
          "are",
          "here",
          "pink",
          "orange"
        ]
      },
      {
        "prompt_bn": "আমরা উষ্ণ আলোতে দাঁড়াতে পারি।",
        "expected_en": "We can stand in the warm light.",
        "accepted_variants": [
          "We stand in the warm light."
        ],
        "required_keywords": [
          "can",
          "stand",
          "light"
        ],
        "word_tiles": [
          "We",
          "can",
          "stand",
          "in",
          "the",
          "warm",
          "light",
          "brown",
          "purple"
        ]
      }
    ]
  },
  {
    "unit_id": "u004",
    "capstone_index": 1,
    "episode_title_en": "Unit 4 Story 2: Good Luck With the Problem",
    "episode_title_bn": "ইউনিট ৪ গল্প ২: সমস্যায় শুভকামনা",
    "target_words": [
      "Brown",
      "Gold",
      "Green",
      "Orange",
      "Pink",
      "Purple",
      "Red",
      "White",
      "Yellow",
      "Problem",
      "Stand",
      "Control",
      "Light",
      "For example",
      "Good luck",
      "I see",
      "No problem",
      "Bad",
      "Beautiful",
      "Big"
    ],
    "story_lines": [
      {
        "en": "There is a small problem with a bad lamp in the big hall.",
        "bn": "বড় হলঘরে একটি খারাপ বাতি নিয়ে ছোট একটি সমস্যা আছে।",
        "used_words": [
          "Problem",
          "Bad",
          "Big"
        ]
      },
      {
        "en": "I see a gold key and a bright light on a brown box.",
        "bn": "আমি একটি বাদামি বাক্সের ওপর সোনালি চাবি ও উজ্জ্বল আলো দেখি।",
        "used_words": [
          "I see",
          "Gold",
          "Light",
          "Brown"
        ]
      },
      {
        "en": "Friends bring nice cloth, for example, green, orange, pink, purple, red, white, and yellow.",
        "bn": "বন্ধুরা সুন্দর কাপড় আনে, উদাহরণস্বরূপ সবুজ, কমলা, গোলাপি, বেগুনি, লাল, সাদা ও হলুদ।",
        "used_words": [
          "For example",
          "Green",
          "Orange",
          "Pink",
          "Purple",
          "Red",
          "White",
          "Yellow"
        ]
      },
      {
        "en": "They stand in a calm line with good control and say, \"No problem.\"",
        "bn": "তারা ভালো নিয়ন্ত্রণ নিয়ে শান্ত সারিতে দাঁড়ায় এবং বলে, \"কোনো সমস্যা নেই।\"",
        "used_words": [
          "Stand",
          "Control",
          "No problem"
        ]
      },
      {
        "en": "Soon the beautiful room shines with light and warm good luck.",
        "bn": "শীঘ্রই সুন্দর ঘরটি আলো ও উষ্ণ শুভকামনায় ঝলমল করে।",
        "used_words": [
          "Beautiful",
          "Light",
          "Good luck"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "There is, I see, রঙিন বিশেষণ, এবং in/on/with প্রিপোজিশনের সহজ অনুশীলন।",
      "rules_used": [
        {
          "rule_bn": "There is",
          "en": "There is a small problem.",
          "bn": "একটি ছোট সমস্যা আছে।"
        },
        {
          "rule_bn": "Plural + bring",
          "en": "Friends bring nice cloth.",
          "bn": "বন্ধুরা সুন্দর কাপড় আনে।"
        },
        {
          "rule_bn": "in / on / with",
          "en": "On a brown box.",
          "bn": "একটি বাদামি বাক্সের ওপর।"
        },
        {
          "rule_bn": "বর্ণনা",
          "en": "The beautiful room shines.",
          "bn": "সুন্দর ঘরটি ঝলমল করে।"
        }
      ],
      "easy_tip_bn": "একটি = a, অনেকগুলো রঙ = কমা ও শেষে and!"
    },
    "conversions": [
      {
        "prompt_bn": "বড় ঘরটি সুন্দর।",
        "expected_en": "The big room is beautiful.",
        "accepted_variants": [
          "A big room is beautiful."
        ],
        "required_keywords": [
          "big",
          "beautiful"
        ],
        "word_tiles": [
          "The",
          "big",
          "room",
          "is",
          "beautiful",
          "bad",
          "gold"
        ]
      },
      {
        "prompt_bn": "একটি সোনালি চাবি বাদামি বাক্সে আছে।",
        "expected_en": "A gold key is on a brown box.",
        "accepted_variants": [
          "The gold key is on the brown box."
        ],
        "required_keywords": [
          "gold",
          "brown"
        ],
        "word_tiles": [
          "A",
          "gold",
          "key",
          "is",
          "on",
          "a",
          "brown",
          "box",
          "green",
          "pink"
        ]
      },
      {
        "prompt_bn": "একটি খারাপ বাতি নিয়ে সমস্যা আছে।",
        "expected_en": "There is a problem with a bad lamp.",
        "accepted_variants": [
          "A problem is with the bad lamp."
        ],
        "required_keywords": [
          "problem",
          "bad"
        ],
        "word_tiles": [
          "There",
          "is",
          "a",
          "problem",
          "with",
          "a",
          "bad",
          "lamp",
          "light",
          "stand"
        ]
      },
      {
        "prompt_bn": "ভালো নিয়ন্ত্রণ নিয়ে শান্তভাবে দাঁড়াও।",
        "expected_en": "They stand with good control.",
        "accepted_variants": [
          "We stand with good control."
        ],
        "required_keywords": [
          "stand",
          "control"
        ],
        "word_tiles": [
          "They",
          "stand",
          "with",
          "good",
          "control",
          "orange",
          "white"
        ]
      }
    ]
  },
  {
    "unit_id": "u005",
    "capstone_index": 0,
    "episode_title_en": "Unit 5 Story 1: Fast, Slow, Clean, and Safe",
    "episode_title_bn": "ইউনিট ৫ গল্প ১: দ্রুত, ধীর, পরিষ্কার ও নিরাপদ",
    "target_words": [
      "Clean",
      "Cold",
      "Different",
      "Dirty",
      "Easy",
      "Fast",
      "Full",
      "Good",
      "Hard",
      "Hot",
      "New",
      "Poor",
      "Rich",
      "Sad",
      "Safe",
      "Same",
      "Short",
      "Slow",
      "Small",
      "Tall"
    ],
    "story_lines": [
      {
        "en": "It is a new day, and the park is clean and safe.",
        "bn": "এটি একটি নতুন দিন, এবং পার্কটি পরিষ্কার ও নিরাপদ।",
        "used_words": [
          "New",
          "Clean",
          "Safe"
        ]
      },
      {
        "en": "A tall tree and a short bush stand near the same bench.",
        "bn": "একটি লম্বা গাছ ও একটি খাটো ঝোপ একই বেঞ্চের পাশে আছে।",
        "used_words": [
          "Tall",
          "Short",
          "Same"
        ]
      },
      {
        "en": "A fast horse runs by a slow duck and a small bird in hot sun.",
        "bn": "গরম রোদে একটি দ্রুত ঘোড়া একটি ধীর হাঁস ও ছোট পাখির পাশ দিয়ে দৌড়ায়।",
        "used_words": [
          "Fast",
          "Slow",
          "Small",
          "Hot"
        ]
      },
      {
        "en": "Cold water is in a full cup on a hard stone, and we wash a dirty plate in an easy way.",
        "bn": "একটি শক্ত পাথরের ওপর ভরা কাপে ঠান্ডা পানি আছে, এবং আমরা সহজভাবে একটি নোংরা থালা ধুই।",
        "used_words": [
          "Cold",
          "Full",
          "Hard",
          "Dirty",
          "Easy"
        ]
      },
      {
        "en": "A rich man and a poor boy share different snacks, and the sad boy feels good again.",
        "bn": "একজন ধনী মানুষ ও একজন দরিদ্র ছেলে আলাদা নাশতা ভাগ করে নেয়, এবং মন খারাপ ছেলেটি আবার ভালো বোধ করে।",
        "used_words": [
          "Rich",
          "Poor",
          "Different",
          "Sad",
          "Good"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "It is, নাম+is+গুণ, the same, এবং সব ১০টি A0 নিয়মের একসাথে ঝালাই।",
      "rules_used": [
        {
          "rule_bn": "It is",
          "en": "It is a new day.",
          "bn": "এটি একটি নতুন দিন।"
        },
        {
          "rule_bn": "বিপরীত গুণ",
          "en": "Tall tree and short bush.",
          "bn": "লম্বা গাছ ও খাটো ঝোপ।"
        },
        {
          "rule_bn": "the same",
          "en": "Near the same bench.",
          "bn": "একই বেঞ্চের কাছে।"
        },
        {
          "rule_bn": "in / on / by",
          "en": "In a full cup on a hard stone.",
          "bn": "শক্ত পাথরের ওপর একটি ভরা কাপে।"
        }
      ],
      "easy_tip_bn": "\"clean / dirty\", \"hot / cold\", \"tall / short\" — জোড়া করে মনে রাখো!"
    },
    "conversions": [
      {
        "prompt_bn": "এটি একটি পরিষ্কার ও নিরাপদ পার্ক।",
        "expected_en": "It is a clean and safe park.",
        "accepted_variants": [
          "This park is clean and safe."
        ],
        "required_keywords": [
          "clean",
          "safe"
        ],
        "word_tiles": [
          "It",
          "is",
          "a",
          "clean",
          "and",
          "safe",
          "park",
          "dirty",
          "sad"
        ]
      },
      {
        "prompt_bn": "কাপটি ঠান্ডা পানিতে ভরা।",
        "expected_en": "The cup is full of cold water.",
        "accepted_variants": [
          "A cup is full of cold water."
        ],
        "required_keywords": [
          "full",
          "cold"
        ],
        "word_tiles": [
          "The",
          "cup",
          "is",
          "full",
          "of",
          "cold",
          "water",
          "hot",
          "hard"
        ]
      },
      {
        "prompt_bn": "একটি দ্রুত ঘোড়া ও একটি ধীর হাঁস এখানে আছে।",
        "expected_en": "A fast horse and a slow duck are here.",
        "accepted_variants": [
          "A slow duck and a fast horse are here."
        ],
        "required_keywords": [
          "fast",
          "slow"
        ],
        "word_tiles": [
          "A",
          "fast",
          "horse",
          "and",
          "a",
          "slow",
          "duck",
          "are",
          "here",
          "tall",
          "short"
        ]
      },
      {
        "prompt_bn": "দুই বন্ধু একই বই পড়ে।",
        "expected_en": "Two friends read the same book.",
        "accepted_variants": [
          "Two friends have the same book."
        ],
        "required_keywords": [
          "same",
          "book"
        ],
        "word_tiles": [
          "Two",
          "friends",
          "read",
          "the",
          "same",
          "book",
          "new",
          "easy"
        ]
      }
    ]
  },
  {
    "unit_id": "u005",
    "capstone_index": 1,
    "episode_title_en": "Unit 5 Story 2: Two Different Cups on the Same Table",
    "episode_title_bn": "ইউনিট ৫ গল্প ২: একই টেবিলে দুটি আলাদা কাপ",
    "target_words": [
      "Clean",
      "Cold",
      "Different",
      "Dirty",
      "Easy",
      "Fast",
      "Full",
      "Good",
      "Hard",
      "Hot",
      "New",
      "Poor",
      "Rich",
      "Sad",
      "Safe",
      "Same",
      "Short",
      "Slow",
      "Small",
      "Tall"
    ],
    "story_lines": [
      {
        "en": "Two different cups sit on the same hard table.",
        "bn": "একই শক্ত টেবিলের ওপর দুটি আলাদা কাপ আছে।",
        "used_words": [
          "Different",
          "Same",
          "Hard"
        ]
      },
      {
        "en": "A tall cup has hot tea, and a small short cup has cold milk.",
        "bn": "লম্বা কাপটিতে গরম চা, এবং ছোট খাটো কাপটিতে ঠান্ডা দুধ আছে।",
        "used_words": [
          "Tall",
          "Hot",
          "Small",
          "Short",
          "Cold"
        ]
      },
      {
        "en": "A clean cloth sits near a dirty mat, and the wash is easy and fast.",
        "bn": "একটি পরিষ্কার কাপড় নোংরা মাদুরের কাছে আছে, এবং ধোয়াটা সহজ ও দ্রুত।",
        "used_words": [
          "Clean",
          "Dirty",
          "Easy",
          "Fast"
        ]
      },
      {
        "en": "A slow snail moves by a full bowl in the new safe yard.",
        "bn": "নতুন নিরাপদ উঠোনে একটি ভরা বাটির পাশে একটি ধীর শামুক চলে।",
        "used_words": [
          "Slow",
          "Full",
          "New",
          "Safe"
        ]
      },
      {
        "en": "A rich family gives good food to a poor sad neighbor.",
        "bn": "একটি ধনী পরিবার একজন দরিদ্র মন খারাপ প্রতিবেশীকে ভালো খাবার দেয়।",
        "used_words": [
          "Rich",
          "Good",
          "Poor",
          "Sad"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "গুণ নামের আগে (tall cup), সহজ অবস্থান (near / by / in), ও have/has ব্যবহার।",
      "rules_used": [
        {
          "rule_bn": "has / have",
          "en": "A tall cup has hot tea.",
          "bn": "লম্বা কাপটিতে গরম চা আছে।"
        },
        {
          "rule_bn": "the same",
          "en": "On the same hard table.",
          "bn": "একই শক্ত টেবিলের ওপর।"
        },
        {
          "rule_bn": "গুণ + নাম",
          "en": "A slow snail; a small cup.",
          "bn": "একটি ধীর শামুক; একটি ছোট কাপ।"
        },
        {
          "rule_bn": "SVO বাক্য",
          "en": "A rich family gives good food.",
          "bn": "একটি ধনী পরিবার ভালো খাবার দেয়।"
        }
      ],
      "easy_tip_bn": "\"hot\" বনাম \"cold\", \"rich\" বনাম \"poor\" — সহজ বিপরীত শব্দ!"
    },
    "conversions": [
      {
        "prompt_bn": "লম্বা কাপটিতে গরম চা আছে।",
        "expected_en": "The tall cup has hot tea.",
        "accepted_variants": [
          "A tall cup has hot tea."
        ],
        "required_keywords": [
          "tall",
          "hot"
        ],
        "word_tiles": [
          "The",
          "tall",
          "cup",
          "has",
          "hot",
          "tea",
          "cold",
          "short"
        ]
      },
      {
        "prompt_bn": "কাপটি পরিষ্কার এবং ধোয়াটা সহজ।",
        "expected_en": "The cup is clean and the wash is easy.",
        "accepted_variants": [
          "The cup is clean, and the wash is easy."
        ],
        "required_keywords": [
          "clean",
          "easy"
        ],
        "word_tiles": [
          "The",
          "cup",
          "is",
          "clean",
          "and",
          "the",
          "wash",
          "is",
          "easy",
          "dirty",
          "hard"
        ]
      },
      {
        "prompt_bn": "একই টেবিলে দুটি আলাদা কাপ আছে।",
        "expected_en": "Two different cups are on the same table.",
        "accepted_variants": [
          "There are two different cups on the same table."
        ],
        "required_keywords": [
          "different",
          "same"
        ],
        "word_tiles": [
          "Two",
          "different",
          "cups",
          "are",
          "on",
          "the",
          "same",
          "table",
          "slow",
          "safe"
        ]
      },
      {
        "prompt_bn": "ঘরটি নতুন ও নিরাপদ।",
        "expected_en": "The room is new and safe.",
        "accepted_variants": [
          "This room is new and safe."
        ],
        "required_keywords": [
          "new",
          "safe"
        ],
        "word_tiles": [
          "The",
          "room",
          "is",
          "new",
          "and",
          "safe",
          "rich",
          "poor"
        ]
      }
    ]
  },
  {
    "unit_id": "u006",
    "capstone_index": 0,
    "episode_title_en": "Unit 6 Story 1: Early Hello and Park Play",
    "episode_title_bn": "ইউনিট ৬ গল্প ১: ভোরের হ্যালো ও পার্কে খেলা",
    "target_words": [
      "Early",
      "Night",
      "Hello",
      "Name",
      "Ask",
      "Begin",
      "Bring",
      "Brush",
      "Cry",
      "Drive",
      "Find",
      "Finish",
      "Grow",
      "Hold",
      "Leave",
      "Lose",
      "Meet",
      "Pay",
      "Play",
      "Put"
    ],
    "story_lines": [
      {
        "en": "I wake early, brush teeth, and say hello with a bright name tag.",
        "bn": "আমি ভোরে উঠি, দাঁত মাজি এবং উজ্জ্বল নামের ট্যাগ নিয়ে হ্যালো বলি।",
        "used_words": [
          "Early",
          "Brush",
          "Hello",
          "Name"
        ]
      },
      {
        "en": "We begin a day, ask a friend for help, and bring a bag to the park.",
        "bn": "আমরা দিন শুরু করি, বন্ধুর সাহায্য চাই এবং পার্কে একটি ব্যাগ আনি।",
        "used_words": [
          "Begin",
          "Ask",
          "Bring"
        ]
      },
      {
        "en": "He can drive a car, meet friends, pay a coin, and put keys in a pocket.",
        "bn": "সে গাড়ি চালাতে পারে, বন্ধুদের সাথে দেখা করতে পারে, মুদ্রা দিতে পারে ও পকেটে চাবি রাখতে পারে।",
        "used_words": [
          "Drive",
          "Meet",
          "Pay",
          "Put"
        ]
      },
      {
        "en": "Kids play on grass, hold a ball, find a pen, and finish a fun game.",
        "bn": "বাচ্চারা ঘাসে খেলে, বল ধরে, কলম খুঁজে পায় এবং মজার খেলা শেষ করে।",
        "used_words": [
          "Play",
          "Hold",
          "Find",
          "Finish"
        ]
      },
      {
        "en": "Plants grow in sun, a baby can cry at night, we can lose a cap, and we leave with smiles.",
        "bn": "গাছ রোদে বাড়ে, শিশু রাতে কাঁদতে পারে, আমরা ক্যাপ হারাতে পারি, এবং আমরা হাসি নিয়ে ছাড়ি।",
        "used_words": [
          "Grow",
          "Cry",
          "Night",
          "Lose",
          "Leave"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "Unit 1–6 পর্যন্ত শেখা সব ১০টি A0 নিয়ম দিয়ে ২০টি সহজ ক্রিয়ার গল্প!",
      "rules_used": [
        {
          "rule_bn": "can + ক্রিয়া",
          "en": "He can drive a car.",
          "bn": "সে গাড়ি চালাতে পারে।"
        },
        {
          "rule_bn": "put ... in",
          "en": "Put keys in a pocket.",
          "bn": "পকেটে চাবি রাখা।"
        },
        {
          "rule_bn": "at night",
          "en": "A baby can cry at night.",
          "bn": "একটি শিশু রাতে কাঁদতে পারে।"
        },
        {
          "rule_bn": "SVO + and",
          "en": "Kids play and finish a game.",
          "bn": "বাচ্চারা খেলে ও খেলা শেষ করে।"
        }
      ],
      "easy_tip_bn": "Unit 6 শেষ! এবার সব ১০টি A0 নিয়ম তোমার হাতে!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি ভোরে উঠি এবং দাঁত মাজি।",
        "expected_en": "I wake early and brush teeth.",
        "accepted_variants": [
          "I wake early and brush."
        ],
        "required_keywords": [
          "early",
          "brush"
        ],
        "word_tiles": [
          "I",
          "wake",
          "early",
          "and",
          "brush",
          "teeth",
          "night",
          "cry"
        ]
      },
      {
        "prompt_bn": "আমরা পার্কে বন্ধুদের সাথে দেখা করি ও খেলি।",
        "expected_en": "We meet friends at the park and play.",
        "accepted_variants": [
          "We meet friends and play at the park."
        ],
        "required_keywords": [
          "meet",
          "play"
        ],
        "word_tiles": [
          "We",
          "meet",
          "friends",
          "at",
          "the",
          "park",
          "and",
          "play",
          "pay",
          "lose"
        ]
      },
      {
        "prompt_bn": "আমি পকেটে চাবি রাখি।",
        "expected_en": "I put keys in a pocket.",
        "accepted_variants": [
          "I put a key in the pocket."
        ],
        "required_keywords": [
          "put",
          "in"
        ],
        "word_tiles": [
          "I",
          "put",
          "keys",
          "in",
          "a",
          "pocket",
          "find",
          "hold"
        ]
      },
      {
        "prompt_bn": "সে একটি গাড়ি চালাতে পারে।",
        "expected_en": "He can drive a car.",
        "accepted_variants": [
          "She can drive a car."
        ],
        "required_keywords": [
          "can",
          "drive"
        ],
        "word_tiles": [
          "He",
          "can",
          "drive",
          "a",
          "car",
          "bring",
          "leave"
        ]
      }
    ]
  },
  {
    "unit_id": "u006",
    "capstone_index": 1,
    "episode_title_en": "Unit 6 Story 2: Busy Day From Begin to Leave",
    "episode_title_bn": "ইউনিট ৬ গল্প ২: শুরু থেকে বিদায় পর্যন্ত ব্যস্ত দিন",
    "target_words": [
      "Early",
      "Night",
      "Hello",
      "Name",
      "Ask",
      "Begin",
      "Bring",
      "Brush",
      "Cry",
      "Drive",
      "Find",
      "Finish",
      "Grow",
      "Hold",
      "Leave",
      "Lose",
      "Meet",
      "Pay",
      "Play",
      "Put"
    ],
    "story_lines": [
      {
        "en": "Early at dawn, we say hello, brush teeth, and begin a calm morning.",
        "bn": "ভোরে আমরা হ্যালো বলি, দাঁত মাজি এবং একটি শান্ত সকাল শুরু করি।",
        "used_words": [
          "Early",
          "Hello",
          "Brush",
          "Begin"
        ]
      },
      {
        "en": "Friends meet at the gate, ask a clear name, and bring apples in a bag.",
        "bn": "বন্ধুরা গেটে দেখা করে, স্পষ্ট নাম জিজ্ঞাসা করে এবং ব্যাগে আপেল আনে।",
        "used_words": [
          "Meet",
          "Ask",
          "Name",
          "Bring"
        ]
      },
      {
        "en": "They drive to a shop, pay cash, put bread in a box, and hold a warm cup.",
        "bn": "তারা দোকানে গাড়ি চালিয়ে যায়, নগদ দেয়, বাক্সে রুটি রাখে ও একটি উষ্ণ কাপ ধরে।",
        "used_words": [
          "Drive",
          "Pay",
          "Put",
          "Hold"
        ]
      },
      {
        "en": "We find a toy and play in the sun. Trees grow, and we finish a short page.",
        "bn": "আমরা একটি খেলনা খুঁজি এবং রোদে খেলি। গাছ বাড়ে, এবং আমরা একটি ছোট পাতা শেষ করি।",
        "used_words": [
          "Find",
          "Play",
          "Grow",
          "Finish"
        ]
      },
      {
        "en": "Kids can lose a shoe and cry at night, and we leave calm and glad.",
        "bn": "বাচ্চারা জুতো হারাতে ও রাতে কাঁদতে পারে, এবং আমরা শান্ত ও খুশি হয়ে ছাড়ি।",
        "used_words": [
          "Lose",
          "Cry",
          "Night",
          "Leave"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "সহজ ক্রিয়াপদ, and দিয়ে জোড়া, can সামর্থ্য এবং in/at অবস্থান।",
      "rules_used": [
        {
          "rule_bn": "at the gate",
          "en": "Friends meet at the gate.",
          "bn": "বন্ধুরা গেটে দেখা করে।"
        },
        {
          "rule_bn": "in a bag / box",
          "en": "Put bread in a box.",
          "bn": "বাক্সে রুটি রাখো।"
        },
        {
          "rule_bn": "can",
          "en": "Kids can lose a shoe.",
          "bn": "বাচ্চারা জুতো হারাতে পারে।"
        },
        {
          "rule_bn": "SVO + SVO",
          "en": "We find a toy and play.",
          "bn": "আমরা একটি খেলনা খুঁজি ও খেলি।"
        }
      ],
      "easy_tip_bn": "\"put ... in\" ও \"at night\" — দুটিই প্রতিদিন খুব কাজে লাগে!"
    },
    "conversions": [
      {
        "prompt_bn": "তারা দোকানে মুদ্রা দেয়।",
        "expected_en": "They pay coins at the shop.",
        "accepted_variants": [
          "They pay a coin at the shop."
        ],
        "required_keywords": [
          "pay",
          "shop"
        ],
        "word_tiles": [
          "They",
          "pay",
          "coins",
          "at",
          "the",
          "shop",
          "play",
          "meet"
        ]
      },
      {
        "prompt_bn": "গাছগুলো রোদে বেড়ে ওঠে।",
        "expected_en": "Trees grow in the sun.",
        "accepted_variants": [
          "The trees grow in the sun."
        ],
        "required_keywords": [
          "grow",
          "sun"
        ],
        "word_tiles": [
          "Trees",
          "grow",
          "in",
          "the",
          "sun",
          "leave",
          "lose"
        ]
      },
      {
        "prompt_bn": "সে একটি ব্যাগ আনতে পারে।",
        "expected_en": "She can bring a bag.",
        "accepted_variants": [
          "He can bring a bag."
        ],
        "required_keywords": [
          "can",
          "bring"
        ],
        "word_tiles": [
          "She",
          "can",
          "bring",
          "a",
          "bag",
          "cry",
          "ask"
        ]
      },
      {
        "prompt_bn": "একটি শিশু রাতে কাঁদতে পারে।",
        "expected_en": "A baby can cry at night.",
        "accepted_variants": [
          "The baby can cry at night."
        ],
        "required_keywords": [
          "cry",
          "night"
        ],
        "word_tiles": [
          "A",
          "baby",
          "can",
          "cry",
          "at",
          "night",
          "early",
          "hello"
        ]
      }
    ]
  },
  {
    "unit_id": "u007",
    "capstone_index": 0,
    "episode_title_en": "Unit 7 Story 1: Friends Sing, Eat, and Win",
    "episode_title_bn": "ইউনিট ৭ গল্প ১: বন্ধুরা গায়, খায় ও জেতে",
    "target_words": [
      "Send",
      "Sing",
      "Study",
      "Tell",
      "Try",
      "Understand",
      "Wake",
      "Win",
      "Work",
      "Come",
      "Drink",
      "Eat",
      "Give",
      "Go",
      "Hear",
      "Help",
      "Know",
      "Like",
      "Listen",
      "Make"
    ],
    "story_lines": [
      {
        "en": "I wake early, go to class, study well, and work with calm focus.",
        "bn": "আমি ভোরে উঠি, ক্লাসে যাই, ভালোভাবে পড়ি এবং শান্ত মনোযোগে কাজ করি।",
        "used_words": [
          "Wake",
          "Go",
          "Study",
          "Work"
        ]
      },
      {
        "en": "Friends come, understand a clear word, listen, and help in a team.",
        "bn": "বন্ধুরা আসে, স্পষ্ট শব্দ বোঝে, শোনে এবং দলে সাহায্য করে।",
        "used_words": [
          "Come",
          "Understand",
          "Listen",
          "Help"
        ]
      },
      {
        "en": "We know the way, make nice cards, send a note, and tell a fun story.",
        "bn": "আমরা পথ জানি, সুন্দর কার্ড বানাই, নোট পাঠাই এবং মজার গল্প বলি।",
        "used_words": [
          "Know",
          "Make",
          "Send",
          "Tell"
        ]
      },
      {
        "en": "They like warm songs, sing, hear a bright bird, try a game, and win.",
        "bn": "তারা উষ্ণ গান পছন্দ করে, গায়, উজ্জ্বল পাখি শোনে, খেলা চেষ্টা করে ও জেতে।",
        "used_words": [
          "Like",
          "Sing",
          "Hear",
          "Try",
          "Win"
        ]
      },
      {
        "en": "At noon we eat warm rice, drink cool water, and give sweet fruit.",
        "bn": "দুপুরে আমরা গরম ভাত খাই, ঠান্ডা পানি পান করি ও মিষ্টি ফল দিই।",
        "used_words": [
          "Eat",
          "Drink",
          "Give"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "শুধু সহজ বর্তমান কাল, and দিয়ে জোড়া, ও in/at/with ব্যবহার করে ২০টি ক্রিয়ার গল্প।",
      "rules_used": [
        {
          "rule_bn": "Subject + Verb",
          "en": "I wake early and study well.",
          "bn": "আমি ভোরে উঠি ও ভালো পড়ি।"
        },
        {
          "rule_bn": "like + নাম",
          "en": "They like warm songs.",
          "bn": "তারা উষ্ণ গান পছন্দ করে।"
        },
        {
          "rule_bn": "go / come + to",
          "en": "Go to class.",
          "bn": "ক্লাসে যাই।"
        },
        {
          "rule_bn": "in / at",
          "en": "At noon we eat warm rice.",
          "bn": "দুপুরে আমরা গরম ভাত খাই।"
        }
      ],
      "easy_tip_bn": "\"like + নাম\" — ছোট সহজ বাক্য বানাও!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি ভোরে উঠি ও ভালোভাবে পড়ি।",
        "expected_en": "I wake early and study well.",
        "accepted_variants": [
          "I wake early and study."
        ],
        "required_keywords": [
          "wake",
          "study"
        ],
        "word_tiles": [
          "I",
          "wake",
          "early",
          "and",
          "study",
          "well",
          "send",
          "win"
        ]
      },
      {
        "prompt_bn": "তারা উষ্ণ গান পছন্দ করে।",
        "expected_en": "They like warm songs.",
        "accepted_variants": [
          "We like warm songs."
        ],
        "required_keywords": [
          "like",
          "songs"
        ],
        "word_tiles": [
          "They",
          "like",
          "warm",
          "songs",
          "tell",
          "try"
        ]
      },
      {
        "prompt_bn": "আমরা গরম ভাত খাই ও পানি পান করি।",
        "expected_en": "We eat warm rice and drink water.",
        "accepted_variants": [
          "We eat rice and drink water."
        ],
        "required_keywords": [
          "eat",
          "drink"
        ],
        "word_tiles": [
          "We",
          "eat",
          "warm",
          "rice",
          "and",
          "drink",
          "water",
          "give",
          "go"
        ]
      },
      {
        "prompt_bn": "বন্ধুরা আসে এবং সাহায্য করে।",
        "expected_en": "Friends come and help.",
        "accepted_variants": [
          "The friends come and help."
        ],
        "required_keywords": [
          "come",
          "help"
        ],
        "word_tiles": [
          "Friends",
          "come",
          "and",
          "help",
          "hear",
          "know"
        ]
      }
    ]
  },
  {
    "unit_id": "u007",
    "capstone_index": 1,
    "episode_title_en": "Unit 7 Story 2: Music and Kind Help",
    "episode_title_bn": "ইউনিট ৭ গল্প ২: গান ও সদয় সাহায্য",
    "target_words": [
      "Send",
      "Sing",
      "Study",
      "Tell",
      "Try",
      "Understand",
      "Wake",
      "Win",
      "Work",
      "Come",
      "Drink",
      "Eat",
      "Give",
      "Go",
      "Hear",
      "Help",
      "Know",
      "Like",
      "Listen",
      "Make"
    ],
    "story_lines": [
      {
        "en": "We wake, eat bread, drink tea, and go to the bright park.",
        "bn": "আমরা উঠি, রুটি খাই, চা পান করি এবং উজ্জ্বল পার্কে যাই।",
        "used_words": [
          "Wake",
          "Eat",
          "Drink",
          "Go"
        ]
      },
      {
        "en": "Good friends come, give help, listen well, and hear sweet birds.",
        "bn": "ভালো বন্ধুরা আসে, সাহায্য দেয়, ভালোভাবে শোনে এবং মিষ্টি পাখিদের শোনে।",
        "used_words": [
          "Come",
          "Give",
          "Help",
          "Listen",
          "Hear"
        ]
      },
      {
        "en": "We know a nice tune, sing together, like calm fun, and make smiles.",
        "bn": "আমরা একটি সুন্দর সুর জানি, একসাথে গাই, শান্ত আনন্দ পছন্দ করি এবং হাসি ফোটাই।",
        "used_words": [
          "Know",
          "Sing",
          "Like",
          "Make"
        ]
      },
      {
        "en": "They study a map, work fast, understand every line, and tell a story.",
        "bn": "তারা একটি মানচিত্র পড়ে, দ্রুত কাজ করে, প্রতিটি লাইন বোঝে ও গল্প বলে।",
        "used_words": [
          "Study",
          "Work",
          "Understand",
          "Tell"
        ]
      },
      {
        "en": "We send warm notes, try a new race, and win with joy.",
        "bn": "আমরা উষ্ণ নোট পাঠাই, নতুন দৌড় চেষ্টা করি এবং আনন্দে জিতি।",
        "used_words": [
          "Send",
          "Try",
          "Win"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "We / They + সহজ কাজ এবং ছোট preposition (to / with) দিয়ে তৈরি স্বাভাবিক গল্প।",
      "rules_used": [
        {
          "rule_bn": "SVO তালিকা",
          "en": "We wake, eat bread, and drink tea.",
          "bn": "আমরা উঠি, রুটি খাই ও চা পান করি।"
        },
        {
          "rule_bn": "with + নাম",
          "en": "We win with joy.",
          "bn": "আমরা আনন্দে জিতি।"
        },
        {
          "rule_bn": "know / like",
          "en": "We know a nice tune.",
          "bn": "আমরা একটি সুন্দর সুর জানি।"
        },
        {
          "rule_bn": "understand",
          "en": "They understand every line.",
          "bn": "তারা প্রতিটি লাইন বোঝে।"
        }
      ],
      "easy_tip_bn": "কাজগুলো পরপর বলতে কমা আর শেষে \"and\" দাও!"
    },
    "conversions": [
      {
        "prompt_bn": "আমরা একসাথে গান গাই ও পাখিদের শুনি।",
        "expected_en": "We sing together and hear birds.",
        "accepted_variants": [
          "We sing and hear birds."
        ],
        "required_keywords": [
          "sing",
          "hear"
        ],
        "word_tiles": [
          "We",
          "sing",
          "together",
          "and",
          "hear",
          "birds",
          "work",
          "win"
        ]
      },
      {
        "prompt_bn": "আমি একটি সুন্দর কার্ড বানাই।",
        "expected_en": "I make a nice card.",
        "accepted_variants": [
          "I make a card."
        ],
        "required_keywords": [
          "make",
          "card"
        ],
        "word_tiles": [
          "I",
          "make",
          "a",
          "nice",
          "card",
          "send",
          "tell"
        ]
      },
      {
        "prompt_bn": "তারা সহজ গল্পটি বোঝে।",
        "expected_en": "They understand the easy story.",
        "accepted_variants": [
          "They understand a story."
        ],
        "required_keywords": [
          "understand",
          "story"
        ],
        "word_tiles": [
          "They",
          "understand",
          "the",
          "easy",
          "story",
          "try",
          "wake"
        ]
      },
      {
        "prompt_bn": "আমরা পথ জানি এবং সাহায্য দিই।",
        "expected_en": "We know the way and give help.",
        "accepted_variants": [
          "We know the way and help."
        ],
        "required_keywords": [
          "know",
          "give"
        ],
        "word_tiles": [
          "We",
          "know",
          "the",
          "way",
          "and",
          "give",
          "help",
          "go",
          "eat"
        ]
      }
    ]
  },
  {
    "unit_id": "u008",
    "capstone_index": 0,
    "episode_title_en": "Unit 8 Story 1: Months of Walk and Rest",
    "episode_title_bn": "ইউনিট ৮ গল্প ১: হাঁটা ও বিশ্রামের মাসগুলো",
    "target_words": [
      "Need",
      "Open",
      "Run",
      "Sit",
      "Sleep",
      "Speak",
      "Stop",
      "Take",
      "Walk",
      "Want",
      "Write",
      "April",
      "August",
      "December",
      "February",
      "January",
      "July",
      "June",
      "March",
      "May"
    ],
    "story_lines": [
      {
        "en": "In January, February, and December, I need a coat, open a door, and sit in warm sun.",
        "bn": "জানুয়ারি, ফেব্রুয়ারি ও ডিসেম্বরে আমার একটি কোট দরকার, আমি দরজা খুলি ও উষ্ণ রোদে বসি।",
        "used_words": [
          "January",
          "February",
          "December",
          "Need",
          "Open",
          "Sit"
        ]
      },
      {
        "en": "In March and April, kids walk, run fast, stop by trees, and speak calmly.",
        "bn": "মার্চ ও এপ্রিলে বাচ্চারা হাঁটে, দ্রুত দৌড়ায়, গাছের পাশে থামে ও শান্তভাবে কথা বলে।",
        "used_words": [
          "March",
          "April",
          "Walk",
          "Run",
          "Stop",
          "Speak"
        ]
      },
      {
        "en": "In May, June, and July, I want cool fruit, take a bottle, and write notes.",
        "bn": "মে, জুন ও জুলাইয়ে আমি ঠান্ডা ফল চাই, একটি বোতল নিই ও নোট লিখি।",
        "used_words": [
          "May",
          "June",
          "July",
          "Want",
          "Take",
          "Write"
        ]
      },
      {
        "en": "In August, rain is calm on green grass, and birds rest in tall trees.",
        "bn": "আগস্টে সবুজ ঘাসে বৃষ্টি শান্ত থাকে, এবং পাখিরা উঁচু গাছে বিশ্রাম নেয়।",
        "used_words": [
          "August"
        ]
      },
      {
        "en": "At night, we sleep well in a safe, clean room.",
        "bn": "রাতে আমরা একটি নিরাপদ ও পরিষ্কার ঘরে ভালো ঘুমাই।",
        "used_words": [
          "Sleep"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "মাসের আগে \"in\", \"need / want + নাম\", এবং সহজ SVO বাক্যের সুন্দর ব্যবহার।",
      "rules_used": [
        {
          "rule_bn": "in + মাস",
          "en": "In January, I need a coat.",
          "bn": "জানুয়ারিতে আমার একটি কোট দরকার।"
        },
        {
          "rule_bn": "need / want + নাম",
          "en": "I want cool fruit.",
          "bn": "আমি ঠান্ডা ফল চাই।"
        },
        {
          "rule_bn": "on / in / at",
          "en": "At night, we sleep well.",
          "bn": "রাতে আমরা ভালো ঘুমাই।"
        },
        {
          "rule_bn": "Plural + Verb",
          "en": "Kids walk and run fast.",
          "bn": "বাচ্চারা হাঁটে ও দ্রুত দৌড়ায়।"
        }
      ],
      "easy_tip_bn": "\"in January\", \"in May\", \"in August\" — মাসের আগে সবসময় \"in\"!"
    },
    "conversions": [
      {
        "prompt_bn": "জানুয়ারি মাসে আমার একটি কোট দরকার।",
        "expected_en": "I need a coat in January.",
        "accepted_variants": [
          "In January I need a coat."
        ],
        "required_keywords": [
          "need",
          "coat",
          "january"
        ],
        "word_tiles": [
          "I",
          "need",
          "a",
          "coat",
          "in",
          "January",
          "may",
          "july"
        ]
      },
      {
        "prompt_bn": "মে মাসে আমি ঠান্ডা ফল চাই।",
        "expected_en": "I want cool fruit in May.",
        "accepted_variants": [
          "In May I want cool fruit."
        ],
        "required_keywords": [
          "want",
          "fruit",
          "may"
        ],
        "word_tiles": [
          "I",
          "want",
          "cool",
          "fruit",
          "in",
          "May",
          "june",
          "march"
        ]
      },
      {
        "prompt_bn": "আমরা পার্কে হাঁটি এবং শান্তভাবে কথা বলি।",
        "expected_en": "We walk in the park and speak calmly.",
        "accepted_variants": [
          "We walk and speak calmly in the park."
        ],
        "required_keywords": [
          "walk",
          "speak"
        ],
        "word_tiles": [
          "We",
          "walk",
          "in",
          "the",
          "park",
          "and",
          "speak",
          "calmly",
          "stop",
          "run"
        ]
      },
      {
        "prompt_bn": "রাতে আমরা ভালো ঘুমাই।",
        "expected_en": "We sleep well at night.",
        "accepted_variants": [
          "At night we sleep well."
        ],
        "required_keywords": [
          "sleep",
          "night"
        ],
        "word_tiles": [
          "We",
          "sleep",
          "well",
          "at",
          "night",
          "open",
          "take"
        ]
      }
    ]
  },
  {
    "unit_id": "u008",
    "capstone_index": 1,
    "episode_title_en": "Unit 8 Story 2: Write Notes Every Month",
    "episode_title_bn": "ইউনিট ৮ গল্প ২: প্রতি মাসে নোট লেখা",
    "target_words": [
      "Need",
      "Open",
      "Run",
      "Sit",
      "Sleep",
      "Speak",
      "Stop",
      "Take",
      "Walk",
      "Want",
      "Write",
      "April",
      "August",
      "December",
      "February",
      "January",
      "July",
      "June",
      "March",
      "May"
    ],
    "story_lines": [
      {
        "en": "I write a clean page in January, February, March, and April.",
        "bn": "আমি জানুয়ারি, ফেব্রুয়ারি, মার্চ ও এপ্রিলে একটি পরিষ্কার পাতা লিখি।",
        "used_words": [
          "Write",
          "January",
          "February",
          "March",
          "April"
        ]
      },
      {
        "en": "In May and June, friends walk in the sun, stop at the lake, and sit on a mat.",
        "bn": "মে ও জুনে বন্ধুরা রোদে হাঁটে, হ্রদে থামে ও মাদুরে বসে।",
        "used_words": [
          "May",
          "June",
          "Walk",
          "Stop",
          "Sit"
        ]
      },
      {
        "en": "In July and August, we take a cup, open a box, and want fresh rice.",
        "bn": "জুলাই ও আগস্টে আমরা একটি কাপ নিই, বাক্স খুলি ও তাজা ভাত চাই।",
        "used_words": [
          "July",
          "August",
          "Take",
          "Open",
          "Want"
        ]
      },
      {
        "en": "We need cold water for a long run in warm sun.",
        "bn": "উষ্ণ রোদে দীর্ঘ দৌড়ের জন্য আমাদের ঠান্ডা পানি দরকার।",
        "used_words": [
          "Need",
          "Run"
        ]
      },
      {
        "en": "In December, we speak softly and sleep early at night.",
        "bn": "ডিসেম্বরে আমরা নরম করে কথা বলি ও রাতে তাড়াতাড়ি ঘুমাই।",
        "used_words": [
          "December",
          "Speak",
          "Sleep"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "in + মাস, want / need + নাম, ও সহজ বর্তমান কালের কাজগুলো জুড়ে তৈরি গল্প।",
      "rules_used": [
        {
          "rule_bn": "in + মাস",
          "en": "In May and June, friends walk.",
          "bn": "মে ও জুনে বন্ধুরা হাঁটে।"
        },
        {
          "rule_bn": "SVO তালিকা",
          "en": "We take a cup and open a box.",
          "bn": "আমরা একটি কাপ নিই ও বাক্স খুলি।"
        },
        {
          "rule_bn": "need + নাম",
          "en": "We need cold water.",
          "bn": "আমাদের ঠান্ডা পানি দরকার।"
        },
        {
          "rule_bn": "at night",
          "en": "We sleep early at night.",
          "bn": "আমরা রাতে তাড়াতাড়ি ঘুমাই।"
        }
      ],
      "easy_tip_bn": "\"want\" ও \"need\"-এর পরে সরাসরি জিনিসের নাম দাও!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি জুলাই মাসে একটি পাতা লিখি।",
        "expected_en": "I write a page in July.",
        "accepted_variants": [
          "In July I write a page."
        ],
        "required_keywords": [
          "write",
          "july"
        ],
        "word_tiles": [
          "I",
          "write",
          "a",
          "page",
          "in",
          "July",
          "june",
          "may"
        ]
      },
      {
        "prompt_bn": "আমরা বাক্সটি খুলি ও একটি কাপ নিই।",
        "expected_en": "We open the box and take a cup.",
        "accepted_variants": [
          "We open a box and take a cup."
        ],
        "required_keywords": [
          "open",
          "take"
        ],
        "word_tiles": [
          "We",
          "open",
          "the",
          "box",
          "and",
          "take",
          "a",
          "cup",
          "stop",
          "sit"
        ]
      },
      {
        "prompt_bn": "ডিসেম্বর মাসে তারা তাড়াতাড়ি ঘুমায়।",
        "expected_en": "They sleep early in December.",
        "accepted_variants": [
          "In December they sleep early."
        ],
        "required_keywords": [
          "sleep",
          "december"
        ],
        "word_tiles": [
          "They",
          "sleep",
          "early",
          "in",
          "December",
          "august",
          "april"
        ]
      },
      {
        "prompt_bn": "আমাদের ঠান্ডা পানি দরকার।",
        "expected_en": "We need cold water.",
        "accepted_variants": [
          "We need the cold water."
        ],
        "required_keywords": [
          "need",
          "water"
        ],
        "word_tiles": [
          "We",
          "need",
          "cold",
          "water",
          "run",
          "speak"
        ]
      }
    ]
  },
  {
    "unit_id": "u009",
    "capstone_index": 0,
    "episode_title_en": "Unit 9 Story 1: Cool Watch in Autumn",
    "episode_title_bn": "ইউনিট ৯ গল্প ১: শরতের শীতল হাতঘড়ি",
    "target_words": [
      "November",
      "October",
      "September",
      "Watch",
      "Bright",
      "Busy",
      "Cheap",
      "Cool",
      "False",
      "Fat",
      "High",
      "Kind",
      "Long",
      "Low",
      "Nice",
      "Soft",
      "Strong",
      "Thick",
      "Thin",
      "True"
    ],
    "story_lines": [
      {
        "en": "In September, October, and November, cool wind and bright sun fill the day.",
        "bn": "সেপ্টেম্বর, অক্টোবর ও নভেম্বরে শীতল বাতাস ও উজ্জ্বল রোদ দিনটি ভরিয়ে দেয়।",
        "used_words": [
          "September",
          "October",
          "November",
          "Cool",
          "Bright"
        ]
      },
      {
        "en": "A kind man wears a cheap watch on a busy, long road.",
        "bn": "একজন দয়ালু মানুষ ব্যস্ত ও লম্বা রাস্তায় একটি সস্তা হাতঘড়ি পরেন।",
        "used_words": [
          "Kind",
          "Cheap",
          "Watch",
          "Busy",
          "Long"
        ]
      },
      {
        "en": "A fat cat sleeps on a soft mat by a low bench and a high wall.",
        "bn": "একটি মোটা বিড়াল নিচু বেঞ্চ ও উঁচু দেয়ালের পাশে নরম মাদুরে ঘুমায়।",
        "used_words": [
          "Fat",
          "Soft",
          "Low",
          "High"
        ]
      },
      {
        "en": "A thick rope is strong, and a thin stick is nice for small art.",
        "bn": "একটি মোটা দড়ি শক্তিশালী, এবং পাতলা কাঠি ছোট শিল্পের জন্য সুন্দর।",
        "used_words": [
          "Thick",
          "Strong",
          "Thin",
          "Nice"
        ]
      },
      {
        "en": "A true word builds trust, and a false word brings harm.",
        "bn": "একটি সত্য কথা বিশ্বাস গড়ে তোলে, এবং একটি মিথ্যা কথা ক্ষতি আনে।",
        "used_words": [
          "True",
          "False"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "রঙ ও গুণ (bright, cool, soft, strong), বিপরীত জোড়া (high/low, true/false), এবং মাস (in September)।",
      "rules_used": [
        {
          "rule_bn": "গুণ + নাম",
          "en": "A cheap watch on a long road.",
          "bn": "একটি লম্বা রাস্তায় সস্তা হাতঘড়ি।"
        },
        {
          "rule_bn": "বিপরীত গুণ",
          "en": "Thick rope; thin stick.",
          "bn": "মোটা দড়ি; পাতলা কাঠি।"
        },
        {
          "rule_bn": "is + গুণ",
          "en": "A thick rope is strong.",
          "bn": "একটি মোটা দড়ি শক্তিশালী।"
        },
        {
          "rule_bn": "in + মাস",
          "en": "In September and October.",
          "bn": "সেপ্টেম্বর ও অক্টোবরে।"
        }
      ],
      "easy_tip_bn": "\"thick / thin\", \"high / low\", \"true / false\" — জোড়া করে মনে রেখো!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি দয়ালু মানুষ একটি সস্তা হাতঘড়ি পরেন।",
        "expected_en": "A kind man wears a cheap watch.",
        "accepted_variants": [
          "The kind man wears a cheap watch."
        ],
        "required_keywords": [
          "kind",
          "cheap",
          "watch"
        ],
        "word_tiles": [
          "A",
          "kind",
          "man",
          "wears",
          "a",
          "cheap",
          "watch",
          "busy",
          "bright"
        ]
      },
      {
        "prompt_bn": "দেয়ালটি উঁচু ও বেঞ্চটি নিচু।",
        "expected_en": "The wall is high and the bench is low.",
        "accepted_variants": [
          "The wall is high, and the bench is low."
        ],
        "required_keywords": [
          "high",
          "low"
        ],
        "word_tiles": [
          "The",
          "wall",
          "is",
          "high",
          "and",
          "the",
          "bench",
          "is",
          "low",
          "long",
          "soft"
        ]
      },
      {
        "prompt_bn": "মোটা দড়িটি শক্তিশালী।",
        "expected_en": "The thick rope is strong.",
        "accepted_variants": [
          "A thick rope is strong."
        ],
        "required_keywords": [
          "thick",
          "strong"
        ],
        "word_tiles": [
          "The",
          "thick",
          "rope",
          "is",
          "strong",
          "thin",
          "true"
        ]
      },
      {
        "prompt_bn": "সত্য কথাটি ভালো।",
        "expected_en": "The true word is good.",
        "accepted_variants": [
          "A true word is good."
        ],
        "required_keywords": [
          "true",
          "good"
        ],
        "word_tiles": [
          "The",
          "true",
          "word",
          "is",
          "good",
          "false",
          "fat"
        ]
      }
    ]
  },
  {
    "unit_id": "u009",
    "capstone_index": 1,
    "episode_title_en": "Unit 9 Story 2: Soft Mat and Strong Rope",
    "episode_title_bn": "ইউনিট ৯ গল্প ২: নরম মাদুর ও শক্তিশালী দড়ি",
    "target_words": [
      "November",
      "October",
      "September",
      "Watch",
      "Bright",
      "Busy",
      "Cheap",
      "Cool",
      "False",
      "Fat",
      "High",
      "Kind",
      "Long",
      "Low",
      "Nice",
      "Soft",
      "Strong",
      "Thick",
      "Thin",
      "True"
    ],
    "story_lines": [
      {
        "en": "On a busy day in September, a bright watch sits on a thick book.",
        "bn": "সেপ্টেম্বরের একটি ব্যস্ত দিনে একটি উজ্জ্বল হাতঘড়ি একটি মোটা বইয়ের ওপর আছে।",
        "used_words": [
          "Busy",
          "September",
          "Bright",
          "Watch",
          "Thick"
        ]
      },
      {
        "en": "In October and November, cool wind moves over high hills and low grass.",
        "bn": "অক্টোবর ও নভেম্বরে শীতল বাতাস উঁচু পাহাড় ও নিচু ঘাসের ওপর বয়ে যায়।",
        "used_words": [
          "October",
          "November",
          "Cool",
          "High",
          "Low"
        ]
      },
      {
        "en": "A fat dog sits on a soft, cheap rug on a long bench.",
        "bn": "একটি মোটা কুকুর লম্বা বেঞ্চের ওপর নরম, সস্তা মাদুরে বসে।",
        "used_words": [
          "Fat",
          "Soft",
          "Cheap",
          "Long"
        ]
      },
      {
        "en": "A strong box holds a thin cup and a nice pink bowl.",
        "bn": "একটি শক্তিশালী বাক্সে একটি পাতলা কাপ ও একটি সুন্দর গোলাপি বাটি থাকে।",
        "used_words": [
          "Strong",
          "Thin",
          "Nice"
        ]
      },
      {
        "en": "A kind friend tells a true story, and a false tale is bad.",
        "bn": "একজন দয়ালু বন্ধু একটি সত্য গল্প বলে, এবং একটি মিথ্যা গল্প খারাপ।",
        "used_words": [
          "Kind",
          "True",
          "False"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "নামের আগে একাধিক গুণ (soft, cheap rug), এবং সহজ is/has/holds বাক্য।",
      "rules_used": [
        {
          "rule_bn": "মাসের আগে in",
          "en": "In October and November.",
          "bn": "অক্টোবর ও নভেম্বরে।"
        },
        {
          "rule_bn": "একাধিক গুণ",
          "en": "A soft, cheap rug.",
          "bn": "একটি নরম, সস্তা মাদুর।"
        },
        {
          "rule_bn": "বস্তুর কাজ",
          "en": "A strong box holds a thin cup.",
          "bn": "একটি শক্ত বাক্সে পাতলা কাপ থাকে।"
        },
        {
          "rule_bn": "নাম + is + গুণ",
          "en": "The watch is bright.",
          "bn": "হাতঘড়িটি উজ্জ্বল।"
        }
      ],
      "easy_tip_bn": "একসাথে দুটি গুণ লিখলে মাঝখানে কমা বসাও!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি মোটা কুকুর নরম মাদুরে বসে।",
        "expected_en": "A fat dog sits on a soft mat.",
        "accepted_variants": [
          "The fat dog sits on the soft mat."
        ],
        "required_keywords": [
          "fat",
          "soft"
        ],
        "word_tiles": [
          "A",
          "fat",
          "dog",
          "sits",
          "on",
          "a",
          "soft",
          "mat",
          "cheap",
          "nice"
        ]
      },
      {
        "prompt_bn": "রাস্তাটি লম্বা ও সুন্দর।",
        "expected_en": "The road is long and nice.",
        "accepted_variants": [
          "The road is long, and nice."
        ],
        "required_keywords": [
          "long",
          "nice"
        ],
        "word_tiles": [
          "The",
          "road",
          "is",
          "long",
          "and",
          "nice",
          "high",
          "low"
        ]
      },
      {
        "prompt_bn": "শক্ত বাক্সটিতে একটি পাতলা কাপ থাকে।",
        "expected_en": "The strong box holds a thin cup.",
        "accepted_variants": [
          "A strong box holds a thin cup."
        ],
        "required_keywords": [
          "strong",
          "thin"
        ],
        "word_tiles": [
          "The",
          "strong",
          "box",
          "holds",
          "a",
          "thin",
          "cup",
          "thick",
          "watch"
        ]
      },
      {
        "prompt_bn": "নভেম্বরে আবহাওয়া শীতল।",
        "expected_en": "The day is cool in November.",
        "accepted_variants": [
          "In November the day is cool."
        ],
        "required_keywords": [
          "cool",
          "november"
        ],
        "word_tiles": [
          "The",
          "day",
          "is",
          "cool",
          "in",
          "November",
          "busy",
          "bright"
        ]
      }
    ]
  },
  {
    "unit_id": "u010",
    "capstone_index": 0,
    "episode_title_en": "Unit 10 Story 1: A Kind Family Gives Support",
    "episode_title_bn": "ইউনিট ১০ গল্প ১: একটি দয়ালু পরিবারের সমর্থন",
    "target_words": [
      "Ugly",
      "Warm",
      "Young",
      "Human",
      "Nephew",
      "Support",
      "Turn into",
      "Wrong",
      "Student",
      "Pull",
      "Push",
      "Lost",
      "Aunt",
      "Baby",
      "Boy",
      "Brother",
      "Child",
      "Children",
      "Daughter",
      "Family"
    ],
    "story_lines": [
      {
        "en": "A kind family lives in a warm house with a brother, a daughter, an aunt, and a young nephew.",
        "bn": "একজন ভাই, একজন মেয়ে, একজন খালা ও একজন তরুণ ভাইপো নিয়ে একটি দয়ালু পরিবার একটি উষ্ণ বাড়িতে থাকে।",
        "used_words": [
          "Family",
          "Warm",
          "Brother",
          "Daughter",
          "Aunt",
          "Young",
          "Nephew"
        ]
      },
      {
        "en": "A student and a boy help a small child, happy children, and a calm baby.",
        "bn": "একজন শিক্ষার্থী ও একটি ছেলে একজন ছোট শিশু, খুশি বাচ্চাদের ও একজন শান্ত শিশুকে সাহায্য করে।",
        "used_words": [
          "Student",
          "Boy",
          "Child",
          "Children",
          "Baby"
        ]
      },
      {
        "en": "They pull a cart and push a door and find a lost red cap.",
        "bn": "একটি হারিয়ে যাওয়া লাল ক্যাপ খুঁজতে তারা একটি গাড়ি টানে, দরজা ঠেলে ও তা খুঁজে পায়।",
        "used_words": [
          "Pull",
          "Push",
          "Lost"
        ]
      },
      {
        "en": "An ugly box and a wrong step turn into a nice lesson with kind support.",
        "bn": "একটি কুৎসিত বাক্স ও ভুল পদক্ষেপ সদয় সমর্থনে একটি সুন্দর পাঠে পরিণত হয়।",
        "used_words": [
          "Ugly",
          "Wrong",
          "Turn into",
          "Support"
        ]
      },
      {
        "en": "Every human can share warm help at home.",
        "bn": "প্রতিটি মানুষ বাসায় উষ্ণ সাহায্য ভাগ করতে পারে।",
        "used_words": [
          "Human",
          "Warm"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "child/children বহুবচন, turn into, an ugly/aunt স্বরধ্বনি নিয়ম, ও সব ১০টি A0 নিয়ম।",
      "rules_used": [
        {
          "rule_bn": "স্বরধ্বনির আগে an",
          "en": "An aunt; an ugly box.",
          "bn": "একজন খালা; একটি কুৎসিত বাক্স।"
        },
        {
          "rule_bn": "child → children",
          "en": "A child and happy children.",
          "bn": "একজন শিশু ও খুশি বাচ্চারা।"
        },
        {
          "rule_bn": "turn into",
          "en": "Turn into a nice lesson.",
          "bn": "একটি সুন্দর পাঠে পরিণত হয়।"
        },
        {
          "rule_bn": "can + ক্রিয়া",
          "en": "Every human can share warm help.",
          "bn": "প্রতিটি মানুষ উষ্ণ সাহায্য ভাগ করতে পারে।"
        }
      ],
      "easy_tip_bn": "\"aunt\" ও \"ugly\" — দুটির শুরুতেই স্বরধ্বনি, তাই আগে \"an\"!"
    },
    "conversions": [
      {
        "prompt_bn": "একজন খালা একটি ছোট শিশুকে সাহায্য করেন।",
        "expected_en": "An aunt helps a small child.",
        "accepted_variants": [
          "The aunt helps a small child."
        ],
        "required_keywords": [
          "aunt",
          "child"
        ],
        "word_tiles": [
          "An",
          "aunt",
          "helps",
          "a",
          "small",
          "child",
          "baby",
          "boy"
        ]
      },
      {
        "prompt_bn": "খুশি বাচ্চারা গাড়িটি টানে ও ঠেলে।",
        "expected_en": "Happy children pull and push the cart.",
        "accepted_variants": [
          "The children pull and push the cart."
        ],
        "required_keywords": [
          "children",
          "pull",
          "push"
        ],
        "word_tiles": [
          "Happy",
          "children",
          "pull",
          "and",
          "push",
          "the",
          "cart",
          "lost",
          "wrong"
        ]
      },
      {
        "prompt_bn": "একটি ভুল পদক্ষেপ ভালো পাঠে পরিণত হয়।",
        "expected_en": "A wrong step turns into a good lesson.",
        "accepted_variants": [
          "A wrong step can turn into a good lesson."
        ],
        "required_keywords": [
          "wrong",
          "lesson"
        ],
        "word_tiles": [
          "A",
          "wrong",
          "step",
          "turns",
          "into",
          "a",
          "good",
          "lesson",
          "ugly",
          "support"
        ]
      },
      {
        "prompt_bn": "একজন ভাই ও একজন মেয়ে পরিবারকে সাহায্য করে।",
        "expected_en": "A brother and a daughter help the family.",
        "accepted_variants": [
          "The brother and daughter help the family."
        ],
        "required_keywords": [
          "brother",
          "daughter",
          "family"
        ],
        "word_tiles": [
          "A",
          "brother",
          "and",
          "a",
          "daughter",
          "help",
          "the",
          "family",
          "nephew",
          "warm"
        ]
      }
    ]
  },
  {
    "unit_id": "u010",
    "capstone_index": 1,
    "episode_title_en": "Unit 10 Story 2: Young Student and Lost Toy",
    "episode_title_bn": "ইউনিট ১০ গল্প ২: তরুণ শিক্ষার্থী ও হারানো খেলনা",
    "target_words": [
      "Ugly",
      "Warm",
      "Young",
      "Human",
      "Nephew",
      "Support",
      "Turn into",
      "Wrong",
      "Student",
      "Pull",
      "Push",
      "Lost",
      "Aunt",
      "Baby",
      "Boy",
      "Brother",
      "Child",
      "Children",
      "Daughter",
      "Family"
    ],
    "story_lines": [
      {
        "en": "A young student visits a warm home with a family, a brother, and a daughter.",
        "bn": "একজন তরুণ শিক্ষার্থী পরিবার, ভাই ও মেয়েসহ একটি উষ্ণ বাড়িতে যায়।",
        "used_words": [
          "Young",
          "Student",
          "Warm",
          "Family",
          "Brother",
          "Daughter"
        ]
      },
      {
        "en": "A boy and a nephew push a light box and pull a soft mat near a baby.",
        "bn": "একটি ছেলে ও একজন ভাইপো একটি শিশুর কাছে হালকা বাক্স ঠেলে ও নরম মাদুর টানে।",
        "used_words": [
          "Boy",
          "Nephew",
          "Push",
          "Pull",
          "Baby"
        ]
      },
      {
        "en": "They see an ugly, lost toy and pick up the right part.",
        "bn": "তারা একটি কুৎসিত, হারানো খেলনা দেখে এবং সঠিক অংশটি তুলে নেয়।",
        "used_words": [
          "Ugly",
          "Lost"
        ]
      },
      {
        "en": "One aunt gives kind support, and the sad child and children turn into a happy team.",
        "bn": "একজন খালা সদয় সমর্থন দেন, এবং মন খারাপ শিশু ও বাচ্চারা একটি সুখী দলে পরিণত হয়।",
        "used_words": [
          "Aunt",
          "Support",
          "Child",
          "Children",
          "Turn into"
        ]
      },
      {
        "en": "Every human can fix a wrong move with warm love.",
        "bn": "প্রতিটি মানুষ উষ্ণ ভালোবাসা দিয়ে একটি ভুল পদক্ষেপ ঠিক করতে পারে।",
        "used_words": [
          "Human",
          "Wrong"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "has/have, can, an ugly/aunt, এবং child/children দিয়ে সহজ পারিবারিক গল্প।",
      "rules_used": [
        {
          "rule_bn": "can",
          "en": "Every human can fix a wrong move.",
          "bn": "প্রতিটি মানুষ ভুল ঠিক করতে পারে।"
        },
        {
          "rule_bn": "turn into",
          "en": "Turn into a happy team.",
          "bn": "একটি সুখী দলে পরিণত হয়।"
        },
        {
          "rule_bn": "with",
          "en": "With warm love.",
          "bn": "উষ্ণ ভালোবাসা দিয়ে।"
        },
        {
          "rule_bn": "near",
          "en": "Near a baby.",
          "bn": "একটি শিশুর কাছে।"
        }
      ],
      "easy_tip_bn": "\"human\" = মানুষ, \"support\" = সমর্থন!"
    },
    "conversions": [
      {
        "prompt_bn": "একজন তরুণ শিক্ষার্থী একটি উষ্ণ বাড়িতে যায়।",
        "expected_en": "A young student visits a warm home.",
        "accepted_variants": [
          "The young student visits a warm home."
        ],
        "required_keywords": [
          "young",
          "student",
          "warm"
        ],
        "word_tiles": [
          "A",
          "young",
          "student",
          "visits",
          "a",
          "warm",
          "home",
          "nephew",
          "aunt"
        ]
      },
      {
        "prompt_bn": "পরিবারটি একটি হারানো খেলনা খুঁজে পায়।",
        "expected_en": "The family finds a lost toy.",
        "accepted_variants": [
          "A family finds a lost toy."
        ],
        "required_keywords": [
          "family",
          "lost"
        ],
        "word_tiles": [
          "The",
          "family",
          "finds",
          "a",
          "lost",
          "toy",
          "ugly",
          "wrong"
        ]
      },
      {
        "prompt_bn": "একজন খালা সদয় সমর্থন দেন।",
        "expected_en": "An aunt gives kind support.",
        "accepted_variants": [
          "The aunt gives kind support."
        ],
        "required_keywords": [
          "aunt",
          "support"
        ],
        "word_tiles": [
          "An",
          "aunt",
          "gives",
          "kind",
          "support",
          "baby",
          "boy"
        ]
      },
      {
        "prompt_bn": "প্রতিটি মানুষ সাহায্য করতে পারে।",
        "expected_en": "Every human can help.",
        "accepted_variants": [
          "A human can help."
        ],
        "required_keywords": [
          "human",
          "can",
          "help"
        ],
        "word_tiles": [
          "Every",
          "human",
          "can",
          "help",
          "child",
          "children"
        ]
      }
    ]
  },
  {
    "unit_id": "u011",
    "capstone_index": 0,
    "episode_title_en": "Unit 11 Story 1: Elders, Parents, and Fruit",
    "episode_title_bn": "ইউনিট ১১ গল্প ১: বড়রা, মা-বাবা ও ফল",
    "target_words": [
      "Father",
      "Girl",
      "Grandfather",
      "Grandmother",
      "Husband",
      "Man",
      "Mother",
      "Neighbor",
      "Parent",
      "Parents",
      "People",
      "Person",
      "Sister",
      "Son",
      "Wife",
      "Woman",
      "Ant",
      "Frog",
      "Apple",
      "Banana"
    ],
    "story_lines": [
      {
        "en": "A grandfather, a grandmother, a father, and a mother welcome a kind neighbor.",
        "bn": "একজন দাদু, দাদি, বাবা ও মা একজন সদয় প্রতিবেশীকে স্বাগত জানান।",
        "used_words": [
          "Grandfather",
          "Grandmother",
          "Father",
          "Mother",
          "Neighbor"
        ]
      },
      {
        "en": "A husband and a wife sit with a man, a woman, a girl, a sister, and a young son.",
        "bn": "একজন স্বামী ও স্ত্রী একজন মানুষ, একজন নারী, একটি মেয়ে, একজন বোন ও একজন ছোট ছেলের সাথে বসেন।",
        "used_words": [
          "Husband",
          "Wife",
          "Man",
          "Woman",
          "Girl",
          "Sister",
          "Son"
        ]
      },
      {
        "en": "One parent smiles, two parents share plates, and happy people greet each calm person.",
        "bn": "একজন অভিভাবক হাসেন, মা-বাবা দুজনে থালা ভাগ করেন, এবং খুশি মানুষেরা প্রতিটি শান্ত ব্যক্তিকে অভিবাদন জানান।",
        "used_words": [
          "Parent",
          "Parents",
          "People",
          "Person"
        ]
      },
      {
        "en": "An apple and a banana sit on the mat near a tiny ant.",
        "bn": "একটি ছোট্ট পিঁপড়ার কাছে মাদুরের ওপর একটি আপেল ও একটি কলা আছে।",
        "used_words": [
          "Apple",
          "Banana",
          "Ant"
        ]
      },
      {
        "en": "A green frog hops in the yard and makes the family laugh.",
        "bn": "একটি সবুজ ব্যাঙ উঠোনে লাফায় এবং পরিবারটিকে হাসায়।",
        "used_words": [
          "Frog"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "person/people, parent/parents, এবং স্বরধ্বনির আগে \"an\" (an apple, an ant)।",
      "rules_used": [
        {
          "rule_bn": "person → people",
          "en": "Happy people greet each person.",
          "bn": "খুশি মানুষেরা প্রতিটি ব্যক্তিকে অভিবাদন জানান।"
        },
        {
          "rule_bn": "parent → parents",
          "en": "One parent smiles; parents share.",
          "bn": "একজন অভিভাবক হাসেন; মা-বাবা ভাগ করেন।"
        },
        {
          "rule_bn": "স্বরধ্বনির আগে an",
          "en": "An apple and an ant.",
          "bn": "একটি আপেল এবং একটি পিঁপড়া।"
        },
        {
          "rule_bn": "with / near / in",
          "en": "In the yard near a tiny ant.",
          "bn": "ছোট্ট পিঁপড়ার কাছে উঠোনে।"
        }
      ],
      "easy_tip_bn": "\"an apple\", \"an ant\" — মনে রাখো স্বরধ্বনির আগে \"an\"!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি আপেল ও একটি কলা মাদুরে আছে।",
        "expected_en": "An apple and a banana are on the mat.",
        "accepted_variants": [
          "A banana and an apple are on the mat."
        ],
        "required_keywords": [
          "apple",
          "banana"
        ],
        "word_tiles": [
          "An",
          "apple",
          "and",
          "a",
          "banana",
          "are",
          "on",
          "the",
          "mat",
          "ant",
          "frog"
        ]
      },
      {
        "prompt_bn": "অনেক মানুষ একজন দয়ালু প্রতিবেশীকে অভিবাদন জানান।",
        "expected_en": "Many people greet a kind neighbor.",
        "accepted_variants": [
          "People greet a kind neighbor."
        ],
        "required_keywords": [
          "people",
          "neighbor"
        ],
        "word_tiles": [
          "Many",
          "people",
          "greet",
          "a",
          "kind",
          "neighbor",
          "person",
          "parents"
        ]
      },
      {
        "prompt_bn": "একজন স্বামী ও স্ত্রী সাথে বসেন।",
        "expected_en": "A husband and a wife sit together.",
        "accepted_variants": [
          "The husband and wife sit together."
        ],
        "required_keywords": [
          "husband",
          "wife"
        ],
        "word_tiles": [
          "A",
          "husband",
          "and",
          "a",
          "wife",
          "sit",
          "together",
          "man",
          "woman"
        ]
      },
      {
        "prompt_bn": "একজন বোন ও একজন ছেলে দাদুর কাছে বসেন।",
        "expected_en": "A sister and a son sit near the grandfather.",
        "accepted_variants": [
          "A sister and a son sit near grandfather."
        ],
        "required_keywords": [
          "sister",
          "son",
          "grandfather"
        ],
        "word_tiles": [
          "A",
          "sister",
          "and",
          "a",
          "son",
          "sit",
          "near",
          "the",
          "grandfather",
          "mother",
          "father"
        ]
      }
    ]
  },
  {
    "unit_id": "u011",
    "capstone_index": 1,
    "episode_title_en": "Unit 11 Story 2: Garden Tea With the Whole House",
    "episode_title_bn": "ইউনিট ১১ গল্প ২: সবার সাথে বাগানে চা",
    "target_words": [
      "Father",
      "Girl",
      "Grandfather",
      "Grandmother",
      "Husband",
      "Man",
      "Mother",
      "Neighbor",
      "Parent",
      "Parents",
      "People",
      "Person",
      "Sister",
      "Son",
      "Wife",
      "Woman",
      "Ant",
      "Frog",
      "Apple",
      "Banana"
    ],
    "story_lines": [
      {
        "en": "A woman and a man visit a grandfather, a grandmother, and a friendly neighbor.",
        "bn": "একজন নারী ও একজন মানুষ দাদু, দাদি ও একজন বন্ধুত্বপূর্ণ প্রতিবেশীর কাছে যান।",
        "used_words": [
          "Woman",
          "Man",
          "Grandfather",
          "Grandmother",
          "Neighbor"
        ]
      },
      {
        "en": "A father, a mother, a husband, and a wife sit with a sister, a girl, and a son.",
        "bn": "একজন বাবা, মা, স্বামী ও স্ত্রী একজন বোন, একটি মেয়ে ও একটি ছেলের সাথে বসেন।",
        "used_words": [
          "Father",
          "Mother",
          "Husband",
          "Wife",
          "Sister",
          "Girl",
          "Son"
        ]
      },
      {
        "en": "One parent cuts an apple, and both parents pass a yellow banana.",
        "bn": "একজন অভিভাবক একটি আপেল কাটেন, এবং মা-বাবা দুজনেই একটি হলুদ কলা দেন।",
        "used_words": [
          "Parent",
          "Apple",
          "Parents",
          "Banana"
        ]
      },
      {
        "en": "Every person feels glad, and kind people share calm smiles.",
        "bn": "প্রতিটি মানুষ খুশি বোধ করে, এবং সদয় মানুষেরা শান্ত হাসি ভাগ করে।",
        "used_words": [
          "Person",
          "People"
        ]
      },
      {
        "en": "Near the grass, a small ant walks by a green frog.",
        "bn": "ঘাসের কাছে একটি ছোট পিঁপড়া একটি সবুজ ব্যাঙের পাশ দিয়ে হাঁটে।",
        "used_words": [
          "Ant",
          "Frog"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "একবচন (parent cuts, ant walks) ও বহুবচন (parents pass, people share) পাশাপাশি দেখানো হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "একবচন: -s",
          "en": "One parent cuts an apple.",
          "bn": "একজন অভিভাবক আপেল কাটেন।"
        },
        {
          "rule_bn": "বহুবচন: -s নেই",
          "en": "Kind people share calm smiles.",
          "bn": "সদয় মানুষেরা শান্ত হাসি ভাগ করে।"
        },
        {
          "rule_bn": "by / near",
          "en": "By a green frog.",
          "bn": "একটি সবুজ ব্যাঙের পাশে।"
        },
        {
          "rule_bn": "an + স্বরধ্বনি",
          "en": "Cuts an apple.",
          "bn": "একটি আপেল কাটে।"
        }
      ],
      "easy_tip_bn": "\"one parent cuts\", \"both parents pass\" — একবচনে \"-s\", বহুবচনে নেই!"
    },
    "conversions": [
      {
        "prompt_bn": "একজন অভিভাবক একটি আপেল কাটেন।",
        "expected_en": "One parent cuts an apple.",
        "accepted_variants": [
          "A parent cuts an apple."
        ],
        "required_keywords": [
          "parent",
          "apple"
        ],
        "word_tiles": [
          "One",
          "parent",
          "cuts",
          "an",
          "apple",
          "banana",
          "frog"
        ]
      },
      {
        "prompt_bn": "একজন নারী ও একজন মানুষ একটি প্রতিবেশীর কাছে যান।",
        "expected_en": "A woman and a man visit a neighbor.",
        "accepted_variants": [
          "The woman and man visit a neighbor."
        ],
        "required_keywords": [
          "woman",
          "man",
          "neighbor"
        ],
        "word_tiles": [
          "A",
          "woman",
          "and",
          "a",
          "man",
          "visit",
          "a",
          "neighbor",
          "wife",
          "husband"
        ]
      },
      {
        "prompt_bn": "একটি ছোট পিঁপড়া একটি ব্যাঙের পাশে হাঁটে।",
        "expected_en": "A small ant walks by a frog.",
        "accepted_variants": [
          "An ant walks by a green frog."
        ],
        "required_keywords": [
          "ant",
          "frog"
        ],
        "word_tiles": [
          "A",
          "small",
          "ant",
          "walks",
          "by",
          "a",
          "frog",
          "girl",
          "son"
        ]
      },
      {
        "prompt_bn": "প্রতিটি মানুষ খুশি বোধ করে।",
        "expected_en": "Every person feels glad.",
        "accepted_variants": [
          "Each person feels glad."
        ],
        "required_keywords": [
          "person",
          "glad"
        ],
        "word_tiles": [
          "Every",
          "person",
          "feels",
          "glad",
          "people",
          "sister"
        ]
      }
    ]
  },
  {
    "unit_id": "u012",
    "capstone_index": 0,
    "episode_title_en": "Unit 12 Story 1: Breakfast and Lunch at Home",
    "episode_title_bn": "ইউনিট ১২ গল্প ১: বাসায় নাশতা ও দুপুরের খাবার",
    "target_words": [
      "Beef",
      "Bread",
      "Breakfast",
      "Chicken",
      "Coffee",
      "Egg",
      "Fish",
      "Fruit",
      "Juice",
      "Lunch",
      "Mango",
      "Meat",
      "Milk",
      "Oil",
      "Potato",
      "Rice",
      "Salt",
      "Tea",
      "Tomato",
      "Water"
    ],
    "story_lines": [
      {
        "en": "At breakfast, we eat warm bread, an egg, and sweet mango with milk or coffee.",
        "bn": "নাশতায় আমরা গরম রুটি, একটি ডিম এবং দুধ বা কফির সাথে মিষ্টি আম খাই।",
        "used_words": [
          "Breakfast",
          "Bread",
          "Egg",
          "Mango",
          "Milk",
          "Coffee"
        ]
      },
      {
        "en": "At lunch, a cook makes white rice, fish, beef, chicken, and meat with oil and salt.",
        "bn": "দুপুরের খাবারে একজন রাঁধুনি তেল ও লবণ দিয়ে সাদা ভাত, মাছ, গরুর মাংস, মুরগি ও মাংস রান্না করেন।",
        "used_words": [
          "Lunch",
          "Rice",
          "Fish",
          "Beef",
          "Chicken",
          "Meat",
          "Oil",
          "Salt"
        ]
      },
      {
        "en": "A soft potato and a red tomato sit on a clean plate.",
        "bn": "একটি নরম আলু ও একটি লাল টমেটো একটি পরিষ্কার থালায় আছে।",
        "used_words": [
          "Potato",
          "Tomato"
        ]
      },
      {
        "en": "We drink cold water and sweet fruit juice in bright cups.",
        "bn": "আমরা উজ্জ্বল কাপে ঠান্ডা পানি ও মিষ্টি ফলের জুস পান করি।",
        "used_words": [
          "Water",
          "Fruit",
          "Juice"
        ]
      },
      {
        "en": "Warm tea sits on the mat for calm friends.",
        "bn": "শান্ত বন্ধুদের জন্য মাদুরের ওপর গরম চা আছে।",
        "used_words": [
          "Tea"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "at breakfast/lunch, an egg, with oil/salt, এবং অগণনীয় খাবার (rice, milk, water, tea)।",
      "rules_used": [
        {
          "rule_bn": "at + খাবারের সময়",
          "en": "At breakfast; at lunch.",
          "bn": "নাশতায়; দুপুরের খাবারে।"
        },
        {
          "rule_bn": "an + স্বরধ্বনি",
          "en": "An egg and sweet mango.",
          "bn": "একটি ডিম ও মিষ্টি আম।"
        },
        {
          "rule_bn": "with + উপকরণ",
          "en": "Meat with oil and salt.",
          "bn": "তেল ও লবণ দিয়ে মাংস।"
        },
        {
          "rule_bn": "drink + পানীয়",
          "en": "We drink water and juice.",
          "bn": "আমরা পানি ও জুস পান করি।"
        }
      ],
      "easy_tip_bn": "অগণনীয় খাবার (rice, water, milk, salt) এর আগে \"a\" লাগে না!"
    },
    "conversions": [
      {
        "prompt_bn": "নাশতায় আমরা রুটি ও একটি ডিম খাই।",
        "expected_en": "We eat bread and an egg at breakfast.",
        "accepted_variants": [
          "At breakfast we eat bread and an egg."
        ],
        "required_keywords": [
          "bread",
          "egg",
          "breakfast"
        ],
        "word_tiles": [
          "We",
          "eat",
          "bread",
          "and",
          "an",
          "egg",
          "at",
          "breakfast",
          "coffee",
          "milk"
        ]
      },
      {
        "prompt_bn": "দুপুরে আমরা ভাত ও মাছ খাই।",
        "expected_en": "We eat rice and fish at lunch.",
        "accepted_variants": [
          "At lunch we eat rice and fish."
        ],
        "required_keywords": [
          "rice",
          "fish",
          "lunch"
        ],
        "word_tiles": [
          "We",
          "eat",
          "rice",
          "and",
          "fish",
          "at",
          "lunch",
          "beef",
          "chicken"
        ]
      },
      {
        "prompt_bn": "আমরা তেল ও লবণ দিয়ে আলু রান্না করি।",
        "expected_en": "We cook potato with oil and salt.",
        "accepted_variants": [
          "We cook a potato with oil and salt."
        ],
        "required_keywords": [
          "potato",
          "oil",
          "salt"
        ],
        "word_tiles": [
          "We",
          "cook",
          "potato",
          "with",
          "oil",
          "and",
          "salt",
          "tomato",
          "meat"
        ]
      },
      {
        "prompt_bn": "আমরা গরম চা ও ঠান্ডা পানি পান করি।",
        "expected_en": "We drink hot tea and cold water.",
        "accepted_variants": [
          "We drink cold water and hot tea."
        ],
        "required_keywords": [
          "tea",
          "water"
        ],
        "word_tiles": [
          "We",
          "drink",
          "hot",
          "tea",
          "and",
          "cold",
          "water",
          "juice",
          "mango"
        ]
      }
    ]
  },
  {
    "unit_id": "u012",
    "capstone_index": 1,
    "episode_title_en": "Unit 12 Story 2: Fresh Fruit and Warm Rice",
    "episode_title_bn": "ইউনিট ১২ গল্প ২: তাজা ফল ও গরম ভাত",
    "target_words": [
      "Beef",
      "Bread",
      "Breakfast",
      "Chicken",
      "Coffee",
      "Egg",
      "Fish",
      "Fruit",
      "Juice",
      "Lunch",
      "Mango",
      "Meat",
      "Milk",
      "Oil",
      "Potato",
      "Rice",
      "Salt",
      "Tea",
      "Tomato",
      "Water"
    ],
    "story_lines": [
      {
        "en": "Warm bread, coffee, tea, milk, and an egg start a bright breakfast.",
        "bn": "গরম রুটি, কফি, চা, দুধ ও একটি ডিম উজ্জ্বল নাশতা শুরু করে।",
        "used_words": [
          "Bread",
          "Coffee",
          "Tea",
          "Milk",
          "Egg",
          "Breakfast"
        ]
      },
      {
        "en": "A yellow mango, ripe fruit, and cool juice sit by clean water.",
        "bn": "পরিষ্কার পানির পাশে একটি হলুদ আম, পাকা ফল ও ঠান্ডা জুস আছে।",
        "used_words": [
          "Mango",
          "Fruit",
          "Juice",
          "Water"
        ]
      },
      {
        "en": "At lunch, we have rice, fish, beef, chicken, and tender meat.",
        "bn": "দুপুরে আমাদের ভাত, মাছ, গরুর মাংস, মুরগি ও নরম মাংস আছে।",
        "used_words": [
          "Lunch",
          "Rice",
          "Fish",
          "Beef",
          "Chicken",
          "Meat"
        ]
      },
      {
        "en": "The cook fries a potato and a red tomato with light oil and salt.",
        "bn": "রাঁধুনি হালকা তেল ও লবণ দিয়ে একটি আলু ও একটি লাল টমেটো ভাজেন।",
        "used_words": [
          "Potato",
          "Tomato",
          "Oil",
          "Salt"
        ]
      },
      {
        "en": "Every cup and plate is clean on the table.",
        "bn": "টেবিলের ওপর প্রতিটি কাপ ও থালা পরিষ্কার।",
        "used_words": []
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "খাবারের নাম, at lunch, with light oil, এবং have/eat/drink এর সহজ ব্যবহার।",
      "rules_used": [
        {
          "rule_bn": "at lunch",
          "en": "At lunch, we have rice.",
          "bn": "দুপুরে আমাদের ভাত আছে।"
        },
        {
          "rule_bn": "with + উপকরণ",
          "en": "With light oil and salt.",
          "bn": "হালকা তেল ও লবণ দিয়ে।"
        },
        {
          "rule_bn": "by + জায়গা",
          "en": "By clean water.",
          "bn": "পরিষ্কার পানির পাশে।"
        },
        {
          "rule_bn": "he / the cook -s",
          "en": "The cook fries a potato.",
          "bn": "রাঁধুনি একটি আলু ভাজেন।"
        }
      ],
      "easy_tip_bn": "\"a mango\" গোনা যায়, কিন্তু \"milk / water / rice\" গোনা যায় না!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি হলুদ আম পানির পাশে আছে।",
        "expected_en": "A yellow mango is by the water.",
        "accepted_variants": [
          "A mango is by clean water."
        ],
        "required_keywords": [
          "mango",
          "water"
        ],
        "word_tiles": [
          "A",
          "yellow",
          "mango",
          "is",
          "by",
          "the",
          "water",
          "juice",
          "milk"
        ]
      },
      {
        "prompt_bn": "রাঁধুনি তেল দিয়ে একটি টমেটো ভাজেন।",
        "expected_en": "The cook fries a tomato with oil.",
        "accepted_variants": [
          "A cook fries a tomato with oil."
        ],
        "required_keywords": [
          "tomato",
          "oil"
        ],
        "word_tiles": [
          "The",
          "cook",
          "fries",
          "a",
          "tomato",
          "with",
          "oil",
          "salt",
          "potato"
        ]
      },
      {
        "prompt_bn": "দুপুরে আমাদের ভাত ও মুরগি আছে।",
        "expected_en": "We have rice and chicken at lunch.",
        "accepted_variants": [
          "At lunch we have rice and chicken."
        ],
        "required_keywords": [
          "rice",
          "chicken",
          "lunch"
        ],
        "word_tiles": [
          "We",
          "have",
          "rice",
          "and",
          "chicken",
          "at",
          "lunch",
          "beef",
          "fish"
        ]
      },
      {
        "prompt_bn": "এক কাপ গরম কফি ও চা এখানে আছে।",
        "expected_en": "Hot coffee and tea are here.",
        "accepted_variants": [
          "Coffee and tea are here."
        ],
        "required_keywords": [
          "coffee",
          "tea"
        ],
        "word_tiles": [
          "Hot",
          "coffee",
          "and",
          "tea",
          "are",
          "here",
          "bread",
          "egg"
        ]
      }
    ]
  },
  {
    "unit_id": "u013",
    "capstone_index": 0,
    "episode_title_en": "Unit 13 Story 1: Cooking a Dish in the City",
    "episode_title_bn": "ইউনিট ১৩ গল্প ১: শহরে একটি পদ রান্না করা",
    "target_words": [
      "Boil",
      "Bottle",
      "Bowl",
      "Butter",
      "Cook",
      "Cut",
      "Fork",
      "Fry",
      "Knife",
      "Onion",
      "Pan",
      "Plate",
      "Pot",
      "Soup",
      "Spoon",
      "Wash",
      "City",
      "Own",
      "Group",
      "Dish"
    ],
    "story_lines": [
      {
        "en": "In a bright city, a friendly group can cook a warm dish together.",
        "bn": "একটি উজ্জ্বল শহরে একটি বন্ধুত্বপূর্ণ দল একসাথে একটি গরম পদ রান্না করতে পারে।",
        "used_words": [
          "City",
          "Group",
          "Cook",
          "Dish"
        ]
      },
      {
        "en": "They wash a clean bottle, a bowl, a pot, a pan, and a white plate.",
        "bn": "তারা একটি পরিষ্কার বোতল, বাটি, হাঁড়ি, কড়াই ও সাদা থালা ধোয়।",
        "used_words": [
          "Wash",
          "Bottle",
          "Bowl",
          "Pot",
          "Pan",
          "Plate"
        ]
      },
      {
        "en": "They cut an onion with a knife and fry it with butter.",
        "bn": "তারা ছুরি দিয়ে একটি পেঁয়াজ কাটে এবং মাখন দিয়ে তা ভাজে।",
        "used_words": [
          "Knife",
          "Cut",
          "Onion",
          "Butter",
          "Fry"
        ]
      },
      {
        "en": "They boil hot soup in the pot and pass a spoon and a fork.",
        "bn": "তারা হাঁড়িতে গরম স্যুপ ফোটায় এবং একটি চামচ ও একটি কাঁটাচামচ দেয়।",
        "used_words": [
          "Boil",
          "Soup",
          "Pot",
          "Spoon",
          "Fork"
        ]
      },
      {
        "en": "We own a warm bowl of soup and eat with smiles.",
        "bn": "আমাদের নিজের এক বাটি গরম স্যুপ আছে এবং আমরা হাসি নিয়ে খাই।",
        "used_words": [
          "Own",
          "Bowl",
          "Soup"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "in a pot/bowl, with a knife/spoon/fork, এবং সহজ SVO রান্নার বাক্য।",
      "rules_used": [
        {
          "rule_bn": "in a pot",
          "en": "Boil hot soup in the pot.",
          "bn": "হাঁড়িতে গরম স্যুপ ফোটায়।"
        },
        {
          "rule_bn": "can + ক্রিয়া",
          "en": "A group can cook a dish.",
          "bn": "একটি দল একটি পদ রান্না করতে পারে।"
        },
        {
          "rule_bn": "on / in / with",
          "en": "In a bright city.",
          "bn": "একটি উজ্জ্বল শহরে।"
        },
        {
          "rule_bn": "SVO তালিকা",
          "en": "Wash a bowl, a pot, and a plate.",
          "bn": "বাটি, হাঁড়ি ও থালা ধোয়।"
        }
      ],
      "easy_tip_bn": "\"boil\" = ফোটানো, \"fry\" = ভাজা, \"cut\" = কাটা!"
    },
    "conversions": [
      {
        "prompt_bn": "তারা একটি হাঁড়িতে গরম স্যুপ ফোটায়।",
        "expected_en": "They boil hot soup in a pot.",
        "accepted_variants": [
          "They boil warm soup in the pot."
        ],
        "required_keywords": [
          "boil",
          "soup",
          "pot"
        ],
        "word_tiles": [
          "They",
          "boil",
          "hot",
          "soup",
          "in",
          "a",
          "pot",
          "pan",
          "bowl"
        ]
      },
      {
        "prompt_bn": "একটি কাঁটাচামচ ও একটি চামচ থালায় আছে।",
        "expected_en": "A fork and a spoon are on the plate.",
        "accepted_variants": [
          "A spoon and a fork are on the plate."
        ],
        "required_keywords": [
          "fork",
          "spoon",
          "plate"
        ],
        "word_tiles": [
          "A",
          "fork",
          "and",
          "a",
          "spoon",
          "are",
          "on",
          "the",
          "plate",
          "knife",
          "pan"
        ]
      },
      {
        "prompt_bn": "আমরা ছুরি দিয়ে একটি পেঁয়াজ কাটি।",
        "expected_en": "We cut an onion with a knife.",
        "accepted_variants": [
          "We cut an onion with the knife."
        ],
        "required_keywords": [
          "cut",
          "onion",
          "knife"
        ],
        "word_tiles": [
          "We",
          "cut",
          "an",
          "onion",
          "with",
          "a",
          "knife",
          "fry",
          "butter"
        ]
      },
      {
        "prompt_bn": "একটি দল শহরে খাবার রান্না করে।",
        "expected_en": "A group cooks food in the city.",
        "accepted_variants": [
          "A group cooks in a city."
        ],
        "required_keywords": [
          "group",
          "city"
        ],
        "word_tiles": [
          "A",
          "group",
          "cooks",
          "food",
          "in",
          "the",
          "city",
          "dish",
          "wash"
        ]
      }
    ]
  },
  {
    "unit_id": "u013",
    "capstone_index": 1,
    "episode_title_en": "Unit 13 Story 2: Clean Pot and Warm Soup",
    "episode_title_bn": "ইউনিট ১৩ গল্প ২: পরিষ্কার হাঁড়ি ও গরম স্যুপ",
    "target_words": [
      "Boil",
      "Bottle",
      "Bowl",
      "Butter",
      "Cook",
      "Cut",
      "Fork",
      "Fry",
      "Knife",
      "Onion",
      "Pan",
      "Plate",
      "Pot",
      "Soup",
      "Spoon",
      "Wash",
      "City",
      "Own",
      "Group",
      "Dish"
    ],
    "story_lines": [
      {
        "en": "A small group in the city likes a calm cook evening.",
        "bn": "শহরের একটি ছোট দল শান্ত রান্নার সন্ধ্যা পছন্দ করে।",
        "used_words": [
          "Group",
          "City",
          "Cook"
        ]
      },
      {
        "en": "First they wash a pot, a pan, a bowl, a plate, and a bottle.",
        "bn": "প্রথমে তারা একটি হাঁড়ি, কড়াই, বাটি, থালা ও বোতল ধোয়।",
        "used_words": [
          "Wash",
          "Pot",
          "Pan",
          "Bowl",
          "Plate",
          "Bottle"
        ]
      },
      {
        "en": "They cut an onion with a knife and fry it with soft butter.",
        "bn": "তারা ছুরি দিয়ে একটি পেঁয়াজ কাটে এবং নরম মাখন দিয়ে তা ভাজে।",
        "used_words": [
          "Cut",
          "Onion",
          "Knife",
          "Fry",
          "Butter"
        ]
      },
      {
        "en": "Soon they boil a rich dish of soup and serve with a spoon and fork.",
        "bn": "শীঘ্রই তারা স্যুপের একটি সুন্দর পদ ফোটায় এবং চামচ ও কাঁটাচামচ দিয়ে পরিবেশন করে।",
        "used_words": [
          "Boil",
          "Dish",
          "Soup",
          "Spoon",
          "Fork"
        ]
      },
      {
        "en": "We own clean plates and have warm smiles.",
        "bn": "আমাদের নিজের পরিষ্কার থালা ও উষ্ণ হাসি আছে।",
        "used_words": [
          "Own"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "in/with, সহজ বর্তমান কাল, এবং পাত্রের সঠিক ব্যবহার।",
      "rules_used": [
        {
          "rule_bn": "with a knife/spoon",
          "en": "Serve with a spoon and fork.",
          "bn": "চামচ ও কাঁটাচামচ দিয়ে পরিবেশন করে।"
        },
        {
          "rule_bn": "has / have / own",
          "en": "We own clean plates.",
          "bn": "আমাদের নিজের পরিষ্কার থালা আছে।"
        },
        {
          "rule_bn": "in + জায়গা",
          "en": "A group in the city.",
          "bn": "শহরের একটি দল।"
        },
        {
          "rule_bn": "an + স্বরধ্বনি",
          "en": "Cut an onion.",
          "bn": "একটি পেঁয়াজ কাটে।"
        }
      ],
      "easy_tip_bn": "\"a bowl of soup\" = এক বাটি স্যুপ!"
    },
    "conversions": [
      {
        "prompt_bn": "তারা নরম মাখন দিয়ে পেঁয়াজ ভাজে।",
        "expected_en": "They fry onion with soft butter.",
        "accepted_variants": [
          "They fry an onion with butter."
        ],
        "required_keywords": [
          "fry",
          "onion",
          "butter"
        ],
        "word_tiles": [
          "They",
          "fry",
          "onion",
          "with",
          "soft",
          "butter",
          "boil",
          "soup"
        ]
      },
      {
        "prompt_bn": "আমরা বোতল ও থালা ধুই।",
        "expected_en": "We wash the bottle and plate.",
        "accepted_variants": [
          "We wash a bottle and a plate."
        ],
        "required_keywords": [
          "wash",
          "bottle",
          "plate"
        ],
        "word_tiles": [
          "We",
          "wash",
          "the",
          "bottle",
          "and",
          "plate",
          "bowl",
          "pot"
        ]
      },
      {
        "prompt_bn": "প্রতিটি বন্ধুর একটি পরিষ্কার চামচ আছে।",
        "expected_en": "Each friend has a clean spoon.",
        "accepted_variants": [
          "A friend has a clean spoon."
        ],
        "required_keywords": [
          "spoon",
          "has"
        ],
        "word_tiles": [
          "Each",
          "friend",
          "has",
          "a",
          "clean",
          "spoon",
          "fork",
          "dish"
        ]
      },
      {
        "prompt_bn": "দলটি একটি সুন্দর পদ ফোটায়।",
        "expected_en": "The group boils a nice dish.",
        "accepted_variants": [
          "A group boils a nice dish."
        ],
        "required_keywords": [
          "group",
          "dish"
        ],
        "word_tiles": [
          "The",
          "group",
          "boils",
          "a",
          "nice",
          "dish",
          "city",
          "own"
        ]
      }
    ]
  },
  {
    "unit_id": "u014",
    "capstone_index": 0,
    "episode_title_en": "Unit 14 Story 1: Polite Day at a Local Cafe",
    "episode_title_bn": "ইউনিট ১৪ গল্প ১: স্থানীয় ক্যাফেতে ভদ্র দিন",
    "target_words": [
      "First time",
      "Let it go",
      "Local",
      "Show",
      "Window",
      "Alright",
      "Bye",
      "Excuse me",
      "Good afternoon",
      "Good evening",
      "Good morning",
      "Good night",
      "Hi",
      "No",
      "Of course",
      "Okay",
      "Pardon",
      "Please",
      "See you",
      "Sure"
    ],
    "story_lines": [
      {
        "en": "It is a first time at a local cafe, and we sit at a window seat.",
        "bn": "একটি স্থানীয় ক্যাফেতে এটি প্রথমবার, এবং আমরা জানালার পাশের আসনে বসি।",
        "used_words": [
          "First time",
          "Local",
          "Window"
        ]
      },
      {
        "en": "We say, \"Hi\" and \"Good morning,\" and we show a warm smile.",
        "bn": "আমরা \"ওহে\" ও \"শুভ সকাল\" বলি এবং একটি উষ্ণ হাসি দেখাই।",
        "used_words": [
          "Hi",
          "Good morning",
          "Show"
        ]
      },
      {
        "en": "Friends say, \"Excuse me,\" \"Pardon,\" and \"Please,\" and a host says, \"Sure\" and \"Of course.\"",
        "bn": "বন্ধুরা বলে \"মাফ করবেন\", \"ক্ষমা করবেন\" ও \"দয়া করে\", আর অভ্যর্থনাকারী বলেন \"নিশ্চয়ই\" ও \"অবশ্যই।\"",
        "used_words": [
          "Excuse me",
          "Pardon",
          "Please",
          "Sure",
          "Of course"
        ]
      },
      {
        "en": "One cup is cold, and I say, \"No, a warm cup is alright, and okay, let it go.\"",
        "bn": "একটি কাপ ঠান্ডা, এবং আমি বলি, \"না, একটি উষ্ণ কাপই ঠিক আছে, ও ঠিক আছে, ছেড়ে দাও।\"",
        "used_words": [
          "No",
          "Alright",
          "Okay",
          "Let it go"
        ]
      },
      {
        "en": "We say, \"Good afternoon,\" \"Good evening,\" \"See you,\" \"Bye,\" and \"Good night\" at home.",
        "bn": "আমরা \"শুভ দুপুর\", \"শুভ সন্ধ্যা\", \"আবার দেখা হবে\", \"বিদায়\" এবং বাসায় \"শুভ রাত্রি\" বলি।",
        "used_words": [
          "Good afternoon",
          "Good evening",
          "See you",
          "Bye",
          "Good night"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "সহজ \"I say / We say / A host says\" কাঠামো দিয়েই ২০টি ভদ্র অভিবাদন শেখা যায়।",
      "rules_used": [
        {
          "rule_bn": "I / We say",
          "en": "We say, \"Hi\" and \"Good morning.\"",
          "bn": "আমরা \"ওহে\" ও \"শুভ সকাল\" বলি।"
        },
        {
          "rule_bn": "He / She says",
          "en": "A host says, \"Sure.\"",
          "bn": "অভ্যর্থনাকারী বলেন, \"নিশ্চয়ই।\""
        },
        {
          "rule_bn": "at a / in a",
          "en": "At a local cafe.",
          "bn": "একটি স্থানীয় ক্যাফেতে।"
        },
        {
          "rule_bn": "It is",
          "en": "It is a first time.",
          "bn": "এটি প্রথমবার।"
        }
      ],
      "easy_tip_bn": "একজন হলে \"says\", একের বেশি হলে \"say\"!"
    },
    "conversions": [
      {
        "prompt_bn": "এই স্থানীয় ক্যাফেতে এটি প্রথমবার।",
        "expected_en": "It is a first time at a local cafe.",
        "accepted_variants": [
          "It is a first time in a local cafe."
        ],
        "required_keywords": [
          "first time",
          "local"
        ],
        "word_tiles": [
          "It",
          "is",
          "a",
          "first",
          "time",
          "at",
          "a",
          "local",
          "cafe",
          "window",
          "show"
        ]
      },
      {
        "prompt_bn": "আমরা \"শুভ সকাল\" এবং \"শুভ রাত্রি\" বলি।",
        "expected_en": "We say, \"Good morning\" and \"Good night.\"",
        "accepted_variants": [
          "We say good morning and good night."
        ],
        "required_keywords": [
          "good morning",
          "good night"
        ],
        "word_tiles": [
          "We",
          "say",
          "Good",
          "morning",
          "and",
          "Good",
          "night",
          "bye",
          "hi"
        ]
      },
      {
        "prompt_bn": "বন্ধুরা \"মাফ করবেন\" এবং \"দয়া করে\" বলে।",
        "expected_en": "Friends say, \"Excuse me\" and \"Please.\"",
        "accepted_variants": [
          "Friends say excuse me and please."
        ],
        "required_keywords": [
          "excuse me",
          "please"
        ],
        "word_tiles": [
          "Friends",
          "say",
          "Excuse",
          "me",
          "and",
          "Please",
          "pardon",
          "okay"
        ]
      },
      {
        "prompt_bn": "আমরা \"আবার দেখা হবে\" এবং \"বিদায়\" বলি।",
        "expected_en": "We say, \"See you\" and \"Bye.\"",
        "accepted_variants": [
          "We say see you and bye."
        ],
        "required_keywords": [
          "see you",
          "bye"
        ],
        "word_tiles": [
          "We",
          "say",
          "See",
          "you",
          "and",
          "Bye",
          "sure",
          "alright"
        ]
      }
    ]
  },
  {
    "unit_id": "u014",
    "capstone_index": 1,
    "episode_title_en": "Unit 14 Story 2: Kind Words From Dawn to Night",
    "episode_title_bn": "ইউনিট ১৪ গল্প ২: ভোর থেকে রাত পর্যন্ত ভদ্র কথা",
    "target_words": [
      "First time",
      "Let it go",
      "Local",
      "Show",
      "Window",
      "Alright",
      "Bye",
      "Excuse me",
      "Good afternoon",
      "Good evening",
      "Good morning",
      "Good night",
      "Hi",
      "No",
      "Of course",
      "Okay",
      "Pardon",
      "Please",
      "See you",
      "Sure"
    ],
    "story_lines": [
      {
        "en": "At dawn, I say, \"Hi\" and \"Good morning\" by a clean window in a local shop.",
        "bn": "ভোরে একটি স্থানীয় দোকানে পরিষ্কার জানালার পাশে আমি \"ওহে\" ও \"শুভ সকাল\" বলি।",
        "used_words": [
          "Hi",
          "Good morning",
          "Window",
          "Local"
        ]
      },
      {
        "en": "It is a first time for a new guest, and we show a nice seat.",
        "bn": "একজন নতুন অতিথির জন্য এটি প্রথমবার, এবং আমরা একটি সুন্দর আসন দেখাই।",
        "used_words": [
          "First time",
          "Show"
        ]
      },
      {
        "en": "She says, \"Excuse me\" and \"Pardon,\" and I say, \"Of course,\" \"Sure,\" and \"Please.\"",
        "bn": "সে বলে \"মাফ করবেন\" ও \"ক্ষমা করবেন\", এবং আমি বলি \"অবশ্যই\", \"নিশ্চয়ই\" ও \"দয়া করে।\"",
        "used_words": [
          "Excuse me",
          "Pardon",
          "Of course",
          "Sure",
          "Please"
        ]
      },
      {
        "en": "A tiny mix is here, and he says, \"No, it is alright, okay, let it go.\"",
        "bn": "এখানে ছোট একটি ভুল আছে, এবং সে বলে, \"না, সব ঠিক আছে, ঠিক আছে, ছেড়ে দাও।\"",
        "used_words": [
          "No",
          "Alright",
          "Okay",
          "Let it go"
        ]
      },
      {
        "en": "At noon and dusk we say, \"Good afternoon,\" \"Good evening,\" \"See you,\" \"Bye,\" and \"Good night.\"",
        "bn": "দুপুরে ও সন্ধ্যায় আমরা বলি \"শুভ দুপুর\", \"শুভ সন্ধ্যা\", \"আবার দেখা হবে\", \"বিদায়\" ও \"শুভ রাত্রি।\"",
        "used_words": [
          "Good afternoon",
          "Good evening",
          "See you",
          "Bye",
          "Good night"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "অভিবাদনের সাথে \"by\", \"in\", \"at\", ও সহজ \"say / says\" অনুশীলন।",
      "rules_used": [
        {
          "rule_bn": "by a window",
          "en": "By a clean window.",
          "bn": "একটি পরিষ্কার জানালার পাশে।"
        },
        {
          "rule_bn": "show + জিনিস",
          "en": "We show a nice seat.",
          "bn": "আমরা একটি সুন্দর আসন দেখাই।"
        },
        {
          "rule_bn": "say / says",
          "en": "She says, \"Excuse me.\"",
          "bn": "সে বলে, \"মাফ করবেন।\""
        },
        {
          "rule_bn": "at noon / dusk",
          "en": "We say, \"Good evening.\"",
          "bn": "আমরা বলি, \"শুভ সন্ধ্যা।\""
        }
      ],
      "easy_tip_bn": "\"Of course\" এবং \"Sure\" — দুটোই হ্যাঁ বোঝাতে দারুণ ভদ্র!"
    },
    "conversions": [
      {
        "prompt_bn": "আমরা একটি সুন্দর আসন দেখাই।",
        "expected_en": "We show a nice seat.",
        "accepted_variants": [
          "We show a clean seat."
        ],
        "required_keywords": [
          "show",
          "seat"
        ],
        "word_tiles": [
          "We",
          "show",
          "a",
          "nice",
          "seat",
          "window",
          "local"
        ]
      },
      {
        "prompt_bn": "আমি \"অবশ্যই\" এবং \"নিশ্চয়ই\" বলি।",
        "expected_en": "I say, \"Of course\" and \"Sure.\"",
        "accepted_variants": [
          "I say of course and sure."
        ],
        "required_keywords": [
          "of course",
          "sure"
        ],
        "word_tiles": [
          "I",
          "say",
          "Of",
          "course",
          "and",
          "Sure",
          "please",
          "okay"
        ]
      },
      {
        "prompt_bn": "সব ঠিক আছে, আমি বলি \"ঠিক আছে।\"",
        "expected_en": "It is alright, and I say, \"Okay.\"",
        "accepted_variants": [
          "It is alright and I say okay."
        ],
        "required_keywords": [
          "alright",
          "okay"
        ],
        "word_tiles": [
          "It",
          "is",
          "alright",
          "and",
          "I",
          "say",
          "Okay",
          "no",
          "bye"
        ]
      },
      {
        "prompt_bn": "সে \"শুভ দুপুর\" ও \"শুভ সন্ধ্যা\" বলে।",
        "expected_en": "She says, \"Good afternoon\" and \"Good evening.\"",
        "accepted_variants": [
          "He says good afternoon and good evening."
        ],
        "required_keywords": [
          "good afternoon",
          "good evening"
        ],
        "word_tiles": [
          "She",
          "says",
          "Good",
          "afternoon",
          "and",
          "Good",
          "evening",
          "hi",
          "pardon"
        ]
      }
    ]
  },
  {
    "unit_id": "u015",
    "capstone_index": 0,
    "episode_title_en": "Unit 15 Story 1: Best Friends at a Safe Home",
    "episode_title_bn": "ইউনিট ১৫ গল্প ১: নিরাপদ বাড়িতে সেরা বন্ধুরা",
    "target_words": [
      "Thank you",
      "Thanks",
      "Welcome",
      "Yes",
      "Believe",
      "Best friends",
      "Check-in",
      "Order",
      "Reason",
      "Close",
      "Door",
      "Over",
      "Room",
      "Well",
      "Bedroom",
      "Home",
      "House",
      "Key",
      "Lock",
      "Soap"
    ],
    "story_lines": [
      {
        "en": "Two best friends arrive at a clean house for a quick check-in and say, \"Welcome.\"",
        "bn": "দুই সেরা বন্ধু দ্রুত চেক-ইনের জন্য একটি পরিষ্কার বাড়িতে আসে এবং বলে, \"স্বাগতম।\"",
        "used_words": [
          "Best friends",
          "House",
          "Check-in",
          "Welcome"
        ]
      },
      {
        "en": "We believe in a safe home, and there is a good reason for a warm meal order.",
        "bn": "আমরা একটি নিরাপদ আবাসে বিশ্বাস করি, এবং গরম খাবার অর্ডারের একটি ভালো কারণ আছে।",
        "used_words": [
          "Believe",
          "Home",
          "Reason",
          "Order"
        ]
      },
      {
        "en": "They say, \"Yes,\" \"Thank you,\" and \"Thanks,\" and wash hands with clean soap.",
        "bn": "তারা বলে \"হ্যাঁ\", \"ধন্যবাদ\" ও \"ধন্যবাদ\", এবং পরিষ্কার সাবান দিয়ে হাত ধোয়।",
        "used_words": [
          "Yes",
          "Thank you",
          "Thanks",
          "Soap"
        ]
      },
      {
        "en": "Inside the calm room and soft bedroom, they rest well.",
        "bn": "শান্ত ঘর ও নরম শোবার ঘরের ভেতরে তারা ভালোভাবে বিশ্রাম নেয়।",
        "used_words": [
          "Room",
          "Bedroom",
          "Well"
        ]
      },
      {
        "en": "At night, the day is over, and we close the door and lock it with a key.",
        "bn": "রাতে দিনটি শেষ হয়, এবং আমরা দরজা বন্ধ করি ও চাবি দিয়ে তালা দিই।",
        "used_words": [
          "Over",
          "Close",
          "Door",
          "Lock",
          "Key"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "in the room, with soap/a key, believe in, এবং সহজ বর্তমান কালের পূর্ণ গল্প।",
      "rules_used": [
        {
          "rule_bn": "believe in",
          "en": "We believe in a safe home.",
          "bn": "আমরা নিরাপদ আবাসে বিশ্বাস করি।"
        },
        {
          "rule_bn": "with + জিনিস",
          "en": "Lock it with a key.",
          "bn": "চাবি দিয়ে তালা দিই।"
        },
        {
          "rule_bn": "at + স্থান",
          "en": "At a clean house.",
          "bn": "একটি পরিষ্কার বাড়িতে।"
        },
        {
          "rule_bn": "There is",
          "en": "There is a good reason.",
          "bn": "একটি ভালো কারণ আছে।"
        }
      ],
      "easy_tip_bn": "\"with soap\" = সাবান দিয়ে, \"with a key\" = চাবি দিয়ে!"
    },
    "conversions": [
      {
        "prompt_bn": "দুই সেরা বন্ধু নিরাপদ বাড়িতে আছে।",
        "expected_en": "Two best friends are at a safe home.",
        "accepted_variants": [
          "Two best friends are in a safe home."
        ],
        "required_keywords": [
          "best friends",
          "home"
        ],
        "word_tiles": [
          "Two",
          "best",
          "friends",
          "are",
          "at",
          "a",
          "safe",
          "home",
          "house",
          "room"
        ]
      },
      {
        "prompt_bn": "আমরা দরজা বন্ধ করি ও চাবি দিয়ে তালা দিই।",
        "expected_en": "We close the door and lock it with a key.",
        "accepted_variants": [
          "We close and lock the door with a key."
        ],
        "required_keywords": [
          "close",
          "door",
          "lock",
          "key"
        ],
        "word_tiles": [
          "We",
          "close",
          "the",
          "door",
          "and",
          "lock",
          "it",
          "with",
          "a",
          "key",
          "soap",
          "room"
        ]
      },
      {
        "prompt_bn": "তারা সাবান দিয়ে হাত ধোয়।",
        "expected_en": "They wash hands with soap.",
        "accepted_variants": [
          "They wash with clean soap."
        ],
        "required_keywords": [
          "soap",
          "wash"
        ],
        "word_tiles": [
          "They",
          "wash",
          "hands",
          "with",
          "soap",
          "order",
          "reason"
        ]
      },
      {
        "prompt_bn": "তারা শান্ত শোবার ঘরে ভালোভাবে বিশ্রাম নেয়।",
        "expected_en": "They rest well in the calm bedroom.",
        "accepted_variants": [
          "They rest well in the bedroom."
        ],
        "required_keywords": [
          "bedroom",
          "well"
        ],
        "word_tiles": [
          "They",
          "rest",
          "well",
          "in",
          "the",
          "calm",
          "bedroom",
          "over",
          "yes"
        ]
      }
    ]
  },
  {
    "unit_id": "u015",
    "capstone_index": 1,
    "episode_title_en": "Unit 15 Story 2: Clean Key, Door, and Warm Welcome",
    "episode_title_bn": "ইউনিট ১৫ গল্প ২: পরিষ্কার চাবি, দরজা ও উষ্ণ স্বাগতম",
    "target_words": [
      "Thank you",
      "Thanks",
      "Welcome",
      "Yes",
      "Believe",
      "Best friends",
      "Check-in",
      "Order",
      "Reason",
      "Close",
      "Door",
      "Over",
      "Room",
      "Well",
      "Bedroom",
      "Home",
      "House",
      "Key",
      "Lock",
      "Soap"
    ],
    "story_lines": [
      {
        "en": "At a bright house, a kind host says, \"Welcome\" and guides a fast check-in.",
        "bn": "একটি উজ্জ্বল বাড়িতে একজন সদয় গৃহকর্তা \"স্বাগতম\" বলেন এবং দ্রুত চেক-ইন করান।",
        "used_words": [
          "House",
          "Welcome",
          "Check-in"
        ]
      },
      {
        "en": "Best friends say, \"Yes,\" \"Thank you,\" and \"Thanks,\" and they believe in kind care.",
        "bn": "সেরা বন্ধুরা বলে \"হ্যাঁ\", \"ধন্যবাদ\" ও \"ধন্যবাদ\", এবং তারা সদয় যত্নে বিশ্বাস করে।",
        "used_words": [
          "Best friends",
          "Yes",
          "Thank you",
          "Thanks",
          "Believe"
        ]
      },
      {
        "en": "They order warm tea for a good reason and wash with fresh soap.",
        "bn": "তারা একটি ভালো কারণে গরম চা অর্ডার করে এবং তাজা সাবান দিয়ে ধোয়।",
        "used_words": [
          "Order",
          "Reason",
          "Soap"
        ]
      },
      {
        "en": "The room and the bedroom feel like a calm home, and friends sleep well.",
        "bn": "ঘর ও শোবার ঘর একটি শান্ত আবাসের মতো লাগে, এবং বন্ধুরা ভালো ঘুমায়।",
        "used_words": [
          "Room",
          "Bedroom",
          "Home",
          "Well"
        ]
      },
      {
        "en": "The long trip is over, and they close the door with a strong lock and a shiny key.",
        "bn": "দীর্ঘ ভ্রমণ শেষ হয়, এবং তারা শক্ত তালা ও চকচকে চাবি দিয়ে দরজা বন্ধ করে।",
        "used_words": [
          "Over",
          "Close",
          "Door",
          "Lock",
          "Key"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "in, with, for, এবং সহজ বর্তমান কালের বাক্য গঠন।",
      "rules_used": [
        {
          "rule_bn": "say / says",
          "en": "A kind host says, \"Welcome.\"",
          "bn": "সদয় গৃহকর্তা বলেন, \"স্বাগতম।\""
        },
        {
          "rule_bn": "with + উপকরণ",
          "en": "Wash with fresh soap.",
          "bn": "তাজা সাবান দিয়ে ধোয়।"
        },
        {
          "rule_bn": "is over",
          "en": "The long trip is over.",
          "bn": "দীর্ঘ ভ্রমণ শেষ।"
        },
        {
          "rule_bn": "close / lock",
          "en": "They close the door.",
          "bn": "তারা দরজা বন্ধ করে।"
        }
      ],
      "easy_tip_bn": "\"The trip is over\" = ভ্রমণটি শেষ!"
    },
    "conversions": [
      {
        "prompt_bn": "একজন গৃহকর্তা বলেন, \"স্বাগতম।\"",
        "expected_en": "A host says, \"Welcome.\"",
        "accepted_variants": [
          "The host says welcome."
        ],
        "required_keywords": [
          "welcome"
        ],
        "word_tiles": [
          "A",
          "host",
          "says",
          "Welcome",
          "yes",
          "thanks"
        ]
      },
      {
        "prompt_bn": "আমি \"হ্যাঁ\" এবং \"ধন্যবাদ\" বলি।",
        "expected_en": "I say, \"Yes\" and \"Thank you.\"",
        "accepted_variants": [
          "I say yes and thank you."
        ],
        "required_keywords": [
          "yes",
          "thank you"
        ],
        "word_tiles": [
          "I",
          "say",
          "Yes",
          "and",
          "Thank",
          "you",
          "thanks",
          "believe"
        ]
      },
      {
        "prompt_bn": "ভ্রমণটি শেষ।",
        "expected_en": "The trip is over.",
        "accepted_variants": [
          "A long trip is over."
        ],
        "required_keywords": [
          "over",
          "trip"
        ],
        "word_tiles": [
          "The",
          "trip",
          "is",
          "over",
          "room",
          "door"
        ]
      },
      {
        "prompt_bn": "আমরা গরম চা অর্ডার করি।",
        "expected_en": "We order warm tea.",
        "accepted_variants": [
          "We order hot tea."
        ],
        "required_keywords": [
          "order",
          "tea"
        ],
        "word_tiles": [
          "We",
          "order",
          "warm",
          "tea",
          "reason",
          "key"
        ]
      }
    ]
  },
  {
    "unit_id": "u016",
    "capstone_index": 0,
    "episode_title_en": "Unit 16 Story 1: Cat, Dog, and Found Key by the Pond",
    "episode_title_bn": "ইউনিট ১৬ গল্প ১: পুকুরের পাশে বিড়াল, কুকুর ও পাওয়া চাবি",
    "target_words": [
      "Towel",
      "Bag",
      "Bed",
      "Book",
      "Bus",
      "Car",
      "Cat",
      "Dog",
      "Floor",
      "Pen",
      "Phone",
      "Roof",
      "Star",
      "Sun",
      "Mind",
      "Pond",
      "Because",
      "Call",
      "Chair",
      "Found"
    ],
    "story_lines": [
      {
        "en": "By day, the bright sun shines on the roof, and we ride a blue bus near a red car.",
        "bn": "দিনে উজ্জ্বল সূর্য ছাদে জ্বলে, এবং আমরা লাল গাড়ির কাছে একটি নীল বাসে চড়ি।",
        "used_words": [
          "Sun",
          "Roof",
          "Bus",
          "Car"
        ]
      },
      {
        "en": "At home, a towel and a book sit on the bed, and a pen and a bag sit on the floor.",
        "bn": "বাসায় একটি তোয়ালে ও একটি বই বিছানায়, এবং একটি কলম ও একটি ব্যাগ মেঝেতে আছে।",
        "used_words": [
          "Towel",
          "Book",
          "Bed",
          "Pen",
          "Bag",
          "Floor"
        ]
      },
      {
        "en": "A small cat and a calm dog rest by a blue chair near a calm pond.",
        "bn": "একটি ছোট বিড়াল ও শান্ত কুকুর একটি শান্ত পুকুরের কাছে নীল চেয়ারের পাশে বিশ্রাম নেয়।",
        "used_words": [
          "Cat",
          "Dog",
          "Chair",
          "Pond"
        ]
      },
      {
        "en": "I hold a phone for a short call, and we relax here because the air is fresh.",
        "bn": "একটি ছোট কলের জন্য আমি একটি ফোন ধরি, এবং আমরা এখানে বিশ্রাম নিই কারণ বাতাস তাজা।",
        "used_words": [
          "Phone",
          "Call",
          "Because"
        ]
      },
      {
        "en": "A found coin gives a happy mind, and at night a white star shines high.",
        "bn": "একটি খুঁজে পাওয়া মুদ্রা খুশি মন দেয়, এবং রাতে একটি সাদা তারা ওপরে জ্বলে।",
        "used_words": [
          "Found",
          "Mind",
          "Star"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "in/on/by/near/at দিয়ে ২০টি দৈনন্দিন শব্দ। \"because\" ও \"found\" এখানে এই ইউনিটের বাধ্যতামূলক শব্দ।",
      "rules_used": [
        {
          "rule_bn": "on / near / by",
          "en": "A cat rests by a chair.",
          "bn": "একটি বিড়াল চেয়ারের পাশে বিশ্রাম নেয়।"
        },
        {
          "rule_bn": "at night / by day",
          "en": "A star shines at night.",
          "bn": "রাতে একটি তারা জ্বলে।"
        },
        {
          "rule_bn": "Plural + Verb",
          "en": "A towel and a book sit on the bed.",
          "bn": "একটি তোয়ালে ও বই বিছানায় আছে।"
        },
        {
          "rule_bn": "have / hold",
          "en": "I hold a phone for a call.",
          "bn": "কলের জন্য আমি একটি ফোন ধরি।"
        }
      ],
      "easy_tip_bn": "ছোট বাক্যে \"on the bed\", \"by the pond\" বলো!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি তোয়ালে ও বই বিছানার ওপর আছে।",
        "expected_en": "A towel and a book are on the bed.",
        "accepted_variants": [
          "A book and a towel are on the bed."
        ],
        "required_keywords": [
          "towel",
          "book",
          "bed"
        ],
        "word_tiles": [
          "A",
          "towel",
          "and",
          "a",
          "book",
          "are",
          "on",
          "the",
          "bed",
          "bag",
          "pen"
        ]
      },
      {
        "prompt_bn": "একটি বিড়াল ও একটি কুকুর মেঝেতে আছে।",
        "expected_en": "A cat and a dog are on the floor.",
        "accepted_variants": [
          "A dog and a cat are on the floor."
        ],
        "required_keywords": [
          "cat",
          "dog",
          "floor"
        ],
        "word_tiles": [
          "A",
          "cat",
          "and",
          "a",
          "dog",
          "are",
          "on",
          "the",
          "floor",
          "chair",
          "pond"
        ]
      },
      {
        "prompt_bn": "আমরা এখানে বসি কারণ বাতাস তাজা।",
        "expected_en": "We sit here because the air is fresh.",
        "accepted_variants": [
          "We sit here because air is fresh."
        ],
        "required_keywords": [
          "because",
          "fresh"
        ],
        "word_tiles": [
          "We",
          "sit",
          "here",
          "because",
          "the",
          "air",
          "is",
          "fresh",
          "call",
          "phone"
        ]
      },
      {
        "prompt_bn": "রাতে একটি তারা ছাদের ওপরে জ্বলে।",
        "expected_en": "At night a star shines on the roof.",
        "accepted_variants": [
          "A star shines above the roof at night."
        ],
        "required_keywords": [
          "star",
          "roof"
        ],
        "word_tiles": [
          "At",
          "night",
          "a",
          "star",
          "shines",
          "on",
          "the",
          "roof",
          "sun",
          "bus"
        ]
      }
    ]
  },
  {
    "unit_id": "u016",
    "capstone_index": 1,
    "episode_title_en": "Unit 16 Story 2: Calm Evening Under Sun and Star",
    "episode_title_bn": "ইউনিট ১৬ গল্প ২: সূর্য ও তারার নিচে শান্ত সন্ধ্যা",
    "target_words": [
      "Towel",
      "Bag",
      "Bed",
      "Book",
      "Bus",
      "Car",
      "Cat",
      "Dog",
      "Floor",
      "Pen",
      "Phone",
      "Roof",
      "Star",
      "Sun",
      "Mind",
      "Pond",
      "Because",
      "Call",
      "Chair",
      "Found"
    ],
    "story_lines": [
      {
        "en": "A yellow bus and a black car pass a house with a flat roof under the warm sun.",
        "bn": "উষ্ণ সূর্যের নিচে একটি হলুদ বাস ও কালো গাড়ি সমতল ছাদের একটি বাড়ি পার হয়।",
        "used_words": [
          "Bus",
          "Car",
          "Roof",
          "Sun"
        ]
      },
      {
        "en": "A boy puts a bag, a clean towel, a pen, and a book by the soft bed on a smooth floor.",
        "bn": "একটি ছেলে মসৃণ মেঝেতে নরম বিছানার পাশে একটি ব্যাগ, পরিষ্কার তোয়ালে, কলম ও বই রাখে।",
        "used_words": [
          "Bag",
          "Towel",
          "Pen",
          "Book",
          "Bed",
          "Floor"
        ]
      },
      {
        "en": "A friendly dog and a quiet cat sit near a wooden chair at the pond.",
        "bn": "পুকুরে কাঠের চেয়ারের কাছে একটি বন্ধুত্বপূর্ণ কুকুর ও একটি শান্ত বিড়াল বসে।",
        "used_words": [
          "Dog",
          "Cat",
          "Chair",
          "Pond"
        ]
      },
      {
        "en": "A calm mind stays glad because a phone call brings good news.",
        "bn": "একটি শান্ত মন খুশি থাকে কারণ একটি ফোন কল ভালো খবর আনে।",
        "used_words": [
          "Mind",
          "Because",
          "Phone",
          "Call"
        ]
      },
      {
        "en": "She holds a found blue shell and sees a bright star in the sky.",
        "bn": "সে একটি খুঁজে পাওয়া নীল শামুক ধরে এবং আকাশে একটি উজ্জ্বল তারা দেখে।",
        "used_words": [
          "Found",
          "Star"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "is/has/puts/sees এবং প্রিপোজিশন দিয়ে তৈরি ২০ শব্দের বাস্তব গল্প।",
      "rules_used": [
        {
          "rule_bn": "by / near / at",
          "en": "Near a chair at the pond.",
          "bn": "পুকুরে একটি চেয়ারের কাছে।"
        },
        {
          "rule_bn": "under",
          "en": "Under the warm sun.",
          "bn": "উষ্ণ সূর্যের নিচে।"
        },
        {
          "rule_bn": "Subject + Verb",
          "en": "She holds a found shell.",
          "bn": "সে একটি খুঁজে পাওয়া শামুক ধরে।"
        },
        {
          "rule_bn": "and দিয়ে তালিকা",
          "en": "A bag, a pen, and a book.",
          "bn": "একটি ব্যাগ, একটি কলম ও একটি বই।"
        }
      ],
      "easy_tip_bn": "\"a dog and a cat\" = দুজন, তাই ক্রিয়ায় \"-s\" নেই!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি কুকুর ও একটি বিড়াল পুকুরের কাছে বসে।",
        "expected_en": "A dog and a cat sit near the pond.",
        "accepted_variants": [
          "A cat and a dog sit near the pond."
        ],
        "required_keywords": [
          "dog",
          "cat",
          "pond"
        ],
        "word_tiles": [
          "A",
          "dog",
          "and",
          "a",
          "cat",
          "sit",
          "near",
          "the",
          "pond",
          "car",
          "bus"
        ]
      },
      {
        "prompt_bn": "একটি ফোন কল ভালো খবর আনে।",
        "expected_en": "A phone call brings good news.",
        "accepted_variants": [
          "The phone call brings good news."
        ],
        "required_keywords": [
          "phone",
          "call"
        ],
        "word_tiles": [
          "A",
          "phone",
          "call",
          "brings",
          "good",
          "news",
          "mind",
          "star"
        ]
      },
      {
        "prompt_bn": "একটি ব্যাগ ও একটি কলম মেঝেতে আছে।",
        "expected_en": "A bag and a pen are on the floor.",
        "accepted_variants": [
          "A pen and a bag are on the floor."
        ],
        "required_keywords": [
          "bag",
          "pen",
          "floor"
        ],
        "word_tiles": [
          "A",
          "bag",
          "and",
          "a",
          "pen",
          "are",
          "on",
          "the",
          "floor",
          "bed",
          "towel"
        ]
      },
      {
        "prompt_bn": "একটি চেয়ার ছাদের নিচে আছে।",
        "expected_en": "A chair is under the roof.",
        "accepted_variants": [
          "The chair is under the roof."
        ],
        "required_keywords": [
          "chair",
          "roof"
        ],
        "word_tiles": [
          "A",
          "chair",
          "is",
          "under",
          "the",
          "roof",
          "sun",
          "found"
        ]
      }
    ]
  },
  {
    "unit_id": "u017",
    "capstone_index": 0,
    "episode_title_en": "Unit 17 Story 1: Friends Read and Start Small",
    "episode_title_bn": "ইউনিট ১৭ গল্প ১: বন্ধুরা পড়ে ও ছোট করে শুরু করে",
    "target_words": [
      "Friends",
      "One at a time",
      "Read",
      "Said",
      "Sorry",
      "Start over",
      "Start small",
      "Team",
      "Tell me a story",
      "Together",
      "Wait",
      "Happy",
      "Mean well",
      "Question",
      "Story",
      "Take off",
      "Buy",
      "Report",
      "Look",
      "Future"
    ],
    "story_lines": [
      {
        "en": "Happy friends sit together in a calm team and read pages one at a time.",
        "bn": "খুশি বন্ধুরা একটি শান্ত দলে একসাথে বসে এবং একবারে একটি করে পাতা পড়ে।",
        "used_words": [
          "Happy",
          "Friends",
          "Together",
          "Team",
          "Read",
          "One at a time"
        ]
      },
      {
        "en": "A boy says, \"Sorry\" for a small slip, and we start small and start over with a good story.",
        "bn": "একটি ছেলে ছোট ভুলের জন্য বলে \"দুঃখিত\", এবং আমরা একটি ভালো গল্প নিয়ে ছোট করে ও আবার শুরু করি।",
        "used_words": [
          "Sorry",
          "Start small",
          "Start over",
          "Story"
        ]
      },
      {
        "en": "A child asks, \"Tell me a story,\" and a helper has a clear question.",
        "bn": "একটি শিশু বলে \"আমাকে একটা গল্প বলো\", এবং একজন সহকারীর একটি স্পষ্ট প্রশ্ন আছে।",
        "used_words": [
          "Tell me a story",
          "Question"
        ]
      },
      {
        "en": "Kind helpers mean well, wait at the desk, and keep the word said on a clean note.",
        "bn": "সদয় সহকারীরা ভালো চায়, ডেস্কে অপেক্ষা করে এবং একটি পরিষ্কার নোটে \"said\" শব্দটি রাখে।",
        "used_words": [
          "Mean well",
          "Wait",
          "Said"
        ]
      },
      {
        "en": "We buy a neat report, keep a smart look, see planes take off, and build a bright future.",
        "bn": "আমরা একটি পরিপাটি প্রতিবেদন কিনি, স্মার্ট চেহারা রাখি, বিমান উড়তে দেখি ও উজ্জ্বল ভবিষ্যৎ গড়ি।",
        "used_words": [
          "Buy",
          "Report",
          "Look",
          "Take off",
          "Future"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "সহজ বর্তমান কাল, \"one at a time\", ও \"a smart look\"। \"said\" এখানে এই ইউনিটের বাধ্যতামূলক শব্দ।",
      "rules_used": [
        {
          "rule_bn": "Subject + Verb",
          "en": "Friends read pages one at a time.",
          "bn": "বন্ধুরা একে একে পাতা পড়ে।"
        },
        {
          "rule_bn": "a smart look",
          "en": "Keep a smart look.",
          "bn": "একটি স্মার্ট চেহারা রাখো।"
        },
        {
          "rule_bn": "have / has",
          "en": "A helper has a clear question.",
          "bn": "একজন সহকারীর স্পষ্ট প্রশ্ন আছে।"
        },
        {
          "rule_bn": "and তালিকা",
          "en": "We buy a report and wait.",
          "bn": "আমরা প্রতিবেদন কিনি ও অপেক্ষা করি।"
        }
      ],
      "easy_tip_bn": "\"start small\" = ছোট করে শুরু, \"start over\" = আবার শুরু!"
    },
    "conversions": [
      {
        "prompt_bn": "বন্ধুরা একসাথে বসে এবং পড়ে।",
        "expected_en": "Friends sit together and read.",
        "accepted_variants": [
          "The friends sit together and read."
        ],
        "required_keywords": [
          "friends",
          "together",
          "read"
        ],
        "word_tiles": [
          "Friends",
          "sit",
          "together",
          "and",
          "read",
          "wait",
          "sorry"
        ]
      },
      {
        "prompt_bn": "আমরা একটি পরিপাটি প্রতিবেদন কিনি।",
        "expected_en": "We buy a neat report.",
        "accepted_variants": [
          "We buy a clean report."
        ],
        "required_keywords": [
          "buy",
          "report"
        ],
        "word_tiles": [
          "We",
          "buy",
          "a",
          "neat",
          "report",
          "future",
          "look"
        ]
      },
      {
        "prompt_bn": "একটি খুশি দলে আমরা ছোট করে শুরু করি।",
        "expected_en": "In a happy team we start small.",
        "accepted_variants": [
          "We start small in a happy team."
        ],
        "required_keywords": [
          "happy",
          "team",
          "start small"
        ],
        "word_tiles": [
          "In",
          "a",
          "happy",
          "team",
          "we",
          "start",
          "small",
          "story",
          "question"
        ]
      },
      {
        "prompt_bn": "বিমানগুলো এখানে উড্ডয়ন করে।",
        "expected_en": "Planes take off here.",
        "accepted_variants": [
          "The planes take off here."
        ],
        "required_keywords": [
          "take off",
          "planes"
        ],
        "word_tiles": [
          "Planes",
          "take",
          "off",
          "here",
          "buy",
          "wait"
        ]
      }
    ]
  },
  {
    "unit_id": "u017",
    "capstone_index": 1,
    "episode_title_en": "Unit 17 Story 2: Team Story for a Bright Future",
    "episode_title_bn": "ইউনিট ১৭ গল্প ২: উজ্জ্বল ভবিষ্যতের জন্য দলের গল্প",
    "target_words": [
      "Friends",
      "One at a time",
      "Read",
      "Said",
      "Sorry",
      "Start over",
      "Start small",
      "Team",
      "Tell me a story",
      "Together",
      "Wait",
      "Happy",
      "Mean well",
      "Question",
      "Story",
      "Take off",
      "Buy",
      "Report",
      "Look",
      "Future"
    ],
    "story_lines": [
      {
        "en": "A happy team of friends meets together and tries a small question one at a time.",
        "bn": "বন্ধুদের একটি সুখী দল একসাথে দেখা করে এবং একবারে একটি করে ছোট প্রশ্ন চেষ্টা করে।",
        "used_words": [
          "Happy",
          "Team",
          "Friends",
          "Together",
          "Question",
          "One at a time"
        ]
      },
      {
        "en": "We read a calm story, and a girl smiles and says, \"Tell me a story.\"",
        "bn": "আমরা একটি শান্ত গল্প পড়ি, এবং একটি মেয়ে হেসে বলে, \"আমাকে একটা গল্প বলো।\"",
        "used_words": [
          "Read",
          "Story",
          "Tell me a story"
        ]
      },
      {
        "en": "Friends mean well, say \"Sorry\" with care, and note the word said from a line.",
        "bn": "বন্ধুরা ভালো চায়, যত্নের সাথে \"দুঃখিত\" বলে এবং একটি লাইন থেকে \"said\" শব্দটি লেখে।",
        "used_words": [
          "Mean well",
          "Sorry",
          "Said"
        ]
      },
      {
        "en": "We wait by the gate, start small, and can start over on a fresh sheet.",
        "bn": "আমরা গেটের পাশে অপেক্ষা করি, ছোট করে শুরু করি এবং নতুন পাতায় আবার শুরু করতে পারি।",
        "used_words": [
          "Wait",
          "Start small",
          "Start over"
        ]
      },
      {
        "en": "Planes take off high, and we buy a new report with a clean look for the future.",
        "bn": "বিমানগুলো উঁচুতে উড্ডয়ন করে, এবং ভবিষ্যতের জন্য আমরা পরিচ্ছন্ন চেহারার একটি নতুন প্রতিবেদন কিনি।",
        "used_words": [
          "Take off",
          "Buy",
          "Report",
          "Look",
          "Future"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "can, and, in/by/with/for এবং ২০টি দরকারি শব্দ দিয়ে তৈরি স্বাভাবিক গল্প।",
      "rules_used": [
        {
          "rule_bn": "can + Verb",
          "en": "We can start over.",
          "bn": "আমরা আবার শুরু করতে পারি।"
        },
        {
          "rule_bn": "one at a time",
          "en": "A small question one at a time.",
          "bn": "একবারে একটি ছোট প্রশ্ন।"
        },
        {
          "rule_bn": "by the gate",
          "en": "We wait by the gate.",
          "bn": "আমরা গেটের পাশে অপেক্ষা করি।"
        },
        {
          "rule_bn": "clean look",
          "en": "With a clean look.",
          "bn": "একটি পরিচ্ছন্ন চেহারা নিয়ে।"
        }
      ],
      "easy_tip_bn": "\"mean well\" = ভালো চাওয়া, \"sorry\" = দুঃখিত!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি সুখী দল একটি শান্ত গল্প পড়ে।",
        "expected_en": "A happy team reads a calm story.",
        "accepted_variants": [
          "The happy team reads a calm story."
        ],
        "required_keywords": [
          "happy",
          "team",
          "story"
        ],
        "word_tiles": [
          "A",
          "happy",
          "team",
          "reads",
          "a",
          "calm",
          "story",
          "wait",
          "report"
        ]
      },
      {
        "prompt_bn": "আমরা আবার শুরু করতে পারি।",
        "expected_en": "We can start over.",
        "accepted_variants": [
          "They can start over."
        ],
        "required_keywords": [
          "can",
          "start over"
        ],
        "word_tiles": [
          "We",
          "can",
          "start",
          "over",
          "start small",
          "sorry"
        ]
      },
      {
        "prompt_bn": "আমরা গেটের পাশে অপেক্ষা করি।",
        "expected_en": "We wait by the gate.",
        "accepted_variants": [
          "We wait near the gate."
        ],
        "required_keywords": [
          "wait",
          "gate"
        ],
        "word_tiles": [
          "We",
          "wait",
          "by",
          "the",
          "gate",
          "read",
          "future"
        ]
      },
      {
        "prompt_bn": "উজ্জ্বল ভবিষ্যৎ এখানে আছে।",
        "expected_en": "The bright future is here.",
        "accepted_variants": [
          "A bright future is here."
        ],
        "required_keywords": [
          "future",
          "bright"
        ],
        "word_tiles": [
          "The",
          "bright",
          "future",
          "is",
          "here",
          "buy",
          "look"
        ]
      }
    ]
  },
  {
    "unit_id": "u018",
    "capstone_index": 0,
    "episode_title_en": "Unit 18 Story 1: Numbers on Paper by the Moon",
    "episode_title_bn": "ইউনিট ১৮ গল্প ১: চাঁদের আলোয় কাগজে সংখ্যা",
    "target_words": [
      "Friend",
      "Goodbye",
      "Moon",
      "Number",
      "Paper",
      "Rise",
      "Deal",
      "Love",
      "Table",
      "Eight",
      "Eighteen",
      "Eighty",
      "Eleven",
      "Fifteen",
      "Fifty",
      "Five",
      "Forty",
      "Four",
      "Fourteen",
      "Half"
    ],
    "story_lines": [
      {
        "en": "A kind friend sits at a wooden table with white paper and a calm number list.",
        "bn": "একজন সদয় বন্ধু সাদা কাগজ ও একটি শান্ত সংখ্যার তালিকা নিয়ে কাঠের টেবিলে বসে।",
        "used_words": [
          "Friend",
          "Table",
          "Paper",
          "Number"
        ]
      },
      {
        "en": "Four cups, five apples, eight spoons, and eleven books rest near fourteen pens.",
        "bn": "চৌদ্দটি কলমের কাছে চারটি কাপ, পাঁচটি আপেল, আটটি চামচ ও এগারোটি বই আছে।",
        "used_words": [
          "Four",
          "Five",
          "Eight",
          "Eleven",
          "Fourteen"
        ]
      },
      {
        "en": "We count fifteen seeds, eighteen coins, forty beads, fifty notes, and eighty leaves.",
        "bn": "আমরা পনেরোটি বীজ, আঠারোটি মুদ্রা, চল্লিশটি পুঁতি, পঞ্চাশটি নোট ও আশিটি পাতা গুনি।",
        "used_words": [
          "Fifteen",
          "Eighteen",
          "Forty",
          "Fifty",
          "Eighty"
        ]
      },
      {
        "en": "We share half a cake with warm love and make a fair deal for the shop.",
        "bn": "আমরা উষ্ণ ভালোবাসা নিয়ে অর্ধেক কেক ভাগ করি এবং দোকানের জন্য ন্যায্য চুক্তি করি।",
        "used_words": [
          "Half",
          "Love",
          "Deal"
        ]
      },
      {
        "en": "The round moon can rise high as friends wave and say, \"Goodbye.\"",
        "bn": "গোল চাঁদ উঁচুতে উঠতে পারে, আর বন্ধুরা হাত নেড়ে বলে, \"বিদায়।\"",
        "used_words": [
          "Moon",
          "Rise",
          "Goodbye"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "সব সংখ্যার সাথে বহুবচন (-s), \"half a cake\", ও \"can rise\" দিয়ে সহজ গণনার গল্প।",
      "rules_used": [
        {
          "rule_bn": "সংখ্যা + Plural -s",
          "en": "Four cups and eight spoons.",
          "bn": "চারটি কাপ ও আটটি চামচ।"
        },
        {
          "rule_bn": "at a table",
          "en": "Sits at a wooden table.",
          "bn": "কাঠের টেবিলে বসে।"
        },
        {
          "rule_bn": "can rise",
          "en": "The moon can rise high.",
          "bn": "চাঁদ উঁচুতে উঠতে পারে।"
        },
        {
          "rule_bn": "half a",
          "en": "Half a cake.",
          "bn": "অর্ধেক কেক।"
        }
      ],
      "easy_tip_bn": "একের বেশি যেকোনো সংখ্যা = নামের শেষে \"-s\"!"
    },
    "conversions": [
      {
        "prompt_bn": "একজন বন্ধু টেবিলের কাছে কাগজে একটি সংখ্যা লেখে।",
        "expected_en": "A friend writes a number on paper at the table.",
        "accepted_variants": [
          "A friend writes a number on paper."
        ],
        "required_keywords": [
          "friend",
          "number",
          "paper",
          "table"
        ],
        "word_tiles": [
          "A",
          "friend",
          "writes",
          "a",
          "number",
          "on",
          "paper",
          "at",
          "the",
          "table",
          "moon",
          "deal"
        ]
      },
      {
        "prompt_bn": "আটটি চামচ ও পাঁচটি আপেল এখানে আছে।",
        "expected_en": "Eight spoons and five apples are here.",
        "accepted_variants": [
          "Five apples and eight spoons are here."
        ],
        "required_keywords": [
          "eight",
          "five"
        ],
        "word_tiles": [
          "Eight",
          "spoons",
          "and",
          "five",
          "apples",
          "are",
          "here",
          "four",
          "eleven"
        ]
      },
      {
        "prompt_bn": "আমরা অর্ধেক কেক ভালোবাসা নিয়ে ভাগ করি।",
        "expected_en": "We share half a cake with love.",
        "accepted_variants": [
          "We share half a cake."
        ],
        "required_keywords": [
          "half",
          "love"
        ],
        "word_tiles": [
          "We",
          "share",
          "half",
          "a",
          "cake",
          "with",
          "love",
          "deal",
          "rise"
        ]
      },
      {
        "prompt_bn": "দোকানে পঞ্চাশটি নোট ও আশিটি পাতা আছে।",
        "expected_en": "The shop has fifty notes and eighty leaves.",
        "accepted_variants": [
          "There are fifty notes and eighty leaves."
        ],
        "required_keywords": [
          "fifty",
          "eighty"
        ],
        "word_tiles": [
          "The",
          "shop",
          "has",
          "fifty",
          "notes",
          "and",
          "eighty",
          "leaves",
          "forty",
          "fifteen"
        ]
      }
    ]
  },
  {
    "unit_id": "u018",
    "capstone_index": 1,
    "episode_title_en": "Unit 18 Story 2: Fair Deal With Eight, Forty, and Eighty",
    "episode_title_bn": "ইউনিট ১৮ গল্প ২: আট, চল্লিশ ও আশির ন্যায্য চুক্তি",
    "target_words": [
      "Friend",
      "Goodbye",
      "Moon",
      "Number",
      "Paper",
      "Rise",
      "Deal",
      "Love",
      "Table",
      "Eight",
      "Eighteen",
      "Eighty",
      "Eleven",
      "Fifteen",
      "Fifty",
      "Five",
      "Forty",
      "Four",
      "Fourteen",
      "Half"
    ],
    "story_lines": [
      {
        "en": "By the bright moon, a friend puts a number on clean paper on a table.",
        "bn": "উজ্জ্বল চাঁদের আলোয় একজন বন্ধু টেবিলের ওপর পরিষ্কার কাগজে একটি সংখ্যা রাখে।",
        "used_words": [
          "Moon",
          "Friend",
          "Number",
          "Paper",
          "Table"
        ]
      },
      {
        "en": "Four jars, five bags, eight lamps, eleven cards, and fourteen pins sit in rows.",
        "bn": "চারটি বয়াম, পাঁচটি ব্যাগ, আটটি বাতি, এগারোটি কার্ড ও চৌদ্দটি পিন সারিতে আছে।",
        "used_words": [
          "Four",
          "Five",
          "Eight",
          "Eleven",
          "Fourteen"
        ]
      },
      {
        "en": "Fifteen bowls, eighteen keys, forty cups, fifty coins, and eighty flags fill a box.",
        "bn": "পনেরোটি বাটি, আঠারোটি চাবি, চল্লিশটি কাপ, পঞ্চাশটি মুদ্রা ও আশিটি পতাকা একটি বাক্স ভরে দেয়।",
        "used_words": [
          "Fifteen",
          "Eighteen",
          "Forty",
          "Fifty",
          "Eighty"
        ]
      },
      {
        "en": "Two shops make a fair deal with love and share half the profit.",
        "bn": "দুটি দোকান ভালোবাসা নিয়ে ন্যায্য চুক্তি করে এবং অর্ধেক লাভ ভাগ করে।",
        "used_words": [
          "Deal",
          "Love",
          "Half"
        ]
      },
      {
        "en": "Early birds rise at dawn, and happy guests say, \"Goodbye.\"",
        "bn": "ভোরের পাখিরা সকালে ওঠে, এবং খুশি অতিথিরা বলে, \"বিদায়।\"",
        "used_words": [
          "Rise",
          "Goodbye"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "in rows, on paper, Plural -s, ও সহজ বর্তমান কালের ক্রিয়া।",
      "rules_used": [
        {
          "rule_bn": "সংখ্যা + বহুবচন",
          "en": "Fourteen pins sit in rows.",
          "bn": "চৌদ্দটি পিন সারিতে আছে।"
        },
        {
          "rule_bn": "with love",
          "en": "A fair deal with love.",
          "bn": "ভালোবাসা নিয়ে ন্যায্য চুক্তি।"
        },
        {
          "rule_bn": "at dawn",
          "en": "Early birds rise at dawn.",
          "bn": "ভোরের পাখিরা ভোরে ওঠে।"
        },
        {
          "rule_bn": "say",
          "en": "Guests say, \"Goodbye.\"",
          "bn": "অতিথিরা বলে, \"বিদায়।\""
        }
      ],
      "easy_tip_bn": "\"fourteen = ১৪, forty = ৪০\" — বানানটা খেয়াল রেখো!"
    },
    "conversions": [
      {
        "prompt_bn": "চারটি বয়াম ও এগারোটি কার্ড এখানে আছে।",
        "expected_en": "Four jars and eleven cards are here.",
        "accepted_variants": [
          "Eleven cards and four jars are here."
        ],
        "required_keywords": [
          "four",
          "eleven"
        ],
        "word_tiles": [
          "Four",
          "jars",
          "and",
          "eleven",
          "cards",
          "are",
          "here",
          "eight",
          "five"
        ]
      },
      {
        "prompt_bn": "পনেরোটি বাটি ও আঠারোটি চাবি বাক্সে আছে।",
        "expected_en": "Fifteen bowls and eighteen keys are in the box.",
        "accepted_variants": [
          "There are fifteen bowls and eighteen keys."
        ],
        "required_keywords": [
          "fifteen",
          "eighteen"
        ],
        "word_tiles": [
          "Fifteen",
          "bowls",
          "and",
          "eighteen",
          "keys",
          "are",
          "in",
          "the",
          "box",
          "fourteen",
          "forty"
        ]
      },
      {
        "prompt_bn": "দুটি দোকান একটি ন্যায্য চুক্তি করে।",
        "expected_en": "Two shops make a fair deal.",
        "accepted_variants": [
          "The two shops make a fair deal."
        ],
        "required_keywords": [
          "deal",
          "shops"
        ],
        "word_tiles": [
          "Two",
          "shops",
          "make",
          "a",
          "fair",
          "deal",
          "love",
          "half"
        ]
      },
      {
        "prompt_bn": "চাঁদের আলোয় আমরা \"বিদায়\" বলি।",
        "expected_en": "By the moon we say, \"Goodbye.\"",
        "accepted_variants": [
          "We say goodbye by the moon."
        ],
        "required_keywords": [
          "moon",
          "goodbye"
        ],
        "word_tiles": [
          "By",
          "the",
          "moon",
          "we",
          "say",
          "Goodbye",
          "rise",
          "paper"
        ]
      }
    ]
  },
  {
    "unit_id": "u019",
    "capstone_index": 0,
    "episode_title_en": "Unit 19 Story 1: From One to One Million",
    "episode_title_bn": "ইউনিট ১৯ গল্প ১: এক থেকে এক মিলিয়ন পর্যন্ত",
    "target_words": [
      "Hundred",
      "Million",
      "Nine",
      "Nineteen",
      "Ninety",
      "One",
      "Second",
      "Seven",
      "Seventeen",
      "Seventy",
      "Six",
      "Sixteen",
      "Sixty",
      "Ten",
      "Third",
      "Thirteen",
      "Thirty",
      "Thousand",
      "Three",
      "Total"
    ],
    "story_lines": [
      {
        "en": "One girl is at desk one, a second boy is near, and a third kid sits in row three.",
        "bn": "একটি মেয়ে প্রথম ডেস্কে, দ্বিতীয় ছেলেটি কাছে, এবং তৃতীয় বাচ্চাটি তৃতীয় সারিতে বসে।",
        "used_words": [
          "One",
          "Second",
          "Third",
          "Three"
        ]
      },
      {
        "en": "We count six pens, seven books, nine cups, and ten bags on the mat.",
        "bn": "আমরা মাদুরের ওপর ছয়টি কলম, সাতটি বই, নয়টি কাপ ও দশটি ব্যাগ গুনি।",
        "used_words": [
          "Six",
          "Seven",
          "Nine",
          "Ten"
        ]
      },
      {
        "en": "Thirteen kids, sixteen birds, seventeen stars, and nineteen ants move in calm lines.",
        "bn": "তেরোজন বাচ্চা, ষোলোটি পাখি, সতেরোটি তারা ও উনিশটি পিঁপড়া শান্ত সারিতে চলে।",
        "used_words": [
          "Thirteen",
          "Sixteen",
          "Seventeen",
          "Nineteen"
        ]
      },
      {
        "en": "Thirty seeds, sixty leaves, seventy roses, and ninety stones fill a neat garden.",
        "bn": "ত্রিশটি বীজ, ষাটটি পাতা, সত্তরটি গোলাপ ও নব্বইটি পাথর একটি পরিপাটি বাগান ভরিয়ে দেয়।",
        "used_words": [
          "Thirty",
          "Sixty",
          "Seventy",
          "Ninety"
        ]
      },
      {
        "en": "A hundred lamps, a thousand chairs, and a million stars make a grand total.",
        "bn": "একশ বাতি, এক হাজার চেয়ার ও দশ লাখ তারা একটি বড় মোট সংখ্যা তৈরি করে।",
        "used_words": [
          "Hundred",
          "Thousand",
          "Million",
          "Total"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "one/second/third ক্রম, সব বড় সংখ্যার সাথে Plural -s, এবং on/in প্রিপোজিশন।",
      "rules_used": [
        {
          "rule_bn": "একবচন বনাম বহুবচন",
          "en": "One girl; six pens.",
          "bn": "একটি মেয়ে; ছয়টি কলম।"
        },
        {
          "rule_bn": "ক্রম",
          "en": "A second boy; a third kid.",
          "bn": "দ্বিতীয় ছেলে; তৃতীয় বাচ্চা।"
        },
        {
          "rule_bn": "বড় সংখ্যা",
          "en": "A hundred lamps and a thousand chairs.",
          "bn": "একশ বাতি ও এক হাজার চেয়ার।"
        },
        {
          "rule_bn": "on / in",
          "en": "On the mat; in a garden.",
          "bn": "মাদুরের ওপর; বাগানে।"
        }
      ],
      "easy_tip_bn": "\"a hundred / a thousand / a million\" — এই তিনটির পরও বহুবচন \"-s\"!"
    },
    "conversions": [
      {
        "prompt_bn": "একটি মেয়ে ও তিনটি কলম এখানে আছে।",
        "expected_en": "One girl and three pens are here.",
        "accepted_variants": [
          "Three pens and one girl are here."
        ],
        "required_keywords": [
          "one",
          "three"
        ],
        "word_tiles": [
          "One",
          "girl",
          "and",
          "three",
          "pens",
          "are",
          "here",
          "six",
          "nine"
        ]
      },
      {
        "prompt_bn": "তৃতীয় চেয়ারটি দ্বিতীয় টেবিলের কাছে আছে।",
        "expected_en": "The third chair is near the second table.",
        "accepted_variants": [
          "A third chair is near a second table."
        ],
        "required_keywords": [
          "third",
          "second"
        ],
        "word_tiles": [
          "The",
          "third",
          "chair",
          "is",
          "near",
          "the",
          "second",
          "table",
          "one",
          "seven"
        ]
      },
      {
        "prompt_bn": "বাগানে সত্তরটি গোলাপ ও নব্বইটি পাথর আছে।",
        "expected_en": "Seventy roses and ninety stones are in the garden.",
        "accepted_variants": [
          "There are seventy roses and ninety stones."
        ],
        "required_keywords": [
          "seventy",
          "ninety"
        ],
        "word_tiles": [
          "Seventy",
          "roses",
          "and",
          "ninety",
          "stones",
          "are",
          "in",
          "the",
          "garden",
          "sixty",
          "thirty"
        ]
      },
      {
        "prompt_bn": "মোট সংখ্যাটি এক হাজার।",
        "expected_en": "The total number is a thousand.",
        "accepted_variants": [
          "The total is one thousand."
        ],
        "required_keywords": [
          "total",
          "thousand"
        ],
        "word_tiles": [
          "The",
          "total",
          "number",
          "is",
          "a",
          "thousand",
          "hundred",
          "million"
        ]
      }
    ]
  },
  {
    "unit_id": "u019",
    "capstone_index": 1,
    "episode_title_en": "Unit 19 Story 2: Counting Lamps for the Total",
    "episode_title_bn": "ইউনিট ১৯ গল্প ২: মোট হিসাবের জন্য বাতি গোনা",
    "target_words": [
      "Hundred",
      "Million",
      "Nine",
      "Nineteen",
      "Ninety",
      "One",
      "Second",
      "Seven",
      "Seventeen",
      "Seventy",
      "Six",
      "Sixteen",
      "Sixty",
      "Ten",
      "Third",
      "Thirteen",
      "Thirty",
      "Thousand",
      "Three",
      "Total"
    ],
    "story_lines": [
      {
        "en": "One helper starts the list, a second adds lamps, and a third checks three rows.",
        "bn": "একজন সহকারী তালিকা শুরু করে, দ্বিতীয়জন বাতি যোগ করে ও তৃতীয়জন তিনটি সারি দেখে।",
        "used_words": [
          "One",
          "Second",
          "Third",
          "Three"
        ]
      },
      {
        "en": "Six jars, seven plates, nine hats, and ten shoes wait in a clean room.",
        "bn": "ছয়টি বয়াম, সাতটি থালা, নয়টি টুপি ও দশটি জুতো একটি পরিষ্কার ঘরে আছে।",
        "used_words": [
          "Six",
          "Seven",
          "Nine",
          "Ten"
        ]
      },
      {
        "en": "Thirteen pencils, sixteen caps, seventeen cups, and nineteen maps sit in boxes.",
        "bn": "তেরোটি পেন্সিল, ষোলোটি ক্যাপ, সতেরোটি কাপ ও উনিশটি মানচিত্র বাক্সে আছে।",
        "used_words": [
          "Thirteen",
          "Sixteen",
          "Seventeen",
          "Nineteen"
        ]
      },
      {
        "en": "Thirty desks, sixty trays, seventy pots, and ninety chairs stand in a wide hall.",
        "bn": "ত্রিশটি ডেস্ক, ষাটটি ট্রে, সত্তরটি হাঁড়ি ও নব্বইটি চেয়ার বড় হলঘরে আছে।",
        "used_words": [
          "Thirty",
          "Sixty",
          "Seventy",
          "Ninety"
        ]
      },
      {
        "en": "A hundred flags, a thousand lights, and a million smiles make the total bright.",
        "bn": "একশ পতাকা, এক হাজার আলো ও দশ লাখ হাসি মোট হিসাবকে উজ্জ্বল করে।",
        "used_words": [
          "Hundred",
          "Thousand",
          "Million",
          "Total"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "একবচন (one helper starts) ও বহুবচন (six jars wait) পাশাপাশি দেখে সহজে শেখা যায়।",
      "rules_used": [
        {
          "rule_bn": "একবচনে -s",
          "en": "One helper starts the list.",
          "bn": "একজন সহকারী তালিকা শুরু করে।"
        },
        {
          "rule_bn": "বহুবচনে -s নেই",
          "en": "Six jars wait in a room.",
          "bn": "ছয়টি বয়াম ঘরে আছে।"
        },
        {
          "rule_bn": "a hundred / thousand",
          "en": "A hundred flags and a thousand lights.",
          "bn": "একশ পতাকা ও এক হাজার আলো।"
        },
        {
          "rule_bn": "the total",
          "en": "Make the total bright.",
          "bn": "মোট হিসাবকে উজ্জ্বল করে।"
        }
      ],
      "easy_tip_bn": "\"six = ৬, sixteen = ১৬, sixty = ৬০\" — একই ছন্দে মনে রাখো!"
    },
    "conversions": [
      {
        "prompt_bn": "একজন সহকারী তালিকা শুরু করে।",
        "expected_en": "One helper starts the list.",
        "accepted_variants": [
          "A helper starts the list."
        ],
        "required_keywords": [
          "one",
          "list"
        ],
        "word_tiles": [
          "One",
          "helper",
          "starts",
          "the",
          "list",
          "second",
          "third"
        ]
      },
      {
        "prompt_bn": "ছয়টি বয়াম ও দশটি জুতো ঘরে আছে।",
        "expected_en": "Six jars and ten shoes are in the room.",
        "accepted_variants": [
          "Ten shoes and six jars are in the room."
        ],
        "required_keywords": [
          "six",
          "ten"
        ],
        "word_tiles": [
          "Six",
          "jars",
          "and",
          "ten",
          "shoes",
          "are",
          "in",
          "the",
          "room",
          "seven",
          "nine"
        ]
      },
      {
        "prompt_bn": "ত্রিশটি ডেস্ক ও ষাটটি ট্রে এখানে আছে।",
        "expected_en": "Thirty desks and sixty trays are here.",
        "accepted_variants": [
          "Here are thirty desks and sixty trays."
        ],
        "required_keywords": [
          "thirty",
          "sixty"
        ],
        "word_tiles": [
          "Thirty",
          "desks",
          "and",
          "sixty",
          "trays",
          "are",
          "here",
          "thirteen",
          "sixteen"
        ]
      },
      {
        "prompt_bn": "একশ পতাকা ও এক মিলিয়ন হাসি সুন্দর।",
        "expected_en": "A hundred flags and a million smiles are nice.",
        "accepted_variants": [
          "One hundred flags and a million smiles are nice."
        ],
        "required_keywords": [
          "hundred",
          "million"
        ],
        "word_tiles": [
          "A",
          "hundred",
          "flags",
          "and",
          "a",
          "million",
          "smiles",
          "are",
          "nice",
          "thousand",
          "total"
        ]
      }
    ]
  },
  {
    "unit_id": "u020",
    "capstone_index": 0,
    "episode_title_en": "Unit 20 Story 1: Dawn Routine and Clear Places",
    "episode_title_bn": "ইউনিট ২০ গল্প ১: ভোরের রুটিন ও স্পষ্ট অবস্থান",
    "target_words": [
      "Twelve",
      "Twenty",
      "Two",
      "Zero",
      "All",
      "Both",
      "Few",
      "Many",
      "Much",
      "Get up",
      "Put on",
      "Turn off",
      "Turn on",
      "Thought",
      "At",
      "Between",
      "Down",
      "Far",
      "In",
      "Left"
    ],
    "story_lines": [
      {
        "en": "Both friends get up early at six with zero stress and a calm thought.",
        "bn": "উভয় বন্ধু শূন্য দুশ্চিন্তা ও একটি শান্ত চিন্তা নিয়ে ভোরে ছয়টায় ঘুম থেকে ওঠে।",
        "used_words": [
          "Both",
          "Get up",
          "At",
          "Zero",
          "Thought"
        ]
      },
      {
        "en": "We put on warm coats, turn on a lamp, and count two mugs, twelve spoons, and twenty berries.",
        "bn": "আমরা উষ্ণ কোট পরি, বাতি জ্বালাই এবং দুটি মগ, বারোটি চামচ ও বিশটি ফল গুনি।",
        "used_words": [
          "Put on",
          "Turn on",
          "Two",
          "Twelve",
          "Twenty"
        ]
      },
      {
        "en": "A few nuts, many green leaves, and much cold water are in the clean kitchen.",
        "bn": "পরিষ্কার রান্নাঘরে অল্প বাদাম, অনেক সবুজ পাতা ও অনেক ঠান্ডা পানি আছে।",
        "used_words": [
          "Few",
          "Many",
          "Much",
          "In"
        ]
      },
      {
        "en": "All kids walk down the stairs to a shop on the left side, between two parks.",
        "bn": "সব বাচ্চা সিঁড়ি দিয়ে নিচে নেমে দুটি পার্কের মাঝে বাম পাশের দোকানে যায়।",
        "used_words": [
          "All",
          "Down",
          "Left",
          "Between"
        ]
      },
      {
        "en": "The sea is far, and at dusk they turn off every lamp and rest.",
        "bn": "সমুদ্রটি দূরে, এবং সন্ধ্যায় তারা প্রতিটি বাতি নিভিয়ে বিশ্রাম নেয়।",
        "used_words": [
          "Far",
          "At",
          "Turn off"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "get up/put on/turn on/turn off, many/much/few, এবং between/down/in/at/left।",
      "rules_used": [
        {
          "rule_bn": "Phrasal Verbs",
          "en": "Get up early; put on a coat.",
          "bn": "ভোরে ওঠো; কোট পরো।"
        },
        {
          "rule_bn": "many / much / few",
          "en": "Many leaves and much water.",
          "bn": "অনেক পাতা ও অনেক পানি।"
        },
        {
          "rule_bn": "between / on the left",
          "en": "Between two parks on the left.",
          "bn": "দুটি পার্কের মাঝে বাম পাশে।"
        },
        {
          "rule_bn": "turn on / off",
          "en": "Turn on a lamp; turn off every lamp.",
          "bn": "বাতি জ্বালাও; বাতি নেভাও।"
        }
      ],
      "easy_tip_bn": "\"between\" = দুটির মাঝে, \"a few\" = অল্প কয়েকটি!"
    },
    "conversions": [
      {
        "prompt_bn": "আমরা ছয়টায় ঘুম থেকে উঠি এবং কোট পরি।",
        "expected_en": "We get up at six and put on coats.",
        "accepted_variants": [
          "We get up at six and put on a coat."
        ],
        "required_keywords": [
          "get up",
          "at",
          "put on"
        ],
        "word_tiles": [
          "We",
          "get",
          "up",
          "at",
          "six",
          "and",
          "put",
          "on",
          "coats",
          "turn on",
          "turn off"
        ]
      },
      {
        "prompt_bn": "ঘরে অনেক পাতা ও অনেক পানি আছে।",
        "expected_en": "Many leaves and much water are in the room.",
        "accepted_variants": [
          "There are many leaves and much water in the room."
        ],
        "required_keywords": [
          "many",
          "much",
          "in"
        ],
        "word_tiles": [
          "Many",
          "leaves",
          "and",
          "much",
          "water",
          "are",
          "in",
          "the",
          "room",
          "few",
          "all"
        ]
      },
      {
        "prompt_bn": "দোকানটি দুটি পার্কের মাঝে বাম পাশে আছে।",
        "expected_en": "The shop is between two parks on the left.",
        "accepted_variants": [
          "A shop is between two parks on the left."
        ],
        "required_keywords": [
          "between",
          "left"
        ],
        "word_tiles": [
          "The",
          "shop",
          "is",
          "between",
          "two",
          "parks",
          "on",
          "the",
          "left",
          "down",
          "far"
        ]
      },
      {
        "prompt_bn": "উভয় বন্ধু বাতিটি নিভিয়ে দেয়।",
        "expected_en": "Both friends turn off the lamp.",
        "accepted_variants": [
          "Both friends turn off a lamp."
        ],
        "required_keywords": [
          "both",
          "turn off"
        ],
        "word_tiles": [
          "Both",
          "friends",
          "turn",
          "off",
          "the",
          "lamp",
          "turn on",
          "zero"
        ]
      }
    ]
  },
  {
    "unit_id": "u020",
    "capstone_index": 1,
    "episode_title_en": "Unit 20 Story 2: Many Apples, Zero Mess",
    "episode_title_bn": "ইউনিট ২০ গল্প ২: অনেক আপেল, শূন্য অগোছালো ভাব",
    "target_words": [
      "Twelve",
      "Twenty",
      "Two",
      "Zero",
      "All",
      "Both",
      "Few",
      "Many",
      "Much",
      "Get up",
      "Put on",
      "Turn off",
      "Turn on",
      "Thought",
      "At",
      "Between",
      "Down",
      "Far",
      "In",
      "Left"
    ],
    "story_lines": [
      {
        "en": "At dawn, all helpers get up with a bright thought and turn on the hall lights.",
        "bn": "ভোরে সব সহকারী একটি উজ্জ্বল চিন্তা নিয়ে ঘুম থেকে ওঠে এবং হলঘরের আলো জ্বালায়।",
        "used_words": [
          "At",
          "All",
          "Get up",
          "Thought",
          "Turn on"
        ]
      },
      {
        "en": "Both teams put on clean aprons and arrange two trays, twelve cups, and twenty plates.",
        "bn": "উভয় দল পরিষ্কার অ্যাপ্রোন পরে এবং দুটি ট্রে, বারোটি কাপ ও বিশটি থালা সাজায়।",
        "used_words": [
          "Both",
          "Put on",
          "Two",
          "Twelve",
          "Twenty"
        ]
      },
      {
        "en": "There is zero dust, a few napkins, many apples, and much fresh milk in the pot.",
        "bn": "হাঁড়িতে শূন্য ধুলো, অল্প ন্যাপকিন, অনেক আপেল ও অনেক তাজা দুধ আছে।",
        "used_words": [
          "Zero",
          "Few",
          "Many",
          "Much",
          "In"
        ]
      },
      {
        "en": "We carry a basket down the road, far past the gate, and stop between two trees on the left.",
        "bn": "আমরা ঝুড়ি নিয়ে রাস্তায় নিচে, গেট ছাড়িয়ে দূরে যাই এবং বাম পাশে দুটি গাছের মাঝে থামি।",
        "used_words": [
          "Down",
          "Far",
          "Between",
          "Left"
        ]
      },
      {
        "en": "At night, we turn off every bright lamp with calm hearts.",
        "bn": "রাতে আমরা শান্ত মন নিয়ে প্রতিটি উজ্জ্বল বাতি নিভিয়ে দিই।",
        "used_words": [
          "At",
          "Turn off"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "At/in/between/down/left প্রিপোজিশন, সংখ্যা + Plural -s, এবং many/much ব্যবহার।",
      "rules_used": [
        {
          "rule_bn": "at dawn / at night",
          "en": "At night, we turn off lamps.",
          "bn": "রাতে আমরা বাতি নিভিয়ে দিই।"
        },
        {
          "rule_bn": "put on / turn on",
          "en": "Put on clean aprons.",
          "bn": "পরিষ্কার অ্যাপ্রোন পরে।"
        },
        {
          "rule_bn": "much বনাম many",
          "en": "Many apples and much milk.",
          "bn": "অনেক আপেল ও অনেক দুধ।"
        },
        {
          "rule_bn": "zero / all / both",
          "en": "Zero dust; all helpers.",
          "bn": "শূন্য ধুলো; সব সহকারী।"
        }
      ],
      "easy_tip_bn": "\"zero dust\" = কোনো ধুলো নেই, \"both teams\" = দুটি দলই!"
    },
    "conversions": [
      {
        "prompt_bn": "সব সহকারী ভোরে ঘুম থেকে ওঠে।",
        "expected_en": "All helpers get up at dawn.",
        "accepted_variants": [
          "All helpers get up early."
        ],
        "required_keywords": [
          "all",
          "get up",
          "at"
        ],
        "word_tiles": [
          "All",
          "helpers",
          "get",
          "up",
          "at",
          "dawn",
          "both",
          "far"
        ]
      },
      {
        "prompt_bn": "উভয় দল আলো জ্বালায়।",
        "expected_en": "Both teams turn on the lights.",
        "accepted_variants": [
          "Both teams turn on lights."
        ],
        "required_keywords": [
          "both",
          "turn on"
        ],
        "word_tiles": [
          "Both",
          "teams",
          "turn",
          "on",
          "the",
          "lights",
          "turn off",
          "put on"
        ]
      },
      {
        "prompt_bn": "ঝুড়িতে অল্প ন্যাপকিন ও অনেক আপেল আছে।",
        "expected_en": "A few napkins and many apples are in the basket.",
        "accepted_variants": [
          "Many apples and a few napkins are in the basket."
        ],
        "required_keywords": [
          "few",
          "many",
          "in"
        ],
        "word_tiles": [
          "A",
          "few",
          "napkins",
          "and",
          "many",
          "apples",
          "are",
          "in",
          "the",
          "basket",
          "much",
          "zero"
        ]
      },
      {
        "prompt_bn": "বাড়িটি দূরে বাম পাশে আছে।",
        "expected_en": "The house is far on the left.",
        "accepted_variants": [
          "A house is far on the left."
        ],
        "required_keywords": [
          "far",
          "left"
        ],
        "word_tiles": [
          "The",
          "house",
          "is",
          "far",
          "on",
          "the",
          "left",
          "down",
          "between"
        ]
      }
    ]
  },
  {
    "unit_id": "u021",
    "capstone_index": 0,
    "episode_title_en": "Unit 21 Story 1: Friends Near the Park",
    "episode_title_bn": "ইউনিট ২১ গল্প ১: পার্কের কাছে বন্ধুরা",
    "target_words": [
      "Near",
      "On",
      "Under",
      "Up",
      "Am",
      "Are",
      "Be",
      "Can",
      "Could",
      "Did",
      "Do",
      "Does",
      "Had",
      "Has",
      "Have",
      "He",
      "Her",
      "Him",
      "His",
      "I"
    ],
    "story_lines": [
      {
        "en": "I am calm near a tall tree, and a red ball sits on soft grass under a bench.",
        "bn": "আমি একটি লম্বা গাছের কাছে শান্ত আছি, এবং একটি লাল বল বেঞ্চের নিচে নরম ঘাসের ওপর আছে।",
        "used_words": [
          "I",
          "Am",
          "Near",
          "On",
          "Under"
        ]
      },
      {
        "en": "Two white birds fly up high, and we are happy with calm wind.",
        "bn": "দুটি সাদা পাখি ওপরে উড়ে যায়, এবং শান্ত বাতাসে আমরা খুশি।",
        "used_words": [
          "Up",
          "Are"
        ]
      },
      {
        "en": "He can be kind, and I have a neat bag, and she has her warm scarf.",
        "bn": "সে সদয় হতে পারে, আমার একটি পরিপাটি ব্যাগ আছে, এবং তার একটি উষ্ণ স্কার্ফ আছে।",
        "used_words": [
          "He",
          "Can",
          "Be",
          "I",
          "Have",
          "Has",
          "Her"
        ]
      },
      {
        "en": "Friends sit with him, and he puts his blue cap by her clean notebook.",
        "bn": "বন্ধুরা তার সাথে বসে, এবং সে তার নীল ক্যাপটি তার পরিষ্কার খাতার পাশে রাখে।",
        "used_words": [
          "Him",
          "He",
          "His",
          "Her"
        ]
      },
      {
        "en": "We do good work, he does a neat job, and a wall chart shows could, did, and had.",
        "bn": "আমরা ভালো কাজ করি, সে পরিপাটি কাজ করে, এবং একটি দেয়াল চার্টে \"could\", \"did\" ও \"had\" দেখা যায়।",
        "used_words": [
          "Do",
          "Does",
          "Could",
          "Did",
          "Had"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "am/is/are, have/has, can be, মূল ক্রিয়া do/does এবং অবস্থান। \"could / did / had\" এখানে এই ইউনিটের বাধ্যতামূলক শব্দ।",
      "rules_used": [
        {
          "rule_bn": "am / are / can be",
          "en": "He can be kind.",
          "bn": "সে সদয় হতে পারে।"
        },
        {
          "rule_bn": "have / has",
          "en": "I have a bag; she has a scarf.",
          "bn": "আমার ব্যাগ আছে; তার স্কার্ফ আছে।"
        },
        {
          "rule_bn": "মূল ক্রিয়া do / does",
          "en": "We do good work; he does a job.",
          "bn": "আমরা ভালো কাজ করি; সে কাজ করে।"
        },
        {
          "rule_bn": "near / on / under / up",
          "en": "Under a bench on soft grass.",
          "bn": "নরম ঘাসের ওপর বেঞ্চের নিচে।"
        }
      ],
      "easy_tip_bn": "I/we/they → have ও do; he/she/it → has ও does!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি একটি গাছের কাছে শান্ত আছি।",
        "expected_en": "I am calm near a tree.",
        "accepted_variants": [
          "I am calm near the tree."
        ],
        "required_keywords": [
          "am",
          "near"
        ],
        "word_tiles": [
          "I",
          "am",
          "calm",
          "near",
          "a",
          "tree",
          "under",
          "up"
        ]
      },
      {
        "prompt_bn": "সে তার নীল ক্যাপটি এখানে রাখে।",
        "expected_en": "He puts his blue cap here.",
        "accepted_variants": [
          "He puts his cap here."
        ],
        "required_keywords": [
          "he",
          "his"
        ],
        "word_tiles": [
          "He",
          "puts",
          "his",
          "blue",
          "cap",
          "here",
          "her",
          "him"
        ]
      },
      {
        "prompt_bn": "আমরা ভালো কাজ করি এবং সে পরিপাটি কাজ করে।",
        "expected_en": "We do good work and he does a neat job.",
        "accepted_variants": [
          "We do work and he does a job."
        ],
        "required_keywords": [
          "do",
          "does"
        ],
        "word_tiles": [
          "We",
          "do",
          "good",
          "work",
          "and",
          "he",
          "does",
          "a",
          "neat",
          "job",
          "had",
          "did"
        ]
      },
      {
        "prompt_bn": "একটি লাল বল বেঞ্চের নিচে আছে।",
        "expected_en": "A red ball is under the bench.",
        "accepted_variants": [
          "A red ball sits under a bench."
        ],
        "required_keywords": [
          "under",
          "on"
        ],
        "word_tiles": [
          "A",
          "red",
          "ball",
          "is",
          "under",
          "the",
          "bench",
          "near",
          "are"
        ]
      }
    ]
  },
  {
    "unit_id": "u021",
    "capstone_index": 1,
    "episode_title_en": "Unit 21 Story 2: Calm Day for Him and Her",
    "episode_title_bn": "ইউনিট ২১ গল্প ২: তার ও আমার শান্ত দিন",
    "target_words": [
      "Near",
      "On",
      "Under",
      "Up",
      "Am",
      "Are",
      "Be",
      "Can",
      "Could",
      "Did",
      "Do",
      "Does",
      "Had",
      "Has",
      "Have",
      "He",
      "Her",
      "Him",
      "His",
      "I"
    ],
    "story_lines": [
      {
        "en": "I am near the lake, and kids are up early on a sunny path.",
        "bn": "আমি হ্রদের কাছে আছি, এবং বাচ্চারা রোদেলা পথে ভোরে উঠেছে।",
        "used_words": [
          "I",
          "Am",
          "Near",
          "Are",
          "Up",
          "On"
        ]
      },
      {
        "en": "A small dog rests under a big umbrella and we can be calm here.",
        "bn": "একটি ছোট কুকুর একটি বড় ছাতার নিচে বিশ্রাম নেয় এবং আমরা এখানে শান্ত থাকতে পারি।",
        "used_words": [
          "Under",
          "Can",
          "Be"
        ]
      },
      {
        "en": "He brings his green mat for her, and friends have warm snacks with him.",
        "bn": "সে তার জন্য সবুজ মাদুর আনে, এবং বন্ধুরা তার সাথে উষ্ণ নাশতা রাখে।",
        "used_words": [
          "He",
          "His",
          "Her",
          "Have",
          "Him"
        ]
      },
      {
        "en": "She has a small bell, we do simple art, and he does a calm tune.",
        "bn": "তার একটি ছোট ঘণ্টা আছে, আমরা সহজ ছবি আঁকি এবং সে একটি শান্ত সুর বাজায়।",
        "used_words": [
          "Has",
          "Do",
          "Does"
        ]
      },
      {
        "en": "On a wooden card near the gate sit three words: could, did, and had.",
        "bn": "গেটের কাছে একটি কাঠের কার্ডে তিনটি শব্দ আছে: \"could\", \"did\" ও \"had\"।",
        "used_words": [
          "Could",
          "Did",
          "Had"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "am/are, have/has, do/does এবং সর্বনাম he/him/his/her এর সহজ ব্যবহার।",
      "rules_used": [
        {
          "rule_bn": "I am / We are",
          "en": "I am near the lake.",
          "bn": "আমি হ্রদের কাছে আছি।"
        },
        {
          "rule_bn": "can be",
          "en": "We can be calm here.",
          "bn": "আমরা এখানে শান্ত থাকতে পারি।"
        },
        {
          "rule_bn": "do / does",
          "en": "We do art; he does a tune.",
          "bn": "আমরা আঁকি; সে সুর বাজায়।"
        },
        {
          "rule_bn": "on / under / near",
          "en": "Under a big umbrella.",
          "bn": "একটি বড় ছাতার নিচে।"
        }
      ],
      "easy_tip_bn": "\"his\" = ছেলের তার, \"her\" = মেয়ের তার!"
    },
    "conversions": [
      {
        "prompt_bn": "আমরা এখানে শান্ত থাকতে পারি।",
        "expected_en": "We can be calm here.",
        "accepted_variants": [
          "We can be calm."
        ],
        "required_keywords": [
          "can",
          "be"
        ],
        "word_tiles": [
          "We",
          "can",
          "be",
          "calm",
          "here",
          "are",
          "could"
        ]
      },
      {
        "prompt_bn": "তার একটি ছোট ঘণ্টা আছে।",
        "expected_en": "She has a small bell.",
        "accepted_variants": [
          "He has a small bell."
        ],
        "required_keywords": [
          "has",
          "bell"
        ],
        "word_tiles": [
          "She",
          "has",
          "a",
          "small",
          "bell",
          "have",
          "had"
        ]
      },
      {
        "prompt_bn": "বন্ধুরা তার সাথে বসে।",
        "expected_en": "Friends sit with him.",
        "accepted_variants": [
          "The friends sit with him."
        ],
        "required_keywords": [
          "him",
          "with"
        ],
        "word_tiles": [
          "Friends",
          "sit",
          "with",
          "him",
          "his",
          "her"
        ]
      },
      {
        "prompt_bn": "আমি হ্রদের কাছে আছি।",
        "expected_en": "I am near the lake.",
        "accepted_variants": [
          "I am near a lake."
        ],
        "required_keywords": [
          "i",
          "am",
          "near"
        ],
        "word_tiles": [
          "I",
          "am",
          "near",
          "the",
          "lake",
          "on",
          "under"
        ]
      }
    ]
  },
  {
    "unit_id": "u022",
    "capstone_index": 0,
    "episode_title_en": "Unit 22 Story 1: This, That, These, and Those",
    "episode_title_bn": "ইউনিট ২২ গল্প ১: এই, ওই, এগুলো ও ওগুলো",
    "target_words": [
      "Is",
      "It",
      "Me",
      "Must",
      "My",
      "Our",
      "She",
      "Should",
      "That",
      "Their",
      "Them",
      "These",
      "They",
      "This",
      "Those",
      "Us",
      "Was",
      "We",
      "Were",
      "Would"
    ],
    "story_lines": [
      {
        "en": "It is a bright day, and this blue bag near me is my favorite.",
        "bn": "এটি একটি উজ্জ্বল দিন, এবং আমার কাছের এই নীল ব্যাগটি আমার প্রিয়।",
        "used_words": [
          "It",
          "Is",
          "This",
          "Me",
          "My"
        ]
      },
      {
        "en": "She visits our clean room and checks that red clock on the wall.",
        "bn": "সে আমাদের পরিষ্কার ঘরে আসে এবং দেয়ালের ওই লাল ঘড়িটি দেখে।",
        "used_words": [
          "She",
          "Our",
          "That"
        ]
      },
      {
        "en": "These white cups are clean, and those green trees sway by the gate.",
        "bn": "এই সাদা কাপগুলো পরিষ্কার, এবং ওই সবুজ গাছগুলো গেটের পাশে দোলে।",
        "used_words": [
          "These",
          "Those"
        ]
      },
      {
        "en": "They bring warm bread for us, and we share fresh fruit with them and their kids.",
        "bn": "তারা আমাদের জন্য গরম রুটি আনে, এবং আমরা তাদের ও তাদের বাচ্চাদের সাথে তাজা ফল ভাগ করি।",
        "used_words": [
          "They",
          "Us",
          "We",
          "Them",
          "Their"
        ]
      },
      {
        "en": "A calm note on my desk shows five vocab words: must, should, was, were, and would.",
        "bn": "আমার ডেস্কের একটি শান্ত নোটে পাঁচটি শব্দভাণ্ডারের শব্দ আছে: \"must\", \"should\", \"was\", \"were\" ও \"would\"।",
        "used_words": [
          "Must",
          "Should",
          "Was",
          "Were",
          "Would"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "this/that/these/those ও সর্বনাম ঝালাই। \"must/should/was/were/would\" এখানে এই ইউনিটের বাধ্যতামূলক শব্দ।",
      "rules_used": [
        {
          "rule_bn": "this / these",
          "en": "This bag; these cups.",
          "bn": "এই ব্যাগ; এই কাপগুলো।"
        },
        {
          "rule_bn": "that / those",
          "en": "That clock; those trees.",
          "bn": "ওই ঘড়ি; ওই গাছগুলো।"
        },
        {
          "rule_bn": "It is",
          "en": "It is a bright day.",
          "bn": "এটি একটি উজ্জ্বল দিন।"
        },
        {
          "rule_bn": "they / them / us",
          "en": "They bring bread for us.",
          "bn": "তারা আমাদের জন্য রুটি আনে।"
        }
      ],
      "easy_tip_bn": "কাছে = this/these, দূরে = that/those!"
    },
    "conversions": [
      {
        "prompt_bn": "এই ব্যাগটি পরিষ্কার এবং ওই কাপগুলো সাদা।",
        "expected_en": "This bag is clean and those cups are white.",
        "accepted_variants": [
          "This bag is clean, and those cups are white."
        ],
        "required_keywords": [
          "this",
          "is",
          "those"
        ],
        "word_tiles": [
          "This",
          "bag",
          "is",
          "clean",
          "and",
          "those",
          "cups",
          "are",
          "white",
          "that",
          "these"
        ]
      },
      {
        "prompt_bn": "সে আমাদের পরিষ্কার ঘরে আসে।",
        "expected_en": "She visits our clean room.",
        "accepted_variants": [
          "She visits our room."
        ],
        "required_keywords": [
          "she",
          "our"
        ],
        "word_tiles": [
          "She",
          "visits",
          "our",
          "clean",
          "room",
          "their",
          "they"
        ]
      },
      {
        "prompt_bn": "তারা আমাদের জন্য গরম রুটি আনে।",
        "expected_en": "They bring warm bread for us.",
        "accepted_variants": [
          "They bring hot bread for us."
        ],
        "required_keywords": [
          "they",
          "us"
        ],
        "word_tiles": [
          "They",
          "bring",
          "warm",
          "bread",
          "for",
          "us",
          "them",
          "we"
        ]
      },
      {
        "prompt_bn": "এটি আমার নীল কলম।",
        "expected_en": "It is my blue pen.",
        "accepted_variants": [
          "This is my blue pen."
        ],
        "required_keywords": [
          "it",
          "is",
          "my"
        ],
        "word_tiles": [
          "It",
          "is",
          "my",
          "blue",
          "pen",
          "me",
          "must"
        ]
      }
    ]
  },
  {
    "unit_id": "u022",
    "capstone_index": 1,
    "episode_title_en": "Unit 22 Story 2: Our Room and Their Garden",
    "episode_title_bn": "ইউনিট ২২ গল্প ২: আমাদের ঘর ও তাদের বাগান",
    "target_words": [
      "Is",
      "It",
      "Me",
      "Must",
      "My",
      "Our",
      "She",
      "Should",
      "That",
      "Their",
      "Them",
      "These",
      "They",
      "This",
      "Those",
      "Us",
      "Was",
      "We",
      "Were",
      "Would"
    ],
    "story_lines": [
      {
        "en": "This small yard is our calm spot, and it is nice with me and my sister.",
        "bn": "এই ছোট উঠোনটি আমাদের শান্ত জায়গা, এবং আমার ও আমার বোনের সাথে এটি সুন্দর।",
        "used_words": [
          "This",
          "Our",
          "Is",
          "It",
          "Me",
          "My"
        ]
      },
      {
        "en": "She likes that yellow rose and these pink flowers near the bench.",
        "bn": "সে ওই হলুদ গোলাপটি ও বেঞ্চের কাছের এই গোলাপি ফুলগুলো পছন্দ করে।",
        "used_words": [
          "She",
          "That",
          "These"
        ]
      },
      {
        "en": "Those tall pines stand in their garden, and they care for them daily.",
        "bn": "ওই লম্বা পাইন গাছগুলো তাদের বাগানে আছে, এবং তারা প্রতিদিন সেগুলোর যত্ন নেয়।",
        "used_words": [
          "Those",
          "Their",
          "They",
          "Them"
        ]
      },
      {
        "en": "We greet them warmly, and they bring sweet fruit to us.",
        "bn": "আমরা তাদের উষ্ণ অভিবাদন জানাই, এবং তারা আমাদের মিষ্টি ফল দেয়।",
        "used_words": [
          "We",
          "Them",
          "They",
          "Us"
        ]
      },
      {
        "en": "On a wooden board sit five words from class: must, should, was, were, and would.",
        "bn": "একটি কাঠের বোর্ডে শ্রেণির পাঁচটি শব্দ আছে: \"must\", \"should\", \"was\", \"were\" ও \"would\"।",
        "used_words": [
          "Must",
          "Should",
          "Was",
          "Were",
          "Would"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "it is, this/that/these/those, এবং সর্বনাম (we/us, they/them) এর সহজ অনুশীলন।",
      "rules_used": [
        {
          "rule_bn": "this / that",
          "en": "This yard; that yellow rose.",
          "bn": "এই উঠোন; ওই হলুদ গোলাপ।"
        },
        {
          "rule_bn": "these / those",
          "en": "These flowers; those pines.",
          "bn": "এই ফুলগুলো; ওই পাইনগুলো।"
        },
        {
          "rule_bn": "we / us",
          "en": "They bring fruit to us.",
          "bn": "তারা আমাদের ফল দেয়।"
        },
        {
          "rule_bn": "they / them",
          "en": "We greet them warmly.",
          "bn": "আমরা তাদের উষ্ণ অভিবাদন জানাই।"
        }
      ],
      "easy_tip_bn": "we → us, they → them, I → me!"
    },
    "conversions": [
      {
        "prompt_bn": "এই ফুলগুলো সুন্দর এবং ওই গাছগুলো লম্বা।",
        "expected_en": "These flowers are nice and those trees are tall.",
        "accepted_variants": [
          "These flowers are nice, and those trees are tall."
        ],
        "required_keywords": [
          "these",
          "those"
        ],
        "word_tiles": [
          "These",
          "flowers",
          "are",
          "nice",
          "and",
          "those",
          "trees",
          "are",
          "tall",
          "this",
          "that"
        ]
      },
      {
        "prompt_bn": "আমরা তাদের উষ্ণ অভিবাদন জানাই।",
        "expected_en": "We greet them warmly.",
        "accepted_variants": [
          "We greet them."
        ],
        "required_keywords": [
          "we",
          "them"
        ],
        "word_tiles": [
          "We",
          "greet",
          "them",
          "warmly",
          "us",
          "they"
        ]
      },
      {
        "prompt_bn": "সে ওই হলুদ গোলাপটি পছন্দ করে।",
        "expected_en": "She likes that yellow rose.",
        "accepted_variants": [
          "She likes that rose."
        ],
        "required_keywords": [
          "she",
          "that"
        ],
        "word_tiles": [
          "She",
          "likes",
          "that",
          "yellow",
          "rose",
          "this",
          "our"
        ]
      },
      {
        "prompt_bn": "তারা তাদের বাগানের যত্ন নেয়।",
        "expected_en": "They care for their garden.",
        "accepted_variants": [
          "They care for the garden."
        ],
        "required_keywords": [
          "they",
          "their"
        ],
        "word_tiles": [
          "They",
          "care",
          "for",
          "their",
          "garden",
          "our",
          "us"
        ]
      }
    ]
  },
  {
    "unit_id": "u023",
    "capstone_index": 0,
    "episode_title_en": "Unit 23 Story 1: Clear Answers in the Park",
    "episode_title_bn": "ইউনিট ২৩ গল্প ১: পার্কে স্পষ্ট উত্তর",
    "target_words": [
      "You",
      "Your",
      "How",
      "How far",
      "How long",
      "How many",
      "How much",
      "What",
      "When",
      "Where",
      "Which",
      "Who",
      "Whom",
      "Whose",
      "Why",
      "Again",
      "Here",
      "Maybe",
      "Really",
      "Still"
    ],
    "story_lines": [
      {
        "en": "Here is your blue map, and you know how nice this park is.",
        "bn": "এখানে তোমার নীল মানচিত্র আছে, এবং তুমি জানো এই পার্কটি কত সুন্দর।",
        "used_words": [
          "Here",
          "Your",
          "You",
          "How"
        ]
      },
      {
        "en": "We check how far the lake is, how long the trail is, and where the gate sits.",
        "bn": "আমরা দেখি হ্রদটি কত দূরে, পথটি কত লম্বা এবং গেটটি কোথায় আছে।",
        "used_words": [
          "How far",
          "How long",
          "Where"
        ]
      },
      {
        "en": "I count how many ducks swim and how much calm water fills the pond.",
        "bn": "আমি গুনি কয়টি হাঁস সাঁতার কাটে ও পুকুরে কতটুকু শান্ত পানি আছে।",
        "used_words": [
          "How many",
          "How much"
        ]
      },
      {
        "en": "She knows what is in the bag, when the bus stops, and which seat is dry.",
        "bn": "সে জানে ব্যাগে কী আছে, বাস কখন থামে এবং কোন আসনটি শুকনো।",
        "used_words": [
          "What",
          "When",
          "Which"
        ]
      },
      {
        "en": "We see who waves, whom he greets, whose hat is here, and why kids smile. Still, maybe we visit really soon again.",
        "bn": "আমরা দেখি কে হাত নাড়ে, সে কাকে অভিবাদন জানায়, কার টুপি এখানে এবং বাচ্চারা কেন হাসে। এখনো হয়তো আমরা সত্যিই আবার আসি।",
        "used_words": [
          "Who",
          "Whom",
          "Whose",
          "Why",
          "Still",
          "Maybe",
          "Really",
          "Again"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "প্রশ্নবাচক সব শব্দকে সহজ বিবৃতিমূলক বাক্যে (\"I know / We see / She knows\") ব্যবহার করা হয়েছে।",
      "rules_used": [
        {
          "rule_bn": "how far / how long",
          "en": "We check how far the lake is.",
          "bn": "আমরা দেখি হ্রদটি কত দূরে।"
        },
        {
          "rule_bn": "how many / how much",
          "en": "How many ducks; how much water.",
          "bn": "কয়টি হাঁস; কতটুকু পানি।"
        },
        {
          "rule_bn": "who / whose / why",
          "en": "We see who waves.",
          "bn": "আমরা দেখি কে হাত নাড়ে।"
        },
        {
          "rule_bn": "here / still / again",
          "en": "Here is your blue map.",
          "bn": "এখানে তোমার নীল মানচিত্র।"
        }
      ],
      "easy_tip_bn": "\"I know / We see + wh-শব্দ\" — প্রশ্নবোধক চিহ্ন ছাড়াই খুব সহজ!"
    },
    "conversions": [
      {
        "prompt_bn": "এখানে তোমার নীল মানচিত্র আছে।",
        "expected_en": "Here is your blue map.",
        "accepted_variants": [
          "Your blue map is here."
        ],
        "required_keywords": [
          "here",
          "your"
        ],
        "word_tiles": [
          "Here",
          "is",
          "your",
          "blue",
          "map",
          "you",
          "still"
        ]
      },
      {
        "prompt_bn": "আমরা দেখি হ্রদটি কত দূরে।",
        "expected_en": "We check how far the lake is.",
        "accepted_variants": [
          "We see how far the lake is."
        ],
        "required_keywords": [
          "how far",
          "lake"
        ],
        "word_tiles": [
          "We",
          "check",
          "how",
          "far",
          "the",
          "lake",
          "is",
          "how long",
          "where"
        ]
      },
      {
        "prompt_bn": "আমি গুনি কয়টি হাঁস সাঁতার কাটে।",
        "expected_en": "I count how many ducks swim.",
        "accepted_variants": [
          "We count how many ducks swim."
        ],
        "required_keywords": [
          "how many",
          "ducks"
        ],
        "word_tiles": [
          "I",
          "count",
          "how",
          "many",
          "ducks",
          "swim",
          "how much",
          "what"
        ]
      },
      {
        "prompt_bn": "আমরা দেখি কে হাত নাড়ে।",
        "expected_en": "We see who waves.",
        "accepted_variants": [
          "We know who waves."
        ],
        "required_keywords": [
          "who",
          "waves"
        ],
        "word_tiles": [
          "We",
          "see",
          "who",
          "waves",
          "whom",
          "whose"
        ]
      }
    ]
  },
  {
    "unit_id": "u023",
    "capstone_index": 1,
    "episode_title_en": "Unit 23 Story 2: Knowing Who, Where, and Why",
    "episode_title_bn": "ইউনিট ২৩ গল্প ২: কে, কোথায় ও কেন জানা",
    "target_words": [
      "You",
      "Your",
      "How",
      "How far",
      "How long",
      "How many",
      "How much",
      "What",
      "When",
      "Where",
      "Which",
      "Who",
      "Whom",
      "Whose",
      "Why",
      "Again",
      "Here",
      "Maybe",
      "Really",
      "Still"
    ],
    "story_lines": [
      {
        "en": "You bring your calm dog here, and we know how glad he feels.",
        "bn": "তুমি তোমার শান্ত কুকুরকে এখানে আনো, এবং আমরা জানি সে কত খুশি বোধ করে।",
        "used_words": [
          "You",
          "Your",
          "Here",
          "How"
        ]
      },
      {
        "en": "Friends ask in a note how far the hill is and how long the calm walk takes.",
        "bn": "বন্ধুরা একটি নোটে লেখে পাহাড়টি কত দূরে এবং শান্ত হাঁটাটি কতক্ষণ লাগে।",
        "used_words": [
          "How far",
          "How long"
        ]
      },
      {
        "en": "I see how many chairs wait, how much tea sits in the pot, and what food is ready.",
        "bn": "আমি দেখি কয়টি চেয়ার আছে, হাঁড়িতে কতটুকু চা আছে ও কী খাবার প্রস্তুত।",
        "used_words": [
          "How many",
          "How much",
          "What"
        ]
      },
      {
        "en": "She knows when the bell rings, where the shop sits, and which door opens.",
        "bn": "সে জানে ঘণ্টা কখন বাজে, দোকানটি কোথায় আছে এবং কোন দরজা খোলে।",
        "used_words": [
          "When",
          "Where",
          "Which"
        ]
      },
      {
        "en": "He tells who runs fast, whom she helps, whose key is on the mat, and why dogs bark. Maybe you really stay still and visit again.",
        "bn": "সে বলে কে দ্রুত দৌড়ায়, সে কাকে সাহায্য করে, কার চাবি মাদুরে আছে এবং কুকুর কেন ডাকে। হয়তো তুমি সত্যিই শান্ত থাকো ও আবার আসো।",
        "used_words": [
          "Who",
          "Whom",
          "Whose",
          "Why",
          "Maybe",
          "You",
          "Really",
          "Still",
          "Again"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "you/your, সব wh-শব্দ সহজ বিবৃতিমূলক বাক্যে (\"I see / She knows\"), এবং here/still/again।",
      "rules_used": [
        {
          "rule_bn": "what / when / where",
          "en": "She knows where the shop sits.",
          "bn": "সে জানে দোকানটি কোথায় আছে।"
        },
        {
          "rule_bn": "which / whose",
          "en": "Which door opens.",
          "bn": "কোন দরজা খোলে।"
        },
        {
          "rule_bn": "you / your",
          "en": "You bring your calm dog here.",
          "bn": "তুমি তোমার শান্ত কুকুরকে এখানে আনো।"
        },
        {
          "rule_bn": "maybe / really / again",
          "en": "Maybe you visit again.",
          "bn": "হয়তো তুমি আবার আসো।"
        }
      ],
      "easy_tip_bn": "\"when = কখন\", \"where = কোথায়\", \"which = কোনটি\"!"
    },
    "conversions": [
      {
        "prompt_bn": "তুমি তোমার কুকুরকে এখানে আনো।",
        "expected_en": "You bring your dog here.",
        "accepted_variants": [
          "You bring your calm dog here."
        ],
        "required_keywords": [
          "you",
          "your",
          "here"
        ],
        "word_tiles": [
          "You",
          "bring",
          "your",
          "dog",
          "here",
          "still",
          "again"
        ]
      },
      {
        "prompt_bn": "সে জানে দোকানটি কোথায় আছে।",
        "expected_en": "She knows where the shop sits.",
        "accepted_variants": [
          "She knows where the shop is."
        ],
        "required_keywords": [
          "where",
          "shop"
        ],
        "word_tiles": [
          "She",
          "knows",
          "where",
          "the",
          "shop",
          "sits",
          "when",
          "what"
        ]
      },
      {
        "prompt_bn": "আমরা দেখি কোন দরজাটি খোলে।",
        "expected_en": "We see which door opens.",
        "accepted_variants": [
          "She knows which door opens."
        ],
        "required_keywords": [
          "which",
          "door"
        ],
        "word_tiles": [
          "We",
          "see",
          "which",
          "door",
          "opens",
          "whose",
          "why"
        ]
      },
      {
        "prompt_bn": "হয়তো তুমি সত্যিই আবার আসো।",
        "expected_en": "Maybe you really visit again.",
        "accepted_variants": [
          "Maybe you visit again."
        ],
        "required_keywords": [
          "maybe",
          "really",
          "again"
        ],
        "word_tiles": [
          "Maybe",
          "you",
          "really",
          "visit",
          "again",
          "still",
          "who"
        ]
      }
    ]
  },
  {
    "unit_id": "u024",
    "capstone_index": 0,
    "episode_title_en": "Unit 24 Story 1: Calm Life at the University",
    "episode_title_bn": "ইউনিট ২৪ গল্প ১: বিশ্ববিদ্যালয়ে শান্ত জীবন",
    "target_words": [
      "There",
      "Too",
      "Usually",
      "Very",
      "Excuse",
      "Life",
      "Real",
      "See",
      "Talk",
      "University",
      "Late night",
      "Blackboard",
      "Body",
      "Let go",
      "Old",
      "Show up",
      "Middle",
      "Through",
      "Stay",
      "Take care"
    ],
    "story_lines": [
      {
        "en": "There is a very calm life at the university, and kids usually arrive early too.",
        "bn": "বিশ্ববিদ্যালয়ে একটি খুব শান্ত জীবন আছে, এবং বাচ্চারাও সাধারণত ভোরে আসে।",
        "used_words": [
          "There",
          "Very",
          "Life",
          "University",
          "Usually",
          "Too"
        ]
      },
      {
        "en": "We show up on time, skip a weak excuse, and see an old blackboard in the middle of the hall.",
        "bn": "আমরা সময়মতো উপস্থিত হই, দুর্বল অজুহাত বাদ দিই এবং হলঘরের মাঝখানে একটি পুরনো ব্ল্যাকবোর্ড দেখি।",
        "used_words": [
          "Show up",
          "Excuse",
          "See",
          "Old",
          "Blackboard",
          "Middle"
        ]
      },
      {
        "en": "Friends walk through the gate and have a real, warm talk by a tree.",
        "bn": "বন্ধুরা গেটের মধ্য দিয়ে হাঁটে এবং গাছের পাশে একটি বাস্তব, উষ্ণ আলাপ করে।",
        "used_words": [
          "Through",
          "Real",
          "Talk"
        ]
      },
      {
        "en": "On a late night, a tired body needs calm rest, and we let go of stress.",
        "bn": "একটি গভীর রাতে ক্লান্ত শরীরের শান্ত বিশ্রাম দরকার, এবং আমরা চাপ ছেড়ে দিই।",
        "used_words": [
          "Late night",
          "Body",
          "Let go"
        ]
      },
      {
        "en": "Kind peers stay calm and take care of every friend.",
        "bn": "সদয় সহপাঠীরা শান্ত থাকে এবং প্রতিটি বন্ধুর যত্ন নেয়।",
        "used_words": [
          "Stay",
          "Take care"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "There is, an old blackboard, in the middle of, walk through এবং সব ১০টি A0 নিয়ম।",
      "rules_used": [
        {
          "rule_bn": "There is",
          "en": "There is a very calm life.",
          "bn": "একটি খুব শান্ত জীবন আছে।"
        },
        {
          "rule_bn": "an + স্বরধ্বনি",
          "en": "An old blackboard.",
          "bn": "একটি পুরনো ব্ল্যাকবোর্ড।"
        },
        {
          "rule_bn": "through / in the middle of",
          "en": "Walk through the gate.",
          "bn": "গেটের মধ্য দিয়ে হাঁটে।"
        },
        {
          "rule_bn": "take care of",
          "en": "Take care of every friend.",
          "bn": "প্রতিটি বন্ধুর যত্ন নেয়।"
        }
      ],
      "easy_tip_bn": "\"show up\" = উপস্থিত হওয়া, \"let go\" = ছেড়ে দেওয়া!"
    },
    "conversions": [
      {
        "prompt_bn": "বিশ্ববিদ্যালয়ে একটি খুব শান্ত জীবন আছে।",
        "expected_en": "There is a very calm life at the university.",
        "accepted_variants": [
          "A very calm life is at the university."
        ],
        "required_keywords": [
          "there",
          "very",
          "life",
          "university"
        ],
        "word_tiles": [
          "There",
          "is",
          "a",
          "very",
          "calm",
          "life",
          "at",
          "the",
          "university",
          "too",
          "old"
        ]
      },
      {
        "prompt_bn": "আমরা হলঘরের মাঝখানে একটি পুরনো ব্ল্যাকবোর্ড দেখি।",
        "expected_en": "We see an old blackboard in the middle of the hall.",
        "accepted_variants": [
          "We see an old blackboard in the middle."
        ],
        "required_keywords": [
          "old",
          "blackboard",
          "middle"
        ],
        "word_tiles": [
          "We",
          "see",
          "an",
          "old",
          "blackboard",
          "in",
          "the",
          "middle",
          "of",
          "the",
          "hall",
          "body",
          "talk"
        ]
      },
      {
        "prompt_bn": "বন্ধুরা গেটের মধ্য দিয়ে হাঁটে।",
        "expected_en": "Friends walk through the gate.",
        "accepted_variants": [
          "Friends walk through a gate."
        ],
        "required_keywords": [
          "through",
          "gate"
        ],
        "word_tiles": [
          "Friends",
          "walk",
          "through",
          "the",
          "gate",
          "stay",
          "show up"
        ]
      },
      {
        "prompt_bn": "তারা শান্ত থাকে এবং যত্ন নেয়।",
        "expected_en": "They stay calm and take care.",
        "accepted_variants": [
          "We stay calm and take care."
        ],
        "required_keywords": [
          "stay",
          "take care"
        ],
        "word_tiles": [
          "They",
          "stay",
          "calm",
          "and",
          "take",
          "care",
          "let go",
          "excuse"
        ]
      }
    ]
  },
  {
    "unit_id": "u024",
    "capstone_index": 1,
    "episode_title_en": "Unit 24 Story 2: Old Blackboard and Real Talk",
    "episode_title_bn": "ইউনিট ২৪ গল্প ২: পুরনো ব্ল্যাকবোর্ড ও বাস্তব আলাপ",
    "target_words": [
      "There",
      "Too",
      "Usually",
      "Very",
      "Excuse",
      "Life",
      "Real",
      "See",
      "Talk",
      "University",
      "Late night",
      "Blackboard",
      "Body",
      "Let go",
      "Old",
      "Show up",
      "Middle",
      "Through",
      "Stay",
      "Take care"
    ],
    "story_lines": [
      {
        "en": "Usually we see friends show up at the university, and teachers stay there too.",
        "bn": "সাধারণত আমরা বন্ধুদের বিশ্ববিদ্যালয়ে উপস্থিত হতে দেখি, এবং শিক্ষকরাও ওখানে থাকেন।",
        "used_words": [
          "Usually",
          "See",
          "Show up",
          "University",
          "Stay",
          "There",
          "Too"
        ]
      },
      {
        "en": "A very neat old blackboard sits in the middle of a bright room.",
        "bn": "একটি উজ্জ্বল ঘরের মাঝখানে একটি খুব পরিপাটি পুরনো ব্ল্যাকবোর্ড আছে।",
        "used_words": [
          "Very",
          "Old",
          "Blackboard",
          "Middle"
        ]
      },
      {
        "en": "We skip every weak excuse and share a real talk about campus life.",
        "bn": "আমরা প্রতিটি দুর্বল অজুহাত বাদ দিই এবং ক্যাম্পাস জীবন নিয়ে একটি বাস্তব আলাপ করি।",
        "used_words": [
          "Excuse",
          "Real",
          "Talk",
          "Life"
        ]
      },
      {
        "en": "Calm steps through a green yard refresh the tired body.",
        "bn": "সবুজ উঠোনের মধ্য দিয়ে শান্ত পদক্ষেপ ক্লান্ত শরীরকে সতেজ করে।",
        "used_words": [
          "Through",
          "Body"
        ]
      },
      {
        "en": "At late night we let go of worry and take care with calm sleep.",
        "bn": "গভীর রাতে আমরা চিন্তা ছেড়ে দিই এবং শান্ত ঘুম দিয়ে যত্ন নিই।",
        "used_words": [
          "Late night",
          "Let go",
          "Take care"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "at the university, through a yard, an old blackboard, ও সহজ বর্তমান কালের পূর্ণ অনুচ্ছেদ।",
      "rules_used": [
        {
          "rule_bn": "in the middle",
          "en": "In the middle of a bright room.",
          "bn": "একটি উজ্জ্বল ঘরের মাঝখানে।"
        },
        {
          "rule_bn": "at the university",
          "en": "Show up at the university.",
          "bn": "বিশ্ববিদ্যালয়ে উপস্থিত হয়।"
        },
        {
          "rule_bn": "let go",
          "en": "We let go of worry.",
          "bn": "আমরা চিন্তা ছেড়ে দিই।"
        },
        {
          "rule_bn": "have / share a talk",
          "en": "Share a real talk.",
          "bn": "একটি বাস্তব আলাপ ভাগ করে।"
        }
      ],
      "easy_tip_bn": "\"real talk\" = সত্যিকারের আলাপ, \"take care\" = যত্ন নেওয়া!"
    },
    "conversions": [
      {
        "prompt_bn": "আমরা সাধারণত বিশ্ববিদ্যালয়ে উপস্থিত হই।",
        "expected_en": "We usually show up at the university.",
        "accepted_variants": [
          "We show up at the university usually."
        ],
        "required_keywords": [
          "usually",
          "show up",
          "university"
        ],
        "word_tiles": [
          "We",
          "usually",
          "show",
          "up",
          "at",
          "the",
          "university",
          "there",
          "too"
        ]
      },
      {
        "prompt_bn": "আমরা একটি বাস্তব আলাপ করি।",
        "expected_en": "We share a real talk.",
        "accepted_variants": [
          "We have a real talk."
        ],
        "required_keywords": [
          "real",
          "talk"
        ],
        "word_tiles": [
          "We",
          "share",
          "a",
          "real",
          "talk",
          "life",
          "excuse"
        ]
      },
      {
        "prompt_bn": "গভীর রাতে আমরা চিন্তা ছেড়ে দিই।",
        "expected_en": "At late night we let go of worry.",
        "accepted_variants": [
          "We let go of worry at late night."
        ],
        "required_keywords": [
          "late night",
          "let go"
        ],
        "word_tiles": [
          "At",
          "late",
          "night",
          "we",
          "let",
          "go",
          "of",
          "worry",
          "body",
          "old"
        ]
      },
      {
        "prompt_bn": "বন্ধুরা শান্ত থাকে এবং যত্ন নেয়।",
        "expected_en": "Friends stay calm and take care.",
        "accepted_variants": [
          "The friends stay calm and take care."
        ],
        "required_keywords": [
          "stay",
          "take care"
        ],
        "word_tiles": [
          "Friends",
          "stay",
          "calm",
          "and",
          "take",
          "care",
          "middle",
          "through"
        ]
      }
    ]
  },
  {
    "unit_id": "u025",
    "capstone_index": 0,
    "episode_title_en": "Unit 25 Story 1: Cricket, Music, and a Strong Will",
    "episode_title_bn": "ইউনিট ২৫ গল্প ১: ক্রিকেট, গান ও দৃঢ় ইচ্ছাশক্তি",
    "target_words": [
      "Cricket",
      "Football",
      "Movie",
      "Music",
      "Feel",
      "Heart",
      "Past",
      "Will",
      "Ever",
      "First",
      "Following",
      "History",
      "Too long",
      "Afternoon",
      "Always",
      "Day",
      "Evening",
      "Hour",
      "Late",
      "Later"
    ],
    "story_lines": [
      {
        "en": "On a sunny day, kids always play cricket and football in the afternoon.",
        "bn": "একটি রোদেলা দিনে বাচ্চারা বিকেলে সবসময় ক্রিকেট ও ফুটবল খেলে।",
        "used_words": [
          "Day",
          "Always",
          "Cricket",
          "Football",
          "Afternoon"
        ]
      },
      {
        "en": "A brave heart and a strong will make this the first calm match ever.",
        "bn": "একটি সাহসী হৃদয় ও দৃঢ় ইচ্ছাশক্তি এটিকে কখনো হওয়া প্রথম শান্ত ম্যাচ বানায়।",
        "used_words": [
          "Heart",
          "Will",
          "First",
          "Ever"
        ]
      },
      {
        "en": "We learn from history and the past for an hour without a wait that is too long.",
        "bn": "আমরা বেশি দীর্ঘ অপেক্ষা ছাড়াই এক ঘণ্টা ধরে ইতিহাস ও অতীত থেকে শিখি।",
        "used_words": [
          "History",
          "Past",
          "Hour",
          "Too long"
        ]
      },
      {
        "en": "In the evening, soft music and a warm movie make us feel glad.",
        "bn": "সন্ধ্যায় মৃদু সংগীত ও একটি উষ্ণ সিনেমা আমাদের খুশি বোধ করায়।",
        "used_words": [
          "Evening",
          "Music",
          "Movie",
          "Feel"
        ]
      },
      {
        "en": "We arrive on time, and a late bus stops later by the gate. The following morning starts bright.",
        "bn": "আমরা সময়মতো আসি, এবং একটি দেরি করা বাস পরে গেটের পাশে থামে। পরবর্তী সকালটি উজ্জ্বলভাবে শুরু হয়।",
        "used_words": [
          "Late",
          "Following",
          "Later"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "in the afternoon/evening, an hour, play cricket/football, এবং \"a strong will\" (বিশেষ্য)।",
      "rules_used": [
        {
          "rule_bn": "play + খেলা",
          "en": "Play cricket and football.",
          "bn": "ক্রিকেট ও ফুটবল খেলে।"
        },
        {
          "rule_bn": "in the afternoon / evening",
          "en": "In the afternoon; in the evening.",
          "bn": "বিকেলে; সন্ধ্যায়।"
        },
        {
          "rule_bn": "an hour",
          "en": "For an hour.",
          "bn": "এক ঘণ্টা ধরে।"
        },
        {
          "rule_bn": "a strong will",
          "en": "A brave heart and a strong will.",
          "bn": "সাহসী হৃদয় ও দৃঢ় ইচ্ছাশক্তি।"
        }
      ],
      "easy_tip_bn": "\"an hour\" ও \"a strong will\" — দুটোই দারুণ কাজে লাগে!"
    },
    "conversions": [
      {
        "prompt_bn": "বিকেলে বাচ্চারা ক্রিকেট ও ফুটবল খেলে।",
        "expected_en": "In the afternoon kids play cricket and football.",
        "accepted_variants": [
          "Kids play cricket and football in the afternoon."
        ],
        "required_keywords": [
          "afternoon",
          "cricket",
          "football"
        ],
        "word_tiles": [
          "In",
          "the",
          "afternoon",
          "kids",
          "play",
          "cricket",
          "and",
          "football",
          "movie",
          "music"
        ]
      },
      {
        "prompt_bn": "একটি দৃঢ় ইচ্ছাশক্তি ও সাহসী হৃদয় ভালো ফল দেয়।",
        "expected_en": "A strong will and a brave heart give good results.",
        "accepted_variants": [
          "A brave heart and a strong will give good results."
        ],
        "required_keywords": [
          "will",
          "heart"
        ],
        "word_tiles": [
          "A",
          "strong",
          "will",
          "and",
          "a",
          "brave",
          "heart",
          "give",
          "good",
          "results",
          "past",
          "ever"
        ]
      },
      {
        "prompt_bn": "সন্ধ্যায় আমরা একটি শান্ত সিনেমা দেখি।",
        "expected_en": "In the evening we watch a calm movie.",
        "accepted_variants": [
          "We watch a calm movie in the evening."
        ],
        "required_keywords": [
          "evening",
          "movie"
        ],
        "word_tiles": [
          "In",
          "the",
          "evening",
          "we",
          "watch",
          "a",
          "calm",
          "movie",
          "music",
          "day"
        ]
      },
      {
        "prompt_bn": "পরবর্তী দিনটি উজ্জ্বল।",
        "expected_en": "The following day is bright.",
        "accepted_variants": [
          "A following day is bright."
        ],
        "required_keywords": [
          "following",
          "day"
        ],
        "word_tiles": [
          "The",
          "following",
          "day",
          "is",
          "bright",
          "late",
          "later"
        ]
      }
    ]
  },
  {
    "unit_id": "u025",
    "capstone_index": 1,
    "episode_title_en": "Unit 25 Story 2: Music and History in the Evening",
    "episode_title_bn": "ইউনিট ২৫ গল্প ২: সন্ধ্যায় গান ও ইতিহাস",
    "target_words": [
      "Cricket",
      "Football",
      "Movie",
      "Music",
      "Feel",
      "Heart",
      "Past",
      "Will",
      "Ever",
      "First",
      "Following",
      "History",
      "Too long",
      "Afternoon",
      "Always",
      "Day",
      "Evening",
      "Hour",
      "Late",
      "Later"
    ],
    "story_lines": [
      {
        "en": "Each bright day starts with a calm heart, a strong will, and the first note of music.",
        "bn": "প্রতিটি উজ্জ্বল দিন শুরু হয় শান্ত হৃদয়, দৃঢ় ইচ্ছাশক্তি ও গানের প্রথম সুর দিয়ে।",
        "used_words": [
          "Day",
          "Heart",
          "Will",
          "First",
          "Music"
        ]
      },
      {
        "en": "In the afternoon, we read history from the past for one short hour.",
        "bn": "বিকেলে আমরা এক ছোট ঘণ্টার জন্য অতীতের ইতিহাস পড়ি।",
        "used_words": [
          "Afternoon",
          "History",
          "Past",
          "Hour"
        ]
      },
      {
        "en": "Friends always feel glad with cricket, football, and a warm movie later.",
        "bn": "বন্ধুরা সবসময় ক্রিকেট, ফুটবল ও পরে একটি উষ্ণ সিনেমায় খুশি বোধ করে।",
        "used_words": [
          "Always",
          "Feel",
          "Cricket",
          "Football",
          "Movie",
          "Later"
        ]
      },
      {
        "en": "The wait feels too long once, and the bus is late.",
        "bn": "একবার অপেক্ষাটা অনেক বেশি দীর্ঘ মনে হয়, এবং বাসটি দেরিতে আসে।",
        "used_words": [
          "Too long",
          "Late"
        ]
      },
      {
        "en": "In the evening, we plan the following day, the first calm plan ever.",
        "bn": "সন্ধ্যায় আমরা পরবর্তী দিনটির পরিকল্পনা করি, যা কখনো হওয়া প্রথম শান্ত পরিকল্পনা।",
        "used_words": [
          "Evening",
          "Following",
          "Ever"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "in the afternoon / evening, feel + গুণ, এবং \"will\" (ইচ্ছাশক্তি) ও \"following\" (পরবর্তী)।",
      "rules_used": [
        {
          "rule_bn": "feel + গুণ",
          "en": "Friends always feel glad.",
          "bn": "বন্ধুরা সবসময় খুশি বোধ করে।"
        },
        {
          "rule_bn": "history / past",
          "en": "History from the past.",
          "bn": "অতীতের ইতিহাস।"
        },
        {
          "rule_bn": "too long",
          "en": "The wait feels too long.",
          "bn": "অপেক্ষাটা অনেক বেশি দীর্ঘ লাগে।"
        },
        {
          "rule_bn": "following day",
          "en": "The following day.",
          "bn": "পরবর্তী দিনটি।"
        }
      ],
      "easy_tip_bn": "খেলার আগে \"a/the\" লাগে না: play cricket!"
    },
    "conversions": [
      {
        "prompt_bn": "বন্ধুরা সবসময় গানে খুশি বোধ করে।",
        "expected_en": "Friends always feel glad with music.",
        "accepted_variants": [
          "Friends always feel glad with good music."
        ],
        "required_keywords": [
          "always",
          "feel",
          "music"
        ],
        "word_tiles": [
          "Friends",
          "always",
          "feel",
          "glad",
          "with",
          "music",
          "movie",
          "day"
        ]
      },
      {
        "prompt_bn": "বিকেলে আমরা ইতিহাস পড়ি।",
        "expected_en": "In the afternoon we read history.",
        "accepted_variants": [
          "We read history in the afternoon."
        ],
        "required_keywords": [
          "afternoon",
          "history"
        ],
        "word_tiles": [
          "In",
          "the",
          "afternoon",
          "we",
          "read",
          "history",
          "past",
          "hour"
        ]
      },
      {
        "prompt_bn": "অপেক্ষাটা অনেক বেশি দীর্ঘ।",
        "expected_en": "The wait is too long.",
        "accepted_variants": [
          "A wait is too long."
        ],
        "required_keywords": [
          "too long",
          "wait"
        ],
        "word_tiles": [
          "The",
          "wait",
          "is",
          "too",
          "long",
          "late",
          "later"
        ]
      },
      {
        "prompt_bn": "তার দৃঢ় ইচ্ছাশক্তি আছে।",
        "expected_en": "He has a strong will.",
        "accepted_variants": [
          "She has a strong will."
        ],
        "required_keywords": [
          "will",
          "strong"
        ],
        "word_tiles": [
          "He",
          "has",
          "a",
          "strong",
          "will",
          "heart",
          "first"
        ]
      }
    ]
  },
  {
    "unit_id": "u026",
    "capstone_index": 0,
    "episode_title_en": "Unit 26 Story 1: One Week From Monday to Saturday",
    "episode_title_bn": "ইউনিট ২৬ গল্প ১: সোমবার থেকে শনিবার পর্যন্ত একটি সপ্তাহ",
    "target_words": [
      "Midnight",
      "Monday",
      "Month",
      "Morning",
      "Never",
      "Noon",
      "Now",
      "Often",
      "Saturday",
      "Season",
      "Soon",
      "Summer",
      "Thursday",
      "Today",
      "Tomorrow",
      "Tuesday",
      "Wednesday",
      "Week",
      "Winter",
      "Year"
    ],
    "story_lines": [
      {
        "en": "Today is Monday morning, and this fresh week starts a bright new month in a cool season.",
        "bn": "আজ সোমবার সকাল, এবং এই তাজা সপ্তাহ একটি শীতল ঋতুতে একটি উজ্জ্বল নতুন মাস শুরু করে।",
        "used_words": [
          "Today",
          "Monday",
          "Morning",
          "Week",
          "Month",
          "Season"
        ]
      },
      {
        "en": "On Tuesday, Wednesday, and Thursday, we study well at noon and sleep at midnight.",
        "bn": "মঙ্গলবার, বুধবার ও বৃহস্পতিবার আমরা দুপুরে ভালোভাবে পড়ি এবং মধ্যরাতে ঘুমাই।",
        "used_words": [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Noon",
          "Midnight"
        ]
      },
      {
        "en": "On Saturday, friends often walk together, and we never skip a warm greeting.",
        "bn": "শনিবারে বন্ধুরা প্রায়ই একসাথে হাঁটে, এবং আমরা কখনো উষ্ণ অভিবাদন বাদ দিই না।",
        "used_words": [
          "Saturday",
          "Often",
          "Never"
        ]
      },
      {
        "en": "Now is the end of warm summer, and cool winter arrives soon this year.",
        "bn": "এখন উষ্ণ গ্রীষ্মের শেষ, এবং এই বছর শীঘ্রই শীতল শীতকাল আসে।",
        "used_words": [
          "Now",
          "Summer",
          "Winter",
          "Soon",
          "Year"
        ]
      },
      {
        "en": "Tomorrow brings clear sun and calm joy for the whole house.",
        "bn": "আগামীকাল পুরো বাড়ির জন্য পরিষ্কার রোদ ও শান্ত আনন্দ আনে।",
        "used_words": [
          "Tomorrow"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "বারের আগে on (on Monday), ঋতুর আগে in (in summer/winter), এবং noon/midnight এর আগে at।",
      "rules_used": [
        {
          "rule_bn": "on + বার",
          "en": "On Monday, Tuesday, and Saturday.",
          "bn": "সোমবার, মঙ্গলবার ও শনিবারে।"
        },
        {
          "rule_bn": "at + সময়",
          "en": "At noon and at midnight.",
          "bn": "দুপুরে ও মধ্যরাতে।"
        },
        {
          "rule_bn": "in + ঋতু",
          "en": "In summer and in winter.",
          "bn": "গ্রীষ্মে ও শীতে।"
        },
        {
          "rule_bn": "Today is",
          "en": "Today is Monday morning.",
          "bn": "আজ সোমবার সকাল।"
        }
      ],
      "easy_tip_bn": "on + বার, at + noon/midnight, in + ঋতু!"
    },
    "conversions": [
      {
        "prompt_bn": "আজ সোমবার সকাল।",
        "expected_en": "Today is Monday morning.",
        "accepted_variants": [
          "Monday morning is today."
        ],
        "required_keywords": [
          "today",
          "monday",
          "morning"
        ],
        "word_tiles": [
          "Today",
          "is",
          "Monday",
          "morning",
          "tomorrow",
          "week"
        ]
      },
      {
        "prompt_bn": "মঙ্গলবার ও বুধবার আমরা দুপুরে পড়ি।",
        "expected_en": "On Tuesday and Wednesday we study at noon.",
        "accepted_variants": [
          "We study at noon on Tuesday and Wednesday."
        ],
        "required_keywords": [
          "tuesday",
          "wednesday",
          "noon"
        ],
        "word_tiles": [
          "On",
          "Tuesday",
          "and",
          "Wednesday",
          "we",
          "study",
          "at",
          "noon",
          "thursday",
          "midnight"
        ]
      },
      {
        "prompt_bn": "শনিবারে আমরা প্রায়ই একসাথে হাঁটি।",
        "expected_en": "On Saturday we often walk together.",
        "accepted_variants": [
          "We often walk together on Saturday."
        ],
        "required_keywords": [
          "saturday",
          "often"
        ],
        "word_tiles": [
          "On",
          "Saturday",
          "we",
          "often",
          "walk",
          "together",
          "never",
          "season"
        ]
      },
      {
        "prompt_bn": "এই বছর শীঘ্রই শীতকাল আসে।",
        "expected_en": "Winter arrives soon this year.",
        "accepted_variants": [
          "Soon winter arrives this year."
        ],
        "required_keywords": [
          "winter",
          "soon",
          "year"
        ],
        "word_tiles": [
          "Winter",
          "arrives",
          "soon",
          "this",
          "year",
          "summer",
          "month"
        ]
      }
    ]
  },
  {
    "unit_id": "u026",
    "capstone_index": 1,
    "episode_title_en": "Unit 26 Story 2: Bright Summer and Cool Winter Year",
    "episode_title_bn": "ইউনিট ২৬ গল্প ২: উজ্জ্বল গ্রীষ্ম ও শীতল শীতের বছর",
    "target_words": [
      "Midnight",
      "Monday",
      "Month",
      "Morning",
      "Never",
      "Noon",
      "Now",
      "Often",
      "Saturday",
      "Season",
      "Soon",
      "Summer",
      "Thursday",
      "Today",
      "Tomorrow",
      "Tuesday",
      "Wednesday",
      "Week",
      "Winter",
      "Year"
    ],
    "story_lines": [
      {
        "en": "One full year holds every calm season, from hot summer to cool winter.",
        "bn": "একটি পূর্ণ বছরে গরম গ্রীষ্ম থেকে শীতল শীত পর্যন্ত প্রতিটি শান্ত ঋতু থাকে।",
        "used_words": [
          "Year",
          "Season",
          "Summer",
          "Winter"
        ]
      },
      {
        "en": "Each month and week brings a fresh morning on Monday, Tuesday, Wednesday, and Thursday.",
        "bn": "প্রতিটি মাস ও সপ্তাহ সোমবার, মঙ্গলবার, বুধবার ও বৃহস্পতিবারে একটি তাজা সকাল আনে।",
        "used_words": [
          "Month",
          "Week",
          "Morning",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday"
        ]
      },
      {
        "en": "Today is bright at noon, and we rest quietly at midnight.",
        "bn": "আজ দুপুরে উজ্জ্বল, এবং আমরা মধ্যরাতে শান্তভাবে বিশ্রাম নিই।",
        "used_words": [
          "Today",
          "Noon",
          "Midnight"
        ]
      },
      {
        "en": "On Saturday, we often meet friends, and kind smiles never fade.",
        "bn": "শনিবারে আমরা প্রায়ই বন্ধুদের সাথে দেখা করি, এবং সদয় হাসি কখনো ম্লান হয় না।",
        "used_words": [
          "Saturday",
          "Often",
          "Never"
        ]
      },
      {
        "en": "Now the breeze feels cool, and tomorrow brings joy soon.",
        "bn": "এখন বাতাস শীতল লাগে, এবং আগামীকাল শীঘ্রই আনন্দ আনে।",
        "used_words": [
          "Now",
          "Tomorrow",
          "Soon"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "বার (on Saturday), সময় (at noon/midnight), আজ/কাল/এখন এবং সহজ বর্তমান কালের কাজ।",
      "rules_used": [
        {
          "rule_bn": "on + বার",
          "en": "On Saturday we meet friends.",
          "bn": "শনিবারে আমরা বন্ধুদের সাথে দেখা করি।"
        },
        {
          "rule_bn": "at noon / midnight",
          "en": "At noon; at midnight.",
          "bn": "দুপুরে; মধ্যরাতে।"
        },
        {
          "rule_bn": "every + একবচন",
          "en": "Every calm season.",
          "bn": "প্রতিটি শান্ত ঋতু।"
        },
        {
          "rule_bn": "now / today / tomorrow",
          "en": "Tomorrow brings joy soon.",
          "bn": "আগামীকাল শীঘ্রই আনন্দ আনে।"
        }
      ],
      "easy_tip_bn": "\"week = সপ্তাহ\", \"month = মাস\", \"year = বছর\"!"
    },
    "conversions": [
      {
        "prompt_bn": "এক বছরে গ্রীষ্ম ও শীত থাকে।",
        "expected_en": "A year has summer and winter.",
        "accepted_variants": [
          "One year has summer and winter."
        ],
        "required_keywords": [
          "year",
          "summer",
          "winter"
        ],
        "word_tiles": [
          "A",
          "year",
          "has",
          "summer",
          "and",
          "winter",
          "season",
          "month"
        ]
      },
      {
        "prompt_bn": "এখন দুপুরে বাতাস শীতল।",
        "expected_en": "Now the breeze is cool at noon.",
        "accepted_variants": [
          "The breeze is cool at noon now."
        ],
        "required_keywords": [
          "now",
          "noon"
        ],
        "word_tiles": [
          "Now",
          "the",
          "breeze",
          "is",
          "cool",
          "at",
          "noon",
          "midnight",
          "morning"
        ]
      },
      {
        "prompt_bn": "আগামীকাল বৃহস্পতিবার।",
        "expected_en": "Tomorrow is Thursday.",
        "accepted_variants": [
          "Thursday is tomorrow."
        ],
        "required_keywords": [
          "tomorrow",
          "thursday"
        ],
        "word_tiles": [
          "Tomorrow",
          "is",
          "Thursday",
          "today",
          "tuesday"
        ]
      },
      {
        "prompt_bn": "আমরা মধ্যরাতে শান্তভাবে বিশ্রাম নিই।",
        "expected_en": "We rest quietly at midnight.",
        "accepted_variants": [
          "At midnight we rest quietly."
        ],
        "required_keywords": [
          "midnight",
          "rest"
        ],
        "word_tiles": [
          "We",
          "rest",
          "quietly",
          "at",
          "midnight",
          "monday",
          "week"
        ]
      }
    ]
  },
  {
    "unit_id": "u027",
    "capstone_index": 0,
    "episode_title_en": "Unit 27 Story 1: Across the Town by Train and Boat",
    "episode_title_bn": "ইউনিট ২৭ গল্প ১: ট্রেন ও নৌকায় শহর ভ্রমণ",
    "target_words": [
      "Yesterday",
      "Already",
      "Yet",
      "Bank",
      "Bicycle",
      "Boat",
      "Bridge",
      "Country",
      "Market",
      "Park",
      "Plane",
      "Road",
      "School",
      "Ship",
      "Shop",
      "Station",
      "Street",
      "Ticket",
      "Town",
      "Train"
    ],
    "story_lines": [
      {
        "en": "I ride a bicycle down the clean street past the bank, a small shop, and the morning market.",
        "bn": "আমি পরিষ্কার সড়ক ধরে ব্যাংক, একটি ছোট দোকান ও সকালের বাজার পেরিয়ে একটি সাইকেল চালাই।",
        "used_words": [
          "Bicycle",
          "Street",
          "Bank",
          "Shop",
          "Market"
        ]
      },
      {
        "en": "The town school and the sunny park sit along a wide road near a long bridge.",
        "bn": "শহরের স্কুল ও রোদেলা পার্ক একটি লম্বা সেতুর কাছে বিশাল রাস্তার ধারে আছে।",
        "used_words": [
          "Town",
          "School",
          "Park",
          "Road",
          "Bridge"
        ]
      },
      {
        "en": "A small boat glides under the bridge, and a big ship crosses the sea of this calm country.",
        "bn": "একটি ছোট নৌকা সেতুর নিচে ভেসে চলে, এবং একটি বড় জাহাজ এই শান্ত দেশের সমুদ্র পার হয়।",
        "used_words": [
          "Boat",
          "Ship",
          "Country"
        ]
      },
      {
        "en": "At the busy station, I hold a ticket for a fast train, and a plane flies high overhead.",
        "bn": "ব্যস্ত স্টেশনে আমি একটি দ্রুত ট্রেনের টিকিট ধরি, এবং একটি বিমান অনেক ওপরে ওড়ে।",
        "used_words": [
          "Station",
          "Ticket",
          "Train",
          "Plane"
        ]
      },
      {
        "en": "The gate is already open, calm yet bright, with a neat note of the word yesterday.",
        "bn": "গেটটি ইতিমধ্যেই খোলা, শান্ত কিন্তু উজ্জ্বল, আর নোটে \"yesterday\" শব্দটি লেখা আছে।",
        "used_words": [
          "Already",
          "Yet",
          "Yesterday"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "অভিনন্দন! সব ১০টি A0 নিয়ম (a/an/the, and, সর্বনাম, am/is/are, this/that, in/on/at/near/with/by, have/has, plural -s, can, Subject+Verb) এখানে পূর্ণ ব্যবহারে আছে।",
      "rules_used": [
        {
          "rule_bn": "at / on / under",
          "en": "At the station; under the bridge.",
          "bn": "স্টেশনে; সেতুর নিচে।"
        },
        {
          "rule_bn": "ride / hold / cross",
          "en": "I ride a bicycle and hold a ticket.",
          "bn": "আমি সাইকেল চালাই ও টিকিট ধরি।"
        },
        {
          "rule_bn": "a / the + গুণ + নাম",
          "en": "A fast train and a small boat.",
          "bn": "একটি দ্রুত ট্রেন ও একটি ছোট নৌকা।"
        },
        {
          "rule_bn": "Plural -s / এবং",
          "en": "The bank, a shop, and the market.",
          "bn": "ব্যাংক, দোকান ও বাজার।"
        }
      ],
      "easy_tip_bn": "দারুণ কাজ! তুমি পুরো A0 স্তর সফলভাবে শেষ করেছ!"
    },
    "conversions": [
      {
        "prompt_bn": "আমি পরিষ্কার সড়ক ধরে সাইকেল চালাই।",
        "expected_en": "I ride a bicycle down the clean street.",
        "accepted_variants": [
          "I ride a bicycle on the clean street."
        ],
        "required_keywords": [
          "bicycle",
          "street"
        ],
        "word_tiles": [
          "I",
          "ride",
          "a",
          "bicycle",
          "down",
          "the",
          "clean",
          "street",
          "road",
          "bank"
        ]
      },
      {
        "prompt_bn": "একটি নৌকা সেতুর নিচে ভেসে চলে।",
        "expected_en": "A boat glides under the bridge.",
        "accepted_variants": [
          "A small boat floats under the bridge."
        ],
        "required_keywords": [
          "boat",
          "bridge"
        ],
        "word_tiles": [
          "A",
          "boat",
          "glides",
          "under",
          "the",
          "bridge",
          "ship",
          "plane"
        ]
      },
      {
        "prompt_bn": "আমি স্টেশনে ট্রেনের একটি টিকিট ধরি।",
        "expected_en": "I hold a train ticket at the station.",
        "accepted_variants": [
          "I hold a ticket for the train at the station."
        ],
        "required_keywords": [
          "ticket",
          "train",
          "station"
        ],
        "word_tiles": [
          "I",
          "hold",
          "a",
          "train",
          "ticket",
          "at",
          "the",
          "station",
          "town",
          "park"
        ]
      },
      {
        "prompt_bn": "বাজারটি এবং স্কুলটি রাস্তার পাশে আছে।",
        "expected_en": "The market and the school are by the road.",
        "accepted_variants": [
          "The school and the market are by the road."
        ],
        "required_keywords": [
          "market",
          "school",
          "road"
        ],
        "word_tiles": [
          "The",
          "market",
          "and",
          "the",
          "school",
          "are",
          "by",
          "the",
          "road",
          "shop",
          "country"
        ]
      }
    ]
  },
  {
    "unit_id": "u027",
    "capstone_index": 1,
    "episode_title_en": "Unit 27 Story 2: Journey Around Our Green Country",
    "episode_title_bn": "ইউনিট ২৭ গল্প ২: সবুজ দেশে সুন্দর ভ্রমণ",
    "target_words": [
      "Yesterday",
      "Already",
      "Yet",
      "Bank",
      "Bicycle",
      "Boat",
      "Bridge",
      "Country",
      "Market",
      "Park",
      "Plane",
      "Road",
      "School",
      "Ship",
      "Shop",
      "Station",
      "Street",
      "Ticket",
      "Town",
      "Train"
    ],
    "story_lines": [
      {
        "en": "In this green country, a calm road leads past a bank, a shop, a market, and a happy school.",
        "bn": "এই সবুজ দেশে একটি শান্ত রাস্তা ব্যাংক, দোকান, বাজার ও একটি সুখী স্কুলের পাশ দিয়ে যায়।",
        "used_words": [
          "Country",
          "Road",
          "Bank",
          "Shop",
          "Market",
          "School"
        ]
      },
      {
        "en": "We park a bicycle by the street near a bright park and cross a long stone bridge.",
        "bn": "আমরা উজ্জ্বল পার্কের কাছে সড়কের পাশে একটি সাইকেল রাখি এবং লম্বা পাথরের সেতু পার হই।",
        "used_words": [
          "Bicycle",
          "Street",
          "Park",
          "Bridge"
        ]
      },
      {
        "en": "Below us, a small boat sails close to a wide ship, and above us a white plane flies high.",
        "bn": "নিচে একটি ছোট নৌকা একটি বড় জাহাজের কাছে ভাসে, এবং ওপরে একটি সাদা বিমান উঁচুতে ওড়ে।",
        "used_words": [
          "Boat",
          "Ship",
          "Plane"
        ]
      },
      {
        "en": "At the town station, I keep a blue ticket ready for the next fast train.",
        "bn": "শহরের স্টেশনে আমি পরের দ্রুত ট্রেনের জন্য একটি নীল টিকিট প্রস্তুত রাখি।",
        "used_words": [
          "Town",
          "Station",
          "Ticket",
          "Train"
        ]
      },
      {
        "en": "The train is already here, calm yet fast, and a desk sign shows the word yesterday.",
        "bn": "ট্রেনটি ইতিমধ্যেই এখানে, শান্ত কিন্তু দ্রুত, এবং ডেস্কের সাইনটিতে \"yesterday\" শব্দটি আছে।",
        "used_words": [
          "Already",
          "Yet",
          "Yesterday"
        ]
      }
    ],
    "unitGrammarRecap": {
      "title_bn": "এই গল্পে যে সহজ A0 গ্রামার ব্যবহার হয়েছে",
      "summary_bn": "in/at/by/near/on, সহজ বর্তমান কাল, এবং ২০টি ভ্রমণ ও স্থানের শব্দের স্বাভাবিক সমন্বয়।",
      "rules_used": [
        {
          "rule_bn": "in + দেশ",
          "en": "In this green country.",
          "bn": "এই সবুজ দেশে।"
        },
        {
          "rule_bn": "at the station",
          "en": "At the town station.",
          "bn": "শহরের স্টেশনে।"
        },
        {
          "rule_bn": "by the street",
          "en": "By the street near a park.",
          "bn": "পার্কের কাছে সড়কের পাশে।"
        },
        {
          "rule_bn": "a / the + নাম",
          "en": "A white plane and a fast train.",
          "bn": "একটি সাদা বিমান ও একটি দ্রুত ট্রেন।"
        }
      ],
      "easy_tip_bn": "A0 শেষ — এবার আত্মবিশ্বাস নিয়ে A1 শুরু করতে পারো!"
    },
    "conversions": [
      {
        "prompt_bn": "এই সবুজ দেশে একটি শান্ত রাস্তা আছে।",
        "expected_en": "There is a calm road in this green country.",
        "accepted_variants": [
          "A calm road is in this green country."
        ],
        "required_keywords": [
          "country",
          "road"
        ],
        "word_tiles": [
          "There",
          "is",
          "a",
          "calm",
          "road",
          "in",
          "this",
          "green",
          "country",
          "street",
          "town"
        ]
      },
      {
        "prompt_bn": "একটি সাদা বিমান ও একটি বড় জাহাজ দ্রুত চলে।",
        "expected_en": "A white plane and a wide ship move fast.",
        "accepted_variants": [
          "A plane and a ship move fast."
        ],
        "required_keywords": [
          "plane",
          "ship"
        ],
        "word_tiles": [
          "A",
          "white",
          "plane",
          "and",
          "a",
          "wide",
          "ship",
          "move",
          "fast",
          "boat",
          "train"
        ]
      },
      {
        "prompt_bn": "ট্রেনটি ইতিমধ্যেই শহরের স্টেশনে আছে।",
        "expected_en": "The train is already at the town station.",
        "accepted_variants": [
          "The train is already in the town station."
        ],
        "required_keywords": [
          "already",
          "train",
          "town",
          "station"
        ],
        "word_tiles": [
          "The",
          "train",
          "is",
          "already",
          "at",
          "the",
          "town",
          "station",
          "ticket",
          "park"
        ]
      },
      {
        "prompt_bn": "আমি বাজারের কাছে একটি সাইকেল রাখি।",
        "expected_en": "I park a bicycle near the market.",
        "accepted_variants": [
          "I put a bicycle near the market."
        ],
        "required_keywords": [
          "bicycle",
          "market"
        ],
        "word_tiles": [
          "I",
          "park",
          "a",
          "bicycle",
          "near",
          "the",
          "market",
          "bank",
          "shop"
        ]
      }
    ]
  }
];
