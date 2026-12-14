/**
 * Interactive 23-Candles Celestial Birthday Cake
 * - 3-tier starry midnight-gold birthday cake with 23 flickering candles
 * - Responds in real time to microphone windLevel / blowProgress
 * - Emits smoke curls when extinguished and triggers finale fireworks
 */

export class BirthdayCakeCanvas {
    constructor(canvas, { onExtinguished } = {}) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.onExtinguished = onExtinguished;

        this.width = 340;
        this.height = 290;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);

        this.windLevel = 0;
        this.blowProgress = 0;
        this.extinguished = false;
        this.rafId = null;

        this.candles = this._createCandles();
        this.smoke = [];
        this.sparks = [];
        this.resize();
    }

    _createCandles() {
        const list = [];
        // Top tier: 7 candles, middle tier: 8 candles, bottom crown: 8 candles = 23 candles!
        const rows = [
            { count: 7, y: 102, spread: 86 },
            { count: 8, y: 146, spread: 132 },
            { count: 8, y: 194, spread: 178 }
        ];
        let idx = 0;
        rows.forEach((row, rIdx) => {
            for (let i = 0; i < row.count; i++) {
                const frac = row.count === 1 ? 0.5 : i / (row.count - 1);
                const x = 170 + (frac - 0.5) * row.spread;
                const arcY = row.y + Math.sin(frac * Math.PI) * 5;
                list.push({
                    id: idx++,
                    x,
                    y: arcY,
                    height: 22 - rIdx * 1.5,
                    lit: true,
                    threshold: 0.12 + (idx / 23) * 0.85,
                    phase: Math.random() * Math.PI * 2,
                    color: idx % 2 === 0 ? "#ffd9a0" : "#ff8fab"
                });
            }
        });
        return list;
    }

    resize() {
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.canvas.width = Math.floor(this.width * this.dpr);
        this.canvas.height = Math.floor(this.height * this.dpr);
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    setBlowState(windLevel, blowProgress) {
        this.windLevel = windLevel;
        this.blowProgress = blowProgress;

        if (!this.extinguished) {
            for (const c of this.candles) {
                if (c.lit && blowProgress >= c.threshold) {
                    c.lit = false;
                    this._emitSmoke(c.x, c.y - c.height - 6);
                }
            }
            if (blowProgress >= 1) {
                this.extinguishAll();
            }
        }
    }

    extinguishAll() {
        if (this.extinguished) return;
        this.extinguished = true;
        this.blowProgress = 1;
        this.candles.forEach(c => {
            if (c.lit) {
                c.lit = false;
                this._emitSmoke(c.x, c.y - c.height - 6);
            }
        });
        // Gold sparks burst around the cake
        for (let i = 0; i < 42; i++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 1 + Math.random() * 3.5;
            this.sparks.push({
                x: 170 + (Math.random() - 0.5) * 140,
                y: 120 + (Math.random() - 0.5) * 60,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 1.5,
                life: 0,
                maxLife: 50 + Math.random() * 35
            });
        }
        this.onExtinguished?.();
    }

    relight() {
        this.extinguished = false;
        this.windLevel = 0;
        this.blowProgress = 0;
        this.candles.forEach(c => { c.lit = true; });
    }

    _emitSmoke(x, y) {
        for (let i = 0; i < 6; i++) {
            this.smoke.push({
                x: x + (Math.random() - 0.5) * 4,
                y,
                vx: (Math.random() - 0.5) * 0.4 + 0.15,
                vy: -(0.6 + Math.random() * 0.7),
                r: 2 + Math.random() * 3,
                life: 0,
                maxLife: 55 + Math.random() * 35
            });
        }
    }

    start() {
        if (this.rafId) return;
        const loop = (now) => {
            this._render(now * 0.001);
            this.rafId = requestAnimationFrame(loop);
        };
        this.rafId = requestAnimationFrame(loop);
    }

    stop() {
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    }

    _render(t) {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.width, this.height);

        // Soft ambient candlelight glow behind cake
        const litCount = this.candles.filter(c => c.lit).length;
        if (litCount > 0) {
            const glow = ctx.createRadialGradient(170, 125, 10, 170, 125, 155);
            const intensity = (litCount / 23) * (0.28 + Math.sin(t * 5) * 0.03);
            glow.addColorStop(0, `rgba(255, 200, 115, ${intensity})`);
            glow.addColorStop(0.55, `rgba(255, 130, 165, ${intensity * 0.45})`);
            glow.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, this.width, this.height);
        }

        // Cake pedestal plate
        ctx.fillStyle = "rgba(255, 224, 160, 0.22)";
        ctx.beginPath();
        ctx.ellipse(170, 250, 132, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 224, 160, 0.55)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Cake Tiers (bottom -> middle -> top)
        const tiers = [
            { x: 64, y: 196, w: 212, h: 48, topColor: "#33204a", bodyColor: "#241438", trim: "#ffd9a0" },
            { x: 92, y: 148, w: 156, h: 48, topColor: "#42275c", bodyColor: "#2c1844", trim: "#ff8fab" },
            { x: 118, y: 102, w: 104, h: 46, topColor: "#543072", bodyColor: "#361e52", trim: "#ffd9a0" }
        ];

        tiers.forEach(tier => {
            // Tier body
            const grad = ctx.createLinearGradient(tier.x, tier.y, tier.x + tier.w, tier.y);
            grad.addColorStop(0, tier.bodyColor);
            grad.addColorStop(0.5, tier.topColor);
            grad.addColorStop(1, tier.bodyColor);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.roundRect(tier.x, tier.y, tier.w, tier.h, [10, 10, 14, 14]);
            ctx.fill();

            // Frosting gold/rose rim
            ctx.strokeStyle = tier.trim;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(tier.x + 6, tier.y + 8);
            for (let sx = tier.x + 6; sx <= tier.x + tier.w - 6; sx += 14) {
                ctx.quadraticCurveTo(sx + 7, tier.y + 18, Math.min(tier.x + tier.w - 6, sx + 14), tier.y + 8);
            }
            ctx.stroke();
        });

        // Glowing "23" crest on the top tier
        ctx.save();
        ctx.font = "700 22px 'Cormorant Garamond', Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffe5ad";
        ctx.shadowColor = "rgba(255, 214, 138, 0.8)";
        ctx.shadowBlur = 10;
        ctx.fillText("23", 170, 135);
        ctx.restore();

        // Draw 23 candles
        for (const c of this.candles) {
            // Candle stick
            ctx.fillStyle = c.color;
            ctx.beginPath();
            ctx.roundRect(c.x - 2.3, c.y - c.height, 4.6, c.height, 2);
            ctx.fill();

            // Wick
            ctx.strokeStyle = "#221";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(c.x, c.y - c.height);
            ctx.lineTo(c.x, c.y - c.height - 3.5);
            ctx.stroke();

            if (c.lit) {
                const sway = Math.sin(t * (9 + this.windLevel * 18) + c.phase) * (1.2 + this.windLevel * 6.5) + this.windLevel * 4.5;
                const fx = c.x + sway;
                const fy = c.y - c.height - 9;

                // Outer flame aura
                const aura = ctx.createRadialGradient(fx, fy, 0, fx, fy, 11);
                aura.addColorStop(0, "rgba(255, 240, 175, 0.85)");
                aura.addColorStop(1, "rgba(255, 135, 70, 0)");
                ctx.fillStyle = aura;
                ctx.beginPath();
                ctx.arc(fx, fy, 11, 0, Math.PI * 2);
                ctx.fill();

                // Flame tear
                ctx.fillStyle = "#fff6cc";
                ctx.beginPath();
                ctx.moveTo(c.x, c.y - c.height - 3);
                ctx.quadraticCurveTo(fx - 3.5, fy, fx, fy - 6);
                ctx.quadraticCurveTo(fx + 3.5, fy, c.x, c.y - c.height - 3);
                ctx.fill();
            }
        }

        // Smoke particles
        this.smoke = this.smoke.filter(s => {
            s.life++;
            s.x += s.vx + Math.sin(t * 4 + s.y * 0.1) * 0.25;
            s.y += s.vy;
            s.r += 0.08;
            const alpha = Math.max(0, (1 - s.life / s.maxLife) * 0.35);
            ctx.fillStyle = `rgba(215, 215, 235, ${alpha})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
            return s.life < s.maxLife;
        });

        // Gold celebration sparks
        this.sparks = this.sparks.filter(sp => {
            sp.life++;
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vy += 0.05;
            const alpha = Math.max(0, 1 - sp.life / sp.maxLife);
            ctx.fillStyle = `rgba(255, 224, 150, ${alpha})`;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
            return sp.life < sp.maxLife;
        });
    }
}
