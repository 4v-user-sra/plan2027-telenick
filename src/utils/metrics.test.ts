import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  calculateChannelShare,
  calculatePipelineConversionTarget,
  sumBudgetValues,
  formatBRL,
} from './metrics';

test('calculateChannelShare computes accurate rounded percentages', () => {
  assert.equal(calculateChannelShare(13353, 20500.92), 39);
  assert.equal(calculateChannelShare(4231, 882), 83);
  assert.equal(calculateChannelShare(0, 0), 0);
});

test('calculatePipelineConversionTarget calculates 10% of 500k pipeline correctly', () => {
  assert.equal(calculatePipelineConversionTarget(500000, 10), 50000);
  assert.equal(calculatePipelineConversionTarget(0, 10), 0);
});

test('sumBudgetValues totals monthly budgets and ignores invalid values', () => {
  assert.equal(sumBudgetValues([300, 600, 1200]), 2100);
  assert.equal(sumBudgetValues([400, 300, 300]), 1000);
  assert.equal(sumBudgetValues([-100, Number.NaN, 500]), 500);
});

test('formatBRL formats Brazilian Real currency cleanly', () => {
  const formatted = formatBRL(50000);
  assert.ok(formatted.includes('50.000'));
  assert.ok(formatted.includes('R$'));
});

test('no legacy Intec strings remain in src/ or index.html', () => {
  const filesToCheck = [
    path.resolve(process.cwd(), 'index.html'),
    path.resolve(process.cwd(), 'src/data.ts'),
  ];
  const forbidden = ['Intec', 'Arujá', 'Bessan', 'Katiane'];

  for (const filePath of filesToCheck) {
    const content = fs.readFileSync(filePath, 'utf-8');
    for (const term of forbidden) {
      assert.equal(
        content.includes(term),
        false,
        `Legacy term "${term}" found in ${filePath}`
      );
    }
  }
});
