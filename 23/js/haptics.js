/**
 * Tactile Mobile Haptic Feedback Helper
 * Uses subtle vibration rhythms on supported mobile devices and safely no-ops elsewhere.
 */

const canVibrate = typeof navigator !== "undefined" && typeof navigator.vibrate === "function";

function vibe(pattern) {
    if (!canVibrate) return;
    try {
        navigator.vibrate(pattern);
    } catch (_) {
        // Ignore browser autoplay/permission restrictions
    }
}

export const haptics = {
    tap: () => vibe(12),
    chime: () => vibe([14, 24, 18]),
    ignite: () => vibe([20, 40, 35, 45, 70]),
    waxMelt: () => vibe([25, 35, 45, 35, 80]),
    candleOut: () => vibe([16, 22, 24]),
    firework: () => vibe([35, 55, 45, 65, 35]),
    lantern: () => vibe([15, 25, 32])
};
