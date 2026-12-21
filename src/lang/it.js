/* CÂBLE DUO — testi dell'interfaccia: italiano */
window.I18N = window.I18N || {};
window.I18N.it = {
  subtitle: "Dimensionamento dei cavi e verifica della caduta di tensione",
  btn_new: "Nuovo", btn_open: "Apri", btn_save: "Salva", btn_print: "Stampa", btn_dossier: "Relazione cliente", btn_colors: "Colori",
  btn_examples: "Esempio: pizzeria", btn_help: "Manuale", cancel: "Annulla",
  mode_calc: "Modalità calcolo", mode_student: "Modalità studente",
  mode_calc_tip: "Tutti i risultati sono visibili (correzione)", mode_student_tip: "Lo studente inserisce le risposte e le verifica",
  project_name: "Nome del progetto", my_project: "Il mio progetto", circuits: "Circuiti (partenze)",
  general: "Alimentazione generale", general_sub: "Bilancio di potenza e cavo di arrivo",
  add_circuit: "+ Nuovo circuito", dup: "Duplica", del: "Elimina", confirm_del: "Eliminare questo circuito?",
  confirm_new: "Sostituire il progetto attuale? Se non è salvato, andrà perso.", new_circuit: "Nuovo circuito",
  summary: "Riepilogo del progetto", sum_circuit: "Circuito", sum_s: "Sezione", sum_du: "ΔU totale", sum_cable: "Cavo",
  statement: "Testo dell'esercizio (libero, per gli studenti)", statement_ph: "Es.: il forno è alimentato dal quadro generale con un cavo su passerella forata…",
  auto_statement: "Dati dell'esercizio",

  s1: "L'utilizzatore e la sua corrente d'impiego IB", s2: "La protezione del circuito", s3: "Il cavo (scelta commerciale)",
  s4: "Il modo di posa: lettera di selezione", s5: "I fattori di correzione K1, K2, K3", s6: "La corrente I'z e la sezione (riscaldamento)",
  s7: "La verifica della caduta di tensione", s8: "Il risultato: sezione scelta e cavo da ordinare",
  sB: "Bilancio di potenza: metodo di Boucherot", schema: "Schema unifilare dell'impianto",

  name: "Nome del circuito", supply: "Alimentazione",
  sup_mono: "Monofase (fase + neutro)", sup_tri: "Trifase senza neutro (3 fasi)", sup_triN: "Trifase con neutro (3 fasi + N)", sup_dc: "Corrente continua",
  voltage: "Tensione U (V)", voltage_tip_mono: "tensione di fase, di solito 230 V", voltage_tip_tri: "tensione concatenata, di solito 400 V",
  phase: "Fase di collegamento",
  load: "Tipo di utilizzatore", load_resistif: "Resistivo (forno, riscaldamento)", load_moteur: "Motore", load_eclairage: "Illuminazione", load_autre: "Altro uso",
  pmode: "Dato noto", pm_P: "Potenza P", pm_S: "Potenza apparente S (kVA)", pm_IB: "Corrente di targa",
  power: "Potenza", unit_ch: "CV = 736 W", useful: "Potenza utile (all'albero del motore): tenere conto del rendimento",
  eta: "Rendimento η (%)", cosphi: "Fattore di potenza cos φ", ib_value: "Corrente (A)",

  prot: "Dispositivo di protezione", prot_disj: "Interruttore automatico (calibro normalizzato)", prot_fus: "Fusibile gG", prot_reg: "Interruttore regolabile / salvamotore (regolazione Ir)",
  dev_disj: "Interruttore automatico", dev_fus: "Fusibile gG", dev_reg: "Interruttore regolabile",
  ir: "Regolazione Ir (A)", ir_tip: "vuoto = regolato su IB", rule: "Regola: IB ≤ In ≤ Iz",
  k3fus_note: "Con un fusibile gG, In si moltiplica per k3 (1,31 se In < 16 A; 1,10 se In ≥ 16 A).", ratings: "Calibri normalizzati",

  cable_word: "Cavo", cable_table: "Tabella di scelta dei cavi commerciali", col_cable: "Cavo", col_ame: "Conduttore", col_isol: "Isolante", col_type: "Costituzione", col_usage: "Impiego", col_sections: "Sezioni",
  generic: "Cavo non specificato (scelgo conduttore e isolante)",
  ame: "Conduttore", ame_Cu: "Rame", ame_Al: "Alluminio", isol: "Isolante", isol_PVC: "PVC (cloruro di polivinile)", isol_PR: "XLPE (polietilene reticolato) / EPR", isol_PR_short: "XLPE", isol_ELAST: "Elastomero (gomma)",
  pe: "Conduttore di protezione PE nel cavo (giallo-verde)",
  loaded: "Conduttori attivi", loaded_note: "Monofase e continua: 2 conduttori attivi. Trifase: 3 (il neutro non si conta).",
  t_multi: "multipolare", t_both: "multipolare o unipolare", t_mono_conduit: "conduttori isolati (in tubo)",
  u_r2v: "Il più comune negli impianti fissi: a vista, passerella, tubo, interrato in tubo",
  u_ar2v: "Grandi sezioni (alimentazioni, montanti): più economico e leggero del rame",
  u_h07v: "Conduttori di cablaggio in tubo o canalina (U = rigido fino a 6 mm², R = cordato da 10 mm²)",
  u_h07rnf: "Cavo flessibile per apparecchi mobili, cantieri, collegamento di macchine",
  u_frn05: "Piccole sezioni in impianti fissi (impianti datati, terziario)",

  letter_table: "Tabella della lettera di selezione", col_elem: "Tipo di conduttori", col_pose: "Modo di posa", col_letter: "Lettera",
  el_cond_multi: "Conduttori isolati e cavi multipolari", el_multi: "Cavi multipolari", el_mono: "Cavi unipolari",
  b_conduit: "in tubo, profilato o canalina, a vista o incassato", b_vide: "in cavità della struttura, controsoffitto", b_caniveau: "in cunicolo, modanature, battiscopa, stipiti",
  c_apparent: "a vista su parete o soffitto", c_chemin_np: "su passerella o mensole non forate",
  e_echelle: "su scale portacavi, mensole, passerella forata", e_espace: "fissati a vista, distanziati dalla parete", e_suspendu: "cavi sospesi",
  f_echelle: "su scale portacavi, mensole, passerella forata", f_espace: "fissati a vista, distanziati dalla parete", f_suspendu: "cavi sospesi",
  click_row: "Cliccate sulla riga che corrisponde alla posa.", letter_res: "Lettera di selezione",

  k1_title: "Fattore K1 (modo di posa)", col_case: "Caso di installazione",
  k1_isol_direct: "cavi incassati direttamente in materiali termicamente isolanti",
  k1_isol_conduit: "tubi incassati in materiali termicamente isolanti", k1_multi: "cavi multipolari",
  k1_vide: "cavità della struttura e cunicoli", k1_plafond: "posa sotto soffitto", k1_autres: "altri casi",
  k2_title: "Fattore K2 (raggruppamento di circuiti a contatto)", col_disp: "Disposizione dei cavi a contatto", k2_ncirc: "Numero di circuiti o di cavi multipolari",
  k2_noyes: "incassati o annegati nelle pareti", k2_c_mur: "strato singolo su pareti, pavimenti o mensole non forate", k2_c_plafond: "strato singolo a soffitto",
  k2_ef_tablette: "strato singolo su passerelle orizzontali forate o verticali", k2_ef_echelle: "strato singolo su scale portacavi, mensole, ecc.",
  ncirc: "Numero di circuiti a contatto (compreso questo)", layers: "Numero di strati", layers_note: "Più strati: × 0,80 (2 strati), × 0,73 (3), × 0,70 (4 o 5).",
  k2_no_more: "Oltre 9 cavi: nessuna riduzione aggiuntiva.",
  k3_title: "Fattore K3 (temperatura ambiente)", temp: "Temperatura ambiente θ (°C)", col_temp: "θ ambiente (°C)",
  k3_note: "Temperatura non presente in tabella: si prende il valore immediatamente superiore.",
  neutral: "Neutro caricato (armoniche di 3° ordine): Kn = 0,84",

  ipz_formula: "Portata fittizia", iz_table: "Tabella delle portate Iz (A)", iz_isol_head: "isolante e numero di conduttori attivi (3 o 2)",
  iz_pvc: "gomma o PVC", iz_pr: "butile, XLPE o EPR", iz_section: "sezione", iz_cu: "rame (mm²)", iz_al: "alluminio (mm²)", iz_letter: "lettera di selezione",
  th_res: "Sezione provvisoria (riscaldamento)", iz_read: "Iz letta in tabella", colkey: "Colonna",

  L: "Lunghezza del cavo L (m)", upstream: "Caduta di tensione a monte (%)", network: "Alimentazione dell'impianto",
  duUpMode: "Origine della caduta di tensione a monte", dup_general: "Dal cavo di alimentazione generale", dup_manual: "Valore inserito", dup_general_val: "ΔU al quadro generale (fine del cavo generale)",
  net_public: "Rete pubblica in bassa tensione (3 % / 5 %)", net_prive: "Cabina MT/BT privata (6 % / 8 %)",
  usage: "Uso del circuito", us_eclairage: "Illuminazione", us_autres: "Altri usi (forza motrice, riscaldamento…)",
  basis: "Corrente usata per il calcolo", basis_IB: "IB (corrente d'impiego)", basis_In: "In (calibro, più sicuro)",
  limit: "ΔU massima ammessa", limit_custom: "Altro limite (%)", limit_custom_ph: "vuoto = secondo la norma",
  du_formula: "Formula", du_b: "b = 1 in trifase, b = 2 in monofase e in continua",
  du_rho: "ρ = 0,0225 Ω·mm²/m (rame); 0,036 Ω·mm²/m (alluminio)", du_lambda: "λ = 0,08 mΩ/m (reattanza lineica, trascurata in continua)",
  du_tries: "Prove di sezione", du_total_eq: "ΔU totale = ΔU a monte + ΔU cavo", col_s: "Sezione (mm²)", col_ducable: "ΔU cavo", col_dutotal: "ΔU totale", col_verdict: "Esito",
  ok: "conforme", nok: "non conforme",
  start: "Verificare anche la caduta di tensione all'avviamento del motore", id_ratio: "Ia / In", cos_start: "cos φ all'avviamento", start_limit: "Limite all'avviamento (%)",
  start_res: "All'avviamento", start_note: "Valore indicativo: anche la caduta a monte aumenta all'avviamento.",
  du_note: "Valori calcolati con la formula: le tabelle della guida possono differire di qualche decimo di %.",

  final_s: "Sezione scelta", reason_thermal: "imposta dal riscaldamento (I'z)", reason_du: "imposta dalla caduta di tensione", reason_start: "imposta dall'avviamento del motore",
  check_iz: "Verifica", to_order: "Cavo da ordinare", pe_note: "Conduttore PE: stessa sezione delle fasi fino a 16 mm² in rame.",
  colours: "Colori: fasi marrone / nero / grigio, neutro blu, PE giallo-verde.",
  not_checked: "Non verificato da CÂBLE DUO: correnti di cortocircuito, lunghezza massima protetta, selettività (vedere Ecodial).",
  gen_drop_note: "La caduta di tensione al quadro generale (fine di questo cavo) viene riportata sulle partenze impostate su «Dal cavo di alimentazione generale».",

  b_intro: "Si sommano separatamente le potenze attive P e le potenze reattive Q (Q = P × tan φ) di tutti gli utilizzatori, poi si calcola la potenza apparente S = √(P² + Q²). Le potenze apparenti non si sommano mai direttamente.",
  col_rec: "Utilizzatore", col_type: "Tipo", col_phase: "Fase", col_P: "P (W)", col_Q: "Q = P × tan φ (var)", total: "Totale",
  ks: "Coefficiente di contemporaneità Ks", ku_note: "Ku = coefficiente di utilizzazione di ogni utilizzatore (1 = piena potenza); Ks = coefficiente di contemporaneità dell'insieme.",
  dc_excluded: "Circuiti in corrente continua non inclusi nel bilancio:",
  phase_title: "Corrente per fase (utilizzatori monofase distribuiti)", phase_note: "Si considera la corrente della fase più carica.",
  unbalanced: "Le fasi sono squilibrate: il cavo generale è dimensionato con la corrente della fase più carica. Conviene distribuire meglio gli utilizzatori monofase.",
  warn_noN: "Sono collegati utilizzatori monofase: l'alimentazione generale deve comprendere il neutro (3 fasi + N).",
  warn_tri_on_mono: "Un utilizzatore trifase non può essere alimentato da un'alimentazione generale monofase.",
  b_res_I: "Corrente totale da trasportare", no_circuits: "Aggiungete circuiti per fare il bilancio di potenza.",
  schema_net_public: "Rete pubblica BT", schema_net_prive: "Cabina MT/BT", busbar: "QGBT",

  answer: "La vostra risposta", check: "Verifica", reveal: "Mostra la correzione",
  student_hint: "Modalità studente: leggete i dati, cliccate nelle tabelle per «cerchiare» le vostre scelte e inserite le risposte.",
  your_letter: "Lettera", your_k1: "K1", your_k2: "K2", your_k3: "K3", your_k: "K", your_ib: "IB (A)", your_in: "In (A)", your_ipz: "I'z (A)", your_s: "Sezione (mm²)", your_du: "ΔU cavo (%)", your_dut: "ΔU totale (%)", your_sf: "Sezione finale (mm²)",
  your_P: "P totale (W)", your_Q: "Q totale (var)", your_S: "S (VA)", your_I: "IB (A)",

  err_ib: "Impossibile calcolare IB: verificate potenza e tensione.",
  err_letter: "Scegliete un modo di posa nella tabella della lettera di selezione.",
  err_k3: "Nessun valore di K3 per questa temperatura e questo isolante.",
  err_section: "Nessuna sezione della tabella va bene: corrente troppo alta per questo modo di posa (prevedere cavi in parallelo).",
  err_du: "Nessuna sezione rispetta la caduta di tensione: lunghezza troppo grande o limite troppo basso.",

  colors_title: "Colori dell'interfaccia", c_presets: "Temi pronti", c_primary: "Colore principale", c_accent: "Colore di accento", c_dark: "Tema scuro", c_reset: "Colori originali",
  pr_cuivre: "Blu e rame", pr_vert: "Verde energia", pr_rouge: "Grigio e rosso", pr_violet: "Viola", pr_anthracite: "Antracite e giallo", pr_ocean: "Oceano",

  dossier_title: "Relazione di progetto per il cliente", dossier_intro: "Queste informazioni compaiono sul frontespizio. La relazione contiene lo schema, il bilancio di potenza, tutte le note di calcolo, il riepilogo e la distinta dei materiali.",
  client: "Cliente", address: "Indirizzo del cantiere", company: "Impresa", author: "Redatto da", reference: "Riferimento", date: "Data", remarks: "Osservazioni",
  logo: "Logo dell'impresa", logo_remove: "Rimuovi", exp_pdf: "Esporta in PDF", exp_html: "Esporta in HTML", exp_print: "Stampa la relazione",
  pdf_desktop_only: "L'esportazione diretta in PDF è disponibile nella versione desktop. Qui, esportate in HTML, aprite il file e stampatelo in PDF.",
  d_file: "Relazione", d_title: "Relazione di dimensionamento delle condutture elettriche", d_toc: "Indice",
  d_s1: "Presentazione e ipotesi", d_s2: "Schema unifilare", d_s3: "Bilancio di potenza (metodo di Boucherot)", d_s4: "Cavo di alimentazione generale",
  d_s5: "Note di calcolo dei circuiti", d_s6: "Tabella riepilogativa", d_s7: "Distinta dei materiali", d_s8: "Limiti dello studio",
  d_std: "Norma di riferimento: norma francese NF C 15-100 (IEC 60364) — metodo della guida tecnica (lettera di selezione, fattori K1, K2, K3, portate Iz).",
  d_rule: "Protezione contro i sovraccarichi: IB ≤ In ≤ Iz (con k3 per i fusibili gG).", d_supply: "Alimentazione", d_du: "Caduta di tensione massima ammessa",
  d_count: "Numero di circuiti studiati", d_rep: "Rif.", d_prot: "Protezione", d_desig: "Designazione del cavo", d_cables: "Cavi", d_total_len: "Lunghezza totale",
  d_note_margin: "Lunghezze di calcolo: prevedere un margine per i collegamenti e gli sfridi.", d_protections: "Dispositivi di protezione", d_qty: "Quantità",
  d_generated: "Documento generato da CÂBLE DUO",

  help_title: "Manuale di CÂBLE DUO",
  update_available: "Nuova versione disponibile:", update_dl: "Scarica",
  saved: "File salvato", opened: "Progetto aperto", bad_file: "Questo file non è un progetto CÂBLE DUO.",
  print_sujet: "Scheda studente", print_corrige: "Correzione",
  credit: "Software didattico libero creato da Jacques Branas",
  ex_petrin: "Impastatrice (motore monofase)", ex_four24: "Forno per pizza trifase 24 kW", ex_moteur: "Motore 7,5 CV", ex_fourmono: "Forno monofase 4,5 kW",
  rt_motor3: "Motore trifase",
  rt_motor1: "Motore monofase",
  rt_heat3: "Riscaldamento / forno trifase",
  rt_heat1: "Riscaldamento / forno monofase",
  rt_light: "Illuminazione",
  rt_socket: "Prese di corrente",
  rt_other: "Altro utilizzatore",
  study_kind: "Tipo di studio",
  kind_install: "Impianto completo",
  kind_single: "Un solo utilizzatore",
  kind_install_tip: "Schema unifilare, alimentazione generale (bilancio di Boucherot) e più utilizzatori in derivazione",
  kind_single_tip: "Studio di un solo circuito, senza alimentazione generale a monte",
  view_schema: "Schema unifilare",
  schema_sub: "Punto di partenza dello studio",
  add_receiver: "+ Aggiungi un utilizzatore",
  schema_hint: "Aggiungete gli utilizzatori in derivazione con il pulsante +, poi cliccate su una partenza (o su Q0 / W0) per aprire il suo studio.",
  schema_hint_single: "Studio di un solo utilizzatore: cliccate sulla partenza per aprire il suo studio.",
  k2_extra: "Casi particolari del fattore K2 (da spuntare)",
  col_coef: "Coefficiente",
  k2_multi: "Cavi posati su più strati",
  k2_l2: "2 strati",
  k2_l3: "3 strati",
  k2_l45: "4 o 5 strati",
  k2_over9: "Più di 9 circuiti o cavi multipolari a contatto",
  k2_over9_note: "Oltre 9: nessuna riduzione aggiuntiva (si mantiene il valore della colonna 9), tranne per i cavi incassati o annegati (colonne 12, 16, 20).",
  layers_word: "strati",
  k2_col_more: "colonna 12, 16 o 20 della tabella",
  k2_col9: "si mantiene il valore della colonna 9",
  del_receiver: "Elimina questo utilizzatore",
  pick_title: "Aggiungi un utilizzatore in derivazione",
  pick_intro: "Scegliete il tipo di utilizzatore: viene aggiunto alla sbarra con valori tipici, che potrete modificare nel suo studio.",
  rec_added: "Utilizzatore aggiunto",
  set_wire: "Colore delle linee dello schema",
  new_title: "Nuovo progetto",
  confirm_single: "Uno studio di un solo utilizzatore conserva solo il circuito selezionato (o il primo). Continuare?",
  help_new: "<h3>Iniziare uno studio</h3><p>«Nuovo» propone due tipi di studio. <b>Impianto completo</b>: si parte dallo <b>schema unifilare</b>; il pulsante <b>+</b> aggiunge un utilizzatore in derivazione sulla sbarra (motore, riscaldamento, illuminazione, prese…) senza disegnare nulla. Un clic su una partenza apre il suo studio, un clic su Q0 / W0 apre l'alimentazione generale. <b>Un solo utilizzatore</b>: studio di un circuito isolato, senza alimentazione generale. Il tipo di studio si cambia anche nella barra di sinistra.</p><h3>Casi particolari di K2</h3><p>Sotto la tabella K2, spuntate «più strati» (× 0,80, 0,73 o 0,70) o «più di 9 cavi»: il calcolo ne tiene conto automaticamente e la formula dettaglia K2.</p><h3>Impostazioni</h3><p>Come in LUX DUO: lingua (12 lingue), tema, dimensione del testo, angoli, colori dei pulsanti e dello schema, sfondo, pannelli, barra superiore, carta e pulsanti in rilievo.</p>",
  ex_project: "Pizzeria — esercizio di dimensionamento dei cavi",
  ex_client: "Pizzeria (esercizio di classe)",
  ex_general_st: "Il quadro generale della pizzeria è alimentato a 3 fasi + neutro 400 V dal quadro contatori con un cavo U-1000 R2V su passerella forata (da solo), L = 30 m, θ = 30 °C.",
  ex_four24_st: "Forno per pizza trifase: 24 kW | 400 V | 50 Hz, collegamento 3N AC. Cavo XLPE su passerella forata con altri 4 cavi (5 in tutto), θ = 45 °C.",
  ex_petrin_st: "Motore monofase dell'impastatrice: targa 4 kW, 230 V, 22,41 A, cos φ = 0,97. Cavo PVC con 2 conduttori attivi, in tubo incassato nel muro, da solo, θ = 30 °C. Collegato alla fase L2.",
  ex_moteur_st: "Motore asincrono trifase 7,5 CV, η = 80 %, cos φ = 0,85, Ia = 7 × In. Cavo PVC su passerella forata, 5 cavi a contatto, θ = 40 °C, L = 70 m. Caduta di tensione a monte: 2,1 %.",
  ex_fourmono_st: "Forno monofase 4,5 kW collegato alla fase L1. Cavo XLPE incassato da solo (direttamente in un materiale isolante), θ = 40 °C, L = 85 m. Caduta di tensione a monte: 2,1 %.",
  notice_online: "Manuale completo illustrato (online, con versione PDF)",
  help_html: `
    <h3>Il metodo (norma francese NF C 15-100, IEC 60364)</h3>
    <ol>
      <li><b>Corrente d'impiego IB</b>: P = U·I·cos φ in monofase, P = √3·U·I·cos φ in trifase. Per un motore, la targa indica la potenza utile: P<sub>a</sub> = P<sub>u</sub> / η.</li>
      <li><b>Protezione</b>: calibro normalizzato In ≥ IB (o regolazione Ir). Regola: <b>IB ≤ In ≤ Iz</b>.</li>
      <li><b>Cavo</b>: conduttore (rame / alluminio), isolante (PVC / XLPE), conduttori attivi (2 in monofase, 3 in trifase).</li>
      <li><b>Lettera di selezione</b> (B, C, E, F) secondo il modo di posa.</li>
      <li><b>Fattori K1</b> (posa), <b>K2</b> (raggruppamento), <b>K3</b> (temperatura); K = K1 × K2 × K3.</li>
      <li><b>I'z = In / K</b> (× k3 per i fusibili gG), poi la prima sezione con Iz ≥ I'z.</li>
      <li><b>Caduta di tensione</b>: ΔU = b (ρ L / S cos φ + λ L sin φ) I, più la caduta a monte. Limiti: 3 % illuminazione, 5 % altri usi (rete pubblica); 6 % e 8 % (cabina privata).</li>
      <li><b>Cavo da ordinare</b>: per esempio U-1000 R2V 5G10 = 5 conduttori, di cui uno giallo-verde (G), da 10 mm².</li>
    </ol>
    <h3>L'alimentazione generale</h3>
    <p>Nella barra di sinistra, «Alimentazione generale» esegue il <b>bilancio di potenza con il metodo di Boucherot</b>: si sommano le potenze attive P e reattive Q di tutte le partenze (con Ku e Ks), poi S = √(P² + Q²) e I = S / (√3 U). Gli utilizzatori monofase sono distribuiti su L1, L2, L3: il cavo generale è dimensionato con la fase più carica. Lo schema unifilare si disegna da solo e la caduta di tensione alla fine del cavo generale può essere riportata su ogni partenza.</p>
    <h3>Le due modalità</h3>
    <p><b>Modalità calcolo</b>: tutti i risultati e le tabelle evidenziate sono visibili. <b>Modalità studente</b>: i dati sono bloccati; lo studente clicca nelle tabelle per «cerchiare» le scelte, inserisce le risposte, clicca su «Verifica» e può vedere la correzione passo dopo passo.</p>
    <h3>Relazione cliente e stampa</h3>
    <p>«Relazione cliente» produce una relazione completa: frontespizio con il vostro logo, ipotesi, schema, bilancio di potenza, note di calcolo, riepilogo e distinta dei materiali (PDF nella versione desktop, HTML ovunque). «Stampa» fornisce la correzione in modalità calcolo e una scheda di esercizio in modalità studente.</p>
    <h3>Colori e lingue</h3>
    <p>«Colori» propone temi, due colori a scelta e un tema scuro. Sette lingue: francese, inglese, spagnolo, portoghese, italiano, tedesco e greco.</p>
    <h3>Limiti</h3>
    <p>Tabelle della guida tecnica usata in classe. Non comprende la posa interrata (lettera D), né il calcolo dei cortocircuiti, della lunghezza massima protetta o della selettività: usare Ecodial (Schneider Electric).</p>`
};
