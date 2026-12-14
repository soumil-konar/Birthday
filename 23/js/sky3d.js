/**
 * 3D Celestial Sky Engine ("23 Constellations of Us")
 * High-DPI 3D perspective sky dome with:
 * - Audio-reactive nebula & 2,400+ depth-layered twinkling stars
 * - Rising heart petals from Chapter 22
 * - 5 Constellations & 23 interactive stars with orbital bloom halos & lines
 * - Smooth damped 3D camera flight, touch/mouse drag, and hover/tap raycasting
 * - 3D shooting stars, sky lanterns, and ballistic fireworks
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

        // Camera state
        this.camera = {
            yaw: -0.35,
            pitch: 0.08,
            targetYaw: -0.35,
            targetPitch: 0.08,
            fov: 68,
            targetFov: 68,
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
        this.hoveredStar = null;
        this.focusedStarId = null;

        // World entities
        this.bgStars = [];
        this.petals = [];
        this.shootingStars = [];
        this.lanterns = [];
        this.fireworks = [];
        this.burstParticles = [];
        this.interactiveStars = [];
        this.constellationEdges = [];
        this.nameGlyphs = [];
        this.projectedStars = [];

        // Pointer drag state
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
        const colors = {
            white: ["rgba(255,255,255,1)", "rgba(210,225,255,0.45)", "rgba(180,200,255,0)"],
            gold: ["rgba(255,250,230,1)", "rgba(255,214,138,0.55)", "rgba(255,175,90,0)"],
            rose: ["rgba(255,242,247,1)", "rgba(255,143,171,0.58)", "rgba(255,95,140,0)"],
            lavender: ["rgba(248,244,255,1)", "rgba(205,180,219,0.52)", "rgba(157,141,241,0)"],
            aqua: ["rgba(240,255,255,1)", "rgba(168,218,220,0.52)", "rgba(110,180,210,0)"],
            lantern: ["rgba(255,248,225,1)", "rgba(255,175,95,0.6)", "rgba(255,105,55,0)"]
        };

        Object.entries(colors).forEach(([key, stops]) => {
            const c = document.createElement("canvas");
            c.width = 64;
            c.height = 64;
            const cx = c.getContext("2d");
            const g = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
            g.addColorStop(0, stops[0]);
            g.addColorStop(0.28, stops[1]);
            g.addColorStop(1, stops[2]);
            cx.fillStyle = g;
            cx.fillRect(0, 0, 64, 64);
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
        // 1. Background 3D deep field stars across the entire sphere (leaner count on mobile for instant 60fps)
        const palette = ["white", "white", "white", "gold", "rose", "lavender", "aqua"];
        const bgCount = Math.min(this.width, this.height) < 640 ? 1100 : 2100;
        for (let i = 0; i < bgCount; i++) {
            const u = Math.random();
            const v = Math.random();
            const yaw = u * Math.PI * 2 - Math.PI;
            const pitch = Math.asin(2 * v - 1) * 0.92;
            const dist = 560 + Math.random() * 540;
            const pos = this._sphericalToWorld(yaw, pitch, dist);
            this.bgStars.push({
                ...pos,
                size: Math.random() < 0.08 ? 2.2 + Math.random() * 1.8 : 0.7 + Math.random() * 1.3,
                sprite: palette[Math.floor(Math.random() * palette.length)],
                phase: Math.random() * Math.PI * 2,
                speed: 0.8 + Math.random() * 2.2,
                alpha: 0.35 + Math.random() * 0.65
            });
        }

        // 2. Nebula volumetric mist anchors in 3D space
        const nebulaSpecs = [
            { yaw: -0.6, pitch: 0.12, dist: 720, r: 420, color: "rgba(255, 118, 165, 0.13)" },
            { yaw: 0.55, pitch: 0.18, dist: 740, r: 460, color: "rgba(147, 130, 245, 0.14)" },
            { yaw: 1.75, pitch: 0.08, dist: 730, r: 440, color: "rgba(102, 198, 214, 0.12)" },
            { yaw: -1.72, pitch: 0.22, dist: 730, r: 450, color: "rgba(205, 155, 230, 0.13)" },
            { yaw: 0.0, pitch: 0.52, dist: 690, r: 460, color: "rgba(255, 206, 128, 0.14)" },
            { yaw: 3.1, pitch: -0.05, dist: 760, r: 480, color: "rgba(120, 145, 245, 0.12)" }
        ];
        this.nebulaBlobs = nebulaSpecs.map(n => ({
            ...n,
            ...this._sphericalToWorld(n.yaw, n.pitch, n.dist)
        }));

        // 3. Rising pink petals (Year 22 callback)
        for (let i = 0; i < 42; i++) {
            this.petals.push(this._makePetal(true));
        }

        // 4. Interactive 23 stars from config
        const constellationMap = new Map(this.config.constellations.map(c => [c.id, c]));
        this.interactiveStars = this.config.stars.map(star => {
            const world = this._sphericalToWorld(star.yaw, star.pitch, star.dist);
            const cInfo = constellationMap.get(star.constellationId);
            return {
                ...star,
                ...world,
                color: cInfo ? cInfo.color : "#ffd9a0",
                pulsePhase: Math.random() * Math.PI * 2
            };
        });

        // 5. Build constellation lines connecting stars within each constellation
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
            // Close the Crown constellation into a luminous celestial triangle/crown
            if (c.id === "crown-23" && stars.length === 3) {
                this.constellationEdges.push({
                    constellationId: c.id,
                    color: c.color,
                    a: stars[2],
                    b: stars[0]
                });
            }
        });

        // 6. Subtle celestial star-calligraphy spelling "PRITHA" above the 23rd Crown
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
        const basePitch = 0.72;
        const scaleYaw = 0.095;
        const scalePitch = 0.11;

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

    _makePetal(randomHeight = false) {
        const yaw = (Math.random() - 0.5) * Math.PI * 2;
        const dist = 260 + Math.random() * 260;
        const pitch = randomHeight ? (-0.55 + Math.random() * 1.1) : -0.62;
        return {
            yaw,
            pitch,
            dist,
            vy: 0.045 + Math.random() * 0.06,
            swayFreq: 0.8 + Math.random() * 1.5,
            swayAmp: 0.015 + Math.random() * 0.025,
            size: 3.5 + Math.random() * 4.5,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 1.5,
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

            // Parallax target
            this.camera.parallaxX = (x / Math.max(1, this.width) - 0.5) * 0.045;
            this.camera.parallaxY = (y / Math.max(1, this.height) - 0.5) * -0.03;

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

            // Treat short movement as a tap/click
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

        // Subtle zoom with mouse wheel
        this.canvas.addEventListener("wheel", e => {
            if (!this.ignited) return;
            e.preventDefault();
            this.camera.targetFov = Math.max(46, Math.min(82, this.camera.targetFov + e.deltaY * 0.03));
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
        this.camera.warpSpeed = 1.0;
        this.camera.targetFov = this.width < 700 ? 74 : 66;
        this.flyTo(-0.55, 0.05);
        this.spawnShootingStar();
        setTimeout(() => this.spawnShootingStar(), 450);
    }

    setVisited(ids) {
        this.visitedIds = new Set(ids);
    }

    setLanternMode(enabled) {
        this.lanternMode = enabled;
    }

    setSneakPeek(enabled, unlockedIds = []) {
        this.sneakPeekActive = Boolean(enabled);
        this.sneakPeekIds = new Set(unlockedIds);
    }

    flyTo(yaw, pitch, focusStarId = null) {
        // Shortest-angle wrap for yaw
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
        this.spawnStarBurst(star.x, star.y, star.z, star.color, 18);
    }

    flyToConstellation(constellation) {
        this.flyTo(constellation.centerYaw, constellation.centerPitch, null);
    }

    spawnShootingStar() {
        const yaw = this.camera.yaw + (Math.random() - 0.5) * 1.4;
        const pitch = 0.25 + Math.random() * 0.45;
        this.shootingStars.push({
            yaw,
            pitch,
            dist: 480 + Math.random() * 140,
            dyaw: (Math.random() > 0.5 ? 1 : -1) * (0.55 + Math.random() * 0.45),
            dpitch: -(0.22 + Math.random() * 0.22),
            life: 0,
            maxLife: 0.9 + Math.random() * 0.5
        });
    }

    spawnLanternAtScreen(sx, sy) {
        const normX = (sx / this.width - 0.5) * 1.1;
        const yaw = this.camera.yaw + normX;
        const pitch = this.camera.pitch - 0.22;
        this.spawnLantern(yaw, pitch);
    }

    spawnLantern(yaw = this.camera.yaw + (Math.random() - 0.5) * 1.0, pitch = -0.35) {
        this.lanterns.push({
            yaw,
            pitch,
            dist: 240 + Math.random() * 200,
            vy: 0.08 + Math.random() * 0.05,
            swayPhase: Math.random() * Math.PI * 2,
            scale: 0.8 + Math.random() * 0.6,
            life: 0,
            maxLife: 16 + Math.random() * 6
        });
    }

    spawnStarBurst(wx, wy, wz, color = "#ffd9a0", count = 24) {
        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const speed = 28 + Math.random() * 65;
            this.burstParticles.push({
                x: wx,
                y: wy,
                z: wz,
                vx: Math.sin(phi) * Math.cos(theta) * speed,
                vy: Math.cos(phi) * speed,
                vz: Math.sin(phi) * Math.sin(theta) * speed,
                color,
                life: 0,
                maxLife: 0.8 + Math.random() * 0.5,
                size: 1.8 + Math.random() * 2.2
            });
        }
    }

    launchFireworksBurst(count = 5) {
        const colors = ["#ffd9a0", "#ff8fab", "#a8dadc", "#cdb4db", "#fff1b8"];
        for (let w = 0; w < count; w++) {
            setTimeout(() => {
                const yaw = this.camera.yaw + (Math.random() - 0.5) * 0.95;
                const pitch = this.camera.pitch + (Math.random() - 0.15) * 0.45;
                const origin = this._sphericalToWorld(yaw, pitch, 360 + Math.random() * 90);
                const c = colors[Math.floor(Math.random() * colors.length)];
                this.audio?.playFireworkBurst();
                for (let i = 0; i < 65; i++) {
                    const theta = Math.random() * Math.PI * 2;
                    const phi = Math.acos(2 * Math.random() - 1);
                    const speed = 55 + Math.random() * 115;
                    this.fireworks.push({
                        x: origin.x,
                        y: origin.y,
                        z: origin.z,
                        vx: Math.sin(phi) * Math.cos(theta) * speed,
                        vy: Math.cos(phi) * speed + 18,
                        vz: Math.sin(phi) * Math.sin(theta) * speed,
                        color: i % 5 === 0 ? "#ffffff" : c,
                        life: 0,
                        maxLife: 1.4 + Math.random() * 0.8,
                        size: 2.2 + Math.random() * 2.5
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
        // Gentle idle auto-drift until user interacts
        if (this.ignited && this.camera.autoDrift) {
            this.camera.targetYaw += dt * 0.032;
        }

        const ease = 1 - Math.exp(-5.5 * dt);
        this.camera.yaw += (this.camera.targetYaw - this.camera.yaw) * ease;
        this.camera.pitch += (this.camera.targetPitch - this.camera.pitch) * ease;
        this.camera.fov += (this.camera.targetFov - this.camera.fov) * ease;
        this.camera.warpSpeed = Math.max(0, this.camera.warpSpeed - dt * 0.75);

        // Petals rising from Year 22
        for (let i = 0; i < this.petals.length; i++) {
            const p = this.petals[i];
            p.pitch += p.vy * dt;
            p.yaw += Math.sin(t * p.swayFreq + p.phase) * p.swayAmp * dt;
            p.rot += p.rotSpeed * dt;
            if (p.pitch > 0.75) {
                this.petals[i] = this._makePetal(false);
            }
        }

        // Occasional shooting star
        if (this.ignited && Math.random() < dt * 0.22) {
            this.spawnShootingStar();
        }
        this.shootingStars = this.shootingStars.filter(s => {
            s.life += dt;
            s.yaw += s.dyaw * dt;
            s.pitch += s.dpitch * dt;
            return s.life < s.maxLife;
        });

        // Sky lanterns rising
        this.lanterns = this.lanterns.filter(l => {
            l.life += dt;
            l.pitch += l.vy * dt;
            l.yaw += Math.sin(t * 0.9 + l.swayPhase) * 0.03 * dt;
            return l.life < l.maxLife && l.pitch < 0.95;
        });

        // Star bursts & fireworks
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
            f.vy -= 42 * dt;
            f.x += f.vx * dt;
            f.y += f.vy * dt;
            f.z += f.vz * dt;
            f.vx *= 0.975;
            f.vz *= 0.975;
            return f.life < f.maxLife;
        });

        // Desktop hover tracking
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

        // 1. Deep astronomical gradient sky
        const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
        skyGrad.addColorStop(0, "#03020a");
        skyGrad.addColorStop(0.52, "#09071b");
        skyGrad.addColorStop(0.86, "#140e29");
        skyGrad.addColorStop(1, "#1e122e");
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h);

        const camYaw = this.camera.yaw + this.camera.parallaxX;
        const camPitch = this.camera.pitch + this.camera.parallaxY;
        // Scale FOV comfortably for narrow portrait mobile viewports so constellations aren't cropped
        const refSize = w < h ? Math.min(w * 1.22, h * 0.75) : Math.max(w, h);
        const focal = (refSize * 0.5) / Math.tan((this.camera.fov * Math.PI) / 360);

        // 2. Nebula clouds (additive)
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (const n of this.nebulaBlobs) {
            const p = this._project(n.x, n.y, n.z, camYaw, camPitch, focal);
            if (!p) continue;
            const radius = n.r * p.scale * (1 + energy.bass * 0.22);
            if (p.sx + radius < 0 || p.sx - radius > w || p.sy + radius < 0 || p.sy - radius > h) continue;
            const g = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, radius);
            g.addColorStop(0, n.color);
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
            ctx.fill();
        }

        // 3. Background deep-field stars
        for (const s of this.bgStars) {
            const p = this._project(s.x, s.y, s.z, camYaw, camPitch, focal);
            if (!p || p.sx < -20 || p.sx > w + 20 || p.sy < -20 || p.sy > h + 20) continue;

            const twinkle = 0.62 + 0.38 * Math.sin(t * s.speed + s.phase);
            const audioBoost = 1 + energy.energy * 0.45;
            const radius = s.size * (0.9 + p.scale * 0.4) * (1 + this.camera.warpSpeed * 1.4);
            ctx.globalAlpha = Math.min(1, s.alpha * twinkle * audioBoost);

            const sprite = this.sprites[s.sprite] || this.sprites.white;
            const drawR = radius * 4.2;
            ctx.drawImage(sprite, p.sx - drawR, p.sy - drawR, drawR * 2, drawR * 2);

            if (this.camera.warpSpeed > 0.08) {
                ctx.strokeStyle = "rgba(255,240,255,0.28)";
                ctx.lineWidth = Math.max(0.8, radius * 0.6);
                ctx.beginPath();
                ctx.moveTo(p.sx, p.sy);
                ctx.lineTo(
                    p.sx + (p.sx - w * 0.5) * this.camera.warpSpeed * 0.18,
                    p.sy + (p.sy - h * 0.5) * this.camera.warpSpeed * 0.18
                );
                ctx.stroke();
            }
        }
        ctx.globalAlpha = 1;

        // 4. Rising petals from Year 22 heart tree
        for (const pet of this.petals) {
            const wp = this._sphericalToWorld(pet.yaw, pet.pitch, pet.dist);
            const p = this._project(wp.x, wp.y, wp.z, camYaw, camPitch, focal);
            if (!p || p.sx < -30 || p.sx > w + 30 || p.sy < -30 || p.sy > h + 30) continue;
            const fade = Math.max(0, Math.min(1, (0.75 - pet.pitch) * 3));
            ctx.save();
            ctx.translate(p.sx, p.sy);
            ctx.rotate(pet.rot);
            ctx.globalAlpha = 0.55 * fade;
            ctx.fillStyle = "#ff8fab";
            ctx.beginPath();
            const sz = pet.size * Math.min(1.6, p.scale * 0.9);
            ctx.moveTo(0, -sz * 0.5);
            ctx.bezierCurveTo(sz * 0.9, -sz, sz * 1.2, sz * 0.4, 0, sz);
            ctx.bezierCurveTo(-sz * 1.2, sz * 0.4, -sz * 0.9, -sz, 0, -sz * 0.5);
            ctx.fill();
            ctx.restore();
        }

        // 5. Shooting stars
        for (const st of this.shootingStars) {
            const headPos = this._sphericalToWorld(st.yaw, st.pitch, st.dist);
            const tailPos = this._sphericalToWorld(st.yaw - st.dyaw * 0.14, st.pitch - st.dpitch * 0.14, st.dist);
            const hp = this._project(headPos.x, headPos.y, headPos.z, camYaw, camPitch, focal);
            const tp = this._project(tailPos.x, tailPos.y, tailPos.z, camYaw, camPitch, focal);
            if (!hp || !tp) continue;
            const alpha = Math.sin((st.life / st.maxLife) * Math.PI);
            const grad = ctx.createLinearGradient(tp.sx, tp.sy, hp.sx, hp.sy);
            grad.addColorStop(0, "rgba(255,217,160,0)");
            grad.addColorStop(1, `rgba(255,248,235,${alpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(tp.sx, tp.sy);
            ctx.lineTo(hp.sx, hp.sy);
            ctx.stroke();
            ctx.drawImage(this.sprites.gold, hp.sx - 10, hp.sy - 10, 20, 20);
        }

        // 6. Sky Lanterns
        for (const l of this.lanterns) {
            const wp = this._sphericalToWorld(l.yaw, l.pitch, l.dist);
            const p = this._project(wp.x, wp.y, wp.z, camYaw, camPitch, focal);
            if (!p) continue;
            const alpha = Math.min(1, l.life * 1.5) * Math.min(1, (l.maxLife - l.life) * 0.4);
            const sz = 14 * l.scale * Math.min(1.6, p.scale * 0.7);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.drawImage(this.sprites.lantern, p.sx - sz * 2.2, p.sy - sz * 2.2, sz * 4.4, sz * 4.4);
            ctx.fillStyle = "rgba(255, 205, 130, 0.9)";
            ctx.beginPath();
            ctx.roundRect(p.sx - sz * 0.45, p.sy - sz * 0.65, sz * 0.9, sz * 1.15, sz * 0.25);
            ctx.fill();
            ctx.fillStyle = "#fff8dc";
            ctx.beginPath();
            ctx.arc(p.sx, p.sy + sz * 0.25, sz * 0.18, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        if (!this.ignited) {
            ctx.restore();
            return;
        }

        // 7. Project interactive stars & render constellation lines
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

        // Draw edges
        for (const edge of this.constellationEdges) {
            const pa = projectedMap.get(edge.a.id);
            const pb = projectedMap.get(edge.b.id);
            if (!pa || !pb) continue;
            const aVisited = this.visitedIds.has(edge.a.id);
            const bVisited = this.visitedIds.has(edge.b.id);
            const both = aVisited && bVisited;
            ctx.save();
            ctx.strokeStyle = edge.color;
            ctx.globalAlpha = both ? 0.58 : (aVisited || bVisited ? 0.34 : 0.16);
            ctx.lineWidth = both ? 1.8 : 1.05;
            if (!both) ctx.setLineDash([4, 6]);
            ctx.beginPath();
            ctx.moveTo(pa.sx, pa.sy);
            ctx.lineTo(pb.sx, pb.sy);
            ctx.stroke();

            // Shimmer pulse travelling along lit edges
            if (both) {
                const travel = (t * 0.35 + edge.a.id * 0.17) % 1;
                const px = pa.sx + (pb.sx - pa.sx) * travel;
                const py = pa.sy + (pb.sy - pa.sy) * travel;
                ctx.globalAlpha = 0.85;
                ctx.drawImage(this.sprites.gold, px - 8, py - 8, 16, 16);
            }
            ctx.restore();
        }

        // 7b. Subtle PRITHA star-letter constellation above the Crown
        if (this.nameGlyphs.length > 0) {
            ctx.save();
            for (const letter of this.nameGlyphs) {
                for (const stroke of letter.strokes) {
                    const pts = stroke.map(pt => this._project(pt.x, pt.y, pt.z, camYaw, camPitch, focal)).filter(Boolean);
                    if (pts.length < 2) continue;
                    ctx.strokeStyle = "rgba(255, 224, 178, 0.3)";
                    ctx.lineWidth = 1.1;
                    ctx.beginPath();
                    pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy));
                    ctx.stroke();
                    for (const p of pts) {
                        ctx.globalAlpha = 0.88;
                        ctx.drawImage(this.sprites.gold, p.sx - 6, p.sy - 6, 12, 12);
                    }
                }
            }
            ctx.restore();
        }

        // 8. Draw interactive stars (Signature vs Whisper)
        for (const item of this.projectedStars) {
            const { star, sx, sy, scale } = item;
            const isSignature = star.type === "signature";
            const isSealed = this.sneakPeekActive && !this.sneakPeekIds.has(star.id);
            const isVisited = !isSealed && this.visitedIds.has(star.id);
            const isHovered = this.hoveredStar && this.hoveredStar.id === star.id;
            const isFocused = this.focusedStarId === star.id;
            const pulse = 1 + Math.sin(t * 2.6 + star.pulsePhase) * 0.14 + energy.bass * 0.25;

            const baseSize = isSignature ? (isSealed ? 22 : 28) : (isSealed ? 11 : 14);
            const glowRadius = baseSize * Math.min(1.5, Math.max(0.75, scale * 0.65)) * pulse * (isHovered ? 1.35 : 1);

            const sprite = isSealed
                ? this.sprites.lavender
                : (star.constellationId === "crown-23"
                    ? this.sprites.gold
                    : (star.constellationId === "seed-of-22" ? this.sprites.rose : this.sprites.white));

            ctx.globalAlpha = isSealed ? (isHovered ? 0.85 : 0.48) : (isVisited ? 1 : 0.92);
            ctx.drawImage(sprite, sx - glowRadius, sy - glowRadius, glowRadius * 2, glowRadius * 2);

            // Signature stars get an orbital ring & diamond cross-flare
            if (isSignature) {
                ctx.save();
                ctx.strokeStyle = isSealed ? "rgba(205, 180, 219, 0.7)" : star.color;
                ctx.globalAlpha = isSealed ? 0.35 : (isHovered || isFocused ? 0.9 : (isVisited ? 0.65 : 0.38));
                ctx.lineWidth = isHovered ? 1.8 : 1.1;
                if (isSealed) ctx.setLineDash([3, 4]);
                ctx.beginPath();
                ctx.arc(sx, sy, glowRadius * 0.62, 0, Math.PI * 2);
                ctx.stroke();

                if (!isSealed) {
                    // 4-point celestial cross flare
                    ctx.strokeStyle = "rgba(255,255,255,0.85)";
                    ctx.lineWidth = 1.2;
                    const flare = glowRadius * 0.55;
                    ctx.beginPath();
                    ctx.moveTo(sx - flare, sy);
                    ctx.lineTo(sx + flare, sy);
                    ctx.moveTo(sx, sy - flare);
                    ctx.lineTo(sx, sy + flare);
                    ctx.stroke();
                }
                ctx.restore();
            } else if (!isVisited && !isSealed) {
                // Tiny unvisited indicator ring for whisper stars
                ctx.save();
                ctx.strokeStyle = "rgba(255, 224, 155, 0.5)";
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(sx, sy, glowRadius * 0.72, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }

            // Star label on Signature stars or hovered Whisper stars (spoiler-free when sealed)
            if (isSignature || isHovered || isFocused) {
                ctx.save();
                ctx.globalCompositeOperation = "source-over";
                ctx.font = isSignature ? "500 12px 'Plus Jakarta Sans', system-ui, sans-serif" : "500 11px 'Plus Jakarta Sans', system-ui, sans-serif";
                ctx.textAlign = "center";
                ctx.fillStyle = isSealed
                    ? "rgba(218, 200, 240, 0.78)"
                    : (isVisited ? "rgba(255, 232, 186, 0.95)" : "rgba(255, 255, 255, 0.9)");
                ctx.shadowColor = "rgba(0, 0, 0, 0.9)";
                ctx.shadowBlur = 8;
                const labelText = isSealed
                    ? (isSignature ? "🔒 Unlocks Dec 22" : "✧ Secret • Dec 22")
                    : ((isVisited ? "✦ " : "✧ ") + star.title);
                ctx.fillText(
                    labelText,
                    sx,
                    sy + glowRadius * 0.95 + 12
                );
                ctx.restore();
            }
        }

        // 9. Burst particles & Fireworks
        for (const b of this.burstParticles) {
            const p = this._project(b.x, b.y, b.z, camYaw, camPitch, focal);
            if (!p) continue;
            const alpha = 1 - b.life / b.maxLife;
            ctx.fillStyle = b.color;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, b.size * Math.min(1.5, p.scale * 0.7), 0, Math.PI * 2);
            ctx.fill();
        }

        for (const f of this.fireworks) {
            const p = this._project(f.x, f.y, f.z, camYaw, camPitch, focal);
            if (!p) continue;
            const alpha = Math.max(0, 1 - f.life / f.maxLife);
            ctx.globalAlpha = alpha;
            const r = f.size * Math.min(1.6, p.scale * 0.75) * 3.2;
            ctx.drawImage(this.sprites.gold, p.sx - r, p.sy - r, r * 2, r * 2);
            ctx.fillStyle = f.color;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, f.size * 0.75, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }
}
