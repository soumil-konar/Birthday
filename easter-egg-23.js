/**
 * Seamless Chapter 22 -> Chapter 23 Bridge
 * Editorial nocturnal styling matching Chapter 23 (zero neon/emoji clutter).
 */
(function () {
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
                padding: 6px 12px;
                border-radius: 2px;
                border: 1px solid rgba(223, 185, 122, 0.42);
                background: rgba(6, 7, 12, 0.78);
                color: #dfb97a;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 11px;
                letter-spacing: 0.14em;
                text-transform: uppercase;
                cursor: pointer;
                transition: background 0.2s ease, color 0.2s ease;
            }
            .ee23-star-btn:hover {
                background: #dfb97a;
                color: #06070c;
            }
            .ee23-modal {
                position: fixed;
                inset: 0;
                z-index: 990;
                background: rgba(5, 6, 11, 0.84);
                backdrop-filter: blur(6px);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.3s ease;
            }
            .ee23-modal.is-open {
                opacity: 1;
                pointer-events: all;
            }
            .ee23-card {
                width: min(400px, 100%);
                background: #0a0c13;
                border: 1px solid rgba(242, 237, 228, 0.16);
                border-radius: 3px;
                padding: 28px 24px;
                text-align: center;
                color: #f2ede4;
                font-family: Georgia, 'Times New Roman', serif;
            }
            .ee23-card h3 {
                margin: 10px 0;
                font-size: 1.6rem;
                font-weight: 500;
                color: #f2ede4;
            }
            .ee23-card p {
                font-family: system-ui, -apple-system, sans-serif;
                font-size: 0.9rem;
                line-height: 1.6;
                color: rgba(242, 237, 228, 0.7);
                margin-bottom: 20px;
            }
            .ee23-actions {
                display: flex;
                gap: 10px;
                justify-content: center;
                flex-wrap: wrap;
            }
            .ee23-go-btn {
                padding: 10px 22px;
                border-radius: 2px;
                border: 1px solid #dfb97a;
                background: rgba(223, 185, 122, 0.14);
                color: #f2ede4;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 0.75rem;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                cursor: pointer;
            }
            .ee23-go-btn:hover {
                background: #dfb97a;
                color: #06070c;
            }
            .ee23-stay-btn {
                padding: 10px 18px;
                border-radius: 2px;
                border: 1px solid rgba(242, 237, 228, 0.2);
                background: transparent;
                color: rgba(242, 237, 228, 0.72);
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 0.75rem;
                letter-spacing: 0.1em;
                text-transform: uppercase;
                cursor: pointer;
            }
            .ee23-warp-overlay {
                position: fixed;
                inset: 0;
                z-index: 1000;
                background: #06070c;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                color: #f2ede4;
                font-family: Georgia, serif;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.75s ease;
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
                <div style="font-family: ui-monospace, monospace; font-size:0.75rem; letter-spacing:0.22em; color:#dfb97a; margin-bottom:10px;">
                    CHAPTER XXIII
                </div>
                <div style="font-size:1.35rem; font-style:italic; opacity:0.9;">
                    One year later...
                </div>
            `;
            document.body.appendChild(warp);
        }
        requestAnimationFrame(() => warp.classList.add("is-active"));
        setTimeout(() => {
            window.location.href = target;
        }, 720);
    }

    function openPortalModal(customHeadline, customBody) {
        let modal = document.getElementById("ee23-modal");
        if (!modal) {
            modal = document.createElement("div");
            modal.id = "ee23-modal";
            modal.className = "ee23-modal";
            modal.innerHTML = `
                <div class="ee23-card">
                    <div style="font-family: ui-monospace, monospace; font-size:10px; letter-spacing:0.2em; text-transform:uppercase; color:#dfb97a;">
                        CHAPTER XXIII
                    </div>
                    <h3 id="ee23-modal-h3"></h3>
                    <p id="ee23-modal-p"></p>
                    <div class="ee23-actions">
                        <button type="button" class="ee23-stay-btn" id="ee23-stay">Stay in XXII</button>
                        <button type="button" class="ee23-go-btn" id="ee23-go">Enter XXIII →</button>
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
        modal.querySelector("#ee23-modal-h3").textContent = customHeadline || "One Year Later";
        modal.querySelector("#ee23-modal-p").textContent = customBody ||
            "The tree from twenty-two grew into twenty-three stars waiting for you.";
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
                <div style="font-family: ui-monospace, monospace; font-size:0.7rem; letter-spacing:0.22em; text-transform:uppercase; color:#dfb97a; margin-bottom:12px;">
                    22 · XII · XXVI
                </div>
                <div style="font-size:clamp(1.6rem, 6vw, 2.3rem); line-height:1.25; color:#f2ede4; max-width:360px; margin-bottom:12px;">
                    One year later, the petals sit among the stars.
                </div>
                <div style="font-family: system-ui, sans-serif; font-size:0.86rem; color:rgba(242,237,228,0.62); margin-bottom:24px;">
                    Opening Chapter XXIII
                </div>
                <button type="button" class="ee23-go-btn" id="ee23-epilogue-btn">
                    Enter →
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
        }, 2500);
    }

    document.addEventListener("DOMContentLoaded", function () {
        injectStyles();

        const params = new URLSearchParams(window.location.search);
        const stay22 = params.get("stay22") === "1";
        const path = window.location.pathname;
        const isInner22Page = /(?:landing|level\d)\.html$/i.test(path);

        if (!isInner22Page && !stay22) return;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ee23-star-btn";
        btn.title = "Chapter XXIII";
        btn.textContent = "XXIII";
        btn.addEventListener("click", function () {
            window.__ee23PortalOpened = true;
            openPortalModal(
                "Chapter XXIII",
                "Step ahead into your twenty-third sky."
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
