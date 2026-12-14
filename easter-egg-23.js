/**
 * Seamless Chapter 22 -> Chapter 23 Easter Egg Bridge
 * - Adds a subtle twinkling "23" star in the sky of the 22nd Birthday site
 * - Adds a secret "P.S. Look Up" celestial card on the Level 5 finale
 * - Plays a stardust warp animation and carries over exact music playback timestamp
 */
(function () {
    // Optional: set an explicit deployed URL if hosting Pritha-23 on a custom domain,
    // e.g. "https://soumil-konar.github.io/Pritha-23/". Leave null for smart auto-detection.
    const CUSTOM_23_URL = null;

    function getTarget23Url() {
        const audio = document.getElementById("bg-music");
        let t = 0;
        if (audio && !isNaN(audio.currentTime)) {
            t = Math.floor(audio.currentTime);
            localStorage.setItem("birthday_song_time", String(audio.currentTime));
            localStorage.setItem("birthday_song_playing", "true");
        }
        const qs = "?from=22&t=" + t;

        if (CUSTOM_23_URL) {
            return CUSTOM_23_URL.replace(/\/+$/, "") + "/" + qs;
        }
        const base = location.pathname.replace(/\/(?:[^/]+\.html)?$/, "");
        return base + "/23/index.html" + qs;
    }

    function injectStyles() {
        if (document.getElementById("easter-egg-23-style")) return;
        const style = document.createElement("style");
        style.id = "easter-egg-23-style";
        style.textContent = `
            .ee23-star-btn {
                position: fixed;
                top: 16px;
                right: 16px;
                z-index: 950;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 7px 13px;
                border-radius: 999px;
                border: 1px solid rgba(255, 217, 160, 0.42);
                background: rgba(12, 9, 28, 0.62);
                backdrop-filter: blur(10px);
                color: #ffd9a0;
                font-family: 'Segoe UI', system-ui, sans-serif;
                font-size: 12px;
                font-weight: 600;
                letter-spacing: 0.08em;
                cursor: pointer;
                box-shadow: 0 0 18px rgba(255, 217, 160, 0.22);
                animation: ee23Pulse 3.2s ease-in-out infinite;
                transition: transform 0.25s ease, box-shadow 0.25s ease;
            }
            .ee23-star-btn:hover {
                transform: scale(1.07);
                box-shadow: 0 0 26px rgba(255, 143, 171, 0.48);
            }
            @keyframes ee23Pulse {
                0%, 100% { opacity: 0.82; }
                50% { opacity: 1; box-shadow: 0 0 24px rgba(255, 217, 160, 0.45); }
            }
            .ee23-modal {
                position: fixed;
                inset: 0;
                z-index: 990;
                background: rgba(4, 3, 14, 0.78);
                backdrop-filter: blur(8px);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.35s ease;
            }
            .ee23-modal.is-open {
                opacity: 1;
                pointer-events: all;
            }
            .ee23-card {
                width: min(410px, 100%);
                background: linear-gradient(155deg, #130e2b 0%, #1d1233 100%);
                border: 1px solid rgba(255, 217, 160, 0.35);
                border-radius: 22px;
                padding: 26px 22px;
                text-align: center;
                color: #fff;
                font-family: 'Segoe UI', system-ui, sans-serif;
                box-shadow: 0 22px 60px rgba(0, 0, 0, 0.65);
            }
            .ee23-card h3 {
                margin: 8px 0 10px;
                font-size: 1.45rem;
                color: #ffd9a0;
            }
            .ee23-card p {
                font-size: 0.94rem;
                line-height: 1.55;
                color: rgba(242, 236, 255, 0.85);
                margin-bottom: 18px;
            }
            .ee23-actions {
                display: flex;
                gap: 10px;
                justify-content: center;
                flex-wrap: wrap;
            }
            .ee23-go-btn {
                padding: 11px 24px;
                border-radius: 999px;
                border: none;
                background: linear-gradient(135deg, #ff8fab, #ffd9a0);
                color: #1f0e22;
                font-weight: 700;
                cursor: pointer;
                font-size: 0.92rem;
            }
            .ee23-stay-btn {
                padding: 10px 18px;
                border-radius: 999px;
                border: 1px solid rgba(255,255,255,0.22);
                background: rgba(255,255,255,0.08);
                color: #fff;
                cursor: pointer;
                font-size: 0.88rem;
            }
            .ee23-warp-overlay {
                position: fixed;
                inset: 0;
                z-index: 1000;
                background: radial-gradient(circle at center, #251340 0%, #04030c 80%);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                color: #ffd9a0;
                font-family: Georgia, serif;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.65s ease;
            }
            .ee23-warp-overlay.is-active {
                opacity: 1;
                pointer-events: all;
            }
        `;
        document.head.appendChild(style);
    }

    function launchWarp() {
        const target = getTarget23Url();
        let warp = document.getElementById("ee23-warp-overlay");
        if (!warp) {
            warp = document.createElement("div");
            warp.id = "ee23-warp-overlay";
            warp.className = "ee23-warp-overlay";
            warp.innerHTML = `
                <div style="font-size:2.4rem; margin-bottom:10px;">✦ 23 ✦</div>
                <div style="font-size:1.1rem; letter-spacing:0.12em; opacity:0.9;">
                    Carrying the petals of 22 into your 23rd sky...
                </div>
            `;
            document.body.appendChild(warp);
        }
        requestAnimationFrame(() => warp.classList.add("is-active"));
        setTimeout(() => {
            window.location.href = target;
        }, 780);
    }

    function openPortalModal(customHeadline, customBody) {
        let modal = document.getElementById("ee23-modal");
        if (!modal) {
            modal = document.createElement("div");
            modal.id = "ee23-modal";
            modal.className = "ee23-modal";
            modal.innerHTML = `
                <div class="ee23-card">
                    <div style="font-size:11px; letter-spacing:0.2em; text-transform:uppercase; color:#ff8fab;">
                        Secret Star Discovered
                    </div>
                    <h3 id="ee23-modal-h3"></h3>
                    <p id="ee23-modal-p"></p>
                    <div class="ee23-actions">
                        <button type="button" class="ee23-stay-btn" id="ee23-stay">Stay in 22</button>
                        <button type="button" class="ee23-go-btn" id="ee23-go">Step Into 23 ✨</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.querySelector("#ee23-stay").addEventListener("click", () => modal.classList.remove("is-open"));
            modal.querySelector("#ee23-go").addEventListener("click", launchWarp);
            modal.addEventListener("click", (e) => {
                if (e.target === modal) modal.classList.remove("is-open");
            });
        }
        modal.querySelector("#ee23-modal-h3").textContent = customHeadline || "One Year Later...";
        modal.querySelector("#ee23-modal-p").textContent = customBody ||
            "Remember the pink heart tree from your 22nd birthday? Its petals kept drifting upward—into 23 constellations waiting for you.";
        modal.classList.add("is-open");
    }

    function runTreeTo23Transition() {
        const audio = document.getElementById("bg-music");
        if (audio && !isNaN(audio.currentTime)) {
            localStorage.setItem("birthday_song_time", String(audio.currentTime));
            localStorage.setItem("birthday_song_playing", "true");
        }

        let epilogue = document.getElementById("ee23-epilogue");
        if (!epilogue) {
            epilogue = document.createElement("div");
            epilogue.id = "ee23-epilogue";
            epilogue.className = "ee23-warp-overlay";
            epilogue.style.padding = "24px";
            epilogue.style.textAlign = "center";
            epilogue.innerHTML = `
                <div style="font-size:0.78rem; letter-spacing:0.22em; text-transform:uppercase; color:#ff8fab; margin-bottom:10px;">
                    One Year Later
                </div>
                <div style="font-size:clamp(1.6rem, 6vw, 2.3rem); line-height:1.25; color:#ffd9a0; max-width:380px; margin-bottom:14px;">
                    The petals from 22 kept rising into the stars...
                </div>
                <div style="font-size:0.95rem; color:rgba(255,240,248,0.8); margin-bottom:22px;">
                    Welcome to your 23rd sky ✨
                </div>
                <button type="button" class="ee23-go-btn" id="ee23-epilogue-btn">
                    Enter Year 23 ✨
                </button>
            `;
            document.body.appendChild(epilogue);
            epilogue.querySelector("#ee23-epilogue-btn").addEventListener("click", function () {
                window.location.href = getTarget23Url();
            });
        }
        requestAnimationFrame(() => epilogue.classList.add("is-active"));
        setTimeout(() => {
            window.location.href = getTarget23Url();
        }, 2600);
    }

    document.addEventListener("DOMContentLoaded", function () {
        injectStyles();

        const params = new URLSearchParams(window.location.search);
        const stay22 = params.get("stay22") === "1";
        const path = window.location.pathname;
        const isInner22Page = /(?:landing|level\d)\.html$/i.test(path);

        // Keep index.html spoiler-free unless explicitly revisiting Chapter 22 with ?stay22=1
        if (!isInner22Page && !stay22) return;

        // Subtle twinkling star button in the top-right sky on inner Chapter 22 pages
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ee23-star-btn";
        btn.title = "A secret star from Year 23";
        btn.innerHTML = `✦ <span>23</span>`;
        btn.addEventListener("click", function () {
            window.__ee23PortalOpened = true;
            openPortalModal(
                "Look Up at the 23rd Star ✨",
                "That tiny star wasn't here on your 22nd birthday—it grew from the petals of last year's tree. Ready to step into Chapter 23?"
            );
        });
        document.body.appendChild(btn);
    });

    let prefetched = false;
    function prefetchChapter23() {
        if (prefetched) return;
        prefetched = true;
        const base = location.pathname.replace(/\/(?:[^/]+\.html)?$/, "");
        const assets = [
            base + "/23/index.html",
            base + "/23/config.js",
            base + "/23/css/styles.css",
            base + "/23/js/app.js",
            base + "/23/js/sky3d.js",
            base + "/23/js/audio.js",
            base + "/23/assets/images/puzzle.jpg",
            base + "/23/assets/images/timeline/01-20251222.jpg",
            base + "/23/assets/images/timeline/02-20251222.jpg",
            base + "/23/assets/images/timeline/03-20251222.jpg"
        ];
        assets.forEach(function (href) {
            const link = document.createElement("link");
            link.rel = "prefetch";
            link.href = href;
            document.head.appendChild(link);
        });
    }

    window.EasterEgg23 = {
        openPortal: openPortalModal,
        launchWarp: launchWarp,
        runTreeTo23Transition: runTreeTo23Transition,
        prefetchChapter23: prefetchChapter23
    };
})();
