/**
 * ============================================================================
 *  PRITHA'S 23RD BIRTHDAY — CONFIGURATION & MEMORIES
 * ============================================================================
 *  Customize dates, voice note, video message, letter/gift clues & memories.
 *  Tip: Add ?preview=1 to the URL to preview past the midnight lock anytime!
 */

window.PRITHA_23_CONFIG = {
    recipientName: "Pritha",
    age: 23,
    senderName: "Soumil",

    // Astronomical Midnight Lock (Dec 22, 2026 00:00:00 IST).
    // When sneakPeekEnabled is true, she can enter a spoiler-free preview sky
    // before Dec 22 midnight while the main birthday surprises stay sealed.
    // Tip: Add ?preview=1 to the URL anytime to unlock all 23 stars for testing!
    birthdayISO: "2026-12-22T00:00:00+05:30",
    countdownEnabled: true,
    sneakPeekEnabled: true,
    sneakPeekStarIds: [1, 2, 5, 10, 17],

    // Relationship milestones: first meeting & proposal
    relationshipStartISO: "2025-03-17T00:00:00+05:30",
    proposalDateISO: "2025-08-26T00:00:00+05:30",

    // Seamless link back to Chapter 22 (auto-detects local vs GitHub Pages)
    archive22Url: null,

    // Background music & optional secret recorded voice note
    musicSrc: "../music/background.mp3",
    // Drop your recorded voice note into 23/assets/music/voice-note.mp3 and set:
    // voiceNoteSrc: "assets/music/voice-note.mp3",
    voiceNoteSrc: null,

    spotifyPlaylistUrl: "https://open.spotify.com/playlist/7o3QGZATeMwZd0m22Lfito?si=abb9b2c680e2499b",
    spotifyTitle: "The Soundtrack of Us",
    spotifySubtitle: "Curated for your 22nd, echoing into 23",

    // Prologue / Intro copy
    prologue: {
        eyebrow: "CHAPTER XXIII • DECEMBER 22, 2026",
        title: "23 Constellations of Us",
        subtitleFrom22: "Last year, a falling heart grew a pink tree. Watch its petals rise into your 23rd sky.",
        subtitleDefault: "Last year, a single heart grew a tree. Tonight, every petal becomes a star.",
        cta: "Ignite the 23rd Sky",
        soundNote: "Best on mobile with sound on"
    },

    // Chronological chapters for the 36 photos (Dec 22, 2025 -> Nov 14, 2026)
    timelineChapters: [
        { id: "dec-25", short: "Dec '25", title: "Dec 2025 • Turning 22 & Beginnings" },
        { id: "jan-feb-26", short: "Jan–Feb", title: "Jan–Feb 2026 • Sarees, Sunflowers & Stations" },
        { id: "mar-jun-26", short: "Mar–Jun", title: "Mar–Jun 2026 • Colors, Flowers & Home" },
        { id: "oct-26", short: "Oct Pujo", title: "Oct 2026 • Pujo Nights & Fairy Lights" },
        { id: "nov-26", short: "Nov Lanterns", title: "Nov 2026 • Sparklers & Sky Lanterns" }
    ],

    timelinePhotos: [
        { src: "assets/images/timeline/01-20251222.jpg", date: "Dec 22, 2025", chapter: "dec-25", caption: "Your 22nd birthday—the exact smile that kicked off this whole year." },
        { src: "assets/images/timeline/02-20251222.jpg", date: "Dec 22, 2025", chapter: "dec-25", caption: "Balloons, cake, and the warmest room celebrating your 22nd." },
        { src: "assets/images/timeline/03-20251222.jpg", date: "Dec 22, 2025", chapter: "dec-25", caption: "Surrounded by family and love on day one of year 22." },
        { src: "assets/images/timeline/04-20251224.jpg", date: "Dec 24, 2025", chapter: "dec-25", caption: "Marigolds, blessings, and that glow two days after your birthday." },
        { src: "assets/images/timeline/05-20251231.jpg", date: "Dec 31, 2025", chapter: "dec-25", caption: "Last evening of 2025—stepping into a brand-new year with you." },

        { src: "assets/images/timeline/06-20260123.jpg", date: "Jan 23, 2026", chapter: "jan-feb-26", caption: "Golden morning sunlight and you in a magenta saree—pure cinema." },
        { src: "assets/images/timeline/07-20260123.jpg", date: "Jan 23, 2026", chapter: "jan-feb-26", caption: "Saraswati Puja grace. Still one of my favorite frames of you." },
        { src: "assets/images/timeline/08-20260225.jpg", date: "Feb 25, 2026", chapter: "jan-feb-26", caption: "A bouquet of sunflowers in your arms—and an even brighter smile behind them." },
        { src: "assets/images/timeline/09-20260226.jpg", date: "Feb 26, 2026", chapter: "jan-feb-26", caption: "Effortless, candid, and somehow still stealing my breath." },
        { src: "assets/images/timeline/10-20260227.jpg", date: "Feb 27, 2026", chapter: "jan-feb-26", caption: "Platform lights and that little smile back over your shoulder." },
        { src: "assets/images/timeline/11-20260227.jpg", date: "Feb 27, 2026", chapter: "jan-feb-26", caption: "Even ordinary train stations turn into core memories with you." },

        { src: "assets/images/timeline/12-20260303.jpg", date: "Mar 03, 2026", chapter: "mar-jun-26", caption: "Holi gulal on every cheek—nothing beats festive mornings like this." },
        { src: "assets/images/timeline/13-20260317.jpg", date: "Mar 17, 2026", chapter: "mar-jun-26", caption: "1st First-Meeting Anniversary (Mar 17, 2025 → 2026) under midnight bougainvillea." },
        { src: "assets/images/timeline/14-20260319.jpg", date: "Mar 19, 2026", chapter: "mar-jun-26", caption: "Quiet afternoon hugs in the mirror—no rush, nowhere else to be." },
        { src: "assets/images/timeline/15-20260319.jpg", date: "Mar 19, 2026", chapter: "mar-jun-26", caption: "Home stopped being an address the day it started feeling like your arms." },
        { src: "assets/images/timeline/16-20260322.jpg", date: "Mar 22, 2026", chapter: "mar-jun-26", caption: "Big smiles, soft warmth, and the gentlest heart." },
        { src: "assets/images/timeline/17-20260526.jpg", date: "May 26, 2026", chapter: "mar-jun-26", caption: "A quiet May evening—and you looking effortlessly stunning." },
        { src: "assets/images/timeline/18-20260622.jpg", date: "Jun 22, 2026", chapter: "mar-jun-26", caption: "Halfway to 23—checking in exactly six months after 22." },

        { src: "assets/images/timeline/19-20261016.jpg", date: "Oct 16, 2026", chapter: "oct-26", caption: "Pujo nights beginning—standing side by side under street glow." },
        { src: "assets/images/timeline/20-20261016.jpg", date: "Oct 16, 2026", chapter: "oct-26", caption: "Purple-blue festival lights and two grins that refused to fade." },
        { src: "assets/images/timeline/21-20261016.jpg", date: "Oct 16, 2026", chapter: "oct-26", caption: "Wandering through Pujo art together, completely in our own world." },
        { src: "assets/images/timeline/22-20261016.jpg", date: "Oct 16, 2026", chapter: "oct-26", caption: "Maa Durga behind us, and everything I prayed for standing beside me." },
        { src: "assets/images/timeline/23-20261018.jpg", date: "Oct 18, 2026", chapter: "oct-26", caption: "Night drives and city lights catching across your glasses." },
        { src: "assets/images/timeline/24-20261019.jpg", date: "Oct 19, 2026", chapter: "oct-26", caption: "Standing under a whole tunnel of pink and blue fairy lights." },
        { src: "assets/images/timeline/25-20261024.jpg", date: "Oct 24, 2026", chapter: "oct-26", caption: "Little yellow flowers tucked behind both ears—dangerously cute." },
        { src: "assets/images/timeline/26-20261026.jpg", date: "Oct 26, 2026", chapter: "oct-26", caption: "Zero posing, 100% candid laughter—just being us." },

        { src: "assets/images/timeline/27-20261111.jpg", date: "Nov 11, 2026", chapter: "nov-26", caption: "Your adorable surprised look in the middle of a crowded night." },
        { src: "assets/images/timeline/28-20261111.jpg", date: "Nov 11, 2026", chapter: "nov-26", caption: "Midnight station lights—and your smile outshining every sign." },
        { src: "assets/images/timeline/29-20261111.jpg", date: "Nov 11, 2026", chapter: "nov-26", caption: "Double peace signs past midnight, effortlessly iconic." },
        { src: "assets/images/timeline/30-20261111.jpg", date: "Nov 11, 2026", chapter: "nov-26", caption: "Wrapped up close under deep blue November lights." },
        { src: "assets/images/timeline/31-20261113.jpg", date: "Nov 13, 2026", chapter: "nov-26", caption: "Right beside you—still my favorite spot in the entire universe." },
        { src: "assets/images/timeline/32-20261114.jpg", date: "Nov 14, 2026", chapter: "nov-26", caption: "All dressed up together, beaming before the lights began." },
        { src: "assets/images/timeline/33-20261114.jpg", date: "Nov 14, 2026", chapter: "nov-26", caption: "On the rooftop doorway—seconds away from sparklers and lanterns." },
        { src: "assets/images/timeline/34-20261114.jpg", date: "Nov 14, 2026", chapter: "nov-26", caption: "Two sparklers at twilight—and somehow your eyes shone brighter." },
        { src: "assets/images/timeline/35-20261114.jpg", date: "Nov 14, 2026", chapter: "nov-26", caption: "Lighting a sky lantern together—the exact inspiration for tonight's 23rd sky." },
        { src: "assets/images/timeline/36-always.jpg", date: "Always Us", chapter: "nov-26", caption: "Vintage camcorder filter, timeless feeling—us in every single year ahead." }
    ],

    // 5 Constellations (23 Stars total)
    constellations: [
        {
            id: "seed-of-22",
            roman: "I",
            name: "The Seed of 22",
            subtitle: "Where our story first caught starlight",
            color: "#ff8fab",
            centerYaw: -0.62,
            centerPitch: 0.04
        },
        {
            id: "us-unfiltered",
            roman: "II",
            name: "Us, Unfiltered",
            subtitle: "Inside jokes, quirks & our soundtrack",
            color: "#ffd6a5",
            centerYaw: 0.56,
            centerPitch: 0.06
        },
        {
            id: "moments-in-gold",
            roman: "III",
            name: "365 Days",
            subtitle: "36 real frames from 22 → 23",
            color: "#a8dadc",
            centerYaw: 1.72,
            centerPitch: 0.09
        },
        {
            id: "wishes-lanterns",
            roman: "IV",
            name: "23 Wishes",
            subtitle: "Sky lanterns & reasons you are my universe",
            color: "#cdb4db",
            centerYaw: -1.72,
            centerPitch: 0.12
        },
        {
            id: "crown-23",
            roman: "V",
            name: "The 23rd Crown",
            subtitle: "Your letter, 23 candles & gift clues",
            color: "#ffe08a",
            centerYaw: 0.0,
            centerPitch: 0.42
        }
    ],

    // All 23 Stars (8 Signature Interactive Stars + 15 Whisper Stars)
    stars: [
        // --- CONSTELLATION I: The Seed of 22 (5 Stars) ---
        {
            id: 1,
            constellationId: "seed-of-22",
            type: "signature",
            kind: "polaroid",
            title: "Under Fairy Lights",
            tag: "Signature Memory • 01",
            yaw: -0.78,
            pitch: 0.14,
            dist: 440,
            image: "assets/images/puzzle.jpg",
            dateLabel: "October 25, 2025",
            caption: "A starry night, warm fairy lights, and a moment I'd replay a thousand times.",
            note: "Last year this photo sat scrambled in 9 puzzle tiles. Tonight, brush your finger across the fireflies to bring every fairy light back into focus."
        },
        {
            id: 2,
            constellationId: "seed-of-22",
            type: "whisper",
            title: "Tollygunge → Tiger Cafe",
            tag: "First Meeting • Mar 17, 2025",
            yaw: -0.64,
            pitch: -0.05,
            dist: 480,
            whisper: "March 17, 2025 — From Tollygunge to Royal Bengal Tiger Cafe, one hello that quietly rewrote every single day after it."
        },
        {
            id: 3,
            constellationId: "seed-of-22",
            type: "whisper",
            title: "Iced Americano",
            tag: "First Sip",
            yaw: -0.50,
            pitch: 0.08,
            dist: 470,
            whisper: "Still my go-to cafe order. Still tastes twice as good when you steal a sip and make a face."
        },
        {
            id: 4,
            constellationId: "seed-of-22",
            type: "whisper",
            title: "Sealdah Station",
            tag: "First Hold",
            yaw: -0.45,
            pitch: -0.14,
            dist: 500,
            whisper: "From Sealdah Station to our midnight platforms this November—holding your hand still stops all the noise."
        },
        {
            id: 5,
            constellationId: "seed-of-22",
            type: "signature",
            kind: "archive22",
            title: "The Heart Tree of 22",
            tag: "Chapter XXII Tribute",
            yaw: -0.72,
            pitch: -0.18,
            dist: 455,
            headline: "Remember Your 22nd Birthday?",
            body: "A year ago, you tapped a tiny floating heart and watched 800 pink petals bloom in the dark. Those petals rose into tonight's sky—and kept these moments from last year's birthday glowing.",
            quoteFrom22: "“Hey Pritha ❤️ Happy Birthday 🎂 May God Bless u ✨ And give u happiness. I Love you ♾️”",
            throwbackPhotos: [
                {
                    src: "assets/images/timeline/01-20251222.jpg",
                    date: "Dec 22, 2025",
                    caption: "Your 22nd birthday smile—the exact moment last year's chapter began."
                },
                {
                    src: "assets/images/timeline/02-20251222.jpg",
                    date: "Dec 22, 2025",
                    caption: "Balloons, cake, and the warmest room celebrating your 22nd."
                },
                {
                    src: "assets/images/timeline/03-20251222.jpg",
                    date: "Dec 22, 2025",
                    caption: "Surrounded by family and love on day one of year 22."
                }
            ]
        },

        // --- CONSTELLATION II: Us, Unfiltered (5 Stars) ---
        {
            id: 6,
            constellationId: "us-unfiltered",
            type: "signature",
            kind: "quiz",
            title: "The 23rd Gatekeeper",
            tag: "Playful Rematch",
            yaw: 0.42,
            pitch: 0.14,
            dist: 445,
            intro: "No scary lock here—just 3 quick callbacks to prove you still know us inside out.",
            questions: [
                {
                    prompt: "What is STILL my absolute favorite food in the entire world?",
                    answers: ["pritha", "you", "me"],
                    hint: "Starts with P and turns 23 tonight.",
                    successNote: "Always and forever the right answer."
                },
                {
                    prompt: "What was the very first movie we watched together?",
                    answers: ["jolly llb 3", "jolly llb3", "jolly llb"],
                    hint: "Courtroom comedy with a '3' at the end.",
                    successNote: "Best movie date, hands down."
                },
                {
                    prompt: "Where did we first hold hands?",
                    answers: ["sealdah", "sealdah station"],
                    hint: "A very bustling train station.",
                    successNote: "Still feels like yesterday."
                }
            ]
        },
        {
            id: 7,
            constellationId: "us-unfiltered",
            type: "whisper",
            title: "Size 12 & Grey",
            tag: "Little Truths",
            yaw: 0.54,
            pitch: -0.06,
            dist: 485,
            whisper: "Size 12 shoes, grey shirts, Manchester United, France, and a secret banker daydream—all hopelessly in love with you."
        },
        {
            id: 8,
            constellationId: "us-unfiltered",
            type: "whisper",
            title: "Sunflowers & Sarees",
            tag: "Early 2026",
            yaw: 0.68,
            pitch: 0.02,
            dist: 475,
            whisper: "From your magenta saree in January to holding sunflowers in the car in February—my camera roll never stood a chance."
        },
        {
            id: 9,
            constellationId: "us-unfiltered",
            type: "whisper",
            title: "Your Candid Laugh",
            tag: "Favorite Sound",
            yaw: 0.48,
            pitch: -0.17,
            dist: 495,
            whisper: "Your eyes crinkle half a second before you even finish laughing—like that October cane-chair moment."
        },
        {
            id: 10,
            constellationId: "us-unfiltered",
            type: "signature",
            kind: "vinyl",
            title: "The Soundtrack of Us",
            tag: "Signature Track • 10",
            yaw: 0.72,
            pitch: 0.19,
            dist: 440,
            trackTitle: "Our Night Sky Melody",
            albumNote: "Every star in this sky is listening to our music right now. Spin the vinyl or jump back into our full Spotify playlist anytime."
        },

        // --- CONSTELLATION III: 365 Days (5 Stars) ---
        {
            id: 11,
            constellationId: "moments-in-gold",
            type: "signature",
            kind: "timeline",
            title: "365 Days: 22 → 23",
            tag: "36-Photo Cinema Reel • 11",
            yaw: 1.56,
            pitch: 0.16,
            dist: 445
        },
        {
            id: 12,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "1st Meet Anniversary",
            tag: "Mar 17, 2025 → Mar 17, 2026",
            yaw: 1.68,
            pitch: -0.02,
            dist: 480,
            whisper: "Exactly one year after our first hello, standing together under midnight bougainvillea—and two days later wrapped in mirror hugs."
        },
        {
            id: 13,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "Pujo Lights & Drives",
            tag: "October 2026",
            yaw: 1.84,
            pitch: 0.12,
            dist: 470,
            whisper: "Pujo pandals, Maa Durga murals, late-night drives, and you under that tunnel of pink and blue fairy lights."
        },
        {
            id: 14,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "Yellow Flowers",
            tag: "Oct 24, 2026",
            yaw: 1.90,
            pitch: -0.10,
            dist: 495,
            whisper: "Little yellow flowers tucked behind your ears in golden light—still one of the softest memories of the year."
        },
        {
            id: 15,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "Sparklers at Twilight",
            tag: "Nov 14, 2026",
            yaw: 1.58,
            pitch: -0.16,
            dist: 485,
            whisper: "Two sparklers glowing in your hands at twilight—and somehow your smile shone warmer than both."
        },

        // --- CONSTELLATION IV: 23 Wishes & Sky Lanterns (5 Stars) ---
        {
            id: 16,
            constellationId: "wishes-lanterns",
            type: "signature",
            kind: "reasons",
            title: "23 Reasons & Sky Lanterns",
            tag: "Wish Vault • 16",
            yaw: -1.58,
            pitch: 0.18,
            dist: 445,
            featuredImage: "assets/images/timeline/35-20261114.jpg",
            featuredCaption: "Remember releasing this lantern on Nov 14? Tonight, the whole sky holds yours.",
            intro: "Tap through 23 truths about why you're magic—and release glowing lanterns into our night sky.",
            reasons: [
                "The way your smile makes every rough day dissolve in seconds.",
                "How our first meeting on March 17, 2025 at Tollygunge felt effortless from minute one.",
                "How you turned an iced americano into my favorite ritual.",
                "The safety I felt holding your hand at Sealdah Station.",
                "August 26, 2025 — the day I proposed to you, and my heart stopped waiting.",
                "Your warmth under the fairy lights that night.",
                "The way you glowed in that magenta saree in golden morning light.",
                "How smart, resilient, and quietly unstoppable you are.",
                "Even when you're stubborn—especially when you're cute about it.",
                "Walking through Pujo lights together, completely in our own world.",
                "Your terrible-wonderful teasing about my favorite food.",
                "Little yellow flowers tucked behind your ears on an October afternoon.",
                "How you bring color into ordinary Tuesdays.",
                "Watching sparklers catch in your eyes at twilight.",
                "Every candid, unposed laugh that sneaks up on us.",
                "How even silence with you feels full and comfortable.",
                "Your kindness that never asks for applause.",
                "Releasing a glowing sky lantern with you under November stars.",
                "How one hug from you resets my entire nervous system.",
                "Double peace signs past midnight on a quiet station platform.",
                "How you make me want to build impossible starry skies just to see you smile.",
                "Every frame in our 365 days—and every memory still waiting ahead.",
                "Simply because you are Pritha—and nobody else comes close."
            ]
        },
        {
            id: 17,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "August 26, 2025",
            tag: "The Day I Proposed",
            yaw: -1.72,
            pitch: 0.02,
            dist: 480,
            whisper: "August 26, 2025 — The day I proposed to you. My biggest wish in life turned real the moment we became ours."
        },
        {
            id: 18,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "Wish #13",
            tag: "Birthday Wish",
            yaw: -1.86,
            pitch: 0.14,
            dist: 475,
            whisper: "May every dream you've quietly carried in your pocket finally find its open sky this year."
        },
        {
            id: 19,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "Wish #19",
            tag: "Birthday Wish",
            yaw: -1.88,
            pitch: -0.09,
            dist: 495,
            whisper: "May you always know—without a shadow of doubt—how deeply, fiercely loved you are."
        },
        {
            id: 20,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "Wish #23",
            tag: "Birthday Wish",
            yaw: -1.60,
            pitch: -0.15,
            dist: 485,
            whisper: "Here's to 23: brighter adventures, calmer hearts, and releasing even more sky lanterns together."
        },

        // --- CONSTELLATION V: The 23rd Crown — Finale Ceremony (3 Stars) ---
        {
            id: 21,
            constellationId: "crown-23",
            type: "signature",
            kind: "letter",
            title: "The Wax-Sealed Letter",
            tag: "Crown Star • 21",
            yaw: -0.24,
            pitch: 0.42,
            dist: 425
        },
        {
            id: 22,
            constellationId: "crown-23",
            type: "signature",
            kind: "cake",
            title: "23 Candles & Your Wish",
            tag: "Crown Star • 22",
            yaw: 0.0,
            pitch: 0.54,
            dist: 410
        },
        {
            id: 23,
            constellationId: "crown-23",
            type: "signature",
            kind: "finale",
            title: "Letter & Gift Box Clues",
            tag: "The Crown Star • 23",
            yaw: 0.24,
            pitch: 0.42,
            dist: 425
        }
    ],

    // Heartfelt Birthday Letter (Star 21)
    letter: {
        salutation: "My dearest Pritha,",
        paragraphs: [
            "Happy 23rd Birthday, my love.",
            "A year ago, I built a small falling heart balloon that grew into a tree because I wanted to see your smile. Twelve months later—after 365 days of sarees, sunflowers, station lights, Pujo nights, sparklers, and sky lanterns—a single tree didn't feel big enough anymore. I wanted to give you an entire sky.",
            "Every star in these five constellations holds a real piece of us: March 17, 2025 at Tollygunge, August 26, 2025 when I proposed to you, holding hands at Sealdah Station, every frame from 22 up to this November, and your name itself written across the heavens.",
            "Thank you for being my favorite adventure, my calmest safe place, and (still) my favorite food. As you step into 23, I hope you always see yourself the way I see you—rare, radiant, and endlessly loved.",
            "No matter how many years we turn, I'll always be right here, building stars for you."
        ],
        closing: "Forever & always yours,",
        signature: "Soumil ❤️"
    },

    // Finale Video, Gift Clues & Wish Bottle (Star 23)
    finale: {
        headline: "Happy 23rd Birthday, Pritha!",
        subheadline: "Every star aligned for you tonight.",

        // Option A: Drop your recorded short video file into assets/video/surprise.mp4 and set:
        // videoSrc: "assets/video/surprise.mp4",
        videoSrc: null,
        // Option B: Or paste an unlisted YouTube embed URL: "https://www.youtube.com/embed/YOUR_VIDEO_ID"
        videoEmbedUrl: null,

        // Real-world clues behind the Stardust Scratch Veil for your Letter + Gift Box!
        clues: [
            {
                icon: "✉️",
                title: "Clue 01 • The Handwritten Letter",
                hint: "Before you even look for the box, look for the folded words I wrote by hand—sealed and waiting close to your heart."
            },
            {
                icon: "🎁",
                title: "Clue 02 • The Gift Box",
                hint: "A wrapped birthday box is waiting for you right after the letter—tucked safely until midnight turned 23. Ask me for the final spot if your eyes haven't caught it yet!"
            }
        ],

        // Optional: add your WhatsApp number with country code (e.g. "9198XXXXXXXX")
        // so "Send My Wish to Soumil" opens a direct chat with you! Leave "" for contact chooser.
        wishWhatsappNumber: "",

        keepsakeDedication: "To Pritha on her 23rd Birthday — May every constellation bring you joy."
    }
};
