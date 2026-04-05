// ===== Song Database =====
const songDatabase = {
    happy: {
        bollywood: [
            { title: "Badtameez Dil", artist: "Benny Dayal", movie: "Yeh Jawaani Hai Deewani", year: 2013 },
            { title: "Gallan Goodiyaan", artist: "Shankar Mahadevan & others", movie: "Dil Dhadakne Do", year: 2015 },
            { title: "London Thumakda", artist: "Labh Janjua & Sonu Kakkar", movie: "Queen", year: 2014 },
            { title: "Balam Pichkari", artist: "Vishal Dadlani & Shalmali", movie: "Yeh Jawaani Hai Deewani", year: 2013 },
            { title: "Ainvayi Ainvayi", artist: "Salim Merchant & Sunidhi", movie: "Band Baaja Baaraat", year: 2010 },
            { title: "Dil Dhadakne Do (Title)", artist: "Priyanka Chopra & Farhan", movie: "Dil Dhadakne Do", year: 2015 },
            { title: "Kala Chashma", artist: "Amar Arshi & Badshah", movie: "Baar Baar Dekho", year: 2016 },
            { title: "Naach Meri Rani", artist: "Guru Randhawa & Nikhita", movie: "Single", year: 2020 },
        ],
        hollywood: [
            { title: "Happy", artist: "Pharrell Williams", movie: "Despicable Me 2", year: 2013 },
            { title: "Walking on Sunshine", artist: "Katrina and the Waves", movie: "Single", year: 1985 },
            { title: "Can't Stop the Feeling!", artist: "Justin Timberlake", movie: "Trolls", year: 2016 },
            { title: "Good as Hell", artist: "Lizzo", movie: "Single", year: 2016 },
            { title: "Uptown Funk", artist: "Bruno Mars ft. Mark Ronson", movie: "Single", year: 2014 },
            { title: "Shake It Off", artist: "Taylor Swift", movie: "Single", year: 2014 },
            { title: "On Top of the World", artist: "Imagine Dragons", movie: "Single", year: 2012 },
            { title: "Best Day of My Life", artist: "American Authors", movie: "Single", year: 2013 },
        ]
    },
    sad: {
        bollywood: [
            { title: "Channa Mereya", artist: "Arijit Singh", movie: "Ae Dil Hai Mushkil", year: 2016 },
            { title: "Tujhe Kitna Chahne Lage", artist: "Arijit Singh", movie: "Kabir Singh", year: 2019 },
            { title: "Phir Le Aya Dil", artist: "Arijit Singh", movie: "Barfi!", year: 2012 },
            { title: "Agar Tum Saath Ho", artist: "Arijit Singh & Alka Yagnik", movie: "Tamasha", year: 2015 },
            { title: "Tum Hi Ho", artist: "Arijit Singh", movie: "Aashiqui 2", year: 2013 },
            { title: "Laal Ishq", artist: "Arijit Singh", movie: "Goliyon Ki Raasleela", year: 2013 },
            { title: "Kabira", artist: "Tochi Raina & Rekha Bhardwaj", movie: "Yeh Jawaani Hai Deewani", year: 2013 },
            { title: "Ae Dil Hai Mushkil", artist: "Arijit Singh", movie: "Ae Dil Hai Mushkil", year: 2016 },
        ],
        hollywood: [
            { title: "Someone Like You", artist: "Adele", movie: "Single", year: 2011 },
            { title: "Let Her Go", artist: "Passenger", movie: "Single", year: 2012 },
            { title: "Fix You", artist: "Coldplay", movie: "Single", year: 2005 },
            { title: "All of Me", artist: "John Legend", movie: "Single", year: 2013 },
            { title: "Say Something", artist: "A Great Big World & Christina Aguilera", movie: "Single", year: 2013 },
            { title: "The Night We Met", artist: "Lord Huron", movie: "13 Reasons Why", year: 2015 },
            { title: "Skinny Love", artist: "Bon Iver", movie: "Single", year: 2007 },
            { title: "Hurt", artist: "Johnny Cash", movie: "Single", year: 2002 },
        ]
    },
    romantic: {
        bollywood: [
            { title: "Tere Bina", artist: "A.R. Rahman", movie: "Guru", year: 2007 },
            { title: "Raabta", artist: "Arijit Singh", movie: "Agent Vinod", year: 2012 },
            { title: "Tera Ban Jaunga", artist: "Akhil Sachdeva & Tulsi Kumar", movie: "Kabir Singh", year: 2019 },
            { title: "Hawayein", artist: "Arijit Singh", movie: "Jab Harry Met Sejal", year: 2017 },
            { title: "Kal Ho Naa Ho", artist: "Sonu Nigam", movie: "Kal Ho Naa Ho", year: 2003 },
            { title: "Pehla Nasha", artist: "Udit Narayan & Sadhana Sargam", movie: "Jo Jeeta Wohi Sikandar", year: 1992 },
            { title: "Tum Se Hi", artist: "Mohit Chauhan", movie: "Jab We Met", year: 2007 },
            { title: "Raataan Lambiyan", artist: "Jubin Nautiyal & Asees Kaur", movie: "Shershaah", year: 2021 },
        ],
        hollywood: [
            { title: "Perfect", artist: "Ed Sheeran", movie: "Single", year: 2017 },
            { title: "Thinking Out Loud", artist: "Ed Sheeran", movie: "Single", year: 2014 },
            { title: "A Thousand Years", artist: "Christina Perri", movie: "Twilight", year: 2011 },
            { title: "Just the Way You Are", artist: "Bruno Mars", movie: "Single", year: 2010 },
            { title: "Love Story", artist: "Taylor Swift", movie: "Single", year: 2008 },
            { title: "All of Me", artist: "John Legend", movie: "Single", year: 2013 },
            { title: "Can't Help Falling in Love", artist: "Elvis Presley", movie: "Blue Hawaii", year: 1961 },
            { title: "Make You Feel My Love", artist: "Adele", movie: "Single", year: 2008 },
        ]
    },
    energetic: {
        bollywood: [
            { title: "Kar Gayi Chull", artist: "Badshah & Neha Kakkar", movie: "Kapoor & Sons", year: 2016 },
            { title: "Khalibali", artist: "Shivam Pathak", movie: "Padmaavat", year: 2018 },
            { title: "Malhari", artist: "Vishal Dadlani", movie: "Bajirao Mastani", year: 2015 },
            { title: "Tattad Tattad", artist: "Aditya Narayan", movie: "Goliyon Ki Raasleela", year: 2013 },
            { title: "Dhoom Machale", artist: "Sunidhi Chauhan", movie: "Dhoom", year: 2004 },
            { title: "Zinda", artist: "Siddharth Mahadevan", movie: "Bhaag Milkha Bhaag", year: 2013 },
            { title: "Dhan Te Nan", artist: "Shankar Mahadevan", movie: "Kaminey", year: 2009 },
            { title: "Apna Time Aayega", artist: "Ranveer Singh", movie: "Gully Boy", year: 2019 },
        ],
        hollywood: [
            { title: "Eye of the Tiger", artist: "Survivor", movie: "Rocky III", year: 1982 },
            { title: "Stronger", artist: "Kanye West", movie: "Single", year: 2007 },
            { title: "Thunderstruck", artist: "AC/DC", movie: "Single", year: 1990 },
            { title: "Lose Yourself", artist: "Eminem", movie: "8 Mile", year: 2002 },
            { title: "Don't Stop Me Now", artist: "Queen", movie: "Single", year: 1978 },
            { title: "Believer", artist: "Imagine Dragons", movie: "Single", year: 2017 },
            { title: "Power", artist: "Kanye West", movie: "Single", year: 2010 },
            { title: "Till I Collapse", artist: "Eminem ft. Nate Dogg", movie: "Single", year: 2002 },
        ]
    },
    angry: {
        bollywood: [
            { title: "Chak De India", artist: "Sukhwinder Singh", movie: "Chak De! India", year: 2007 },
            { title: "Sultan", artist: "Sukhwinder Singh", movie: "Sultan", year: 2016 },
            { title: "Brothers Anthem", artist: "Vishal Dadlani", movie: "Brothers", year: 2015 },
            { title: "Dangal", artist: "Daler Mehndi", movie: "Dangal", year: 2016 },
            { title: "Sadda Haq", artist: "Mohit Chauhan", movie: "Rockstar", year: 2011 },
            { title: "Rang De Basanti", artist: "Daler Mehndi", movie: "Rang De Basanti", year: 2006 },
            { title: "Kun Faya Kun", artist: "A.R. Rahman & Javed Ali", movie: "Rockstar", year: 2011 },
            { title: "Maa Tujhe Salaam", artist: "A.R. Rahman", movie: "Vande Mataram", year: 1997 },
        ],
        hollywood: [
            { title: "In the End", artist: "Linkin Park", movie: "Single", year: 2000 },
            { title: "Numb", artist: "Linkin Park", movie: "Single", year: 2003 },
            { title: "Breaking the Habit", artist: "Linkin Park", movie: "Single", year: 2003 },
            { title: "Bodies", artist: "Drowning Pool", movie: "Single", year: 2001 },
            { title: "Killing in the Name", artist: "Rage Against the Machine", movie: "Single", year: 1991 },
            { title: "Smells Like Teen Spirit", artist: "Nirvana", movie: "Single", year: 1991 },
            { title: "Enter Sandman", artist: "Metallica", movie: "Single", year: 1991 },
            { title: "Animal I Have Become", artist: "Three Days Grace", movie: "Single", year: 2006 },
        ]
    },
    chill: {
        bollywood: [
            { title: "Ilahi", artist: "Arijit Singh", movie: "Yeh Jawaani Hai Deewani", year: 2013 },
            { title: "Iktara", artist: "Kavita Seth & Amitabh", movie: "Wake Up Sid", year: 2009 },
            { title: "Dil Se Re", artist: "A.R. Rahman", movie: "Dil Se..", year: 1998 },
            { title: "Tum Ho", artist: "Mohit Chauhan", movie: "Rockstar", year: 2011 },
            { title: "Khairiyat", artist: "Arijit Singh", movie: "Chhichhore", year: 2019 },
            { title: "Pasoori", artist: "Ali Sethi & Shae Gill", movie: "Coke Studio", year: 2022 },
            { title: "Kesariya", artist: "Arijit Singh", movie: "Brahmastra", year: 2022 },
            { title: "Ve Kamleya", artist: "Arijit Singh", movie: "Rocky Aur Rani", year: 2023 },
        ],
        hollywood: [
            { title: "Here Comes the Sun", artist: "The Beatles", movie: "Single", year: 1969 },
            { title: "Riptide", artist: "Vance Joy", movie: "Single", year: 2013 },
            { title: "Put Your Records On", artist: "Corinne Bailey Rae", movie: "Single", year: 2006 },
            { title: "Banana Pancakes", artist: "Jack Johnson", movie: "Single", year: 2005 },
            { title: "Sunflower", artist: "Post Malone & Swae Lee", movie: "Spider-Verse", year: 2018 },
            { title: "Levitating", artist: "Dua Lipa", movie: "Single", year: 2020 },
            { title: "Blinding Lights", artist: "The Weeknd", movie: "Single", year: 2019 },
            { title: "Peaches", artist: "Justin Bieber ft. Daniel Caesar", movie: "Single", year: 2021 },
        ]
    },
    party: {
        bollywood: [
            { title: "Senorita", artist: "Farhan Akhtar & Shankar", movie: "Zindagi Na Milegi Dobara", year: 2011 },
            { title: "Lungi Dance", artist: "Honey Singh", movie: "Chennai Express", year: 2013 },
            { title: "Saturday Saturday", artist: "Badshah", movie: "Humpty Sharma Ki Dulhania", year: 2014 },
            { title: "Abhi Toh Party Shuru", artist: "Badshah & Aastha Gill", movie: "Khoobsurat", year: 2014 },
            { title: "Cheap Thrills (Desi Mix)", artist: "Sia & Arijit Singh", movie: "Single", year: 2017 },
            { title: "Nachde Ne Saare", artist: "Jasleen Royal", movie: "Baar Baar Dekho", year: 2016 },
            { title: "DJ Waley Babu", artist: "Badshah ft. Aastha Gill", movie: "Single", year: 2015 },
            { title: "Genda Phool", artist: "Badshah & Payal Dev", movie: "Single", year: 2020 },
        ],
        hollywood: [
            { title: "Dynamite", artist: "BTS", movie: "Single", year: 2020 },
            { title: "Shut Up and Dance", artist: "Walk the Moon", movie: "Single", year: 2014 },
            { title: "I Gotta Feeling", artist: "Black Eyed Peas", movie: "Single", year: 2009 },
            { title: "Party Rock Anthem", artist: "LMFAO", movie: "Single", year: 2011 },
            { title: "Moves Like Jagger", artist: "Maroon 5 ft. Christina Aguilera", movie: "Single", year: 2011 },
            { title: "Cheap Thrills", artist: "Sia ft. Sean Paul", movie: "Single", year: 2016 },
            { title: "Sorry", artist: "Justin Bieber", movie: "Single", year: 2015 },
            { title: "Timber", artist: "Pitbull ft. Kesha", movie: "Single", year: 2013 },
        ]
    },
    lonely: {
        bollywood: [
            { title: "Tujhko Jo Paaya", artist: "Mohit Chauhan", movie: "Crook", year: 2010 },
            { title: "Tu Jaane Na", artist: "Atif Aslam", movie: "Ajab Prem Ki Ghazab Kahani", year: 2009 },
            { title: "Phir Se Udd Chala", artist: "Mohit Chauhan", movie: "Rockstar", year: 2011 },
            { title: "Tera Yaar Hoon Main", artist: "Arijit Singh", movie: "Sonu Ke Titu Ki Sweety", year: 2018 },
            { title: "Dil Ibadat", artist: "KK", movie: "Tum Mile", year: 2009 },
            { title: "Main Rang Sharbaton Ka", artist: "Atif Aslam", movie: "Phata Poster Nikhla Hero", year: 2013 },
            { title: "Sun Raha Hai Na Tu", artist: "Ankit Tiwari", movie: "Aashiqui 2", year: 2013 },
            { title: "Humdard", artist: "Arijit Singh", movie: "Ek Villain", year: 2014 },
        ],
        hollywood: [
            { title: "Somebody That I Used to Know", artist: "Gotye ft. Kimbra", movie: "Single", year: 2011 },
            { title: "Lonely", artist: "Akon", movie: "Single", year: 2004 },
            { title: "Mad World", artist: "Gary Jules", movie: "Donnie Darko", year: 2001 },
            { title: "Creep", artist: "Radiohead", movie: "Single", year: 1992 },
            { title: "Unsteady", artist: "X Ambassadors", movie: "Single", year: 2015 },
            { title: "Breathe Me", artist: "Sia", movie: "Single", year: 2004 },
            { title: "Everybody Hurts", artist: "R.E.M.", movie: "Single", year: 1992 },
            { title: "Heather", artist: "Conan Gray", movie: "Single", year: 2020 },
        ]
    },
    motivated: {
        bollywood: [
            { title: "Kar Har Maidaan Fateh", artist: "Sukhwinder & Shreya", movie: "Sanju", year: 2018 },
            { title: "Ziddi Dil", artist: "Vishal Dadlani", movie: "Mary Kom", year: 2014 },
            { title: "Lakshya", artist: "Shankar Mahadevan", movie: "Lakshya", year: 2004 },
            { title: "Get Ready to Fight", artist: "Benny Dayal", movie: "Baaghi", year: 2016 },
            { title: "Ainvayi Ainvayi", artist: "Salim Merchant", movie: "Band Baaja Baaraat", year: 2010 },
            { title: "Jai Ho", artist: "A.R. Rahman & Sukhwinder", movie: "Slumdog Millionaire", year: 2008 },
            { title: "Sapna Jahan", artist: "Sonu Nigam & Neeti Mohan", movie: "Brothers", year: 2015 },
            { title: "Zinda", artist: "Siddharth Mahadevan", movie: "Bhaag Milkha Bhaag", year: 2013 },
        ],
        hollywood: [
            { title: "Roar", artist: "Katy Perry", movie: "Single", year: 2013 },
            { title: "Fight Song", artist: "Rachel Platten", movie: "Single", year: 2015 },
            { title: "Stronger (What Doesn't Kill You)", artist: "Kelly Clarkson", movie: "Single", year: 2011 },
            { title: "Hall of Fame", artist: "The Script ft. will.i.am", movie: "Single", year: 2012 },
            { title: "We Are the Champions", artist: "Queen", movie: "Single", year: 1977 },
            { title: "Rise Up", artist: "Andra Day", movie: "Single", year: 2015 },
            { title: "Unstoppable", artist: "Sia", movie: "Single", year: 2016 },
            { title: "Warriors", artist: "Imagine Dragons", movie: "Single", year: 2014 },
        ]
    },
    nostalgic: {
        bollywood: [
            { title: "Yeh Haseen Waadiyaan", artist: "S.P. Balasubrahmanyam", movie: "Roja", year: 1992 },
            { title: "Tere Naam", artist: "Udit Narayan", movie: "Tere Naam", year: 2003 },
            { title: "Pehla Nasha", artist: "Udit Narayan & Sadhana", movie: "Jo Jeeta Wohi Sikandar", year: 1992 },
            { title: "Tujhe Dekha Toh", artist: "Kumar Sanu & Lata", movie: "DDLJ", year: 1995 },
            { title: "Dil To Pagal Hai", artist: "Lata Mangeshkar & Udit", movie: "Dil To Pagal Hai", year: 1997 },
            { title: "Chaiyya Chaiyya", artist: "Sukhwinder Singh", movie: "Dil Se..", year: 1998 },
            { title: "Kuch Kuch Hota Hai", artist: "Udit Narayan & Alka", movie: "Kuch Kuch Hota Hai", year: 1998 },
            { title: "Kal Ho Naa Ho", artist: "Sonu Nigam", movie: "Kal Ho Naa Ho", year: 2003 },
        ],
        hollywood: [
            { title: "Bohemian Rhapsody", artist: "Queen", movie: "Single", year: 1975 },
            { title: "Hotel California", artist: "Eagles", movie: "Single", year: 1977 },
            { title: "Yesterday", artist: "The Beatles", movie: "Single", year: 1965 },
            { title: "Stairway to Heaven", artist: "Led Zeppelin", movie: "Single", year: 1971 },
            { title: "Sweet Child O' Mine", artist: "Guns N' Roses", movie: "Single", year: 1987 },
            { title: "Wonderwall", artist: "Oasis", movie: "Single", year: 1995 },
            { title: "Dreams", artist: "Fleetwood Mac", movie: "Single", year: 1977 },
            { title: "Africa", artist: "Toto", movie: "Single", year: 1982 },
        ]
    }
};

