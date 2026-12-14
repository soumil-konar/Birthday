/**
 * Keepsake Star Map Poster Generator
 * Renders a crisp high-resolution personalized poster ("Pritha's 23rd Sky")
 * onto an offscreen canvas and triggers a PNG download.
 */

export function generateKeepsakePoster(config, savedWish = "") {
    const canvas = document.createElement("canvas");
    const w = 1080;
    const h = 1440;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");

    // 1. Midnight velvet cosmos background
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#04030c");
    bg.addColorStop(0.5, "#0d0924");
    bg.addColorStop(1, "#1b102d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle nebula glow
    const neb = ctx.createRadialGradient(w * 0.5, h * 0.44, 20, w * 0.5, h * 0.44, 460);
    neb.addColorStop(0, "rgba(255, 143, 171, 0.18)");
    neb.addColorStop(0.45, "rgba(157, 141, 241, 0.14)");
    neb.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, w, h);

    // 2. Deterministic starry field
    for (let i = 0; i < 650; i++) {
        const x = (Math.sin(i * 127.1 + 1.3) * 0.5 + 0.5) * w;
        const y = (Math.cos(i * 311.7 + 2.1) * 0.5 + 0.5) * h;
        const r = i % 17 === 0 ? 2.4 : (i % 4 === 0 ? 1.4 : 0.8);
        ctx.fillStyle = i % 9 === 0 ? "rgba(255,217,160,0.85)" : "rgba(255,255,255,0.68)";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    // 3. Celestial Circular Frame
    const cx = w * 0.5;
    const cy = h * 0.45;
    const radius = 370;

    ctx.strokeStyle = "rgba(255, 217, 160, 0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 143, 171, 0.22)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 8]);
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4. Plot the 5 Constellations & 23 Stars inside the circle
    const cColors = new Map(config.constellations.map(c => [c.id, c.color]));
    const pts = config.stars.map((s) => {
        // Normalize yaw (-PI..PI) and pitch (-0.4..0.7) inside the circle
        const nx = (s.yaw / 2.2) * (radius * 0.72);
        const ny = -(s.pitch / 0.8) * (radius * 0.65);
        return {
            ...s,
            px: cx + nx,
            py: cy + ny + 25,
            color: cColors.get(s.constellationId) || "#ffd9a0"
        };
    });

    // Connect constellation lines
    config.constellations.forEach(c => {
        const group = pts.filter(p => p.constellationId === c.id);
        ctx.strokeStyle = c.color;
        ctx.globalAlpha = 0.52;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        group.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.px, p.py);
            else ctx.lineTo(p.px, p.py);
        });
        if (c.id === "crown-23" && group.length === 3) {
            ctx.lineTo(group[0].px, group[0].py);
        }
        ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // Draw stars
    pts.forEach(p => {
        const sz = p.type === "signature" ? 18 : 9;
        const g = ctx.createRadialGradient(p.px, p.py, 0, p.px, p.py, sz);
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.35, p.color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.px, p.py, sz, 0, Math.PI * 2);
        ctx.fill();
    });

    // 5. Typography
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255, 217, 160, 0.85)";
    ctx.font = "500 22px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("TWENTY-THREE CONSTELLATIONS OF US", cx, 130);

    ctx.fillStyle = "#ffffff";
    ctx.font = "600 76px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(`${config.recipientName} • XXIII`, cx, 1020);

    ctx.fillStyle = "rgba(255, 194, 211, 0.9)";
    ctx.font = "400 28px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("DECEMBER 22, 2026  •  KOLKATA SKY", cx, 1078);

    ctx.fillStyle = "rgba(255, 217, 160, 0.78)";
    ctx.font = "500 20px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("FIRST MET MAR 17, 2025  •  PROPOSED AUG 26, 2025", cx, 1118);

    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    ctx.font = "italic 34px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(`“${config.finale.keepsakeDedication}”`, cx, 1185);

    if (savedWish) {
        ctx.fillStyle = "rgba(255, 194, 211, 0.88)";
        ctx.font = "400 24px 'Plus Jakarta Sans', system-ui, sans-serif";
        const trimmed = savedWish.length > 62 ? savedWish.slice(0, 59) + "..." : savedWish;
        ctx.fillText(`Wish: “${trimmed}”`, cx, 1234);
    }

    ctx.fillStyle = "rgba(255, 217, 160, 0.8)";
    ctx.font = "500 24px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(`With love, ${config.senderName}`, cx, 1285);

    // Thin outer border
    ctx.strokeStyle = "rgba(255, 217, 160, 0.25)";
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, w - 84, h - 84);

    // Trigger download
    const dataUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${config.recipientName}-23rd-Sky.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return dataUrl;
}
