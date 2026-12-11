import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialFloatingStates,
  loadFloatingStates,
  saveFloatingStates,
  clearFloatingStates,
  stepGravityBody,
  isWithinSnapRadius,
  pickGhostReaction,
  GHOST_REACTIONS,
  FLOATING_STORAGE_KEY,
} from './floatingPhysics';

test('stepGravityBody accelerates downward, bounces on floor, and eventually settles', () => {
  let body = {
    x: 200,
    y: 40,
    vx: 15,
    vy: 0,
    angle: 0,
    vAngle: 90,
    settled: false,
  };

  const bounds = { minX: 0, maxX: 800, floorY: 300 };
  let sawBounce = false;

  for (let i = 0; i < 240; i++) {
    body = stepGravityBody(body, 1 / 60, bounds);
    if (body.vy < 0) {
      sawBounce = true;
    }
    if (body.settled) break;
  }

  assert.equal(sawBounce, true);
  assert.equal(body.settled, true);
  assert.equal(body.y, bounds.floorY);
  assert.equal(body.vy, 0);
});

test('isWithinSnapRadius detects proximity accurately', () => {
  assert.equal(isWithinSnapRadius({ x: 100, y: 100 }, { x: 120, y: 120 }, 48), true);
  assert.equal(isWithinSnapRadius({ x: 100, y: 100 }, { x: 200, y: 200 }, 48), false);
});

test('pickGhostReaction returns valid funny reaction message', () => {
  for (const seed of [0, 0.2, 0.5, 0.8, 0.99]) {
    const msg = pickGhostReaction(seed);
    assert.ok(GHOST_REACTIONS.includes(msg));
  }
});

test('floating button states persist and reset cleanly via storage interface', () => {
  const mem = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => {
      mem.set(k, v);
    },
    removeItem: (k: string) => {
      mem.delete(k);
    },
  };

  const initial = loadFloatingStates(mockStorage);
  assert.equal(initial.projects.hasFallen, false);
  assert.equal(initial.projects.position, 'home');

  const updated = {
    ...initial,
    projects: { hasFallen: true, position: 'floor' as const, floorX: 320, tilt: -6 },
  };
  saveFloatingStates(mockStorage, updated);
  assert.ok(mem.has(FLOATING_STORAGE_KEY));

  const reloaded = loadFloatingStates(mockStorage);
  assert.equal(reloaded.projects.hasFallen, true);
  assert.equal(reloaded.projects.position, 'floor');
  assert.equal(reloaded.projects.floorX, 320);

  const reset = clearFloatingStates(mockStorage);
  assert.deepEqual(reset, createInitialFloatingStates());
  assert.equal(mem.has(FLOATING_STORAGE_KEY), false);
});
