import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

// 単体HTMLに同梱する、DOMに依存しない計算部分をそのまま検査する。
const html = readFileSync(new URL('../../site/experiments/block-shadow/index.html', import.meta.url), 'utf8');
const model = html.match(/<script id="model">([\s\S]*?)<\/script>/)[1];
const { sunPosition, aperture, projection } = Function(model + '\nreturn { sunPosition, aperture, projection };')();

test('那覇付近の太陽位置を独立なNREL SPAの値と照合する（幾何高度、方位は北から時計回り）', () => {
  // pvlib 0.16.2、標高0 m、ΔT=69 s。生成条件は docs/block-shadow/README.md。
  for (const [day, minute, altitude, bearing] of [
    ['03-20', 540, 31.5137, 107.9028], ['03-20', 720, 62.1429, 159.9757], ['03-20', 960, 34.4691, 250.0632],
    ['06-21', 540, 42.3715, 81.3148], ['06-21', 750, 87.2181, 175.1736], ['06-21', 960, 42.8240, 278.5234],
    ['12-22', 540, 19.4043, 130.0501], ['12-22', 720, 39.9024, 171.7225], ['12-22', 960, 18.5984, 230.6965],
  ]) {
    const { alt, az } = sunPosition(day, minute);
    assert.ok(Math.abs(alt - altitude) < 0.1, `${day} ${minute} 高度 ${alt}`);
    assert.ok(Math.abs((az - bearing + 540) % 360 - 180) < 0.1, `${day} ${minute} 方位 ${az}`);
  }
});

const bounds = poly => [0, 1].flatMap(axis => {
  const values = poly.map(p => p[axis]);
  return [Math.min(...values), Math.max(...values)].map(v => Math.round(v * 1000) / 1000);
});

test('正面45°では内面の高さと床の奥行きが等しく、厚み分だけ奥側が削れる', () => {
  const sun = { alt: 45, az: 180 };
  const thin = projection(sun, 180, 'square', 0);
  const thick = projection(sun, 180, 'square', 100);
  assert.equal(thin.patches.length, 40);
  assert.deepEqual(bounds(thin.patches[0]), [-1235, -1005, 45, 275]);
  assert.deepEqual(bounds(thick.patches[0]), [-1235, -1005, 45, 175]);
  assert.deepEqual(bounds(projection(sun, 180, 'circle', 100).patches[0]).slice(2), [45, 175]);
  assert.equal(projection({ alt: 70, az: 180 }, 180, 'square', 100).state, 'blocked');
});

test('斜光は太陽と反対の側へ落ち、壁に沿う成分の分だけ横にずれる', () => {
  // 高度45°・相対方位30°で高さ z から x は -z/2、奥行きは z√3/2。
  const right = projection({ alt: 45, az: 210 }, 180, 'square', 0);
  const left = projection({ alt: 45, az: 150 }, 180, 'square', 0);
  assert.deepEqual(bounds(right.patches[0]), [-1372.5, -1027.5, 38.971, 238.157]);
  assert.deepEqual(bounds(left.patches[0]), [-1212.5, -867.5, 38.971, 238.157]);
});

// 反時計回りの凸片の和に点が入るかを外積で調べる。
const inside = (polys, x, z) => polys.some(poly => poly.every(([a, b], i) => {
  const [c, d] = poly[(i + 1) % poly.length];
  return (c - a) * (z - b) - (d - b) * (x - a) >= -1e-8;
}));

test('十字の両端が穴でも途中で壁に衝突する線分は除く。中央を通れば残す', () => {
  // (110,0) → (0,110) は中点(55,55)が壁。 (90,0) → (0,90) は通る。
  assert.equal(inside(aperture('cross', -110, 110), 110, 0), false);
  assert.equal(inside(aperture('cross', -90, 90), 90, 0), true);
  for (const dx of [-110, 60, 100]) {
    for (const dz of [45, 110, 150]) {
      const polys = aperture('cross', dx, dz);
      for (let x = -115; x <= 115; x += 10) {
        for (let z = -115; z <= 115; z += 10) {
          // 5 mm 格子にある全ての境界の通過を独立に細かく検査する。
          let clear = true;
          for (let i = 0; i <= 600; i++) {
            const u = Math.abs(x + dx * i / 600);
            const v = Math.abs(z + dz * i / 600);
            if (Math.max(u, v) > 115 || Math.min(u, v) > 50) { clear = false; break; }
          }
          assert.equal(inside(polys, x, z), clear, `${x},${z} + ${dx},${dz}`);
        }
      }
    }
  }
});

test('厚みを増やしたときに新たに通る点がない', () => {
  for (const shape of ['circle', 'square', 'cross']) {
    const sets = [0, 25, 50, 100, 150, 250].map(t => aperture(shape, -0.7 * t, 1.2 * t));
    for (let x = -115; x <= 115; x += 5) {
      for (let z = -115; z <= 115; z += 5) {
        const flags = sets.map(polys => Number(inside(polys, x, z))).join('');
        assert.doesNotMatch(flags, /01/, `${shape} ${x},${z}`);
      }
    }
  }
});

test('夜・裏面・壁と平行・地平線付近・完全遮光を区別し、描画は有限な床に限定する', () => {
  for (const [alt, az, status] of [[0, 180, 'night'], [-1, 180, 'night'], [20, 0, 'back'],
    [10, 90, 'back'], [90, 180, 'back'], [1e-10, 180, 'outside'], [89.99, 180, 'blocked']]) {
    assert.equal(projection({ alt, az }, 180, 'circle', 100).state, status);
  }
  for (const alt of [1e-8, 0.8, 1.5, 45, 89.999]) {
    for (const az of [90.000001, 115, 180, 265]) {
      const { patches = [] } = projection({ alt, az }, 180, 'circle', 0);
      for (const poly of patches) {
        for (const [x, y] of poly) assert.ok(Math.abs(x) <= 1800.00001 && y >= 0 && y <= 2100.00001);
      }
    }
  }
});

test('夏至の西壁は午後に遮光から通過に変わり、日没前には床の外へ出る', () => {
  const states = minute => [0, 100].map(t => projection(sunPosition('06-21', minute), 270, 'circle', t).state);
  assert.deepEqual(states(840), ['lit', 'blocked']);
  assert.deepEqual(states(960), ['lit', 'lit']);
  assert.deepEqual(states(1157), ['outside', 'outside']);
  assert.deepEqual(states(1200), ['night', 'night']);
});