// ===== Mood Detection Keywords =====
const moodKeywords = {
    happy: ["happy", "glad", "joyful", "cheerful", "excited", "great", "amazing", "wonderful", "awesome", "fantastic", "elated", "delighted", "blessed", "good mood", "feeling good", "on top", "thrilled", "overjoyed", "ecstatic", "blissful", "celebrating", "yay", "yayyy", "haha", "lol"],
    sad: ["sad", "unhappy", "depressed", "down", "blue", "melancholy", "gloomy", "heartbroken", "crying", "tears", "upset", "miserable", "low", "hopeless", "grief", "sorrow", "pain", "hurting", "broken", "lost", "devastated", "empty", "numb", "feeling low", "not okay", "dukhi", "rona"],
    romantic: ["romantic", "love", "crush", "romance", "heart", "valentine", "beloved", "sweetheart", "darling", "bae", "partner", "girlfriend", "boyfriend", "spouse", "couple", "date", "anniversary", "pyaar", "ishq", "mohabbat", "dil", "in love", "falling for"],
    energetic: ["energetic", "pumped", "hyper", "workout", "gym", "exercise", "run", "running", "training", "fitness", "adrenaline", "beast mode", "fired up", "power", "strong", "intense", "active", "sport"],
    angry: ["angry", "mad", "furious", "irritated", "annoyed", "frustrated", "rage", "pissed", "fed up", "hate", "gussa", "agitated", "outraged", "fuming", "livid", "hostile", "bitter"],
    chill: ["chill", "relax", "relaxed", "calm", "peaceful", "serene", "tranquil", "mellow", "laid back", "easy", "soothing", "gentle", "quiet", "zen", "content", "cozy", "comfortable", "vibing", "vibe"],
    party: ["party", "dance", "dancing", "celebrate", "celebration", "club", "disco", "dj", "bass", "beat", "groove", "fun", "crazy night", "night out", "lit", "turn up", "weekend", "banger"],
    lonely: ["lonely", "alone", "isolated", "miss", "missing", "lonesome", "solitary", "abandoned", "left out", "no one", "nobody", "by myself", "akela", "tanhai", "loneliness"],
    motivated: ["motivated", "motivation", "inspire", "inspired", "determination", "focus", "goal", "dream", "ambition", "success", "achieve", "hustle", "grind", "never give up", "keep going", "strong", "courage", "fearless", "confident", "winning"],
    nostalgic: ["nostalgic", "nostalgia", "remember", "memories", "old times", "throwback", "past", "childhood", "retro", "vintage", "classic", "old school", "reminisce", "miss the old", "golden days", "purane din", "yaadein"]
};

