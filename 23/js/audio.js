/**
 * Celestial Audio & Sound Design Engine
 * - Seamless background.mp3 playback + continuity from Chapter 22
 * - Safe Web Audio API AnalyserNode for audio-reactive stars & nebula
 * - Procedural harmonic chimes, wax-seal shimmer, lantern swells & firework audio
 * - Real-time microphone breath detector for blowing out the 23 candles
 */

export class CelestialAudio {
    constructor(musicSrc) {
        this.musicSrc = musicSrc;
        this.audioEl = null;
        this.sfxCtx = null;
        this.musicCtx = null;
        this.analyser = null;
        this.freqData = null;
        this.isMuted = false;
        this.isPlaying = false;
        this.analyserReady = false;
        this.micStream = null;
        this.micRaf = null;
        this.voiceEl = null;
        this.voiceTimer = null;
        this.baseVolume = 0.72;
        this.storageTimeKey = "birthday_song_time";
        this.storagePlayKey = "birthday_song_playing";

        // Pentatonic celestial frequencies (D major pentatonic across octaves)
        this.scale = [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25, 739.99, 880.00, 987.77];

        this._initAudioElement();
    }

    _initAudioElement() {
        this.audioEl = document.createElement("audio");
        this.audioEl.id = "bg-music";
        this.audioEl.loop = true;
        this.audioEl.preload = "metadata";
        this.audioEl.setAttribute("playsinline", "");
        if (location.protocol === "http:" || location.protocol === "https:") {
            this.audioEl.crossOrigin = "anonymous";
        }
        const source = document.createElement("source");
        source.src = this.musicSrc;
        source.type = "audio/mpeg";
        this.audioEl.appendChild(source);
        document.body.appendChild(this.audioEl);

        // Restore timestamp from URL param (?t=...) or shared localStorage
        const params = new URLSearchParams(window.location.search);
        const paramTime = parseFloat(params.get("t"));
        const savedTime = parseFloat(localStorage.getItem(this.storageTimeKey));
        const resumeTime = Number.isFinite(paramTime) && paramTime > 0
            ? paramTime
            : (Number.isFinite(savedTime) && savedTime > 0 ? savedTime : 0);

        if (resumeTime > 0) {
            const setTime = () => {
                try {
                    if (this.audioEl.duration && resumeTime < this.audioEl.duration) {
                        this.audioEl.currentTime = resumeTime;
                    } else if (!this.audioEl.duration) {
                        this.audioEl.currentTime = resumeTime;
                    }
                } catch (_) {
                    // Ignore seek errors prior to metadata
                }
            };
            if (this.audioEl.readyState >= 1) {
                setTime();
            } else {
                this.audioEl.addEventListener("loadedmetadata", setTime, { once: true });
            }
        }

        // Persist playback position every 750ms for seamless Chapter 22 <-> 23 portals
        setInterval(() => {
            if (this.audioEl && !this.audioEl.paused) {
                localStorage.setItem(this.storageTimeKey, String(this.audioEl.currentTime));
                localStorage.setItem(this.storagePlayKey, "true");
            }
        }, 750);
    }

