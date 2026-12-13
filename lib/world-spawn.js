// lib/world-spawn.js — ワールド設定から足元スポーン座標を正規化

const DEFAULT_SPAWN = { x: 0, y: 10, z: 0 };

/**
 * @param {unknown} sp
 * @param {{ x: number, y: number, z: number }} [fallback]
 * @returns {{ x: number, y: number, z: number }}
 */
export function normalizeSpawnPoint(sp, fallback = DEFAULT_SPAWN) {
    const base = fallback && typeof fallback === 'object' ? fallback : DEFAULT_SPAWN;
    if (!sp || typeof sp !== 'object') {
        return { x: base.x, y: base.y, z: base.z };
    }
    const x = Number(sp.x);
    const y = Number(sp.y);
    const z = Number(sp.z);
    return {
        x: Number.isFinite(x) ? x : base.x,
        y: Number.isFinite(y) ? y : base.y,
        z: Number.isFinite(z) ? z : base.z,
    };
}

/**
 * @param {unknown} worldConfig
 * @returns {{ x: number, y: number, z: number }}
 */
export function getSpawnPointFromWorldConfig(worldConfig) {
    if (!worldConfig || typeof worldConfig !== 'object') {
        return { ...DEFAULT_SPAWN };
    }
    return normalizeSpawnPoint(worldConfig.spawnPoint, DEFAULT_SPAWN);
}