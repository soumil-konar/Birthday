import { CelestialAudio } from "./audio.js";
import { Sky3DEngine } from "./sky3d.js";
import { attachTiltEffect, createFireflyReveal, renderMemoryArt } from "./polaroid.js";
import { BirthdayCakeCanvas } from "./cake.js";
import { generateKeepsakePoster } from "./keepsake.js";
import { renderTimelineExperience } from "./timeline.js";
import { haptics } from "./haptics.js";

const config = window.PRITHA_23_CONFIG;
const VISITED_STORAGE_KEY = "pritha_23_visited_stars";
const WISH_STORAGE_KEY = "pritha_23_saved_wish";

const state = {
    visited: new Set(JSON.parse(localStorage.getItem(VISITED_STORAGE_KEY) || "[]")),
    savedWish: localStorage.getItem(WISH_STORAGE_KEY) || "",
    ignited: false,
    isSneakPeek: false,
    sneakPeekIds: new Set(config.sneakPeekStarIds || [1, 2, 5, 10, 17]),
    lanternMode: false,
    activeConstellationId: config.constellations[0].id,
    activeModalStarId: null,
    activeCleanup: null,
    reasonIndex: 0,
    galleryIndex: 0,
    quizStep: 0
};

// DOM References
const el = {
    skyCanvas: document.getElementById("sky-canvas"),
    prologue: document.getElementById("prologue"),
    from22Badge: document.getElementById("from-22-badge"),
    prologueEyebrow: document.getElementById("prologue-eyebrow"),
    prologueTitle: document.getElementById("prologue-title"),
    prologueSubtitle: document.getElementById("prologue-subtitle"),
    countdownPanel: document.getElementById("countdown-panel"),
    cdDays: document.getElementById("cd-days"),
    cdHours: document.getElementById("cd-hours"),
    cdMins: document.getElementById("cd-mins"),
    cdSecs: document.getElementById("cd-secs"),
    igniteBtn: document.getElementById("ignite-btn"),
    igniteCta: document.getElementById("ignite-cta"),
    soundNote: document.getElementById("sound-note"),
    hudTop: document.getElementById("hud-top"),
    hudBottom: document.getElementById("hud-bottom"),
    progressText: document.getElementById("progress-text"),
    orbitPill: document.getElementById("orbit-pill"),
    timelineQuickBtn: document.getElementById("timeline-quick-btn"),
    lanternModeBtn: document.getElementById("lantern-mode-btn"),
    atlasBtn: document.getElementById("atlas-btn"),
    audioBtn: document.getElementById("audio-btn"),
    skyHint: document.getElementById("sky-hint"),
    whisperCard: document.getElementById("whisper-card"),
    whisperTag: document.getElementById("whisper-tag"),
    whisperTitle: document.getElementById("whisper-title"),
    whisperBody: document.getElementById("whisper-body"),
    whisperClose: document.getElementById("whisper-close"),
    whisperNext: document.getElementById("whisper-next"),
    constellationTabs: document.getElementById("constellation-tabs"),
    nextStarBtn: document.getElementById("next-star-btn"),
    crownShortcutBtn: document.getElementById("crown-shortcut-btn"),
    atlasDrawer: document.getElementById("atlas-drawer"),
    atlasClose: document.getElementById("atlas-close"),
    atlasList: document.getElementById("atlas-list"),
    atlasMilestones: document.getElementById("atlas-milestones"),
    archive22Link: document.getElementById("archive-22-link"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalClose: document.getElementById("modal-close"),
    modalTag: document.getElementById("modal-tag"),
    modalTitle: document.getElementById("modal-title"),
    modalBody: document.getElementById("modal-body"),
    modalFooter: document.getElementById("modal-footer")
};

const audio = new CelestialAudio(config.musicSrc);

const sky = new Sky3DEngine({
    canvas: el.skyCanvas,
    config,
    audio,
    onStarSelect: (star) => openStar(star),
    onStarHover: () => {},
    onSkyTap: () => {
        if (state.lanternMode) {
            haptics.lantern();
            audio.playLanternWhoosh();
        }
    }
});

sky.setVisited(state.visited);
sky.startLoop();

// ============================================================================
// PROLOGUE, COUNTDOWN & ARCHIVE 22 BRIDGE
// ============================================================================
function resolveArchive22Url() {
    if (config.archive22Url) return config.archive22Url;
    const t = Math.floor(audio.getCurrentTime());
    const qs = `?from=23&stay22=1&t=${t}`;
    if (/\/23(?:\/|$)/.test(location.pathname)) {
        return location.pathname.replace(/\/23(?:\/.*)?$/, "") + `/index.html${qs}`;
    }
    if (location.hostname.endsWith("github.io")) {
        return `/Birthday/index.html${qs}`;
    }
    return `Birthday/index.html${qs}`;
}

function initPrologue() {
    const params = new URLSearchParams(window.location.search);
    const from22 = params.get("from") === "22";
    const forceLock = params.get("lock") === "1";
    const forcePreview = params.get("preview") === "1";

    el.prologueEyebrow.textContent = config.prologue.eyebrow;
    el.prologueTitle.textContent = config.prologue.title;
    el.prologueSubtitle.textContent = from22
        ? config.prologue.subtitleFrom22
        : config.prologue.subtitleDefault;
    el.igniteCta.textContent = `${config.prologue.cta} ✨`;
    el.soundNote.textContent = config.prologue.soundNote;

    if (from22) {
        el.from22Badge.classList.remove("hidden");
    }

    const targetMs = new Date(config.birthdayISO).getTime();
    const shouldLock = !forcePreview && (config.countdownEnabled || forceLock) && (Date.now() < targetMs || forceLock);

    const updateCountdownNumbers = () => {
        const diff = Math.max(0, targetMs - Date.now());
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        el.cdDays.textContent = String(d).padStart(2, "0");
        el.cdHours.textContent = String(h).padStart(2, "0");
        el.cdMins.textContent = String(m).padStart(2, "0");
        el.cdSecs.textContent = String(s).padStart(2, "0");
        return { diff, d, h, m, s };
    };

    if (shouldLock) {
        el.countdownPanel.classList.remove("hidden");
        const cdCaption = el.countdownPanel.querySelector(".countdown-caption");
        updateCountdownNumbers();

        if (config.sneakPeekEnabled) {
            state.isSneakPeek = true;
            sky.setSneakPeek(true, [...state.sneakPeekIds]);
            if (cdCaption) cdCaption.textContent = "Full 23rd Sky aligns in";
            el.prologueSubtitle.textContent = "December 22 is just days away. Tonight, 5 preview stars, your 22nd birthday photos & wish lanterns are already awake for you.";
            el.igniteCta.textContent = "Open Tonight's Sneak Peek ✨";
            el.crownShortcutBtn.textContent = "⏳ Dec 22";
        } else {
            el.igniteBtn.disabled = true;
            el.igniteCta.disabled = true;
            el.igniteCta.textContent = "Unlocks at Midnight ✨";
        }

        const timer = setInterval(() => {
            const { diff } = updateCountdownNumbers();
            if (diff <= 0 && !forceLock) {
                clearInterval(timer);
                state.isSneakPeek = false;
                sky.setSneakPeek(false, []);
                el.countdownPanel.classList.add("hidden");
                el.igniteBtn.disabled = false;
                el.igniteCta.disabled = false;
                el.igniteCta.textContent = `${config.prologue.cta} ✨`;
                el.crownShortcutBtn.textContent = "🎂 Finale";
                updateProgressUI();
                updateOrbitCounter();
                if (state.ignited) {
                    sky.launchFireworksBurst(7);
                    audio.playIgniteChord();
                }
            }
        }, 1000);
    }

    const ignite = () => {
        if (state.ignited || el.igniteBtn.disabled) return;
        state.ignited = true;
        haptics.ignite();
        audio.start();
        audio.playIgniteChord();
        sky.ignite();
        el.prologue.classList.add("is-leaving");
        setTimeout(() => el.prologue.classList.add("hidden"), 900);
        el.hudTop.classList.remove("hidden");
        el.hudBottom.classList.remove("hidden");
        el.skyHint.textContent = state.isSneakPeek
            ? "Sneak Peek Mode • Tap glowing stars or send a wish lantern 🏮"
            : "Drag to gaze across the sky • Tap any glowing star";
        el.skyHint.classList.remove("hidden");
        setTimeout(() => {
            el.skyHint.style.opacity = "0";
            setTimeout(() => el.skyHint.classList.add("hidden"), 650);
        }, 6500);
        updateOrbitCounter();
        updateProgressUI();

        // Warm up Sneak Peek photos quietly in the background
        const warmUrls = [
            "assets/images/puzzle.jpg",
            "assets/images/timeline/01-20251222.jpg",
            "assets/images/timeline/02-20251222.jpg",
            "assets/images/timeline/03-20251222.jpg"
        ];
        const runWarmup = () => warmUrls.forEach(src => { const img = new Image(); img.src = src; });
        if ("requestIdleCallback" in window) {
            requestIdleCallback(runWarmup, { timeout: 1500 });
        } else {
            setTimeout(runWarmup, 400);
        }
    };

    el.igniteBtn.addEventListener("click", ignite);
    el.igniteCta.addEventListener("click", ignite);
}

// ============================================================================
// HUD, PROGRESS, CONSTELLATION DOCK & ATLAS
// ============================================================================
function updateOrbitCounter() {
    const meetMs = config.relationshipStartISO ? new Date(config.relationshipStartISO).getTime() : NaN;
    const propMs = config.proposalDateISO ? new Date(config.proposalDateISO).getTime() : NaN;

    const refresh = () => {
        const now = Date.now();
        const meetDays = Number.isFinite(meetMs) && now > meetMs ? Math.floor((now - meetMs) / 86400000) : null;
        const propDays = Number.isFinite(propMs) && now > propMs ? Math.floor((now - propMs) / 86400000) : null;

        if (meetDays !== null && propDays !== null) {
            el.orbitPill.textContent = state.isSneakPeek
                ? `✦ Sneak Peek • ${meetDays}d Since Mar 17`
                : `✦ ${meetDays}d Since Mar 17 • ♥ ${propDays}d Since Aug 26`;
            if (el.atlasMilestones) {
                const spLine = state.isSneakPeek
                    ? `<br>⏳ <strong>Sneak Peek:</strong> 18 secret stars unlock Dec 22 at 00:00`
                    : "";
                el.atlasMilestones.innerHTML = `✦ <strong>${meetDays} days</strong> since our first meeting (Mar 17, 2025)<br>♥ <strong>${propDays} days</strong> since I proposed (Aug 26, 2025)${spLine}`;
            }
        } else if (meetDays !== null) {
            el.orbitPill.textContent = `✦ ${meetDays}d Since Mar 17, 2025`;
            if (el.atlasMilestones) {
                el.atlasMilestones.textContent = `✦ ${meetDays} days since March 17, 2025`;
            }
        } else {
            el.orbitPill.textContent = `✦ 23rd Orbit • Dec 22, 2026`;
        }
    };

    el.orbitPill.classList.remove("hidden");
    refresh();
    setInterval(refresh, 60000);
}

function markVisited(starId) {
    if (!state.visited.has(starId)) {
        state.visited.add(starId);
        localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify([...state.visited]));
        sky.setVisited(state.visited);
    }
    updateProgressUI();
}

