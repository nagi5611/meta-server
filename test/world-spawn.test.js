import test from 'node:test';
import assert from 'node:assert/strict';
import { getSpawnPointFromWorldConfig, normalizeSpawnPoint } from '../lib/world-spawn.js';

test('normalizeSpawnPoint uses defaults for invalid input', () => {
    const sp = normalizeSpawnPoint({ x: 'bad', y: 5, z: 3 });
    assert.equal(sp.x, 0);
    assert.equal(sp.y, 5);
    assert.equal(sp.z, 3);
});

test('getSpawnPointFromWorldConfig reads world spawnPoint', () => {
    const sp = getSpawnPointFromWorldConfig({
        spawnPoint: { x: 12, y: 8.5, z: -4 },
    });
    assert.deepEqual(sp, { x: 12, y: 8.5, z: -4 });
});

test('getSpawnPointFromWorldConfig falls back when missing', () => {
    assert.deepEqual(getSpawnPointFromWorldConfig(null), { x: 0, y: 10, z: 0 });
});