// ===== Mood Responses =====
const moodResponses = {
    happy: [
        "I love that you're feeling happy! 🎉 Here are some tracks to keep the good vibes rolling:",
        "Your happiness is contagious! 😊 Let's amplify it with these bangers:",
        "Nothing better than a happy soul! 🌟 These songs match your vibe perfectly:",
    ],
    sad: [
        "I hear you, and it's okay to feel sad sometimes. 💙 Here are some songs that understand:",
        "Sending you a virtual hug. 🤗 These songs will give you comfort:",
        "Music heals the soul. 💜 Let these melodies be your companion:",
    ],
    romantic: [
        "Love is in the air! 💕 Here are some songs to make your heart flutter:",
        "Aww, romance mode activated! ❤️ These songs are perfect for the occasion:",
        "Nothing like love songs to set the mood! 🌹 Here are my picks:",
    ],
    energetic: [
        "Let's gooo! 🔥 Here are some high-energy tracks to fuel you up:",
        "Time to unleash the beast! ⚡ These songs will pump you up:",
        "Energy level: MAXIMUM! 💪 Blast these tracks and conquer the world:",
    ],
    angry: [
        "I get it, sometimes you need to let it out. 🎸 These songs channel that energy:",
        "Let the music absorb your anger. 😤 Here are some powerful tracks:",
        "Sometimes you need loud music to feel better. 🤘 Try these:",
    ],
    chill: [
        "Chill vibes incoming! 😌 Here are some laid-back tunes for you:",
        "Time to unwind and relax. ☕ These songs are perfect right now:",
        "A calm mind deserves calm music. 🍃 Here's your chill playlist:",
    ],
    party: [
        "Party time! 🎊 Here are some tracks to get the floor shaking:",
        "Let's get this party started! 🕺💃 These songs will get everyone moving:",
        "DJ Sage in the house! 🎧 Here's your party starter pack:",
    ],
    lonely: [
        "You're not alone — I'm here with you. 🤍 These songs understand your feelings:",
        "Loneliness is temporary. 🌙 Until then, let these songs keep you company:",
        "Sometimes being alone is a beautiful thing. 💫 Here are some soulful tracks:",
    ],
    motivated: [
        "That's the spirit! 🏆 Here are some songs to keep you fired up:",
        "Champions are built with this kind of energy! 💪 Let these songs fuel your drive:",
        "Nothing can stop you now! 🚀 Here's your motivation playlist:",
    ],
    nostalgic: [
        "Taking a trip down memory lane! 🌅 Here are some timeless classics:",
        "The golden days had the best music! ✨ Let's revisit those memories:",
        "Nostalgia hits different with the right song. 🎵 Here are some gems:",
    ]
};

