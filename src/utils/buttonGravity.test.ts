import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GRAVITY_BUTTON_IDS,
  GRAVITY_BUTTON_META,
  GRAVITY_BUTTONS_STORAGE_KEY,
  VIEWPORT_FLOOR_MARGIN_PX,
  clearButtonGravityStates,
  computeButtonSnapRadius,
  computeFloorTargetY,
  createInitialButtonGravityStates,
  loadButtonGravityStates,
  rectsOverlapWithGap,
  resolveNonOverlappingLandingSlot,
  saveButtonGravityStates,
} from './buttonGravity';

class MemoryStorage {
  private data = new Map<string, string>();
  getItem(key: string): string | null {
    return this.data.has(key) ? this.data.get(key)! : null;
  }
  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }
  removeItem(key: string): void {
    this.data.delete(key);
  }
}

test('all 9 navbar and hero buttons initialize at home with hasFallen=false', () => {
  const initial = createInitialButtonGravityStates();
  assert.equal(Object.keys(initial).length, 9);
  for (const id of GRAVITY_BUTTON_IDS) {
    assert.equal(initial[id].hasFallen, false);
    assert.equal(initial[id].position, 'home');
    assert.ok(GRAVITY_BUTTON_META[id]);
  }
});

test('navbar buttons place speech bubbles below to prevent top clipping', () => {
  for (const id of GRAVITY_BUTTON_IDS) {
    const meta = GRAVITY_BUTTON_META[id];
    if (meta.surface === 'navbar') {
      assert.equal(meta.bubblePlacement, 'below');
    } else {
      assert.equal(meta.bubblePlacement, 'above');
    }
  }
});

test('localStorage persistence saves, loads, handles malformed JSON, and clears cleanly', () => {
  const storage = new MemoryStorage();
  const state = createInitialButtonGravityStates();
  state['hero-projects'] = {
    hasFallen: true,
    position: 'floor',
    floorX: 210,
    tilt: -5,
  };
  state['nav-about'] = {
    hasFallen: true,
    position: 'home',
  };

  saveButtonGravityStates(storage, state);
  const loaded = loadButtonGravityStates(storage);
  assert.equal(loaded['hero-projects'].hasFallen, true);
  assert.equal(loaded['hero-projects'].position, 'floor');
  assert.equal(loaded['hero-projects'].floorX, 210);
  assert.equal(loaded['nav-about'].hasFallen, true);
  assert.equal(loaded['nav-about'].position, 'home');
  assert.equal(loaded['nav-projects'].hasFallen, false);

  storage.setItem(GRAVITY_BUTTONS_STORAGE_KEY, '{corrupt-json');
  const recovered = loadButtonGravityStates(storage);
  assert.equal(recovered['hero-projects'].hasFallen, false);

  saveButtonGravityStates(storage, state);
  const reset = clearButtonGravityStates(storage);
  assert.equal(reset['hero-projects'].hasFallen, false);
  assert.equal(storage.getItem(GRAVITY_BUTTONS_STORAGE_KEY), null);
});

test('computeFloorTargetY lands 30-40px above visible viewport bottom plus mobile safe area', () => {
  assert.ok(VIEWPORT_FLOOR_MARGIN_PX >= 30 && VIEWPORT_FLOOR_MARGIN_PX <= 40);

  const desktopFloor = computeFloorTargetY({
    viewportBottomInStage: 900,
    buttonHeight: 44,
  });
  assert.equal(desktopFloor, 900 - 44 - VIEWPORT_FLOOR_MARGIN_PX);

  // Mobile with tall document still lands above visible screen (844px) + 20px safe area
  const mobileFloor = computeFloorTargetY({
    viewportBottomInStage: 844,
    buttonHeight: 44,
    safeAreaBottom: 20,
  });
  assert.equal(mobileFloor, 844 - 44 - VIEWPORT_FLOOR_MARGIN_PX - 20);
});

test('resolveNonOverlappingLandingSlot spaces multiple fallen buttons cleanly without overlap', () => {
  const first = resolveNonOverlappingLandingSlot({
    preferredX: 580,
    width: 90,
    height: 36,
    viewportWidth: 1440,
    baseFloorY: 830,
    occupiedRects: [],
  });
  assert.deepEqual(first, { x: 580, y: 830 });

  const second = resolveNonOverlappingLandingSlot({
    preferredX: 600,
    width: 90,
    height: 36,
    viewportWidth: 1440,
    baseFloorY: 830,
    occupiedRects: [{ x: first.x, y: first.y, width: 90, height: 36 }],
  });
  assert.equal(second.y, 830);
  assert.equal(
    rectsOverlapWithGap(
      { x: first.x, y: first.y, width: 90, height: 36 },
      { x: second.x, y: second.y, width: 90, height: 36 },
      12
    ),
    false
  );

  // Narrow mobile viewport wraps neatly to a second row when bottom row is full
  const mobileOccupied = [
    { x: 12, y: 766, width: 180, height: 44 },
    { x: 204, y: 766, width: 170, height: 44 },
  ];
  const thirdMobile = resolveNonOverlappingLandingSlot({
    preferredX: 40,
    width: 140,
    height: 44,
    viewportWidth: 390,
    baseFloorY: 766,
    occupiedRects: mobileOccupied,
  });
  assert.ok(thirdMobile.y < 766);
  for (const occ of mobileOccupied) {
    assert.equal(
      rectsOverlapWithGap({ x: thirdMobile.x, y: thirdMobile.y, width: 140, height: 44 }, occ, 12),
      false
    );
  }
});

test('computeButtonSnapRadius scales sensibly for narrow and wide buttons', () => {
  assert.equal(computeButtonSnapRadius(60), 48);
  assert.equal(computeButtonSnapRadius(140), 70);
  assert.equal(computeButtonSnapRadius(240), 92);
});