function isStarSealed(star) {
    return state.isSneakPeek && !state.sneakPeekIds.has(star.id);
}

function getExplorePool() {
    return state.isSneakPeek
        ? config.stars.filter(s => state.sneakPeekIds.has(s.id))
        : config.stars;
}

function getNextUnvisitedStar() {
    const pool = getExplorePool();
    return pool.find(s => !state.visited.has(s.id)) || null;
}

function updateProgressUI() {
    const pool = getExplorePool();
    const visitedInPool = pool.filter(s => state.visited.has(s.id)).length;
    el.progressText.textContent = state.isSneakPeek
        ? `${visitedInPool} / ${pool.length} Preview`
        : `${visitedInPool} / ${pool.length} Stars`;

    const next = getNextUnvisitedStar();
    if (visitedInPool === 0) {
        el.nextStarBtn.textContent = state.isSneakPeek ? "Explore Sneak Peek ✨" : "Fly to First Star ✨";
    } else if (next) {
        el.nextStarBtn.textContent = `Next: ${next.title} →`;
    } else {
        el.nextStarBtn.textContent = state.isSneakPeek
            ? "Preview Complete • Dec 22 Awaits ✨"
            : "All 23 Lit • Replay Finale 🎆";
    }

    renderAtlasList();
}

function buildConstellationTabs() {
    el.constellationTabs.innerHTML = "";
    config.constellations.forEach(c => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "const-tab" + (c.id === state.activeConstellationId ? " is-active" : "");
        btn.style.setProperty("--tab-color", c.color);
        btn.dataset.id = c.id;
        btn.innerHTML = `<span class="const-tab-dot"></span><span>${c.roman}. ${c.name}</span>`;
        btn.addEventListener("click", () => {
            state.activeConstellationId = c.id;
            refreshActiveTab();
            sky.flyToConstellation(c);
            audio.playStarChime(config.constellations.indexOf(c));
        });
        el.constellationTabs.appendChild(btn);
    });
}

function refreshActiveTab() {
    [...el.constellationTabs.children].forEach(btn => {
        btn.classList.toggle("is-active", btn.dataset.id === state.activeConstellationId);
    });
}

function renderAtlasList() {
    el.atlasList.innerHTML = "";
    config.constellations.forEach(c => {
        const group = document.createElement("div");
        const heading = document.createElement("div");
        heading.className = "atlas-group-title";
        heading.style.color = c.color;
        heading.textContent = `${c.roman}. ${c.name}`;
        group.appendChild(heading);

        const stars = config.stars.filter(s => s.constellationId === c.id);
        stars.forEach(s => {
            const sealed = isStarSealed(s);
            const visited = !sealed && state.visited.has(s.id);
            const item = document.createElement("button");
            item.type = "button";
            item.className = "atlas-star-item";
            const label = sealed ? "Secret Star • Dec 22" : s.title;
            const badge = sealed ? "🔒 Locked" : (s.type === "signature" ? "Chapter" : "Whisper");
            item.innerHTML = `
                <span>${sealed ? "🔒" : (visited ? "✦" : "✧")} ${label}</span>
                <span class="atlas-star-badge">${badge}</span>
            `;
            item.addEventListener("click", () => {
                el.atlasDrawer.classList.add("hidden");
                flyAndOpenStar(s);
            });
            group.appendChild(item);
        });
        el.atlasList.appendChild(group);
    });
    el.archive22Link.href = resolveArchive22Url();
}