// ===== Greeting Responses =====
const greetingResponses = [
    "Hey there! 👋 How are you feeling today? Tell me your mood and I'll find the perfect song for you!",
    "Hello, music lover! 🎵 What's your vibe today? I'm here to find your perfect soundtrack!",
    "Hi! 😊 Welcome to Sage! Share your feelings and I'll match you with the best songs from Bollywood & Hollywood!",
    "Hey! 🎶 Ready to discover your mood's soundtrack? Tell me how you're feeling!",
];

const unknownResponses = [
    "Hmm, I'm not quite sure what mood that is! 🤔 Try telling me something like \"I'm feeling happy\" or \"I'm sad today\", and I'll find the perfect songs for you!",
    "I'd love to help! Could you describe your mood? For example: happy, sad, romantic, energetic, chill, or party? 🎵",
    "I'm your music mood buddy! 🎧 Tell me how you're feeling (happy, sad, angry, romantic, etc.) and I'll suggest amazing songs!",
    "Not sure I caught that! 😅 Try expressing your mood — like \"I need motivation\" or \"I'm feeling romantic\" — and I'll curate the perfect playlist!",
];

// ===== State =====
let currentGenre = 'both';
let messageHistory = [];

// ===== DOM Elements =====
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const welcomeScreen = document.getElementById('welcomeScreen');
const moodChips = document.getElementById('moodChips');
const genreToggle = document.getElementById('genreToggle');
const clearChat = document.getElementById('clearChat');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const chatInputWrapper = document.getElementById('chatInputWrapper');
const nowPlaying = document.getElementById('nowPlaying');
const nowPlayingText = document.getElementById('nowPlayingText');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    autoResizeTextarea();
});

