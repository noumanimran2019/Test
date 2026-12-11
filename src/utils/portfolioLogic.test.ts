import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseRoute,
  serializeRoute,
  filterProjects,
  getAdjacentProjects,
  formatPixelClock,
  pickNextInspirationIndex,
  getVoxelMaterialByClicks,
  validateContactForm,
  VOXEL_MATERIALS,
  getNextMorphPhase,
  getPixelMorphGridSize,
  getGlitchIntensity,
} from './portfolioLogic';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';

test('parseRoute and serializeRoute handle all portfolio routes', () => {
  assert.deepEqual(parseRoute(''), { page: 'home' });
  assert.deepEqual(parseRoute('#/'), { page: 'home' });
  assert.deepEqual(parseRoute('#/projects'), { page: 'projects' });
  assert.deepEqual(parseRoute('#/projects/eunx'), { page: 'case-study', slug: 'eunx' });
  assert.deepEqual(parseRoute('#/about'), { page: 'about' });
  assert.deepEqual(parseRoute('#/experience'), { page: 'experience' });
  assert.deepEqual(parseRoute('#/playground'), { page: 'playground' });
  assert.deepEqual(parseRoute('#/contact'), { page: 'contact' });
  assert.deepEqual(parseRoute('#/unknown-route'), { page: 'home' });

  assert.equal(serializeRoute({ page: 'case-study', slug: 'verda' }), '#/projects/verda');
  assert.equal(serializeRoute({ page: 'playground' }), '#/playground');
});

test('filterProjects returns all 5 projects for All and filters specific categories', () => {
  const all = filterProjects(PORTFOLIO_PROJECTS, 'All');
  assert.equal(all.length, 5);

  const fintech = filterProjects(PORTFOLIO_PROJECTS, 'Fintech & Crypto');
  assert.equal(fintech.length, 1);
  assert.equal(fintech[0].slug, 'eunx');
  assert.equal(fintech[0].confidential, true);
});

test('getAdjacentProjects wraps cleanly around project list', () => {
  const firstAdj = getAdjacentProjects(PORTFOLIO_PROJECTS, 'eunx');
  assert.equal(firstAdj.prev?.slug, 'verda');
  assert.equal(firstAdj.next?.slug, 'buildmystore');

  const lastAdj = getAdjacentProjects(PORTFOLIO_PROJECTS, 'verda');
  assert.equal(lastAdj.prev?.slug, 'skillswap');
  assert.equal(lastAdj.next?.slug, 'eunx');
});

test('formatPixelClock formats 12h and 24h time with zero padding', () => {
  const morning = new Date(2026, 5, 15, 9, 4, 7);
  const snap12 = formatPixelClock(morning, false);
  assert.equal(snap12.hours, '09');
  assert.equal(snap12.minutes, '04');
  assert.equal(snap12.seconds, '07');
  assert.equal(snap12.period, 'AM');

  const evening = new Date(2026, 5, 15, 21, 30, 0);
  const snap24 = formatPixelClock(evening, true);
  assert.equal(snap24.hours, '21');
  assert.equal(snap24.period, '24H');
});

test('pickNextInspirationIndex never returns the current index when total > 1', () => {
  for (let current = 0; current < 8; current++) {
    for (const r of [0, 0.25, 0.5, 0.99]) {
      const next = pickNextInspirationIndex(8, current, r);
      assert.notEqual(next, current);
      assert.ok(next >= 0 && next < 8);
    }
  }
});

test('getVoxelMaterialByClicks cycles deterministically across materials', () => {
  assert.equal(getVoxelMaterialByClicks(0).name, VOXEL_MATERIALS[0].name);
  assert.equal(getVoxelMaterialByClicks(1).name, VOXEL_MATERIALS[1].name);
  assert.equal(getVoxelMaterialByClicks(VOXEL_MATERIALS.length).name, VOXEL_MATERIALS[0].name);
});

test('validateContactForm rejects invalid inputs and accepts complete messages', () => {
  const emptyResult = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    topic: 'Product Role',
    message: 'Too short',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const validResult = validateContactForm({
    name: 'Sarah Chen',
    email: 'sarah@studio.co',
    topic: 'Design Collaboration',
    message: 'We would love to chat about a senior product designer opportunity.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('portrait morph phase transitions cycle continuously and mosaic grid peaks at midpoint', () => {
  assert.equal(getNextMorphPhase('original'), 'to-pixelated');
  assert.equal(getNextMorphPhase('to-pixelated'), 'pixelated');
  assert.equal(getNextMorphPhase('pixelated'), 'to-original');
  assert.equal(getNextMorphPhase('to-original'), 'original');

  assert.equal(getPixelMorphGridSize(0.5), 10);
  assert.ok(getPixelMorphGridSize(0) > getPixelMorphGridSize(0.5));
  assert.ok(getPixelMorphGridSize(1) > getPixelMorphGridSize(0.5));

  assert.equal(getGlitchIntensity(0), 0);
  assert.equal(getGlitchIntensity(0.5), 1);
  assert.equal(getGlitchIntensity(1), 0);
});

