import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as m from '../js/motor.js';
import { SOLUCOES, CRITERIOS } from '../js/solucoes.js';

test('pesos padrão somam 100', () => {
  assert.equal(Object.values(m.PESOS_PADRAO).reduce((a, b) => a + b, 0), 100);
});

test('pontuação máxima é 5', () => {
  const n = Object.fromEntries(CRITERIOS.map((c) => [c.chave, 5]));
  assert.equal(m.pontuacao(n), 5);
});

test('ranking padrão: FloodWatch, ForestPulse, EarthChange no topo', () => {
  const r = m.ranking(SOLUCOES);
  assert.deepEqual(r.slice(0, 3).map((s) => s.id), [2, 1, 9]);
  assert.equal(r.length, 10);
  assert.ok(Math.abs(r[0].pontos - 4.575) < 1e-9);
});

test('todas as soluções têm todas as notas entre 1 e 5', () => {
  for (const s of SOLUCOES) for (const c of CRITERIOS) {
    assert.ok(s.notas[c.chave] >= 1 && s.notas[c.chave] <= 5, `${s.nome} ${c.chave}`);
  }
});

test('pesos zerados não quebram', () => {
  assert.equal(m.pontuacao(SOLUCOES[0].notas, {}), 0);
});

test('gerador é determinístico', () => {
  const a = m.aleatorio(3), b = m.aleatorio(3);
  for (let i = 0; i < 5; i++) assert.equal(a(), b());
});

test('cheia aumenta a área de água e expõe população', () => {
  const r = m.gerarRegiao();
  const seca = m.classificarTerreno(r, 1.2);
  const cheia = m.classificarTerreno(r, 4);
  const mSeca = m.mascaraAgua(m.simularSAR(seca, 1), -16);
  const mCheia = m.mascaraAgua(m.simularSAR(cheia, 2), -16);
  const e = m.estatisticas(mSeca, mCheia, 0.25, r.populacao);
  assert.ok(e.areaDepois > e.areaAntes);
  assert.ok(e.novaAgua > 0);
  assert.ok(e.variacaoPct > 0);
  assert.equal(e.areaTotal, 120 * 80 * 0.25);
});

test('limiar simples perde mata alagada (revocação < 1)', () => {
  const r = m.gerarRegiao();
  const cheia = m.classificarTerreno(r, 4);
  assert.ok(cheia.includes(m.CLASSES.MATA_ALAGADA));
  const mc = m.matrizConfusao(m.mascaraAgua(m.simularSAR(cheia, 2), -16), cheia);
  assert.ok(mc.revocacao < 0.95);
  assert.ok(mc.precisao > 0.8);
});

test('filtro de média reduz o desvio do speckle', () => {
  const classes = new Uint8Array(400).fill(m.CLASSES.SOLO);
  const db = m.simularSAR(classes, 5);
  const f = m.filtroMedia(db, 20, 20, 1);
  const dp = (v) => { const mu = v.reduce((a, b) => a + b, 0) / v.length; return Math.sqrt(v.reduce((a, b) => a + (b - mu) ** 2, 0) / v.length); };
  assert.ok(dp(f) < dp(db));
});

test('Otsu separa água (-22 dB) de terra (-7 dB)', () => {
  const vals = [...Array(500).fill(-22), ...Array(500).fill(-7)];
  const t = m.limiarOtsu(vals, -30, 5, 70);
  assert.ok(t > -22 && t <= -7, String(t));
});

test('histograma conta valores dentro do intervalo', () => {
  assert.deepEqual(m.histograma([0, 1, 2, 3, 10], 0, 4, 4), [1, 1, 1, 1]);
});

test('variação percentual é indefinida quando não há água na estiagem', () => {
  const e = m.estatisticas([0, 0], [1, 0], 1);
  assert.equal(e.variacaoPct, null);
  assert.equal(m.estatisticas([0, 0], [0, 0], 1).variacaoPct, 0);
});