function setupEventListeners() {
    // Send message
    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    });

    // Auto-resize textarea
    chatInput.addEventListener('input', autoResizeTextarea);

    // Mood chips
    moodChips.addEventListener('click', (e) => {
        const chip = e.target.closest('.mood-chip');
        if (chip) {
            const mood = chip.dataset.mood;
            const moodEmoji = chip.querySelector('.mood-emoji').textContent;
            const moodName = chip.textContent.trim();
            chatInput.value = `I'm feeling ${moodName.toLowerCase()}`;
            handleSend();
        }
    });

    // Genre toggle
    genreToggle.addEventListener('click', (e) => {
        const btn = e.target.closest('.genre-btn');
        if (btn) {
            document.querySelectorAll('.genre-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentGenre = btn.dataset.genre;
        }
    });

    // Suggestion cards
    document.querySelectorAll('.suggestion-card').forEach(card => {
        card.addEventListener('click', () => {
            chatInput.value = card.dataset.message;
            handleSend();
        });
    });

    // Clear chat
    clearChat.addEventListener('click', () => {
        messageHistory = [];
        chatMessages.innerHTML = '';
        chatMessages.appendChild(createWelcomeScreen());
        welcomeSetup();
        nowPlaying.style.display = 'none';
    });

    // Mobile sidebar toggle
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        toggleOverlay();
    });

    // Send button visual feedback
    chatInput.addEventListener('input', () => {
        sendBtn.classList.toggle('active', chatInput.value.trim().length > 0);
    });
}

