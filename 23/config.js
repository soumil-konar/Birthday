/**
 * ============================================================================
 *  PRITHA · XXIII — CONFIGURATION & PERSONAL ARCHIVE
 * ============================================================================
 *  Tip: Open with ?preview=1 to inspect all 23 stars ahead of Dec 22 midnight.
 */

window.PRITHA_23_CONFIG = {
    recipientName: "Pritha",
    age: 23,
    senderName: "Soumil",

    // Dec 22, 2026 Midnight IST (set false for local/open testing; flip to true for midnight lock)
    birthdayISO: "2026-12-22T00:00:00+05:30",
    countdownEnabled: false,
    sneakPeekEnabled: true,
    sneakPeekStarIds: [1, 2, 5, 10, 17],

    // Relationship milestones
    relationshipStartISO: "2025-03-17T00:00:00+05:30",
    proposalDateISO: "2025-08-26T00:00:00+05:30",

    archive22Url: null,

    // Music & optional recorded voice note
    musicSrc: "../music/background.mp3",
    // Drop voice-note.mp3 into 23/assets/music/ and set:
    // voiceNoteSrc: "assets/music/voice-note.mp3",
    voiceNoteSrc: null,

    spotifyPlaylistUrl: "https://open.spotify.com/playlist/7o3QGZATeMwZd0m22Lfito?si=abb9b2c680e2499b",
    spotifyTitle: "The Soundtrack of Us",
    spotifySubtitle: "Carried from twenty-two into twenty-three",

    prologue: {
        eyebrow: "22 · XII · XXVI — KOLKATA",
        title: "Pritha, Twenty-Three",
        subtitleFrom22: "Last year a single heart grew a tree. Tonight its petals sit in your 23rd sky.",
        subtitleDefault: "Twenty-three stars arranged from your past year.",
        cta: "Enter",
        soundNote: "Sound recommended"
    },

    timelineChapters: [
        { id: "dec-25", short: "Dec 25", title: "December 2025" },
        { id: "jan-feb-26", short: "Jan–Feb", title: "Jan – Feb 2026" },
        { id: "mar-jun-26", short: "Mar–Jun", title: "Mar – Jun 2026" },
        { id: "oct-26", short: "Oct", title: "October 2026" },
        { id: "nov-26", short: "Nov", title: "November 2026" }
    ],

    timelinePhotos: [
        { src: "assets/images/timeline/01-20251222.jpg", date: "22 Dec 2025", chapter: "dec-25", caption: "Your 22nd birthday." },
        { src: "assets/images/timeline/02-20251222.jpg", date: "22 Dec 2025", chapter: "dec-25", caption: "Cake, balloons, and the living room on your 22nd." },
        { src: "assets/images/timeline/03-20251222.jpg", date: "22 Dec 2025", chapter: "dec-25", caption: "Everyone gathered around on day one of 22." },
        { src: "assets/images/timeline/04-20251224.jpg", date: "24 Dec 2025", chapter: "dec-25", caption: "Marigolds and morning calm, two days after." },
        { src: "assets/images/timeline/05-20251231.jpg", date: "31 Dec 2025", chapter: "dec-25", caption: "Last evening of 2025." },

        { src: "assets/images/timeline/06-20260123.jpg", date: "23 Jan 2026", chapter: "jan-feb-26", caption: "Morning light through the window, pink saree." },
        { src: "assets/images/timeline/07-20260123.jpg", date: "23 Jan 2026", chapter: "jan-feb-26", caption: "Saraswati Puja afternoon." },
        { src: "assets/images/timeline/08-20260225.jpg", date: "25 Feb 2026", chapter: "jan-feb-26", caption: "Sunflowers in the backseat." },
        { src: "assets/images/timeline/09-20260226.jpg", date: "26 Feb 2026", chapter: "jan-feb-26", caption: "A quiet frame from February." },
        { src: "assets/images/timeline/10-20260227.jpg", date: "27 Feb 2026", chapter: "jan-feb-26", caption: "Looking back on the evening platform." },
        { src: "assets/images/timeline/11-20260227.jpg", date: "27 Feb 2026", chapter: "jan-feb-26", caption: "Waiting beside the train." },

        { src: "assets/images/timeline/12-20260303.jpg", date: "03 Mar 2026", chapter: "mar-jun-26", caption: "Holi colors at home." },
        { src: "assets/images/timeline/13-20260317.jpg", date: "17 Mar 2026", chapter: "mar-jun-26", caption: "One year since we first met, under bougainvillea." },
        { src: "assets/images/timeline/14-20260319.jpg", date: "19 Mar 2026", chapter: "mar-jun-26", caption: "Quiet afternoon indoors." },
        { src: "assets/images/timeline/15-20260319.jpg", date: "19 Mar 2026", chapter: "mar-jun-26", caption: "Nowhere else we needed to be." },
        { src: "assets/images/timeline/16-20260322.jpg", date: "22 Mar 2026", chapter: "mar-jun-26", caption: "March smiles." },
        { src: "assets/images/timeline/17-20260526.jpg", date: "26 May 2026", chapter: "mar-jun-26", caption: "Warm May evening." },
        { src: "assets/images/timeline/18-20260622.jpg", date: "22 Jun 2026", chapter: "mar-jun-26", caption: "Halfway between 22 and 23." },

        { src: "assets/images/timeline/19-20261016.jpg", date: "16 Oct 2026", chapter: "oct-26", caption: "First Pujo evening out together." },
        { src: "assets/images/timeline/20-20261016.jpg", date: "16 Oct 2026", chapter: "oct-26", caption: "Festival lights down the lane." },
        { src: "assets/images/timeline/21-20261016.jpg", date: "16 Oct 2026", chapter: "oct-26", caption: "Pandal hopping, side by side." },
        { src: "assets/images/timeline/22-20261016.jpg", date: "16 Oct 2026", chapter: "oct-26", caption: "In front of the Maa Durga mural." },
        { src: "assets/images/timeline/23-20261018.jpg", date: "18 Oct 2026", chapter: "oct-26", caption: "Late car ride through city lights." },
        { src: "assets/images/timeline/24-20261019.jpg", date: "19 Oct 2026", chapter: "oct-26", caption: "Under a street canopy of lights." },
        { src: "assets/images/timeline/25-20261024.jpg", date: "24 Oct 2026", chapter: "oct-26", caption: "Yellow flowers tucked behind your ears." },
        { src: "assets/images/timeline/26-20261026.jpg", date: "26 Oct 2026", chapter: "oct-26", caption: "Unposed laughter on a quiet afternoon." },

        { src: "assets/images/timeline/27-20261111.jpg", date: "11 Nov 2026", chapter: "nov-26", caption: "Mid-crowd candid expression." },
        { src: "assets/images/timeline/28-20261111.jpg", date: "11 Nov 2026", chapter: "nov-26", caption: "Late-night station red glow." },
        { src: "assets/images/timeline/29-20261111.jpg", date: "11 Nov 2026", chapter: "nov-26", caption: "Peace signs past midnight." },
        { src: "assets/images/timeline/30-20261111.jpg", date: "11 Nov 2026", chapter: "nov-26", caption: "Close under November lights." },
        { src: "assets/images/timeline/31-20261113.jpg", date: "13 Nov 2026", chapter: "nov-26", caption: "Another afternoon together." },
        { src: "assets/images/timeline/32-20261114.jpg", date: "14 Nov 2026", chapter: "nov-26", caption: "Dressed up before the evening began." },
        { src: "assets/images/timeline/33-20261114.jpg", date: "14 Nov 2026", chapter: "nov-26", caption: "On the rooftop doorway." },
        { src: "assets/images/timeline/34-20261114.jpg", date: "14 Nov 2026", chapter: "nov-26", caption: "Sparklers at dusk." },
        { src: "assets/images/timeline/35-20261114.jpg", date: "14 Nov 2026", chapter: "nov-26", caption: "Releasing the sky lantern." },
        { src: "assets/images/timeline/36-always.jpg", date: "Always", chapter: "nov-26", caption: "Vintage filter, same us." }
    ],

    constellations: [
        { id: "seed-of-22", roman: "I", name: "Origins", color: "#d48b94", centerYaw: -0.62, centerPitch: 0.04 },
        { id: "us-unfiltered", roman: "II", name: "Details", color: "#dfb97a", centerYaw: 0.56, centerPitch: 0.06 },
        { id: "moments-in-gold", roman: "III", name: "365 Days", color: "#b8bfd0", centerYaw: 1.72, centerPitch: 0.09 },
        { id: "wishes-lanterns", roman: "IV", name: "23 Notes", color: "#e8dfd1", centerYaw: -1.72, centerPitch: 0.12 },
        { id: "crown-23", roman: "V", name: "XXIII", color: "#dfb97a", centerYaw: 0.0, centerPitch: 0.42 }
    ],

    stars: [
        {
            id: 1,
            constellationId: "seed-of-22",
            type: "signature",
            kind: "polaroid",
            title: "Fairy Lights",
            tag: "PLATE 01 · 25 OCT 2025",
            yaw: -0.78,
            pitch: 0.14,
            dist: 440,
            image: "assets/images/puzzle.jpg",
            dateLabel: "25 October 2025",
            caption: "Under the fairy lights.",
            note: "Last year this sat scrambled in nine tiles. Brush across the frame to bring it into focus."
        },
        {
            id: 2,
            constellationId: "seed-of-22",
            type: "whisper",
            title: "Tollygunge",
            tag: "17 MARCH 2025",
            yaw: -0.64,
            pitch: -0.05,
            dist: 480,
            whisper: "Tollygunge to Royal Bengal Tiger Cafe. The first afternoon."
        },
        {
            id: 3,
            constellationId: "seed-of-22",
            type: "whisper",
            title: "Iced Americano",
            tag: "FIRST ORDER",
            yaw: -0.50,
            pitch: 0.08,
            dist: 470,
            whisper: "What I ordered the very first day we sat down at a cafe."
        },
        {
            id: 4,
            constellationId: "seed-of-22",
            type: "whisper",
            title: "Sealdah",
            tag: "FIRST HOLD",
            yaw: -0.45,
            pitch: -0.14,
            dist: 500,
            whisper: "Sealdah platform. The first time you held my hand in the middle of the crowd."
        },
        {
            id: 5,
            constellationId: "seed-of-22",
            type: "signature",
            kind: "archive22",
            title: "Chapter XXII",
            tag: "PLATE 05 · 22 DEC 2025",
            yaw: -0.72,
            pitch: -0.18,
            dist: 455,
            headline: "Last Year",
            body: "A year ago you tapped a red heart and watched a white tree grow 800 pink leaves. Here are three frames from that day.",
            quoteFrom22: "“Hey Pritha, Happy Birthday. May God bless you and give you happiness. I love you.”",
            throwbackPhotos: [
                { src: "assets/images/timeline/01-20251222.jpg", date: "22 Dec 2025", caption: "Your 22nd birthday." },
                { src: "assets/images/timeline/02-20251222.jpg", date: "22 Dec 2025", caption: "Cake and balloons in the living room." },
                { src: "assets/images/timeline/03-20251222.jpg", date: "22 Dec 2025", caption: "Family photo from last December." }
            ]
        },
        {
            id: 6,
            constellationId: "us-unfiltered",
            type: "signature",
            kind: "quiz",
            title: "Three Questions",
            tag: "PLATE 06 · CALLBACK",
            yaw: 0.42,
            pitch: 0.14,
            dist: 445,
            intro: "Three quick callbacks from last year's quiz.",
            questions: [
                {
                    prompt: "My favorite food, according to last year?",
                    answers: ["pritha", "you", "me"],
                    hint: "Turns twenty-three on Dec 22.",
                    successNote: "Still true."
                },
                {
                    prompt: "The first movie we watched together?",
                    answers: ["jolly llb 3", "jolly llb3", "jolly llb"],
                    hint: "Ends with 3.",
                    successNote: "Correct."
                },
                {
                    prompt: "Where did we first hold hands?",
                    answers: ["sealdah", "sealdah station"],
                    hint: "A train station.",
                    successNote: "Right."
                }
            ]
        },
        {
            id: 7,
            constellationId: "us-unfiltered",
            type: "whisper",
            title: "Size 12 & Grey",
            tag: "TRIVIA",
            yaw: 0.54,
            pitch: -0.06,
            dist: 485,
            whisper: "Size 12, grey, Manchester United, France, and the alternate banker plan."
        },
        {
            id: 8,
            constellationId: "us-unfiltered",
            type: "whisper",
            title: "Sunflowers",
            tag: "JANUARY & FEBRUARY",
            yaw: 0.68,
            pitch: 0.02,
            dist: 475,
            whisper: "The pink saree in January morning sun, and sunflowers in the car in February."
        },
        {
            id: 9,
            constellationId: "us-unfiltered",
            type: "whisper",
            title: "October Laugh",
            tag: "26 OCT 2026",
            yaw: 0.48,
            pitch: -0.17,
            dist: 495,
            whisper: "The candid laugh from that afternoon in the cane chairs."
        },
        {
            id: 10,
            constellationId: "us-unfiltered",
            type: "signature",
            kind: "vinyl",
            title: "Soundtrack",
            tag: "PLATE 10 · AUDIO",
            yaw: 0.72,
            pitch: 0.19,
            dist: 440,
            trackTitle: "The Soundtrack of Us",
            albumNote: "The playlist from your 22nd, still playing underneath tonight."
        },
        {
            id: 11,
            constellationId: "moments-in-gold",
            type: "signature",
            kind: "timeline",
            title: "365 Days",
            tag: "PLATE 11 · 36 FRAMES",
            yaw: 1.56,
            pitch: 0.16,
            dist: 445
        },
        {
            id: 12,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "17 March",
            tag: "ANNIVERSARY",
            yaw: 1.68,
            pitch: -0.02,
            dist: 480,
            whisper: "One year to the day since Tollygunge — March 17, 2025 to March 17, 2026."
        },
        {
            id: 13,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "Pujo Nights",
            tag: "OCTOBER 2026",
            yaw: 1.84,
            pitch: 0.12,
            dist: 470,
            whisper: "Four nights of pandals, car rides, and string lights across the street."
        },
        {
            id: 14,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "Yellow Flowers",
            tag: "24 OCT 2026",
            yaw: 1.90,
            pitch: -0.10,
            dist: 495,
            whisper: "Tiny yellow flowers tucked behind both ears."
        },
        {
            id: 15,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "Sparklers",
            tag: "14 NOV 2026",
            yaw: 1.58,
            pitch: -0.16,
            dist: 485,
            whisper: "Two sparklers at twilight right before lighting the lantern."
        },
        {
            id: 16,
            constellationId: "wishes-lanterns",
            type: "signature",
            kind: "reasons",
            title: "Twenty-Three Notes",
            tag: "PLATE 16 · ARCHIVE",
            yaw: -1.58,
            pitch: 0.18,
            dist: 445,
            featuredImage: "assets/images/timeline/35-20261114.jpg",
            featuredCaption: "14 Nov 2026 — lighting the paper lantern on the terrace.",
            intro: "Twenty-three short things I wanted written down for this year.",
            reasons: [
                "How easy the very first day felt on March 17, 2025.",
                "Sitting across from you with an iced americano.",
                "Holding hands at Sealdah while everything rushed past.",
                "August 26, 2025 — the day I finally asked you.",
                "Your smile holding sunflowers in the car.",
                "The pink saree in January morning sunlight.",
                "How you look out for everyone you care about without mentioning it.",
                "Walking under Pujo lights when the streets stayed loud past midnight.",
                "The yellow flowers tucked behind your ears in October.",
                "Your laugh in the cane chairs when nobody was posing.",
                "Even when you pretend to be annoyed for two minutes.",
                "How five minutes on a call changes the whole evening.",
                "Your face at Jolly LLB 3 when I was barely watching the screen.",
                "Double peace signs on a station platform at midnight.",
                "Holding sparklers in both hands at twilight.",
                "Releasing that paper sky lantern in November.",
                "Your stubbornness when you set your mind on something.",
                "How calm things feel whenever we are simply sitting quietly.",
                "Every photo from this whole year stacked side by side.",
                "How much kinder you make me want to be.",
                "Watching you step from 22 into 23.",
                "All the ordinary afternoons still waiting for us.",
                "Simply that it is you."
            ]
        },
        {
            id: 17,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "26 August 2025",
            tag: "PROPOSAL",
            yaw: -1.72,
            pitch: 0.02,
            dist: 480,
            whisper: "August 26, 2025 — the day I proposed to you."
        },
        {
            id: 18,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "Mornings",
            tag: "FOR YEAR 23",
            yaw: -1.86,
            pitch: 0.14,
            dist: 475,
            whisper: "For slower mornings, warm coffee, and unhurried days this year."
        },
        {
            id: 19,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "Your Plans",
            tag: "FOR YEAR 23",
            yaw: -1.88,
            pitch: -0.09,
            dist: 495,
            whisper: "For everything you have quietly worked toward finding its moment at 23."
        },
        {
            id: 20,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "More Nights",
            tag: "FOR YEAR 23",
            yaw: -1.60,
            pitch: -0.15,
            dist: 485,
            whisper: "Here is to more drives, good food, and sky lanterns at 23."
        },
        {
            id: 21,
            constellationId: "crown-23",
            type: "signature",
            kind: "letter",
            title: "The Letter",
            tag: "PLATE 21 · STATIONERY",
            yaw: -0.24,
            pitch: 0.42,
            dist: 425
        },
        {
            id: 22,
            constellationId: "crown-23",
            type: "signature",
            kind: "cake",
            title: "Twenty-Three Flames",
            tag: "PLATE 22 · WISH",
            yaw: 0.0,
            pitch: 0.54,
            dist: 410
        },
        {
            id: 23,
            constellationId: "crown-23",
            type: "signature",
            kind: "finale",
            title: "Clues & Keepsake",
            tag: "PLATE 23 · FINAL",
            yaw: 0.24,
            pitch: 0.42,
            dist: 425
        }
    ],

    letter: {
        salutation: "Pritha,",
        paragraphs: [
            "Happy 23rd birthday.",
            "Last December, I made a small page with a falling heart and a white tree because I wanted to send you something from far away. A year later—after March 17, August 26, Pujo nights, train platforms, sparklers, and releasing a sky lantern in November—I wanted to put all of it in one quiet place.",
            "Every star up here marks a piece of that year: where we started at Tollygunge, iced americanos, Sealdah Station, your 22nd birthday photos, and thirty-six frames from the months since.",
            "Thank you for how steady, warm, and real you are with me. I hope twenty-three brings you calm mornings, good luck in everything you chase, and more nights where we do not have to check the clock.",
            "I love you."
        ],
        closing: "Always,",
        signature: "Soumil"
    },

    finale: {
        headline: "Happy 23rd, Pritha",
        subheadline: "December 22, 2026",

        // Drop surprise.mp4 into 23/assets/video/ and set:
        // videoSrc: "assets/video/surprise.mp4",
        videoSrc: null,
        videoEmbedUrl: null,

        clues: [
            {
                icon: "01",
                title: "The Handwritten Letter",
                hint: "First, find the folded paper letter I wrote by hand—look where we keep things safe before reaching for the box."
            },
            {
                icon: "02",
                title: "The Gift Box",
                hint: "Your wrapped box is waiting right after the letter. Ask me for the exact hint if you haven't spotted it yet."
            }
        ],

        wishWhatsappNumber: "",
        keepsakeDedication: "For Pritha on her 23rd birthday."
    }
};
