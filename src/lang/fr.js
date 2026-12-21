/* CÂBLE DUO — textes de l'interface : français */
window.I18N = window.I18N || {};
window.I18N.fr = {
  subtitle: "Dimensionnement des câbles et vérification de la chute de tension",
  btn_new: "Nouveau", btn_open: "Ouvrir", btn_save: "Enregistrer", btn_print: "Imprimer", btn_dossier: "Dossier client", btn_colors: "Couleurs",
  btn_examples: "Exemple : pizzeria", btn_help: "Notice", cancel: "Annuler",
  mode_calc: "Mode calcul", mode_student: "Mode élève",
  mode_calc_tip: "Tous les résultats sont affichés (correction)", mode_student_tip: "L'élève saisit ses réponses et les fait vérifier",
  project_name: "Nom du projet", my_project: "Mon projet", circuits: "Circuits (départs)",
  general: "Alimentation générale", general_sub: "Bilan de puissance et câble d'arrivée",
  add_circuit: "+ Nouveau circuit", dup: "Dupliquer", del: "Supprimer", confirm_del: "Supprimer ce circuit ?",
  confirm_new: "Remplacer le projet actuel ? S'il n'est pas enregistré, il sera perdu.", new_circuit: "Nouveau circuit",
  summary: "Récapitulatif du projet", sum_circuit: "Circuit", sum_s: "Section", sum_du: "ΔU totale", sum_cable: "Câble",
  statement: "Énoncé (texte libre pour les élèves)", statement_ph: "Ex. : le four est alimenté depuis le TGBT par un câble posé sur chemin de câbles perforé…",
  auto_statement: "Données de l'exercice",

  s1: "Le récepteur et son courant d'emploi IB", s2: "La protection du circuit", s3: "Le câble (choix industriel)",
  s4: "Le mode de pose : lettre de sélection", s5: "Les facteurs de correction K1, K2, K3", s6: "Le courant I'z et la section (échauffement)",
  s7: "La vérification de la chute de tension", s8: "Le résultat : section retenue et câble à commander",
  sB: "Bilan de puissance : méthode de Boucherot", schema: "Schéma unifilaire de l'installation",

  name: "Nom du circuit", supply: "Alimentation",
  sup_mono: "Monophasé (phase + neutre)", sup_tri: "Triphasé sans neutre (3 phases)", sup_triN: "Triphasé avec neutre (3 phases + N)", sup_dc: "Courant continu",
  voltage: "Tension U (V)", voltage_tip_mono: "tension simple, en général 230 V", voltage_tip_tri: "tension composée, en général 400 V",
  phase: "Phase de raccordement",
  load: "Type de récepteur", load_resistif: "Résistif (four, chauffage)", load_moteur: "Moteur", load_eclairage: "Éclairage", load_autre: "Autre usage",
  pmode: "Donnée connue", pm_P: "Puissance P", pm_S: "Puissance apparente S (kVA)", pm_IB: "Courant lu sur la plaque",
  power: "Puissance", unit_ch: "ch (CV) = 736 W", useful: "Puissance utile (sur l'arbre du moteur) : tenir compte du rendement",
  eta: "Rendement η (%)", cosphi: "Facteur de puissance cos φ", ib_value: "Courant (A)",

  prot: "Appareil de protection", prot_disj: "Disjoncteur (calibre normalisé)", prot_fus: "Fusible gG", prot_reg: "Disjoncteur réglable / disjoncteur moteur (réglage Ir)",
  dev_disj: "Disjoncteur", dev_fus: "Fusible gG", dev_reg: "Disjoncteur réglable",
  ir: "Réglage Ir (A)", ir_tip: "vide = réglé sur IB", rule: "Règle : IB ≤ In ≤ Iz",
  k3fus_note: "Avec un fusible gG, on multiplie In par k3 (1,31 si In < 16 A ; 1,10 si In ≥ 16 A).", ratings: "Calibres normalisés",

  cable_word: "Câble", cable_table: "Tableau de choix des câbles du commerce", col_cable: "Câble", col_ame: "Âme", col_isol: "Isolant", col_type: "Constitution", col_usage: "Utilisation", col_sections: "Sections",
  generic: "Câble non précisé (je choisis l'âme et l'isolant)",
  ame: "Âme", ame_Cu: "Cuivre", ame_Al: "Aluminium", isol: "Isolant", isol_PVC: "PVC (polychlorure de vinyle)", isol_PR: "PR (polyéthylène réticulé) / EPR", isol_PR_short: "PR", isol_ELAST: "Élastomère (caoutchouc)",
  pe: "Conducteur de protection PE dans le câble (vert/jaune)",
  loaded: "Conducteurs chargés", loaded_note: "Monophasé et continu : 2 conducteurs chargés. Triphasé : 3 (le neutre n'est pas compté).",
  t_multi: "multiconducteur", t_both: "multi ou monoconducteur", t_mono_conduit: "conducteurs isolés (sous conduit)",
  u_r2v: "Le plus courant en installation fixe : apparent, chemin de câbles, conduit, enterré sous fourreau",
  u_ar2v: "Fortes sections (alimentations, colonnes) : moins cher et plus léger que le cuivre",
  u_h07v: "Fils de câblage sous conduit ou goulotte (U = rigide jusqu'à 6 mm², R = câblé à partir de 10 mm²)",
  u_h07rnf: "Câble souple pour appareils mobiles, chantiers, raccordement de machines",
  u_frn05: "Petites sections en installation fixe (anciennes installations, tertiaire)",

  letter_table: "Tableau de la lettre de sélection", col_elem: "Type d'éléments conducteurs", col_pose: "Mode de pose", col_letter: "Lettre",
  el_cond_multi: "Conducteurs et câbles multiconducteurs", el_multi: "Câbles multiconducteurs", el_mono: "Câbles monoconducteurs",
  b_conduit: "sous conduit, profilé ou goulotte, en apparent ou encastré", b_vide: "sous vide de construction, faux plafond", b_caniveau: "sous caniveau, moulures, plinthes, chambranles",
  c_apparent: "en apparent contre mur ou plafond", c_chemin_np: "sur chemin de câbles ou tablettes non perforées",
  e_echelle: "sur échelles, corbeaux, chemin de câbles perforé", e_espace: "fixés en apparent, espacés de la paroi", e_suspendu: "câbles suspendus",
  f_echelle: "sur échelles, corbeaux, chemin de câbles perforé", f_espace: "fixés en apparent, espacés de la paroi", f_suspendu: "câbles suspendus",
  click_row: "Cliquez sur la ligne qui correspond à la pose.", letter_res: "Lettre de sélection",

  k1_title: "Facteur K1 (mode de pose)", col_case: "Cas d'installation",
  k1_isol_direct: "câbles dans des produits encastrés directement dans des matériaux thermiquement isolants",
  k1_isol_conduit: "conduits encastrés dans des matériaux thermiquement isolants", k1_multi: "câbles multiconducteurs",
  k1_vide: "vides de construction et caniveaux", k1_plafond: "pose sous plafond", k1_autres: "autres cas",
  k2_title: "Facteur K2 (groupement de circuits jointifs)", col_disp: "Disposition des câbles jointifs", k2_ncirc: "Nombre de circuits ou de câbles multiconducteurs",
  k2_noyes: "encastrés ou noyés dans les parois", k2_c_mur: "simple couche sur les murs, les planchers ou tablettes non perforées", k2_c_plafond: "simple couche au plafond",
  k2_ef_tablette: "simple couche sur des tablettes horizontales perforées ou verticales", k2_ef_echelle: "simple couche sur des échelles à câbles, corbeaux, etc.",
  ncirc: "Nombre de circuits jointifs (circuit étudié compris)", layers: "Nombre de couches", layers_note: "Plusieurs couches : × 0,80 (2 couches), × 0,73 (3), × 0,70 (4 ou 5).",
  k2_no_more: "Au-delà de 9 câbles : pas de réduction supplémentaire.",
  k3_title: "Facteur K3 (température ambiante)", temp: "Température ambiante θ (°C)", col_temp: "θ ambiante (°C)",
  k3_note: "Température absente du tableau : on prend la valeur immédiatement supérieure.",
  neutral: "Neutre chargé (harmoniques de rang 3) : Kn = 0,84",

  ipz_formula: "Courant admissible fictif", iz_table: "Tableau des courants admissibles Iz (A)", iz_isol_head: "isolant et nombre de conducteurs chargés (3 ou 2)",
  iz_pvc: "caoutchouc ou PVC", iz_pr: "butyle ou PR ou éthylène PR", iz_section: "section", iz_cu: "cuivre (mm²)", iz_al: "aluminium (mm²)", iz_letter: "lettre de sélection",
  th_res: "Section provisoire (échauffement)", iz_read: "Iz lu dans le tableau", colkey: "Colonne",

  L: "Longueur du câble L (m)", upstream: "Chute de tension en amont ΔU amont (%)", network: "Alimentation de l'installation",
  duUpMode: "Origine de la chute de tension en amont", dup_general: "Issue du câble d'alimentation générale", dup_manual: "Valeur saisie", dup_general_val: "ΔU au TGBT (fin du câble général)",
  net_public: "Réseau public basse tension (3 % / 5 %)", net_prive: "Poste HTA/BT privé (6 % / 8 %)",
  usage: "Usage du circuit", us_eclairage: "Éclairage", us_autres: "Autres usages (force motrice, chauffage…)",
  basis: "Courant utilisé pour le calcul", basis_IB: "IB (courant d'emploi)", basis_In: "In (calibre, plus sécuritaire)",
  limit: "ΔU maximale admise", limit_custom: "Autre limite (%)", limit_custom_ph: "vide = selon la norme",
  du_formula: "Formule", du_b: "b = 1 en triphasé, b = 2 en monophasé et en continu",
  du_rho: "ρ = 0,0225 Ω·mm²/m (cuivre) ; 0,036 Ω·mm²/m (aluminium)", du_lambda: "λ = 0,08 mΩ/m (réactance linéique, négligée en continu)",
  du_tries: "Essais de sections", du_total_eq: "ΔU totale = ΔU amont + ΔU câble", col_s: "Section (mm²)", col_ducable: "ΔU câble", col_dutotal: "ΔU totale", col_verdict: "Verdict",
  ok: "conforme", nok: "non conforme",
  start: "Vérifier aussi la chute de tension au démarrage du moteur", id_ratio: "Id / In", cos_start: "cos φ au démarrage", start_limit: "Limite au démarrage (%)",
  start_res: "Au démarrage", start_note: "Valeur indicative : la chute en amont augmente aussi au démarrage.",
  du_note: "Valeurs calculées par la formule : les tableaux du guide peuvent différer de quelques dixièmes de %.",

  final_s: "Section retenue", reason_thermal: "imposée par l'échauffement (I'z)", reason_du: "imposée par la chute de tension", reason_start: "imposée par le démarrage du moteur",
  check_iz: "Vérification", to_order: "Câble à commander", pe_note: "Conducteur PE : même section que les phases jusqu'à 16 mm² en cuivre.",
  colours: "Couleurs : phases marron / noir / gris, neutre bleu, PE vert-jaune.",
  not_checked: "Non vérifié par CÂBLE DUO : courants de court-circuit, longueur maximale protégée, sélectivité (voir Ecodial).",
  gen_drop_note: "La chute de tension au TGBT (fin de ce câble) est reportée sur les départs réglés sur « Issue du câble d'alimentation générale ».",

  b_intro: "On additionne séparément les puissances actives P et les puissances réactives Q (Q = P × tan φ) de tous les récepteurs, puis on calcule la puissance apparente S = √(P² + Q²). On n'additionne jamais directement les puissances apparentes.",
  col_rec: "Récepteur", col_type: "Type", col_phase: "Phase", col_P: "P (W)", col_Q: "Q = P × tan φ (var)", total: "Total",
  ks: "Coefficient de simultanéité Ks", ku_note: "Ku = coefficient d'utilisation de chaque récepteur (1 = pleine puissance) ; Ks = coefficient de simultanéité de l'ensemble.",
  dc_excluded: "Circuits en courant continu non comptés dans le bilan :",
  phase_title: "Courant par phase (récepteurs monophasés répartis)", phase_note: "On retient le courant de la phase la plus chargée.",
  unbalanced: "Les phases sont déséquilibrées : le câble général est dimensionné avec le courant de la phase la plus chargée. Pensez à mieux répartir les récepteurs monophasés.",
  warn_noN: "Des récepteurs monophasés sont raccordés : l'alimentation générale doit comporter le neutre (3 phases + N).",
  warn_tri_on_mono: "Un récepteur triphasé ne peut pas être alimenté par une alimentation générale monophasée.",
  b_res_I: "Intensité totale à transporter", no_circuits: "Ajoutez des circuits pour faire le bilan de puissance.",
  schema_net_public: "Réseau public BT", schema_net_prive: "Poste HTA/BT", busbar: "TGBT",

  answer: "Votre réponse", check: "Vérifier", reveal: "Voir la correction",
  student_hint: "Mode élève : lisez les données, cliquez dans les tableaux pour « entourer » vos choix et saisissez vos réponses.",
  your_letter: "Lettre", your_k1: "K1", your_k2: "K2", your_k3: "K3", your_k: "K", your_ib: "IB (A)", your_in: "In (A)", your_ipz: "I'z (A)", your_s: "Section (mm²)", your_du: "ΔU câble (%)", your_dut: "ΔU totale (%)", your_sf: "Section finale (mm²)",
  your_P: "P totale (W)", your_Q: "Q totale (var)", your_S: "S (VA)", your_I: "IB (A)",

  err_ib: "Le courant IB n'a pas pu être calculé : vérifiez la puissance et la tension.",
  err_letter: "Choisissez un mode de pose dans le tableau de la lettre de sélection.",
  err_k3: "Pas de valeur de K3 pour cette température et cet isolant.",
  err_section: "Aucune section du tableau ne convient : courant trop élevé pour ce mode de pose (prévoir des câbles en parallèle).",
  err_du: "Aucune section ne respecte la chute de tension : longueur trop grande ou limite trop basse.",

  colors_title: "Couleurs de l'interface", c_presets: "Thèmes prêts à l'emploi", c_primary: "Couleur principale", c_accent: "Couleur d'accent", c_dark: "Thème sombre", c_reset: "Couleurs d'origine",
  pr_cuivre: "Bleu et cuivre", pr_vert: "Vert énergie", pr_rouge: "Gris et rouge", pr_violet: "Violet", pr_anthracite: "Anthracite et jaune", pr_ocean: "Océan",

  dossier_title: "Dossier d'étude pour le client", dossier_intro: "Ces informations apparaissent sur la page de garde. Le dossier reprend le schéma, le bilan de puissance, toutes les notes de calcul, le récapitulatif et la liste du matériel.",
  client: "Client", address: "Adresse du chantier", company: "Entreprise", author: "Rédigé par", reference: "Référence", date: "Date", remarks: "Remarques",
  logo: "Logo de l'entreprise", logo_remove: "Retirer", exp_pdf: "Exporter en PDF", exp_html: "Exporter en HTML", exp_print: "Imprimer le dossier",
  pdf_desktop_only: "L'export PDF direct est disponible dans la version de bureau. Ici, exportez en HTML puis ouvrez le fichier et imprimez-le en PDF.",
  d_file: "Dossier", d_title: "Dossier de dimensionnement des canalisations électriques", d_toc: "Sommaire",
  d_s1: "Présentation et hypothèses", d_s2: "Schéma unifilaire", d_s3: "Bilan de puissance (méthode de Boucherot)", d_s4: "Câble d'alimentation générale",
  d_s5: "Notes de calcul des circuits", d_s6: "Tableau récapitulatif", d_s7: "Liste du matériel", d_s8: "Limites de l'étude",
  d_std: "Norme de référence : NF C 15-100 — méthode du guide technique (lettre de sélection, facteurs K1, K2, K3, courants admissibles Iz).",
  d_rule: "Protection contre les surcharges : IB ≤ In ≤ Iz (avec k3 pour les fusibles gG).", d_supply: "Alimentation", d_du: "Chute de tension maximale admise",
  d_count: "Nombre de circuits étudiés", d_rep: "Repère", d_prot: "Protection", d_desig: "Désignation du câble", d_cables: "Câbles", d_total_len: "Longueur totale",
  d_note_margin: "Longueurs de calcul : prévoir une marge pour les raccordements et les chutes.", d_protections: "Appareils de protection", d_qty: "Quantité",
  d_generated: "Document généré par CÂBLE DUO",

  help_title: "Notice de CÂBLE DUO",
  update_available: "Nouvelle version disponible :", update_dl: "Télécharger",
  saved: "Fichier enregistré", opened: "Projet ouvert", bad_file: "Ce fichier n'est pas un projet CÂBLE DUO.",
  print_sujet: "Sujet élève", print_corrige: "Corrigé",
  credit: "Logiciel pédagogique libre créé par Jacques Branas",
  ex_petrin: "Pétrin (moteur monophasé)", ex_four24: "Four à pizza triphasé 24 kW", ex_moteur: "Moteur 7,5 ch", ex_fourmono: "Four monophasé 4,5 kW",
  rt_motor3: "Moteur triphasé",
  rt_motor1: "Moteur monophasé",
  rt_heat3: "Chauffage / four triphasé",
  rt_heat1: "Chauffage / four monophasé",
  rt_light: "Éclairage",
  rt_socket: "Prises de courant",
  rt_other: "Autre récepteur",
  study_kind: "Type d'étude",
  kind_install: "Installation complète",
  kind_single: "Un seul récepteur",
  kind_install_tip: "Schéma unifilaire, alimentation générale (bilan de Boucherot) et plusieurs récepteurs en dérivation",
  kind_single_tip: "Étude d'un seul circuit, sans alimentation générale au-dessus",
  view_schema: "Schéma unifilaire",
  schema_sub: "Point de départ de l'étude",
  add_receiver: "+ Ajouter un récepteur",
  schema_hint: "Ajoutez les récepteurs en dérivation avec le bouton +, puis cliquez sur un départ (ou sur Q0 / W0) pour ouvrir son étude.",
  schema_hint_single: "Étude d'un seul récepteur : cliquez sur le départ pour ouvrir son étude.",
  k2_extra: "Cas particuliers du facteur K2 (à cocher)",
  col_coef: "Coefficient",
  k2_multi: "Câbles posés en plusieurs couches",
  k2_l2: "2 couches",
  k2_l3: "3 couches",
  k2_l45: "4 ou 5 couches",
  k2_over9: "Plus de 9 circuits ou câbles multiconducteurs jointifs",
  k2_over9_note: "Au-delà de 9 : pas de réduction supplémentaire (on garde la valeur de la colonne 9), sauf pour les câbles encastrés ou noyés (colonnes 12, 16, 20).",
  layers_word: "couches",
  k2_col_more: "colonne 12, 16 ou 20 du tableau",
  k2_col9: "on garde la valeur de la colonne 9",
  del_receiver: "Supprimer ce récepteur",
  pick_title: "Ajouter un récepteur en dérivation",
  pick_intro: "Choisissez le type de récepteur : il est ajouté sur le jeu de barres avec des valeurs courantes, que vous modifierez dans son étude.",
  rec_added: "Récepteur ajouté",
  set_wire: "Couleur des traits du schéma",
  new_title: "Nouveau projet",
  confirm_single: "Une étude d'un seul récepteur ne garde que le circuit sélectionné (ou le premier). Continuer ?",
  help_new: "<h3>Démarrer une étude</h3><p>« Nouveau » propose deux types d'étude. <b>Installation complète</b> : on part du <b>schéma unifilaire</b> ; le bouton <b>+</b> ajoute un récepteur en dérivation sur le jeu de barres (moteur, chauffage, éclairage, prises…), sans rien dessiner. Un clic sur un départ ouvre son étude, un clic sur Q0 / W0 ouvre l'alimentation générale. <b>Un seul récepteur</b> : étude d'un circuit seul, sans alimentation générale. Le type d'étude se change aussi dans la barre de gauche.</p><h3>Cas particuliers de K2</h3><p>Sous le tableau K2, cochez « plusieurs couches » (× 0,80, 0,73 ou 0,70) ou « plus de 9 câbles » : le calcul en tient compte automatiquement et la formule détaille K2.</p><h3>Réglages</h3><p>Comme dans LUX DUO : langue (12 langues), thème, taille du texte, coins, couleurs des boutons et du schéma, fond, panneaux, bandeau, papier et boutons en relief.</p>",
  ex_project: "Pizzeria — TD dimensionnement câbles",
  ex_client: "Pizzeria (exemple de TD)",
  ex_general_st: "Le TGBT de la pizzeria est alimenté en 3 phases + neutre 400 V depuis le tableau de comptage par un câble U-1000 R2V posé sur chemin de câbles perforé (seul), L = 30 m, θ = 30 °C.",
  ex_four24_st: "Four à pizza triphasé : 24 kW | 400 V | 50 Hz, raccordement 3N AC. Câble PR posé sur chemin de câbles perforé avec 4 autres câbles (5 en tout), θ = 45 °C.",
  ex_petrin_st: "Moteur monophasé du pétrin : plaque 4 kW, 230 V, 22,41 A, cos φ = 0,97. Câble PVC 2 conducteurs chargés, encastré dans le mur sous conduit, cheminant seul, θ = 30 °C. Branché sur la phase L2.",
  ex_moteur_st: "Moteur asynchrone triphasé 7,5 ch, η = 80 %, cos φ = 0,85, Id = 7 × In. Câble PVC sur chemin de câbles perforé, 5 câbles jointifs, θ = 40 °C, L = 70 m. Chute de tension en amont : 2,1 %.",
  ex_fourmono_st: "Four monophasé 4,5 kW branché sur la phase L1. Câble PR encastré seul (directement dans un matériau isolant), θ = 40 °C, L = 85 m. Chute de tension en amont : 2,1 %.",
  notice_online: "Notice complète illustrée (en ligne, avec version PDF)",
  help_html: `
    <h3>La méthode (NF C 15-100)</h3>
    <ol>
      <li><b>Courant d'emploi IB</b> : P = U·I·cos φ en monophasé, P = √3·U·I·cos φ en triphasé. Pour un moteur, la plaque donne la puissance utile : P<sub>a</sub> = P<sub>u</sub> / η.</li>
      <li><b>Protection</b> : calibre normalisé In ≥ IB (ou réglage Ir). Règle : <b>IB ≤ In ≤ Iz</b>.</li>
      <li><b>Câble</b> : âme (cuivre / aluminium), isolant (PVC / PR), conducteurs chargés (2 en mono, 3 en tri).</li>
      <li><b>Lettre de sélection</b> (B, C, E, F) selon le mode de pose.</li>
      <li><b>Facteurs K1</b> (pose), <b>K2</b> (circuits jointifs), <b>K3</b> (température) ; K = K1 × K2 × K3.</li>
      <li><b>I'z = In / K</b> (× k3 pour les fusibles gG), puis première section dont Iz ≥ I'z.</li>
      <li><b>Chute de tension</b> : ΔU = b (ρ L / S cos φ + λ L sin φ) I, plus la chute en amont. Limites : 3 % éclairage, 5 % autres usages (réseau public) ; 6 % et 8 % (poste privé).</li>
      <li><b>Câble à commander</b> : par exemple U-1000 R2V 5G10 = 5 conducteurs dont un vert/jaune (G) de 10 mm².</li>
    </ol>
    <h3>L'alimentation générale</h3>
    <p>Dans la barre de gauche, « Alimentation générale » fait le <b>bilan de puissance par la méthode de Boucherot</b> : on additionne les puissances actives P et réactives Q de tous les départs (avec Ku et Ks), puis S = √(P² + Q²) et I = S / (√3 U). Les récepteurs monophasés sont répartis sur L1, L2, L3 : le câble général est dimensionné avec la phase la plus chargée. Le schéma unifilaire se dessine tout seul. La chute de tension à la fin du câble général peut être reportée automatiquement sur chaque départ.</p>
    <h3>Les deux modes</h3>
    <p><b>Mode calcul</b> : tous les résultats et les tableaux surlignés s'affichent (correction). <b>Mode élève</b> : les données sont figées ; l'élève clique dans les tableaux pour « entourer » ses choix, saisit ses réponses, clique sur « Vérifier » et peut demander la correction étape par étape. Préparez l'exercice en mode calcul, enregistrez-le, puis donnez le fichier aux élèves.</p>
    <h3>Dossier client et impression</h3>
    <p>« Dossier client » produit un dossier complet : page de garde avec votre logo, hypothèses, schéma, bilan de puissance, notes de calcul, récapitulatif et liste du matériel (PDF dans la version de bureau, HTML partout). « Imprimer » donne un corrigé en mode calcul et un sujet en mode élève.</p>
    <h3>Couleurs et langues</h3>
    <p>« Couleurs » propose des thèmes, deux couleurs au choix et un thème sombre. Sept langues : français, anglais, espagnol, portugais, italien, allemand, grec.</p>
    <h3>Limites</h3>
    <p>Tableaux du guide technique utilisé en classe : à vérifier avec l'édition 2024 de la NF C 15-100-1. Pas de pose enterrée (lettre D), ni de calcul des courts-circuits, de longueur maximale protégée ou de sélectivité : utiliser Ecodial (Schneider Electric).</p>`
};
