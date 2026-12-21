/* CÂBLE DUO — interface texts: English */
window.I18N = window.I18N || {};
window.I18N.en = {
  subtitle: "Cable sizing and voltage drop check",
  btn_new: "New", btn_open: "Open", btn_save: "Save", btn_print: "Print", btn_dossier: "Client report", btn_colors: "Colours",
  btn_examples: "Example: pizzeria", btn_help: "Manual", cancel: "Cancel",
  mode_calc: "Calculation mode", mode_student: "Student mode",
  mode_calc_tip: "All results are shown (answer key)", mode_student_tip: "Students enter their answers and check them",
  project_name: "Project name", my_project: "My project", circuits: "Circuits (outgoing feeders)",
  general: "Main supply", general_sub: "Power balance and incoming cable",
  add_circuit: "+ New circuit", dup: "Duplicate", del: "Delete", confirm_del: "Delete this circuit?",
  confirm_new: "Replace the current project? If it has not been saved, it will be lost.", new_circuit: "New circuit",
  summary: "Project summary", sum_circuit: "Circuit", sum_s: "Size", sum_du: "Total ΔU", sum_cable: "Cable",
  statement: "Statement (free text for students)", statement_ph: "E.g.: the oven is supplied from the main board by a cable on a perforated cable tray…",
  auto_statement: "Exercise data",

  s1: "The load and its design current IB", s2: "Circuit protection", s3: "The cable (commercial choice)",
  s4: "Installation method: selection letter", s5: "Correction factors K1, K2, K3", s6: "Current I'z and cross-section (heating)",
  s7: "Voltage drop check", s8: "Result: chosen size and cable to order",
  sB: "Power balance: Boucherot method", schema: "Single-line diagram of the installation",

  name: "Circuit name", supply: "Supply",
  sup_mono: "Single-phase (phase + neutral)", sup_tri: "Three-phase without neutral", sup_triN: "Three-phase with neutral (3 phases + N)", sup_dc: "Direct current",
  voltage: "Voltage U (V)", voltage_tip_mono: "phase-to-neutral, usually 230 V", voltage_tip_tri: "phase-to-phase, usually 400 V",
  phase: "Connection phase",
  load: "Load type", load_resistif: "Resistive (oven, heating)", load_moteur: "Motor", load_eclairage: "Lighting", load_autre: "Other use",
  pmode: "Known value", pm_P: "Power P", pm_S: "Apparent power S (kVA)", pm_IB: "Current from the rating plate",
  power: "Power", unit_ch: "metric hp (ch) = 736 W", useful: "Output power (motor shaft): take efficiency into account",
  eta: "Efficiency η (%)", cosphi: "Power factor cos φ", ib_value: "Current (A)",

  prot: "Protective device", prot_disj: "Circuit breaker (standard rating)", prot_fus: "gG fuse", prot_reg: "Adjustable / motor circuit breaker (setting Ir)",
  dev_disj: "Circuit breaker", dev_fus: "gG fuse", dev_reg: "Adjustable circuit breaker",
  ir: "Setting Ir (A)", ir_tip: "empty = set to IB", rule: "Rule: IB ≤ In ≤ Iz",
  k3fus_note: "With a gG fuse, In is multiplied by k3 (1.31 if In < 16 A; 1.10 if In ≥ 16 A).", ratings: "Standard ratings",

  cable_word: "Cable", cable_table: "Commercial cable selection table", col_cable: "Cable", col_ame: "Conductor", col_isol: "Insulation", col_type: "Construction", col_usage: "Use", col_sections: "Sizes",
  generic: "Cable not specified (I choose conductor and insulation)",
  ame: "Conductor", ame_Cu: "Copper", ame_Al: "Aluminium", isol: "Insulation", isol_PVC: "PVC (polyvinyl chloride)", isol_PR: "XLPE (cross-linked polyethylene) / EPR", isol_PR_short: "XLPE", isol_ELAST: "Elastomer (rubber)",
  pe: "Protective conductor PE inside the cable (green/yellow)",
  loaded: "Loaded conductors", loaded_note: "Single-phase and DC: 2 loaded conductors. Three-phase: 3 (neutral not counted).",
  t_multi: "multicore", t_both: "multicore or single-core", t_mono_conduit: "insulated conductors (in conduit)",
  u_r2v: "Most common in fixed installations: surface, cable tray, conduit, buried in duct",
  u_ar2v: "Large sizes (feeders, risers): cheaper and lighter than copper",
  u_h07v: "Wiring conductors in conduit or trunking (U = solid up to 6 mm², R = stranded from 10 mm²)",
  u_h07rnf: "Flexible cable for mobile equipment, building sites, machine connection",
  u_frn05: "Small sizes in fixed installations (older installations, offices)",

  letter_table: "Selection letter table", col_elem: "Type of conductors", col_pose: "Installation method", col_letter: "Letter",
  el_cond_multi: "Insulated conductors and multicore cables", el_multi: "Multicore cables", el_mono: "Single-core cables",
  b_conduit: "in conduit, profile or trunking, surface or embedded", b_vide: "in building voids, false ceilings", b_caniveau: "in cable channels, mouldings, skirting, architraves",
  c_apparent: "surface-mounted on wall or ceiling", c_chemin_np: "on unperforated cable trays or shelves",
  e_echelle: "on ladders, brackets, perforated cable trays", e_espace: "fixed on surface, spaced from the wall", e_suspendu: "suspended cables",
  f_echelle: "on ladders, brackets, perforated cable trays", f_espace: "fixed on surface, spaced from the wall", f_suspendu: "suspended cables",
  click_row: "Click the row matching the installation method.", letter_res: "Selection letter",

  k1_title: "Factor K1 (installation method)", col_case: "Installation case",
  k1_isol_direct: "cables embedded directly in thermally insulating materials",
  k1_isol_conduit: "conduits embedded in thermally insulating materials", k1_multi: "multicore cables",
  k1_vide: "building voids and cable channels", k1_plafond: "fixed under ceiling", k1_autres: "other cases",
  k2_title: "Factor K2 (grouping of touching circuits)", col_disp: "Arrangement of touching cables", k2_ncirc: "Number of circuits or multicore cables",
  k2_noyes: "embedded or enclosed in walls", k2_c_mur: "single layer on walls, floors or unperforated trays", k2_c_plafond: "single layer under ceiling",
  k2_ef_tablette: "single layer on horizontal perforated trays or vertical trays", k2_ef_echelle: "single layer on cable ladders, brackets, etc.",
  ncirc: "Number of touching circuits (including this one)", layers: "Number of layers", layers_note: "Several layers: × 0.80 (2 layers), × 0.73 (3), × 0.70 (4 or 5).",
  k2_no_more: "Beyond 9 cables: no further reduction.",
  k3_title: "Factor K3 (ambient temperature)", temp: "Ambient temperature θ (°C)", col_temp: "Ambient θ (°C)",
  k3_note: "Temperature not in the table: use the next higher value.",
  neutral: "Loaded neutral (3rd harmonics): Kn = 0.84",

  ipz_formula: "Equivalent current-carrying capacity", iz_table: "Current-carrying capacity table Iz (A)", iz_isol_head: "insulation and number of loaded conductors (3 or 2)",
  iz_pvc: "rubber or PVC", iz_pr: "butyl, XLPE or EPR", iz_section: "size", iz_cu: "copper (mm²)", iz_al: "aluminium (mm²)", iz_letter: "selection letter",
  th_res: "Provisional size (heating)", iz_read: "Iz read in the table", colkey: "Column",

  L: "Cable length L (m)", upstream: "Upstream voltage drop (%)", network: "Installation supply",
  duUpMode: "Origin of the upstream voltage drop", dup_general: "From the main supply cable", dup_manual: "Value entered", dup_general_val: "ΔU at the main board (end of main cable)",
  net_public: "Public LV network (3 % / 5 %)", net_prive: "Private MV/LV substation (6 % / 8 %)",
  usage: "Circuit use", us_eclairage: "Lighting", us_autres: "Other uses (motors, heating…)",
  basis: "Current used for the calculation", basis_IB: "IB (design current)", basis_In: "In (rating, safer)",
  limit: "Maximum voltage drop", limit_custom: "Other limit (%)", limit_custom_ph: "empty = per standard",
  du_formula: "Formula", du_b: "b = 1 three-phase, b = 2 single-phase and DC",
  du_rho: "ρ = 0.0225 Ω·mm²/m (copper); 0.036 Ω·mm²/m (aluminium)", du_lambda: "λ = 0.08 mΩ/m (reactance, ignored in DC)",
  du_tries: "Sizes tried", du_total_eq: "Total ΔU = upstream ΔU + cable ΔU", col_s: "Size (mm²)", col_ducable: "Cable ΔU", col_dutotal: "Total ΔU", col_verdict: "Result",
  ok: "compliant", nok: "not compliant",
  start: "Also check voltage drop at motor start", id_ratio: "Is / In", cos_start: "cos φ at start", start_limit: "Limit at start (%)",
  start_res: "At start", start_note: "Indicative value: the upstream drop also increases at start.",
  du_note: "Values computed with the formula: guide tables may differ by a few tenths of a %.",

  final_s: "Chosen size", reason_thermal: "set by heating (I'z)", reason_du: "set by voltage drop", reason_start: "set by motor starting",
  check_iz: "Check", to_order: "Cable to order", pe_note: "PE conductor: same size as phases up to 16 mm² copper.",
  colours: "Colours: phases brown / black / grey, neutral blue, PE green-yellow.",
  not_checked: "Not checked by CÂBLE DUO: short-circuit currents, maximum protected length, discrimination (see Ecodial).",
  gen_drop_note: "The voltage drop at the main board (end of this cable) is carried over to the feeders set to “From the main supply cable”.",

  b_intro: "Active powers P and reactive powers Q (Q = P × tan φ) of all loads are added separately, then the apparent power S = √(P² + Q²) is calculated. Apparent powers are never added directly.",
  col_rec: "Load", col_type: "Type", col_phase: "Phase", col_P: "P (W)", col_Q: "Q = P × tan φ (var)", total: "Total",
  ks: "Diversity factor Ks", ku_note: "Ku = utilisation factor of each load (1 = full power); Ks = diversity factor of the whole installation.",
  dc_excluded: "DC circuits not included in the balance:",
  phase_title: "Current per phase (single-phase loads distributed)", phase_note: "The current of the most loaded phase is used.",
  unbalanced: "The phases are unbalanced: the main cable is sized with the current of the most loaded phase. Try to spread single-phase loads better.",
  warn_noN: "Single-phase loads are connected: the main supply must include the neutral (3 phases + N).",
  warn_tri_on_mono: "A three-phase load cannot be supplied by a single-phase main supply.",
  b_res_I: "Total current to carry", no_circuits: "Add circuits to make the power balance.",
  schema_net_public: "Public LV network", schema_net_prive: "MV/LV substation", busbar: "Main LV board",

  answer: "Your answer", check: "Check", reveal: "Show answer",
  student_hint: "Student mode: read the data, click in the tables to “circle” your choices and enter your answers.",
  your_letter: "Letter", your_k1: "K1", your_k2: "K2", your_k3: "K3", your_k: "K", your_ib: "IB (A)", your_in: "In (A)", your_ipz: "I'z (A)", your_s: "Size (mm²)", your_du: "Cable ΔU (%)", your_dut: "Total ΔU (%)", your_sf: "Final size (mm²)",
  your_P: "Total P (W)", your_Q: "Total Q (var)", your_S: "S (VA)", your_I: "IB (A)",

  err_ib: "IB could not be computed: check power and voltage.",
  err_letter: "Choose an installation method in the selection letter table.",
  err_k3: "No K3 value for this temperature and insulation.",
  err_section: "No size in the table fits: current too high for this method (use parallel cables).",
  err_du: "No size meets the voltage drop limit: length too long or limit too low.",

  colors_title: "Interface colours", c_presets: "Ready-made themes", c_primary: "Main colour", c_accent: "Accent colour", c_dark: "Dark theme", c_reset: "Original colours",
  pr_cuivre: "Blue and copper", pr_vert: "Energy green", pr_rouge: "Grey and red", pr_violet: "Purple", pr_anthracite: "Charcoal and yellow", pr_ocean: "Ocean",

  dossier_title: "Design report for the client", dossier_intro: "This information appears on the cover page. The report includes the diagram, the power balance, all calculation notes, the summary and the bill of materials.",
  client: "Client", address: "Site address", company: "Company", author: "Prepared by", reference: "Reference", date: "Date", remarks: "Remarks",
  logo: "Company logo", logo_remove: "Remove", exp_pdf: "Export as PDF", exp_html: "Export as HTML", exp_print: "Print the report",
  pdf_desktop_only: "Direct PDF export is available in the desktop version. Here, export as HTML, then open the file and print it to PDF.",
  d_file: "Report", d_title: "Electrical cable sizing report", d_toc: "Contents",
  d_s1: "Overview and assumptions", d_s2: "Single-line diagram", d_s3: "Power balance (Boucherot method)", d_s4: "Main supply cable",
  d_s5: "Circuit calculation notes", d_s6: "Summary table", d_s7: "Bill of materials", d_s8: "Limits of the study",
  d_std: "Reference standard: French standard NF C 15-100 (IEC 60364) — technical guide method (selection letter, factors K1, K2, K3, current-carrying capacities Iz).",
  d_rule: "Overload protection: IB ≤ In ≤ Iz (with k3 for gG fuses).", d_supply: "Supply", d_du: "Maximum voltage drop",
  d_count: "Number of circuits studied", d_rep: "Ref.", d_prot: "Protection", d_desig: "Cable designation", d_cables: "Cables", d_total_len: "Total length",
  d_note_margin: "Calculation lengths: allow a margin for connections and offcuts.", d_protections: "Protective devices", d_qty: "Quantity",
  d_generated: "Document generated by CÂBLE DUO",

  help_title: "CÂBLE DUO manual",
  update_available: "New version available:", update_dl: "Download",
  saved: "File saved", opened: "Project opened", bad_file: "This file is not a CÂBLE DUO project.",
  print_sujet: "Student sheet", print_corrige: "Answer key",
  credit: "Free educational software created by Jacques Branas",
  ex_petrin: "Dough mixer (single-phase motor)", ex_four24: "24 kW three-phase pizza oven", ex_moteur: "7.5 hp motor", ex_fourmono: "4.5 kW single-phase oven",
  rt_motor3: "Three-phase motor",
  rt_motor1: "Single-phase motor",
  rt_heat3: "Three-phase heater / oven",
  rt_heat1: "Single-phase heater / oven",
  rt_light: "Lighting",
  rt_socket: "Socket outlets",
  rt_other: "Other load",
  study_kind: "Type of study",
  kind_install: "Complete installation",
  kind_single: "Single load",
  kind_install_tip: "Single-line diagram, main supply (Boucherot balance) and several loads connected in parallel",
  kind_single_tip: "Study of one circuit only, without a main supply upstream",
  view_schema: "Single-line diagram",
  schema_sub: "Starting point of the study",
  add_receiver: "+ Add a load",
  schema_hint: "Add loads in parallel with the + button, then click a feeder (or Q0 / W0) to open its study.",
  schema_hint_single: "Single-load study: click the feeder to open its study.",
  k2_extra: "Special cases of factor K2 (tick if applicable)",
  col_coef: "Factor",
  k2_multi: "Cables laid in several layers",
  k2_l2: "2 layers",
  k2_l3: "3 layers",
  k2_l45: "4 or 5 layers",
  k2_over9: "More than 9 touching circuits or multicore cables",
  k2_over9_note: "Beyond 9: no further reduction (the value of column 9 is kept), except for embedded or enclosed cables (columns 12, 16, 20).",
  layers_word: "layers",
  k2_col_more: "column 12, 16 or 20 of the table",
  k2_col9: "the value of column 9 is kept",
  del_receiver: "Delete this load",
  pick_title: "Add a load in parallel",
  pick_intro: "Choose the type of load: it is added to the busbar with typical values, which you can change in its study.",
  rec_added: "Load added",
  set_wire: "Diagram line colour",
  new_title: "New project",
  confirm_single: "A single-load study only keeps the selected circuit (or the first one). Continue?",
  help_new: "<h3>Starting a study</h3><p>“New” offers two types of study. <b>Complete installation</b>: you start from the <b>single-line diagram</b>; the <b>+</b> button adds a load in parallel on the busbar (motor, heater, lighting, sockets…) with nothing to draw. Click a feeder to open its study, click Q0 / W0 to open the main supply. <b>Single load</b>: study of one circuit only, without a main supply. The type of study can also be changed in the left bar.</p><h3>Special cases of K2</h3><p>Under the K2 table, tick “several layers” (× 0.80, 0.73 or 0.70) or “more than 9 cables”: the calculation takes it into account automatically and the formula details K2.</p><h3>Settings</h3><p>As in LUX DUO: language (12 languages), theme, text size, corners, button and diagram colours, background, panels, top bar, paper and raised buttons.</p>",
  ex_project: "Pizzeria — cable sizing exercise",
  ex_client: "Pizzeria (class exercise)",
  ex_general_st: "The pizzeria main board is supplied in 3 phases + neutral 400 V from the meter board by a U-1000 R2V cable on a perforated cable tray (alone), L = 30 m, θ = 30 °C.",
  ex_four24_st: "Three-phase pizza oven: 24 kW | 400 V | 50 Hz, 3N AC connection. XLPE cable on a perforated cable tray with 4 other cables (5 in all), θ = 45 °C.",
  ex_petrin_st: "Single-phase dough mixer motor: plate 4 kW, 230 V, 22.41 A, cos φ = 0.97. PVC cable with 2 loaded conductors, in conduit embedded in the wall, running alone, θ = 30 °C. Connected to phase L2.",
  ex_moteur_st: "Three-phase induction motor 7.5 hp, η = 80 %, cos φ = 0.85, Is = 7 × In. PVC cable on a perforated cable tray, 5 touching cables, θ = 40 °C, L = 70 m. Upstream voltage drop: 2.1 %.",
  ex_fourmono_st: "Single-phase 4.5 kW oven connected to phase L1. XLPE cable embedded alone (directly in an insulating material), θ = 40 °C, L = 85 m. Upstream voltage drop: 2.1 %.",
  notice_online: "Full illustrated manual (online, with PDF version)",
  help_html: `
    <h3>The method (French standard NF C 15-100, IEC 60364)</h3>
    <ol>
      <li><b>Design current IB</b>: P = U·I·cos φ single-phase, P = √3·U·I·cos φ three-phase. For a motor, the plate gives output power: P<sub>in</sub> = P<sub>out</sub> / η.</li>
      <li><b>Protection</b>: standard rating In ≥ IB (or setting Ir). Rule: <b>IB ≤ In ≤ Iz</b>.</li>
      <li><b>Cable</b>: conductor (copper / aluminium), insulation (PVC / XLPE), loaded conductors (2 single-phase, 3 three-phase).</li>
      <li><b>Selection letter</b> (B, C, E, F) from the installation method.</li>
      <li><b>Factors K1</b> (method), <b>K2</b> (grouping), <b>K3</b> (temperature); K = K1 × K2 × K3.</li>
      <li><b>I'z = In / K</b> (× k3 for gG fuses), then the first size with Iz ≥ I'z.</li>
      <li><b>Voltage drop</b>: ΔU = b (ρ L / S cos φ + λ L sin φ) I, plus the upstream drop. Limits: 3 % lighting, 5 % other uses (public network); 6 % and 8 % (private substation).</li>
      <li><b>Cable to order</b>: e.g. U-1000 R2V 5G10 = 5 cores including one green/yellow (G), 10 mm².</li>
    </ol>
    <h3>Main supply</h3>
    <p>In the left bar, “Main supply” makes the <b>power balance with the Boucherot method</b>: active powers P and reactive powers Q of all feeders are added (with Ku and Ks), then S = √(P² + Q²) and I = S / (√3 U). Single-phase loads are spread over L1, L2, L3: the main cable is sized with the most loaded phase. The single-line diagram is drawn automatically, and the voltage drop at the end of the main cable can be carried over to each feeder.</p>
    <h3>Two modes</h3>
    <p><b>Calculation mode</b>: all results and highlighted tables are shown. <b>Student mode</b>: data is locked; students click the tables to “circle” their choices, enter answers, click “Check” and may reveal the answer step by step.</p>
    <h3>Client report and printing</h3>
    <p>“Client report” produces a complete report: cover page with your logo, assumptions, diagram, power balance, calculation notes, summary and bill of materials (PDF in the desktop version, HTML everywhere). “Print” gives an answer key in calculation mode and a worksheet in student mode.</p>
    <h3>Colours and languages</h3>
    <p>“Colours” offers themes, two custom colours and a dark theme. Seven languages: French, English, Spanish, Portuguese, Italian, German, Greek.</p>
    <h3>Limits</h3>
    <p>Tables come from the technical guide used in class. Buried cables (letter D), short-circuit currents, maximum protected length and discrimination are not covered: use Ecodial (Schneider Electric).</p>`
};