// ============================================================================
// FLY TO STAR & OPEN EXPERIENCE (WHISPER vs SIGNATURE)
// ============================================================================
function flyAndOpenStar(star) {
    state.activeConstellationId = star.constellationId;
    refreshActiveTab();
    sky.flyToStar(star);
    setTimeout(() => openStar(star), 420);
}

function openStar(star) {
    if (isStarSealed(star)) {
        haptics.tap();
        audio.playStarChime(star.id);
        openSealedTeaserModal(star);
        return;
    }

    markVisited(star.id);
    state.activeConstellationId = star.constellationId;
    refreshActiveTab();

    if (star.type === "whisper") {
        haptics.tap();
        audio.playWhisperSparkle();
        showWhisper(star);
        return;
    }

    haptics.chime();
    el.whisperCard.classList.add("hidden");
    audio.playStarChime(star.id);
    openSignatureModal(star);
}

function openSealedTeaserModal(star) {
    if (state.activeCleanup) {
        state.activeCleanup();
        state.activeCleanup = null;
    }
    el.whisperCard.classList.add("hidden");
    state.activeModalStarId = star.id;
    el.modalTag.textContent = "SNEAK PEEK • ALIGNING FOR DEC 22";
    el.modalTitle.textContent = "This Star Opens at Midnight ✨";
    el.modalBody.innerHTML = "";
    el.modalFooter.innerHTML = "";
    el.modalBackdrop.classList.remove("hidden");

    const targetMs = new Date(config.birthdayISO).getTime();
    const card = document.createElement("div");
    card.className = "sealed-card";
    card.innerHTML = `
        <div class="sealed-lock-orb">🔒</div>
        <p style="color:#fff; font-family:var(--font-serif); font-size:1.35rem; margin-bottom:6px;">
            Patience, birthday girl!
        </p>
        <p style="font-size:0.9rem; color:var(--text-muted); max-width:360px; margin:0 auto;">
            This constellation is still gathering starlight for <strong>December 22, 2026 at 00:00</strong>.
            Until then, explore the glowing preview stars and launch countdown lanterns!
        </p>
        <div class="sealed-mini-cd" id="sealed-mini-cd"></div>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="primary-pill-btn" style="padding:9px 18px; font-size:0.84rem;" id="sealed-lantern-btn">
                🏮 Launch Countdown Lantern
            </button>
        </div>
    `;
    el.modalBody.appendChild(card);

    const cdWrap = card.querySelector("#sealed-mini-cd");
    const renderCd = () => {
        const diff = Math.max(0, targetMs - Date.now());
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        cdWrap.innerHTML = `<span>${d}d</span><span>${h}h</span><span>${m}m</span><span>${s}s</span>`;
    };
    renderCd();
    const cdTimer = setInterval(renderCd, 1000);

    const lanternBtn = card.querySelector("#sealed-lantern-btn");
    lanternBtn.addEventListener("click", () => {
        haptics.lantern();
        audio.playLanternWhoosh();
        sky.spawnLantern(star.yaw, -0.2);
        lanternBtn.textContent = "🏮 Countdown Lantern Released!";
    });

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "secondary-btn";
    closeBtn.textContent = "Back to Sky";
    closeBtn.addEventListener("click", closeModal);

    const nextPreview = getNextUnvisitedStar() || getExplorePool()[0];
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "primary-pill-btn";
    nextBtn.style.padding = "9px 18px";
    nextBtn.style.fontSize = "0.84rem";
    nextBtn.textContent = `Go to Preview Star: ${nextPreview.title} →`;
    nextBtn.addEventListener("click", () => {
        closeModal();
        flyAndOpenStar(nextPreview);
    });

    el.modalFooter.appendChild(closeBtn);
    el.modalFooter.appendChild(nextBtn);

    state.activeCleanup = () => clearInterval(cdTimer);
}

function showWhisper(star) {
    el.whisperTag.textContent = star.tag || "Stardust Whisper";
    el.whisperTitle.textContent = star.title;
    el.whisperBody.textContent = star.whisper;
    el.whisperCard.classList.remove("hidden");
}

function closeModal() {
    if (state.activeCleanup) {
        state.activeCleanup();
        state.activeCleanup = null;
    }
    state.activeModalStarId = null;
    el.modalBackdrop.classList.add("hidden");
    el.modalBody.innerHTML = "";
    el.modalFooter.innerHTML = "";
}

function openSignatureModal(star) {
    if (state.activeCleanup) {
        state.activeCleanup();
        state.activeCleanup = null;
    }
    state.activeModalStarId = star.id;
    el.modalTag.textContent = star.tag;
    el.modalTitle.textContent = star.title;
    el.modalBody.innerHTML = "";
    el.modalFooter.innerHTML = "";
    el.modalBackdrop.classList.remove("hidden");

    switch (star.kind) {
        case "polaroid":
            renderPolaroidModal(star);
            break;
        case "archive22":
            renderArchive22Modal(star);
            break;
        case "quiz":
            renderQuizModal(star);
            break;
        case "vinyl":
            renderVinylModal(star);
            break;
        case "gallery":
            renderGalleryModal(star);
            break;
        case "timeline":
            renderTimelineModal(star);
            break;
        case "reasons":
            renderReasonsModal(star);
            break;
        case "letter":
            renderLetterModal(star);
            break;
        case "cake":
            renderCakeModal(star);
            break;
        case "finale":
            renderFinaleModal(star);
            break;
        default:
            el.modalBody.textContent = star.note || "";
    }

    addModalNextFooter(star);
}

function addModalNextFooter(star) {
    const pool = getExplorePool();
    const idx = pool.findIndex(s => s.id === star.id);
    const nextStar = pool[(Math.max(0, idx) + 1) % pool.length];

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "secondary-btn";
    closeBtn.textContent = "Back to Sky";
    closeBtn.addEventListener("click", closeModal);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "primary-pill-btn";
    nextBtn.style.padding = "9px 18px";
    nextBtn.style.fontSize = "0.84rem";
    nextBtn.textContent = `Next: ${nextStar.title} →`;
    nextBtn.addEventListener("click", () => {
        closeModal();
        flyAndOpenStar(nextStar);
    });

    el.modalFooter.appendChild(closeBtn);
    el.modalFooter.appendChild(nextBtn);
}

// ============================================================================
// SIGNATURE STAR RENDERERS
// ============================================================================
function renderPolaroidModal(star) {
    const frame = document.createElement("div");
    frame.className = "polaroid-frame";

    const media = document.createElement("div");
    media.className = "polaroid-media";
    const img = document.createElement("img");
    img.src = star.image;
    img.alt = star.title;
    media.appendChild(img);

    const caption = document.createElement("div");
    caption.className = "polaroid-caption";
    caption.textContent = star.caption;

    const date = document.createElement("div");
    date.className = "polaroid-date";
    date.textContent = star.dateLabel;

    frame.appendChild(media);
    frame.appendChild(caption);
    frame.appendChild(date);
    attachTiltEffect(frame);

    const note = document.createElement("p");
    note.textContent = star.note;

    const btnRow = document.createElement("div");
    btnRow.style.marginTop = "10px";
    btnRow.style.textAlign = "center";
    const scatterBtn = document.createElement("button");
    scatterBtn.type = "button";
    scatterBtn.className = "secondary-btn";
    scatterBtn.textContent = "✨ Focus All Fairy Lights";
    btnRow.appendChild(scatterBtn);

    el.modalBody.appendChild(frame);
    el.modalBody.appendChild(note);
    el.modalBody.appendChild(btnRow);

    const fireflyCtrl = createFireflyReveal({
        container: media,
        onRevealComplete: () => {
            audio.playWhisperSparkle();
            scatterBtn.textContent = "✦ Fairy Lights Focused";
            scatterBtn.disabled = true;
        }
    });
    scatterBtn.addEventListener("click", () => fireflyCtrl.revealAll());
    state.activeCleanup = fireflyCtrl.cleanup;
}

