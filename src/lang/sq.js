/* CÂBLE DUO — tekstet e ndërfaqes: shqip */
window.I18N = window.I18N || {};
window.I18N.sq = {
  subtitle: "Përzgjedhja e seksionit të kabllove dhe kontrolli i rënies së tensionit",
  btn_new: "I ri", btn_open: "Hap", btn_save: "Ruaj", btn_print: "Printo", btn_dossier: "Raporti për klientin",
  btn_examples: "Shembull: piceri", btn_help: "Udhëzime", cancel: "Anulo",
  mode_calc: "Modaliteti i llogaritjes", mode_student: "Modaliteti i nxënësit",
  mode_calc_tip: "Shfaqen të gjitha rezultatet (zgjidhja)", mode_student_tip: "Nxënësi fut përgjigjet dhe i kontrollon",
  project_name: "Emri i projektit", my_project: "Projekti im", circuits: "Qarqet (daljet)",
  general: "Furnizimi kryesor", general_sub: "Bilanci i fuqisë dhe kablloja hyrëse",
  dup: "Dyfisho", del: "Fshi", confirm_del: "Të fshihet ky qark?",
  confirm_new: "Të zëvendësohet projekti aktual? Nëse nuk është ruajtur, do të humbasë.", new_circuit: "Qark i ri",
  summary: "Përmbledhja e projektit", sum_circuit: "Qarku", sum_s: "Seksioni", sum_du: "ΔU gjithsej", sum_cable: "Kablloja",
  statement: "Teksti i ushtrimit (i lirë, për nxënësit)", statement_ph: "P.sh.: furra furnizohet nga paneli kryesor me një kabllo mbi kanal kabllosh të shpuar…",
  auto_statement: "Të dhënat e ushtrimit",

  s1: "Marrësi dhe rryma e tij e punës IB", s2: "Mbrojtja e qarkut", s3: "Kablloja (zgjedhja në treg)",
  s4: "Mënyra e vendosjes: shkronja e përzgjedhjes", s5: "Koeficientët e korrigjimit K1, K2, K3", s6: "Rryma I'z dhe seksioni (ngrohja)",
  s7: "Kontrolli i rënies së tensionit", s8: "Rezultati: seksioni i zgjedhur dhe kablloja për porosi",
  sB: "Bilanci i fuqisë: metoda e Boucherot", schema: "Skema njëvijore e instalimit",

  name: "Emri i qarkut", supply: "Furnizimi",
  sup_mono: "Njëfazor (fazë + neutër)", sup_tri: "Trefazor pa neutër (3 faza)", sup_triN: "Trefazor me neutër (3 faza + N)", sup_dc: "Rrymë e vazhduar",
  voltage: "Tensioni U (V)", voltage_tip_mono: "tension fazor, zakonisht 230 V", voltage_tip_tri: "tension linear, zakonisht 400 V",
  phase: "Faza e lidhjes",
  load: "Lloji i marrësit", load_resistif: "Rezistiv (furrë, ngrohje)", load_moteur: "Motor", load_eclairage: "Ndriçim", load_autre: "Përdorim tjetër",
  pmode: "Madhësia e njohur", pm_P: "Fuqia P", pm_S: "Fuqia e dukshme S (kVA)", pm_IB: "Rryma nga etiketa",
  power: "Fuqia", unit_ch: "kuaj fuqi (ch) = 736 W", useful: "Fuqia e dobishme (në boshtin e motorit): merret parasysh rendimenti",
  eta: "Rendimenti η (%)", cosphi: "Faktori i fuqisë cos φ", ib_value: "Rryma (A)",

  prot: "Pajisja mbrojtëse", prot_disj: "Ndërprerës automatik (vlerë standarde)", prot_fus: "Siguresë gG", prot_reg: "Ndërprerës i rregullueshëm / mbrojtës motori (rregullimi Ir)",
  dev_disj: "Ndërprerës automatik", dev_fus: "Siguresë gG", dev_reg: "Ndërprerës i rregullueshëm",
  ir: "Rregullimi Ir (A)", ir_tip: "bosh = i rregulluar në IB", rule: "Rregulli: IB ≤ In ≤ Iz",
  k3fus_note: "Me siguresë gG, In shumëzohet me k3 (1,31 kur In < 16 A; 1,10 kur In ≥ 16 A).", ratings: "Vlerat standarde",

  cable_word: "Kabllo", cable_table: "Tabela e zgjedhjes së kabllove të tregut", col_cable: "Kablloja", col_ame: "Përçuesi", col_isol: "Izolimi", col_type: "Ndërtimi", col_usage: "Përdorimi", col_sections: "Seksionet",
  generic: "Kabllo e papërcaktuar (zgjedh vetë përçuesin dhe izolimin)",
  ame: "Përçuesi", ame_Cu: "Bakër", ame_Al: "Alumin", isol: "Izolimi", isol_PVC: "PVC (polivinil klorur)", isol_PR: "XLPE (polietilen i rrjetëzuar) / EPR", isol_PR_short: "XLPE", isol_ELAST: "Elastomer (gomë)",
  pe: "Përçuesi mbrojtës PE brenda kabllos (verdhë-jeshile)",
  loaded: "Përçues të ngarkuar", loaded_note: "Njëfazor dhe rrymë e vazhduar: 2 përçues të ngarkuar. Trefazor: 3 (neutri nuk numërohet).",
  t_multi: "shumëpërçuese", t_both: "shumëpërçuese ose njëpërçuese", t_mono_conduit: "përçues të izoluar (në tub)",
  u_r2v: "Më e zakonshmja në instalime fikse: e dukshme, kanal kabllosh, tub, e groposur në tub",
  u_ar2v: "Seksione të mëdha (furnizime, kolona): më e lirë dhe më e lehtë se bakri",
  u_h07v: "Tela instalimi në tub ose kanal (U = njëtelësh deri 6 mm², R = shumëtelësh nga 10 mm²)",
  u_h07rnf: "Kabllo fleksibël për pajisje të lëvizshme, kantiere, lidhje makinash",
  u_frn05: "Seksione të vogla në instalime fikse (instalime të vjetra, sektori i shërbimeve)",

  letter_table: "Tabela e shkronjës së përzgjedhjes", col_elem: "Lloji i përçuesve", col_pose: "Mënyra e vendosjes", col_letter: "Shkronja",
  el_cond_multi: "Përçues të izoluar dhe kabllo shumëpërçuese", el_multi: "Kabllo shumëpërçuese", el_mono: "Kabllo njëpërçuese",
  b_conduit: "në tub, profil ose kanal, të dukshme ose të futura në mur", b_vide: "në hapësira ndërtimi, tavan i varur", b_caniveau: "në kanal, listela, plinta, korniza dyersh",
  c_apparent: "të dukshme mbi mur ose tavan", c_chemin_np: "mbi kanal kabllosh ose raft të pashpuar",
  e_echelle: "mbi shkallë kabllosh, mbajtëse, kanal të shpuar", e_espace: "të fiksuara të dukshme, larg murit", e_suspendu: "kabllo të varura",
  f_echelle: "mbi shkallë kabllosh, mbajtëse, kanal të shpuar", f_espace: "të fiksuara të dukshme, larg murit", f_suspendu: "kabllo të varura",
  click_row: "Klikoni rreshtin që i përgjigjet vendosjes.", letter_res: "Shkronja e përzgjedhjes",

  k1_title: "Koeficienti K1 (mënyra e vendosjes)", col_case: "Rasti i instalimit",
  k1_isol_direct: "kabllo të futura drejtpërdrejt në materiale termoizoluese",
  k1_isol_conduit: "tuba të futur në materiale termoizoluese", k1_multi: "kabllo shumëpërçuese",
  k1_vide: "hapësira ndërtimi dhe kanale", k1_plafond: "vendosje nën tavan", k1_autres: "raste të tjera",
  k2_title: "Koeficienti K2 (grupimi i qarqeve ngjitur)", col_disp: "Rregullimi i kabllove ngjitur", k2_ncirc: "Numri i qarqeve ose i kabllove shumëpërçuese",
  k2_noyes: "të futura ose të ngujuara në mure", k2_c_mur: "një shtresë mbi mure, dysheme ose rafte të pashpuara", k2_c_plafond: "një shtresë në tavan",
  k2_ef_tablette: "një shtresë mbi rafte horizontale të shpuara ose vertikale", k2_ef_echelle: "një shtresë mbi shkallë kabllosh, mbajtëse etj.",
  ncirc: "Numri i qarqeve ngjitur (përfshirë këtë)", layers: "Numri i shtresave",
  k3_title: "Koeficienti K3 (temperatura e ambientit)", temp: "Temperatura e ambientit θ (°C)", col_temp: "θ e ambientit (°C)",
  k3_note: "Nëse temperatura mungon në tabelë, merret vlera menjëherë më e lartë.",
  neutral: "Neutër i ngarkuar (harmonikat e rendit 3): Kn = 0,84",

  ipz_formula: "Rryma e lejuar fiktive", iz_table: "Tabela e rrymave të lejuara Iz (A)", iz_isol_head: "izolimi dhe numri i përçuesve të ngarkuar (3 ose 2)",
  iz_pvc: "gomë ose PVC", iz_pr: "butil, XLPE ose EPR", iz_section: "seksioni", iz_cu: "bakër (mm²)", iz_al: "alumin (mm²)", iz_letter: "shkronja e përzgjedhjes",
  th_res: "Seksioni paraprak (ngrohja)", iz_read: "Iz e lexuar në tabelë", colkey: "Kolona",

  L: "Gjatësia e kabllos L (m)", upstream: "Rënia e tensionit në rrjedhën e sipërme (%)", network: "Furnizimi i instalimit",
  duUpMode: "Burimi i rënies së tensionit në rrjedhën e sipërme", dup_general: "Nga kablloja e furnizimit kryesor", dup_manual: "Vlerë e futur", dup_general_val: "ΔU në panelin kryesor (fundi i kabllos kryesore)",
  net_public: "Rrjeti publik i tensionit të ulët (3 % / 5 %)", net_prive: "Nënstacion privat TM/TU (6 % / 8 %)",
  usage: "Përdorimi i qarkut", us_eclairage: "Ndriçim", us_autres: "Përdorime të tjera (fuqi motorike, ngrohje…)",
  basis: "Rryma e përdorur në llogaritje", basis_IB: "IB (rryma e punës)", basis_In: "In (vlera nominale, më e sigurt)",
  limit: "ΔU maksimale e lejuar", limit_custom: "Kufi tjetër (%)", limit_custom_ph: "bosh = sipas standardit",
  du_formula: "Formula", du_b: "b = 1 në trefazor, b = 2 në njëfazor dhe në rrymë të vazhduar",
  du_rho: "ρ = 0,0225 Ω·mm²/m (bakër); 0,036 Ω·mm²/m (alumin)", du_lambda: "λ = 0,08 mΩ/m (reaktanca lineare, e papërfillshme në rrymë të vazhduar)",
  du_tries: "Provat e seksioneve", du_total_eq: "ΔU gjithsej = ΔU sipër + ΔU kabllo", col_s: "Seksioni (mm²)", col_ducable: "ΔU kabllo", col_dutotal: "ΔU gjithsej", col_verdict: "Përfundimi",
  ok: "në përputhje", nok: "jo në përputhje",
  start: "Kontrollo edhe rënien e tensionit në nisjen e motorit", id_ratio: "Inisje / In", cos_start: "cos φ në nisje", start_limit: "Kufiri në nisje (%)",
  start_res: "Në nisje", start_note: "Vlerë orientuese: edhe rënia në rrjedhën e sipërme rritet në nisje.",
  du_note: "Vlera të llogaritura me formulë: tabelat e udhëzuesit mund të ndryshojnë me disa të dhjetat e %.",

  final_s: "Seksioni i zgjedhur", reason_thermal: "i përcaktuar nga ngrohja (I'z)", reason_du: "i përcaktuar nga rënia e tensionit", reason_start: "i përcaktuar nga nisja e motorit",
  check_iz: "Kontroll", to_order: "Kablloja për porosi", pe_note: "Përçuesi PE: i njëjti seksion si fazat deri në 16 mm² bakër.",
  colours: "Ngjyrat: fazat kafe / zezë / gri, neutri blu, PE verdhë-jeshile.",
  not_checked: "Nuk kontrollohen nga CÂBLE DUO: rrymat e lidhjes së shkurtër, gjatësia maksimale e mbrojtur, selektiviteti (shih Ecodial).",
  gen_drop_note: "Rënia e tensionit në panelin kryesor (fundi i kësaj kabllo) bartet te daljet e vendosura në «Nga kablloja e furnizimit kryesor».",

  b_intro: "Fuqitë aktive P dhe fuqitë reaktive Q (Q = P × tan φ) të të gjithë marrësve mblidhen veçmas, pastaj llogaritet fuqia e dukshme S = √(P² + Q²). Fuqitë e dukshme nuk mblidhen kurrë drejtpërdrejt.",
  col_rec: "Marrësi", col_type: "Lloji", col_phase: "Faza", col_P: "P (W)", col_Q: "Q = P × tan φ (var)", total: "Gjithsej",
  ks: "Koeficienti i njëkohshmërisë Ks", ku_note: "Ku = koeficienti i përdorimit të çdo marrësi (1 = fuqi e plotë); Ks = koeficienti i njëkohshmërisë së tërësisë.",
  dc_excluded: "Qarqe me rrymë të vazhduar që nuk përfshihen në bilanc:",
  phase_title: "Rryma për fazë (marrësit njëfazorë të shpërndarë)", phase_note: "Merret rryma e fazës më të ngarkuar.",
  unbalanced: "Fazat janë të pabalancuara: kablloja kryesore përzgjidhet me rrymën e fazës më të ngarkuar. Shpërndajini më mirë marrësit njëfazorë.",
  warn_noN: "Janë lidhur marrës njëfazorë: furnizimi kryesor duhet të ketë neutër (3 faza + N).",
  warn_tri_on_mono: "Një marrës trefazor nuk mund të furnizohet nga një furnizim kryesor njëfazor.",
  b_res_I: "Rryma totale që duhet përcjellë", no_circuits: "Shtoni qarqe për të bërë bilancin e fuqisë.",
  schema_net_public: "Rrjeti publik TU", schema_net_prive: "Nënstacion TM/TU", busbar: "PKTU",

  answer: "Përgjigjja juaj", check: "Kontrollo", reveal: "Shfaq zgjidhjen",
  student_hint: "Modaliteti i nxënësit: lexoni të dhënat, klikoni në tabela për të «rrethuar» zgjedhjet dhe futni përgjigjet.",
  your_letter: "Shkronja", your_k1: "K1", your_k2: "K2", your_k3: "K3", your_k: "K", your_ib: "IB (A)", your_in: "In (A)", your_ipz: "I'z (A)", your_s: "Seksioni (mm²)", your_du: "ΔU kabllo (%)", your_dut: "ΔU gjithsej (%)", your_sf: "Seksioni përfundimtar (mm²)",
  your_P: "P gjithsej (W)", your_Q: "Q gjithsej (var)", your_S: "S (VA)", your_I: "IB (A)",

  err_ib: "IB nuk u llogarit dot: kontrolloni fuqinë dhe tensionin.",
  err_letter: "Zgjidhni një mënyrë vendosjeje në tabelën e shkronjës së përzgjedhjes.",
  err_k3: "Nuk ka vlerë K3 për këtë temperaturë dhe këtë izolim.",
  err_section: "Asnjë seksion i tabelës nuk përshtatet: rrymë shumë e lartë për këtë mënyrë vendosjeje (parashikoni kabllo paralele).",
  err_du: "Asnjë seksion nuk e plotëson rënien e tensionit: gjatësi shumë e madhe ose kufi shumë i ulët.",

  dossier_title: "Raporti i studimit për klientin", dossier_intro: "Këto të dhëna shfaqen në kopertinë. Raporti përmban skemën, bilancin e fuqisë, të gjitha llogaritjet, përmbledhjen dhe listën e materialeve.",
  client: "Klienti", address: "Adresa e kantierit", company: "Ndërmarrja", author: "Hartuar nga", reference: "Referenca", date: "Data", remarks: "Vërejtje",
  logo: "Logoja e ndërmarrjes", logo_remove: "Hiq", exp_pdf: "Eksporto në PDF", exp_html: "Eksporto në HTML", exp_print: "Printo raportin",
  pdf_desktop_only: "Eksportimi i drejtpërdrejtë në PDF gjendet në versionin për kompjuter. Këtu eksportoni në HTML, hapni skedarin dhe printojeni në PDF.",
  d_file: "Raport", d_title: "Raport i përzgjedhjes së linjave elektrike", d_toc: "Përmbajtja",
  d_s1: "Paraqitja dhe hipotezat", d_s2: "Skema njëvijore", d_s3: "Bilanci i fuqisë (metoda e Boucherot)", d_s4: "Kablloja e furnizimit kryesor",
  d_s5: "Llogaritjet e qarqeve", d_s6: "Tabela përmbledhëse", d_s7: "Lista e materialeve", d_s8: "Kufizimet e studimit",
  d_std: "Standardi i referencës: standardi francez NF C 15-100 (IEC 60364) — metoda e udhëzuesit teknik (shkronja e përzgjedhjes, koeficientët K1, K2, K3, rrymat e lejuara Iz).",
  d_rule: "Mbrojtja nga mbingarkesa: IB ≤ In ≤ Iz (me k3 për siguresat gG).", d_supply: "Furnizimi", d_du: "Rënia maksimale e lejuar e tensionit",
  d_count: "Numri i qarqeve të studiuara", d_rep: "Shenja", d_prot: "Mbrojtja", d_desig: "Emërtimi i kabllos", d_cables: "Kabllot", d_total_len: "Gjatësia totale",
  d_note_margin: "Gjatësitë e llogaritjes: parashikoni rezervë për lidhjet dhe mbetjet.", d_protections: "Pajisjet mbrojtëse", d_qty: "Sasia",
  d_generated: "Dokument i krijuar me CÂBLE DUO",

  help_title: "Udhëzimet e CÂBLE DUO",
  update_available: "Version i ri në dispozicion:", update_dl: "Shkarko",
  saved: "Skedari u ruajt", opened: "Projekti u hap", bad_file: "Ky skedar nuk është projekt CÂBLE DUO.",
  print_sujet: "Fleta e nxënësit", print_corrige: "Zgjidhja",
  credit: "Program mësimor i lirë i krijuar nga Jacques Branas",
  ex_petrin: "Brumëzuese (motor njëfazor)", ex_four24: "Furrë pice trefazore 24 kW", ex_moteur: "Motor 7,5 kuaj fuqi", ex_fourmono: "Furrë njëfazore 4,5 kW",
  rt_motor3: "Motor trefazor", rt_motor1: "Motor njëfazor", rt_heat3: "Ngrohje / furrë trefazore", rt_heat1: "Ngrohje / furrë njëfazore", rt_light: "Ndriçim", rt_socket: "Priza", rt_other: "Marrës tjetër",
  study_kind: "Lloji i studimit", kind_install: "Instalim i plotë", kind_single: "Një marrës i vetëm",
  kind_install_tip: "Skema njëvijore, furnizimi kryesor (bilanci Boucherot) dhe disa marrës në degëzim",
  kind_single_tip: "Studimi i një qarku të vetëm, pa furnizim kryesor sipër",
  view_schema: "Skema njëvijore", schema_sub: "Pika e nisjes së studimit", add_receiver: "+ Shto një marrës",
  schema_hint: "Shtoni marrësit në degëzim me butonin +, pastaj klikoni një dalje (ose Q0 / W0) për të hapur studimin e saj.",
  schema_hint_single: "Studim i një marrësi: klikoni daljen për të hapur studimin e saj.",
  k2_extra: "Raste të veçanta të koeficientit K2 (për t'u shënuar)", col_coef: "Koeficienti",
  k2_multi: "Kabllo të vendosura në disa shtresa", k2_l2: "2 shtresa", k2_l3: "3 shtresa", k2_l45: "4 ose 5 shtresa",
  k2_over9: "Më shumë se 9 qarqe ose kabllo shumëpërçuese ngjitur",
  k2_over9_note: "Mbi 9: asnjë zvogëlim shtesë (mbahet vlera e kolonës 9), përveç kabllove të futura ose të ngujuara (kolonat 12, 16, 20).",
  layers_word: "shtresa", k2_col_more: "kolona 12, 16 ose 20 e tabelës", k2_col9: "mbahet vlera e kolonës 9",
  del_receiver: "Fshi këtë marrës", pick_title: "Shto një marrës në degëzim",
  pick_intro: "Zgjidhni llojin e marrësit: shtohet në zbarrë me vlera të zakonshme, që mund t'i ndryshoni në studimin e tij.",
  rec_added: "Marrësi u shtua", set_wire: "Ngjyra e vijave të skemës", new_title: "Projekt i ri",
  confirm_single: "Studimi i një marrësi të vetëm ruan vetëm qarkun e zgjedhur (ose të parin). Të vazhdohet?",
  help_new: "<h3>Fillimi i një studimi</h3><p>«I ri» ofron dy lloje studimi. <b>Instalim i plotë</b>: nisemi nga <b>skema njëvijore</b>; butoni <b>+</b> shton një marrës në degëzim mbi zbarrë (motor, ngrohje, ndriçim, priza…) pa vizatuar asgjë. Një klikim mbi një dalje hap studimin e saj, një klikim mbi Q0 / W0 hap furnizimin kryesor. <b>Një marrës i vetëm</b>: studim i një qarku pa furnizim kryesor. Lloji i studimit ndryshohet edhe në shiritin e majtë.</p><h3>Raste të veçanta të K2</h3><p>Nën tabelën K2, shënoni «disa shtresa» (× 0,80, 0,73 ose 0,70) ose «më shumë se 9 kabllo»: llogaritja e merr parasysh automatikisht dhe formula e shpjegon K2.</p><h3>Cilësimet</h3><p>Si te LUX DUO: gjuha (12 gjuhë), tema, madhësia e tekstit, qoshet, ngjyrat e butonave dhe të skemës, sfondi, panelet, shiriti i sipërm, letra dhe butonat në reliev.</p>",
  ex_project: "Piceri — ushtrim për përzgjedhjen e kabllove",
  ex_client: "Piceri (ushtrim klase)",
  ex_general_st: "Paneli kryesor i picerisë furnizohet me 3 faza + neutër 400 V nga paneli i matësave me një kabllo U-1000 R2V mbi kanal kabllosh të shpuar (vetëm), L = 30 m, θ = 30 °C.",
  ex_four24_st: "Furrë pice trefazore: 24 kW | 400 V | 50 Hz, lidhje 3N AC. Kabllo XLPE mbi kanal kabllosh të shpuar me 4 kabllo të tjera (5 gjithsej), θ = 45 °C.",
  ex_petrin_st: "Motori njëfazor i brumëzueses: etiketa 4 kW, 230 V, 22,41 A, cos φ = 0,97. Kabllo PVC me 2 përçues të ngarkuar, në tub brenda murit, vetëm, θ = 30 °C. I lidhur në fazën L2.",
  ex_moteur_st: "Motor asinkron trefazor 7,5 kuaj fuqi, η = 80 %, cos φ = 0,85, Inisje = 7 × In. Kabllo PVC mbi kanal kabllosh të shpuar, 5 kabllo ngjitur, θ = 40 °C, L = 70 m. Rënia e tensionit sipër: 2,1 %.",
  ex_fourmono_st: "Furrë njëfazore 4,5 kW në fazën L1. Kabllo XLPE e futur vetëm drejtpërdrejt në material izolues, θ = 40 °C, L = 85 m. Rënia e tensionit sipër: 2,1 %.",
  notice_online: "Udhëzimet e plota me figura (në internet, me version PDF)",
  help_html: `
    <h3>Metoda (standardi francez NF C 15-100, IEC 60364)</h3>
    <ol>
      <li><b>Rryma e punës IB</b>: P = U·I·cos φ në njëfazor, P = √3·U·I·cos φ në trefazor. Për motorin, etiketa jep fuqinë e dobishme: P<sub>th</sub> = P<sub>d</sub> / η.</li>
      <li><b>Mbrojtja</b>: vlera standarde In ≥ IB (ose rregullimi Ir). Rregulli: <b>IB ≤ In ≤ Iz</b>.</li>
      <li><b>Kablloja</b>: përçuesi (bakër / alumin), izolimi (PVC / XLPE), përçuesit e ngarkuar (2 në njëfazor, 3 në trefazor).</li>
      <li><b>Shkronja e përzgjedhjes</b> (B, C, E, F) sipas mënyrës së vendosjes.</li>
      <li><b>Koeficientët K1</b> (vendosja), <b>K2</b> (grupimi), <b>K3</b> (temperatura); K = K1 × K2 × K3.</li>
      <li><b>I'z = In / K</b> (× k3 për siguresat gG), pastaj seksioni i parë me Iz ≥ I'z.</li>
      <li><b>Rënia e tensionit</b>: ΔU = b (ρ L / S cos φ + λ L sin φ) I, plus rënia sipër. Kufijtë: 3 % ndriçim, 5 % përdorime të tjera (rrjet publik); 6 % dhe 8 % (nënstacion privat).</li>
      <li><b>Kablloja për porosi</b>: p.sh. U-1000 R2V 5G10 = 5 përçues, njëri verdhë-jeshil (G), 10 mm².</li>
    </ol>
    <h3>Dy modalitetet</h3>
    <p><b>Modaliteti i llogaritjes</b>: shfaqen të gjitha rezultatet dhe tabelat e theksuara. <b>Modaliteti i nxënësit</b>: të dhënat janë të kyçura; nxënësi klikon në tabela për të «rrethuar» zgjedhjet, fut përgjigjet, klikon «Kontrollo» dhe mund të shohë zgjidhjen hap pas hapi.</p>
    <h3>Raporti për klientin dhe printimi</h3>
    <p>«Raporti për klientin» krijon një raport të plotë: kopertinë me logon tuaj, hipoteza, skemë, bilanc fuqie, llogaritje, përmbledhje dhe listë materialesh (PDF në versionin për kompjuter, HTML kudo). «Printo» jep zgjidhjen në modalitetin e llogaritjes dhe fletën e ushtrimit në modalitetin e nxënësit.</p>
    <h3>Kufizimet</h3>
    <p>Tabelat vijnë nga udhëzuesi teknik i përdorur në klasë. Nuk përfshihen: vendosja nën tokë (shkronja D), llogaritja e lidhjeve të shkurtra, gjatësia maksimale e mbrojtur dhe selektiviteti — për këto përdorni Ecodial (Schneider Electric).</p>`
};
