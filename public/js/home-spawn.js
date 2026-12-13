// public/js/home-spawn.js — ワールドのホーム（spawnPoint）へ足元を揃える

const DEFAULT_SPAWN = { x: 0, y: 10, z: 0 };

/**
 * @param {import('./world-manager.js').default | null | undefined} worldManager
 * @param {{ x: number, y: number, z: number } | null | undefined} entrySpawnPoint
 * @param {{ position?: { x: number, y: number, z: number } } | null | undefined} spawnPlan
 * @returns {{ x: number, y: number, z: number }}
 */
export function resolveHomeSpawnPoint(worldManager, entrySpawnPoint, spawnPlan) {
    if (
        spawnPlan?.position
        && [spawnPlan.position.x, spawnPlan.position.y, spawnPlan.position.z].every(
            (n) => typeof n === 'number' && Number.isFinite(n)
        )
    ) {
        return {
            x: spawnPlan.position.x,
            y: spawnPlan.position.y,
            z: spawnPlan.position.z,
        };
    }
    const fromWorld = worldManager?.getSpawnPoint?.();
    if (fromWorld && [fromWorld.x, fromWorld.y, fromWorld.z].every((n) => typeof n === 'number' && Number.isFinite(n))) {
        return { x: fromWorld.x, y: fromWorld.y, z: fromWorld.z };
    }
    if (
        entrySpawnPoint
        && [entrySpawnPoint.x, entrySpawnPoint.y, entrySpawnPoint.z].every(
            (n) => typeof n === 'number' && Number.isFinite(n)
        )
    ) {
        return {
            x: entrySpawnPoint.x,
            y: entrySpawnPoint.y,
            z: entrySpawnPoint.z,
        };
    }
    return { ...DEFAULT_SPAWN };
}

/**
 * @param {object} app MetaverseApp
 * @param {{ snapToGround?: boolean, keepPhysicsSuspended?: boolean }} [options]
 * @returns {boolean}
 */
export function applyHomeSpawnPosition(app, options = {}) {
    if (!app?.characterController || !app?.physicsManager) return false;

    const snapToGround = options.snapToGround !== false;
    const keepPhysicsSuspended = options.keepPhysicsSuspended === true;

    const sp = resolveHomeSpawnPoint(app.worldManager, app._entrySpawnPoint, app._entrySpawnPlan);
    app.characterController.setPosition(sp.x, sp.y, sp.z);
    app.characterController.resetVelocity();

    const hasBvh = !!(
        app.physicsManager.collider
        && app.physicsManager.collider.geometry?.boundsTree
    );
    if (snapToGround && hasBvh) {
        app.physicsManager.probeGroundedAtFeet();
        app.physicsManager.snapToFloorFromRayIfPenetrating();
    }

    const pos = app.characterController.getPosition();
    app.playerManager?.updateLocalPlayer?.(pos, app.characterController.getRotation());

    if (keepPhysicsSuspended) {
        app.characterController.setSuspendPhysicsUntilGameplayInput(true);
    }

    app._homeSpawnApplied = true;
    return true;
}