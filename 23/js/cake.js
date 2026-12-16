/**
 * Twenty-Three Real-Flame Candles in Nocturnal Darkness
 * - Replaces cartoon vector shapes with 23 fine incandescent candle flames
 *   arranged in two quiet arcs over an obsidian-and-brass silhouette.
 * - Responds realistically to mic breath or hold input with smoke wisps.
 */

export class BirthdayCakeCanvas {
    constructor(canvas, { onExtinguished } = {}) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.onExtinguished = onExtinguished;

        this.width = 340;
        this.height = 280;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);

        this.windLevel = 0;
        this.blowProgress = 0;
        this.extinguished = false;
        this.rafId = null;

        this.candles = this._createCandles();
        this.smoke = [];
        this.embers = [];
        this.resize();
    }

    _createCandles() {
        const list = [];
        // Back arc: 11 candles, Front arc: 12 candles = 23 candles
        const rows = [
            { count: 11, y: 126, spread: 164, height: 34 },
            { count: 12, y: 174, spread: 210, height: 38 }
        ];
        let idx = 0;
        rows.forEach((row) => {
            for (let i = 0; i < row.count; i++) {
                const frac = row.count === 1 ? 0.5 : i / (row.count - 1);
                const x = 170 + (frac - 0.5) * row.spread;
                const arcY = row.y + Math.sin(frac * Math.PI) * 14;
                list.push({
                    id: idx++,
                    x,
                    y: arcY,
                    height: row.height,
                    lit: true,
                    threshold: 0.1 + (idx / 23) * 0.86,
                    phase: Math.random() * Math.PI * 2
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
        for (let i = 0; i < 28; i++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 0.8 + Math.random() * 2.4;
            this.embers.push({
                x: 170 + (Math.random() - 0.5) * 180,
                y: 120 + (Math.random() - 0.5) * 50,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 1.2,
                life: 0,
                maxLife: 45 + Math.random() * 30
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
                x: x + (Math.random() - 0.5) * 3,
                y,
                vx: (Math.random() - 0.5) * 0.35 + 0.12,
                vy: -(0.55 + Math.random() * 0.6),
                r: 1.5 + Math.random() * 2.5,
                life: 0,
                maxLife: 60 + Math.random() * 35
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
        const bg = ctx.createLinearGradient(0, 0, 0, this.height);
        bg.addColorStop(0, "#0b1121");
        bg.addColorStop(1, "#182342");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, this.width, this.height);

        const litCount = this.candles.filter(c => c.lit).length;
        if (litCount > 0) {
            const glow = ctx.createRadialGradient(170, 128, 8, 170, 128, 170);
            const intensity = (litCount / 23) * (0.24 + Math.sin(t * 4.5) * 0.02);
            glow.addColorStop(0, `rgba(245, 207, 149, ${intensity})`);
            glow.addColorStop(0.55, `rgba(242, 167, 184, ${intensity * 0.35})`);
            glow.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, this.width, this.height);
        }

        // Warm twilight & rose-gold platter
        ctx.strokeStyle = "rgba(242, 167, 184, 0.42)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(170, 212, 128, 22, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#121b33";
        ctx.beginPath();
        ctx.ellipse(170, 212, 127, 21, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "italic 600 17px 'Cormorant Garamond', Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(245, 207, 149, 0.85)";
        ctx.fillText("Make a Wish · 23 ♥", 170, 252);

        // 23 thin ivory wax candles & realistic incandescent flames
        for (const c of this.candles) {
            ctx.fillStyle = "#e8dfd1";
            ctx.fillRect(c.x - 1.5, c.y - c.height, 3, c.height);

            // Subtle shadow side on candle
            ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
            ctx.fillRect(c.x, c.y - c.height, 1.5, c.height);

            // Wick
            ctx.strokeStyle = "#3a3430";
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(c.x, c.y - c.height);
            ctx.lineTo(c.x, c.y - c.height - 3.5);
            ctx.stroke();

            if (c.lit) {
                const sway = Math.sin(t * (8 + this.windLevel * 16) + c.phase) * (0.9 + this.windLevel * 5.8) + this.windLevel * 4;
                const fx = c.x + sway;
                const fy = c.y - c.height - 10;

                // Soft warm candle halo
                const aura = ctx.createRadialGradient(fx, fy, 0, fx, fy, 15);
                aura.addColorStop(0, "rgba(255, 226, 158, 0.55)");
                aura.addColorStop(0.5, "rgba(223, 155, 78, 0.16)");
                aura.addColorStop(1, "rgba(0, 0, 0, 0)");
                ctx.fillStyle = aura;
                ctx.beginPath();
                ctx.arc(fx, fy, 15, 0, Math.PI * 2);
                ctx.fill();

                // Amber outer flame tear
                ctx.fillStyle = "#f2b866";
                ctx.beginPath();
                ctx.moveTo(c.x, c.y - c.height - 3);
                ctx.quadraticCurveTo(fx - 3, fy, fx, fy - 7);
                ctx.quadraticCurveTo(fx + 3, fy, c.x, c.y - c.height - 3);
                ctx.fill();

                // Bright incandescent core
                ctx.fillStyle = "#fff9eb";
                ctx.beginPath();
                ctx.ellipse(c.x + sway * 0.45, c.y - c.height - 7, 1.2, 3.2, sway * 0.08, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Smoke wisps
        this.smoke = this.smoke.filter(s => {
            s.life++;
            s.x += s.vx + Math.sin(t * 3.5 + s.y * 0.1) * 0.22;
            s.y += s.vy;
            s.r += 0.06;
            const alpha = Math.max(0, (1 - s.life / s.maxLife) * 0.3);
            ctx.fillStyle = `rgba(215, 212, 206, ${alpha})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
            return s.life < s.maxLife;
        });

        // Embers on extinguish
        this.embers = this.embers.filter(sp => {
            sp.life++;
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vy += 0.04;
            const alpha = Math.max(0, 1 - sp.life / sp.maxLife);
            ctx.fillStyle = `rgba(223, 185, 122, ${alpha})`;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 1.4, 0, Math.PI * 2);
            ctx.fill();
            return sp.life < sp.maxLife;
        });
    }
}
