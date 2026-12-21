/* CÂBLE DUO — moteur de calcul
 * Méthode NF C 15-100 / guide Schneider (lettre de sélection, K1, K2, K3, Iz)
 * IB <= In <= Iz, I'z = k3.In / K, vérification de la chute de tension.
 * Auteur : Jacques Branas (avec Claude). Licence : voir LICENSE.
 */
(function (root) {
  'use strict';

  // ---------- Tableaux ----------
  // Courants admissibles Iz (A) : 9 colonnes, null = case vide
  const IZ = {
    Cu: {
      1.5: [15.5, 17.5, 18.5, 19.5, 22, 23, 24, 26, null],
      2.5: [21, 24, 25, 27, 30, 31, 33, 36, null],
      4: [28, 32, 34, 36, 40, 42, 45, 49, null],
      6: [36, 41, 43, 48, 51, 54, 58, 63, null],
      10: [50, 57, 60, 63, 70, 75, 80, 86, null],
      16: [68, 76, 80, 85, 94, 100, 107, 115, null],
      25: [89, 96, 101, 112, 119, 127, 138, 149, 161],
      35: [110, 119, 126, 138, 147, 158, 169, 185, 200],
      50: [134, 144, 153, 168, 179, 192, 207, 225, 242],
      70: [171, 184, 196, 213, 229, 246, 268, 289, 310],
      95: [207, 223, 238, 258, 278, 298, 328, 352, 377],
      120: [239, 259, 276, 299, 322, 346, 382, 410, 437],
      150: [null, 299, 319, 344, 371, 395, 441, 473, 504],
      185: [null, 341, 364, 392, 424, 450, 506, 542, 575],
      240: [null, 403, 430, 461, 500, 538, 599, 641, 679],
      300: [null, 464, 497, 530, 576, 621, 693, 741, 783],
      400: [null, null, null, null, 656, 754, 825, null, 940],
      500: [null, null, null, null, 749, 868, 946, null, 1083],
      630: [null, null, null, null, 855, 1005, 1088, null, 1254]
    },
    Al: {
      2.5: [16.5, 18.5, 19.5, 21, 23, 25, 26, 28, null],
      4: [22, 25, 26, 28, 31, 33, 35, 38, null],
      6: [28, 32, 33, 36, 39, 43, 45, 49, null],
      10: [39, 44, 46, 49, 54, 58, 62, 67, null],
      16: [53, 59, 61, 66, 73, 77, 84, 91, null],
      25: [70, 73, 78, 83, 90, 97, 101, 108, 121],
      35: [86, 90, 96, 103, 112, 120, 126, 135, 150],
      50: [104, 110, 117, 125, 136, 146, 154, 164, 184],
      70: [133, 140, 150, 160, 174, 187, 198, 211, 237],
      95: [161, 170, 183, 195, 211, 227, 241, 257, 289],
      120: [186, 197, 212, 226, 245, 263, 280, 300, 337],
      150: [null, 227, 245, 261, 283, 304, 324, 346, 389],
      185: [null, 259, 280, 298, 323, 347, 371, 397, 447],
      240: [null, 305, 330, 352, 382, 409, 439, 470, 530],
      300: [null, 351, 381, 406, 440, 471, 508, 543, 613],
      400: [null, null, null, null, 526, 600, 663, null, 740],
      500: [null, null, null, null, 610, 694, 770, null, 856],
      630: [null, null, null, null, 711, 808, 899, null, 996]
    }
  };
  const SECTIONS = {
    Cu: [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630],
    Al: [2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630]
  };
  // Colonne (1..9) selon lettre + isolant + nb de conducteurs chargés
  const COLS = {
    B: { PVC3: 1, PVC2: 2, PR3: 4, PR2: 6 },
    C: { PVC3: 2, PVC2: 4, PR3: 5, PR2: 7 },
    E: { PVC3: 3, PVC2: 5, PR3: 6, PR2: 8 },
    F: { PVC3: 4, PVC2: 6, PR3: 7, PR2: 9 }
  };

  // Lettre de sélection
  const LETTER_ROWS = [
    { id: 'b_conduit', elem: 'el_cond_multi', letter: 'B' },
    { id: 'b_vide', elem: 'el_cond_multi', letter: 'B' },
    { id: 'b_caniveau', elem: 'el_cond_multi', letter: 'B' },
    { id: 'c_apparent', elem: 'el_cond_multi', letter: 'C' },
    { id: 'c_chemin_np', elem: 'el_cond_multi', letter: 'C' },
    { id: 'e_echelle', elem: 'el_multi', letter: 'E' },
    { id: 'e_espace', elem: 'el_multi', letter: 'E' },
    { id: 'e_suspendu', elem: 'el_multi', letter: 'E' },
    { id: 'f_echelle', elem: 'el_mono', letter: 'F' },
    { id: 'f_espace', elem: 'el_mono', letter: 'F' },
    { id: 'f_suspendu', elem: 'el_mono', letter: 'F' }
  ];

  // Facteur K1
  const K1_ROWS = [
    { id: 'k1_isol_direct', letters: ['B'], k: 0.70 },
    { id: 'k1_isol_conduit', letters: ['B'], k: 0.77 },
    { id: 'k1_multi', letters: ['B'], k: 0.90 },
    { id: 'k1_vide', letters: ['B'], k: 0.95 },
    { id: 'k1_plafond', letters: ['C'], k: 0.95 },
    { id: 'k1_autres', letters: ['B', 'C', 'E', 'F'], k: 1.00 }
  ];

  // Facteur K2 : colonnes 1..9 puis 12, 16, 20 (uniquement première ligne)
  const K2_NCOLS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 16, 20];
  const K2_ROWS = [
    { id: 'k2_noyes', letters: ['B', 'C', 'F'], k: [1.00, 0.80, 0.70, 0.65, 0.60, 0.55, 0.55, 0.50, 0.50, 0.45, 0.40, 0.40] },
    { id: 'k2_c_mur', letters: ['C'], k: [1.00, 0.85, 0.79, 0.75, 0.73, 0.72, 0.72, 0.71, 0.70] },
    { id: 'k2_c_plafond', letters: ['C'], k: [1.00, 0.85, 0.76, 0.72, 0.69, 0.67, 0.66, 0.65, 0.64] },
    { id: 'k2_ef_tablette', letters: ['E', 'F'], k: [1.00, 0.88, 0.82, 0.77, 0.75, 0.73, 0.73, 0.72, 0.72] },
    { id: 'k2_ef_echelle', letters: ['E', 'F'], k: [1.00, 0.88, 0.82, 0.80, 0.80, 0.79, 0.79, 0.78, 0.78] }
  ];
  const LAYERS = { 1: 1.00, 2: 0.80, 3: 0.73, 4: 0.70, 5: 0.70 };

  // Facteur K3
  const K3_TEMPS = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60];
  const K3 = {
    ELAST: [1.29, 1.22, 1.15, 1.07, 1.00, 0.93, 0.82, 0.71, 0.58, null, null],
    PVC: [1.22, 1.17, 1.12, 1.06, 1.00, 0.94, 0.87, 0.79, 0.71, 0.61, 0.50],
    PR: [1.15, 1.12, 1.08, 1.04, 1.00, 0.96, 0.91, 0.87, 0.82, 0.76, 0.71]
  };

  // Calibres normalisés
  const RATINGS = {
    disj: [1, 2, 3, 4, 6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 320, 400, 500, 630, 800, 1000, 1250],
    fus: [2, 4, 6, 8, 10, 12, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250]
  };

  // Chute de tension
  const RHO = { Cu: 0.0225, Al: 0.036 }; // Ω.mm²/m (ρ1, température de service)
  const LAMBDA = 0.08e-3; // Ω/m
  const DU_LIMITS = { public: { eclairage: 3, autres: 5 }, prive: { eclairage: 6, autres: 8 } };

  // Familles de câbles du commerce (tableau de choix industriel)
  const CABLES = [
    { id: 'generic', name: null, ame: null, isol: null, multi: null, minS: 1.5, maxS: 630 },
    { id: 'R2V', name: 'U-1000 R2V', ame: 'Cu', isol: 'PR', multi: 'both', minS: 1.5, maxS: 630, usage: 'u_r2v' },
    { id: 'AR2V', name: 'U-1000 AR2V', ame: 'Al', isol: 'PR', multi: 'both', minS: 16, maxS: 630, usage: 'u_ar2v' },
    { id: 'H07VU', name: 'H07V-U / H07V-R', ame: 'Cu', isol: 'PVC', multi: 'mono_conduit', minS: 1.5, maxS: 240, usage: 'u_h07v' },
    { id: 'H07RNF', name: 'H07RN-F', ame: 'Cu', isol: 'ELAST', multi: 'both', minS: 1.5, maxS: 300, usage: 'u_h07rnf' },
    { id: 'FRN05VVU', name: 'FR-N05 VV-U', ame: 'Cu', isol: 'PVC', multi: 'multi', minS: 1.5, maxS: 16, usage: 'u_frn05' }
  ];

  // ---------- Fonctions ----------
  const SQ3 = Math.sqrt(3);
  const r2 = (x) => Math.round(x * 100) / 100;
  const r3 = (x) => Math.round(x * 1000) / 1000;

  function powerToW(value, unit) {
    switch (unit) {
      case 'kW': return value * 1000;
      case 'ch': return value * 736;   // cheval-vapeur
      case 'HP': return value * 746;   // horsepower
      default: return value;           // W
    }
  }

  // Tension de référence pour ΔU% et nombre de conducteurs chargés
  function supplyInfo(c) {
    switch (c.supply) {
      case 'tri': return { U: c.U || 400, U0: (c.U || 400) / SQ3, b: 1, loaded: 3, phases: 3 };
      case 'triN': return { U: c.U || 400, U0: (c.U || 400) / SQ3, b: 1, loaded: 3, phases: 3 };
      case 'dc': return { U: c.U || 24, U0: c.U || 24, b: 2, loaded: 2, phases: 0 };
      default: return { U: c.U || 230, U0: c.U || 230, b: 2, loaded: 2, phases: 1 };
    }
  }

  function computeIB(c) {
    const s = supplyInfo(c);
    const cos = c.supply === 'dc' ? 1 : (c.cosphi || 1);
    if (c.powerMode === 'IB') {
      return { IB: +c.IB, formula: 'IB', Pa: null, cos };
    }
    if (c.powerMode === 'S') { // kVA
      const S = c.power * 1000;
      const IB = s.phases === 3 ? S / (SQ3 * s.U) : S / s.U;
      return { IB, S, cos, formula: s.phases === 3 ? 'S_tri' : 'S_mono' };
    }
    let P = powerToW(+c.power, c.powerUnit);
    let Pu = null;
    const eta = c.eta ? c.eta / 100 : 1;
    if (c.pIsUseful) { Pu = P; P = Pu / eta; }
    let IB;
    if (s.phases === 3) IB = P / (SQ3 * s.U * cos);
    else IB = P / (s.U * cos);
    return { IB, Pa: P, Pu, eta, cos, U: s.U, formula: s.phases === 3 ? 'P_tri' : (c.supply === 'dc' ? 'P_dc' : 'P_mono') };
  }

  function chooseRating(c, IB) {
    if (c.protection === 'reglable') {
      const Ir = c.Ir && c.Ir >= IB ? +c.Ir : Math.ceil(IB * 10) / 10;
      return { In: Ir, k3: 1, label: 'Ir' };
    }
    const list = c.protection === 'fus' ? RATINGS.fus : RATINGS.disj;
    const In = list.find((r) => r >= IB - 1e-9) || list[list.length - 1];
    let k3 = 1;
    if (c.protection === 'fus') k3 = In <= 4 ? 1.45 : (In < 16 ? 1.31 : 1.10);
    return { In, k3, label: 'In' };
  }

  function letterFor(rowId) {
    const r = LETTER_ROWS.find((x) => x.id === rowId);
    return r ? r.letter : null;
  }

  function k2Value(rowId, n, layers) {
    const row = K2_ROWS.find((r) => r.id === rowId) || K2_ROWS[0];
    n = Math.max(1, Math.round(n || 1));
    let idx;
    if (n <= 9) idx = n - 1;
    else if (row.k.length > 9) idx = n <= 12 ? 9 : (n <= 16 ? 10 : 11);
    else idx = 8; // pas de réduction supplémentaire au-delà de 9
    const base = row.k[Math.min(idx, row.k.length - 1)];
    const lay = LAYERS[Math.min(Math.max(layers || 1, 1), 5)];
    return { k: r3(base * lay), base, colIndex: idx, layerFactor: lay };
  }

  function k3Value(isol, temp) {
    const t = K3_TEMPS.reduce((a, b) => (Math.abs(b - temp) < Math.abs(a - temp) ? b : a));
    // on prend la température de tableau immédiatement supérieure (sécurité)
    let ti = K3_TEMPS.findIndex((x) => x >= temp);
    if (ti < 0) ti = K3_TEMPS.length - 1;
    const v = K3[isol] ? K3[isol][ti] : null;
    return { k: v, tempTable: K3_TEMPS[ti], tempIndex: ti, nearest: t };
  }

  function columnFor(letter, isol, loaded) {
    const key = (isol === 'PR' ? 'PR' : 'PVC') + (loaded === 2 ? '2' : '3'); // élastomère = colonne PVC
    return COLS[letter] ? COLS[letter][key] : null;
  }

  function thermalSection(ame, col, Ipz, minS) {
    const secs = SECTIONS[ame];
    for (const s of secs) {
      if (s < (minS || 0)) continue;
      const v = IZ[ame][s][col - 1];
      if (v != null && v >= Ipz - 1e-9) return { S: s, Iz: v };
    }
    return null;
  }

  function izOf(ame, S, col) {
    const row = IZ[ame][S];
    return row ? row[col - 1] : null;
  }

  function voltageDrop(c, S, I, cos) {
    const s = supplyInfo(c);
    const rho = RHO[c.ame];
    const L = +c.L;
    const sin = Math.sqrt(Math.max(0, 1 - cos * cos));
    const R = rho * L / S;
    const X = c.supply === 'dc' ? 0 : LAMBDA * L;
    const dU = s.b * (R * cos + X * sin) * I;
    return { dU, pct: 100 * dU / s.U0, R, X, sin, b: s.b, U0: s.U0, rho, L };
  }

  function compute(c) {
    const out = { ok: true, errors: [], steps: {} };
    const s = supplyInfo(c);
    out.supply = s;
    // 1. IB
    const ib = computeIB(c);
    if (!(ib.IB > 0)) { out.ok = false; out.errors.push('err_ib'); return out; }
    out.steps.ib = ib;
    // 2. Protection
    const prot = chooseRating(c, ib.IB);
    out.steps.prot = prot;
    // 3. Lettre
    const letter = letterFor(c.letterRow);
    if (!letter) { out.ok = false; out.errors.push('err_letter'); return out; }
    out.steps.letter = letter;
    // 4. K1, K2, K3
    const k1row = K1_ROWS.find((r) => r.id === c.k1Row && r.letters.includes(letter)) || K1_ROWS[K1_ROWS.length - 1];
    let k2row = K2_ROWS.find((r) => r.id === c.k2Row && r.letters.includes(letter));
    if (!k2row) k2row = K2_ROWS.find((r) => r.letters.includes(letter));
    const layersEff = c.multiLayer ? Math.max(2, +c.layers || 2) : 1;
    const k2 = k2Value(k2row.id, c.nCircuits, layersEff);
    const k3 = k3Value(c.isol, +c.temp);
    if (k3.k == null) { out.ok = false; out.errors.push('err_k3'); return out; }
    const kn = c.neutralLoaded && c.supply === 'triN' ? 0.84 : 1;
    const K = r3(k1row.k * k2.k * k3.k * kn);
    out.steps.k = { layers: layersEff, k1: k1row.k, k1Row: k1row.id, k2: k2.k, k2Row: k2row.id, k2Col: k2.colIndex, k2Base: k2.base, layerFactor: k2.layerFactor, k3: k3.k, k3Temp: k3.tempTable, k3Index: k3.tempIndex, kn, K };
    // 5. I'z
    const Ipz = prot.k3 * prot.In / K;
    out.steps.ipz = { Ipz, k3: prot.k3, In: prot.In, K };
    // 6. Section thermique
    const col = columnFor(letter, c.isol, s.loaded);
    const cable = CABLES.find((x) => x.id === c.cable) || CABLES[0];
    const minS = Math.max(cable.minS || 0, c.minS || 0);
    const th = thermalSection(c.ame, col, Ipz, minS);
    if (!th) { out.ok = false; out.errors.push('err_section'); out.steps.col = col; return out; }
    out.steps.thermal = { S: th.S, Iz: th.Iz, col, colKey: (c.isol === 'PR' ? 'PR' : 'PVC') + s.loaded };
    // 7. Chute de tension
    const limits = DU_LIMITS[c.network || 'public'];
    const limit = c.duLimitCustom ? +c.duLimitCustom : limits[c.usage || 'autres'];
    const Idu = c.duBasis === 'In' ? prot.In : ib.IB;
    const cos = ib.cos;
    const up = +c.duUpstream || 0;
    const tries = [];
    let finalS = null;
    const secs = SECTIONS[c.ame].filter((x) => x >= th.S && x <= (cable.maxS || 630));
    for (const S of secs) {
      const d = voltageDrop(c, S, Idu, cos);
      const total = up + d.pct;
      const okDU = total <= limit + 1e-9;
      tries.push({ S, pct: d.pct, total, ok: okDU, dU: d.dU, R: d.R, X: d.X });
      if (okDU) { finalS = S; break; }
    }
    out.steps.du = { tries, limit, upstream: up, Idu, basis: c.duBasis === 'In' ? 'In' : 'IB', cos, finalS };
    if (finalS == null) { out.ok = false; out.errors.push('err_du'); return out; }
    // 8. Démarrage moteur (optionnel)
    if (c.load === 'moteur' && c.startCheck) {
      const Id = (c.idRatio || 6) * ib.IB;
      const cosd = c.cosStart || 0.35;
      const d = voltageDrop(c, finalS, Id, cosd);
      const total = up + d.pct;
      out.steps.start = { Id, cosd, pct: d.pct, total, limit: c.startLimit || 15, ok: total <= (c.startLimit || 15) };
      if (!out.steps.start.ok) {
        // augmenter la section
        for (const S of SECTIONS[c.ame].filter((x) => x > finalS)) {
          const d2 = voltageDrop(c, S, Id, cosd);
          if (up + d2.pct <= (c.startLimit || 15)) { out.steps.start.sectionNeeded = S; finalS = S; break; }
        }
      }
    }
    out.finalS = finalS;
    out.finalIz = izOf(c.ame, finalS, col);
    out.reason = finalS > th.S ? 'du' : 'thermal';
    if (out.steps.start && out.steps.start.sectionNeeded) out.reason = 'start';
    // 9. Câble du commerce
    out.cable = designation(c, cable, finalS, s);
    return out;
  }

  function fmtS(S) { return String(S).replace('.', ','); }

  function designation(c, cable, S, s) {
    let n; let code;
    if (c.supply === 'dc') { n = c.pe ? 3 : 2; code = c.pe ? 'G' : 'X'; }
    else if (c.supply === 'tri') { n = c.pe === false ? 3 : 4; code = c.pe === false ? 'X' : 'G'; }
    else if (c.supply === 'triN') { n = c.pe === false ? 4 : 5; code = c.pe === false ? 'X' : 'G'; }
    else { n = c.pe === false ? 2 : 3; code = c.pe === false ? 'X' : 'G'; }
    const mono = c.letterRow && c.letterRow.startsWith('f_');
    const name = cable.name || '';
    if (cable.id === 'H07VU') {
      const type = S >= 10 ? 'H07V-R' : 'H07V-U';
      return { text: n + ' × ' + type + ' ' + fmtS(S) + ' mm²', n, single: true, colours: true };
    }
    if (mono) {
      return { text: n + ' × ' + (name ? name + ' ' : '') + '1 × ' + fmtS(S) + ' mm²', n, single: true };
    }
    return { text: (name ? name + ' ' : '') + n + code + fmtS(S), n, single: false };
  }

  // ---------- Alimentation générale : méthode de Boucherot ----------
  // Puissances active P (W) et réactive Q (var) d'un récepteur
  function receiverPower(c) {
    const s = supplyInfo(c);
    if (c.supply === 'dc') return { dc: true, P: 0, Q: 0, cos: 1, tan: 0, phases: 0 };
    const cos = Math.min(1, Math.max(0.05, +c.cosphi || 1));
    let P;
    if (c.powerMode === 'P') P = computeIB(c).Pa;
    else if (c.powerMode === 'S') P = (+c.power || 0) * 1000 * cos;
    else P = s.phases === 3 ? SQ3 * s.U * (+c.IB || 0) * cos : s.U * (+c.IB || 0) * cos;
    const tan = Math.sqrt(1 - cos * cos) / cos;
    return { P, Q: P * tan, cos, tan, phases: s.phases };
  }

  function boucherot(circuits, gen) {
    const ks = gen && gen.ks > 0 ? +gen.ks : 1;
    const genTri = !gen || gen.supply === 'tri' || gen.supply === 'triN';
    const U = (gen && +gen.U) || (genTri ? 400 : 230);
    const V = genTri ? U / SQ3 : U;
    const rows = []; const dc = []; const warnings = [];
    let sumP = 0; let sumQ = 0;
    const ph = { L1: { P: 0, Q: 0 }, L2: { P: 0, Q: 0 }, L3: { P: 0, Q: 0 } };
    let hasMono = false; let hasTri = false;
    circuits.forEach((c, i) => {
      const pr = receiverPower(c);
      if (pr.dc) { dc.push(i); return; }
      const ku = c.ku > 0 ? +c.ku : 1;
      const P = pr.P * ku; const Q = pr.Q * ku;
      sumP += P; sumQ += Q;
      const phase = ['L1', 'L2', 'L3'].includes(c.phase) ? c.phase : 'L1';
      if (pr.phases === 3) { hasTri = true; ['L1', 'L2', 'L3'].forEach((k) => { ph[k].P += P / 3; ph[k].Q += Q / 3; }); }
      else { hasMono = true; ph[phase].P += P; ph[phase].Q += Q; }
      rows.push({ index: i, P, Q, S: Math.hypot(P, Q), cos: pr.cos, tan: pr.tan, ku, phases: pr.phases, phase, Pn: pr.P });
    });
    const P = sumP * ks; const Q = sumQ * ks; const S = Math.hypot(P, Q);
    const cos = S > 0 ? P / S : 1;
    const Ib = S > 0 ? (genTri ? S / (SQ3 * U) : S / U) : 0;
    let phases = null; let Imax = Ib;
    if (genTri) {
      phases = {};
      ['L1', 'L2', 'L3'].forEach((k) => {
        const p = ph[k].P * ks; const q = ph[k].Q * ks; const s = Math.hypot(p, q);
        phases[k] = { P: p, Q: q, S: s, I: s / V };
      });
      Imax = Math.max(phases.L1.I, phases.L2.I, phases.L3.I);
      if (hasMono && gen && gen.supply === 'tri') warnings.push('warn_noN');
    } else if (hasTri) warnings.push('warn_tri_on_mono');
    const IB = Math.max(Ib, Imax);
    return { rows, dc, sumP, sumQ, ks, P, Q, S, cos, U, V, genTri, Ib, phases, Imax, IB, unbalanced: Imax > Ib * 1.005, warnings };
  }

  // Pôles de l'appareil de protection
  function poles(c) {
    if (c.supply === 'dc') return '2P';
    if (c.supply === 'tri') return '3P';
    if (c.supply === 'triN') return '3P+N';
    return '1P+N';
  }

  const API = {
    IZ, SECTIONS, COLS, LETTER_ROWS, K1_ROWS, K2_ROWS, K2_NCOLS, LAYERS, K3, K3_TEMPS, RATINGS, RHO, LAMBDA, DU_LIMITS, CABLES,
    supplyInfo, computeIB, chooseRating, letterFor, k2Value, k3Value, columnFor, thermalSection, izOf, voltageDrop, compute, powerToW, r2, fmtS,
    receiverPower, boucherot, poles
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.CableEngine = API;
})(typeof window !== 'undefined' ? window : globalThis);
