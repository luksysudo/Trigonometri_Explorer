import test from 'node:test';
import assert from 'node:assert/strict';
import {
  degToRad,
  normalizeAngle,
  getTrigValues,
  getRelatedAngleInfo,
  formatDecimal,
  formatCoordDecimal,
  SPECIAL_ANGLES,
  BOUNDARY_ANGLES,
  PREDICTION_TASKS,
} from './trigMath';

test('P = (cos theta, sin theta) matches exact special angle values', () => {
  const v0 = getTrigValues(0);
  assert.equal(v0.x, 1);
  assert.equal(v0.y, 0);
  assert.equal(v0.cosExact, '1');
  assert.equal(v0.sinExact, '0');
  assert.equal(v0.tanExact, '0');

  const v30 = getTrigValues(30);
  assert.ok(Math.abs(v30.x - Math.sqrt(3) / 2) < 1e-9);
  assert.ok(Math.abs(v30.y - 0.5) < 1e-9);
  assert.equal(v30.sinExact, '1/2');
  assert.equal(v30.cosExact, '√3/2');
  assert.equal(v30.tanExact, '√3/3');

  const v45 = getTrigValues(45);
  assert.equal(v45.tanExact, '1');
  assert.equal(v45.sinExact, '√2/2');

  const v60 = getTrigValues(60);
  assert.equal(v60.cosExact, '1/2');
  assert.equal(v60.sinExact, '√3/2');
  assert.equal(v60.tanExact, '√3');

  const v150 = getTrigValues(150);
  assert.equal(v150.cosExact, '-√3/2');
  assert.equal(v150.sinExact, '1/2');
  assert.equal(v150.position, 'Kuadran II');
  assert.equal(v150.sinSign, 'Positif');
  assert.equal(v150.cosSign, 'Negatif');
  assert.equal(v150.tanSign, 'Negatif');
});

test('tan 90° and tan 270° are undefined (never 0)', () => {
  const v90 = getTrigValues(90);
  assert.equal(v90.x, 0);
  assert.equal(v90.y, 1);
  assert.equal(v90.tan, null);
  assert.equal(v90.tanExact, 'Tidak terdefinisi');
  assert.equal(v90.tanSign, 'Tidak terdefinisi');

  const v270 = getTrigValues(270);
  assert.equal(v270.x, 0);
  assert.equal(v270.y, -1);
  assert.equal(v270.tan, null);
  assert.equal(v270.tanExact, 'Tidak terdefinisi');
  assert.equal(v270.tanSign, 'Tidak terdefinisi');
});

test('boundary angles sit on axes and NOT inside quadrants', () => {
  for (const deg of BOUNDARY_ANGLES) {
    const val = getTrigValues(deg);
    assert.equal(val.isBoundary, true);
    assert.equal(val.quadrantNumber, null);
    assert.ok(val.position.startsWith('Sumbu'));
  }

  assert.equal(getTrigValues(0).position, 'Sumbu X positif');
  assert.equal(getTrigValues(90).position, 'Sumbu Y positif');
  assert.equal(getTrigValues(180).position, 'Sumbu X negatif');
  assert.equal(getTrigValues(270).position, 'Sumbu Y negatif');
  assert.equal(getTrigValues(360).position, 'Sumbu X positif');
});

test('all special angles in 0..360 produce exact labels', () => {
  for (const deg of SPECIAL_ANGLES) {
    const val = getTrigValues(deg);
    assert.equal(val.isExact, true);
  }
});

test('quadrant sign patterns hold mathematically', () => {
  const q1 = getTrigValues(40);
  assert.equal(q1.sinSign, 'Positif');
  assert.equal(q1.cosSign, 'Positif');
  assert.equal(q1.tanSign, 'Positif');

  const q2 = getTrigValues(140);
  assert.equal(q2.sinSign, 'Positif');
  assert.equal(q2.cosSign, 'Negatif');
  assert.equal(q2.tanSign, 'Negatif');

  const q3 = getTrigValues(220);
  assert.equal(q3.sinSign, 'Negatif');
  assert.equal(q3.cosSign, 'Negatif');
  assert.equal(q3.tanSign, 'Positif');

  const q4 = getTrigValues(320);
  assert.equal(q4.sinSign, 'Negatif');
  assert.equal(q4.cosSign, 'Positif');
  assert.equal(q4.tanSign, 'Negatif');
});

test('related angles reflect coordinates accurately', () => {
  const r1 = getRelatedAngleInfo(30, '180-alpha');
  assert.equal(r1.relatedDeg, 150);
  assert.ok(Math.abs(r1.relatedValues.x + r1.baseValues.x) < 1e-9);
  assert.ok(Math.abs(r1.relatedValues.y - r1.baseValues.y) < 1e-9);

  const r2 = getRelatedAngleInfo(30, '180+alpha');
  assert.equal(r2.relatedDeg, 210);
  assert.ok(Math.abs(r2.relatedValues.x + r2.baseValues.x) < 1e-9);
  assert.ok(Math.abs(r2.relatedValues.y + r2.baseValues.y) < 1e-9);

  const r3 = getRelatedAngleInfo(30, '360-alpha');
  assert.equal(r3.relatedDeg, 330);
  assert.ok(Math.abs(r3.relatedValues.x - r3.baseValues.x) < 1e-9);
  assert.ok(Math.abs(r3.relatedValues.y + r3.baseValues.y) < 1e-9);
});

test('degToRad and normalizeAngle behave cleanly', () => {
  assert.ok(Math.abs(degToRad(180) - Math.PI) < 1e-12);
  assert.equal(normalizeAngle(360), 360);
  assert.equal(normalizeAngle(0), 0);
  assert.equal(normalizeAngle(-30), 330);
  assert.equal(normalizeAngle(405), 45);
});

test('negative-zero rounding never produces -0,00 or -0,0000', () => {
  assert.equal(formatCoordDecimal(-0.001, 2), '0');
  assert.equal(formatDecimal(-0.00001, 4), '0');
  assert.equal(formatCoordDecimal(-0, 2), '0');
});

test('Pythagorean identity cos^2 + sin^2 = 1 and tan = sin/cos across 0..360', () => {
  for (let d = 0; d <= 360; d++) {
    const v = getTrigValues(d);
    assert.ok(Math.abs(v.x * v.x + v.y * v.y - 1) < 1e-9);
    if (d === 90 || d === 270) {
      assert.equal(v.tan, null);
    } else {
      assert.ok(v.tan !== null);
      assert.ok(Math.abs(v.tan - v.sin / v.cos) < 1e-9);
    }
  }
});

test('prediction tasks strictly match TP 1 & TP 2 with valid options', () => {
  assert.equal(PREDICTION_TASKS.length, 8);
  for (const task of PREDICTION_TASKS) {
    assert.ok(task.objective === 'TP 1' || task.objective === 'TP 2');
    assert.ok(task.options.includes(task.correctOption));
    assert.ok(!/\btan\b/i.test(task.prompt));
  }
});
