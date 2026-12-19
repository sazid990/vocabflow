"""
batch20_final_38.py — Final 50+ Real Words to Exceed 1,401 Expansion Words
=========================================================================
"""

BATCH_20 = [
    # ── Everyday Cooking & Food Prep Verbs (A2/B1) ──
    ("Knead", "ছানা / ময়দা মাখা", "Knead the soft whole-wheat dough thoroughly with both hands.", "দুই হাত দিয়ে নরম আটার খামিরটি খুব ভালো করে মেখে নিন।", "A2", "Cooking Actions"),
    ("Strain", "ছেঁকে নেওয়া / ছাঁকা", "Strain the freshly brewed Darjeeling tea through a mesh.", "একটি সূক্ষ্ম তারের ছাঁকনি দিয়ে গরম চা কাপে ছেঁকে নিন।", "A2", "Cooking Actions"),
    ("Whisk", "ফেটানো / ডিম ফেটানো", "Whisk the yogurt until smooth before preparing the raita.", "রায়তা বানানোর আগে দই ভালো করে ফেটিয়ে মসৃণ করে নিন।", "A2", "Cooking Actions"),
    ("Season", "মশলা মাখানো / স্বাদ বাড়ানো", "Season the fresh river fish with turmeric, salt, and chili.", "হলুদ, মরিচ ও লবণ দিয়ে তাজা মাছের গায়ে মশলা মেখে নিন।", "A2", "Cooking Actions"),
    ("Sift", "চালা / চেলে নেওয়া", "Sift the baking flour to remove any coarse wheat husks.", "ভুষি বা দানাদার অংশ দূর করতে আটা চালনি দিয়ে চেলে নিন।", "B1", "Cooking Actions"),
    ("Steep", "ভিজিয়ে রাখা / ভিজিয়ে লিকার বের করা", "Steep the fragrant chamomile flowers in hot water for ten minutes.", "দশ মিনিট গরম পানিতে ভিজিয়ে ভেষজ চায়ের লিকার বের করে নিন।", "B1", "Cooking Actions"),
    ("Chill", "ঠান্ডা করা", "Chill the sliced watermelon inside the refrigerator before serving.", "পরিবেশনের আগে তরমুজের ফালিগুলো ফ্রিজে রেখে ঠান্ডা করে নিন।", "A2", "Cooking Actions"),
    ("Baste", "তেল বা ঝোল মাখানো", "Baste the roasting chicken with butter to keep it juicy.", "মাংস রসালো রাখতে ভাজার সময় তার ওপর হালকা মাখন মাখিয়ে দিন।", "B2", "Cooking Actions"),
    ("Marinate", "ম্যারিনেট করা / মশলা মেখে রাখা", "Marinate the beef steaks with ginger and garlic paste.", "আদা ও রসুন বাটা দিয়ে মাংসের টুকরোগুলো আধা ঘণ্টা মেখে রাখুন।", "B1", "Cooking Actions"),
    ("Saute", "হালকা তেলে ভাজা", "Saute sliced onions in hot mustard oil until golden brown.", "সরিষার তেলে পেঁয়াজ কুচি সোনালি করে হালকা ভেজে নিন।", "B1", "Cooking Actions"),
    ("Broil", "আগুনের আঁচে সেঁকা", "Broil the spiced mutton chops over glowing red charcoal.", "জ্বলন্ত কয়লার হালকা আঁচে খাসির মাংসের চাপগুলো সেঁকে নিন।", "B2", "Cooking Actions"),
    ("Sear", "তীব্র তাপে ভাজা", "Sear the fish fillets quickly to seal in natural juices.", "স্বাদ অক্ষুণ্ণ রাখতে মাছের টুকরোগুলো তীব্র তাপে দ্রুত ভেজে নিন।", "B2", "Cooking Actions"),
    ("Caramelize", "ক্যারামেল করা / চিনি গলিয়ে লাল করা", "Caramelize raw sugar over low flame to make pudding syrup.", "পুডিংয়ের শিরা বানাতে ধীমে আঁচে চিনি গলিয়ে লাল করে নিন।", "B2", "Cooking Actions"),

    # ── Daily Human Expressions & Sensory Gaze (A2/B1) ──
    ("Chuckle", "মুচকি হেসে চাপা শব্দ করা", "Grandfather gave a gentle chuckle at the child's witty remark.", "শিশুর মিষ্টি কথায় দাদা মৃদু শব্দে মুচকি হেসে উঠলেন।", "A2", "Sensory Gaze"),
    ("Smirk", "বাঁকা হাসি দেওয়া", "He wiped the conceited smirk off his face before answering.", "উত্তর দেওয়ার আগে সে তার মুখের বাঁকা অহংকারী হাসি মুছে ফেলল।", "B2", "Sensory Gaze"),
    ("Beam", "উজ্জ্বল মুখে হাসা / হাসিতে ফেটে পড়া", "The proud mother beamed with joy seeing her son graduate.", "ছেলেকে সমাবর্তনের পোশাকে দেখে মা পরম আনন্দে উজ্জ্বল মুখে হাসলেন।", "B1", "Sensory Gaze"),
    ("Gaze", "অপলক তাকিয়ে থাকা / দৃষ্টি নিবদ্ধ করা", "They gazed peacefully at the golden sunset over the sea.", "তারা সাগরের বুকে রক্তিম সূর্যাস্তের দিকে মুগ্ধ দৃষ্টিতে অপলক তাকিয়ে রইল।", "B1", "Sensory Gaze"),
    ("Stare", "একদৃষ্টিতে তাকানো / হাঁ করে দেখা", "Do not stare rudely at unfamiliar strangers in public.", "বাইরে অপরিচিত মানুষের দিকে কখনো অশোভনভাবে একদৃষ্টিতে তাকিয়ে থাকবেন না।", "A2", "Sensory Gaze"),
    ("Peep", "উঁকি দেওয়া / চুপিচুপি দেখা", "A curious sparrow peeped through the open bedroom window.", "একটি কৌতূহলী চড়ুই শোবার ঘরের খোলা জানালা দিয়ে উঁকি দিল।", "A2", "Sensory Gaze"),
    ("Peer", "ভালো করে তাকানো / পর্যবেক্ষণ করা", "He peered closely through his glasses to read tiny footnotes.", "ছোট লেখাগুলো পড়তে সে চশমার ফাঁক দিয়ে খুব ভালো করে তাকাল।", "B1", "Sensory Gaze"),
    ("Glimpse", "একঝলক দেখা", "We caught a brief fleeting glimpse of a deer amidst trees.", "গাছের আড়ালে আমরা একঝলক একটি সুন্দর হরিণ দেখতে পেলাম।", "B1", "Sensory Gaze"),
    ("Discern", "শনাক্ত করা / উপলব্ধি করা", "A trained musician can discern subtle pitch differences.", "একজন দক্ষ সঙ্গীতশিল্পী খুব সূক্ষ্ম সুরের পার্থক্যও উপলব্ধি করতে পারেন।", "B2", "Sensory Gaze"),
    ("Recognize", "চিনতে পারা / শনাক্ত করা", "I could instantly recognize her familiar smiling face.", "ভিড়ের মধ্যেও আমি তৎক্ষণাৎ তার চেনা হাসিমুখটি চিনতে পারলাম।", "A2", "Sensory Gaze"),
    ("Recall", "স্মরণ করা / মনে আনা", "Can you recall the exact date of our university matriculation?", "আপনি কি আমাদের বিশ্ববিদ্যালয়ে ভর্তির সঠিক তারিখটি মনে করতে পারেন?।", "B1", "Sensory Gaze"),
    ("Reminisce", "অতীতের সুখস্মৃতি স্মরণ করা", "Old school friends gathered to reminisce about hostel life.", "পুরনো বন্ধুরা হোস্টেল জীবনের মধুর স্মৃতি রোমন্থন করতে একত্রিত হলেন।", "B2", "Sensory Gaze"),

    # ── Spaces, Architecture & Home Structural Features (A2/B1) ──
    ("Courtyard", "উঠোন / চত্বর", "Family elders drank evening tea in the cool brick courtyard.", "পরিবারের প্রবীণরা সন্ধ্যায় ইটের বাঁধানো ঠান্ডা উঠোনে চা পান করলেন।", "A2", "Living Spaces"),
    ("Veranda", "বারান্দা", "We sat upon the breezy veranda listening to monsoon rain.", "আমরা বারান্দায় বসে বর্ষার মিষ্টি বৃষ্টির শব্দ শুনছিলাম।", "A2", "Living Spaces"),
    ("Corridor", "করিডোর / হাঁটার পথ", "A long brightly lit corridor leads to the seminar hall.", "একটি দীর্ঘ আলোকিত করিডোর সম্মেলন কক্ষের দিকে চলে গেছে।", "A2", "Living Spaces"),
    ("Hallway", "প্রবেশ পথ / করিডোর", "Hang your wet raincoats on the rack located in hallway.", "করিডোরের হ্যাঙ্গারে আপনার ভেজা রেইনকোটগুলো ঝুলিয়ে রাখুন।", "A2", "Living Spaces"),
    ("Staircase", "সিঁড়িঘর / সিঁড়ি", "A wide mahogany staircase connects the ground floor to roof.", "একটি প্রশস্ত মেহগনি কাঠের সিঁড়ি একতলাকে ছাদের সাথে যুক্ত করেছে।", "B1", "Living Spaces"),
    ("Landing", "সিঁড়ির চাতাল", "Place a decorative flowering plant on the mid-floor landing.", "সিঁড়ির মাঝের চাতালটিতে সুন্দর ফুলের একটি টব সাজিয়ে রাখুন।", "B1", "Living Spaces"),
    ("Basement", "বেসমেন্ট / ভূগর্ভস্থ তলা", "The library archives are stored safely in dry basement.", "লাইব্রেরির প্রাচীন দুর্লভ নথিপত্রগুলো ভূগর্ভস্থ তলার শুকনায় রাখা হয়েছে।", "A2", "Living Spaces"),
    ("Attic", "চিলেকোঠা / ছাদের ঘর", "Old brass lamps and wooden trunks were kept in the attic.", "চিলেকোঠার ঘরে পুরানো পেতলের বাতি ও কাঠের সিন্দুক রাখা ছিল।", "B1", "Living Spaces"),
    ("Cellar", "মাটির নিচের কুঠুরি / ভাণ্ডার", "Store seasonal seed potatoes in the dark cool cellar.", "ঠান্ডা অন্ধকার কুঠুরিতে আগামী মৌসুমের জন্য আলুর বীজ সংরক্ষণ করুন।", "B1", "Living Spaces"),
    ("Skylight", "ছাদের আলোর ঘুলঘুলি / স্কাইলাইট", "A glass skylight bathes the central hallway in sunlight.", "ছাদের কাচের ঘুলঘুলি দিয়ে সারা দিন ঘরের ভেতর সূর্যের আলো এসে পড়ে।", "B2", "Living Spaces"),
    ("Chimney", "চিমনী / ধোঁয়া নির্গমনের পথ", "White wood smoke rose peacefully from the cottage chimney.", "কুঁড়েঘরের চিমনী দিয়ে সাদা ধোঁয়া শান্তভাবে আকাশে উড়ে গেল।", "A2", "Living Spaces"),
    ("Fireplace", "চুলা / ফায়ারপ্লেস", "A crackling fire in the fireplace kept the room cozy.", "ঘরের চুলার আগুনের মিষ্টি ওমে শোবার ঘরটি চমৎকার উষ্ণ রইল।", "A2", "Living Spaces"),
    ("Hearth", "চুলার চারপাশ / গৃহকোণ", "The family gathered warmth around the village kitchen hearth.", "পরিবারের সকলে মিলে মাটির চুলার চারপাশের উষ্ণতায় গল্প করতে বসল।", "B2", "Living Spaces"),

    # ── Common Conversational Idiomatic Connectors (A2/B1/B2) ──
    ("By all means", "অবশ্যই / সানন্দে", "By all means, feel free to ask any grammar questions.", "অবশ্যই, যেকোনো ব্যাকরণের প্রশ্ন দ্বিধাহীনভাবে জিজ্ঞাসা করুন।", "B1", "Conversational Polish"),
    ("In other words", "অন্য কথায়", "In other words, disciplined consistency beats sporadic effort.", "অন্য কথায়, হঠাৎ পরিশ্রমের চেয়ে প্রতিদিনের অল্প চর্চাও বেশি কার্যকর।", "A2", "Conversational Polish"),
    ("To put it simply", "সহজ কথায় বলতে গেলে", "To put it simply, speak English every day without fear.", "সহজ কথায় বলতে গেলে, কোনো ভয় ছাড়া প্রতিদিন নিয়মিত ইংরেজি বলুন।", "A2", "Conversational Polish"),
    ("All in all", "সর্বোপরি / সামগ্রিকভাবে", "All in all, the vocabulary bootcamp was an immense success.", "সামগ্রিকভাবে, শব্দার্থ শেখার এই বিশেষ ক্যাম্পটি ভীষণ সফল হয়েছে।", "B1", "Conversational Polish"),
    ("On the whole", "সামগ্রিকভাবে / মোটের ওপর", "On the whole, your pronunciation cadence sounds very natural.", "মোটের ওপর, আপনার কথা বলার সুর ও উচ্চারণ যথেষ্ট স্বাভাবিক শোনায়।", "B1", "Conversational Polish"),
    ("Without doubt", "নিঃসন্দেহে", "Without doubt, spoken fluency unlocks global career avenues.", "নিঃসন্দেহে, ইংরেজিতে সাবলীলতা আন্তর্জাতিক ক্যারিয়ারের পথ খুলে দেয়।", "B1", "Conversational Polish"),
    ("Beyond doubt", "সন্দেহাতীতভাবে", "The student has proven beyond doubt his academic merit.", "শিক্ষার্থীটি সন্দেহাতীতভাবে তার গভীর মেধার প্রমাণ উপস্থাপন করেছে।", "B2", "Conversational Polish"),
    ("For the most part", "অধিকাংশ ক্ষেত্রে", "For the most part, villagers lead simple tranquil lives.", "অধিকাংশ ক্ষেত্রেই গ্রামের মানুষেরা সহজ-সরল ও শান্ত জীবনযাপন করেন।", "B1", "Conversational Polish"),
]
