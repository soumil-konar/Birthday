/**
 * Seamless Chapter 22 -> Chapter 23 Bridge
 * Warm twilight & rose-gold aesthetic connecting your 22nd heart tree to 23.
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
                padding: 8px 15px;
                border-radius: 999px;
                border: 1px solid rgba(242, 167, 184, 0.45);
                background: rgba(15, 22, 42, 0.82);
                backdrop-filter: blur(8px);
                color: #f5cf95;
                font-family: system-ui, -apple-system, sans-serif;
                font-size: 12px;
                font-weight: 600;
                letter-spacing: 0.04em;
                cursor: pointer;
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
                transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
            }
            .ee23-star-btn:hover {
                transform: translateY(-1px);
                background: linear-gradient(135deg, #f5cf95, #f2a7b8);
                color: #12182b;
            }
            .ee23-modal {
                position: fixed;
                inset: 0;
                z-index: 990;
                background: rgba(9, 14, 30, 0.8);
                backdrop-filter: blur(8px);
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
                width: min(410px, 100%);
                background: rgba(17, 25, 48, 0.95);
                border: 1px solid rgba(242, 167, 184, 0.28);
                border-radius: 20px;
                padding: 30px 24px;
                text-align: center;
                color: #fff8f2;
                font-family: Georgia, 'Times New Roman', serif;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
            }
            .ee23-card h3 {
                margin: 10px 0;
                font-size: 1.65rem;
                font-weight: 600;
                color: #fff8f2;
            }
            .ee23-card p {
                font-family: system-ui, -apple-system, sans-serif;
                font-size: 0.94rem;
                line-height: 1.62;
                color: rgba(255, 245, 238, 0.8);
                margin-bottom: 22px;
            }
            .ee23-actions {
                display: flex;
                gap: 10px;
                justify-content: center;
                flex-wrap: wrap;
            }
            .ee23-go-btn {
                padding: 11px 22px;
                border-radius: 999px;
                border: none;
                background: linear-gradient(135deg, #f5cf95, #f2a7b8);
                color: #12182b;
                font-family: system-ui, -apple-system, sans-serif;
                font-size: 0.86rem;
                font-weight: 600;
                cursor: pointer;
                box-shadow: 0 8px 24px rgba(242, 167, 184, 0.28);
                transition: transform 0.2s ease, filter 0.2s ease;
            }
            .ee23-go-btn:hover {
                transform: translateY(-1px);
                filter: brightness(1.05);
            }
            .ee23-stay-btn {
                padding: 10px 18px;
                border-radius: 999px;
                border: 1px solid rgba(255, 245, 238, 0.22);
                background: rgba(255, 255, 255, 0.05);
                color: rgba(255, 245, 238, 0.85);
                font-family: system-ui, -apple-system, sans-serif;
                font-size: 0.84rem;
                cursor: pointer;
            }
            .ee23-warp-overlay {
                position: fixed;
                inset: 0;
                z-index: 1000;
                background: radial-gradient(circle at center, #1e2944 0%, #0b1121 75%);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                color: #fff8f2;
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
                <div style="font-family: system-ui, sans-serif; font-size:0.78rem; letter-spacing:0.14em; color:#f2a7b8; margin-bottom:10px; font-weight:600;">
                    FOR PRITHA · 23
                </div>
                <div style="font-size:1.45rem; font-style:italic; color:#fff8f2;">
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
                    <div style="font-family: system-ui, sans-serif; font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:#f2a7b8; font-weight:600;">
                        One Year Later ♥
                    </div>
                    <h3 id="ee23-modal-h3"></h3>
                    <p id="ee23-modal-p"></p>
                    <div class="ee23-actions">
                        <button type="button" class="ee23-stay-btn" id="ee23-stay">Stay at 22nd</button>
                        <button type="button" class="ee23-go-btn" id="ee23-go">Open Your 23rd Sky ♥</button>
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
            "The blossoms from twenty-two drifted up into a sky waiting for you ♥";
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
                <div style="font-family: system-ui, sans-serif; font-size:0.78rem; letter-spacing:0.14em; text-transform:uppercase; color:#f2a7b8; margin-bottom:12px; font-weight:600;">
                    December 22 · One Year Later
                </div>
                <div style="font-size:clamp(1.6rem, 6vw, 2.3rem); line-height:1.28; color:#fff8f2; max-width:360px; margin-bottom:12px;">
                    Last year’s pink blossoms just floated up into your 23rd sky.
                </div>
                <div style="font-family: system-ui, sans-serif; font-size:0.9rem; color:rgba(255,245,238,0.75); margin-bottom:24px;">
                    Waiting for you tonight ♥
                </div>
                <button type="button" class="ee23-go-btn" id="ee23-epilogue-btn">
                    Open Your 23rd Sky ♥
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
        btn.title = "Open Your 23rd Birthday Sky";
        btn.textContent = "23rd Sky ♥";
        btn.addEventListener("click", function () {
            window.__ee23PortalOpened = true;
            openPortalModal(
                "One Year Later",
                "Step ahead into the 23rd birthday sky I made for you ♥"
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
            base + "/23/assets/images/sky_background.webp",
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
