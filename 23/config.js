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
    spotifySubtitle: "Carried from your 22nd right into 23",

    prologue: {
        eyebrow: "For Pritha · December 22",
        title: "23 Stars for You",
        subtitleFrom22: "Last year, a falling heart grew a white tree. Tonight, its petals rise into your 23rd sky.",
        subtitleDefault: "Twenty-three memories and wishes gathered just for you.",
        cta: "Open Your Sky ♥",
        soundNote: "Turn your sound on"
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
        { id: "seed-of-22", roman: "I", name: "Where We Started", color: "#f2a7b8", centerYaw: -0.62, centerPitch: 0.04 },
        { id: "us-unfiltered", roman: "II", name: "Little Things", color: "#f5cf95", centerYaw: 0.56, centerPitch: 0.06 },
        { id: "moments-in-gold", roman: "III", name: "Our 365 Days", color: "#f0c4a8", centerYaw: 1.72, centerPitch: 0.09 },
        { id: "wishes-lanterns", roman: "IV", name: "23 Reasons", color: "#f4e7ea", centerYaw: -1.72, centerPitch: 0.12 },
        { id: "crown-23", roman: "V", name: "For Your 23rd", color: "#f5cf95", centerYaw: 0.0, centerPitch: 0.42 }
    ],

    stars: [
        {
            id: 1,
            constellationId: "seed-of-22",
            type: "signature",
            kind: "polaroid",
            title: "Fairy Lights",
            tag: "25 October 2025",
            yaw: -0.78,
            pitch: 0.14,
            dist: 440,
            image: "assets/images/puzzle.jpg",
            dateLabel: "25 October 2025",
            caption: "Under the fairy lights, with you.",
            note: "Last year this sat scrambled in nine puzzle tiles. Brush across it gently to bring us back into focus."
        },
        {
            id: 2,
            constellationId: "seed-of-22",
            type: "whisper",
            title: "Tollygunge",
            tag: "17 March 2025",
            yaw: -0.64,
            pitch: -0.05,
            dist: 480,
            whisper: "Tollygunge to Royal Bengal Tiger Cafe — the first afternoon my life quietly changed."
        },
        {
            id: 3,
            constellationId: "seed-of-22",
            type: "whisper",
            title: "Iced Americano",
            tag: "Our First Table",
            yaw: -0.50,
            pitch: 0.08,
            dist: 470,
            whisper: "What I ordered the very first day we sat across from each other."
        },
        {
            id: 4,
            constellationId: "seed-of-22",
            type: "whisper",
            title: "Sealdah",
            tag: "First Hand Held",
            yaw: -0.45,
            pitch: -0.14,
            dist: 500,
            whisper: "Sealdah platform — the first time you reached out and held my hand right in the middle of the crowd."
        },
        {
            id: 5,
            constellationId: "seed-of-22",
            type: "signature",
            kind: "archive22",
            title: "Your 22nd Tree",
            tag: "22 December 2025",
            yaw: -0.72,
            pitch: -0.18,
            dist: 455,
            headline: "Where This Began",
            body: "A year ago you tapped a little red heart and watched 800 pink blossoms grow. Here are three moments from your 22nd birthday last December.",
            quoteFrom22: "“Hey Pritha, Happy Birthday. May God bless you and give you happiness. I love you.”",
            throwbackPhotos: [
                { src: "assets/images/timeline/01-20251222.jpg", date: "22 Dec 2025", caption: "Your 22nd birthday." },
                { src: "assets/images/timeline/02-20251222.jpg", date: "22 Dec 2025", caption: "Cake and balloons in the living room." },
                { src: "assets/images/timeline/03-20251222.jpg", date: "22 Dec 2025", caption: "Everyone gathered around last December." }
            ]
        },
        {
            id: 6,
            constellationId: "us-unfiltered",
            type: "signature",
            kind: "quiz",
            title: "Remember Last Year?",
            tag: "Just Us Two",
            yaw: 0.42,
            pitch: 0.14,
            dist: 445,
            intro: "Three little callbacks from last year's quiz — let's see if you still remember.",
            questions: [
                {
                    prompt: "My favorite food, according to last year?",
                    answers: ["pritha", "you", "me"],
                    hint: "Turns twenty-three on Dec 22 ♥",
                    successNote: "Still my favorite answer."
                },
                {
                    prompt: "The first movie we watched together?",
                    answers: ["jolly llb 3", "jolly llb3", "jolly llb"],
                    hint: "Ends with 3.",
                    successNote: "And I barely watched the screen."
                },
                {
                    prompt: "Where did we first hold hands?",
                    answers: ["sealdah", "sealdah station"],
                    hint: "A train station.",
                    successNote: "Haven't wanted to let go since."
                }
            ]
        },
        {
            id: 7,
            constellationId: "us-unfiltered",
            type: "whisper",
            title: "Size 12 & Grey",
            tag: "Your Favorites",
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
            tag: "Jan & Feb 2026",
            yaw: 0.68,
            pitch: 0.02,
            dist: 475,
            whisper: "You in that pink saree in January morning sunlight, and holding sunflowers in the car in February."
        },
        {
            id: 9,
            constellationId: "us-unfiltered",
            type: "whisper",
            title: "October Laugh",
            tag: "26 October 2026",
            yaw: 0.48,
            pitch: -0.17,
            dist: 495,
            whisper: "My favorite unposed laugh from that quiet afternoon in the cane chairs."
        },
        {
            id: 10,
            constellationId: "us-unfiltered",
            type: "signature",
            kind: "vinyl",
            title: "Our Song",
            tag: "Press Play",
            yaw: 0.72,
            pitch: 0.19,
            dist: 440,
            trackTitle: "The Soundtrack of Us",
            albumNote: "The playlist from your 22nd, still playing softly underneath tonight."
        },
        {
            id: 11,
            constellationId: "moments-in-gold",
            type: "signature",
            kind: "timeline",
            title: "Our 365 Days",
            tag: "36 Photos",
            yaw: 1.56,
            pitch: 0.16,
            dist: 445
        },
        {
            id: 12,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "17 March",
            tag: "First Meeting Anniversary",
            yaw: 1.68,
            pitch: -0.02,
            dist: 480,
            whisper: "One whole year since Tollygunge — March 17, 2025 to March 17, 2026."
        },
        {
            id: 13,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "Pujo Nights",
            tag: "October 2026",
            yaw: 1.84,
            pitch: 0.12,
            dist: 470,
            whisper: "Four evenings of pandals, car rides, and string lights glowing down every street."
        },
        {
            id: 14,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "Yellow Flowers",
            tag: "24 October 2026",
            yaw: 1.90,
            pitch: -0.10,
            dist: 495,
            whisper: "Tiny yellow flowers tucked behind both ears — you didn't know how cute you looked."
        },
        {
            id: 15,
            constellationId: "moments-in-gold",
            type: "whisper",
            title: "Sparklers",
            tag: "14 November 2026",
            yaw: 1.58,
            pitch: -0.16,
            dist: 485,
            whisper: "Two sparklers at twilight right before we sent the sky lantern up."
        },
        {
            id: 16,
            constellationId: "wishes-lanterns",
            type: "signature",
            kind: "reasons",
            title: "23 Reasons",
            tag: "For Your 23rd",
            yaw: -1.58,
            pitch: 0.18,
            dist: 445,
            featuredImage: "assets/images/timeline/35-20261114.jpg",
            featuredCaption: "14 Nov 2026 — lighting our sky lantern together.",
            intro: "Twenty-three little things I love about you, written down so you can open them anytime.",
            reasons: [
                "How easy the very first day felt on March 17, 2025.",
                "Sitting across from you with an iced americano.",
                "Holding hands at Sealdah while everything rushed past.",
                "August 26, 2025 — the day I finally asked you to be mine.",
                "Your smile holding sunflowers in the backseat.",
                "You in that pink saree in January morning sunlight.",
                "How you quietly look out for everyone you love.",
                "Walking under Pujo lights when the streets stayed awake past midnight.",
                "Those yellow flowers tucked behind your ears in October.",
                "Your laugh in the cane chairs when nobody was posing.",
                "Even when you pretend to be annoyed for two minutes.",
                "How five minutes on a call changes my whole evening.",
                "Your face at Jolly LLB 3 when I was barely watching the screen.",
                "Double peace signs on a station platform at midnight.",
                "Holding sparklers in both hands at twilight.",
                "Sending that sky lantern into the night together.",
                "Your stubbornness whenever you set your heart on something.",
                "How peaceful everything feels when we just sit quietly.",
                "Every single photo from this year stacked side by side.",
                "How much warmer and kinder you make my life.",
                "Watching you step from 22 into 23.",
                "All the ordinary afternoons still waiting for us.",
                "Simply that it's you, Pritha."
            ]
        },
        {
            id: 17,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "26 August 2025",
            tag: "The Proposal",
            yaw: -1.72,
            pitch: 0.02,
            dist: 480,
            whisper: "August 26, 2025 — the day I proposed to you, and my favorite memory in this whole sky."
        },
        {
            id: 18,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "Gentle Mornings",
            tag: "Wish for 23",
            yaw: -1.86,
            pitch: 0.14,
            dist: 475,
            whisper: "For slower mornings, warm coffee, and gentle days all through 23."
        },
        {
            id: 19,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "Your Dreams",
            tag: "Wish for 23",
            yaw: -1.88,
            pitch: -0.09,
            dist: 495,
            whisper: "For everything you have quietly worked toward blooming at 23."
        },
        {
            id: 20,
            constellationId: "wishes-lanterns",
            type: "whisper",
            title: "More Evenings",
            tag: "Wish for 23",
            yaw: -1.60,
            pitch: -0.15,
            dist: 485,
            whisper: "Here is to more drives, good food, and lanterns together at 23."
        },
        {
            id: 21,
            constellationId: "crown-23",
            type: "signature",
            kind: "letter",
            title: "My Letter to You",
            tag: "Sealed with Love",
            yaw: -0.24,
            pitch: 0.42,
            dist: 425
        },
        {
            id: 22,
            constellationId: "crown-23",
            type: "signature",
            kind: "cake",
            title: "Make a Wish",
            tag: "23 Candles",
            yaw: 0.0,
            pitch: 0.54,
            dist: 410
        },
        {
            id: 23,
            constellationId: "crown-23",
            type: "signature",
            kind: "finale",
            title: "Your Surprises",
            tag: "Finale & Clues",
            yaw: 0.24,
            pitch: 0.42,
            dist: 425
        }
    ],

    letter: {
        salutation: "My dearest Pritha,",
        paragraphs: [
            "Happy 23rd birthday, love.",
            "Last December, I made a little page with a falling red heart and a blooming white tree because I wanted to give you something special for your 22nd. One whole year later — after March 17, August 26, Pujo evenings, train platforms, sparklers, and sending our sky lantern up in November — I wanted to gather all of us into one sky for you.",
            "Every glowing star up here holds a piece of this year: where we first started at Tollygunge, iced americanos, Sealdah station, your 22nd birthday photos, and thirty-six frames of us since then.",
            "Thank you for making every ordinary day feel warm just by being in it. I hope twenty-three brings you calm mornings, everything your heart is chasing, and a hundred more nights where we lose track of time together.",
            "I love you more than this page can fit."
        ],
        closing: "Forever yours,",
        signature: "Soumil ♥"
    },

    finale: {
        headline: "Happy 23rd, Pritha ♥",
        subheadline: "December 22, 2026",

        // Drop surprise.mp4 into 23/assets/video/ and set:
        // videoSrc: "assets/video/surprise.mp4",
        videoSrc: null,
        videoEmbedUrl: null,

        clues: [
            {
                icon: "01",
                title: "First, The Handwritten Letter",
                hint: "Find the folded paper letter I wrote for you by hand — open that first before reaching for the gift box."
            },
            {
                icon: "02",
                title: "Then, Your Gift Box",
                hint: "Your wrapped box is waiting right after the letter. Ask me for the secret hiding spot if you haven't found it yet ♥"
            }
        ],

        wishWhatsappNumber: "",
        keepsakeDedication: "Made with all my love for Pritha on her 23rd birthday ♥"
    }
};
