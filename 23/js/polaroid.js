/**
 * Interactive 3D Polaroid & Firefly Stardust Reveal
 * - Supports real photo + interactive firefly reveal veil
 * - Supports 3D tilt sheen on pointer/touch move
 * - Draws bespoke celestial illustrations when a memory slot has no photo yet
 */

export function attachTiltEffect(el) {
    const updateTilt = (clientX, clientY) => {
        const rect = el.getBoundingClientRect();
        const nx = (clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-ny * 12).toFixed(2)}deg) rotateY(${(nx * 14).toFixed(2)}deg) scale(1.015)`;
        el.style.setProperty("--glare-x", `${((nx + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty("--glare-y", `${((ny + 0.5) * 100).toFixed(1)}%`);
    };

    const reset = () => {
        el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
    };

    el.addEventListener("mousemove", e => updateTilt(e.clientX, e.clientY));
    el.addEventListener("mouseleave", reset);
    el.addEventListener("touchmove", e => {
        if (e.touches[0]) updateTilt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    el.addEventListener("touchend", reset);
}

/**
 * Renders the interactive Firefly Veil overlay over a photo container.
 * Returns a cleanup() function when the modal closes.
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

    const fireflies = Array.from({ length: 78 }, () => ({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0022,
        vy: (Math.random() - 0.5) * 0.0022,
        r: 2 + Math.random() * 4.5,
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
        for (const f of fireflies) {
            const dist = Math.hypot(f.x - nx, f.y - ny);
            if (dist < 0.24 && !f.cleared) {
                f.cleared = true;
                f.vx = (f.x - nx) * 0.035;
                f.vy = -0.015 - Math.random() * 0.015;
                newlyCleared++;
            }
        }
        if (newlyCleared > 0) {
            const clearedCount = fireflies.filter(f => f.cleared).length;
            revealProgress = Math.min(1, clearedCount / (fireflies.length * 0.65));
            container.style.setProperty("--veil-blur", `${((1 - revealProgress) * 14).toFixed(1)}px`);
            container.style.setProperty("--veil-dim", `${(0.45 * (1 - revealProgress)).toFixed(2)}`);
            if (revealProgress >= 1 && !revealed) {
                revealAll();
            }
        }
    };

    const revealAll = () => {
        if (revealed) return;
        revealed = true;
        revealProgress = 1;
        fireflies.forEach(f => {
            f.cleared = true;
            f.vy = -0.018 - Math.random() * 0.02;
        });
        container.classList.add("is-revealed");
        container.style.setProperty("--veil-blur", "0px");
        container.style.setProperty("--veil-dim", "0");
        onRevealComplete?.();
    };

    canvas.addEventListener("mousemove", e => triggerBrush(e.clientX, e.clientY));
    canvas.addEventListener("click", e => {
        triggerBrush(e.clientX, e.clientY);
        if (revealProgress > 0.35) revealAll();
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
            ctx.fillStyle = `rgba(10, 7, 24, ${0.42 * (1 - revealProgress)})`;
            ctx.fillRect(0, 0, width, height);
        }

        let anyVisible = false;
        for (const f of fireflies) {
            f.x += f.vx;
            f.y += f.vy;

            if (!f.cleared) {
                if (f.x < 0.04 || f.x > 0.96) f.vx *= -1;
                if (f.y < 0.04 || f.y > 0.96) f.vy *= -1;
                anyVisible = true;
            } else if (f.y > -0.15) {
                anyVisible = true;
            }

            const px = f.x * width;
            const py = f.y * height;
            const glow = 0.55 + 0.45 * Math.sin(t * 3.5 + f.phase);
            const alpha = f.cleared ? Math.max(0, 1 + f.y * 2) * 0.65 : glow;
            if (alpha <= 0.02) continue;

            const rad = f.r * (f.cleared ? 1.5 : 2.6);
            const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
            g.addColorStop(0, `rgba(255, 246, 204, ${alpha})`);
            g.addColorStop(0.35, `rgba(255, 195, 118, ${alpha * 0.65})`);
            g.addColorStop(1, "rgba(255, 170, 90, 0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(px, py, rad, 0, Math.PI * 2);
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

/**
 * Generates atmospheric bespoke artwork for memory slots without a custom photo yet.
 */
export function renderMemoryArt(canvas, theme = "cafe") {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    if (theme === "cafe") {
        bg.addColorStop(0, "#120c24");
        bg.addColorStop(0.55, "#261738");
        bg.addColorStop(1, "#3d2238");
    } else {
        bg.addColorStop(0, "#050616");
        bg.addColorStop(0.55, "#151234");
        bg.addColorStop(1, "#2a1637");
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Stars
    for (let i = 0; i < 65; i++) {
        const x = (Math.sin(i * 93.1) * 0.5 + 0.5) * w;
        const y = (Math.cos(i * 47.7) * 0.5 + 0.5) * h * 0.68;
        const r = (i % 5 === 0) ? 2 : 1;
        ctx.fillStyle = i % 3 === 0 ? "rgba(255,217,160,0.85)" : "rgba(255,255,255,0.75)";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    if (theme === "cafe") {
        // String fairy lights arc
        ctx.strokeStyle = "rgba(255, 224, 166, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.18);
        ctx.quadraticCurveTo(w * 0.5, h * 0.34, w, h * 0.16);
        ctx.stroke();

        for (let i = 1; i <= 7; i++) {
            const t = i / 8;
            const bx = t * w;
            const by = (1 - t) * (1 - t) * (h * 0.18) + 2 * (1 - t) * t * (h * 0.34) + t * t * (h * 0.16);
            const glow = ctx.createRadialGradient(bx, by, 0, bx, by, 22);
            glow.addColorStop(0, "rgba(255, 245, 200, 0.95)");
            glow.addColorStop(1, "rgba(255, 190, 110, 0)");
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(bx, by, 22, 0, Math.PI * 2);
            ctx.fill();
        }

        // Two iced americanos on a warm cafe table
        ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
        ctx.fillRect(0, h * 0.72, w, h * 0.28);
        [w * 0.37, w * 0.63].forEach((gx, idx) => {
            ctx.fillStyle = "rgba(255,255,255,0.16)";
            ctx.strokeStyle = "rgba(255,230,200,0.45)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(gx - 22, h * 0.56, 44, 68, 8);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = idx === 0 ? "rgba(74, 42, 24, 0.85)" : "rgba(185, 118, 88, 0.78)";
            ctx.beginPath();
            ctx.roundRect(gx - 18, h * 0.61, 36, 48, 6);
            ctx.fill();

            // Straw
            ctx.strokeStyle = idx === 0 ? "#ffd6a5" : "#ff8fab";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(gx + 6, h * 0.65);
            ctx.lineTo(gx + 16, h * 0.48);
            ctx.stroke();
        });
    } else {
        // Floating sky lanterns + glowing "23" crescent moon
        const lanterns = [
            { x: w * 0.28, y: h * 0.44, s: 0.9 },
            { x: w * 0.52, y: h * 0.28, s: 1.25 },
            { x: w * 0.72, y: h * 0.48, s: 0.85 },
            { x: w * 0.42, y: h * 0.58, s: 0.75 }
        ];
        lanterns.forEach(l => {
            const g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, 44 * l.s);
            g.addColorStop(0, "rgba(255, 232, 165, 0.92)");
            g.addColorStop(0.45, "rgba(255, 145, 92, 0.36)");
            g.addColorStop(1, "rgba(255, 120, 75, 0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(l.x, l.y, 44 * l.s, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "rgba(255, 215, 140, 0.95)";
            ctx.beginPath();
            ctx.roundRect(l.x - 11 * l.s, l.y - 15 * l.s, 22 * l.s, 28 * l.s, 5);
            ctx.fill();
        });

        ctx.font = "600 42px 'Cormorant Garamond', Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(255, 228, 178, 0.9)";
        ctx.fillText("23", w * 0.5, h * 0.8);
    }
}
