// Vérifie que chaque langue contient toutes les clés utilisées
const fs = require('fs'); const path = require('path');
const app = fs.readFileSync(path.join(__dirname, '../src/app.js'), 'utf8');
global.window = {};
['fr', 'en', 'es', 'pt', 'it', 'de', 'el', 'zh', 'ru', 'ar', 'sq', 'uk', 'settings'].forEach((l) => { const f = path.join(__dirname, '../src/lang', l + '.js'); if (fs.existsSync(f)) eval(fs.readFileSync(f, 'utf8')); });
if (window.I18N_SETTINGS) Object.keys(window.I18N_SETTINGS).forEach((l) => { window.I18N[l] = Object.assign(window.I18N[l] || {}, window.I18N_SETTINGS[l]); });
const used = new Set();
for (const m of app.matchAll(/\bt\('([a-zA-Z0-9_]+)'\)/g)) used.add(m[1]);
// clés dynamiques
['sup_mono','sup_tri','sup_triN','sup_dc','load_resistif','load_moteur','load_eclairage','load_autre','prot_disj','prot_fus','prot_reg','ame_Cu','ame_Al','isol_PVC','isol_PR','isol_ELAST','us_eclairage','us_autres','net_public','net_prive','basis_IB','basis_In','client','address','company','author','reference','date','u_r2v','u_ar2v','u_h07v','u_h07rnf','u_frn05','warn_noN','warn_tri_on_mono','err_ib','err_letter','err_k3','err_section','err_du','your_P','your_Q','your_S','your_I','your_ib','your_in','your_letter','your_k1','your_k2','your_k3','your_k','your_ipz','your_s','your_du','your_dut','your_sf','el_cond_multi','el_multi','el_mono','ex_project','ex_client','notice_online','ex_general_st','ex_four24_st','ex_petrin_st','ex_moteur_st','ex_fourmono_st','rt_motor3','rt_motor1','rt_heat3','rt_heat1','rt_light','rt_socket','rt_other','th_auto','th_clair','th_sombre','th_ardoise','th_nuit','th_sable','th_foret','th_contraste','o_ts_s','o_ts_m','o_ts_l','o_r0','o_r1','o_r2','o_p_white','o_p_cream','o_p_blue']
  .forEach((k) => used.add(k));
require('../src/engine.js');
const E = require('../src/engine.js');
E.LETTER_ROWS.forEach((r) => used.add(r.id)); E.K1_ROWS.forEach((r) => used.add(r.id)); E.K2_ROWS.forEach((r) => used.add(r.id));
let bad = 0;
const want = ['fr', 'en', 'es', 'pt', 'it', 'de', 'el', 'zh', 'ru', 'ar', 'sq', 'uk'];
want.forEach((l) => { if (!window.I18N[l]) { console.log(l, 'ABSENT'); bad++; } });
for (const l of Object.keys(window.I18N)) {
  const miss = [...used].filter((k) => window.I18N[l][k] == null);
  console.log(l, Object.keys(window.I18N[l]).length, 'clés', miss.length ? 'MANQUE: ' + miss.join(', ') : 'complet');
  if (miss.length) bad++;
}
process.exit(bad ? 1 : 0);