    _ensureSfxContext() {
        if (!this.sfxCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) {
                this.sfxCtx = new Ctx();
            }
        }
        if (this.sfxCtx && this.sfxCtx.state === "suspended") {
            this.sfxCtx.resume().catch(() => {});
        }
        return this.sfxCtx;
    }

    _attachAnalyser() {
        if (this.analyserReady) return;
        // Avoid MediaElementAudioSourceNode on file:// where null-origin CORS can silence output
        if (location.protocol !== "http:" && location.protocol !== "https:") return;

        try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            this.musicCtx = this._ensureSfxContext() || new Ctx();
            const src = this.musicCtx.createMediaElementSource(this.audioEl);
            this.analyser = this.musicCtx.createAnalyser();
            this.analyser.fftSize = 128;
            this.analyser.smoothingTimeConstant = 0.82;
            src.connect(this.analyser);
            this.analyser.connect(this.musicCtx.destination);
            this.freqData = new Uint8Array(this.analyser.frequencyBinCount);
            this.analyserReady = true;
        } catch (err) {
            // Gracefully fall back to direct audio playback without analyser
            this.analyserReady = false;
        }
    }

    async start() {
        // Call play() synchronously inside the tap gesture before any await (critical for iOS Safari)
        let playPromise = null;
        try {
            this.audioEl.muted = this.isMuted;
            this.audioEl.volume = 0.72;
            playPromise = this.audioEl.play();
        } catch (_) {}

        this._ensureSfxContext();
        this._attachAnalyser();
        if (this.musicCtx && this.musicCtx.state === "suspended") {
            this.musicCtx.resume().catch(() => {});
        }

        if (playPromise) {
            try {
                await playPromise;
                this.isPlaying = true;
                localStorage.setItem(this.storagePlayKey, "true");
            } catch (_) {
                this.isPlaying = false;
            }
        }
    }

    _fadeBgVolume(targetVol, durationMs = 550) {
        if (!this.audioEl) return;
        const startVol = this.audioEl.volume;
        const startTime = performance.now();
        const step = (now) => {
            const p = Math.min(1, (now - startTime) / durationMs);
            this.audioEl.volume = startVol + (targetVol - startVol) * p;
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }

    /**
     * Plays a secret recorded voice note while gently ducking background music.
     */
    playVoiceNote(src, { onStart, onProgress, onEnd, onError } = {}) {
        this.stopVoiceNote();
        if (!src) {
            onError?.("No voice note configured yet.");
            return;
        }

        const voice = new Audio(src);
        voice.preload = "auto";
        voice.setAttribute("playsinline", "");
        this.voiceEl = voice;

        this._fadeBgVolume(0.14, 500);

        voice.addEventListener("ended", () => {
            this.stopVoiceNote();
            onEnd?.();
        });
        voice.addEventListener("error", () => {
            this.stopVoiceNote();
            onError?.("Record your voice note and save it to " + src);
        });

        const p = voice.play();
        if (p) {
            p.then(() => {
                onStart?.();
                this.voiceTimer = setInterval(() => {
                    if (voice.duration > 0) {
                        onProgress?.(voice.currentTime / voice.duration, voice.currentTime, voice.duration);
                    }
                }, 120);
            }).catch(() => {
                this.stopVoiceNote();
                onError?.("Tap again to allow voice playback.");
            });
        }
    }

    stopVoiceNote() {
        if (this.voiceTimer) {
            clearInterval(this.voiceTimer);
            this.voiceTimer = null;
        }
        if (this.voiceEl) {
            try {
                this.voiceEl.pause();
                this.voiceEl.currentTime = 0;
            } catch (_) {}
            this.voiceEl = null;
        }
        this._fadeBgVolume(this.baseVolume, 650);
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.audioEl) {
            this.audioEl.muted = this.isMuted;
            if (!this.isMuted && this.audioEl.paused) {
                this.start();
            }
        }
        return this.isMuted;
    }

    getCurrentTime() {
        return this.audioEl ? this.audioEl.currentTime : 0;
    }

    getAudioEnergy() {
        const t = performance.now() * 0.001;
        if (this.analyser && this.freqData && this.isPlaying && !this.isMuted && !this.audioEl.paused) {
            this.analyser.getByteFrequencyData(this.freqData);
            let bass = 0;
            let mid = 0;
            for (let i = 0; i < 6; i++) bass += this.freqData[i];
            for (let i = 6; i < 24; i++) mid += this.freqData[i];
            const b = Math.min(1, bass / (6 * 255));
            const m = Math.min(1, mid / (18 * 255));
            // Blend subtle ambient floor so stars never look static in quiet sections
            return {
                bass: Math.max(b, 0.14 + Math.sin(t * 1.4) * 0.05),
                mid: Math.max(m, 0.12 + Math.cos(t * 1.1) * 0.04),
                energy: Math.min(1, (b * 0.6 + m * 0.4) + 0.12)
            };
        }
        return {
            bass: 0.18 + Math.sin(t * 1.4) * 0.08,
            mid: 0.16 + Math.cos(t * 1.1) * 0.06,
            energy: 0.18 + Math.sin(t * 1.2) * 0.07
        };
    }

    _playTone(freq, { duration = 0.7, volume = 0.08, type = "sine", delay = 0, slideTo = null } = {}) {
        if (this.isMuted) return;
        const ctx = this._ensureSfxContext();
        if (!ctx) return;

        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideTo) {
            osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
        }

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.05);
    }

    playIgniteChord() {
        const notes = [293.66, 440.00, 587.33, 659.25, 739.99, 880.00];
        notes.forEach((f, idx) => {
            this._playTone(f, {
                duration: 2.2 - idx * 0.15,
                volume: 0.055,
                type: idx % 2 === 0 ? "sine" : "triangle",
                delay: idx * 0.075
            });
        });
    }

    playStarChime(index = 0) {
        const f = this.scale[Math.abs(index) % this.scale.length];
        this._playTone(f, { duration: 1.0, volume: 0.065, type: "sine" });
        this._playTone(f * 2, { duration: 0.65, volume: 0.025, type: "triangle", delay: 0.03 });
    }

    playWhisperSparkle() {
        const f = this.scale[4 + Math.floor(Math.random() * 5)];
        this._playTone(f, { duration: 0.65, volume: 0.045, type: "sine" });
        this._playTone(f * 1.5, { duration: 0.5, volume: 0.022, type: "sine", delay: 0.06 });
    }

    playLanternWhoosh() {
        this._playTone(220, { duration: 0.85, volume: 0.045, type: "sine", slideTo: 587.33 });
        this._playTone(659.25, { duration: 0.9, volume: 0.03, type: "triangle", delay: 0.12 });
    }

    playWaxMelt() {
        [369.99, 440.00, 587.33, 739.99].forEach((f, i) => {
            this._playTone(f, { duration: 1.1, volume: 0.045, type: "sine", delay: i * 0.08 });
        });
    }

    playFireworkBurst() {
        if (this.isMuted) return;
        const ctx = this._ensureSfxContext();
        if (!ctx) return;

        // Soft warm low thump
        this._playTone(135, { duration: 0.45, volume: 0.07, type: "sine", slideTo: 42 });
        // Sparkling high cascade
        for (let i = 0; i < 4; i++) {
            const f = this.scale[5 + Math.floor(Math.random() * 5)] * (i % 2 === 0 ? 1 : 2);
            this._playTone(f, {
                duration: 0.55,
                volume: 0.028,
                type: "sine",
                delay: 0.06 + i * 0.045
            });
        }
    }

    /**
     * Microphone breath detector for blowing out the 23 birthday candles.
     * Calls onProgress(0..1) smoothly and resolves via onExtinguish() once full.
     */
    async startMicBlowDetector({ onLevel, onExtinguish, onError }) {
        this.stopMicBlowDetector();
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            onError?.("Microphone access isn't supported in this browser — use the Hold to Blow button!");
            return;
        }

        try {
            this.micStream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: false,
                    noiseSuppression: false,
                    autoGainControl: false
                }
            });
            const ctx = this._ensureSfxContext();
            const source = ctx.createMediaStreamSource(this.micStream);
            const analyser = ctx.createAnalyser();
            analyser.fftSize = 256;
            analyser.smoothingTimeConstant = 0.5;
            source.connect(analyser);

            const data = new Uint8Array(analyser.frequencyBinCount);
            let blowProgress = 0;
            let triggered = false;
            let baseline = 0;
            let frames = 0;

            const tick = () => {
                if (triggered || !this.micStream) return;
                analyser.getByteFrequencyData(data);

                let sum = 0;
                for (let i = 0; i < data.length; i++) sum += data[i];
                const avg = sum / data.length;

                // Calibrate quick ambient noise floor for first ~15 frames
                frames++;
                if (frames <= 15) {
                    baseline = baseline === 0 ? avg : baseline * 0.8 + avg * 0.2;
                }

                const delta = Math.max(0, avg - Math.max(baseline * 1.15, 16));
                const intensity = Math.min(1, delta / 42);

                if (intensity > 0.28) {
                    blowProgress = Math.min(1, blowProgress + intensity * 0.055);
                } else {
                    blowProgress = Math.max(0, blowProgress - 0.012);
                }

                onLevel?.(intensity, blowProgress);

                if (blowProgress >= 1) {
                    triggered = true;
                    this.stopMicBlowDetector();
                    onExtinguish?.();
                    return;
                }
                this.micRaf = requestAnimationFrame(tick);
            };
            this.micRaf = requestAnimationFrame(tick);
        } catch (err) {
            onError?.("Mic permission wasn't granted — hold the wish button below to blow out the candles!");
        }
    }

    stopMicBlowDetector() {
        if (this.micRaf) {
            cancelAnimationFrame(this.micRaf);
            this.micRaf = null;
        }
        if (this.micStream) {
            this.micStream.getTracks().forEach(t => t.stop());
            this.micStream = null;
        }
    }
}