function renderArchive22Modal(star) {
    const canvas = document.createElement("canvas");
    canvas.className = "tree-preview-canvas";
    canvas.width = 340;
    canvas.height = 220;

    const headline = document.createElement("h3");
    headline.style.fontFamily = "var(--font-serif)";
    headline.style.fontSize = "1.4rem";
    headline.style.color = "#fff";
    headline.style.marginBottom = "8px";
    headline.textContent = star.headline;

    const body = document.createElement("p");
    body.textContent = star.body;

    const quote = document.createElement("div");
    quote.className = "quote-box";
    quote.textContent = star.quoteFrom22;

    const portalBtn = document.createElement("a");
    portalBtn.href = resolveArchive22Url();
    portalBtn.className = "secondary-btn";
    portalBtn.style.display = "inline-block";
    portalBtn.style.textDecoration = "none";
    portalBtn.textContent = "↩ Step Back Into Chapter 22";

    el.modalBody.appendChild(canvas);
    el.modalBody.appendChild(headline);
    el.modalBody.appendChild(body);
    el.modalBody.appendChild(quote);

    if (Array.isArray(star.throwbackPhotos) && star.throwbackPhotos.length > 0) {
        let activeIdx = 0;
        const box = document.createElement("div");
        box.className = "throwback-box";
        box.innerHTML = `
            <div class="throwback-label">🎂 Last Year • December 22, 2025</div>
            <div class="polaroid-frame throwback-frame">
                <div class="polaroid-media is-revealed">
                    <img id="tb-img" src="${star.throwbackPhotos[0].src}" decoding="async" alt="22nd Birthday memory">
                </div>
                <div class="polaroid-caption" id="tb-cap">${star.throwbackPhotos[0].caption}</div>
                <div class="polaroid-date" id="tb-date">${star.throwbackPhotos[0].date}</div>
            </div>
            <div class="throwback-strip" id="tb-strip">
                ${star.throwbackPhotos.map((p, i) => `
                    <button type="button" class="throwback-thumb ${i === 0 ? "is-active" : ""}" data-idx="${i}">
                        <img src="${p.src}" decoding="async" alt="22nd Birthday ${i + 1}">
                    </button>
                `).join("")}
            </div>
        `;
        el.modalBody.appendChild(box);

        const tbImg = box.querySelector("#tb-img");
        const tbCap = box.querySelector("#tb-cap");
        const tbDate = box.querySelector("#tb-date");
        const tbFrame = box.querySelector(".throwback-frame");
        attachTiltEffect(tbFrame);

        const selectThrowback = (idx) => {
            activeIdx = idx;
            const item = star.throwbackPhotos[idx];
            tbImg.src = item.src;
            tbCap.textContent = item.caption;
            tbDate.textContent = item.date;
            box.querySelectorAll(".throwback-thumb").forEach((btn, i) => {
                btn.classList.toggle("is-active", i === idx);
            });
        };

        box.querySelectorAll(".throwback-thumb").forEach(btn => {
            btn.addEventListener("click", () => {
                haptics.tap();
                audio.playWhisperSparkle();
                selectThrowback(Number(btn.dataset.idx) || 0);
            });
        });

        tbFrame.addEventListener("click", () => {
            haptics.tap();
            audio.playWhisperSparkle();
            selectThrowback((activeIdx + 1) % star.throwbackPhotos.length);
        });
    }

    el.modalBody.appendChild(portalBtn);

    // Draw mini animated 22nd heart tree + rising petals
    const ctx = canvas.getContext("2d");
    const hearts = Array.from({ length: 110 }, (_, i) => {
        const ang = (i / 110) * Math.PI * 2 + (i % 5) * 0.4;
        const rad = 18 + (i * 19) % 58;
        return {
            x: 170 + Math.cos(ang) * rad * 1.15,
            y: 86 + Math.sin(ang) * rad * 0.78,
            size: 3 + (i % 3),
            color: ["#ff4d88", "#ff8fab", "#ffd6e4", "#ff3366"][i % 4],
            phase: i * 0.3
        };
    });
    const rising = Array.from({ length: 14 }, (_, i) => ({
        x: 120 + (i * 17) % 100,
        y: 80 + (i * 23) % 70,
        speed: 0.35 + (i % 4) * 0.14
    }));

    let rafId = null;
    const drawTree = (now) => {
        const t = now * 0.001;
        ctx.fillStyle = "#06040d";
        ctx.fillRect(0, 0, 340, 220);

        // Ground line & trunk
        ctx.strokeStyle = "rgba(255,255,255,0.85)";
        ctx.lineCap = "round";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(40, 195);
        ctx.lineTo(300, 195);
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(170, 195);
        ctx.lineTo(170, 118);
        ctx.stroke();

        ctx.lineWidth = 3;
        [[170, 145, 132, 102], [170, 138, 206, 98], [170, 118, 152, 82], [170, 118, 192, 84]].forEach(([x1, y1, x2, y2]) => {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        });

        hearts.forEach(h => {
            const sway = Math.sin(t * 1.8 + h.phase) * 2;
            ctx.fillStyle = h.color;
            ctx.beginPath();
            ctx.arc(h.x + sway, h.y, h.size, 0, Math.PI * 2);
            ctx.fill();
        });

        // Rising petals morphing into gold stars
        rising.forEach(r => {
            r.y -= r.speed;
            if (r.y < 6) {
                r.y = 105;
                r.x = 120 + Math.random() * 100;
            }
            const progress = 1 - r.y / 105;
            ctx.fillStyle = progress > 0.65 ? "#ffd9a0" : "#ff8fab";
            ctx.beginPath();
            ctx.arc(r.x + Math.sin(t * 2 + r.y * 0.1) * 4, r.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
        });

        rafId = requestAnimationFrame(drawTree);
    };
    rafId = requestAnimationFrame(drawTree);
    state.activeCleanup = () => {
        if (rafId) cancelAnimationFrame(rafId);
    };
}

function renderQuizModal(star) {
    const intro = document.createElement("p");
    intro.textContent = star.intro;
    el.modalBody.appendChild(intro);

    const card = document.createElement("div");
    card.className = "quiz-card";
    el.modalBody.appendChild(card);

    const renderStep = () => {
        if (state.quizStep >= star.questions.length) {
            card.innerHTML = `
                <div style="text-align:center; padding: 10px 0;">
                    <div style="font-size:2rem; margin-bottom:8px;">❤️ ✨ ❤️</div>
                    <h3 style="font-family:var(--font-serif); font-size:1.55rem; color:#fff; margin-bottom:6px;">3 out of 3 — You know us effortlessly!</h3>
                    <p>Still my favorite person, every single day of 23.</p>
                    <button type="button" class="secondary-btn" id="replay-quiz-btn" style="margin-top:12px;">Play Again</button>
                </div>
            `;
            card.querySelector("#replay-quiz-btn").addEventListener("click", () => {
                state.quizStep = 0;
                renderStep();
            });
            return;
        }

        const q = star.questions[state.quizStep];
        card.innerHTML = `
            <div style="font-size:0.75rem; color:var(--gold); letter-spacing:0.14em; text-transform:uppercase; margin-bottom:6px;">
                Memory ${state.quizStep + 1} of ${star.questions.length}
            </div>
            <div class="quiz-q">${q.prompt}</div>
            <input type="text" class="quiz-input" placeholder="Type your answer..." autocomplete="off">
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                <button type="button" class="primary-pill-btn" style="padding:9px 20px; font-size:0.86rem;" id="quiz-submit">Unlock ✨</button>
                <button type="button" class="secondary-btn" id="quiz-hint">Hint?</button>
            </div>
            <div class="quiz-feedback" id="quiz-feedback"></div>
        `;

        const input = card.querySelector(".quiz-input");
        const fb = card.querySelector("#quiz-feedback");
        const submit = () => {
            const val = input.value.trim().toLowerCase();
            const match = q.answers.some(ans => val === ans || (val.length >= 4 && val.includes(ans)));
            if (match) {
                audio.playWhisperSparkle();
                sky.spawnStarBurst(star.x, star.y, star.z, "#ff8fab", 24);
                fb.style.color = "#8ce99a";
                fb.textContent = `✓ ${q.successNote}`;
                state.quizStep++;
                setTimeout(renderStep, 850);
            } else {
                fb.style.color = "#ff8fab";
                fb.textContent = `Almost! Hint: ${q.hint}`;
            }
        };

        card.querySelector("#quiz-submit").addEventListener("click", submit);
        card.querySelector("#quiz-hint").addEventListener("click", () => {
            fb.style.color = "var(--gold)";
            fb.textContent = `Hint: ${q.hint}`;
        });
        input.addEventListener("keypress", e => {
            if (e.key === "Enter") submit();
        });
        setTimeout(() => input.focus(), 60);
    };

    renderStep();
}

function renderVinylModal(star) {
    const stage = document.createElement("div");
    stage.className = "vinyl-stage";

    const disc = document.createElement("div");
    disc.className = "vinyl-disc" + (!audio.isMuted ? " is-spinning" : "");
    disc.innerHTML = `<div class="vinyl-center-label">23</div>`;

    const desc = document.createElement("p");
    desc.style.textAlign = "center";
    desc.style.marginBottom = "16px";
    desc.textContent = star.albumNote;

    const btnRow = document.createElement("div");
    btnRow.style.display = "flex";
    btnRow.style.gap = "10px";
    btnRow.style.flexWrap = "wrap";
    btnRow.style.justifyContent = "center";

    const toggleSpin = document.createElement("button");
    toggleSpin.type = "button";
    toggleSpin.className = "secondary-btn";
    toggleSpin.textContent = audio.isMuted ? "▶ Resume Background Song" : "⏸ Pause / Mute Music";
    toggleSpin.addEventListener("click", () => {
        const muted = audio.toggleMute();
        syncAudioButton();
        disc.classList.toggle("is-spinning", !muted);
        toggleSpin.textContent = muted ? "▶ Resume Background Song" : "⏸ Pause / Mute Music";
    });

    const spotify = document.createElement("a");
    spotify.href = config.spotifyPlaylistUrl;
    spotify.target = "_blank";
    spotify.rel = "noopener noreferrer";
    spotify.className = "spotify-cta";
    spotify.textContent = `♫ Open "${config.spotifyTitle}" on Spotify`;

    btnRow.appendChild(toggleSpin);
    btnRow.appendChild(spotify);

    stage.appendChild(disc);
    stage.appendChild(desc);
    stage.appendChild(btnRow);
    el.modalBody.appendChild(stage);
}

function renderGalleryModal(star) {
    const intro = document.createElement("p");
    intro.textContent = star.intro;
    intro.style.marginBottom = "12px";
    el.modalBody.appendChild(intro);

    const mount = document.createElement("div");
    el.modalBody.appendChild(mount);

    const renderCard = () => {
        mount.innerHTML = "";
        const cardData = star.cards[state.galleryIndex % star.cards.length];
        const frame = document.createElement("div");
        frame.className = "polaroid-frame";

        const media = document.createElement("div");
        media.className = "polaroid-media is-revealed";

        if (cardData.image) {
            const img = document.createElement("img");
            img.src = cardData.image;
            img.alt = cardData.title;
            media.appendChild(img);
        } else {
            const art = document.createElement("canvas");
            art.className = "art-canvas";
            art.width = 400;
            art.height = 400;
            renderMemoryArt(art, cardData.artTheme || "cafe");
            media.appendChild(art);
        }

        const cap = document.createElement("div");
        cap.className = "polaroid-caption";
        cap.textContent = cardData.title;

        const dt = document.createElement("div");
        dt.className = "polaroid-date";
        dt.textContent = cardData.date;

        frame.appendChild(media);
        frame.appendChild(cap);
        frame.appendChild(dt);
        attachTiltEffect(frame);

        const captionText = document.createElement("p");
        captionText.style.textAlign = "center";
        captionText.style.marginBottom = "12px";
        captionText.textContent = cardData.caption;

        const nav = document.createElement("div");
        nav.style.display = "flex";
        nav.style.justifyContent = "center";
        nav.style.alignItems = "center";
        nav.style.gap = "12px";

        const prev = document.createElement("button");
        prev.type = "button";
        prev.className = "secondary-btn";
        prev.textContent = "← Prev";
        prev.addEventListener("click", () => {
            state.galleryIndex = (state.galleryIndex - 1 + star.cards.length) % star.cards.length;
            audio.playWhisperSparkle();
            renderCard();
        });

        const counter = document.createElement("span");
        counter.style.fontSize = "0.82rem";
        counter.textContent = `${state.galleryIndex + 1} / ${star.cards.length}`;

        const next = document.createElement("button");
        next.type = "button";
        next.className = "secondary-btn";
        next.textContent = "Next →";
        next.addEventListener("click", () => {
            state.galleryIndex = (state.galleryIndex + 1) % star.cards.length;
            audio.playWhisperSparkle();
            renderCard();
        });

        nav.appendChild(prev);
        nav.appendChild(counter);
        nav.appendChild(next);

        mount.appendChild(frame);
        mount.appendChild(captionText);
        mount.appendChild(nav);
    };
    renderCard();
}

function renderTimelineModal(star) {
    const mount = document.createElement("div");
    el.modalBody.appendChild(mount);
    state.activeCleanup = renderTimelineExperience({
        mount,
        chapters: config.timelineChapters,
        photos: config.timelinePhotos,
        audio,
        haptics
    });
}

function renderReasonsModal(star) {
    if (star.featuredImage) {
        const feat = document.createElement("div");
        feat.className = "featured-memory-card";
        feat.innerHTML = `
            <img src="${star.featuredImage}" alt="Sky lantern night">
            <p>${star.featuredCaption || ""}</p>
        `;
        el.modalBody.appendChild(feat);
    }

    const intro = document.createElement("p");
    intro.textContent = star.intro;
    el.modalBody.appendChild(intro);

    const card = document.createElement("div");
    card.className = "reason-card";
    el.modalBody.appendChild(card);

    const updateReason = () => {
        const text = star.reasons[state.reasonIndex % star.reasons.length];
        card.innerHTML = `
            <div class="reason-number">Reason ${String(state.reasonIndex + 1).padStart(2, "0")} / 23</div>
            <div class="reason-text">“${text}”</div>
        `;
    };
    updateReason();

    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.gap = "10px";
    actions.style.justifyContent = "center";
    actions.style.flexWrap = "wrap";

    const nextReason = document.createElement("button");
    nextReason.type = "button";
    nextReason.className = "primary-pill-btn";
    nextReason.style.padding = "9px 18px";
    nextReason.style.fontSize = "0.85rem";
    nextReason.textContent = "Draw Another Reason ✦";
    nextReason.addEventListener("click", () => {
        state.reasonIndex = (state.reasonIndex + 1) % star.reasons.length;
        audio.playWhisperSparkle();
        updateReason();
    });

    const lanternBtn = document.createElement("button");
    lanternBtn.type = "button";
    lanternBtn.className = "secondary-btn";
    lanternBtn.textContent = "🏮 Release 3 Sky Lanterns";
    lanternBtn.addEventListener("click", () => {
        haptics.lantern();
        audio.playLanternWhoosh();
        sky.spawnLantern(star.yaw - 0.12, -0.2);
        setTimeout(() => sky.spawnLantern(star.yaw, -0.25), 220);
        setTimeout(() => sky.spawnLantern(star.yaw + 0.14, -0.18), 440);
        lanternBtn.textContent = "🏮 Released into the Sky!";
    });

    actions.appendChild(nextReason);
    actions.appendChild(lanternBtn);
    el.modalBody.appendChild(actions);
}

function renderLetterModal(star) {
    const stage = document.createElement("div");
    stage.className = "envelope-stage";

    const envelope = document.createElement("div");
    envelope.className = "envelope-card";
    envelope.innerHTML = `
        <p style="color:var(--gold); letter-spacing:0.15em; font-size:0.75rem; text-transform:uppercase;">Sealed for Pritha</p>
        <p style="max-width:340px;">Touch the wax seal below to melt it in starlight and open your 23rd birthday letter.</p>
        <button type="button" class="wax-seal-btn" id="wax-seal-btn">P ♥ 23</button>
        <span style="font-size:0.78rem; color:var(--text-muted);">Tap to unseal</span>
    `;

    stage.appendChild(envelope);
    el.modalBody.appendChild(stage);

    const openLetter = () => {
        haptics.waxMelt();
        audio.playWaxMelt();
        sky.spawnStarBurst(star.x, star.y, star.z, "#ffd9a0", 36);

        const paper = document.createElement("div");
        paper.className = "letter-paper";

        const sal = document.createElement("h4");
        sal.textContent = config.letter.salutation;
        paper.appendChild(sal);

        config.letter.paragraphs.forEach(text => {
            const p = document.createElement("p");
            p.textContent = text;
            paper.appendChild(p);
        });

        const closing = document.createElement("p");
        closing.style.marginBottom = "2px";
        closing.textContent = config.letter.closing;
        paper.appendChild(closing);

        const sig = document.createElement("div");
        sig.className = "letter-sig";
        sig.textContent = config.letter.signature;
        paper.appendChild(sig);

        stage.innerHTML = "";
        stage.style.textAlign = "left";
        stage.appendChild(paper);

        if (config.voiceNoteSrc) {
            const voiceBox = document.createElement("div");
            voiceBox.className = "voice-note-box";
            voiceBox.innerHTML = `
                <p>🎙️ <strong>Secret Voice Note</strong> — background music fades gently while you listen</p>
                <button type="button" class="primary-pill-btn" style="padding:9px 18px; font-size:0.84rem;" id="voice-play-btn">
                    ▶ Play Voice Message
                </button>
                <div class="voice-progress"><div class="voice-progress-fill" id="voice-progress-fill"></div></div>
                <div id="voice-status" style="font-size:0.78rem; color:var(--text-muted); margin-top:6px;"></div>
            `;
            stage.appendChild(voiceBox);

            const vBtn = voiceBox.querySelector("#voice-play-btn");
            const vFill = voiceBox.querySelector("#voice-progress-fill");
            const vStatus = voiceBox.querySelector("#voice-status");
            let vPlaying = false;

            vBtn.addEventListener("click", () => {
                haptics.tap();
                if (vPlaying) {
                    audio.stopVoiceNote();
                    vPlaying = false;
                    vBtn.textContent = "▶ Play Voice Message";
                    return;
                }
                audio.playVoiceNote(config.voiceNoteSrc, {
                    onStart: () => {
                        vPlaying = true;
                        vBtn.textContent = "⏹ Stop Voice Message";
                        vStatus.textContent = "Playing just for you...";
                    },
                    onProgress: (frac) => {
                        vFill.style.width = `${Math.round(frac * 100)}%`;
                    },
                    onEnd: () => {
                        vPlaying = false;
                        vBtn.textContent = "▶ Replay Voice Message";
                        vFill.style.width = "100%";
                        vStatus.textContent = "Finished ❤️";
                    },
                    onError: (msg) => {
                        vPlaying = false;
                        vBtn.textContent = "▶ Play Voice Message";
                        vStatus.textContent = msg;
                    }
                });
            });
        }
    };

    state.activeCleanup = () => {
        audio.stopVoiceNote();
    };

    envelope.querySelector("#wax-seal-btn").addEventListener("click", openLetter);
}

function renderCakeModal(star) {
    const stage = document.createElement("div");
    stage.className = "cake-stage";

    const status = document.createElement("p");
    status.textContent = "Make a birthday wish, then blow into your microphone—or press & hold the wish button below.";
    status.style.marginBottom = "8px";

    const cakeCanvas = document.createElement("canvas");
    cakeCanvas.id = "cake-canvas";

    const meterWrap = document.createElement("div");
    meterWrap.className = "breath-meter-wrap";
    const meterFill = document.createElement("div");
    meterFill.className = "breath-meter-fill";
    meterWrap.appendChild(meterFill);

    const actions = document.createElement("div");
    actions.className = "cake-actions";

    const micBtn = document.createElement("button");
    micBtn.type = "button";
    micBtn.className = "secondary-btn";
    micBtn.textContent = "🎤 Blow Using Mic";

    const holdBtn = document.createElement("button");
    holdBtn.type = "button";
    holdBtn.className = "primary-pill-btn";
    holdBtn.style.padding = "10px 20px";
    holdBtn.style.fontSize = "0.86rem";
    holdBtn.textContent = "Hold to Blow Candles ✨";

    actions.appendChild(micBtn);
    actions.appendChild(holdBtn);

    stage.appendChild(status);
    stage.appendChild(cakeCanvas);
    stage.appendChild(meterWrap);
    stage.appendChild(actions);
    el.modalBody.appendChild(stage);

    const cake = new BirthdayCakeCanvas(cakeCanvas, {
        onExtinguished: () => {
            haptics.firework();
            audio.playIgniteChord();
            sky.launchFireworksBurst(6);
            meterFill.style.width = "100%";
            status.innerHTML = `<strong style="color:var(--gold);">Happy 23rd Birthday, ${config.recipientName}! 🎆</strong><br>Your wish is rising across the sky—look behind the card at the fireworks!`;

            actions.innerHTML = "";
            const relightBtn = document.createElement("button");
            relightBtn.type = "button";
            relightBtn.className = "secondary-btn";
            relightBtn.textContent = "🕯️ Relight Candles";
            relightBtn.addEventListener("click", () => {
                closeModal();
                openSignatureModal(star);
            });

            const finaleBtn = document.createElement("button");
            finaleBtn.type = "button";
            finaleBtn.className = "primary-pill-btn";
            finaleBtn.style.padding = "10px 20px";
            finaleBtn.style.fontSize = "0.86rem";
            finaleBtn.textContent = "Open Your 23rd Surprise →";
            finaleBtn.addEventListener("click", () => {
                const s23 = config.stars.find(s => s.id === 23);
                closeModal();
                if (s23) flyAndOpenStar(s23);
            });

            actions.appendChild(relightBtn);
            actions.appendChild(finaleBtn);
        }
    });
    cake.start();

    // Hold-to-blow fallback loop
    let holding = false;
    let holdProgress = 0;
    let holdRaf = null;
    const stepHold = () => {
        if (cake.extinguished) return;
        if (holding) {
            holdProgress = Math.min(1, holdProgress + 0.022);
            cake.setBlowState(0.85, holdProgress);
            meterFill.style.width = `${Math.round(holdProgress * 100)}%`;
            if (holdProgress < 1) {
                holdRaf = requestAnimationFrame(stepHold);
            }
        } else if (holdProgress > 0) {
            holdProgress = Math.max(0, holdProgress - 0.02);
            cake.setBlowState(0, holdProgress);
            meterFill.style.width = `${Math.round(holdProgress * 100)}%`;
            holdRaf = requestAnimationFrame(stepHold);
        }
    };

    const startHold = (e) => {
        e.preventDefault();
        if (cake.extinguished) return;
        holding = true;
        cancelAnimationFrame(holdRaf);
        holdRaf = requestAnimationFrame(stepHold);
    };
    const endHold = () => { holding = false; };

    holdBtn.addEventListener("mousedown", startHold);
    holdBtn.addEventListener("touchstart", startHold, { passive: false });
    window.addEventListener("mouseup", endHold);
    window.addEventListener("touchend", endHold);

    micBtn.addEventListener("click", () => {
        micBtn.textContent = "🎤 Listening... Blow now!";
        micBtn.disabled = true;
        audio.startMicBlowDetector({
            onLevel: (intensity, progress) => {
                cake.setBlowState(intensity, progress);
                meterFill.style.width = `${Math.round(progress * 100)}%`;
            },
            onExtinguish: () => {
                cake.extinguishAll();
            },
            onError: (msg) => {
                status.textContent = msg;
                micBtn.disabled = false;
                micBtn.textContent = "🎤 Retry Mic";
            }
        });
    });

    state.activeCleanup = () => {
        cake.stop();
        cancelAnimationFrame(holdRaf);
        audio.stopMicBlowDetector();
        window.removeEventListener("mouseup", endHold);
        window.removeEventListener("touchend", endHold);
    };
}

function renderFinaleModal(star) {
    const hero = document.createElement("div");
    hero.style.textAlign = "center";
    hero.innerHTML = `
        <h3 style="font-family:var(--font-serif); font-size:1.7rem; color:#fff; margin-bottom:4px;">${config.finale.headline}</h3>
        <p>${config.finale.subheadline}</p>
    `;
    el.modalBody.appendChild(hero);

    if (config.finale.videoSrc) {
        const vid = document.createElement("video");
        vid.className = "video-player";
        vid.src = config.finale.videoSrc;
        vid.controls = true;
        vid.setAttribute("playsinline", "");
        vid.addEventListener("play", () => audio._fadeBgVolume(0.12, 400));
        vid.addEventListener("pause", () => audio._fadeBgVolume(audio.baseVolume, 500));
        vid.addEventListener("ended", () => audio._fadeBgVolume(audio.baseVolume, 500));
        el.modalBody.appendChild(vid);
    } else if (config.finale.videoEmbedUrl) {
        const vw = document.createElement("div");
        vw.className = "video-embed";
        vw.innerHTML = `<iframe src="${config.finale.videoEmbedUrl}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
        el.modalBody.appendChild(vw);
    }

    // Interactive Stardust Scratch Reveal Box (Letter & Gift Box Clues)
    const scratchWrap = document.createElement("div");
    scratchWrap.className = "scratch-box";
    const cluesHtml = (config.finale.clues || []).map(c => `
        <div class="clue-item">
            <h5>${c.icon} ${c.title}</h5>
            <p>${c.hint}</p>
        </div>
    `).join("");

    scratchWrap.innerHTML = `
        <div class="clue-stack">${cluesHtml}</div>
    `;
    const scratchCanvas = document.createElement("canvas");
    scratchCanvas.className = "scratch-canvas";
    scratchWrap.appendChild(scratchCanvas);
    el.modalBody.appendChild(scratchWrap);

    // Draw golden foil veil
    const sctx = scratchCanvas.getContext("2d");
    let scratching = false;
    let revealed = false;
    let scratchedSamples = 0;

    const initScratch = () => {
        const rect = scratchWrap.getBoundingClientRect();
        const w = Math.max(240, rect.width);
        const h = Math.max(155, rect.height);
        scratchCanvas.width = w;
        scratchCanvas.height = h;
        const g = sctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#3d2252");
        g.addColorStop(0.5, "#66376e");
        g.addColorStop(1, "#3b2248");
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 65; i++) {
            sctx.fillStyle = "rgba(255, 224, 165, 0.55)";
            sctx.beginPath();
            sctx.arc(Math.random() * w, Math.random() * h, 1.4, 0, Math.PI * 2);
            sctx.fill();
        }
        sctx.font = "600 14px 'Plus Jakarta Sans', sans-serif";
        sctx.textAlign = "center";
        sctx.fillStyle = "#ffe6be";
        sctx.fillText("✨ Scratch or Tap to Reveal Letter & Gift Clues ✨", w * 0.5, h * 0.52);
    };
    requestAnimationFrame(initScratch);

    const revealGift = () => {
        if (revealed) return;
        revealed = true;
        haptics.ignite();
        scratchCanvas.style.transition = "opacity 0.5s ease";
        scratchCanvas.style.opacity = "0";
        scratchCanvas.style.pointerEvents = "none";
        audio.playIgniteChord();
        sky.launchFireworksBurst(4);
    };

    const eraseAt = (cx, cy) => {
        if (revealed) return;
        const rect = scratchCanvas.getBoundingClientRect();
        const x = cx - rect.left;
        const y = cy - rect.top;
        sctx.globalCompositeOperation = "destination-out";
        sctx.beginPath();
        sctx.arc(x, y, 24, 0, Math.PI * 2);
        sctx.fill();
        scratchedSamples++;
        if (scratchedSamples > 18) revealGift();
    };

    const onWinMove = (e) => { if (scratching) eraseAt(e.clientX, e.clientY); };
    const onWinUp = () => { scratching = false; };

    scratchCanvas.addEventListener("mousedown", e => { scratching = true; eraseAt(e.clientX, e.clientY); });
    window.addEventListener("mousemove", onWinMove);
    window.addEventListener("mouseup", onWinUp);
    scratchCanvas.addEventListener("touchstart", e => {
        e.preventDefault();
        scratching = true;
        if (e.touches[0]) eraseAt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
    scratchCanvas.addEventListener("touchmove", e => {
        e.preventDefault();
        if (scratching && e.touches[0]) eraseAt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    // Interactive "Send Your 23rd Wish Into the Sky" Bottle
    const wishCard = document.createElement("div");
    wishCard.className = "wish-bottle-card";
    wishCard.innerHTML = `
        <div style="font-size:0.74rem; letter-spacing:0.14em; text-transform:uppercase; color:var(--gold);">
            🏮 Your 23rd Wish Bottle
        </div>
        <p style="font-size:0.86rem; margin-top:4px;">Write a birthday wish to release into tonight's sky (and optionally send it to ${config.senderName}):</p>
        <textarea id="wish-input" class="wish-textarea" placeholder="My wish for 23 is..."></textarea>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="primary-pill-btn" style="padding:8px 16px; font-size:0.82rem;" id="wish-launch-btn">
                Release Into Sky ✨
            </button>
            <button type="button" class="secondary-btn" id="wish-wa-btn">
                💬 Send on WhatsApp
            </button>
        </div>
        <div id="wish-feedback" style="font-size:0.8rem; color:var(--gold); margin-top:8px;"></div>
    `;
    el.modalBody.appendChild(wishCard);

    const wishInput = wishCard.querySelector("#wish-input");
    const wishFb = wishCard.querySelector("#wish-feedback");
    if (state.savedWish) {
        wishInput.value = state.savedWish;
    }

    wishCard.querySelector("#wish-launch-btn").addEventListener("click", () => {
        const text = wishInput.value.trim();
        if (!text) {
            wishFb.textContent = "Type a wish first so the lantern can carry it!";
            return;
        }
        state.savedWish = text;
        localStorage.setItem(WISH_STORAGE_KEY, text);
        haptics.lantern();
        audio.playLanternWhoosh();
        sky.spawnLantern(star.yaw, -0.15);
        sky.launchFireworksBurst(3);
        wishFb.textContent = "✦ Saved & launched into your 23rd sky (included on your Keepsake PNG too!).";
    });

    wishCard.querySelector("#wish-wa-btn").addEventListener("click", () => {
        const text = wishInput.value.trim() || state.savedWish || "Happy 23rd to me — I saw the whole starry sky!";
        state.savedWish = text;
        localStorage.setItem(WISH_STORAGE_KEY, text);
        haptics.tap();
        const msg = encodeURIComponent(`✨ My 23rd Birthday Wish from 23 Constellations of Us:\n\n"${text}" ❤️`);
        const num = (config.finale.wishWhatsappNumber || "").replace(/[^0-9]/g, "");
        const url = num ? `https://wa.me/${num}?text=${msg}` : `https://wa.me/?text=${msg}`;
        window.open(url, "_blank", "noopener,noreferrer");
    });

    state.activeCleanup = () => {
        window.removeEventListener("mousemove", onWinMove);
        window.removeEventListener("mouseup", onWinUp);
        audio._fadeBgVolume(audio.baseVolume, 400);
    };

    // Action buttons: Tap Reveal, Download Keepsake PNG, Spotify, Fireworks
    const btnGrid = document.createElement("div");
    btnGrid.style.display = "flex";
    btnGrid.style.flexWrap = "wrap";
    btnGrid.style.gap = "10px";
    btnGrid.style.justifyContent = "center";
    btnGrid.style.marginTop = "14px";

    const unveilBtn = document.createElement("button");
    unveilBtn.type = "button";
    unveilBtn.className = "secondary-btn";
    unveilBtn.textContent = "✨ Tap to Reveal Clues";
    unveilBtn.addEventListener("click", revealGift);

    const keepsakeBtn = document.createElement("button");
    keepsakeBtn.type = "button";
    keepsakeBtn.className = "primary-pill-btn";
    keepsakeBtn.style.padding = "10px 18px";
    keepsakeBtn.style.fontSize = "0.85rem";
    keepsakeBtn.textContent = "🌌 Save Tonight's Sky (PNG)";
    keepsakeBtn.addEventListener("click", () => {
        haptics.chime();
        audio.playWhisperSparkle();
        generateKeepsakePoster(config, state.savedWish || wishInput.value.trim());
        keepsakeBtn.textContent = "✓ Saved Keepsake Poster!";
    });

    const fwBtn = document.createElement("button");
    fwBtn.type = "button";
    fwBtn.className = "secondary-btn";
    fwBtn.textContent = "🎆 More Fireworks";
    fwBtn.addEventListener("click", () => {
        haptics.firework();
        closeModal();
        sky.launchFireworksBurst(6);
    });

    const spotify = document.createElement("a");
    spotify.href = config.spotifyPlaylistUrl;
    spotify.target = "_blank";
    spotify.rel = "noopener noreferrer";
    spotify.className = "spotify-cta";
    spotify.style.fontSize = "0.85rem";
    spotify.style.padding = "9px 18px";
    spotify.textContent = "♫ Spotify Playlist";

    btnGrid.appendChild(unveilBtn);
    btnGrid.appendChild(keepsakeBtn);
    btnGrid.appendChild(fwBtn);
    btnGrid.appendChild(spotify);
    el.modalBody.appendChild(btnGrid);
}

