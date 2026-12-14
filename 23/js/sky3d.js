/**
 * 3D Celestial Observatory Engine ("Pritha · XXIII")
 * Crisp multi-magnitude pinpoint starfield, subtle coordinate meridians,
 * tungsten bokeh embers, PRITHA star-calligraphy, lanterns, and fireworks.
 */

export class Sky3DEngine {
    constructor({ canvas, config, audio, onStarSelect, onStarHover, onSkyTap }) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.config = config;
        this.audio = audio;
        this.onStarSelect = onStarSelect;
        this.onStarHover = onStarHover;
        this.onSkyTap = onSkyTap;

        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);

        this.camera = {
            yaw: -0.35,
            pitch: 0.08,
            targetYaw: -0.35,
            targetPitch: 0.08,
            fov: 66,
            targetFov: 66,
            parallaxX: 0,
            parallaxY: 0,
            autoDrift: true,
            warpSpeed: 0
        };

        this.ignited = false;
        this.lanternMode = false;
        this.sneakPeekActive = false;
        this.sneakPeekIds = new Set();
        this.visitedIds = new Set();
        this.nameFullyLit = false;
        this.hoveredStar = null;
        this.focusedStarId = null;

        this.bgStars = [];
        this.motes = [];
        this.petals = [];
        this.shootingStars = [];
        this.lanterns = [];
        this.fireworks = [];
        this.burstParticles = [];
        this.interactiveStars = [];
        this.constellationEdges = [];
        this.nameGlyphs = [];
        this.meridianRings = [];
        this.projectedStars = [];

        this.pointer = {
            down: false,
            startX: 0,
            startY: 0,
            lastX: 0,
            lastY: 0,
            moved: 0,
            x: -9999,
            y: -9999
        };

        this.sprites = {};
        this.nebulaBlobs = [];
        this.lastFrameTime = performance.now();

        this._buildSprites();
        this._buildUniverse();
        this._bindEvents();
        this.resize();
    }

    _buildSprites() {
        const specs = {
            brass: ["rgba(255,246,228,0.98)", "rgba(245,207,149,0.44)", "rgba(242,167,184,0)"],
            ivory: ["rgba(255,252,248,0.96)", "rgba(228,232,244,0.34)", "rgba(218,224,238,0)"],
            rose: ["rgba(255,242,246,0.96)", "rgba(242,167,184,0.42)", "rgba(242,167,184,0)"],
            lantern: ["rgba(255,238,198,0.96)", "rgba(240,174,104,0.44)", "rgba(218,122,74,0)"]
        };
        Object.entries(specs).forEach(([key, stops]) => {
            const c = document.createElement("canvas");
            c.width = 48;
            c.height = 48;
            const cx = c.getContext("2d");
            const g = cx.createRadialGradient(24, 24, 0, 24, 24, 24);
            g.addColorStop(0, stops[0]);
            g.addColorStop(0.28, stops[1]);
            g.addColorStop(1, stops[2]);
            cx.fillStyle = g;
            cx.fillRect(0, 0, 48, 48);
            this.sprites[key] = c;
        });
    }

    _sphericalToWorld(yaw, pitch, dist) {
        const cp = Math.cos(pitch);
        return {
            x: dist * cp * Math.sin(yaw),
            y: dist * Math.sin(pitch),
            z: dist * cp * Math.cos(yaw)
        };
    }

    _buildUniverse() {
        // 1. Crisp multi-magnitude astronomical stars
        const tints = ["#f6f2ea", "#f6f2ea", "#e8edf8", "#f0dec0", "#e3c5c8"];
        const bgCount = Math.min(this.width, this.height) < 640 ? 1150 : 2100;
        for (let i = 0; i < bgCount; i++) {
            const u = Math.random();
            const v = Math.random();
            const yaw = u * Math.PI * 2 - Math.PI;
            const pitch = Math.asin(2 * v - 1) * 0.94;
            const dist = 560 + Math.random() * 540;
            const pos = this._sphericalToWorld(yaw, pitch, dist);
            this.bgStars.push({
                ...pos,
                size: Math.random() < 0.08 ? 1.9 + Math.random() * 0.85 : 0.85 + Math.random() * 1.0,
                color: tints[Math.floor(Math.random() * tints.length)],
                phase: Math.random() * Math.PI * 2,
                speed: 0.6 + Math.random() * 1.8,
                alpha: 0.42 + Math.random() * 0.58
            });
        }

        // 2. Luminous deep-twilight atmospheric band (inspired by rooftop sky)
        const nebulaSpecs = [
            { yaw: -0.6, pitch: 0.12, dist: 760, r: 460, color: "rgba(48, 66, 114, 0.34)" },
            { yaw: 0.8, pitch: 0.18, dist: 760, r: 480, color: "rgba(86, 68, 92, 0.22)" },
            { yaw: 1.9, pitch: 0.1, dist: 760, r: 460, color: "rgba(44, 70, 104, 0.28)" },
            { yaw: -1.7, pitch: 0.2, dist: 760, r: 470, color: "rgba(58, 58, 102, 0.26)" },
            { yaw: 0.0, pitch: 0.55, dist: 720, r: 490, color: "rgba(128, 98, 62, 0.22)" }
        ];
        this.nebulaBlobs = nebulaSpecs.map(n => ({
            ...n,
            ...this._sphericalToWorld(n.yaw, n.pitch, n.dist)
        }));

        // 3. Astronomical coordinate meridian rings (subtle observatory plate lines)
        [-0.2, 0.15, 0.5].forEach(pitch => {
            const ring = [];
            for (let a = 0; a <= 48; a++) {
                const yaw = (a / 48) * Math.PI * 2 - Math.PI;
                ring.push(this._sphericalToWorld(yaw, pitch, 600));
            }
            this.meridianRings.push(ring);
        });

        // 4. Warm tungsten floating motes & rising rose petals (from your 22nd heart tree)
        for (let i = 0; i < 28; i++) {
            this.motes.push(this._makeMote(true));
            this.petals.push(this._makePetal(true));
        }

        // 5. Interactive 23 stars from config
        const constellationMap = new Map(this.config.constellations.map(c => [c.id, c]));
        this.interactiveStars = this.config.stars.map(star => {
            const world = this._sphericalToWorld(star.yaw, star.pitch, star.dist);
            const cInfo = constellationMap.get(star.constellationId);
            return {
                ...star,
                ...world,
                color: cInfo ? cInfo.color : "#dfb97a",
                pulsePhase: Math.random() * Math.PI * 2
            };
        });

        // 6. Constellation edges
        this.config.constellations.forEach(c => {
            const stars = this.interactiveStars.filter(s => s.constellationId === c.id);
            for (let i = 0; i < stars.length - 1; i++) {
                this.constellationEdges.push({
                    constellationId: c.id,
                    color: c.color,
                    a: stars[i],
                    b: stars[i + 1]
                });
            }
            if (c.id === "crown-23" && stars.length === 3) {
                this.constellationEdges.push({
                    constellationId: c.id,
                    color: c.color,
                    a: stars[2],
                    b: stars[0]
                });
            }
        });

        // 7. Celestial calligraphy spelling PRITHA high in the sky
        this._buildNameConstellation((this.config.recipientName || "PRITHA").toUpperCase());
    }

    _buildNameConstellation(name) {
        const glyphs = {
            P: [[[0,0],[0,1],[0.6,1],[0.7,0.75],[0.6,0.5],[0,0.5]]],
            R: [[[0,0],[0,1],[0.6,1],[0.7,0.75],[0.6,0.5],[0,0.5]], [[0.3,0.5],[0.75,0]]],
            I: [[[0.1,1],[0.6,1]], [[0.35,1],[0.35,0]], [[0.1,0],[0.6,0]]],
            T: [[[0,1],[0.75,1]], [[0.375,1],[0.375,0]]],
            H: [[[0,0],[0,1]], [[0.7,0],[0.7,1]], [[0,0.5],[0.7,0.5]]],
            A: [[[0,0],[0.35,1],[0.7,0]], [[0.14,0.38],[0.56,0.38]]]
        };
        const letters = [...name].filter(ch => glyphs[ch]);
        const letterSpacing = 0.145;
        const totalSpan = (letters.length - 1) * letterSpacing;
        const startYaw = -totalSpan * 0.5 - 0.04;
        const basePitch = 0.56;
        const scaleYaw = 0.092;
        const scalePitch = 0.105;

        this.nameGlyphs = [];
        letters.forEach((ch, idx) => {
            const ox = startYaw + idx * letterSpacing;
            const strokes = glyphs[ch].map(stroke =>
                stroke.map(([lx, ly]) =>
                    this._sphericalToWorld(ox + lx * scaleYaw, basePitch + ly * scalePitch, 540)
                )
            );
            this.nameGlyphs.push({ ch, strokes });
        });
    }

    _makeMote(randomHeight = false) {
        return {
            yaw: (Math.random() - 0.5) * Math.PI * 2,
            pitch: randomHeight ? (-0.52 + Math.random() * 1.05) : -0.56,
            dist: 260 + Math.random() * 240,
            vy: 0.032 + Math.random() * 0.04,
            swayFreq: 0.7 + Math.random() * 1.2,
            swayAmp: 0.012 + Math.random() * 0.02,
            size: 1.4 + Math.random() * 1.8,
            phase: Math.random() * Math.PI * 2
        };
    }

    _makePetal(randomHeight = false) {
        const roseTints = [
            "rgba(242, 167, 184, 0.72)",
            "rgba(247, 194, 206, 0.65)",
            "rgba(235, 146, 168, 0.62)",
            "rgba(248, 214, 186, 0.58)"
        ];
        return {
            yaw: (Math.random() - 0.5) * Math.PI * 2,
            pitch: randomHeight ? (-0.52 + Math.random() * 1.15) : -0.58,
            dist: 250 + Math.random() * 230,
            vy: 0.024 + Math.random() * 0.032,
            swayFreq: 0.8 + Math.random() * 1.1,
            swayAmp: 0.02 + Math.random() * 0.025,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.9,
            size: 2.8 + Math.random() * 2.4,
            color: roseTints[Math.floor(Math.random() * roseTints.length)],
            phase: Math.random() * Math.PI * 2
        };
    }

    _bindEvents() {
        window.addEventListener("resize", () => this.resize());

        const onDown = (x, y) => {
            this.pointer.down = true;
            this.pointer.startX = x;
            this.pointer.startY = y;
            this.pointer.lastX = x;
            this.pointer.lastY = y;
            this.pointer.moved = 0;
            this.camera.autoDrift = false;
        };

        const onMove = (x, y) => {
            this.pointer.x = x;
            this.pointer.y = y;

            this.camera.parallaxX = (x / Math.max(1, this.width) - 0.5) * 0.035;
            this.camera.parallaxY = (y / Math.max(1, this.height) - 0.5) * -0.025;

            if (!this.pointer.down) return;
            const dx = x - this.pointer.lastX;
            const dy = y - this.pointer.lastY;
            this.pointer.lastX = x;
            this.pointer.lastY = y;
            this.pointer.moved += Math.hypot(dx, dy);

            const sens = this.width < 640 ? 0.0052 : 0.0036;
            this.camera.targetYaw -= dx * sens;
            this.camera.targetPitch = Math.max(-0.55, Math.min(0.88, this.camera.targetPitch + dy * sens));
        };

        const onUp = (x, y) => {
            if (!this.pointer.down) return;
            this.pointer.down = false;

            if (this.pointer.moved < 10 && this.ignited) {
                const hit = this._hitTest(x, y);
                if (hit) {
                    this.onStarSelect?.(hit);
                } else {
                    this.onSkyTap?.(x, y);
                    if (this.lanternMode) {
                        this.spawnLanternAtScreen(x, y);
                    }
                }
            }
        };

        this.canvas.addEventListener("mousedown", e => onDown(e.clientX, e.clientY));
        window.addEventListener("mousemove", e => onMove(e.clientX, e.clientY));
        window.addEventListener("mouseup", e => onUp(e.clientX, e.clientY));

        this.canvas.addEventListener("touchstart", e => {
            if (e.touches.length === 1) {
                const t = e.touches[0];
                onDown(t.clientX, t.clientY);
            }
        }, { passive: true });

        this.canvas.addEventListener("touchmove", e => {
            if (e.touches.length === 1) {
                const t = e.touches[0];
                onMove(t.clientX, t.clientY);
            }
        }, { passive: true });

        this.canvas.addEventListener("touchend", e => {
            const t = e.changedTouches[0];
            if (t) onUp(t.clientX, t.clientY);
        }, { passive: true });

        this.canvas.addEventListener("wheel", e => {
            if (!this.ignited) return;
            e.preventDefault();
            this.camera.targetFov = Math.max(48, Math.min(80, this.camera.targetFov + e.deltaY * 0.03));
        }, { passive: false });
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.canvas.width = Math.floor(this.width * this.dpr);
        this.canvas.height = Math.floor(this.height * this.dpr);
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    ignite() {
        this.ignited = true;
        this.camera.warpSpeed = 0.8;
        this.camera.targetFov = this.width < 700 ? 72 : 64;
        this.flyTo(-0.55, 0.05);
        this.spawnShootingStar();
    }

    setVisited(ids) {
        this.visitedIds = new Set(ids);
        if (this.visitedIds.size >= this.config.stars.length) {
            this.nameFullyLit = true;
        }
    }

    setNameFullyLit(lit) {
        this.nameFullyLit = Boolean(lit);
    }

    flyToName() {
        this.flyTo(0, 0.58, null);
    }

    setLanternMode(enabled) {
        this.lanternMode = enabled;
    }

    setSneakPeek(enabled, unlockedIds = []) {
        this.sneakPeekActive = Boolean(enabled);
        this.sneakPeekIds = new Set(unlockedIds);
    }

    flyTo(yaw, pitch, focusStarId = null) {
        let diff = yaw - this.camera.targetYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.camera.targetYaw += diff;
        this.camera.targetPitch = Math.max(-0.55, Math.min(0.88, pitch));
        this.camera.autoDrift = false;
        this.focusedStarId = focusStarId;
    }

    flyToStar(star) {
        this.flyTo(star.yaw, star.pitch, star.id);
        this.spawnStarBurst(star.x, star.y, star.z, "#dfb97a", 14);
    }

    flyToConstellation(constellation) {
        this.flyTo(constellation.centerYaw, constellation.centerPitch, null);
    }

    spawnShootingStar() {
        const yaw = this.camera.yaw + (Math.random() - 0.5) * 1.3;
        const pitch = 0.24 + Math.random() * 0.42;
        this.shootingStars.push({
            yaw,
            pitch,
            dist: 500 + Math.random() * 140,
            dyaw: (Math.random() > 0.5 ? 1 : -1) * (0.48 + Math.random() * 0.4),
            dpitch: -(0.18 + Math.random() * 0.18),
            life: 0,
            maxLife: 0.85 + Math.random() * 0.45
        });
    }

    spawnLanternAtScreen(sx, sy) {
        const normX = (sx / this.width - 0.5) * 1.1;
        this.spawnLantern(this.camera.yaw + normX, this.camera.pitch - 0.22);
    }

    spawnLantern(yaw = this.camera.yaw + (Math.random() - 0.5) * 0.9, pitch = -0.35) {
        this.lanterns.push({
            yaw,
            pitch,
            dist: 260 + Math.random() * 180,
            vy: 0.068 + Math.random() * 0.04,
            swayPhase: Math.random() * Math.PI * 2,
            scale: 0.75 + Math.random() * 0.5,
            life: 0,
            maxLife: 17 + Math.random() * 6
        });
    }

    spawnStarBurst(wx, wy, wz, color = "#dfb97a", count = 16) {
        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const speed = 22 + Math.random() * 48;
            this.burstParticles.push({
                x: wx,
                y: wy,
                z: wz,
                vx: Math.sin(phi) * Math.cos(theta) * speed,
                vy: Math.cos(phi) * speed,
                vz: Math.sin(phi) * Math.sin(theta) * speed,
                color,
                life: 0,
                maxLife: 0.75 + Math.random() * 0.45,
                size: 1.1 + Math.random() * 1.3
            });
        }
    }

    launchFireworksBurst(count = 5) {
        const colors = ["#f2ede4", "#dfb97a", "#e8c897", "#d48b94"];
        for (let w = 0; w < count; w++) {
            setTimeout(() => {
                const yaw = this.camera.yaw + (Math.random() - 0.5) * 0.9;
                const pitch = this.camera.pitch + (Math.random() - 0.15) * 0.42;
                const origin = this._sphericalToWorld(yaw, pitch, 380 + Math.random() * 80);
                const c = colors[Math.floor(Math.random() * colors.length)];
                this.audio?.playFireworkBurst();
                for (let i = 0; i < 55; i++) {
                    const theta = Math.random() * Math.PI * 2;
                    const phi = Math.acos(2 * Math.random() - 1);
                    const speed = 48 + Math.random() * 100;
                    this.fireworks.push({
                        x: origin.x,
                        y: origin.y,
                        z: origin.z,
                        vx: Math.sin(phi) * Math.cos(theta) * speed,
                        vy: Math.cos(phi) * speed + 14,
                        vz: Math.sin(phi) * Math.sin(theta) * speed,
                        color: i % 4 === 0 ? "#ffffff" : c,
                        life: 0,
                        maxLife: 1.35 + Math.random() * 0.7,
                        size: 1.3 + Math.random() * 1.6
                    });
                }
            }, w * 380);
        }
    }

    _project(wx, wy, wz, camYaw, camPitch, focal) {
        const cosY = Math.cos(camYaw);
        const sinY = Math.sin(camYaw);
        const x1 = wx * cosY - wz * sinY;
        const z1 = wx * sinY + wz * cosY;

        const cosP = Math.cos(camPitch);
        const sinP = Math.sin(camPitch);
        const y2 = wy * cosP - z1 * sinP;
        const z2 = wy * sinP + z1 * cosP;

        if (z2 <= 18) return null;
        const scale = focal / z2;
        return {
            sx: this.width * 0.5 + x1 * scale,
            sy: this.height * 0.5 - y2 * scale,
            depth: z2,
            scale
        };
    }

    _hitTest(x, y) {
        const hitRadius = window.matchMedia("(pointer: coarse)").matches ? 46 : 30;
        let best = null;
        let bestDist = hitRadius;
        for (const p of this.projectedStars) {
            const d = Math.hypot(p.sx - x, p.sy - y);
            if (d < bestDist) {
                bestDist = d;
                best = p.star;
            }
        }
        return best;
    }

    startLoop() {
        const tick = (now) => {
            const dt = Math.min(0.05, (now - this.lastFrameTime) * 0.001);
            this.lastFrameTime = now;
            this._update(dt, now * 0.001);
            this._render(now * 0.001);
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }

    _update(dt, t) {
        if (this.ignited && this.camera.autoDrift) {
            this.camera.targetYaw += dt * 0.025;
        }

        const ease = 1 - Math.exp(-5.5 * dt);
        this.camera.yaw += (this.camera.targetYaw - this.camera.yaw) * ease;
        this.camera.pitch += (this.camera.targetPitch - this.camera.pitch) * ease;
        this.camera.fov += (this.camera.targetFov - this.camera.fov) * ease;
        this.camera.warpSpeed = Math.max(0, this.camera.warpSpeed - dt * 0.8);

        for (let i = 0; i < this.motes.length; i++) {
            const m = this.motes[i];
            m.pitch += m.vy * dt;
            m.yaw += Math.sin(t * m.swayFreq + m.phase) * m.swayAmp * dt;
            if (m.pitch > 0.72) {
                this.motes[i] = this._makeMote(false);
            }
        }

        for (let i = 0; i < this.petals.length; i++) {
            const pt = this.petals[i];
            pt.pitch += pt.vy * dt;
            pt.yaw += Math.sin(t * pt.swayFreq + pt.phase) * pt.swayAmp * dt;
            pt.rot += pt.rotSpeed * dt;
            if (pt.pitch > 0.76) {
                this.petals[i] = this._makePetal(false);
            }
        }

        if (this.ignited && Math.random() < dt * 0.14) {
            this.spawnShootingStar();
        }
        this.shootingStars = this.shootingStars.filter(s => {
            s.life += dt;
            s.yaw += s.dyaw * dt;
            s.pitch += s.dpitch * dt;
            return s.life < s.maxLife;
        });

        this.lanterns = this.lanterns.filter(l => {
            l.life += dt;
            l.pitch += l.vy * dt;
            l.yaw += Math.sin(t * 0.8 + l.swayPhase) * 0.025 * dt;
            return l.life < l.maxLife && l.pitch < 0.95;
        });

        this.burstParticles = this.burstParticles.filter(b => {
            b.life += dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.z += b.vz * dt;
            b.vx *= 0.94;
            b.vy *= 0.94;
            b.vz *= 0.94;
            return b.life < b.maxLife;
        });

        this.fireworks = this.fireworks.filter(f => {
            f.life += dt;
            f.vy -= 38 * dt;
            f.x += f.vx * dt;
            f.y += f.vy * dt;
            f.z += f.vz * dt;
            f.vx *= 0.976;
            f.vz *= 0.976;
            return f.life < f.maxLife;
        });

        if (this.ignited && !this.pointer.down && this.pointer.x >= 0) {
            const hit = this._hitTest(this.pointer.x, this.pointer.y);
            if (hit !== this.hoveredStar) {
                this.hoveredStar = hit;
                this.canvas.style.cursor = hit ? "pointer" : (this.lanternMode ? "crosshair" : "grab");
                this.onStarHover?.(hit);
            }
        }
    }

    _render(t) {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const energy = this.audio ? this.audio.getAudioEnergy() : { bass: 0.2, mid: 0.2, energy: 0.2 };

        // 1. Rich warm twilight sky (evoking rooftop dusk & rose starlight)
        const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
        skyGrad.addColorStop(0, "#0b1121");
        skyGrad.addColorStop(0.55, "#14203b");
        skyGrad.addColorStop(1, "#222e4f");
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h);

        const camYaw = this.camera.yaw + this.camera.parallaxX;
        const camPitch = this.camera.pitch + this.camera.parallaxY;
        const refSize = w < h ? Math.min(w * 1.22, h * 0.75) : Math.max(w, h);
        const focal = (refSize * 0.5) / Math.tan((this.camera.fov * Math.PI) / 360);

        // 2. Subtle muted atmospheric mist
        ctx.save();
        for (const n of this.nebulaBlobs) {
            const p = this._project(n.x, n.y, n.z, camYaw, camPitch, focal);
            if (!p) continue;
            const radius = n.r * p.scale * (1 + energy.bass * 0.1);
            if (p.sx + radius < 0 || p.sx - radius > w || p.sy + radius < 0 || p.sy - radius > h) continue;
            const g = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, radius);
            g.addColorStop(0, n.color);
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
            ctx.fill();
        }

        // 3. Astronomical declination coordinate arcs
        ctx.strokeStyle = "rgba(228, 193, 132, 0.11)";
        ctx.lineWidth = 0.85;
        for (const ring of this.meridianRings) {
            ctx.beginPath();
            let started = false;
            for (const pt of ring) {
                const p = this._project(pt.x, pt.y, pt.z, camYaw, camPitch, focal);
                if (!p || p.sx < -200 || p.sx > w + 200) {
                    started = false;
                    continue;
                }
                if (!started) {
                    ctx.moveTo(p.sx, p.sy);
                    started = true;
                } else {
                    ctx.lineTo(p.sx, p.sy);
                }
            }
            ctx.stroke();
        }

        // 4. Crisp pinpoint deep-field stars
        for (const s of this.bgStars) {
            const p = this._project(s.x, s.y, s.z, camYaw, camPitch, focal);
            if (!p || p.sx < -10 || p.sx > w + 10 || p.sy < -10 || p.sy > h + 10) continue;

            const twinkle = 0.72 + 0.28 * Math.sin(t * s.speed + s.phase);
            const alpha = Math.min(1, s.alpha * twinkle * (1 + energy.energy * 0.25));
            const r = s.size * (0.78 + p.scale * 0.24);

            if (s.size > 1.7) {
                ctx.globalAlpha = alpha * 0.45;
                ctx.drawImage(this.sprites.brass, p.sx - r * 3.5, p.sy - r * 3.5, r * 7, r * 7);
            }

            ctx.globalAlpha = alpha;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        // 5. Warm tungsten bokeh motes & 22nd heart-tree petals rising softly
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (const m of this.motes) {
            const wp = this._sphericalToWorld(m.yaw, m.pitch, m.dist);
            const p = this._project(wp.x, wp.y, wp.z, camYaw, camPitch, focal);
            if (!p || p.sx < -20 || p.sx > w + 20 || p.sy < -20 || p.sy > h + 20) continue;
            const fade = Math.max(0, Math.min(1, (0.72 - m.pitch) * 2.8));
            const sz = m.size * Math.min(1.4, p.scale * 0.7) * 4;
            ctx.globalAlpha = 0.28 * fade;
            ctx.drawImage(this.sprites.brass, p.sx - sz, p.sy - sz, sz * 2, sz * 2);
        }

        ctx.globalCompositeOperation = "source-over";
        for (const pt of this.petals) {
            const wp = this._sphericalToWorld(pt.yaw, pt.pitch, pt.dist);
            const p = this._project(wp.x, wp.y, wp.z, camYaw, camPitch, focal);
            if (!p || p.sx < -20 || p.sx > w + 20 || p.sy < -20 || p.sy > h + 20) continue;
            const fade = Math.max(0, Math.min(1, (0.76 - pt.pitch) * 2.5));
            const rx = pt.size * Math.min(1.35, p.scale * 0.65);
            const ry = rx * 0.62;
            ctx.save();
            ctx.translate(p.sx, p.sy);
            ctx.rotate(pt.rot);
            ctx.globalAlpha = 0.55 * fade;
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.globalCompositeOperation = "lighter";

        // 6. Shooting stars (crisp hairline streak)
        for (const st of this.shootingStars) {
            const headPos = this._sphericalToWorld(st.yaw, st.pitch, st.dist);
            const tailPos = this._sphericalToWorld(st.yaw - st.dyaw * 0.14, st.pitch - st.dpitch * 0.14, st.dist);
            const hp = this._project(headPos.x, headPos.y, headPos.z, camYaw, camPitch, focal);
            const tp = this._project(tailPos.x, tailPos.y, tailPos.z, camYaw, camPitch, focal);
            if (!hp || !tp) continue;
            const alpha = Math.sin((st.life / st.maxLife) * Math.PI) * 0.85;
            const grad = ctx.createLinearGradient(tp.sx, tp.sy, hp.sx, hp.sy);
            grad.addColorStop(0, "rgba(242,237,228,0)");
            grad.addColorStop(1, `rgba(242,237,228,${alpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(tp.sx, tp.sy);
            ctx.lineTo(hp.sx, hp.sy);
            ctx.stroke();
        }

        // 7. Minimalist glowing paper sky lanterns
        for (const l of this.lanterns) {
            const wp = this._sphericalToWorld(l.yaw, l.pitch, l.dist);
            const p = this._project(wp.x, wp.y, wp.z, camYaw, camPitch, focal);
            if (!p) continue;
            const alpha = Math.min(1, l.life * 1.4) * Math.min(1, (l.maxLife - l.life) * 0.4);
            const sz = 10 * l.scale * Math.min(1.5, p.scale * 0.65);

            ctx.save();
            ctx.globalAlpha = alpha * 0.85;
            ctx.drawImage(this.sprites.lantern, p.sx - sz * 2.2, p.sy - sz * 2.2, sz * 4.4, sz * 4.4);

            // Trapezoid paper lantern silhouette
            ctx.fillStyle = "rgba(240, 178, 102, 0.82)";
            ctx.beginPath();
            ctx.moveTo(p.sx - sz * 0.45, p.sy - sz * 0.58);
            ctx.lineTo(p.sx + sz * 0.45, p.sy - sz * 0.58);
            ctx.lineTo(p.sx + sz * 0.28, p.sy + sz * 0.52);
            ctx.lineTo(p.sx - sz * 0.28, p.sy + sz * 0.52);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "#fff5dc";
            ctx.beginPath();
            ctx.arc(p.sx, p.sy + sz * 0.25, sz * 0.14, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        if (!this.ignited) {
            ctx.restore();
            ctx.restore();
            return;
        }

        // 8. Project interactive stars & draw fine astronomical filaments
        const projectedMap = new Map();
        this.projectedStars = [];
        for (const star of this.interactiveStars) {
            const p = this._project(star.x, star.y, star.z, camYaw, camPitch, focal);
            if (!p) continue;
            const item = { star, ...p };
            projectedMap.set(star.id, item);
            if (p.sx >= -60 && p.sx <= w + 60 && p.sy >= -60 && p.sy <= h + 60) {
                this.projectedStars.push(item);
            }
        }

        for (const edge of this.constellationEdges) {
            const pa = projectedMap.get(edge.a.id);
            const pb = projectedMap.get(edge.b.id);
            if (!pa || !pb) continue;
            const both = !this.sneakPeekActive && this.visitedIds.has(edge.a.id) && this.visitedIds.has(edge.b.id);
            ctx.save();
            ctx.strokeStyle = both ? "rgba(228, 193, 132, 0.78)" : "rgba(244, 239, 230, 0.30)";
            ctx.lineWidth = both ? 1.45 : 0.85;
            if (!both) ctx.setLineDash([4, 5]);
            ctx.beginPath();
            ctx.moveTo(pa.sx, pa.sy);
            ctx.lineTo(pb.sx, pb.sy);
            ctx.stroke();
            ctx.restore();
        }

        // PRITHA celestial star-calligraphy: lights up letter by letter and blazes when complete
        if (this.nameGlyphs.length > 0) {
            const groups = [
                [1, 2, 3, 4, 5],
                [6, 7, 8, 9, 10],
                [11, 12, 13, 14, 15],
                [16, 17, 18, 19, 20],
                [21, 22],
                [23]
            ];
            const allLit = this.nameFullyLit || (!this.sneakPeekActive && this.visitedIds.size >= this.config.stars.length);

            ctx.save();
            this.nameGlyphs.forEach((letter, lIdx) => {
                const groupIds = groups[lIdx] || [];
                const hitCount = this.sneakPeekActive ? 0 : groupIds.filter(id => this.visitedIds.has(id)).length;
                const letterLit = allLit || (groupIds.length > 0 && hitCount === groupIds.length);
                const letterPartial = !letterLit && hitCount > 0;
                const glowPulse = letterLit ? (0.85 + 0.15 * Math.sin(t * 2.4 + lIdx * 0.6)) : 1;

                for (const stroke of letter.strokes) {
                    const pts = stroke.map(pt => this._project(pt.x, pt.y, pt.z, camYaw, camPitch, focal)).filter(Boolean);
                    if (pts.length < 2) continue;

                    ctx.strokeStyle = letterLit
                        ? `rgba(235, 200, 138, ${0.88 * glowPulse})`
                        : (letterPartial ? "rgba(228, 193, 132, 0.44)" : "rgba(244, 239, 230, 0.18)");
                    ctx.lineWidth = letterLit ? 1.8 : 0.85;
                    ctx.beginPath();
                    pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy));
                    ctx.stroke();

                    for (const p of pts) {
                        if (letterLit) {
                            ctx.globalAlpha = 0.85 * glowPulse;
                            ctx.drawImage(this.sprites.brass, p.sx - 12, p.sy - 12, 24, 24);
                        }
                        ctx.globalAlpha = 1;
                        ctx.fillStyle = letterLit ? "#fff9eb" : (letterPartial ? "rgba(235, 200, 138, 0.78)" : "rgba(244, 239, 230, 0.42)");
                        ctx.beginPath();
                        ctx.arc(p.sx, p.sy, letterLit ? 2.6 : 1.5, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            });
            ctx.restore();
        }

        // 9. Draw interactive 23 stars (crisp pinpoint cores + subtle diffraction spikes)
        for (const item of this.projectedStars) {
            const { star, sx, sy, scale } = item;
            const isSignature = star.type === "signature";
            const isSealed = this.sneakPeekActive && !this.sneakPeekIds.has(star.id);
            const isVisited = !isSealed && this.visitedIds.has(star.id);
            const isHovered = this.hoveredStar && this.hoveredStar.id === star.id;
            const isFocused = this.focusedStarId === star.id;
            const pulse = 1 + Math.sin(t * 2.2 + star.pulsePhase) * 0.12 + energy.bass * 0.14;

            const haloSize = (isSignature ? 22 : 12) * Math.min(1.45, Math.max(0.8, scale * 0.65)) * pulse * (isHovered ? 1.25 : 1);
            const sprite = isSealed ? this.sprites.ivory : this.sprites.brass;

            ctx.globalAlpha = isSealed ? (isHovered ? 0.72 : 0.48) : (isVisited ? 0.98 : 0.86);
            ctx.drawImage(sprite, sx - haloSize, sy - haloSize, haloSize * 2, haloSize * 2);

            // Pinpoint luminous core
            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = isSealed ? "rgba(224, 228, 240, 0.78)" : "#fffcf5";
            ctx.beginPath();
            ctx.arc(sx, sy, isSignature ? 3.2 : 2.2, 0, Math.PI * 2);
            ctx.fill();

            if (isSignature) {
                ctx.save();
                ctx.strokeStyle = isSealed ? "rgba(220, 224, 238, 0.42)" : "rgba(228, 193, 132, 0.72)";
                ctx.lineWidth = isHovered || isFocused ? 1.4 : 0.95;
                if (isSealed) ctx.setLineDash([2, 3]);
                ctx.beginPath();
                ctx.arc(sx, sy, haloSize * 0.65, 0, Math.PI * 2);
                ctx.stroke();

                if (!isSealed) {
                    const spike = haloSize * 0.75;
                    ctx.strokeStyle = "rgba(255, 250, 240, 0.65)";
                    ctx.lineWidth = 0.85;
                    ctx.beginPath();
                    ctx.moveTo(sx - spike, sy);
                    ctx.lineTo(sx + spike, sy);
                    ctx.moveTo(sx, sy - spike);
                    ctx.lineTo(sx, sy + spike);
                    ctx.stroke();
                }
                ctx.restore();
            }

            if (isSignature || isHovered || isFocused) {
                ctx.save();
                ctx.font = "500 11.5px 'Inter', system-ui, sans-serif";
                ctx.textAlign = "center";
                ctx.fillStyle = isSealed
                    ? "rgba(235, 224, 232, 0.74)"
                    : (isVisited ? "rgba(245, 207, 149, 0.98)" : "rgba(255, 245, 238, 0.94)");
                const labelText = isSealed
                    ? "Opens Dec 22"
                    : star.title;
                ctx.fillText(labelText, sx, sy + haloSize * 0.9 + 15);
                ctx.restore();
            }
            ctx.globalCompositeOperation = "lighter";
        }

        // 10. Burst particles & Fireworks
        for (const b of this.burstParticles) {
            const p = this._project(b.x, b.y, b.z, camYaw, camPitch, focal);
            if (!p) continue;
            const alpha = 1 - b.life / b.maxLife;
            ctx.fillStyle = b.color;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, b.size * Math.min(1.4, p.scale * 0.65), 0, Math.PI * 2);
            ctx.fill();
        }

        for (const f of this.fireworks) {
            const p = this._project(f.x, f.y, f.z, camYaw, camPitch, focal);
            if (!p) continue;
            const alpha = Math.max(0, 1 - f.life / f.maxLife);
            ctx.globalAlpha = alpha;
            const r = f.size * Math.min(1.5, p.scale * 0.7) * 2.5;
            ctx.drawImage(this.sprites.brass, p.sx - r, p.sy - r, r * 2, r * 2);
            ctx.fillStyle = f.color;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, f.size * 0.65, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
        ctx.restore();
    }
}
