/*
 * Unit tests for the 3-level Mars Outpost Ares-9 campaign:
 * map integrity, BFS reachability (keycards, doors, Intel, Hidden Spy Nodes, Exit),
 * trolley-problem dilemmas, hidden third-way unlock rules, and multi-ending resolution.
 * Run: node --test test/mars-campaign.test.js
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Mars = require('../mars-campaign.js');

function findChar(map, ch) {
  const hits = [];
  for (let r = 0; r < map.length; r++) {
    for (let c = 0; c < map[r].length; c++) {
      if (map[r][c] === ch) hits.push({ r, c });
    }
  }
  return hits;
}

function reachableCells(map) {
  const start = findChar(map, 'P')[0];
  assert.ok(start, 'map must have a player spawn P');

  const keys = { red: false, blue: false, yellow: false };
  const visited = new Set();

  let progressed = true;
  while (progressed) {
    progressed = false;
    visited.clear();
    const queue = [start];
    visited.add(start.r + ',' + start.c);

    while (queue.length) {
      const cur = queue.shift();
      const ch = map[cur.r][cur.c];
      if (ch === 'r' && !keys.red) { keys.red = true; progressed = true; }
      if (ch === 'b' && !keys.blue) { keys.blue = true; progressed = true; }
      if (ch === 'y' && !keys.yellow) { keys.yellow = true; progressed = true; }

      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [dr, dc] of dirs) {
        const nr = cur.r + dr;
        const nc = cur.c + dc;
        if (nr < 0 || nr >= map.length || nc < 0 || nc >= map[nr].length) continue;
        const key = nr + ',' + nc;
        if (visited.has(key)) continue;
        const nch = map[nr][nc];
        if (nch === '#' || nch === '=') continue;
        if (nch === 'R' && !keys.red) continue;
        if (nch === 'B' && !keys.blue) continue;
        if (nch === 'Y' && !keys.yellow) continue;
        visited.add(key);
        queue.push({ r: nr, c: nc });
      }
    }
  }

  return { visited, keys };
}

test('campaign has exactly 3 Mars outpost sectors with complete story and dilemma definitions', () => {
  assert.equal(Mars.LEVELS.length, 3);
  for (let i = 0; i < Mars.LEVELS.length; i++) {
    const lv = Mars.LEVELS[i];
    assert.ok(lv.id && lv.name && lv.sub && lv.intro, `level ${i} missing metadata`);
    assert.ok(Array.isArray(lv.briefing) && lv.briefing.length >= 2, `level ${i} must have multi-beat briefing story`);
    assert.ok(lv.theme && typeof lv.theme.sky === 'number' && typeof lv.theme.fog === 'number');
    assert.ok(lv.intel && lv.intel.I && lv.intel.H, `level ${i} must define both I and H intel logs`);
    assert.equal(lv.intel.I.isHiddenKey, false);
    assert.equal(lv.intel.H.isHiddenKey, true);
    assert.ok(lv.dilemma && lv.dilemma.optionA && lv.dilemma.optionB && lv.dilemma.optionC);
    assert.equal(lv.dilemma.optionA.id, 'A');
    assert.equal(lv.dilemma.optionB.id, 'B');
    assert.equal(lv.dilemma.optionC.id, 'C');
  }
});

test('all 3 Mars sectors have rectangular walled maps, valid door frames, and reachable objectives', () => {
  for (let i = 0; i < Mars.LEVELS.length; i++) {
    const lv = Mars.LEVELS[i];
    const map = lv.map;
    const width = map[0].length;
    for (let r = 0; r < map.length; r++) {
      assert.equal(map[r].length, width, `${lv.id} row ${r} width mismatch`);
      assert.equal(map[r][0], '#', `${lv.id} row ${r} left edge must be wall`);
      assert.equal(map[r][width - 1], '#', `${lv.id} row ${r} right edge must be wall`);
    }
    assert.equal(map[0], '#'.repeat(width), `${lv.id} top border must be solid`);
    assert.equal(map[map.length - 1], '#'.repeat(width), `${lv.id} bottom border must be solid`);

    // Every door must be framed by opposing walls horizontally or vertically
    for (let r = 1; r < map.length - 1; r++) {
      for (let c = 1; c < width - 1; c++) {
        const ch = map[r][c];
        if (ch === 'D' || ch === 'R' || ch === 'B' || ch === 'Y') {
          const horizFrame = map[r][c - 1] === '#' && map[r][c + 1] === '#';
          const vertFrame = map[r - 1][c] === '#' && map[r + 1][c] === '#';
          assert.ok(horizFrame || vertFrame, `${lv.id} door ${ch} at (${r},${c}) lacks opposing wall frame`);
        }
      }
    }

    assert.equal(findChar(map, 'P').length, 1, `${lv.id} must have exactly one spawn P`);
    assert.equal(findChar(map, 'I').length, 1, `${lv.id} must have one Intel terminal I`);
    assert.equal(findChar(map, 'H').length, 1, `${lv.id} must have one Hidden Spy Node H`);
    assert.equal(findChar(map, 'E').length, 1, `${lv.id} must have one Extraction Relay E`);

    const { visited } = reachableCells(map);
    for (const target of ['I', 'H', 'E']) {
      const pos = findChar(map, target)[0];
      assert.ok(
        visited.has(pos.r + ',' + pos.c),
        `${lv.id} objective ${target} at (${pos.r},${pos.c}) is not reachable from P`
      );
    }
  }

  // Final sector must include the Warden Frame boss
  assert.equal(findChar(Mars.LEVELS[2].map, 'W').length, 1);
  assert.ok(Mars.ENEMY_TYPES['W'] && Mars.ENEMY_TYPES['W'].kind === 'boss');
});

test('hidden third-way unlock rules work per-sector and reward finding both prior spy nodes on Sector 3', () => {
  assert.equal(Mars.canUnlockHiddenWay(0, {}), false);
  assert.equal(Mars.canUnlockHiddenWay(0, { 0: true }), true);
  assert.equal(Mars.canUnlockHiddenWay(1, { 0: true }), false);
  assert.equal(Mars.canUnlockHiddenWay(1, { 1: true }), true);
  assert.equal(Mars.canUnlockHiddenWay(2, { 0: true }), false);
  assert.equal(Mars.canUnlockHiddenWay(2, { 2: true }), true);
  assert.equal(Mars.canUnlockHiddenWay(2, { 0: true, 1: true }), true);
});

test('resolveCampaignEnding produces distinct endings for Perfect Ghost Protocol, Hidden, Scorched, and Bitter Ascent', () => {
  const perfect = Mars.resolveCampaignEnding([{ choice: 'C' }, { choice: 'C' }, { choice: 'C' }]);
  assert.match(perfect.kicker, /PERFECT GHOST PROTOCOL/);
  assert.match(perfect.title, /THIRD WAY/);

  const hidden = Mars.resolveCampaignEnding([{ choice: 'A' }, { choice: 'B' }, { choice: 'C' }]);
  assert.match(hidden.kicker, /HIDDEN ENDING/);
  assert.match(hidden.title, /SHADOW HANDLER/);

  const scorched = Mars.resolveCampaignEnding([{ choice: 'A' }, { choice: 'A' }, { choice: 'A' }]);
  assert.match(scorched.kicker, /SCORCHED RED DUST/);

  const bitter = Mars.resolveCampaignEnding([{ choice: 'B' }, { choice: 'A' }, { choice: 'B' }]);
  assert.match(bitter.kicker, /BITTER ASCENT/);
});