// ============================================================================
// GLOBAL UI BINDINGS
// ============================================================================
function syncAudioButton() {
    el.audioBtn.classList.toggle("is-muted", audio.isMuted);
}

el.audioBtn.addEventListener("click", () => {
    audio.toggleMute();
    syncAudioButton();
});

el.timelineQuickBtn.addEventListener("click", () => {
    haptics.tap();
    const s11 = config.stars.find(s => s.id === 11);
    if (s11) flyAndOpenStar(s11);
});

el.lanternModeBtn.addEventListener("click", () => {
    haptics.tap();
    state.lanternMode = !state.lanternMode;
    sky.setLanternMode(state.lanternMode);
    el.lanternModeBtn.classList.toggle("is-active", state.lanternMode);
    if (state.lanternMode) {
        audio.playLanternWhoosh();
        sky.spawnLantern();
        el.skyHint.textContent = "Tap anywhere in the sky to release a wish lantern 🏮";
        el.skyHint.style.opacity = "1";
        el.skyHint.classList.remove("hidden");
    } else {
        el.skyHint.classList.add("hidden");
    }
});

el.atlasBtn.addEventListener("click", () => {
    renderAtlasList();
    el.atlasDrawer.classList.remove("hidden");
});
el.atlasClose.addEventListener("click", () => el.atlasDrawer.classList.add("hidden"));

el.whisperClose.addEventListener("click", () => el.whisperCard.classList.add("hidden"));
el.whisperNext.addEventListener("click", () => {
    el.whisperCard.classList.add("hidden");
    const next = getNextUnvisitedStar() || getExplorePool()[0];
    flyAndOpenStar(next);
});

el.nextStarBtn.addEventListener("click", () => {
    const pool = getExplorePool();
    const next = getNextUnvisitedStar() || (state.isSneakPeek ? pool[0] : config.stars.find(s => s.id === 22)) || pool[0];
    flyAndOpenStar(next);
});

el.crownShortcutBtn.addEventListener("click", () => {
    const targetStar = config.stars.find(s => s.id === 22) || config.stars[config.stars.length - 1];
    flyAndOpenStar(targetStar);
});

el.modalClose.addEventListener("click", closeModal);
el.modalBackdrop.addEventListener("click", (e) => {
    if (e.target === el.modalBackdrop) closeModal();
});
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !el.modalBackdrop.classList.contains("hidden")) {
        closeModal();
    }
});

// Boot application
buildConstellationTabs();
renderAtlasList();
updateProgressUI();
initPrologue();
