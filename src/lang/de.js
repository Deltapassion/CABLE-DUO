/* CÂBLE DUO — Oberflächentexte: Deutsch */
window.I18N = window.I18N || {};
window.I18N.de = {
  subtitle: "Kabelbemessung und Prüfung des Spannungsfalls",
  btn_new: "Neu", btn_open: "Öffnen", btn_save: "Speichern", btn_print: "Drucken", btn_dossier: "Kundenbericht", btn_colors: "Farben",
  btn_examples: "Beispiel: Pizzeria", btn_help: "Anleitung", cancel: "Abbrechen",
  mode_calc: "Berechnungsmodus", mode_student: "Schülermodus",
  mode_calc_tip: "Alle Ergebnisse werden angezeigt (Lösung)", mode_student_tip: "Schüler geben ihre Antworten ein und prüfen sie",
  project_name: "Projektname", my_project: "Mein Projekt", circuits: "Stromkreise (Abgänge)",
  general: "Hauptzuleitung", general_sub: "Leistungsbilanz und Zuleitungskabel",
  add_circuit: "+ Neuer Stromkreis", dup: "Duplizieren", del: "Löschen", confirm_del: "Diesen Stromkreis löschen?",
  confirm_new: "Aktuelles Projekt ersetzen? Wenn es nicht gespeichert ist, geht es verloren.", new_circuit: "Neuer Stromkreis",
  summary: "Projektübersicht", sum_circuit: "Stromkreis", sum_s: "Querschnitt", sum_du: "ΔU gesamt", sum_cable: "Kabel",
  statement: "Aufgabentext (frei, für die Schüler)", statement_ph: "Z. B.: Der Ofen wird von der Hauptverteilung über ein Kabel auf gelochter Kabelrinne versorgt…",
  auto_statement: "Daten der Aufgabe",

  s1: "Der Verbraucher und sein Betriebsstrom IB", s2: "Der Schutz des Stromkreises", s3: "Das Kabel (Auswahl im Handel)",
  s4: "Die Verlegeart: Auswahlbuchstabe", s5: "Die Korrekturfaktoren K1, K2, K3", s6: "Der Strom I'z und der Querschnitt (Erwärmung)",
  s7: "Die Prüfung des Spannungsfalls", s8: "Das Ergebnis: gewählter Querschnitt und zu bestellendes Kabel",
  sB: "Leistungsbilanz: Verfahren nach Boucherot", schema: "Übersichtsschaltplan der Anlage",

  name: "Name des Stromkreises", supply: "Versorgung",
  sup_mono: "Einphasig (Außenleiter + Neutralleiter)", sup_tri: "Dreiphasig ohne Neutralleiter (3 Außenleiter)", sup_triN: "Dreiphasig mit Neutralleiter (3 Außenleiter + N)", sup_dc: "Gleichstrom",
  voltage: "Spannung U (V)", voltage_tip_mono: "Strangspannung, meist 230 V", voltage_tip_tri: "Außenleiterspannung, meist 400 V",
  phase: "Anschlussphase",
  load: "Art des Verbrauchers", load_resistif: "Ohmsch (Ofen, Heizung)", load_moteur: "Motor", load_eclairage: "Beleuchtung", load_autre: "Sonstige Nutzung",
  pmode: "Bekannte Größe", pm_P: "Leistung P", pm_S: "Scheinleistung S (kVA)", pm_IB: "Strom vom Typenschild",
  power: "Leistung", unit_ch: "PS = 736 W", useful: "Abgegebene Leistung (an der Motorwelle): Wirkungsgrad berücksichtigen",
  eta: "Wirkungsgrad η (%)", cosphi: "Leistungsfaktor cos φ", ib_value: "Strom (A)",

  prot: "Schutzorgan", prot_disj: "Leitungsschutzschalter (Normbemessungsstrom)", prot_fus: "Sicherung gG", prot_reg: "Einstellbarer Schalter / Motorschutzschalter (Einstellung Ir)",
  dev_disj: "Leitungsschutzschalter", dev_fus: "Sicherung gG", dev_reg: "Einstellbarer Schalter",
  ir: "Einstellung Ir (A)", ir_tip: "leer = auf IB eingestellt", rule: "Regel: IB ≤ In ≤ Iz",
  k3fus_note: "Bei einer gG-Sicherung wird In mit k3 multipliziert (1,31 bei In < 16 A; 1,10 bei In ≥ 16 A).", ratings: "Normbemessungsströme",

  cable_word: "Kabel", cable_table: "Auswahltabelle handelsüblicher Kabel", col_cable: "Kabel", col_ame: "Leiter", col_isol: "Isolierung", col_type: "Aufbau", col_usage: "Verwendung", col_sections: "Querschnitte",
  generic: "Kabel nicht festgelegt (ich wähle Leiter und Isolierung)",
  ame: "Leiter", ame_Cu: "Kupfer", ame_Al: "Aluminium", isol: "Isolierung", isol_PVC: "PVC (Polyvinylchlorid)", isol_PR: "VPE (vernetztes Polyethylen) / EPR", isol_PR_short: "VPE", isol_ELAST: "Elastomer (Gummi)",
  pe: "Schutzleiter PE im Kabel (grün-gelb)",
  loaded: "Belastete Leiter", loaded_note: "Einphasig und Gleichstrom: 2 belastete Leiter. Dreiphasig: 3 (der Neutralleiter zählt nicht).",
  t_multi: "mehradrig", t_both: "mehr- oder einadrig", t_mono_conduit: "Aderleitungen (im Rohr)",
  u_r2v: "Am häufigsten in fester Installation: Aufputz, Kabelrinne, Rohr, im Schutzrohr erdverlegt",
  u_ar2v: "Große Querschnitte (Zuleitungen, Steigleitungen): billiger und leichter als Kupfer",
  u_h07v: "Verdrahtungsadern im Rohr oder Kanal (U = eindrähtig bis 6 mm², R = mehrdrähtig ab 10 mm²)",
  u_h07rnf: "Flexible Leitung für ortsveränderliche Geräte, Baustellen, Maschinenanschluss",
  u_frn05: "Kleine Querschnitte in fester Installation (ältere Anlagen, Gewerbe)",

  letter_table: "Tabelle des Auswahlbuchstabens", col_elem: "Art der Leiter", col_pose: "Verlegeart", col_letter: "Buchstabe",
  el_cond_multi: "Aderleitungen und mehradrige Kabel", el_multi: "Mehradrige Kabel", el_mono: "Einadrige Kabel",
  b_conduit: "im Rohr, Profil oder Kanal, auf oder unter Putz", b_vide: "in Hohlräumen, Zwischendecke", b_caniveau: "im Kabelkanal, Leisten, Sockelleisten, Zargen",
  c_apparent: "auf Putz an Wand oder Decke", c_chemin_np: "auf ungelochter Kabelrinne oder Konsole",
  e_echelle: "auf Kabelleitern, Auslegern, gelochter Kabelrinne", e_espace: "auf Putz befestigt, mit Abstand zur Wand", e_suspendu: "frei hängende Kabel",
  f_echelle: "auf Kabelleitern, Auslegern, gelochter Kabelrinne", f_espace: "auf Putz befestigt, mit Abstand zur Wand", f_suspendu: "frei hängende Kabel",
  click_row: "Klicken Sie auf die Zeile, die der Verlegung entspricht.", letter_res: "Auswahlbuchstabe",

  k1_title: "Faktor K1 (Verlegeart)", col_case: "Einbaufall",
  k1_isol_direct: "Kabel direkt in wärmedämmenden Stoffen eingebettet",
  k1_isol_conduit: "Rohre in wärmedämmenden Stoffen eingebettet", k1_multi: "mehradrige Kabel",
  k1_vide: "Hohlräume und Kabelkanäle", k1_plafond: "Verlegung unter der Decke", k1_autres: "andere Fälle",
  k2_title: "Faktor K2 (Häufung berührender Stromkreise)", col_disp: "Anordnung der berührenden Kabel", k2_ncirc: "Anzahl der Stromkreise oder mehradrigen Kabel",
  k2_noyes: "in Wänden eingebettet oder eingemauert", k2_c_mur: "einlagig auf Wänden, Böden oder ungelochten Rinnen", k2_c_plafond: "einlagig an der Decke",
  k2_ef_tablette: "einlagig auf waagerechten gelochten oder senkrechten Rinnen", k2_ef_echelle: "einlagig auf Kabelleitern, Auslegern usw.",
  ncirc: "Anzahl berührender Stromkreise (einschließlich dieses)", layers: "Anzahl der Lagen", layers_note: "Mehrere Lagen: × 0,80 (2 Lagen), × 0,73 (3), × 0,70 (4 oder 5).",
  k2_no_more: "Mehr als 9 Kabel: keine weitere Minderung.",
  k3_title: "Faktor K3 (Umgebungstemperatur)", temp: "Umgebungstemperatur θ (°C)", col_temp: "θ Umgebung (°C)",
  k3_note: "Temperatur nicht in der Tabelle: den nächsthöheren Wert nehmen.",
  neutral: "Belasteter Neutralleiter (3. Oberschwingung): Kn = 0,84",

  ipz_formula: "Fiktive Strombelastbarkeit", iz_table: "Tabelle der Strombelastbarkeit Iz (A)", iz_isol_head: "Isolierung und Anzahl belasteter Leiter (3 oder 2)",
  iz_pvc: "Gummi oder PVC", iz_pr: "Butyl, VPE oder EPR", iz_section: "Querschnitt", iz_cu: "Kupfer (mm²)", iz_al: "Aluminium (mm²)", iz_letter: "Auswahlbuchstabe",
  th_res: "Vorläufiger Querschnitt (Erwärmung)", iz_read: "Iz aus der Tabelle", colkey: "Spalte",

  L: "Kabellänge L (m)", upstream: "Vorgelagerter Spannungsfall (%)", network: "Versorgung der Anlage",
  duUpMode: "Herkunft des vorgelagerten Spannungsfalls", dup_general: "Aus dem Hauptzuleitungskabel", dup_manual: "Eingegebener Wert", dup_general_val: "ΔU an der Hauptverteilung (Ende der Zuleitung)",
  net_public: "Öffentliches Niederspannungsnetz (3 % / 5 %)", net_prive: "Eigene MS/NS-Station (6 % / 8 %)",
  usage: "Nutzung des Stromkreises", us_eclairage: "Beleuchtung", us_autres: "Andere Nutzungen (Kraft, Heizung…)",
  basis: "Für die Berechnung verwendeter Strom", basis_IB: "IB (Betriebsstrom)", basis_In: "In (Bemessungsstrom, sicherer)",
  limit: "Zulässiger Spannungsfall", limit_custom: "Andere Grenze (%)", limit_custom_ph: "leer = nach Norm",
  du_formula: "Formel", du_b: "b = 1 dreiphasig, b = 2 einphasig und Gleichstrom",
  du_rho: "ρ = 0,0225 Ω·mm²/m (Kupfer); 0,036 Ω·mm²/m (Aluminium)", du_lambda: "λ = 0,08 mΩ/m (Reaktanzbelag, bei Gleichstrom vernachlässigt)",
  du_tries: "Querschnittsversuche", du_total_eq: "ΔU gesamt = ΔU vorgelagert + ΔU Kabel", col_s: "Querschnitt (mm²)", col_ducable: "ΔU Kabel", col_dutotal: "ΔU gesamt", col_verdict: "Ergebnis",
  ok: "zulässig", nok: "unzulässig",
  start: "Auch den Spannungsfall beim Motoranlauf prüfen", id_ratio: "Ia / In", cos_start: "cos φ beim Anlauf", start_limit: "Grenze beim Anlauf (%)",
  start_res: "Beim Anlauf", start_note: "Richtwert: auch der vorgelagerte Spannungsfall steigt beim Anlauf.",
  du_note: "Mit der Formel berechnete Werte: die Tabellen des Leitfadens können um einige Zehntel % abweichen.",

  final_s: "Gewählter Querschnitt", reason_thermal: "bestimmt durch die Erwärmung (I'z)", reason_du: "bestimmt durch den Spannungsfall", reason_start: "bestimmt durch den Motoranlauf",
  check_iz: "Prüfung", to_order: "Zu bestellendes Kabel", pe_note: "Schutzleiter PE: gleicher Querschnitt wie die Außenleiter bis 16 mm² Kupfer.",
  colours: "Farben: Außenleiter braun / schwarz / grau, Neutralleiter blau, PE grün-gelb.",
  not_checked: "Nicht von CÂBLE DUO geprüft: Kurzschlussströme, maximal geschützte Länge, Selektivität (siehe Ecodial).",
  gen_drop_note: "Der Spannungsfall an der Hauptverteilung (Ende dieses Kabels) wird auf die Abgänge mit der Einstellung „Aus dem Hauptzuleitungskabel“ übertragen.",

  b_intro: "Wirkleistungen P und Blindleistungen Q (Q = P × tan φ) aller Verbraucher werden getrennt addiert, dann wird die Scheinleistung S = √(P² + Q²) berechnet. Scheinleistungen werden nie direkt addiert.",
  col_rec: "Verbraucher", col_type: "Art", col_phase: "Phase", col_P: "P (W)", col_Q: "Q = P × tan φ (var)", total: "Summe",
  ks: "Gleichzeitigkeitsfaktor Ks", ku_note: "Ku = Ausnutzungsfaktor jedes Verbrauchers (1 = volle Leistung); Ks = Gleichzeitigkeitsfaktor der gesamten Anlage.",
  dc_excluded: "Gleichstromkreise, die nicht in der Bilanz enthalten sind:",
  phase_title: "Strom je Phase (verteilte einphasige Verbraucher)", phase_note: "Maßgebend ist der Strom der am stärksten belasteten Phase.",
  unbalanced: "Die Phasen sind unsymmetrisch belastet: die Zuleitung wird mit dem Strom der am stärksten belasteten Phase bemessen. Einphasige Verbraucher besser verteilen.",
  warn_noN: "Es sind einphasige Verbraucher angeschlossen: die Hauptzuleitung muss den Neutralleiter enthalten (3 Phasen + N).",
  warn_tri_on_mono: "Ein dreiphasiger Verbraucher kann nicht über eine einphasige Hauptzuleitung versorgt werden.",
  b_res_I: "Gesamtstrom der Zuleitung", no_circuits: "Fügen Sie Stromkreise hinzu, um die Leistungsbilanz zu erstellen.",
  schema_net_public: "Öffentliches NS-Netz", schema_net_prive: "MS/NS-Station", busbar: "NSHV",

  answer: "Ihre Antwort", check: "Prüfen", reveal: "Lösung anzeigen",
  student_hint: "Schülermodus: Daten lesen, in den Tabellen klicken, um die Auswahl „einzukreisen“, und Antworten eingeben.",
  your_letter: "Buchstabe", your_k1: "K1", your_k2: "K2", your_k3: "K3", your_k: "K", your_ib: "IB (A)", your_in: "In (A)", your_ipz: "I'z (A)", your_s: "Querschnitt (mm²)", your_du: "ΔU Kabel (%)", your_dut: "ΔU gesamt (%)", your_sf: "Endquerschnitt (mm²)",
  your_P: "P gesamt (W)", your_Q: "Q gesamt (var)", your_S: "S (VA)", your_I: "IB (A)",

  err_ib: "IB konnte nicht berechnet werden: Leistung und Spannung prüfen.",
  err_letter: "Wählen Sie eine Verlegeart in der Tabelle des Auswahlbuchstabens.",
  err_k3: "Kein K3-Wert für diese Temperatur und diese Isolierung.",
  err_section: "Kein Querschnitt der Tabelle passt: Strom zu hoch für diese Verlegeart (Parallelkabel vorsehen).",
  err_du: "Kein Querschnitt hält den Spannungsfall ein: Länge zu groß oder Grenze zu niedrig.",

  colors_title: "Farben der Oberfläche", c_presets: "Fertige Designs", c_primary: "Hauptfarbe", c_accent: "Akzentfarbe", c_dark: "Dunkles Design", c_reset: "Ursprüngliche Farben",
  pr_cuivre: "Blau und Kupfer", pr_vert: "Energiegrün", pr_rouge: "Grau und Rot", pr_violet: "Violett", pr_anthracite: "Anthrazit und Gelb", pr_ocean: "Ozean",

  dossier_title: "Planungsbericht für den Kunden", dossier_intro: "Diese Angaben erscheinen auf dem Deckblatt. Der Bericht enthält den Schaltplan, die Leistungsbilanz, alle Berechnungen, die Übersicht und die Materialliste.",
  client: "Kunde", address: "Adresse der Baustelle", company: "Firma", author: "Erstellt von", reference: "Referenz", date: "Datum", remarks: "Bemerkungen",
  logo: "Firmenlogo", logo_remove: "Entfernen", exp_pdf: "Als PDF exportieren", exp_html: "Als HTML exportieren", exp_print: "Bericht drucken",
  pdf_desktop_only: "Der direkte PDF-Export ist in der Desktop-Version verfügbar. Hier als HTML exportieren, die Datei öffnen und als PDF drucken.",
  d_file: "Bericht", d_title: "Bericht zur Bemessung elektrischer Leitungen", d_toc: "Inhalt",
  d_s1: "Vorstellung und Annahmen", d_s2: "Übersichtsschaltplan", d_s3: "Leistungsbilanz (Verfahren nach Boucherot)", d_s4: "Hauptzuleitungskabel",
  d_s5: "Berechnungen der Stromkreise", d_s6: "Übersichtstabelle", d_s7: "Materialliste", d_s8: "Grenzen der Untersuchung",
  d_std: "Bezugsnorm: französische Norm NF C 15-100 (IEC 60364) — Verfahren des technischen Leitfadens (Auswahlbuchstabe, Faktoren K1, K2, K3, Strombelastbarkeit Iz).",
  d_rule: "Überlastschutz: IB ≤ In ≤ Iz (mit k3 für gG-Sicherungen).", d_supply: "Versorgung", d_du: "Zulässiger Spannungsfall",
  d_count: "Anzahl untersuchter Stromkreise", d_rep: "Kennz.", d_prot: "Schutz", d_desig: "Kabelbezeichnung", d_cables: "Kabel", d_total_len: "Gesamtlänge",
  d_note_margin: "Berechnungslängen: Reserve für Anschlüsse und Verschnitt vorsehen.", d_protections: "Schutzorgane", d_qty: "Menge",
  d_generated: "Mit CÂBLE DUO erstelltes Dokument",

  help_title: "Anleitung zu CÂBLE DUO",
  update_available: "Neue Version verfügbar:", update_dl: "Herunterladen",
  saved: "Datei gespeichert", opened: "Projekt geöffnet", bad_file: "Diese Datei ist kein CÂBLE-DUO-Projekt.",
  print_sujet: "Arbeitsblatt", print_corrige: "Lösung",
  credit: "Freie Lernsoftware von Jacques Branas",
  ex_petrin: "Teigknetmaschine (Einphasenmotor)", ex_four24: "Dreiphasiger Pizzaofen 24 kW", ex_moteur: "Motor 7,5 PS", ex_fourmono: "Einphasiger Ofen 4,5 kW",
  rt_motor3: "Drehstrommotor",
  rt_motor1: "Einphasenmotor",
  rt_heat3: "Heizung / Ofen dreiphasig",
  rt_heat1: "Heizung / Ofen einphasig",
  rt_light: "Beleuchtung",
  rt_socket: "Steckdosen",
  rt_other: "Anderer Verbraucher",
  study_kind: "Art der Untersuchung",
  kind_install: "Vollständige Anlage",
  kind_single: "Ein einzelner Verbraucher",
  kind_install_tip: "Übersichtsschaltplan, Hauptzuleitung (Bilanz nach Boucherot) und mehrere parallel abgehende Verbraucher",
  kind_single_tip: "Untersuchung eines einzelnen Stromkreises ohne vorgelagerte Hauptzuleitung",
  view_schema: "Übersichtsschaltplan",
  schema_sub: "Ausgangspunkt der Untersuchung",
  add_receiver: "+ Verbraucher hinzufügen",
  schema_hint: "Fügen Sie mit der Schaltfläche + Verbraucher als Abgänge hinzu und klicken Sie dann auf einen Abgang (oder auf Q0 / W0), um seine Berechnung zu öffnen.",
  schema_hint_single: "Einzelner Verbraucher: klicken Sie auf den Abgang, um seine Berechnung zu öffnen.",
  k2_extra: "Sonderfälle des Faktors K2 (zum Ankreuzen)",
  col_coef: "Faktor",
  k2_multi: "Kabel in mehreren Lagen verlegt",
  k2_l2: "2 Lagen",
  k2_l3: "3 Lagen",
  k2_l45: "4 oder 5 Lagen",
  k2_over9: "Mehr als 9 berührende Stromkreise oder mehradrige Kabel",
  k2_over9_note: "Über 9: keine weitere Minderung (der Wert der Spalte 9 bleibt), außer bei eingebetteten oder eingemauerten Kabeln (Spalten 12, 16, 20).",
  layers_word: "Lagen",
  k2_col_more: "Spalte 12, 16 oder 20 der Tabelle",
  k2_col9: "der Wert der Spalte 9 bleibt",
  del_receiver: "Diesen Verbraucher löschen",
  pick_title: "Verbraucher als Abgang hinzufügen",
  pick_intro: "Wählen Sie die Art des Verbrauchers: er wird mit üblichen Werten an der Sammelschiene angeschlossen, die Sie in seiner Berechnung ändern können.",
  rec_added: "Verbraucher hinzugefügt",
  set_wire: "Linienfarbe des Schaltplans",
  new_title: "Neues Projekt",
  confirm_single: "Bei einem einzelnen Verbraucher bleibt nur der ausgewählte (oder der erste) Stromkreis erhalten. Fortfahren?",
  help_new: "<h3>Eine Untersuchung beginnen</h3><p>„Neu“ bietet zwei Arten von Untersuchungen. <b>Vollständige Anlage</b>: man beginnt mit dem <b>Übersichtsschaltplan</b>; die Schaltfläche <b>+</b> fügt einen Verbraucher an der Sammelschiene hinzu (Motor, Heizung, Beleuchtung, Steckdosen…), ohne etwas zu zeichnen. Ein Klick auf einen Abgang öffnet seine Berechnung, ein Klick auf Q0 / W0 die Hauptzuleitung. <b>Ein einzelner Verbraucher</b>: Berechnung eines einzelnen Stromkreises ohne Hauptzuleitung. Die Art der Untersuchung lässt sich auch in der linken Leiste ändern.</p><h3>Sonderfälle von K2</h3><p>Unter der K2-Tabelle „mehrere Lagen“ (× 0,80, 0,73 oder 0,70) oder „mehr als 9 Kabel“ ankreuzen: die Berechnung berücksichtigt dies automatisch und die Formel zeigt K2 im Detail.</p><h3>Einstellungen</h3><p>Wie in LUX DUO: Sprache (12 Sprachen), Design, Textgröße, Ecken, Farben der Schaltflächen und des Schaltplans, Hintergrund, Bereiche, obere Leiste, Papier und erhabene Schaltflächen.</p>",
  ex_project: "Pizzeria — Übung zur Kabelbemessung",
  ex_client: "Pizzeria (Unterrichtsbeispiel)",
  ex_general_st: "Die Hauptverteilung der Pizzeria wird mit 3 Phasen + N 400 V vom Zählerschrank über ein Kabel U-1000 R2V auf gelochter Kabelrinne (allein) versorgt, L = 30 m, θ = 30 °C.",
  ex_four24_st: "Dreiphasiger Pizzaofen: 24 kW | 400 V | 50 Hz, Anschluss 3N AC. VPE-Kabel auf gelochter Kabelrinne mit 4 weiteren Kabeln (insgesamt 5), θ = 45 °C.",
  ex_petrin_st: "Einphasenmotor der Teigknetmaschine: Typenschild 4 kW, 230 V, 22,41 A, cos φ = 0,97. PVC-Kabel mit 2 belasteten Leitern, im Rohr unter Putz, allein verlegt, θ = 30 °C. An Phase L2 angeschlossen.",
  ex_moteur_st: "Dreiphasen-Asynchronmotor 7,5 PS, η = 80 %, cos φ = 0,85, Ia = 7 × In. PVC-Kabel auf gelochter Kabelrinne, 5 berührende Kabel, θ = 40 °C, L = 70 m. Vorgelagerter Spannungsfall: 2,1 %.",
  ex_fourmono_st: "Einphasiger Ofen 4,5 kW an Phase L1. VPE-Kabel allein eingebettet (direkt in wärmedämmendem Material), θ = 40 °C, L = 85 m. Vorgelagerter Spannungsfall: 2,1 %.",
  notice_online: "Vollständige bebilderte Anleitung (online, mit PDF-Version)",
  help_html: `
    <h3>Das Verfahren (französische Norm NF C 15-100, IEC 60364)</h3>
    <ol>
      <li><b>Betriebsstrom IB</b>: P = U·I·cos φ einphasig, P = √3·U·I·cos φ dreiphasig. Beim Motor gibt das Typenschild die abgegebene Leistung an: P<sub>auf</sub> = P<sub>ab</sub> / η.</li>
      <li><b>Schutz</b>: Normbemessungsstrom In ≥ IB (oder Einstellung Ir). Regel: <b>IB ≤ In ≤ Iz</b>.</li>
      <li><b>Kabel</b>: Leiter (Kupfer / Aluminium), Isolierung (PVC / VPE), belastete Leiter (2 einphasig, 3 dreiphasig).</li>
      <li><b>Auswahlbuchstabe</b> (B, C, E, F) nach der Verlegeart.</li>
      <li><b>Faktoren K1</b> (Verlegung), <b>K2</b> (Häufung), <b>K3</b> (Temperatur); K = K1 × K2 × K3.</li>
      <li><b>I'z = In / K</b> (× k3 bei gG-Sicherungen), dann der erste Querschnitt mit Iz ≥ I'z.</li>
      <li><b>Spannungsfall</b>: ΔU = b (ρ L / S cos φ + λ L sin φ) I, plus vorgelagerter Spannungsfall. Grenzen: 3 % Beleuchtung, 5 % andere Nutzungen (öffentliches Netz); 6 % und 8 % (eigene Station).</li>
      <li><b>Zu bestellendes Kabel</b>: z. B. U-1000 R2V 5G10 = 5 Adern, davon eine grün-gelb (G), 10 mm².</li>
    </ol>
    <h3>Die Hauptzuleitung</h3>
    <p>In der linken Leiste erstellt „Hauptzuleitung“ die <b>Leistungsbilanz nach Boucherot</b>: Wirkleistungen P und Blindleistungen Q aller Abgänge werden addiert (mit Ku und Ks), dann S = √(P² + Q²) und I = S / (√3 U). Einphasige Verbraucher werden auf L1, L2, L3 verteilt: die Zuleitung wird mit der am stärksten belasteten Phase bemessen. Der Übersichtsschaltplan wird automatisch gezeichnet, und der Spannungsfall am Ende der Zuleitung kann auf jeden Abgang übertragen werden.</p>
    <h3>Die zwei Modi</h3>
    <p><b>Berechnungsmodus</b>: alle Ergebnisse und markierten Tabellen werden angezeigt. <b>Schülermodus</b>: die Daten sind gesperrt; die Schüler klicken in die Tabellen, um ihre Auswahl „einzukreisen“, geben ihre Antworten ein, klicken auf „Prüfen“ und können die Lösung Schritt für Schritt aufrufen.</p>
    <h3>Kundenbericht und Drucken</h3>
    <p>„Kundenbericht“ erstellt einen vollständigen Bericht: Deckblatt mit Ihrem Logo, Annahmen, Schaltplan, Leistungsbilanz, Berechnungen, Übersicht und Materialliste (PDF in der Desktop-Version, HTML überall). „Drucken“ liefert im Berechnungsmodus eine Lösung und im Schülermodus ein Arbeitsblatt.</p>
    <h3>Farben und Sprachen</h3>
    <p>„Farben“ bietet Designs, zwei frei wählbare Farben und ein dunkles Design. Sieben Sprachen: Französisch, Englisch, Spanisch, Portugiesisch, Italienisch, Deutsch und Griechisch.</p>
    <h3>Grenzen</h3>
    <p>Tabellen aus dem im Unterricht verwendeten technischen Leitfaden. Nicht enthalten: Erdverlegung (Buchstabe D), Kurzschlussberechnung, maximal geschützte Länge und Selektivität — dafür Ecodial (Schneider Electric) verwenden.</p>`
};
