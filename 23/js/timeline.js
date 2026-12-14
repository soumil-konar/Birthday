/**
 * 365 Days Chronological Timeline & Cinema Reel (36 Photos)
 * - Auto-playing Ken Burns crossfade reel with swipe & tap controls
 * - Grouped 5-season chronological grid to jump directly to any moment
 */

export function renderTimelineExperience({
    mount,
    chapters,
    photos,
    audio,
    haptics,
    initialIndex = 0
}) {
    let currentIndex = initialIndex;
    let isPlaying = true;
    let mode = "reel"; // "reel" | "grid"
    let activeChapter = "all";
    let timer = null;

    mount.innerHTML = "";

    const headerBar = document.createElement("div");
    headerBar.className = "tl-topbar";
    headerBar.innerHTML = `
        <div class="tl-mode-pills">
            <button type="button" class="tl-pill is-active" data-mode="reel">▶ Cinema Reel</button>
            <button type="button" class="tl-pill" data-mode="grid">☷ All 36 Photos</button>
        </div>
        <div class="tl-counter" id="tl-counter">01 / ${photos.length}</div>
    `;
    mount.appendChild(headerBar);

    const stage = document.createElement("div");
    stage.className = "tl-stage";
    mount.appendChild(stage);

    function stopAutoPlay() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    function startAutoPlay() {
        stopAutoPlay();
        if (!isPlaying || mode !== "reel") return;
        timer = setInterval(() => {
            currentIndex = (currentIndex + 1) % photos.length;
            updateReelFrame();
        }, 3800);
    }

    function updateReelFrame() {
        const photo = photos[currentIndex];
        const ch = chapters.find(c => c.id === photo.chapter);
        const counter = headerBar.querySelector("#tl-counter");
        if (counter) {
            counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${photos.length}`;
        }

        const img = stage.querySelector("#tl-active-img");
        const chTag = stage.querySelector("#tl-ch-tag");
        const dateEl = stage.querySelector("#tl-date");
        const capEl = stage.querySelector("#tl-caption");
        const fill = stage.querySelector("#tl-progress-fill");

        if (!img) return;
        img.classList.remove("is-kenburns");
        void img.offsetWidth;
        img.src = photo.src;
        img.alt = photo.caption;
        img.classList.add("is-kenburns");

        chTag.textContent = ch ? ch.title : "Year 22 → 23";
        dateEl.textContent = photo.date;
        capEl.textContent = photo.caption;
        fill.style.width = `${(((currentIndex + 1) / photos.length) * 100).toFixed(1)}%`;

        // Preload upcoming slides for zero-flicker transitions
        [1, 2].forEach(offset => {
            const nextPhoto = photos[(currentIndex + offset) % photos.length];
            if (nextPhoto) {
                const pre = new Image();
                pre.src = nextPhoto.src;
            }
        });
    }

    function renderReelView() {
        mode = "reel";
        stage.innerHTML = `
            <div class="tl-reel-frame" id="tl-reel-frame">
                <div class="tl-media-box">
                    <img id="tl-active-img" src="${photos[currentIndex].src}" decoding="async" alt="" class="is-kenburns" />
                    <div class="tl-media-gradient"></div>
                    <div class="tl-overlay-meta">
                        <span class="tl-ch-tag" id="tl-ch-tag"></span>
                        <span class="tl-date" id="tl-date"></span>
                    </div>
                </div>
                <p class="tl-caption" id="tl-caption"></p>
                <div class="tl-progress-track">
                    <div class="tl-progress-fill" id="tl-progress-fill"></div>
                </div>
                <div class="tl-controls">
                    <button type="button" class="secondary-btn" id="tl-prev">← Prev</button>
                    <button type="button" class="primary-pill-btn tl-play-btn" id="tl-play-toggle">
                        ${isPlaying ? "⏸ Pause Reel" : "▶ Play Reel"}
                    </button>
                    <button type="button" class="secondary-btn" id="tl-next">Next →</button>
                </div>
            </div>
        `;
        updateReelFrame();
        startAutoPlay();

        const reelFrame = stage.querySelector("#tl-reel-frame");
        let touchStartX = 0;
        reelFrame.addEventListener("touchstart", e => {
            if (e.touches[0]) touchStartX = e.touches[0].clientX;
        }, { passive: true });
        reelFrame.addEventListener("touchend", e => {
            const t = e.changedTouches[0];
            if (!t) return;
            const dx = t.clientX - touchStartX;
            if (Math.abs(dx) > 42) {
                haptics?.tap();
                currentIndex = dx < 0
                    ? (currentIndex + 1) % photos.length
                    : (currentIndex - 1 + photos.length) % photos.length;
                updateReelFrame();
                startAutoPlay();
            }
        }, { passive: true });

        stage.querySelector("#tl-prev").addEventListener("click", () => {
            haptics?.tap();
            audio?.playWhisperSparkle();
            currentIndex = (currentIndex - 1 + photos.length) % photos.length;
            updateReelFrame();
            startAutoPlay();
        });

        stage.querySelector("#tl-next").addEventListener("click", () => {
            haptics?.tap();
            audio?.playWhisperSparkle();
            currentIndex = (currentIndex + 1) % photos.length;
            updateReelFrame();
            startAutoPlay();
        });

        const toggleBtn = stage.querySelector("#tl-play-toggle");
        toggleBtn.addEventListener("click", () => {
            haptics?.tap();
            isPlaying = !isPlaying;
            toggleBtn.textContent = isPlaying ? "⏸ Pause Reel" : "▶ Play Reel";
            if (isPlaying) startAutoPlay();
            else stopAutoPlay();
        });
    }

    function renderGridView() {
        mode = "grid";
        stopAutoPlay();
        const filtered = activeChapter === "all"
            ? photos
            : photos.filter(p => p.chapter === activeChapter);

        stage.innerHTML = `
            <div class="tl-chapter-filters">
                <button type="button" class="tl-filter ${activeChapter === "all" ? "is-active" : ""}" data-ch="all">All (36)</button>
                ${chapters.map(c => `
                    <button type="button" class="tl-filter ${activeChapter === c.id ? "is-active" : ""}" data-ch="${c.id}">
                        ${c.short}
                    </button>
                `).join("")}
            </div>
            <div class="tl-grid">
                ${filtered.map(p => {
                    const globalIdx = photos.indexOf(p);
                    return `
                        <button type="button" class="tl-thumb" data-idx="${globalIdx}">
                            <img src="${p.src}" loading="lazy" alt="${p.caption}">
                            <span class="tl-thumb-date">${p.date}</span>
                        </button>
                    `;
                }).join("")}
            </div>
        `;

        stage.querySelectorAll(".tl-filter").forEach(btn => {
            btn.addEventListener("click", () => {
                haptics?.tap();
                activeChapter = btn.dataset.ch;
                renderGridView();
            });
        });

        stage.querySelectorAll(".tl-thumb").forEach(btn => {
            btn.addEventListener("click", () => {
                haptics?.tap();
                audio?.playWhisperSparkle();
                currentIndex = Number(btn.dataset.idx) || 0;
                isPlaying = false;
                headerBar.querySelectorAll(".tl-pill").forEach(p => {
                    p.classList.toggle("is-active", p.dataset.mode === "reel");
                });
                renderReelView();
            });
        });
    }

    headerBar.querySelectorAll(".tl-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            haptics?.tap();
            headerBar.querySelectorAll(".tl-pill").forEach(p => p.classList.remove("is-active"));
            btn.classList.add("is-active");
            if (btn.dataset.mode === "reel") {
                renderReelView();
            } else {
                renderGridView();
            }
        });
    });

    renderReelView();

    return () => {
        stopAutoPlay();
    };
}
