/**
 * Museum-Grade Star Chart Poster Generator (PNG)
 */

export function generateKeepsakePoster(config, savedWish = "") {
    const canvas = document.createElement("canvas");
    const w = 1080;
    const h = 1440;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");

    // Warm twilight gradient sky
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, "#0b1121");
    bgGrad.addColorStop(0.55, "#14203b");
    bgGrad.addColorStop(1, "#222e4f");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Deterministic pinpoint starfield + soft rose blossoms
    for (let i = 0; i < 620; i++) {
        const x = (Math.sin(i * 127.1 + 1.3) * 0.5 + 0.5) * w;
        const y = (Math.cos(i * 311.7 + 2.1) * 0.5 + 0.5) * h;
        const r = i % 19 === 0 ? 2.0 : (i % 5 === 0 ? 1.2 : 0.75);
        ctx.fillStyle = i % 13 === 0
            ? "rgba(242,167,184,0.82)"
            : (i % 9 === 0 ? "rgba(245,207,149,0.86)" : "rgba(255,248,242,0.68)");
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    const cx = w * 0.5;
    const cy = h * 0.44;
    const radius = 360;

    // Fine warm rose-gold coordinate circles
    ctx.strokeStyle = "rgba(242, 167, 184, 0.34)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(245, 207, 149, 0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 16, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - radius - 24, cy);
    ctx.lineTo(cx + radius + 24, cy);
    ctx.moveTo(cx, cy - radius - 24);
    ctx.lineTo(cx, cy + radius + 24);
    ctx.stroke();

    const pts = config.stars.map((s) => {
        const nx = (s.yaw / 1.24) * (radius * 0.84);
        const ny = -((s.pitch - 0.22) / 0.46) * (radius * 0.42);
        return { ...s, px: cx + nx, py: cy + ny };
    });
    const ptById = new Map(pts.map(p => [p.id, p]));

    config.constellations.forEach((c, cIdx) => {
        const group = pts.filter(p => p.constellationId === c.id);
        const pairs = Array.isArray(c.edges)
            ? c.edges.map(([aId, bId]) => [ptById.get(aId), ptById.get(bId)]).filter(([a, b]) => a && b)
            : group.slice(0, -1).map((p, idx) => [p, group[idx + 1]]);
        ctx.strokeStyle = cIdx % 2 === 0
            ? "rgba(242, 167, 184, 0.72)"
            : "rgba(245, 207, 149, 0.72)";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        pairs.forEach(([a, b]) => {
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
        });
        ctx.stroke();
    });

    pts.forEach(p => {
        ctx.fillStyle = p.type === "signature" ? "#f5cf95" : "#ffe6ec";
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.type === "signature" ? 4.8 : 2.6, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(242, 167, 184, 0.92)";
    ctx.font = "500 18px 'Inter', system-ui, sans-serif";
    ctx.fillText("27 STARS  ·  SIX CONSTELLATIONS  ·  22 DECEMBER 2026", cx, 122);

    ctx.fillStyle = "#fff8f2";
    ctx.font = "italic 600 76px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(`${config.recipientName}, 23`, cx, 1005);

    ctx.fillStyle = "rgba(255, 245, 238, 0.8)";
    ctx.font = "500 20px 'Inter', system-ui, sans-serif";
    ctx.fillText("22 December 2026  ·  Kolkata", cx, 1062);

    ctx.fillStyle = "rgba(245, 207, 149, 0.9)";
    ctx.font = "500 17px 'Inter', system-ui, sans-serif";
    ctx.fillText("First Met 17 Mar 2025  ·  Proposed 26 Aug 2025", cx, 1106);

    ctx.fillStyle = "rgba(255, 245, 238, 0.86)";
    ctx.font = "italic 34px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(`“${config.finale.keepsakeDedication}”`, cx, 1185);

    if (savedWish) {
        ctx.fillStyle = "rgba(242, 167, 184, 0.94)";
        ctx.font = "400 22px 'Inter', system-ui, sans-serif";
        const trimmed = savedWish.length > 62 ? savedWish.slice(0, 59) + "..." : savedWish;
        ctx.fillText(`Your 23rd Wish: “${trimmed}”`, cx, 1236);
    }

    ctx.fillStyle = "rgba(245, 207, 149, 0.85)";
    ctx.font = "500 19px 'Inter', system-ui, sans-serif";
    ctx.fillText(`— With all my love, ${config.senderName} ♥`, cx, 1292);

    ctx.strokeStyle = "rgba(242, 167, 184, 0.28)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(44, 44, w - 88, h - 88);

    const dataUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${config.recipientName}-23rd-Sky.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return dataUrl;
}
