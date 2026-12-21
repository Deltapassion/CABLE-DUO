/* CÂBLE DUO — interface
 * Auteur : Jacques Branas (avec Claude) — licence GNU GPL v3 (GPL-3.0-or-later)
 */
(function () {
  'use strict';
  const E = window.CableEngine;
  const VERSION = '1.0.0';
  const REPO = 'Deltapassion/CABLE-DUO';
  const LANGS = [['fr', 'Français', 'fr-FR'], ['en', 'English', 'en-GB'], ['es', 'Español', 'es-ES'], ['pt', 'Português', 'pt-PT'], ['it', 'Italiano', 'it-IT'], ['de', 'Deutsch', 'de-DE'], ['el', 'Ελληνικά', 'el-GR'], ['zh', '中文', 'zh-CN'], ['ru', 'Русский', 'ru-RU'], ['ar', 'العربية', 'ar-u-nu-latn'], ['sq', 'Shqip', 'sq-AL'], ['uk', 'Українська', 'uk-UA']];
  const LOCALES = Object.fromEntries(LANGS.map((l) => [l[0], l[2]]));
  // Réglages d'interface repris de LUX DUO
  const ACCS = ['#c87533', '#ff4f00', '#e11d48', '#7c3aed', '#2563eb', '#0891b2', '#059669', '#ca8a04', '#475569'];
  const WIRES = ['#1d3f8a', '#111111', '#b91c1c', '#047857', '#7c3aed', '#c2410c'];
  const THEMES = { clair: { d: 0 }, sombre: { d: 1 }, ardoise: { d: 1, bg: '#1e2329', pan: '#2a3038', ink: '#e8ecf0', mut: '#9aa5b1', line: '#3a434e', soft: '#323a44', head: '#14181d' }, nuit: { d: 1, bg: '#0f1a2e', pan: '#16243d', ink: '#e6edf7', mut: '#93a4bd', line: '#2a3b57', soft: '#1d2d4a', head: '#0a1222' },
    sable: { d: 0, bg: '#efe8dc', pan: '#fbf8f2', ink: '#2b2418', mut: '#6f6452', line: '#ddd2bf', soft: '#f3ece0', head: '#3b3226' }, foret: { d: 0, bg: '#e3ebe4', pan: '#f7faf7', ink: '#16241a', mut: '#56685a', line: '#c9d6cb', soft: '#edf3ee', head: '#1d3324' },
    contraste: { d: 0, bg: '#ffffff', pan: '#ffffff', ink: '#000000', mut: '#1a1a1a', line: '#000000', soft: '#f0f0f0', head: '#000000' } };
  const UI_DEFAULT = { theme: '', acc: '#c87533', wire: '#1d3f8a', relief: true, ts: 15, r: 7, bg: '', pan: '', head: '', paper: '#ffffff' };
  const $ = (s, el = document) => el.querySelector(s);
  const FULL = ['supply', 'powerMode', 'load', 'protection', 'cable', 'pIsUseful', 'startCheck', 'ame', 'isol', 'letterRow', 'network', 'usage', 'pe', 'duUpMode'];

  const S = { lang: 'fr', mode: 'calc', project: null, ui: Object.assign({}, UI_DEFAULT) };
  const t = (k) => { const d = I18N[S.lang] || {}; const en = I18N.en || {}; const fr = I18N.fr || {}; return d[k] != null ? d[k] : (S.lang !== 'fr' && en[k] != null ? en[k] : (fr[k] != null ? fr[k] : k)); };
  const loc = () => LOCALES[S.lang] || 'fr-FR';
  const fmt = (x, d = 2) => (x == null || isNaN(x)) ? '–' : new Intl.NumberFormat(loc(), { maximumFractionDigits: d }).format(x);
  const fk = (x) => (x == null || isNaN(x)) ? '–' : new Intl.NumberFormat(loc(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(x);
  const fs = (s) => fmt(s, 1);
  const ctext = (txt) => (fmt(1.5).indexOf(',') < 0 ? String(txt).replace(/(\d),(\d)/g, '$1.$2') : txt);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  // ---------- Données ----------
  let uid = 1;
  const blankStudent = () => ({ answers: {}, revealed: {}, checked: {} });
  function newCircuit(over) {
    return Object.assign({
      id: 'c' + (Date.now() + uid++), name: t('new_circuit'), statement: '',
      supply: 'mono', U: 230, phase: 'L1', ku: 1, load: 'resistif', powerMode: 'P', power: 3, powerUnit: 'kW', pIsUseful: false, eta: 100, cosphi: 1, IB: 10,
      protection: 'disj', Ir: '', cable: 'R2V', ame: 'Cu', isol: 'PR', pe: true,
      letterRow: 'b_conduit', k1Row: 'k1_autres', k2Row: 'k2_noyes', nCircuits: 1, layers: 2, multiLayer: false, over9: false, temp: 30, neutralLoaded: false,
      L: 20, duUpMode: 'general', duUpstream: 0, network: 'public', usage: 'autres', duBasis: 'IB', duLimitCustom: '',
      startCheck: false, idRatio: 6, cosStart: 0.35, startLimit: 15, student: blankStudent()
    }, over || {});
  }
  function newGeneral(over) {
    return Object.assign({
      id: 'general', supply: 'triN', U: 400, ks: 1, protection: 'disj', Ir: '', cable: 'R2V', ame: 'Cu', isol: 'PR', pe: true,
      letterRow: 'e_echelle', k1Row: 'k1_autres', k2Row: 'k2_ef_tablette', nCircuits: 1, layers: 2, multiLayer: false, over9: false, temp: 30, neutralLoaded: false,
      L: 30, duUpstream: 0, network: 'public', usage: 'autres', duBasis: 'IB', duLimitCustom: '', load: 'autre', powerMode: 'IB', statement: '',
      student: blankStudent()
    }, over || {});
  }
  const newInfo = () => ({ client: '', address: '', company: '', author: '', reference: '', date: today(), remarks: '', logo: '' });
  function exampleProject() {
    return {
      name: t('ex_project'), kind: 'install', cur: -2, info: Object.assign(newInfo(), { client: t('ex_client'), author: 'Jacques Branas' }),
      general: newGeneral({ statement: t('ex_general_st') }),
      circuits: [
        newCircuit({ name: t('ex_four24'), statement: t('ex_four24_st'), supply: 'triN', U: 400, load: 'resistif', powerMode: 'P', power: 24, powerUnit: 'kW', cosphi: 1, cable: 'R2V', ame: 'Cu', isol: 'PR', letterRow: 'e_echelle', k1Row: 'k1_autres', k2Row: 'k2_ef_tablette', nCircuits: 5, temp: 45, L: 25, duUpMode: 'general' }),
        newCircuit({ name: t('ex_petrin'), statement: t('ex_petrin_st'), supply: 'mono', U: 230, phase: 'L2', load: 'moteur', powerMode: 'IB', IB: 22.41, cosphi: 0.97, cable: 'generic', ame: 'Cu', isol: 'PVC', letterRow: 'b_conduit', k1Row: 'k1_autres', k2Row: 'k2_noyes', nCircuits: 1, temp: 30, L: 15, duUpMode: 'general' }),
        newCircuit({ name: t('ex_moteur'), statement: t('ex_moteur_st'), supply: 'tri', U: 400, load: 'moteur', powerMode: 'P', power: 7.5, powerUnit: 'ch', pIsUseful: true, eta: 80, cosphi: 0.85, cable: 'generic', ame: 'Cu', isol: 'PVC', letterRow: 'e_echelle', k1Row: 'k1_autres', k2Row: 'k2_ef_tablette', nCircuits: 5, temp: 40, L: 70, duUpMode: 'manual', duUpstream: 2.1, startCheck: true, idRatio: 7 }),
        newCircuit({ name: t('ex_fourmono'), statement: t('ex_fourmono_st'), supply: 'mono', U: 230, phase: 'L1', load: 'resistif', powerMode: 'P', power: 4.5, powerUnit: 'kW', cosphi: 1, cable: 'R2V', ame: 'Cu', isol: 'PR', letterRow: 'b_conduit', k1Row: 'k1_isol_direct', k2Row: 'k2_noyes', nCircuits: 1, temp: 40, L: 85, duUpMode: 'manual', duUpstream: 2.1 })
      ]
    };
  }
  function blankProject(kind) {
    if (kind === 'single') return { name: t('my_project'), kind: 'single', cur: 0, info: newInfo(), general: newGeneral(), circuits: [newCircuit({ name: t('rt_motor3'), supply: 'tri', U: 400, load: 'moteur', power: 4, pIsUseful: true, eta: 85, cosphi: 0.85, duUpMode: 'manual' })] };
    return { name: t('my_project'), kind: 'install', cur: -2, info: newInfo(), general: newGeneral(), circuits: [] };
  }
  function migrate(p) {
    if (!p.kind) p.kind = 'install';
    p.general = Object.assign(newGeneral(), p.general || {});
    p.info = Object.assign(newInfo(), p.info || {});
    p.circuits.forEach((c) => {
      if (c.ku == null) c.ku = 1;
      if (!c.phase) c.phase = 'L1';
      if (!c.duUpMode) c.duUpMode = 'manual';
      if (c.multiLayer == null) { c.multiLayer = (+c.layers || 1) > 1; if (!c.multiLayer) c.layers = 2; }
      if (c.over9 == null) c.over9 = (+c.nCircuits || 1) > 9;
      c.student = c.student || blankStudent();
    });
    p.general.student = p.general.student || blankStudent();
    const g = p.general; if (g.multiLayer == null) { g.multiLayer = (+g.layers || 1) > 1; if (!g.multiLayer) g.layers = 2; } if (g.over9 == null) g.over9 = (+g.nCircuits || 1) > 9;
    if (p.kind === 'single') { if (!p.circuits.length) p.circuits.push(newCircuit()); p.circuits = p.circuits.slice(0, 1); if (p.cur !== 0 && p.cur !== -2) p.cur = 0; }
    if (p.cur == null || p.cur >= p.circuits.length || p.cur < -2 || (p.cur === -1 && p.kind === 'single')) p.cur = p.kind === 'single' ? 0 : -2;
    return p;
  }
  const isGen = () => S.project.cur === -1;
  const isSchema = () => S.project.cur === -2 || (S.project.cur >= 0 && !S.project.circuits[S.project.cur]);
  const single = () => S.project.kind === 'single';
  const cur = () => (isGen() ? S.project.general : S.project.circuits[S.project.cur]);

  function persist() { try { localStorage.setItem('cableduo', JSON.stringify({ lang: S.lang, mode: S.mode, project: S.project, ui: S.ui })); } catch (e) { /* stockage indisponible */ } }
  function restore() {
    try {
      const d = JSON.parse(localStorage.getItem('cableduo') || 'null');
      if (d && d.ui) S.ui = Object.assign({}, UI_DEFAULT, d.ui);
      if (d && d.lang && I18N[d.lang]) S.lang = d.lang;
      if (d && d.project && d.project.circuits && d.project.circuits.length) { S.project = migrate(d.project); S.mode = d.mode || 'calc'; return true; }
    } catch (e) { /* ignore */ }
    return false;
  }

  // ---------- Calculs (avec l'alimentation générale) ----------
  function calcGeneral() {
    const g = S.project.general;
    const B = E.boucherot(S.project.circuits, g);
    const cg = Object.assign({}, g, { powerMode: 'IB', IB: B.IB, cosphi: B.cos, load: 'autre', startCheck: false });
    const r = E.compute(cg);
    r.boucherot = B;
    return r;
  }
  function dropAtBoard() {
    const r = calcGeneral();
    if (!r.ok || !r.steps.du || !r.steps.du.tries.length) return null;
    return r.steps.du.tries[r.steps.du.tries.length - 1].total;
  }
  function prep(c) {
    if (c.duUpMode === 'general' && !single()) { const d = dropAtBoard(); if (d != null) return Object.assign({}, c, { duUpstream: Math.round(d * 100) / 100 }); }
    return c;
  }
  const calc = (c) => (c === S.project.general ? calcGeneral() : E.compute(prep(c)));

  // ---------- Petits composants ----------
  const opt = (v, label, sel) => `<option value="${esc(v)}" ${String(sel) === String(v) ? 'selected' : ''}>${esc(label)}</option>`;
  const student = () => S.mode === 'student';
  const dis = () => (student() ? 'disabled' : '');
  function field(label, html, tip) { return `<label class="fld"><span>${esc(label)}${tip ? ` <em>(${esc(tip)})</em>` : ''}</span>${html}</label>`; }
  function num(f, v, step = 'any', extra = '') { return `<input type="number" data-f="${f}" data-type="num" value="${v === '' || v == null ? '' : v}" step="${step}" ${extra} ${dis()}>`; }
  function sel(f, options, v) { return `<select data-f="${f}" ${dis()}>${options.map((o) => opt(o[0], o[1], v)).join('')}</select>`; }
  function chk(f, v, label) { return `<label class="chk"><input type="checkbox" data-f="${f}" data-type="bool" ${v ? 'checked' : ''} ${dis()}> ${esc(label)}</label>`; }
  function card(n, title, inputs, resId) {
    return `<section class="card" id="step${n}"><h2><span class="num">${n}</span>${esc(title)}</h2>${inputs ? `<div class="inputs">${inputs}</div>` : ''}<div class="res" data-res="${resId}"></div></section>`;
  }
  function ansBox(key, labelKey) {
    const st = cur().student;
    const v = st.answers[key] == null ? '' : st.answers[key];
    const ch = st.checked[key];
    const cls = ch === true ? 'good' : (ch === false ? 'bad' : '');
    return `<label class="ans ${cls}"><span>${esc(t(labelKey))}</span><input data-ans="${key}" value="${esc(v)}" inputmode="decimal">${ch === true ? '<b>✔</b>' : (ch === false ? '<b>✘</b>' : '')}</label>`;
  }
  function studentBar(step, keys) {
    const rev = cur().student.revealed[step];
    return `<div class="stud">${keys.map((k) => ansBox(k[0], k[1])).join('')}
      <button class="btn small" data-check="${step}">${esc(t('check'))}</button>
      <button class="btn small ghost" data-reveal="${step}">${rev ? '▲ ' : ''}${esc(t('reveal'))}</button></div>`;
  }
  const revealed = (step) => !student() || cur().student.revealed[step];
  const decStr = (x) => fmt(x, 3);

  // ---------- Réglages d'interface (comme LUX DUO) ----------
  let themeSet = false;
  function applyUI() {
    const R = document.documentElement; const U = S.ui; const th = THEMES[U.theme];
    R.lang = S.lang; R.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    ['bg', 'pan', 'ink', 'mut', 'line', 'soft', 'head'].forEach((k) => R.style.removeProperty('--' + k));
    if (th) { R.dataset.theme = th.d ? 'dark' : 'light'; themeSet = true; ['bg', 'pan', 'ink', 'mut', 'line', 'soft', 'head'].forEach((k) => { if (th[k]) R.style.setProperty('--' + k, th[k]); }); }
    else if (themeSet) { delete R.dataset.theme; themeSet = false; }
    if (U.bg) R.style.setProperty('--bg', U.bg);
    if (U.pan) { R.style.setProperty('--pan', U.pan); R.style.setProperty('--soft', `color-mix(in srgb,${U.pan} 90%,#888)`); }
    if (U.head) R.style.setProperty('--head', U.head);
    R.style.setProperty('--acc', U.acc); R.style.setProperty('--wire', U.wire); R.style.setProperty('--fs', U.ts + 'px'); R.style.setProperty('--r', U.r + 'px'); R.style.setProperty('--paper', U.paper);
    document.body.classList.toggle('relief', !!U.relief);
  }

  // ---------- Rendu principal ----------
  function renderAll() {
    applyUI();
    renderHeader();
    renderSidebar();
    renderMain();
    updateResults();
    persist();
  }

  function renderHeader() {
    $('#subtitle').textContent = t('subtitle');
    [['btnNew', 'btn_new'], ['btnOpen', 'btn_open'], ['btnSave', 'btn_save'], ['btnPrint', 'btn_print'], ['btnDossier', 'btn_dossier'], ['btnSettings', 'btn_settings'], ['btnExample', 'btn_examples'], ['btnHelp', 'btn_help']]
      .forEach(([id, k]) => { $('#' + id).textContent = t(k); });
    $('#modeCalc').textContent = t('mode_calc'); $('#modeCalc').title = t('mode_calc_tip');
    $('#modeStudent').textContent = t('mode_student'); $('#modeStudent').title = t('mode_student_tip');
    $('#modeCalc').classList.toggle('on', S.mode === 'calc');
    $('#modeStudent').classList.toggle('on', S.mode === 'student');
    $('#lang').innerHTML = LANGS.map(([k, n]) => opt(k, n, S.lang)).join('');
    $('#btnExample').disabled = false;
    $('#credit').textContent = t('credit') + ' — v' + VERSION;
    document.body.classList.toggle('student', student());
    $('#printLabel').textContent = student() ? t('print_sujet') : t('print_corrige');
    $('#askYes').textContent = 'OK'; $('#askNo').textContent = t('cancel'); $('#modalClose').textContent = t('set_close');
  }

  function circuitSub(c, r) {
    if (!r.ok) return '⚠';
    if (student()) return '';
    return fs(r.finalS) + ' mm² · ' + cableName(c, r);
  }
  function renderSidebar() {
    const p = S.project; const sgl = single();
    const g = sgl ? null : calcGeneral();
    let h = `<div class="side-block"><label class="fld"><span>${esc(t('project_name'))}</span><input id="projName" value="${esc(p.name)}"></label>
      <label class="fld" style="margin-top:8px"><span>${esc(t('study_kind'))}</span><select id="projKind" ${dis()}>${opt('install', t('kind_install'), p.kind)}${opt('single', t('kind_single'), p.kind)}</select></label></div>`;
    h += `<div class="side-block"><ul class="clist"><li class="gen ${isSchema() ? 'on' : ''}" data-pick="-2"><b>⌁ ${esc(t('view_schema'))}</b><small>${esc(t('schema_sub'))}</small></li>`;
    if (!sgl) h += `<li class="gen ${isGen() ? 'on' : ''}" data-pick="-1"><b>⚡ ${esc(t('general'))}</b><small>${g.ok && !student() ? fmt(g.boucherot.IB, 1) + ' A · ' + esc(cableName(p.general, g)) : esc(t('general_sub'))}</small></li>`;
    h += `</ul></div><div class="side-block"><h3>${esc(sgl ? t('kind_single') : t('circuits'))}</h3>
      <ul class="clist">${p.circuits.map((c, i) => `<li class="${i === p.cur ? 'on' : ''}" data-pick="${i}"><b>Q${i + 1} · ${esc(c.name)}</b><small>${esc(circuitSub(c, calc(c)))}</small></li>`).join('')}</ul>`;
    if (!sgl) {
      const onC = p.cur >= 0 && p.circuits[p.cur];
      h += `<button class="pri btnwide" id="addC" ${dis()}>${esc(t('add_receiver'))}</button>
        <div class="row2"><button id="dupC" ${onC && !student() ? '' : 'disabled'}>${esc(t('dup'))}</button><button class="danger" id="delC" ${onC && !student() ? '' : 'disabled'}>${esc(t('del'))}</button></div>`;
    }
    $('#side').innerHTML = h + '</div>';
  }

  function renderSchemaView() {
    const sgl = single();
    let h = `<section class="card"><h2><span class="num">⌁</span>${esc(t('view_schema'))}</h2>
      <p class="note">${esc(sgl ? t('schema_hint_single') : t('schema_hint'))}</p>
      ${!sgl && !student() ? `<p><button class="pri" data-addrec="1">${esc(t('add_receiver'))}</button></p>` : ''}
      <div data-res="schema" class="schema-wrap"></div></section>`;
    h += `<section class="card"><h2><span class="num">Σ</span>${esc(t('summary'))}</h2><div data-res="sum"></div></section>`;
    $('#main').innerHTML = h;
  }

  function renderMain() {
    if (isSchema()) { renderSchemaView(); return; }
    const c = cur();
    const gen = isGen();
    const tri = c.supply === 'tri' || c.supply === 'triN';
    let html = '';
    // Énoncé / données
    html += `<section class="card statement"><h2><span class="num">${gen ? '⚡' : '✎'}</span>${esc(gen ? t('general') : c.name)}</h2>
      ${student() ? `<p class="hint">${esc(t('student_hint'))}</p>${c.statement ? `<p class="stmt">${esc(c.statement)}</p>` : ''}<div data-res="data"></div>`
        : `<div class="inputs">${gen ? '' : field(t('name'), `<input data-f="name" value="${esc(c.name)}">`)}
           <label class="fld wide"><span>${esc(t('statement'))}</span><textarea data-f="statement" rows="2" placeholder="${esc(t('statement_ph'))}">${esc(c.statement)}</textarea></label></div>`}
    </section>`;

    if (gen) {
      // Bilan de puissance + schéma
      let inB = field(t('supply'), sel('supply', [['triN', t('sup_triN')], ['tri', t('sup_tri')], ['mono', t('sup_mono')]], c.supply));
      inB += field(t('voltage'), num('U', c.U, '1'), tri ? t('voltage_tip_tri') : t('voltage_tip_mono'));
      inB += field(t('ks'), num('ks', c.ks, '0.05', 'min="0.1" max="1"'));
      html += card(1, t('sB'), inB, 'sB');
    } else {
      // 1 Récepteur
      let in1 = field(t('supply'), sel('supply', [['mono', t('sup_mono')], ['tri', t('sup_tri')], ['triN', t('sup_triN')], ['dc', t('sup_dc')]], c.supply));
      in1 += field(t('voltage'), num('U', c.U, '1'), c.supply === 'dc' ? '' : (tri ? t('voltage_tip_tri') : t('voltage_tip_mono')));
      if (c.supply === 'mono') in1 += field(t('phase'), sel('phase', [['L1', 'L1'], ['L2', 'L2'], ['L3', 'L3']], c.phase));
      in1 += field(t('load'), sel('load', [['resistif', t('load_resistif')], ['moteur', t('load_moteur')], ['eclairage', t('load_eclairage')], ['autre', t('load_autre')]], c.load));
      in1 += field(t('pmode'), sel('powerMode', [['P', t('pm_P')], ['S', t('pm_S')], ['IB', t('pm_IB')]], c.powerMode));
      if (c.powerMode === 'P') {
        in1 += field(t('power'), `<div class="pair">${num('power', c.power)}${sel('powerUnit', [['W', 'W'], ['kW', 'kW'], ['ch', t('unit_ch')], ['HP', 'HP = 746 W']], c.powerUnit)}</div>`);
        if (c.load === 'moteur') in1 += `<div class="fld">${chk('pIsUseful', c.pIsUseful, t('useful'))}</div>`;
        if (c.pIsUseful && c.load === 'moteur') in1 += field(t('eta'), num('eta', c.eta, '1'));
      } else if (c.powerMode === 'S') {
        in1 += field(t('power') + ' (kVA)', num('power', c.power));
      } else {
        in1 += field(t('ib_value'), num('IB', c.IB));
      }
      if (c.supply !== 'dc') in1 += field(t('cosphi'), num('cosphi', c.cosphi, '0.01', 'min="0.1" max="1"'));
      html += card(1, t('s1'), in1, 's1');
    }

    // 2 Protection
    let in2 = field(t('prot'), sel('protection', [['disj', t('prot_disj')], ['fus', t('prot_fus')], ['reglable', t('prot_reg')]], c.protection));
    if (c.protection === 'reglable') in2 += field(t('ir'), num('Ir', c.Ir), t('ir_tip'));
    html += card(2, t('s2'), in2, 's2');

    // 3 Câble
    let in3 = '';
    if (c.cable === 'generic') {
      in3 += field(t('ame'), sel('ame', [['Cu', t('ame_Cu')], ['Al', t('ame_Al')]], c.ame));
      in3 += field(t('isol'), sel('isol', [['PVC', t('isol_PVC')], ['PR', t('isol_PR')], ['ELAST', t('isol_ELAST')]], c.isol));
    }
    in3 += `<div class="fld">${chk('pe', c.pe !== false, t('pe'))}</div>`;
    html += card(3, t('s3'), in3, 's3');

    // 4 Lettre
    html += card(4, t('s4'), '', 's4');

    // 5 Facteurs
    let in5 = field(t('ncirc'), num('nCircuits', c.nCircuits, '1', 'min="1" max="20"'));
    in5 += field(t('temp'), num('temp', c.temp, '1'));
    if (c.supply === 'triN') in5 += `<div class="fld">${chk('neutralLoaded', c.neutralLoaded, t('neutral'))}</div>`;
    html += card(5, t('s5'), in5, 's5');

    // 6 Section
    html += card(6, t('s6'), '', 's6');

    // 7 Chute de tension
    let in7 = field(t('L'), num('L', c.L, '1'));
    if (gen || single()) in7 += field(t('upstream'), num('duUpstream', c.duUpstream, '0.1'));
    else {
      in7 += field(t('duUpMode'), sel('duUpMode', [['general', t('dup_general')], ['manual', t('dup_manual')]], c.duUpMode));
      if (c.duUpMode === 'manual') in7 += field(t('upstream'), num('duUpstream', c.duUpstream, '0.1'));
      else in7 += `<div class="fld"><span>${esc(t('dup_general_val'))}</span><output class="ro" data-res="dupval"></output></div>`;
    }
    in7 += field(t('network'), sel('network', [['public', t('net_public')], ['prive', t('net_prive')]], c.network));
    in7 += field(t('usage'), sel('usage', [['eclairage', t('us_eclairage')], ['autres', t('us_autres')]], c.usage));
    in7 += field(t('basis'), sel('duBasis', [['IB', t('basis_IB')], ['In', t('basis_In')]], c.duBasis));
    in7 += field(t('limit_custom'), `<input type="number" data-f="duLimitCustom" data-type="num" step="0.1" value="${c.duLimitCustom === '' || c.duLimitCustom == null ? '' : c.duLimitCustom}" placeholder="${esc(t('limit_custom_ph'))}" ${dis()}>`);
    if (!gen && c.load === 'moteur') {
      in7 += `<div class="fld wide">${chk('startCheck', c.startCheck, t('start'))}</div>`;
      if (c.startCheck) {
        in7 += field(t('id_ratio'), num('idRatio', c.idRatio, '0.5'));
        in7 += field(t('cos_start'), num('cosStart', c.cosStart, '0.05'));
        in7 += field(t('start_limit'), num('startLimit', c.startLimit, '1'));
      }
    }
    html += card(7, t('s7'), in7, 's7');

    // 8 Résultat
    html += card(8, t('s8'), '', 's8');

    // Récapitulatif
    html += `<section class="card"><h2><span class="num">Σ</span>${esc(t('summary'))}</h2><div data-res="sum"></div></section>`;
    $('#main').innerHTML = html;
  }

  // ---------- Tableaux ----------
  function cableTable(c) {
    const rows = E.CABLES.filter((x) => x.id !== 'generic').map((x) => {
      const on = c.cable === x.id;
      const type = x.multi === 'both' ? t('t_both') : (x.multi === 'mono_conduit' ? t('t_mono_conduit') : t('t_multi'));
      return `<tr class="click ${on ? 'selrow' : ''}" data-act="cable" data-v="${x.id}"><td class="${on ? 'selcell' : ''}"><b>${esc(x.name)}</b></td><td>${esc(t('ame_' + x.ame))}</td><td>${esc(x.isol === 'ELAST' ? t('isol_ELAST') : (x.isol === 'PR' ? t('isol_PR_short') : 'PVC'))}</td><td>${esc(type)}</td><td>${fs(x.minS)} → ${fs(x.maxS)} mm²</td><td class="small">${esc(t(x.usage))}</td></tr>`;
    }).join('');
    const g = c.cable === 'generic';
    return `<div class="tbl-title">${esc(t('cable_table'))}</div><div class="scroll"><table class="tbl"><thead><tr><th>${esc(t('col_cable'))}</th><th>${esc(t('col_ame'))}</th><th>${esc(t('col_isol'))}</th><th>${esc(t('col_type'))}</th><th>${esc(t('col_sections'))}</th><th>${esc(t('col_usage'))}</th></tr></thead>
      <tbody>${rows}<tr class="click ${g ? 'selrow' : ''}" data-act="cable" data-v="generic"><td colspan="6" class="txt ${g ? 'selcell' : ''}"><i>${esc(t('generic'))}</i></td></tr></tbody></table></div>`;
  }

  function letterTable(c, mark) {
    const solId = revealed('s4') ? c.letterRow : null;
    const groups = ['el_cond_multi', 'el_multi', 'el_mono'];
    let body = '';
    groups.forEach((g) => {
      const rows = E.LETTER_ROWS.filter((r) => r.elem === g);
      const groupSel = solId && rows.some((x) => x.id === solId);
      rows.forEach((r, i) => {
        const isSol = solId === r.id; const isMark = mark === r.id;
        const sameLetterStart = i === 0 || rows[i - 1].letter !== r.letter;
        const letterSpan = rows.filter((x) => x.letter === r.letter).length;
        body += `<tr class="click ${isSol ? 'selrow' : ''} ${isMark ? 'markrow' : ''}" data-act="letter" data-v="${r.id}">
          ${i === 0 ? `<td rowspan="${rows.length}" class="grp ${groupSel ? 'selcell' : ''}">${esc(t(g))}</td>` : ''}
          <td class="txt ${isSol ? 'selcell' : ''}${isMark ? ' markcell' : ''}">• ${esc(t(r.id))}</td>
          ${sameLetterStart ? `<td rowspan="${letterSpan}" class="letter ${groupSel && E.letterFor(solId) === r.letter ? 'selcell' : ''}">${r.letter}</td>` : ''}
        </tr>`;
      });
    });
    return `<div class="tbl-title">${esc(t('letter_table'))}</div><p class="note">${esc(t('click_row'))}</p><div class="scroll"><table class="tbl"><thead><tr><th>${esc(t('col_elem'))}</th><th>${esc(t('col_pose'))}</th><th>${esc(t('col_letter'))}</th></tr></thead><tbody>${body}</tbody></table></div>`;
  }

  function k1Table(c, letter, solRow, mark) {
    return `<div class="tbl-title">${esc(t('k1_title'))}</div><div class="scroll"><table class="tbl"><thead><tr><th>${esc(t('col_letter'))}</th><th>${esc(t('col_case'))}</th><th>K1</th></tr></thead><tbody>
      ${E.K1_ROWS.map((r) => {
        const ok = letter && r.letters.includes(letter);
        const isSol = solRow === r.id; const isMark = mark === r.id;
        return `<tr class="${ok ? 'click' : 'dim'} ${isMark ? 'markrow' : ''}" ${ok ? `data-act="k1" data-v="${r.id}"` : ''}><td class="${isSol ? 'selcell' : ''}">${r.letters.join(', ')}</td><td class="txt ${isSol ? 'selcell' : ''}">• ${esc(t(r.id))}</td><td class="${isSol ? 'selcell strong' : ''}${isMark ? ' markcell' : ''}">${fk(r.k)}</td></tr>`;
      }).join('')}</tbody></table></div>`;
  }

  function k2Table(c, letter, sol, mark) {
    const cols = E.K2_NCOLS;
    return `<div class="tbl-title">${esc(t('k2_title'))}</div><div class="scroll"><table class="tbl k2"><thead>
      <tr><th rowspan="2">${esc(t('col_letter'))}</th><th rowspan="2">${esc(t('col_disp'))}</th><th colspan="${cols.length}">${esc(t('k2_ncirc'))}</th></tr>
      <tr>${cols.map((n, j) => `<th class="${sol && sol.col === j ? 'selcol-h' : ''}">${n}</th>`).join('')}</tr></thead><tbody>
      ${E.K2_ROWS.map((r) => {
        const ok = letter && r.letters.includes(letter);
        const isSolRow = sol && sol.row === r.id;
        return `<tr class="${ok ? '' : 'dim'}"><td class="${isSolRow ? 'selcell' : ''}">${r.letters.join(', ')}</td><td class="txt ${isSolRow ? 'selcell' : ''}">${esc(t(r.id))}</td>
          ${cols.map((n, j) => {
            const v = r.k[j];
            const isSol = isSolRow && sol.col === j;
            const isMark = mark && mark.row === r.id && mark.col === j;
            const colHl = sol && sol.col === j;
            return `<td class="${ok && v != null ? 'click' : ''} ${colHl ? 'selcol' : ''} ${isSol ? 'selcell strong' : ''} ${isMark ? 'markcell' : ''}" ${ok && v != null ? `data-act="k2" data-row="${r.id}" data-n="${n}"` : ''}>${v != null ? fk(v) : ''}</td>`;
          }).join('')}</tr>`;
      }).join('')}</tbody></table></div>`;
  }

  // Cas particuliers de K2 : lignes à cocher, prises en compte dans le calcul
  function k2Extras(c, r) {
    const k = r.steps.k; const rev = revealed('s5');
    const lay = c.multiLayer ? Math.max(2, +c.layers || 2) : 1;
    const row = E.K2_ROWS.find((x) => x.id === (k ? k.k2Row : c.k2Row));
    const n = +c.nCircuits || 1;
    const layRow = (v, label) => {
      const on = c.multiLayer && (v === 4 ? lay >= 4 : lay === v);
      return `<tr class="${c.multiLayer ? 'click' : 'dim'} ${on && rev ? 'selrow' : ''}"><td><input type="radio" name="layers" data-f="layers" data-type="num" value="${v}" ${on ? 'checked' : ''} ${c.multiLayer && !student() ? '' : 'disabled'}></td><td class="txt">${esc(label)}</td><td class="${on && rev ? 'selcell strong' : ''}">× ${fk(E.LAYERS[v])}</td></tr>`;
    };
    let over9val = '';
    if (n > 9 && row) over9val = row.k.length > 9 ? `${fk(k ? k.k2Base : 0)} (${n <= 12 ? 12 : (n <= 16 ? 16 : 20)})` : `${fk(row.k[8])} (9)`;
    return `<div class="tbl-title">${esc(t('k2_extra'))}</div><div class="scroll"><table class="tbl narrow"><thead><tr><th></th><th>${esc(t('col_case'))}</th><th>${esc(t('col_coef'))}</th></tr></thead><tbody>
      <tr class="${c.multiLayer && rev ? 'selrow' : ''}"><td><input type="checkbox" data-f="multiLayer" data-type="bool" ${c.multiLayer ? 'checked' : ''} ${dis()}></td><td class="txt"><b>${esc(t('k2_multi'))}</b></td><td>${c.multiLayer && rev ? '× ' + fk(E.LAYERS[lay]) : ''}</td></tr>
      ${layRow(2, t('k2_l2'))}${layRow(3, t('k2_l3'))}${layRow(4, t('k2_l45'))}
      <tr class="${c.over9 && rev ? 'selrow' : ''}"><td><input type="checkbox" data-f="over9" data-type="bool" ${c.over9 ? 'checked' : ''} ${dis()}></td><td class="txt"><b>${esc(t('k2_over9'))}</b><div class="note">${esc(t('k2_over9_note'))}</div></td><td class="${c.over9 && rev ? 'selcell strong' : ''}">${c.over9 && rev ? over9val : ''}</td></tr>
      </tbody></table></div>`;
  }

  function k3Table(c, sol, mark) {
    const isolCols = ['ELAST', 'PVC', 'PR'];
    const head = [t('isol_ELAST'), t('isol_PVC'), t('isol_PR')];
    return `<div class="tbl-title">${esc(t('k3_title'))}</div><div class="scroll"><table class="tbl"><thead><tr><th>${esc(t('col_temp'))}</th>${head.map((h, j) => `<th class="${sol && sol.isol === isolCols[j] ? 'selcol-h' : ''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>
      ${E.K3_TEMPS.map((temp, i) => `<tr><td class="${sol && sol.i === i ? 'selcell' : ''}">${temp}</td>${isolCols.map((is) => {
        const v = E.K3[is][i];
        const isSol = sol && sol.i === i && sol.isol === is;
        const isMark = mark && mark.i === i && mark.isol === is;
        return `<td class="${v != null ? 'click' : ''} ${sol && sol.isol === is ? 'selcol' : ''} ${isSol ? 'selcell strong' : ''} ${isMark ? 'markcell' : ''}" ${v != null ? `data-act="k3" data-i="${i}" data-isol="${is}"` : ''}>${v != null ? fk(v) : '–'}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table></div><p class="note">${esc(t('k3_note'))}</p>`;
  }

  function izTable(c, sol, mark) {
    const ame = c.ame; const secs = E.SECTIONS[ame];
    const letters = ['B', 'C', 'E', 'F'];
    const keyAt = (L, col) => { const o = E.COLS[L]; return Object.keys(o).find((k) => o[k] === col) || ''; };
    let head = `<tr><th rowspan="2" colspan="2"></th><th colspan="9">${esc(t('iz_isol_head'))}</th></tr>`;
    head += `<tr><th colspan="3">${esc(t('iz_pvc'))}</th><th colspan="6">${esc(t('iz_pr'))}</th></tr>`;
    letters.forEach((L, li) => {
      const isL = sol && sol.letter === L;
      head += '<tr>';
      if (li === 0) head += `<th rowspan="4" class="lh">${esc(t('iz_letter'))}</th>`;
      head += `<th class="letter ${isL ? 'selcell' : ''}">${L}</th>`;
      for (let col = 1; col <= 9; col++) head += `<th class="lk ${isL && sol.col === col ? 'selcell' : ''}">${keyAt(L, col)}</th>`;
      head += '</tr>';
    });
    let body = '';
    secs.forEach((s, i) => {
      const row = E.IZ[ame][s];
      const isSolRow = sol && sol.S === s;
      body += `<tr>${i === 0 ? `<td rowspan="${secs.length}" class="lh">${esc(t('iz_section'))}<br>${esc(ame === 'Cu' ? t('iz_cu') : t('iz_al'))}</td>` : ''}<td class="sec ${isSolRow ? 'selcell strong' : ''}">${fs(s)}</td>`;
      for (let col = 1; col <= 9; col++) {
        const v = row[col - 1];
        const isSol = isSolRow && sol.col === col;
        const isMark = mark && mark.S === s && mark.col === col;
        body += `<td class="${v != null ? 'click' : ''} ${sol && sol.col === col ? 'selcol' : ''} ${isSol ? 'selcell strong' : ''} ${isMark ? 'markcell' : ''}" ${v != null ? `data-act="iz" data-s="${s}" data-col="${col}"` : ''}>${v != null ? fmt(v, 1) : ''}</td>`;
      }
      body += '</tr>';
    });
    return `<div class="tbl-title">${esc(t('iz_table'))}</div><div class="scroll"><table class="tbl iz"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  }

  // ---------- Formules (interface et dossier) ----------
  function fIB(c, r) {
    const ib = r.steps.ib; const sup = r.supply; const tri = c.supply === 'tri' || c.supply === 'triN';
    let f = '';
    if (c.powerMode === 'IB') f = `IB = <b>${fmt(ib.IB)} A</b>`;
    else if (c.powerMode === 'S') f = tri ? `IB = S / (√3 × U) = ${fmt(c.power * 1000, 0)} / (√3 × ${fmt(sup.U, 0)}) = <b>${fmt(ib.IB)} A</b>` : `IB = S / U = ${fmt(c.power * 1000, 0)} / ${fmt(sup.U, 0)} = <b>${fmt(ib.IB)} A</b>`;
    else {
      if (ib.Pu != null) f += `<div>P<sub>u</sub> = ${fmt(c.power)} ${esc(c.powerUnit)} = ${fmt(ib.Pu, 0)} W ; P<sub>a</sub> = P<sub>u</sub> / η = ${fmt(ib.Pu, 0)} / ${fmt(ib.eta)} = <b>${fmt(ib.Pa, 0)} W</b></div>`;
      else if (c.powerUnit !== 'W') f += `<div>P = ${fmt(c.power)} ${esc(c.powerUnit)} = ${fmt(ib.Pa, 0)} W</div>`;
      if (c.supply === 'dc') f += `<div>IB = P / U = ${fmt(ib.Pa, 0)} / ${fmt(sup.U, 0)} = <b>${fmt(ib.IB)} A</b></div>`;
      else if (tri) f += `<div>P = √3 × U × IB × cos φ → IB = ${fmt(ib.Pa, 0)} / (√3 × ${fmt(sup.U, 0)} × ${fmt(ib.cos)}) = <b>${fmt(ib.IB)} A</b></div>`;
      else f += `<div>P = U × IB × cos φ → IB = ${fmt(ib.Pa, 0)} / (${fmt(sup.U, 0)} × ${fmt(ib.cos)}) = <b>${fmt(ib.IB)} A</b></div>`;
    }
    return `<div class="formula">${f}</div>`;
  }
  function fIn(c, r) {
    const p = r.steps.prot;
    if (c.protection === 'reglable') return `<div class="formula">Ir ≥ IB → <b>Ir = ${fmt(p.In, 1)} A</b></div>`;
    const list = c.protection === 'fus' ? E.RATINGS.fus : E.RATINGS.disj;
    const idx = list.indexOf(p.In);
    const near = list.slice(Math.max(0, idx - 3), idx + 3).map((x) => (x === p.In ? `<b class="pill">${x}</b>` : x)).join(' – ');
    let h = `<div class="formula">In ≥ IB = ${fmt(r.steps.ib.IB)} A → <b>In = ${p.In} A</b> (${esc(dev(c))} ${E.poles(c)})</div><p class="note">${esc(t('ratings'))} : … ${near} … A · ${esc(t('rule'))}</p>`;
    if (c.protection === 'fus') h += `<p class="note">${esc(t('k3fus_note'))} → k3 = ${fmt(p.k3)}</p>`;
    return h;
  }
  function fK(c, r) {
    const k = r.steps.k;
    let f = `K = K1 × K2 × K3${k.kn !== 1 ? ' × Kn' : ''} = ${fk(k.k1)} × ${k.layerFactor !== 1 ? fmt(k.k2, 3) : fk(k.k2)} × ${fk(k.k3)}${k.kn !== 1 ? ' × ' + fk(k.kn) : ''} = <b>${fmt(k.K, 3)}</b>`;
    if (k.layerFactor !== 1) f = `<div>K2 = ${fk(k.k2Base)} × ${fk(k.layerFactor)} (${k.layers >= 4 ? '4–5' : k.layers} ${esc(t('layers_word'))}) = ${fmt(k.k2, 3)}</div>` + f;
    if ((+c.nCircuits || 1) > 9) f = `<div>n = ${c.nCircuits} > 9 → ${esc(k.k2Col >= 9 ? t('k2_col_more') : t('k2_col9'))}</div>` + f;
    if (+c.temp !== k.k3Temp) f = `<div>θ = ${fmt(+c.temp, 0)} °C → ${k.k3Temp} °C</div>` + f;
    return `<div class="formula">${f}</div>`;
  }
  function fIpz(r) {
    const ip = r.steps.ipz;
    return `<div class="formula">${esc(t('ipz_formula'))} : I'z = ${ip.k3 !== 1 ? 'k3 × In / K = ' + fmt(ip.k3) + ' × ' : 'In / K = '}${fmt(ip.In, 1)} / ${fmt(ip.K, 3)} = <b>${fmt(ip.Ipz, 1)} A</b></div>`;
  }
  function fTh(c, r) {
    const th = r.steps.thermal; const ip = r.steps.ipz;
    return `<div class="formula">${esc(t('colkey'))} ${r.steps.letter} – ${th.colKey} : Iz ≥ I'z → ${esc(t('iz_read'))} = ${fmt(th.Iz, 1)} A ≥ ${fmt(ip.Ipz, 1)} A → ${esc(t('th_res'))} : <b class="big">${fs(th.S)} mm²</b></div>`;
  }
  function fDU(c, r) {
    const du = r.steps.du; const sup = r.supply; const first = du.tries[0];
    if (!first) return '';
    const cos = du.cos; const sin = Math.sqrt(Math.max(0, 1 - cos * cos));
    let h = `<div class="formula"><div>${esc(t('du_formula'))} : ΔU = b × (ρ × L / S × cos φ + λ × L × sin φ) × I ; ΔU % = 100 × ΔU / U<sub>0</sub></div>
      <div class="note">${esc(t('du_b'))} · ${esc(t('du_rho'))} · ${esc(t('du_lambda'))} · U<sub>0</sub> = ${fmt(sup.U0, 1)} V</div>
      <div>ΔU = ${sup.b} × (${fmt(E.RHO[c.ame], 4)} × ${fmt(+c.L, 0)} / ${fs(first.S)} × ${fmt(cos)}${c.supply === 'dc' ? '' : ` + ${fmt(0.00008, 5)} × ${fmt(+c.L, 0)} × ${fmt(sin)}`}) × ${fmt(du.Idu)} = ${fmt(first.dU)} V → <b>${fmt(first.pct)} %</b></div>
      <div>${esc(t('du_total_eq'))} = ${fmt(du.upstream)} + ${fmt(first.pct)} = <b>${fmt(first.total)} %</b> ; ${esc(t('limit'))} : ${fmt(du.limit, 1)} %</div></div>`;
    h += `<div class="tbl-title">${esc(t('du_tries'))}</div><table class="tbl narrow"><thead><tr><th>${esc(t('col_s'))}</th><th>${esc(t('col_ducable'))}</th><th>${esc(t('col_dutotal'))}</th><th>${esc(t('col_verdict'))}</th></tr></thead><tbody>
      ${du.tries.map((x) => `<tr class="${x.ok ? 'okrow' : 'nokrow'}"><td>${fs(x.S)}</td><td>${fmt(x.pct)} %</td><td>${fmt(x.total)} %</td><td>${x.ok ? '✔ ' + esc(t('ok')) : '✘ ' + esc(t('nok'))}</td></tr>`).join('')}</tbody></table>`;
    if (r.steps.start) {
      const s = r.steps.start;
      h += `<div class="formula">${esc(t('start_res'))} : Id = ${fmt(c.idRatio, 1)} × ${fmt(r.steps.ib.IB)} = ${fmt(s.Id, 1)} A ; cos φ = ${fmt(s.cosd)} → ΔU = ${fmt(s.pct)} % + ${fmt(du.upstream)} % = <b>${fmt(s.total)} %</b> (${esc(t('limit'))} ${fmt(s.limit, 0)} %) ${s.ok ? '✔' : '✘'}${s.sectionNeeded ? ' → ' + fs(s.sectionNeeded) + ' mm²' : ''}<div class="note">${esc(t('start_note'))}</div></div>`;
    }
    return h;
  }
  function fFinal(c, r) {
    const reason = r.reason === 'du' ? t('reason_du') : (r.reason === 'start' ? t('reason_start') : t('reason_thermal'));
    const K = r.steps.k.K; const In = r.steps.prot.In; const k3 = r.steps.prot.k3;
    const izr = r.finalIz * K;
    let h = `<div class="result"><div class="bigres">${fs(r.finalS)} mm²</div><div>${esc(t('final_s'))} — ${esc(reason)}</div></div>`;
    h += `<div class="formula">${esc(t('check_iz'))} : Iz × K = ${fmt(r.finalIz, 1)} × ${fmt(K, 3)} = ${fmt(izr, 1)} A ≥ ${k3 !== 1 ? 'k3 × In = ' + fmt(k3 * In, 1) : 'In = ' + fmt(In, 1)} A ${izr >= k3 * In - 1e-6 ? '✔' : '✘'} · IB = ${fmt(r.steps.ib.IB)} A ≤ In = ${fmt(In, 1)} A ✔</div>`;
    h += `<div class="order"><span>${esc(t('to_order'))}</span><b>${esc(cableName(c, r))}</b></div>`;
    if (r.cable.colours) h += `<p class="note">${esc(t('colours'))}</p>`;
    if (c.pe !== false) h += `<p class="note">${esc(t('pe_note'))}</p>`;
    return h;
  }
  function cableName(c, r) {
    if (!r || !r.cable) return '–';
    const txt = ctext(r.cable.text);
    if (c.cable && c.cable !== 'generic') return txt;
    return t('cable_word') + ' ' + c.ame + ' / ' + (c.isol === 'ELAST' ? t('isol_ELAST') : (c.isol === 'PR' ? t('isol_PR_short') : 'PVC')) + ' ' + txt;
  }
  function dev(c) { return c.protection === 'fus' ? t('dev_fus') : (c.protection === 'reglable' ? t('dev_reg') : t('dev_disj')); }

  // ---------- Bilan de puissance ----------
  function boucherotHtml(B, editable) {
    const circuits = S.project.circuits;
    if (!circuits.length) return `<p class="note">${esc(t('no_circuits'))}</p>`;
    const showPhase = B.genTri;
    let h = `<p class="note">${esc(t('b_intro'))}</p><div class="scroll"><table class="tbl"><thead><tr><th>${esc(t('d_rep'))}</th><th>${esc(t('col_rec'))}</th><th>${esc(t('col_type'))}</th>${showPhase ? `<th>${esc(t('col_phase'))}</th>` : ''}<th>${esc(t('col_P'))}</th><th>Ku</th><th>cos φ</th><th>tan φ</th><th>${esc(t('col_Q'))}</th></tr></thead><tbody>`;
    B.rows.forEach((row) => {
      const c = circuits[row.index];
      const type = row.phases === 3 ? '3~' : '1~';
      const phaseCell = row.phases === 3 ? 'L1 L2 L3' : (editable ? `<select data-cf="phase" data-ci="${row.index}">${['L1', 'L2', 'L3'].map((p) => opt(p, p, c.phase)).join('')}</select>` : row.phase);
      const kuCell = editable ? `<input type="number" step="0.05" min="0.1" max="1" data-cf="ku" data-ci="${row.index}" value="${c.ku}">` : fk(row.ku);
      h += `<tr><td>Q${row.index + 1}</td><td class="txt">${esc(c.name)}</td><td>${type}</td>${showPhase ? `<td>${phaseCell}</td>` : ''}<td>${fmt(row.Pn, 0)}</td><td class="kucell">${kuCell}</td><td>${fk(row.cos)}</td><td>${fk(row.tan)}</td><td>${fmt(row.Q, 0)}</td></tr>`;
    });
    h += `<tr class="tot"><td colspan="${showPhase ? 4 : 3}" class="txt"><b>${esc(t('total'))}</b> (Ku)</td><td><b>${fmt(B.sumP, 0)}</b> W</td><td></td><td></td><td></td><td><b>${fmt(B.sumQ, 0)}</b> var</td></tr></tbody></table></div>`;
    if (B.dc.length) h += `<p class="note">${esc(t('dc_excluded'))} ${B.dc.map((i) => 'Q' + (i + 1)).join(', ')}</p>`;
    h += `<p class="note">${esc(t('ku_note'))}</p>`;
    h += `<div class="formula"><div>P = Ks × ΣP = ${fk(B.ks)} × ${fmt(B.sumP, 0)} = <b>${fmt(B.P, 0)} W</b> ; Q = Ks × ΣQ = ${fk(B.ks)} × ${fmt(B.sumQ, 0)} = <b>${fmt(B.Q, 0)} var</b></div>
      <div>S = √(P² + Q²) = √(${fmt(B.P, 0)}² + ${fmt(B.Q, 0)}²) = <b>${fmt(B.S, 0)} VA</b> ; cos φ = P / S = ${fmt(B.cos, 3)}</div>
      <div>${B.genTri ? `I = S / (√3 × U) = ${fmt(B.S, 0)} / (√3 × ${fmt(B.U, 0)})` : `I = S / U = ${fmt(B.S, 0)} / ${fmt(B.U, 0)}`} = <b>${fmt(B.Ib, 1)} A</b></div></div>`;
    if (B.phases) {
      h += `<div class="tbl-title">${esc(t('phase_title'))}</div><table class="tbl narrow"><thead><tr><th>${esc(t('col_phase'))}</th><th>P (W)</th><th>Q (var)</th><th>S (VA)</th><th>I = S / V (A)</th></tr></thead><tbody>
        ${['L1', 'L2', 'L3'].map((k) => { const x = B.phases[k]; const mx = Math.abs(x.I - B.Imax) < 1e-6 && B.unbalanced; return `<tr class="${mx ? 'selrow' : ''}"><td>${k}</td><td>${fmt(x.P, 0)}</td><td>${fmt(x.Q, 0)}</td><td>${fmt(x.S, 0)}</td><td class="${mx ? 'selcell strong' : ''}">${fmt(x.I, 1)}</td></tr>`; }).join('')}</tbody></table>
        <p class="note">${esc(t('phase_note'))} V = ${fmt(B.V, 1)} V.</p>`;
      if (B.unbalanced) h += `<p class="note warn">${esc(t('unbalanced'))}</p>`;
    }
    B.warnings.forEach((w) => { h += `<p class="err">⚠ ${esc(t(w))}</p>`; });
    h += `<div class="result"><div class="bigres">${fmt(B.IB, 1)} A</div><div>${esc(t('b_res_I'))} — IB</div></div>`;
    return h;
  }

  // ---------- Types de récepteurs à ajouter en dérivation ----------
  const REC_TYPES = {
    motor3: { o: { supply: 'tri', U: 400, load: 'moteur', powerMode: 'P', power: 4, powerUnit: 'kW', pIsUseful: true, eta: 85, cosphi: 0.85, startCheck: true, idRatio: 6 } },
    motor1: { o: { supply: 'mono', U: 230, load: 'moteur', powerMode: 'P', power: 1.5, powerUnit: 'kW', pIsUseful: true, eta: 75, cosphi: 0.9 } },
    heat3: { o: { supply: 'tri', U: 400, load: 'resistif', powerMode: 'P', power: 9, powerUnit: 'kW', cosphi: 1 } },
    heat1: { o: { supply: 'mono', U: 230, load: 'resistif', powerMode: 'P', power: 3, powerUnit: 'kW', cosphi: 1 } },
    light: { o: { supply: 'mono', U: 230, load: 'eclairage', usage: 'eclairage', powerMode: 'P', power: 1, powerUnit: 'kW', cosphi: 0.95 } },
    socket: { o: { supply: 'mono', U: 230, load: 'autre', powerMode: 'IB', IB: 16, cosphi: 1 } },
    other: { o: { supply: 'mono', U: 230, load: 'autre', powerMode: 'P', power: 2, powerUnit: 'kW', cosphi: 0.9 } }
  };
  function recType(c) {
    if (c.recType) return c.recType;
    const three = c.supply === 'tri' || c.supply === 'triN';
    if (c.load === 'moteur') return three ? 'motor3' : 'motor1';
    if (c.load === 'resistif') return three ? 'heat3' : 'heat1';
    if (c.load === 'eclairage') return 'light';
    return 'other';
  }
  // Symbole du récepteur (traits : couleur du schéma)
  function recSymbol(x, y, type, three, dc, ink, txt) {
    const lab = three ? '3~' : (dc ? '=' : '1~');
    const T = (tx, ty, v, size, anchor) => `<text x="${tx}" y="${ty}" font-size="${size}" ${anchor ? `text-anchor="${anchor}"` : ''} fill="${txt}" font-weight="700">${v}</text>`;
    if (type === 'motor3' || type === 'motor1') return `<circle cx="${x}" cy="${y + 20}" r="20" fill="#fff" stroke="${ink}" stroke-width="2"/>` + T(x, y + 22, 'M', 15, 'middle') + `<text x="${x}" y="${y + 34}" font-size="9" text-anchor="middle" fill="${txt}">${lab}</text>`;
    if (type === 'light') return `<circle cx="${x}" cy="${y + 16}" r="15" fill="#fff" stroke="${ink}" stroke-width="2"/><path d="M${x - 10.6} ${y + 5.4} L${x + 10.6} ${y + 26.6} M${x + 10.6} ${y + 5.4} L${x - 10.6} ${y + 26.6}" stroke="${ink}" stroke-width="2"/>`;
    if (type === 'heat3' || type === 'heat1') return `<rect x="${x - 9}" y="${y}" width="18" height="38" fill="#fff" stroke="${ink}" stroke-width="2"/><text x="${x + 14}" y="${y + 24}" font-size="9" fill="${txt}">${lab}</text>`;
    if (type === 'socket') return `<path d="M${x} ${y} V${y + 8}" stroke="${ink}" stroke-width="2"/><path d="M${x - 16} ${y + 24} A16 16 0 0 1 ${x + 16} ${y + 24}" fill="none" stroke="${ink}" stroke-width="2.2"/>`;
    return `<rect x="${x - 16}" y="${y}" width="32" height="32" rx="3" fill="#fff" stroke="${ink}" stroke-width="2"/><text x="${x}" y="${y + 20}" font-size="10" text-anchor="middle" fill="${txt}">${lab}</text>`;
  }

  // ---------- Schéma unifilaire (SVG) ----------
  function schemaSvg(printMode, interactive) {
    const p = S.project; const circuits = p.circuits; const sgl = single();
    const hide = student() && !printMode;
    const g = sgl ? null : calcGeneral(); const gc = p.general;
    const ink = S.ui.wire || '#1d3f8a'; const txt = '#1d2733'; const acc = S.ui.acc;
    const n = sgl ? 1 : circuits.length + (interactive ? 1 : 0);
    const colW = 150; const W = Math.max(560, n * colW + 140); const H = sgl ? 340 : 570;
    const cx = W / 2;
    const busY = sgl ? 0 : 230;
    const slotX = (i) => 80 + colW / 2 + i * colW + (W - 160 - n * colW) / 2;
    const line = (x1, y1, x2, y2, w = 2, col = ink) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}"/>`;
    const text = (x, y, v, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 11}" ${o.anchor ? `text-anchor="${o.anchor}"` : ''} ${o.bold ? 'font-weight="700"' : ''} fill="${o.col || txt}">${esc(v)}</text>`;
    const breaker = (x, y, label, side = 'left') => line(x, y - 4, x, y) + `<path d="M${x - 5} ${y - 5} L${x + 5} ${y + 5} M${x + 5} ${y - 5} L${x - 5} ${y + 5}" stroke="${ink}" stroke-width="1.8"/>`
      + line(x, y + 30, x - 13, y + 6, 2) + line(x, y + 30, x, y + 34)
      + text(side === 'left' ? x - 18 : x + 18, y + 22, label, { anchor: side === 'left' ? 'end' : 'start', size: 11, bold: true });
    const strokes = (x, y, nb) => `<path d="M${x - 6} ${y + 4} L${x + 6} ${y - 4}" stroke="${ink}" stroke-width="1.6"/>` + text(x + 8, y + 4, String(nb), { size: 10 });
    const nCond = (c) => (c.supply === 'triN' ? 4 : (c.supply === 'tri' ? 3 : 2)) + (c.pe !== false ? 1 : 0);
    const wrap = (v, max = 18) => { const out = []; let cur2 = ''; String(v).split(/\s+/).forEach((w) => { if ((cur2 + ' ' + w).trim().length > max && cur2) { out.push(cur2); cur2 = w; } else cur2 = (cur2 + ' ' + w).trim(); }); if (cur2) out.push(cur2); return out.slice(0, 3); };
    const source = (x, y0, sup, U, net) => {
      let h = '';
      if (net === 'prive') h += `<circle cx="${x}" cy="${y0 + 22}" r="12" fill="none" stroke="${ink}" stroke-width="2"/><circle cx="${x}" cy="${y0 + 38}" r="12" fill="none" stroke="${ink}" stroke-width="2"/>`;
      else h += `<path d="M${x - 22} ${y0 + 14} L${x + 22} ${y0 + 14} M${x - 14} ${y0 + 22} L${x + 14} ${y0 + 22}" stroke="${ink}" stroke-width="2"/>` + line(x, y0 + 22, x, y0 + 50);
      const supTxt = (sup === 'triN' ? '3N~ ' : (sup === 'tri' ? '3~ ' : (sup === 'dc' ? '= ' : '1~ '))) + fmt(+U, 0) + ' V';
      return h + text(x + 30, y0 + 24, net === 'prive' ? t('schema_net_prive') : t('schema_net_public'), { size: 12, bold: true }) + text(x + 30, y0 + 40, supTxt, { size: 11 });
    };
    // départ : protection, câble, récepteur
    const branch = (x, yTop, c, i, r) => {
      let h = '';
      const len = 170;
      h += breaker(x, yTop + 4, 'Q' + (i + 1), 'left');
      if (r.ok && !hide) h += text(x - 18, yTop + 40, (c.protection === 'reglable' ? 'Ir ' : '') + fmt(r.steps.prot.In, 1) + ' A', { anchor: 'end', size: 10.5 });
      h += line(x, yTop + 38, x, yTop + len);
      h += strokes(x, yTop + 66, nCond(c));
      if (r.ok && !hide) {
        const last = r.steps.du.tries[r.steps.du.tries.length - 1];
        h += text(x + 10, yTop + 94, 'W' + (i + 1), { size: 10.5, bold: true, col: ink });
        h += text(x + 10, yTop + 108, fs(r.finalS) + ' mm²', { size: 10.5, bold: true });
        h += text(x + 10, yTop + 122, fmt(+c.L, 0) + ' m', { size: 10 });
        h += text(x + 10, yTop + 136, 'ΔU ' + fmt(last.total) + ' %', { size: 10, col: last.ok ? '#1b7f3b' : '#b42318' });
      } else if (!hide) h += text(x + 10, yTop + 108, '⚠', { size: 14, col: '#b42318' });
      else h += text(x + 10, yTop + 94, 'W' + (i + 1), { size: 10.5, bold: true, col: ink }) + text(x + 10, yTop + 108, fmt(+c.L, 0) + ' m', { size: 10 });
      const three = c.supply === 'tri' || c.supply === 'triN';
      h += recSymbol(x, yTop + len, recType(c), three, c.supply === 'dc', ink, txt);
      const ib = r.steps.ib && !hide ? fmt(r.steps.ib.IB, 1) + ' A' : '';
      const pw = c.powerMode === 'P' ? fmt(+c.power) + ' ' + c.powerUnit : (c.powerMode === 'S' ? fmt(+c.power) + ' kVA' : (hide ? '' : ''));
      const lines = wrap(c.name);
      lines.forEach((l, k) => { h += text(x, yTop + len + 62 + k * 13, l, { anchor: 'middle', size: 10.5, bold: k === 0 }); });
      h += text(x, yTop + len + 62 + lines.length * 13 + 2, [pw, ib, c.supply === 'mono' && !sgl ? c.phase : ''].filter(Boolean).join(' · '), { anchor: 'middle', size: 9.5 });
      if (interactive) {
        return `<g class="branch" data-pick="${i}"><rect class="hl" x="${x - colW / 2 + 6}" y="${yTop - 8}" width="${colW - 12}" height="${len + 110}" rx="8" fill="transparent" stroke="transparent" stroke-width="1.5"/>${h}</g>`
          + (sgl || student() ? '' : `<g class="delbtn" data-delrec="${i}" transform="translate(${x + colW / 2 - 20},${yTop - 2})"><title>${esc(t('del_receiver'))}</title><circle r="9" fill="#b42318"/><path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke="#fff" stroke-width="2"/></g>`);
      }
      return h;
    };
    let s2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;height:auto;font-family:Geist,Segoe UI,Arial,sans-serif">`;
    if (sgl) {
      const c = circuits[0]; const r = calc(c);
      s2 += source(cx, 0, c.supply, c.U, c.network);
      s2 += line(cx, 50, cx, 70);
      if (!hide) s2 += text(cx + 14, 64, t('upstream').replace(/\s*\(%\)\s*$/, '') + ' = ' + fmt(+c.duUpstream) + ' %', { size: 10 });
      s2 += branch(cx, 72, c, 0, r);
      return s2 + '</svg>';
    }
    // installation : source, Q0, W0, jeu de barres
    const genG = (inner) => (interactive ? `<g class="branch" data-pick="-1"><rect class="hl" x="${cx - 70}" y="62" width="300" height="150" rx="8" fill="transparent" stroke="transparent" stroke-width="1.5"/>${inner}</g>` : inner);
    s2 += source(cx, 0, gc.supply, gc.U, gc.network);
    s2 += line(cx, 50, cx, 70);
    let gi = breaker(cx, 74, 'Q0' + (g.ok && !hide ? ' · ' + (gc.protection === 'reglable' ? 'Ir ' : '') + fmt(g.steps.prot.In, 1) + ' A' : ''));
    gi += line(cx, 108, cx, busY);
    gi += strokes(cx, 140, nCond(gc));
    if (g.ok && !hide) {
      const last = g.steps.du.tries[g.steps.du.tries.length - 1];
      gi += text(cx + 14, 160, 'W0 · ' + cableName(gc, g), { size: 11, bold: true, col: ink });
      gi += text(cx + 14, 175, 'L = ' + fmt(+gc.L, 0) + ' m · ΔU = ' + fmt(last.total) + ' %', { size: 10.5 });
      gi += text(cx + 14, 190, 'IB = ' + fmt(g.boucherot.IB, 1) + ' A · S = ' + fmt(g.boucherot.S / 1000, 1) + ' kVA', { size: 10.5 });
    } else gi += text(cx + 14, 165, 'W0', { size: 11, bold: true, col: ink });
    s2 += genG(gi);
    const xs = circuits.map((c, i) => slotX(i));
    const addX = interactive ? slotX(circuits.length) : null;
    const allX = xs.concat(addX != null ? [addX] : []);
    const x0 = Math.min(cx, ...allX) - 30; const x1 = Math.max(cx, ...allX) + 30;
    s2 += line(x0, busY, x1, busY, 6, acc) + text(x0, busY - 10, t('busbar'), { size: 12, bold: true });
    circuits.forEach((c, i) => {
      const x = xs[i];
      s2 += line(x, busY, x, busY + 24);
      s2 += branch(x, busY + 24, c, i, calc(c));
    });
    if (addX != null && !student()) {
      s2 += `<line x1="${addX}" y1="${busY}" x2="${addX}" y2="${busY + 40}" stroke="${ink}" stroke-width="2" stroke-dasharray="4 4"/>`
        + `<g class="addbtn" data-addrec="1"><circle cx="${addX}" cy="${busY + 62}" r="20" fill="${acc}"/><path d="M${addX - 9} ${busY + 62} H${addX + 9} M${addX} ${busY + 53} V${busY + 71}" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`
        + wrap(t('add_receiver').replace(/^\+\s*/, ''), 16).map((l, k) => text(addX, busY + 102 + k * 13, l, { anchor: 'middle', size: 11, bold: true, col: acc })).join('') + '</g>';
    }
    if (!circuits.length) s2 += text(cx, busY + 170, t('no_circuits'), { anchor: 'middle', size: 12 });
    return s2 + '</svg>';
  }

  function openPicker() {
    const ink = S.ui.wire; const txt = '#1d2733';
    const body = `<p class="note">${esc(t('pick_intro'))}</p><div class="picker">${Object.keys(REC_TYPES).map((k) => {
      const o = REC_TYPES[k].o; const three = o.supply === 'tri';
      return `<button data-rt="${k}"><svg viewBox="-30 -6 60 60">${recSymbol(0, 0, k, three, false, ink, txt)}</svg><span>${esc(t('rt_' + k))}</span></button>`;
    }).join('')}</div>`;
    openModal(t('pick_title'), body);
    $('#modalBody').querySelectorAll('[data-rt]').forEach((b) => { b.onclick = () => { addReceiver(b.dataset.rt); closeModal(); }; });
  }
  function addReceiver(type) {
    const def = REC_TYPES[type] || REC_TYPES.other;
    const same = S.project.circuits.filter((c) => recType(c) === type).length;
    const c = newCircuit(Object.assign({}, JSON.parse(JSON.stringify(def.o)), { recType: type, name: t('rt_' + type) + (same ? ' ' + (same + 1) : ''), duUpMode: 'general' }));
    if (c.supply === 'mono') {
      // phase la moins chargée
      const B = E.boucherot(S.project.circuits, S.project.general);
      if (B.phases) c.phase = ['L1', 'L2', 'L3'].reduce((a, b) => (B.phases[b].P < B.phases[a].P ? b : a), 'L1');
    }
    S.project.circuits.push(c);
    persist(); renderSidebar(); renderMain(); updateResults();
    toast(t('rec_added') + ' : ' + c.name);
  }

  // ---------- Résultats ----------
  function updateResults() {
    if (isSchema()) {
      const R0 = (id, html) => { const el = document.querySelector(`[data-res="${id}"]`); if (el) el.innerHTML = html; };
      R0('schema', schemaSvg(false, true)); R0('sum', summary()); renderSidebarLight(); return;
    }
    const c = cur(); const gen = isGen();
    const r = calc(c);
    const st = c.student;
    const R = (id, html) => { const el = document.querySelector(`[data-res="${id}"]`); if (el) el.innerHTML = html; };
    const err = (k) => `<p class="err">⚠ ${esc(t(k))}</p>`;
    const sup = r.supply;

    if (student()) R('data', dataList(c, r));

    if (gen) {
      const B = r.boucherot;
      let hB = revealed('sB') ? boucherotHtml(B, !student()) : `<div class="scroll"><table class="tbl"><thead><tr><th>${esc(t('d_rep'))}</th><th>${esc(t('col_rec'))}</th><th>${esc(t('col_type'))}</th>${B.genTri ? `<th>${esc(t('col_phase'))}</th>` : ''}<th>${esc(t('col_P'))}</th><th>Ku</th><th>cos φ</th></tr></thead><tbody>${B.rows.map((row) => `<tr><td>Q${row.index + 1}</td><td class="txt">${esc(S.project.circuits[row.index].name)}</td><td>${row.phases === 3 ? '3~' : '1~'}</td>${B.genTri ? `<td>${row.phases === 3 ? 'L1 L2 L3' : row.phase}</td>` : ''}<td>${fmt(row.Pn, 0)}</td><td>${fk(row.ku)}</td><td>${fk(row.cos)}</td></tr>`).join('')}</tbody></table></div>`;
      if (student()) hB = studentBar('sB', [['bp', 'your_P'], ['bq', 'your_Q'], ['bs', 'your_S'], ['bi', 'your_I']]) + hB;
      R('sB', hB);
      R('schema', (!student() || revealed('s8')) ? schemaSvg(false) : '');
    } else {
      let h1 = r.steps.ib ? fIB(c, r) : err('err_ib');
      if (student()) h1 = studentBar('s1', [['ib', 'your_ib']]) + (revealed('s1') ? h1 : '');
      R('s1', h1);
    }

    // 2
    let h2 = '';
    if (r.steps.prot) h2 = fIn(c, r);
    else if (gen && !S.project.circuits.length) h2 = err('no_circuits');
    if (student()) h2 = studentBar('s2', [['in', 'your_in']]) + (revealed('s2') ? h2 : '');
    R('s2', h2);

    // 3
    let h3 = '';
    if (!student()) h3 += cableTable(c);
    h3 += `<p class="note"><b>${esc(t('ame'))}</b> : ${esc(t('ame_' + c.ame))} · <b>${esc(t('isol'))}</b> : ${esc(t('isol_' + c.isol))} · <b>${esc(t('loaded'))}</b> : ${sup.loaded} — ${esc(t('loaded_note'))}</p>`;
    R('s3', h3);

    // 4
    let h4 = letterTable(c, student() ? st.answers._letterRow : null);
    if (r.steps.letter && revealed('s4')) h4 += `<div class="formula">${esc(t('letter_res'))} : <b class="big">${r.steps.letter}</b></div>`;
    else if (!r.steps.letter && !student() && r.steps.prot) h4 += err('err_letter');
    if (student()) h4 = studentBar('s4', [['letter', 'your_letter']]) + h4;
    R('s4', h4);

    // 5
    let h5 = '';
    if (r.steps.k) {
      const k = r.steps.k; const rev = revealed('s5');
      h5 += k1Table(c, r.steps.letter, rev ? k.k1Row : null, student() ? st.answers._k1Row : null);
      h5 += k2Table(c, r.steps.letter, rev ? { row: k.k2Row, col: k.k2Col } : null, student() ? st.answers._k2 : null);
      h5 += k2Extras(c, r);
      h5 += k3Table(c, rev ? { i: k.k3Index, isol: c.isol } : null, student() ? st.answers._k3 : null);
      if (rev) h5 += fK(c, r);
    } else if (r.steps.letter) h5 = err(r.errors[0] || 'err_k3');
    if (student()) h5 = studentBar('s5', [['k1', 'your_k1'], ['k2', 'your_k2'], ['k3', 'your_k3'], ['k', 'your_k']]) + h5;
    R('s5', h5);

    // 6
    let h6 = '';
    if (r.steps.ipz) {
      const rev = revealed('s6'); const th = r.steps.thermal;
      if (rev) h6 += fIpz(r);
      const col = E.columnFor(r.steps.letter, c.isol, sup.loaded);
      h6 += izTable(c, rev ? (th ? { letter: r.steps.letter, col, S: th.S } : { letter: r.steps.letter, col }) : null, student() ? st.answers._iz : null);
      if (th && rev) h6 += fTh(c, r);
      else if (!th && !student()) h6 += err('err_section');
    }
    if (student()) h6 = studentBar('s6', [['ipz', 'your_ipz'], ['s', 'your_s']]) + h6;
    R('s6', h6);

    // 7
    if (!gen && c.duUpMode === 'general') { const d = dropAtBoard(); R('dupval', d != null ? fmt(d) + ' %' : '–'); }
    let h7 = '';
    if (r.steps.du) {
      if (revealed('s7')) h7 += fDU(c, r);
      if (r.errors.includes('err_du') && revealed('s7')) h7 += err('err_du');
    }
    if (student()) h7 = studentBar('s7', [['du', 'your_du'], ['dut', 'your_dut'], ['sf', 'your_sf']]) + h7;
    R('s7', h7);

    // 8
    let h8 = '';
    if (r.ok && (!student() || (st.revealed.s7 || st.checked.sf === true))) {
      h8 = fFinal(c, r) + `<p class="note warn">${esc(t('not_checked'))}</p>`;
      if (gen) h8 += `<p class="note">${esc(t('gen_drop_note'))}</p>`;
    } else if (!r.ok && !student() && r.errors[0]) h8 = err(gen && !S.project.circuits.length ? 'no_circuits' : r.errors[0]);
    R('s8', h8);

    R('sum', summary());
    renderSidebarLight();
  }

  function renderSidebarLight() {
    const items = document.querySelectorAll('#side .clist li');
    items.forEach((li) => {
      const i = +li.dataset.pick;
      const sm = li.querySelector('small'); const b = li.querySelector('b');
      if (i === -2) return;
      if (i === -1) { const g = calcGeneral(); sm.textContent = g.ok && !student() ? fmt(g.boucherot.IB, 1) + ' A · ' + cableName(S.project.general, g) : t('general_sub'); return; }
      const cc = S.project.circuits[i]; if (!cc) return;
      b.textContent = 'Q' + (i + 1) + ' · ' + cc.name;
      sm.textContent = circuitSub(cc, calc(cc));
    });
  }

  function poseText(c) {
    const lr = E.LETTER_ROWS.find((x) => x.id === c.letterRow);
    return lr ? `${t(lr.elem)} — ${t(lr.id)}${c.k1Row !== 'k1_autres' ? ' ; ' + t(c.k1Row) : ''}` : '';
  }
  function dataList(c, r) {
    const items = [];
    const gen = c === S.project.general;
    items.push(`${esc(t('supply'))} : ${esc(t('sup_' + c.supply))} — U = ${fmt(+c.U, 0)} V`);
    if (gen) items.push(`${esc(t('ks'))} : ${fk(+c.ks || 1)}`);
    else {
      let rec = `${esc(t('load'))} : ${esc(t('load_' + c.load))}`;
      if (c.powerMode === 'P') rec += ` ; ${c.pIsUseful ? 'P<sub>u</sub>' : 'P'} = ${fmt(+c.power)} ${esc(c.powerUnit)}${c.pIsUseful ? ` ; η = ${fmt(+c.eta, 0)} %` : ''}`;
      else if (c.powerMode === 'S') rec += ` ; S = ${fmt(+c.power)} kVA`;
      else rec += ` ; I = ${fmt(+c.IB)} A`;
      if (c.supply !== 'dc') rec += ` ; cos φ = ${fmt(+c.cosphi)}`;
      items.push(rec);
    }
    items.push(`${esc(t('prot'))} : ${esc(t('prot_' + c.protection))}`);
    const cab = E.CABLES.find((x) => x.id === c.cable);
    items.push(`${esc(t('col_cable'))} : ${cab && cab.name ? esc(cab.name) + ' — ' : ''}${esc(t('ame_' + c.ame))}, ${esc(t('isol_' + c.isol))}`);
    items.push(`${esc(t('col_pose'))} : ${esc(poseText(c))}`);
    items.push(`${esc(t('ncirc'))} : ${c.nCircuits} ; ${esc(t('layers'))} : ${c.multiLayer ? (+c.layers >= 4 ? '4–5' : c.layers) : 1}`);
    items.push(`θ = ${fmt(+c.temp, 0)} °C${c.neutralLoaded && c.supply === 'triN' ? ' ; ' + esc(t('neutral')) : ''}`);
    const up = !gen && c.duUpMode === 'general' ? esc(t('dup_general')) : fmt(+c.duUpstream) + ' %';
    items.push(`L = ${fmt(+c.L, 0)} m ; ${esc(t('upstream'))} : ${up} ; ${esc(t('us_' + c.usage))} ; ${esc(t('net_' + c.network))}`);
    items.push(`${esc(t('basis'))} : ${esc(t('basis_' + c.duBasis))}`);
    if (!gen && c.load === 'moteur' && c.startCheck) items.push(`${esc(t('start'))} : Id = ${fmt(+c.idRatio, 1)} × In ; cos φ = ${fmt(+c.cosStart)}`);
    return `<div class="tbl-title">${esc(t('auto_statement'))}</div><ul class="data">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  }

  function lastDrop(r) { return r.steps.du && r.steps.du.tries.length ? r.steps.du.tries[r.steps.du.tries.length - 1] : null; }
  function summaryRows(hide) {
    const out = [];
    const push = (rep, name, c, r, pick) => {
      const last = lastDrop(r);
      out.push({ rep, name, pick, ib: r.steps.ib ? fmt(r.steps.ib.IB, 1) + ' A' : '–', prot: r.steps.prot ? dev(c) + ' ' + E.poles(c) + ' ' + fmt(r.steps.prot.In, 1) + ' A' : '–', s: r.ok ? fs(r.finalS) + ' mm²' : '⚠', L: fmt(+c.L, 0) + ' m', du: last ? fmt(last.total) + ' %' : '–', cable: r.ok ? cableName(c, r) : '–', hide });
    };
    if (!single()) push('Q0 / W0', t('general'), S.project.general, calcGeneral(), -1);
    S.project.circuits.forEach((c, i) => push('Q' + (i + 1) + ' / W' + (i + 1), c.name, c, calc(c), i));
    return out;
  }
  function summary() {
    const hide = student();
    const rows = summaryRows(hide).map((x) => `<tr class="click ${x.pick === S.project.cur ? 'selrow' : ''}" data-pick="${x.pick}"><td>${esc(x.rep)}</td><td class="txt">${esc(x.name)}</td><td>${hide ? '…' : x.ib}</td><td>${hide ? '…' : esc(x.prot)}</td><td>${hide ? '…' : '<b>' + x.s + '</b>'}</td><td>${x.L}</td><td>${hide ? '…' : x.du}</td><td>${hide ? '…' : esc(x.cable)}</td></tr>`).join('');
    return `<div class="scroll"><table class="tbl"><thead><tr><th>${esc(t('d_rep'))}</th><th>${esc(t('sum_circuit'))}</th><th>IB</th><th>${esc(t('d_prot'))}</th><th>${esc(t('sum_s'))}</th><th>L</th><th>${esc(t('sum_du'))}</th><th>${esc(t('sum_cable'))}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  // ---------- Mode élève : vérification ----------
  function parseNum(v) { if (v == null) return NaN; const s = String(v).trim().replace(/\s/g, '').replace(',', '.').replace(/[^0-9.\-]/g, ''); return s === '' ? NaN : parseFloat(s); }
  function close(a, b, rel = 0.03, abs = 0.011) { return !isNaN(a) && b != null && Math.abs(a - b) <= Math.max(abs, rel * Math.abs(b)); }
  function checkStep(step) {
    const c = cur(); const r = calc(c); const st = c.student; const A = st.answers;
    const set = (k, ok) => { st.checked[k] = ok; };
    if (step === 'sB' && r.boucherot) {
      const B = r.boucherot;
      set('bp', close(parseNum(A.bp), B.P)); set('bq', close(parseNum(A.bq), B.Q, 0.03, 5)); set('bs', close(parseNum(A.bs), B.S)); set('bi', close(parseNum(A.bi), B.IB));
    }
    if (step === 's1') set('ib', close(parseNum(A.ib), r.steps.ib && r.steps.ib.IB));
    if (step === 's2') set('in', close(parseNum(A.in), r.steps.prot && r.steps.prot.In, 0.001, 0.01));
    if (step === 's4') set('letter', String(A.letter || '').trim().toUpperCase() === r.steps.letter);
    if (step === 's5' && r.steps.k) {
      set('k1', close(parseNum(A.k1), r.steps.k.k1, 0, 0.005));
      set('k2', close(parseNum(A.k2), r.steps.k.k2, 0, 0.006));
      set('k3', close(parseNum(A.k3), r.steps.k.k3, 0, 0.005));
      set('k', close(parseNum(A.k), r.steps.k.K, 0.01, 0.006));
    }
    if (step === 's6' && r.steps.ipz) {
      set('ipz', close(parseNum(A.ipz), r.steps.ipz.Ipz));
      set('s', r.steps.thermal ? close(parseNum(A.s), r.steps.thermal.S, 0, 0.01) : false);
    }
    if (step === 's7' && r.steps.du && r.steps.du.tries.length) {
      const f = r.steps.du.tries[0];
      set('du', close(parseNum(A.du), f.pct, 0.06, 0.06));
      set('dut', close(parseNum(A.dut), f.total, 0.06, 0.06));
      set('sf', close(parseNum(A.sf), r.finalS, 0, 0.01));
    }
    persist(); updateResults();
  }

  // ---------- Événements ----------
  function setField(f, type, el) {
    const c = cur();
    let v;
    if (type === 'num') v = el.value === '' ? '' : parseFloat(el.value);
    else if (type === 'bool') v = el.checked;
    else v = el.value;
    c[f] = v;
    if (f === 'supply') {
      if (v === 'tri' || v === 'triN') { if ([230, 24, 12, 48].includes(c.U)) c.U = 400; }
      else if (v === 'dc') { c.U = 24; c.cosphi = 1; }
      else if ([400, 24, 12, 48].includes(c.U)) c.U = 230;
    }
    if (f === 'over9') { const n = +c.nCircuits || 1; if (v && n <= 9) c.nCircuits = 10; if (!v && n > 9) c.nCircuits = 9; const inp = $('[data-f="nCircuits"]'); if (inp) inp.value = c.nCircuits; }
    if (f === 'multiLayer' && v && !(+c.layers >= 2)) c.layers = 2;
    if (f === 'load' && v !== 'moteur') { c.pIsUseful = false; c.startCheck = false; }
    if (f === 'load' && v === 'eclairage') c.usage = 'eclairage';
    if (f === 'load' && v !== 'eclairage' && c.usage === 'eclairage') c.usage = 'autres';
    persist();
    if (FULL.includes(f)) renderMain();
    updateResults();
  }

  const decimal = (x) => String(x).replace('.', fmt(1.5).indexOf(',') >= 0 ? ',' : '.');
  function onClickAct(el) {
    const c = cur(); const act = el.dataset.act; const st = c.student;
    if (student()) {
      if (act === 'letter') { st.answers._letterRow = el.dataset.v; st.answers.letter = E.letterFor(el.dataset.v); }
      if (act === 'k1') { st.answers._k1Row = el.dataset.v; st.answers.k1 = decimal(E.K1_ROWS.find((x) => x.id === el.dataset.v).k); }
      if (act === 'k2') { const n = +el.dataset.n; const row = E.K2_ROWS.find((x) => x.id === el.dataset.row); const j = E.K2_NCOLS.indexOf(n); st.answers._k2 = { row: row.id, col: j }; st.answers.k2 = decimal(row.k[j]); }
      if (act === 'k3') { const i = +el.dataset.i; st.answers._k3 = { i, isol: el.dataset.isol }; st.answers.k3 = decimal(E.K3[el.dataset.isol][i]); }
      if (act === 'iz') { const s = parseFloat(el.dataset.s); st.answers._iz = { S: s, col: +el.dataset.col }; st.answers.s = fs(s); }
      persist(); updateResults(); return;
    }
    if (act === 'cable') {
      c.cable = el.dataset.v;
      const cab = E.CABLES.find((x) => x.id === c.cable);
      if (cab && cab.ame) { c.ame = cab.ame; c.isol = cab.isol; }
      if (cab && cab.id === 'H07VU') c.letterRow = 'b_conduit';
      renderMain();
    }
    if (act === 'letter') {
      c.letterRow = el.dataset.v;
      const L = E.letterFor(c.letterRow);
      const k1 = E.K1_ROWS.find((x) => x.id === c.k1Row);
      if (!k1 || !k1.letters.includes(L)) c.k1Row = 'k1_autres';
      const k2 = E.K2_ROWS.find((x) => x.id === c.k2Row);
      if (!k2 || !k2.letters.includes(L)) c.k2Row = E.K2_ROWS.find((x) => x.letters.includes(L)).id;
    }
    if (act === 'k1') c.k1Row = el.dataset.v;
    if (act === 'k2') { c.k2Row = el.dataset.row; c.nCircuits = +el.dataset.n; const inp = $('[data-f="nCircuits"]'); if (inp) inp.value = c.nCircuits; }
    if (act === 'k3') { c.temp = E.K3_TEMPS[+el.dataset.i]; const inp = $('[data-f="temp"]'); if (inp) inp.value = c.temp; if (c.cable === 'generic') { c.isol = el.dataset.isol; renderMain(); } }
    persist(); updateResults();
  }

  function ask(msg, cb, onCancel) {
    const m = $('#ask'); $('#askMsg').textContent = msg; m.classList.add('open');
    const done = (ok) => { m.classList.remove('open'); $('#askYes').onclick = $('#askNo').onclick = null; if (ok) cb(); else if (onCancel) onCancel(); };
    $('#askYes').onclick = () => done(true); $('#askNo').onclick = () => done(false);
  }
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ---------- Fichiers ----------
  let artifactDownloads = null;
  const safeName = (s) => (s || 'projet').replace(/[^\w\- àâäéèêëîïôöùûüçñãõ]/gi, '').trim().replace(/\s+/g, '_') || 'projet';
  function saveText(filename, data, mime) {
    if (window.cableDuoDesktop && window.cableDuoDesktop.saveFile) {
      return window.cableDuoDesktop.saveFile(filename, data).then((ok) => { if (ok) toast(t('saved')); });
    }
    if (artifactDownloads) {
      return artifactDownloads.save({ filename, data }).then(() => toast(t('saved'))).catch(() => { /* refusé */ });
    }
    const blob = new Blob([data], { type: mime || 'application/octet-stream' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast(t('saved'));
    return Promise.resolve();
  }
  function saveProject() {
    saveText(safeName(S.project.name) + '.cableduo.json', JSON.stringify({ app: 'CABLE DUO', version: VERSION, project: S.project }, null, 1), 'application/json');
  }
  function openProject(file) {
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        if (!d || d.app !== 'CABLE DUO' || !d.project || !d.project.circuits) throw new Error('bad');
        S.project = migrate(d.project); S.project.cur = 0; renderAll(); toast(t('opened'));
      } catch (e) { toast(t('bad_file')); }
    };
    rd.readAsText(file);
  }

  // ---------- Fenêtres ----------
  function openModal(title, body) { $('#modalTitle').textContent = title; $('#modalBody').innerHTML = body; $('#modal').classList.add('open'); }
  function closeModal() { $('#modal').classList.remove('open'); }
  function help() { openModal(t('help_title'), `<p><a class="pill" style="display:inline-block;padding:6px 12px;text-decoration:none" href="https://deltapassion.github.io/CABLE-DUO/notice/${S.lang}.html" target="_blank" rel="noopener">📖 ${esc(t('notice_online'))}</a></p>` + t('help_new') + t('help_html')); }

  // Réglages : mêmes choix que LUX DUO
  function settingsDialog() {
    const U = S.ui;
    const cs = getComputedStyle(document.documentElement);
    const hex = (v) => { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = (v || '').trim() || '#ffffff'; return c.fillStyle; };
    const sw = (key, list) => list.map((c) => `<button type="button" data-sw="${key}" data-c="${c}" style="background:${c};${U[key] === c ? 'outline:3px solid var(--ink);outline-offset:2px' : ''}" aria-label="${c}"></button>`).join('')
      + `<input type="color" data-swc="${key}" value="${U[key]}" aria-label="${esc(t('set_custom'))}" title="${esc(t('set_custom'))}">`;
    openModal(t('set_title'), `<div class="sgrid">
        <label><span>${esc(t('set_lang'))}</span><select id="sLang">${LANGS.map(([k, n]) => opt(k, n, S.lang)).join('')}</select></label>
        <label><span>${esc(t('set_preset'))}</span><select id="sTheme">${[['', 'th_auto']].concat(Object.keys(THEMES).map((k) => [k, 'th_' + k])).map(([v, k]) => opt(v, t(k), U.theme)).join('')}</select></label>
        <label><span>${esc(t('set_text'))}</span><select id="sTs">${opt(14, t('o_ts_s'), U.ts)}${opt(15, t('o_ts_m'), U.ts)}${opt(17, t('o_ts_l'), U.ts)}</select></label>
        <label><span>${esc(t('set_round'))}</span><select id="sR">${opt(2, t('o_r0'), U.r)}${opt(7, t('o_r1'), U.r)}${opt(14, t('o_r2'), U.r)}</select></label>
      </div>
      <div class="slab"><span>${esc(t('set_acc'))}</span><span class="sw">${sw('acc', ACCS)}</span></div>
      <div class="slab"><span>${esc(t('set_wire'))}</span><span class="sw">${sw('wire', WIRES)}</span></div>
      <div class="sgrid">
        <label><span>${esc(t('set_bg'))}</span><input type="color" id="sBg" value="${U.bg || hex(cs.getPropertyValue('--bg'))}"></label>
        <label><span>${esc(t('set_panel'))}</span><input type="color" id="sPan" value="${U.pan || hex(cs.getPropertyValue('--pan'))}"></label>
        <label><span>${esc(t('set_head'))}</span><input type="color" id="sHead" value="${U.head || hex(cs.getPropertyValue('--head'))}"></label>
        <label><span>${esc(t('set_paper'))}</span><select id="sPaper">${opt('#ffffff', t('o_p_white'), U.paper)}${opt('#fbf6e9', t('o_p_cream'), U.paper)}${opt('#eef4fb', t('o_p_blue'), U.paper)}</select></label>
        <label class="chk" style="flex-direction:row;align-items:center;color:var(--ink)"><input type="checkbox" id="sRel" ${U.relief ? 'checked' : ''}> ${esc(t('set_relief'))}</label>
      </div>
      <div class="row2"><button id="sReset">${esc(t('set_reset'))}</button></div>`);
    const B = $('#modalBody');
    const re = (full) => { applyUI(); persist(); if (full) { renderAll(); settingsDialog(); } else updateResults(); };
    $('#sLang').onchange = (e) => { S.lang = e.target.value; re(true); };
    $('#sTheme').onchange = (e) => { U.theme = e.target.value; U.bg = U.pan = U.head = ''; re(true); };
    $('#sTs').onchange = (e) => { U.ts = +e.target.value; re(); };
    $('#sR').onchange = (e) => { U.r = +e.target.value; re(); };
    $('#sPaper').onchange = (e) => { U.paper = e.target.value; re(); };
    $('#sRel').onchange = (e) => { U.relief = e.target.checked; re(); };
    [['sBg', 'bg'], ['sPan', 'pan'], ['sHead', 'head']].forEach(([id, k]) => { $('#' + id).addEventListener('input', (e) => { U[k] = e.target.value; clearTimeout(re.h); re.h = setTimeout(() => re(), 120); }); });
    B.querySelectorAll('[data-sw]').forEach((b) => { b.onclick = () => { U[b.dataset.sw] = b.dataset.c; re(true); }; });
    B.querySelectorAll('[data-swc]').forEach((inp) => { inp.addEventListener('input', (e) => { U[inp.dataset.swc] = e.target.value; clearTimeout(re.h); re.h = setTimeout(() => re(), 150); }); });
    $('#sReset').onclick = () => { S.ui = Object.assign({}, UI_DEFAULT); re(true); };
  }

  // Nouveau projet : installation complète ou un seul récepteur
  function newProjectDialog() {
    const ink = S.ui.wire;
    const icoInstall = `<svg viewBox="0 0 120 56"><path d="M60 2 V16 M14 16 H106 M24 16 V40 M60 16 V40 M96 16 V40" stroke="${ink}" stroke-width="2.5" fill="none"/><circle cx="24" cy="46" r="8" fill="none" stroke="${ink}" stroke-width="2"/><rect x="54" y="38" width="12" height="16" fill="none" stroke="${ink}" stroke-width="2"/><circle cx="96" cy="46" r="8" fill="none" stroke="${ink}" stroke-width="2"/><path d="M14 16 H106" stroke="${S.ui.acc}" stroke-width="5"/></svg>`;
    const icoSingle = `<svg viewBox="0 0 120 56"><path d="M60 2 V36" stroke="${ink}" stroke-width="2.5"/><path d="M53 14 L67 24 M67 14 L53 24" stroke="${ink}" stroke-width="2"/><circle cx="60" cy="44" r="10" fill="none" stroke="${ink}" stroke-width="2"/><text x="60" y="48" font-size="11" text-anchor="middle" fill="${ink}" font-weight="700">M</text></svg>`;
    openModal(t('new_title'), `<div class="kindsel"><button data-kind="install">${icoInstall}<b>${esc(t('kind_install'))}</b><span class="note">${esc(t('kind_install_tip'))}</span></button>
      <button data-kind="single">${icoSingle}<b>${esc(t('kind_single'))}</b><span class="note">${esc(t('kind_single_tip'))}</span></button></div>`);
    $('#modalBody').querySelectorAll('[data-kind]').forEach((b) => { b.onclick = () => { closeModal(); S.project = blankProject(b.dataset.kind); renderAll(); window.scrollTo(0, 0); }; });
  }

  function setKind(kind) {
    const p = S.project;
    if (kind === p.kind) return;
    const apply = () => {
      p.kind = kind;
      if (kind === 'single') {
        const keep = p.cur >= 0 && p.circuits[p.cur] ? p.circuits[p.cur] : (p.circuits[0] || newCircuit());
        if (keep.duUpMode === 'general') { keep.duUpMode = 'manual'; keep.duUpstream = 0; }
        p.circuits = [keep]; p.cur = 0;
      } else p.cur = -2;
      renderAll();
    };
    if (kind === 'single' && p.circuits.length > 1) ask(t('confirm_single'), apply, () => renderSidebar()); else apply();
  }

  function dossierDialog() {
    const info = S.project.info;
    const f = (k, type = 'text') => field(t(k), `<input type="${type}" data-info="${k}" value="${esc(info[k] || '')}">`);
    const desktop = !!(window.cableDuoDesktop && window.cableDuoDesktop.savePdf);
    openModal(t('dossier_title'), `<p class="note">${esc(t('dossier_intro'))}</p>
      <div class="inputs">${f('client')}${f('address')}${f('company')}${f('author')}${f('reference')}${f('date', 'date')}
      <label class="fld wide"><span>${esc(t('remarks'))}</span><textarea data-info="remarks" rows="3">${esc(info.remarks || '')}</textarea></label>
      <div class="fld"><span>${esc(t('logo'))}</span><div class="pair"><input type="file" id="logoFile" accept="image/png,image/jpeg,image/webp">${info.logo ? `<img src="${info.logo}" alt="" class="logoprev"><button class="btn small ghost" id="logoDel">${esc(t('logo_remove'))}</button>` : ''}</div></div></div>
      <div class="row2 wrapbtn">${desktop ? `<button class="btn copper" id="dPdf">${esc(t('exp_pdf'))}</button>` : ''}<button class="btn" id="dHtml">${esc(t('exp_html'))}</button><button class="btn ghost" id="dPrint">${esc(t('exp_print'))}</button></div>
      ${desktop ? '' : `<p class="note">${esc(t('pdf_desktop_only'))}</p>`}`);
    $('#modalBody').querySelectorAll('[data-info]').forEach((el) => { el.oninput = () => { info[el.dataset.info] = el.value; persist(); }; });
    $('#logoFile').onchange = (e) => {
      const file = e.target.files[0]; if (!file) return;
      const rd = new FileReader();
      rd.onload = () => {
        const img = new Image();
        img.onload = () => {
          const sc = Math.min(1, 360 / img.width, 160 / img.height);
          const cv = document.createElement('canvas'); cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          info.logo = cv.toDataURL('image/png'); persist(); dossierDialog();
        };
        img.src = rd.result;
      };
      rd.readAsDataURL(file);
    };
    if ($('#logoDel')) $('#logoDel').onclick = () => { info.logo = ''; persist(); dossierDialog(); };
    const name = () => safeName((t('d_file') + ' ' + S.project.name));
    if ($('#dPdf')) $('#dPdf').onclick = () => { window.cableDuoDesktop.savePdf(name() + '.pdf', buildDossier()).then((ok) => { if (ok) toast(t('saved')); }); };
    $('#dHtml').onclick = () => saveText(name() + '.html', buildDossier(), 'text/html');
    $('#dPrint').onclick = () => {
      const fr = document.createElement('iframe');
      fr.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
      document.body.appendChild(fr);
      fr.srcdoc = buildDossier();
      fr.onload = () => { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) { toast(t('pdf_desktop_only')); } setTimeout(() => fr.remove(), 60000); };
    };
  }

  // ---------- Dossier client ----------
  function buildDossier() {
    const p = S.project; const info = p.info; const sgl = single(); const g = sgl ? null : calcGeneral(); const gc = sgl ? p.circuits[0] : p.general; const B = g ? g.boucherot : null;
    const pri = S.ui.wire; const acc = S.ui.acc;
    const dateTxt = info.date ? new Date(info.date + 'T12:00:00').toLocaleDateString(loc(), { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const lim = E.DU_LIMITS[gc.network || 'public'];
    const secs = sgl ? [t('d_s1'), t('d_s2'), t('d_s5'), t('d_s6'), t('d_s7'), t('d_s8')] : [t('d_s1'), t('d_s2'), t('d_s3'), t('d_s4'), t('d_s5'), t('d_s6'), t('d_s7'), t('d_s8')];
    const num = (k) => secs.indexOf(t(k)) + 1;
    const note = (c, r, rep) => {
      if (!r.ok && !r.steps.ib) return `<p class="err">⚠ ${esc(t(r.errors[0] || 'err_ib'))}</p>`;
      const isG = !sgl && c === gc;
      let h = `<table class="kv"><tr><td>${esc(t('supply'))}</td><td>${esc(t('sup_' + c.supply))} — ${fmt(+c.U, 0)} V${c.supply === 'mono' && !isG && !sgl ? ' (' + c.phase + ')' : ''}</td></tr>
        <tr><td>${esc(t('col_pose'))}</td><td>${esc(poseText(c))} (${esc(t('letter_res'))} ${r.steps.letter || '–'})</td></tr>
        <tr><td>${esc(t('col_cable'))}</td><td>${esc(t('ame_' + c.ame))}, ${esc(t('isol_' + c.isol))} ; ${esc(t('ncirc'))} : ${c.nCircuits} ; θ = ${fmt(+c.temp, 0)} °C ; L = ${fmt(+c.L, 0)} m</td></tr></table>`;
      if (!isG && r.steps.ib) h += `<h4>1. ${esc(t('s1'))}</h4>` + fIB(c, r);
      if (isG) h += `<h4>1. ${esc(t('b_res_I'))}</h4><div class="formula">IB = <b>${fmt(B.IB, 1)} A</b> (${esc(t('d_s3'))})</div>`;
      if (r.steps.prot) h += `<h4>2. ${esc(t('s2'))}</h4>` + fIn(c, r);
      if (r.steps.k) h += `<h4>3. ${esc(t('s5'))}</h4><p>K1 = ${fk(r.steps.k.k1)} (${esc(t(r.steps.k.k1Row))}) ; K2 = ${fk(r.steps.k.k2)} (${esc(t(r.steps.k.k2Row))}, ${c.nCircuits}) ; K3 = ${fk(r.steps.k.k3)} (${esc(t('isol_' + c.isol))}, ${r.steps.k.k3Temp} °C)</p>` + fK(c, r);
      if (r.steps.ipz) h += `<h4>4. ${esc(t('s6'))}</h4>` + fIpz(r) + (r.steps.thermal ? fTh(c, r) : `<p class="err">⚠ ${esc(t('err_section'))}</p>`);
      if (r.steps.du) h += `<h4>5. ${esc(t('s7'))}</h4>` + fDU(c, r);
      if (r.ok) h += `<h4>6. ${esc(t('s8'))}</h4>` + fFinal(c, r);
      else h += `<p class="err">⚠ ${esc(t(r.errors[0]))}</p>`;
      return h;
    };
    // liste du matériel
    const rows = (sgl ? [] : [{ c: gc, r: g, rep: 'W0' }]).concat(p.circuits.map((c, i) => ({ c, r: calc(c), rep: 'W' + (i + 1) })));
    const cables = {}; const prots = {};
    rows.forEach(({ c, r, rep }) => {
      if (!r.ok) return;
      const k = cableName(c, r);
      const nSingle = r.cable.single ? r.cable.n : 1;
      cables[k] = cables[k] || { len: 0, reps: [], single: nSingle };
      cables[k].len += +c.L || 0; cables[k].reps.push(rep);
      const pk = dev(c) + ' ' + E.poles(c) + ' ' + fmt(r.steps.prot.In, 1) + ' A';
      prots[pk] = prots[pk] || { n: 0, reps: [] }; prots[pk].n++; prots[pk].reps.push(rep.replace('W', 'Q'));
    });
    const sum = summaryRows(false);
    const css = `@page{size:A4;margin:16mm 14mm}*{box-sizing:border-box}body{font:11pt/1.45 "Segoe UI",Roboto,Arial,sans-serif;color:#1d2733;margin:0}
      h1{font-size:24pt;color:${pri};margin:0 0 6px}h2{font-size:15pt;color:${pri};border-bottom:3px solid ${acc};padding-bottom:4px;margin:26px 0 10px;break-after:avoid}h3{font-size:12.5pt;color:${pri};margin:18px 0 6px;break-after:avoid}h4{font-size:11pt;margin:12px 0 4px;color:#33475c;break-after:avoid}
      .cover{height:250mm;display:flex;flex-direction:column;justify-content:space-between;break-after:page}.band{background:${pri};color:#fff;padding:22px 26px;border-radius:10px}.band h1{color:#fff}.band p{margin:4px 0;opacity:.9}
      .accent{height:8px;background:${acc};border-radius:4px;margin:10px 0}.meta td{padding:4px 10px 4px 0;vertical-align:top}.meta td:first-child{color:#5b6b7c;width:42mm}
      .logo{max-height:28mm;max-width:70mm}.toc li{margin:3px 0}table{border-collapse:collapse;width:100%;font-size:9.5pt;margin:6px 0}th,td{border:1px solid #c9d3de;padding:3px 6px;text-align:center}th{background:#e8eef4}td.txt{text-align:left}
      table.kv td{text-align:left}table.kv td:first-child{width:34mm;color:#5b6b7c;background:#f6f8fa}.formula{background:#f3f7fb;border-left:4px solid ${pri};padding:6px 10px;margin:6px 0;font-family:Cambria,"Cambria Math",Georgia,serif;break-inside:avoid}.formula div+div{margin-top:3px}
      .note{color:#5b6b7c;font-size:9.5pt}.pill{background:${acc};color:#fff;border-radius:8px;padding:0 5px}.big{color:${acc}}.result{border:2px solid ${acc};border-radius:8px;padding:6px 12px;display:flex;gap:14px;align-items:center;break-inside:avoid}.bigres{font-size:20pt;font-weight:800;color:${acc}}
      .order{margin:6px 0}.order b{background:${pri};color:#fff;border-radius:6px;padding:2px 10px}.okrow td{color:#1b7f3b}.nokrow td{color:#b42318}.err{color:#b42318;font-weight:600}.selrow td{background:#fffbe0}.selcell{background:#b7e4c7!important;font-weight:700}.tot td{background:#f2f5f8}
      .circuit{break-before:page}.schema{text-align:center;break-inside:avoid}.schema svg{max-width:100%;height:auto}.sign{margin-top:30px;display:flex;gap:30px}.sign div{flex:1;border-top:1px solid #999;padding-top:6px;color:#5b6b7c}
      footer{margin-top:30px;color:#8a97a5;font-size:8.5pt;text-align:center}`;
    let h = `<!DOCTYPE html><html lang="${S.lang}"><head><meta charset="utf-8"><title>${esc(t('d_title'))} — ${esc(p.name)}</title><style>${css}</style></head><body>`;
    h += `<section class="cover"><div>${info.logo ? `<img class="logo" src="${info.logo}" alt="">` : ''}<div class="accent"></div></div>
      <div class="band"><p>${esc(t('d_title'))}</p><h1>${esc(p.name)}</h1>${info.address ? `<p>${esc(info.address)}</p>` : ''}</div>
      <table class="meta"><tr><td>${esc(t('client'))}</td><td><b>${esc(info.client)}</b></td></tr><tr><td>${esc(t('address'))}</td><td>${esc(info.address)}</td></tr><tr><td>${esc(t('company'))}</td><td>${esc(info.company)}</td></tr><tr><td>${esc(t('author'))}</td><td>${esc(info.author)}</td></tr><tr><td>${esc(t('reference'))}</td><td>${esc(info.reference)}</td></tr><tr><td>${esc(t('date'))}</td><td>${esc(dateTxt)}</td></tr></table>
      <div><h3>${esc(t('d_toc'))}</h3><ol class="toc">${secs.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p class="note">${esc(t('d_generated'))} v${VERSION}</p></div></section>`;
    // 1
    h += `<h2>1. ${esc(t('d_s1'))}</h2><ul><li>${esc(t('d_std'))}</li><li>${esc(t('d_rule'))}</li>
      <li>${esc(t('d_supply'))} : ${esc(t('sup_' + gc.supply))}, ${fmt(+gc.U, 0)} V — ${esc(t('net_' + gc.network))}</li>
      <li>${esc(t('d_du'))} : ${esc(t('us_eclairage'))} ${lim.eclairage} % ; ${esc(t('us_autres'))} ${lim.autres} %</li>
      <li>${esc(t('du_rho'))} ; ${esc(t('du_lambda'))}</li><li>${esc(t('d_count'))} : ${p.circuits.length}</li></ul>`;
    if (info.remarks) h += `<h3>${esc(t('remarks'))}</h3><p>${esc(info.remarks).replace(/\n/g, '<br>')}</p>`;
    // 2
    h += `<h2>2. ${esc(t('d_s2'))}</h2><div class="schema">${schemaSvg(true, false)}</div>`;
    if (!sgl) {
      h += `<h2>3. ${esc(t('d_s3'))}</h2>` + (B ? boucherotHtml(B, false) : '');
      h += `<h2>4. ${esc(t('d_s4'))} (Q0 / W0)</h2>` + (gc.statement ? `<p>${esc(gc.statement)}</p>` : '') + note(gc, g, 'W0');
    }
    const n5 = num('d_s5');
    h += `<h2>${n5}. ${esc(t('d_s5'))}</h2>`;
    p.circuits.forEach((c, i) => { const r = calc(c); h += `<div class="${i ? 'circuit' : ''}"><h3>${n5}.${i + 1} Q${i + 1} / W${i + 1} — ${esc(c.name)}</h3>${c.statement ? `<p>${esc(c.statement)}</p>` : ''}${note(c, r, 'W' + (i + 1))}</div>`; });
    h += `<h2 style="break-before:page">${num('d_s6')}. ${esc(t('d_s6'))}</h2><table><thead><tr><th>${esc(t('d_rep'))}</th><th>${esc(t('sum_circuit'))}</th><th>IB</th><th>${esc(t('d_prot'))}</th><th>${esc(t('sum_s'))}</th><th>L</th><th>${esc(t('sum_du'))}</th><th>${esc(t('d_desig'))}</th></tr></thead><tbody>
      ${sum.map((x) => `<tr><td>${esc(x.rep)}</td><td class="txt">${esc(x.name)}</td><td>${x.ib}</td><td>${esc(x.prot)}</td><td><b>${x.s}</b></td><td>${x.L}</td><td>${x.du}</td><td>${esc(x.cable)}</td></tr>`).join('')}</tbody></table>`;
    // 7
    h += `<h2>${num('d_s7')}. ${esc(t('d_s7'))}</h2><h3>${esc(t('d_cables'))}</h3><table><thead><tr><th>${esc(t('d_desig'))}</th><th>${esc(t('d_rep'))}</th><th>${esc(t('d_total_len'))}</th></tr></thead><tbody>
      ${Object.keys(cables).map((k) => `<tr><td class="txt"><b>${esc(k)}</b></td><td>${cables[k].reps.join(', ')}</td><td>${fmt(cables[k].len, 0)} m${cables[k].single > 1 ? ' (× ' + cables[k].single + ')' : ''}</td></tr>`).join('')}</tbody></table><p class="note">${esc(t('d_note_margin'))}</p>
      <h3>${esc(t('d_protections'))}</h3><table><thead><tr><th>${esc(t('d_prot'))}</th><th>${esc(t('d_rep'))}</th><th>${esc(t('d_qty'))}</th></tr></thead><tbody>
      ${Object.keys(prots).map((k) => `<tr><td class="txt"><b>${esc(k)}</b></td><td>${prots[k].reps.join(', ')}</td><td>${prots[k].n}</td></tr>`).join('')}</tbody></table>`;
    // 8
    h += `<h2>${num('d_s8')}. ${esc(t('d_s8'))}</h2><p>${esc(t('not_checked'))}</p><p class="note">${esc(t('du_note'))}</p>
      <div class="sign"><div>${esc(t('author'))} : ${esc(info.author)}</div><div>${esc(t('client'))} : ${esc(info.client)}</div></div>
      <footer>${esc(t('d_generated'))} v${VERSION} — ${esc(t('credit'))}</footer></body></html>`;
    return h;
  }

  function checkUpdate() {
    if (!window.fetch) return;
    fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => (r.ok ? r.json() : null)).then((d) => {
        if (!d || !d.tag_name) return;
        const v = d.tag_name.replace(/^v/i, '');
        const a = v.split('.').map(Number); const b = VERSION.split('.').map(Number);
        let newer = false;
        for (let i = 0; i < 3; i++) { if ((a[i] || 0) > (b[i] || 0)) { newer = true; break; } if ((a[i] || 0) < (b[i] || 0)) break; }
        if (newer && /^https:\/\//.test(d.html_url || '')) {
          const el = $('#update');
          el.innerHTML = `${esc(t('update_available'))} <b>v${esc(v)}</b> <a href="${esc(d.html_url)}" target="_blank" rel="noopener">${esc(t('update_dl'))}</a>`;
          el.classList.add('show');
        }
      }).catch(() => { /* hors ligne */ });
  }

  function init() {
    // libellés des réglages repris de LUX DUO
    if (window.I18N_SETTINGS) Object.keys(window.I18N_SETTINGS).forEach((l) => { I18N[l] = Object.assign(I18N[l] || {}, window.I18N_SETTINGS[l]); });
    const restored = restore();
    // langue demandée par le site (?lang=xx), sinon celle du navigateur au premier lancement
    let q = null; try { q = new URLSearchParams(location.search).get('lang'); } catch (e) { /* ignore */ }
    if (q && I18N[q]) S.lang = q;
    else if (!restored) { const n = (navigator.languages || [navigator.language || 'fr']).map((x) => String(x).slice(0, 2).toLowerCase()).find((x) => I18N[x]); if (n) S.lang = n; }
    if (!restored) S.project = migrate(exampleProject());
    $('#main').addEventListener('change', (e) => {
      const el = e.target;
      if (el.dataset.f) setField(el.dataset.f, el.dataset.type, el);
      if (el.dataset.cf) { const c = S.project.circuits[+el.dataset.ci]; if (c) { c[el.dataset.cf] = el.dataset.cf === 'ku' ? (parseFloat(el.value) || 1) : el.value; persist(); updateResults(); } }
      if (el.dataset.ans) { cur().student.answers[el.dataset.ans] = el.value; delete cur().student.checked[el.dataset.ans]; persist(); }
    });
    $('#main').addEventListener('input', (e) => {
      const el = e.target;
      if (el.dataset.f && el.dataset.type === 'num' && !FULL.includes(el.dataset.f)) { const v = el.value === '' ? '' : parseFloat(el.value); if (el.value === '' || !isNaN(v)) { cur()[el.dataset.f] = v; persist(); updateResults(); } }
      if (el.dataset.f === 'nCircuits') { const c = cur(); const n = +el.value || 1; if (n > 9 && !c.over9) { c.over9 = true; persist(); updateResults(); } if (n <= 9 && c.over9) { c.over9 = false; persist(); updateResults(); } }
      if (el.dataset.f === 'name') { cur().name = el.value; persist(); renderSidebarLight(); const h = $('.card.statement h2'); if (h) h.lastChild.textContent = el.value; }
      if (el.dataset.f === 'statement') { cur().statement = el.value; persist(); }
      if (el.dataset.ans) { cur().student.answers[el.dataset.ans] = el.value; persist(); }
    });
    $('#main').addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (act) { onClickAct(act); return; }
      const ch = e.target.closest('[data-check]');
      if (ch) { checkStep(ch.dataset.check); return; }
      const rv = e.target.closest('[data-reveal]');
      if (rv) { const st = cur().student; st.revealed[rv.dataset.reveal] = !st.revealed[rv.dataset.reveal]; persist(); updateResults(); return; }
      const del = e.target.closest('[data-delrec]');
      if (del) { const i = +del.dataset.delrec; ask(t('confirm_del') + ' (' + S.project.circuits[i].name + ')', () => { S.project.circuits.splice(i, 1); renderAll(); }); return; }
      if (e.target.closest('[data-addrec]')) { openPicker(); return; }
      const pk = e.target.closest('[data-pick]');
      if (pk && !e.target.closest('select,input')) { S.project.cur = +pk.dataset.pick; renderAll(); window.scrollTo(0, 0); }
    });
    $('#side').addEventListener('click', (e) => {
      const pk = e.target.closest('[data-pick]');
      if (pk) { S.project.cur = +pk.dataset.pick; renderAll(); window.scrollTo(0, 0); return; }
      if (e.target.id === 'addC') { openPicker(); return; }
      if (e.target.id === 'dupC' && S.project.cur >= 0) { const c = JSON.parse(JSON.stringify(cur())); c.id = 'c' + Date.now(); c.name += ' (2)'; S.project.circuits.splice(S.project.cur + 1, 0, c); S.project.cur++; renderAll(); }
      if (e.target.id === 'delC' && S.project.cur >= 0) { ask(t('confirm_del'), () => { S.project.circuits.splice(S.project.cur, 1); S.project.cur = -2; renderAll(); }); }
    });
    $('#side').addEventListener('change', (e) => { if (e.target.id === 'projKind') setKind(e.target.value); });
    $('#side').addEventListener('input', (e) => { if (e.target.id === 'projName') { S.project.name = e.target.value; persist(); } });
    $('#btnNew').onclick = () => ask(t('confirm_new'), newProjectDialog);
    $('#btnExample').onclick = () => ask(t('confirm_new'), () => { S.project = migrate(exampleProject()); renderAll(); });
    $('#btnSave').onclick = saveProject;
    $('#btnOpen').onclick = () => $('#file').click();
    $('#file').onchange = (e) => { if (e.target.files[0]) openProject(e.target.files[0]); e.target.value = ''; };
    $('#btnPrint').onclick = () => { try { window.print(); } catch (e) { /* bloqué */ } };
    $('#btnHelp').onclick = help;
    $('#btnSettings').onclick = settingsDialog;
    $('#btnDossier').onclick = dossierDialog;
    $('#modalClose').onclick = closeModal;
    $('#modal').onclick = (e) => { if (e.target.id === 'modal') closeModal(); };
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); $('#ask').classList.remove('open'); } });
    $('#modeCalc').onclick = () => { S.mode = 'calc'; renderAll(); };
    $('#modeStudent').onclick = () => { S.mode = 'student'; renderAll(); };
    $('#lang').onchange = (e) => { S.lang = e.target.value; renderAll(); };
    renderAll();
    setTimeout(checkUpdate, 1500);
    try { if (window.claude && window.claude.use) window.claude.use('downloads').then((d) => { artifactDownloads = d; }).catch(() => {}); } catch (e) { /* hors claude.ai */ }
    window.__cableduo = { S, buildDossier, schemaSvg, calc, calcGeneral };
  }
  document.addEventListener('DOMContentLoaded', init);
})();
