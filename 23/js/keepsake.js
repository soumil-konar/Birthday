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

    // Matte nocturnal sky
    ctx.fillStyle = "#06070c";
    ctx.fillRect(0, 0, w, h);

    // Deterministic pinpoint starfield
    for (let i = 0; i < 620; i++) {
        const x = (Math.sin(i * 127.1 + 1.3) * 0.5 + 0.5) * w;
        const y = (Math.cos(i * 311.7 + 2.1) * 0.5 + 0.5) * h;
        const r = i % 19 === 0 ? 1.8 : (i % 5 === 0 ? 1.1 : 0.7);
        ctx.fillStyle = i % 11 === 0 ? "rgba(223,185,122,0.82)" : "rgba(242,237,228,0.62)";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    const cx = w * 0.5;
    const cy = h * 0.44;
    const radius = 360;

    // Fine coordinate circles
    ctx.strokeStyle = "rgba(223, 185, 122, 0.34)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(242, 237, 228, 0.12)";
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
        const nx = (s.yaw / 2.2) * (radius * 0.72);
        const ny = -(s.pitch / 0.8) * (radius * 0.65);
        return { ...s, px: cx + nx, py: cy + ny + 25 };
    });

    config.constellations.forEach(c => {
        const group = pts.filter(p => p.constellationId === c.id);
        ctx.strokeStyle = "rgba(223, 185, 122, 0.45)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        group.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.px, p.py) : ctx.lineTo(p.px, p.py));
        if (c.id === "crown-23" && group.length === 3) ctx.lineTo(group[0].px, group[0].py);
        ctx.stroke();
    });

    pts.forEach(p => {
        ctx.fillStyle = p.type === "signature" ? "#dfb97a" : "#f2ede4";
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.type === "signature" ? 4.5 : 2.5, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(223, 185, 122, 0.82)";
    ctx.font = "500 18px 'JetBrains Mono', monospace";
    ctx.fillText("22°34' N  ·  88°21' E  ·  CELESTIAL PLATE XXIII", cx, 122);

    ctx.fillStyle = "#f2ede4";
    ctx.font = "500 72px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(`${config.recipientName}, XXIII`, cx, 1005);

    ctx.fillStyle = "rgba(242, 237, 228, 0.72)";
    ctx.font = "400 20px 'JetBrains Mono', monospace";
    ctx.fillText("22 DECEMBER 2026  ·  KOLKATA", cx, 1062);

    ctx.fillStyle = "rgba(223, 185, 122, 0.85)";
    ctx.font = "400 17px 'JetBrains Mono', monospace";
    ctx.fillText("FIRST MET 17 MAR 2025  ·  PROPOSED 26 AUG 2025", cx, 1106);

    ctx.fillStyle = "rgba(242, 237, 228, 0.78)";
    ctx.font = "italic 32px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(`“${config.finale.keepsakeDedication}”`, cx, 1185);

    if (savedWish) {
        ctx.fillStyle = "rgba(223, 185, 122, 0.88)";
        ctx.font = "400 21px 'Inter', system-ui, sans-serif";
        const trimmed = savedWish.length > 62 ? savedWish.slice(0, 59) + "..." : savedWish;
        ctx.fillText(`Wish: “${trimmed}”`, cx, 1236);
    }

    ctx.fillStyle = "rgba(242, 237, 228, 0.68)";
    ctx.font = "400 18px 'JetBrains Mono', monospace";
    ctx.fillText(`— ${config.senderName.toUpperCase()}`, cx, 1292);

    ctx.strokeStyle = "rgba(242, 237, 228, 0.16)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(44, 44, w - 88, h - 88);

    const dataUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${config.recipientName}-Plate-XXIII.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return dataUrl;
}