function autoResizeTextarea() {
    chatInput.style.height = 'auto';
    chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
}

// ===== Overlay for mobile =====
function toggleOverlay() {
    let overlay = document.querySelector('.sidebar-overlay');
    if (sidebar.classList.contains('open')) {
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay active';
            overlay.addEventListener('click', () => {
                sidebar.classList.remove('open');
                overlay.remove();
            });
            document.body.appendChild(overlay);
        } else {
            overlay.classList.add('active');
        }
    } else if (overlay) {
        overlay.remove();
    }
}

// ===== Welcome Screen Recreation =====
function createWelcomeScreen() {
    const div = document.createElement('div');
    div.className = 'welcome-screen';
    div.id = 'welcomeScreen';
    div.innerHTML = `
        <div class="welcome-icon">
            <div class="welcome-icon-inner">🎵</div>
            <div class="welcome-ring"></div>
            <div class="welcome-ring welcome-ring-2"></div>
        </div>
        <h2 class="welcome-title">Hey there! I'm <span class="gradient-text">Sage</span></h2>
        <p class="welcome-subtitle">Tell me how you're feeling, and I'll find the perfect song for your mood — from Bollywood beats to Hollywood hits!</p>
        <div class="welcome-suggestions">
            <button class="suggestion-card" data-message="I'm feeling sad today">
                <span class="suggestion-icon">😢</span>
                <div><strong>Feeling sad</strong><p>Get comforting melodies</p></div>
            </button>
            <button class="suggestion-card" data-message="I'm so happy right now!">
                <span class="suggestion-icon">😊</span>
                <div><strong>Feeling happy</strong><p>Celebrate with upbeat tracks</p></div>
            </button>
            <button class="suggestion-card" data-message="I need some romantic songs">
                <span class="suggestion-icon">❤️</span>
                <div><strong>In love</strong><p>Romantic songs for your heart</p></div>
            </button>
            <button class="suggestion-card" data-message="I need motivation and energy">
                <span class="suggestion-icon">⚡</span>
                <div><strong>Need energy</strong><p>Power up with bangers</p></div>
            </button>
        </div>
    `;
    return div;
}

