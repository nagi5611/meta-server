import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveHomeSpawnPoint } from '../public/js/home-spawn.js';

test('resolveHomeSpawnPoint prefers spawn plan position', () => {
    const sp = resolveHomeSpawnPoint(
        { getSpawnPoint: () => ({ x: 1, y: 2, z: 3 }) },
        { x: 4, y: 5, z: 6 },
        { position: { x: 9, y: 8, z: 7 } }
    );
    assert.deepEqual(sp, { x: 9, y: 8, z: 7 });
});

test('resolveHomeSpawnPoint uses world spawn when no plan', () => {
    const sp = resolveHomeSpawnPoint(
        { getSpawnPoint: () => ({ x: 1, y: 2, z: 3 }) },
        null,
        null
    );
    assert.deepEqual(sp, { x: 1, y: 2, z: 3 });
});