/**
 * Archival Cotton-Paper Print & Darkroom Exposure Reveal
 * - Gentle 3D tactile paper tilt
 * - Fine tungsten dust motes & smooth exposure reveal (never obscuring real photography with cartoon shapes)
 */

export function attachTiltEffect(el) {
    const updateTilt = (clientX, clientY) => {
        const rect = el.getBoundingClientRect();
        const nx = (clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-ny * 8).toFixed(2)}deg) rotateY(${(nx * 9).toFixed(2)}deg)`;
    };

    const reset = () => {
        el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    };

    el.addEventListener("mousemove", e => updateTilt(e.clientX, e.clientY));
    el.addEventListener("mouseleave", reset);
    el.addEventListener("touchmove", e => {
        if (e.touches[0]) updateTilt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    el.addEventListener("touchend", reset);
}

/**
 * Renders a subtle darkroom tungsten dust veil over a photo print.
 * Brushing or tapping brings the image cleanly into sharp focus.
 */
export function createFireflyReveal({ container, onRevealComplete }) {
    const canvas = document.createElement("canvas");
    canvas.className = "firefly-canvas";
    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let width = 300;
    let height = 300;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let revealed = false;
    let revealProgress = 0;
    let rafId = null;

    const motes = Array.from({ length: 44 }, () => ({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0014,
        vy: (Math.random() - 0.5) * 0.0014,
        r: 1.0 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        cleared: false
    }));

    const resize = () => {
        const rect = container.getBoundingClientRect();
        width = Math.max(120, rect.width);
        height = Math.max(120, rect.height);
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const triggerBrush = (clientX, clientY) => {
        const rect = canvas.getBoundingClientRect();
        const nx = (clientX - rect.left) / Math.max(1, rect.width);
        const ny = (clientY - rect.top) / Math.max(1, rect.height);
        let newlyCleared = 0;
        for (const m of motes) {
            const dist = Math.hypot(m.x - nx, m.y - ny);
            if (dist < 0.26 && !m.cleared) {
                m.cleared = true;
                m.vx = (m.x - nx) * 0.025;
                m.vy = -0.012 - Math.random() * 0.012;
                newlyCleared++;
            }
        }
        if (newlyCleared > 0) {
            const clearedCount = motes.filter(m => m.cleared).length;
            revealProgress = Math.min(1, clearedCount / (motes.length * 0.55));
            container.style.setProperty("--veil-blur", `${((1 - revealProgress) * 10).toFixed(1)}px`);
            if (revealProgress >= 1 && !revealed) {
                revealAll();
            }
        }
    };

    const revealAll = () => {
        if (revealed) return;
        revealed = true;
        revealProgress = 1;
        motes.forEach(m => {
            m.cleared = true;
            m.vy = -0.014 - Math.random() * 0.014;
        });
        container.classList.add("is-revealed");
        container.style.setProperty("--veil-blur", "0px");
        onRevealComplete?.();
    };

    canvas.addEventListener("mousemove", e => triggerBrush(e.clientX, e.clientY));
    canvas.addEventListener("click", e => {
        triggerBrush(e.clientX, e.clientY);
        if (revealProgress > 0.25) revealAll();
    });
    canvas.addEventListener("touchmove", e => {
        e.preventDefault();
        if (e.touches[0]) triggerBrush(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
    canvas.addEventListener("touchstart", e => {
        e.preventDefault();
        if (e.touches[0]) triggerBrush(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    const draw = (now) => {
        const t = now * 0.001;
        ctx.clearRect(0, 0, width, height);

        if (!revealed) {
            ctx.fillStyle = `rgba(6, 7, 12, ${0.32 * (1 - revealProgress)})`;
            ctx.fillRect(0, 0, width, height);
        }

        let anyVisible = false;
        for (const m of motes) {
            m.x += m.vx;
            m.y += m.vy;

            if (!m.cleared) {
                if (m.x < 0.04 || m.x > 0.96) m.vx *= -1;
                if (m.y < 0.04 || m.y > 0.96) m.vy *= -1;
                anyVisible = true;
            } else if (m.y > -0.15) {
                anyVisible = true;
            }

            const px = m.x * width;
            const py = m.y * height;
            const glow = 0.45 + 0.55 * Math.sin(t * 2.8 + m.phase);
            const alpha = m.cleared ? Math.max(0, 1 + m.y * 2) * 0.55 : glow * 0.85;
            if (alpha <= 0.02) continue;

            ctx.fillStyle = `rgba(232, 200, 142, ${alpha})`;
            ctx.beginPath();
            ctx.arc(px, py, m.r, 0, Math.PI * 2);
            ctx.fill();
        }

        if (!revealed || anyVisible) {
            rafId = requestAnimationFrame(draw);
        }
    };
    rafId = requestAnimationFrame(draw);

    return {
        revealAll,
        cleanup: () => {
            if (rafId) cancelAnimationFrame(rafId);
        }
    };
}

export function renderMemoryArt(canvas, theme = "cafe") {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "#090b12";
    ctx.fillRect(0, 0, w, h);
    ctx.font = "italic 24px 'Cormorant Garamond', Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#dfb97a";
    ctx.fillText(theme === "cafe" ? "Iced Americano" : "Night Sky", w * 0.5, h * 0.5);
}
