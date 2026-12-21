// Tests du moteur de calcul sur les cas des TD (pizzeria)
const E = require('../src/engine.js');
const base = { k1Row: 'k1_autres', layers: 1, network: 'public', usage: 'autres', cable: 'generic', ame: 'Cu' };
const cases = [
  { name: 'Pétrin mono 22,41 A', c: { supply: 'mono', U: 230, powerMode: 'IB', IB: 22.41, cosphi: 0.97, load: 'moteur', protection: 'disj', letterRow: 'b_conduit', k2Row: 'k2_noyes', nCircuits: 1, isol: 'PVC', temp: 30, L: 15, duUpstream: 0 }, exp: { In: 25, K: 1, thermal: 4, final: 4 } },
  { name: 'Four tri 24 kW', c: { supply: 'triN', U: 400, powerMode: 'P', power: 24, powerUnit: 'kW', cosphi: 1, load: 'resistif', protection: 'disj', letterRow: 'e_echelle', k2Row: 'k2_ef_tablette', nCircuits: 5, isol: 'PR', temp: 45, L: 25, duUpstream: 0, cable: 'R2V' }, exp: { In: 40, K: 0.653, thermal: 10, final: 10, cable: 'U-1000 R2V 5G10' } },
  { name: 'Moteur 7,5 ch', c: { supply: 'tri', U: 400, powerMode: 'P', power: 7.5, powerUnit: 'ch', pIsUseful: true, eta: 80, cosphi: 0.85, load: 'moteur', protection: 'disj', letterRow: 'e_echelle', k2Row: 'k2_ef_tablette', nCircuits: 5, isol: 'PVC', temp: 40, L: 70, duUpstream: 2.1 }, exp: { In: 16, K: 0.653, thermal: 2.5, final: 2.5 } },
  { name: 'Moteur 7,5 ch (ΔU sur In)', c: { supply: 'tri', U: 400, powerMode: 'P', power: 7.5, powerUnit: 'ch', pIsUseful: true, eta: 80, cosphi: 0.85, load: 'moteur', protection: 'disj', letterRow: 'e_echelle', k2Row: 'k2_ef_tablette', nCircuits: 5, isol: 'PVC', temp: 40, L: 70, duUpstream: 2.1, duBasis: 'In' }, exp: { In: 16, thermal: 2.5, final: 4 } },
  { name: 'Four mono 4,5 kW', c: { supply: 'mono', U: 230, powerMode: 'P', power: 4.5, powerUnit: 'kW', cosphi: 1, load: 'resistif', protection: 'disj', letterRow: 'b_conduit', k1Row: 'k1_isol_direct', k2Row: 'k2_noyes', nCircuits: 1, isol: 'PR', temp: 40, L: 85, duUpstream: 2.1, cable: 'R2V' }, exp: { In: 20, K: 0.637, thermal: 4, final: 16, cable: 'U-1000 R2V 3G16' } },
  { name: 'Fusible gG 10 A', c: { supply: 'mono', U: 230, powerMode: 'IB', IB: 9, cosphi: 1, load: 'autre', protection: 'fus', letterRow: 'b_conduit', k2Row: 'k2_noyes', nCircuits: 1, isol: 'PVC', temp: 30, L: 10, duUpstream: 0 }, exp: { In: 10, thermal: 1.5 } }
];
let fail = 0;
for (const { name, c, exp } of cases) {
  const r = E.compute(Object.assign({}, base, c));
  const got = { In: r.steps.prot && r.steps.prot.In, K: r.steps.k && r.steps.k.K, thermal: r.steps.thermal && r.steps.thermal.S, final: r.finalS, cable: r.cable && r.cable.text };
  const bad = Object.keys(exp).filter((k) => (typeof exp[k] === 'number' ? Math.abs(got[k] - exp[k]) > 0.001 : got[k] !== exp[k]));
  console.log((bad.length ? '✘ ' : '✔ ') + name, JSON.stringify(got));
  if (bad.length) { fail++; console.log('   attendu', JSON.stringify(exp)); }
}
if (fail) { console.error(fail + ' test(s) en échec'); process.exit(1); }

// Bilan de puissance (Boucherot) de la pizzeria
{
  const C = (o) => Object.assign({}, base, o);
  const circuits = [
    C(cases[1].c), C(Object.assign({}, cases[0].c, { phase: 'L2' })), C(cases[2].c), C(Object.assign({}, cases[4].c, { phase: 'L1' }))
  ];
  const b = E.boucherot(circuits, { supply: 'triN', U: 400, ks: 1 });
  const ok = Math.abs(b.P - 40400) < 5 && Math.abs(b.Ib - 58.9) < 0.2 && Math.abs(b.Imax - 67.4) < 0.3 && b.IB === b.Imax;
  console.log((ok ? '✔ ' : '✘ ') + 'Boucherot pizzeria', JSON.stringify({ P: Math.round(b.P), Q: Math.round(b.Q), S: Math.round(b.S), Ib: E.r2(b.Ib), Imax: E.r2(b.Imax), cos: E.r2(b.cos) }));
  if (!ok) { console.error('Boucherot en échec'); process.exit(1); }
  const w = E.boucherot(circuits, { supply: 'tri', U: 400 });
  if (!w.warnings.includes('warn_noN')) { console.error('avertissement neutre manquant'); process.exit(1); }
}
// K2 : plusieurs couches et plus de 9 câbles
{
  const c = Object.assign({}, base, cases[1].c, { nCircuits: 12, multiLayer: true, layers: 3 });
  const r = E.compute(c);
  const ok = Math.abs(r.steps.k.k2Base - 0.72) < 1e-9 && Math.abs(r.steps.k.k2 - 0.526) < 0.001 && r.steps.k.layers === 3;
  const c2 = Object.assign({}, base, cases[0].c, { nCircuits: 14 });
  const r2 = E.compute(c2);
  const ok2 = r2.steps.k.k2 === 0.4; // encastrés, colonne 16
  console.log((ok && ok2 ? '✔ ' : '✘ ') + 'K2 couches et > 9', r.steps.k.k2, r2.steps.k.k2);
  if (!(ok && ok2)) process.exit(1);
}
console.log('Tous les tests sont passés.');