function welcomeSetup() {
    document.querySelectorAll('.suggestion-card').forEach(card => {
        card.addEventListener('click', () => {
            chatInput.value = card.dataset.message;
            handleSend();
        });
    });
}

// ===== Handle Send =====
function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Remove welcome screen
    const welcome = document.getElementById('welcomeScreen');
    if (welcome) welcome.remove();

    // Add user message
    addMessage(text, 'user');
    chatInput.value = '';
    chatInput.style.height = 'auto';
    sendBtn.classList.remove('active');

    // Show typing indicator
    const typingEl = showTyping();

    // Simulate AI thinking delay
    const delay = 800 + Math.random() * 1200;
    setTimeout(() => {
        typingEl.remove();
        processMessage(text);
    }, delay);
}

// ===== Process Message =====
function processMessage(text) {
    const lowerText = text.toLowerCase();

    // Check for greetings
    const greetings = ["hi", "hello", "hey", "hola", "namaste", "howdy", "sup", "yo", "what's up", "good morning", "good evening", "good afternoon"];
    const isGreeting = greetings.some(g => {
        const words = lowerText.split(/\s+/);
        return words.includes(g) || lowerText.startsWith(g);
    });

    if (isGreeting && !detectMood(lowerText)) {
        const response = greetingResponses[Math.floor(Math.random() * greetingResponses.length)];
        addMessage(response, 'bot');
        return;
    }

    // Detect mood
    const mood = detectMood(lowerText);

    if (mood) {
        const songs = getSongsForMood(mood);
        const responseText = moodResponses[mood][Math.floor(Math.random() * moodResponses[mood].length)];
        addSongMessage(responseText, songs, mood);
    } else {
        const response = unknownResponses[Math.floor(Math.random() * unknownResponses.length)];
        addMessage(response, 'bot');
    }
}

// ===== Detect Mood =====
function detectMood(text) {
    let bestMood = null;
    let bestScore = 0;

    for (const [mood, keywords] of Object.entries(moodKeywords)) {
        let score = 0;
        for (const keyword of keywords) {
            if (text.includes(keyword)) {
                // Longer keywords get more weight
                score += keyword.length;
            }
        }
        if (score > bestScore) {
            bestScore = score;
            bestMood = mood;
        }
    }

    return bestMood;
}

// ===== Get Songs for Mood =====
function getSongsForMood(mood) {
    const moodSongs = songDatabase[mood];
    if (!moodSongs) return [];

    let songs = [];

    if (currentGenre === 'both') {
        // Pick 3 from each
        const bw = shuffleArray([...moodSongs.bollywood]).slice(0, 3);
        const hw = shuffleArray([...moodSongs.hollywood]).slice(0, 3);
        songs = [...bw.map(s => ({ ...s, genre: 'bollywood' })), ...hw.map(s => ({ ...s, genre: 'hollywood' }))];
        songs = shuffleArray(songs);
    } else if (currentGenre === 'bollywood') {
        songs = shuffleArray([...moodSongs.bollywood]).slice(0, 5).map(s => ({ ...s, genre: 'bollywood' }));
    } else {
        songs = shuffleArray([...moodSongs.hollywood]).slice(0, 5).map(s => ({ ...s, genre: 'hollywood' }));
    }

    return songs;
}

// ===== Add Message =====
function addMessage(text, type) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${type}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = type === 'bot' ? '🎵' : '👤';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = text;

    msgDiv.appendChild(avatar);
    msgDiv.appendChild(content);
    chatMessages.appendChild(msgDiv);
    scrollToBottom();

    messageHistory.push({ text, type });
}

// ===== Add Song Message =====
function addSongMessage(introText, songs, mood) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message bot';

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🎵';

    const content = document.createElement('div');
    content.className = 'message-content';

    const intro = document.createElement('div');
    intro.className = 'response-intro';
    intro.innerHTML = introText;
    content.appendChild(intro);

    const cardsContainer = document.createElement('div');
    cardsContainer.className = 'song-cards';

    songs.forEach((song, index) => {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.style.animationDelay = `${index * 0.08}s`;

        const genreEmoji = song.genre === 'bollywood' ? '🎬' : '🎧';

        card.innerHTML = `
            <div class="song-thumbnail ${song.genre}">
                ${genreEmoji}
            </div>
            <div class="song-info">
                <div class="song-title">${song.title}</div>
                <div class="song-artist">${song.artist}</div>
                <div class="song-meta">
                    <span class="song-tag ${song.genre}">${song.genre === 'bollywood' ? '🇮🇳 Bollywood' : '🎬 Hollywood'}</span>
                    <span class="song-tag mood-tag">${mood}</span>
                    ${song.movie !== 'Single' ? `<span class="song-tag mood-tag">🎥 ${song.movie}</span>` : ''}
                </div>
            </div>
            <div class="song-actions">
                <div class="song-action-btn spotify-btn" title="Play on Spotify">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                    </svg>
                </div>
                <div class="song-action-btn youtube-btn" title="Search on YouTube">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                </div>
            </div>
        `;

        const query = `${song.title} ${song.artist}`;

        // Click to open on Spotify
        const spotifyBtn = card.querySelector('.spotify-btn');
        spotifyBtn.addEventListener('click', () => {
            window.open(`https://open.spotify.com/search/${encodeURIComponent(query)}`, '_blank');
            nowPlaying.style.display = 'flex';
            nowPlayingText.textContent = `${song.title} — ${song.artist}`;
        });

        // Click to search on YouTube
        const youtubeBtn = card.querySelector('.youtube-btn');
        youtubeBtn.addEventListener('click', () => {
            window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, '_blank');
            nowPlaying.style.display = 'flex';
            nowPlayingText.textContent = `${song.title} — ${song.artist}`;
        });

        cardsContainer.appendChild(card);
    });

    content.appendChild(cardsContainer);
    msgDiv.appendChild(avatar);
    msgDiv.appendChild(content);
    chatMessages.appendChild(msgDiv);
    scrollToBottom();
    // ===== Scroll to Bottom =====
    function scrollToBottom() {
        requestAnimationFrame(() => {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        });
    }

    // ===== Utility =====
    function shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }


    messageHistory.push({ text: introText, type: 'bot', songs });
}

// ===== Show Typing =====
function showTyping() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="message-avatar" style="background: var(--gradient-primary);">🎵</div>
        <div class="typing-dots">
            <span></span><span></span><span></span>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
    return typingDiv;
}

// ===== Scroll to Bottom =====
function scrollToBottom() {
    requestAnimationFrame(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    });
}

// ===== Utility =====
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
