/* CÂBLE DUO — textos de la interfaz: español */
window.I18N = window.I18N || {};
window.I18N.es = {
  subtitle: "Dimensionamiento de cables y verificación de la caída de tensión",
  btn_new: "Nuevo", btn_open: "Abrir", btn_save: "Guardar", btn_print: "Imprimir", btn_dossier: "Informe cliente", btn_colors: "Colores",
  btn_examples: "Ejemplo: pizzería", btn_help: "Manual", cancel: "Cancelar",
  mode_calc: "Modo cálculo", mode_student: "Modo alumno",
  mode_calc_tip: "Se muestran todos los resultados (corrección)", mode_student_tip: "El alumno introduce sus respuestas y las comprueba",
  project_name: "Nombre del proyecto", my_project: "Mi proyecto", circuits: "Circuitos (salidas)",
  general: "Alimentación general", general_sub: "Balance de potencia y cable de acometida",
  add_circuit: "+ Nuevo circuito", dup: "Duplicar", del: "Eliminar", confirm_del: "¿Eliminar este circuito?",
  confirm_new: "¿Reemplazar el proyecto actual? Si no está guardado, se perderá.", new_circuit: "Nuevo circuito",
  summary: "Resumen del proyecto", sum_circuit: "Circuito", sum_s: "Sección", sum_du: "ΔU total", sum_cable: "Cable",
  statement: "Enunciado (texto libre para los alumnos)", statement_ph: "Ej.: el horno se alimenta desde el cuadro general por un cable en bandeja perforada…",
  auto_statement: "Datos del ejercicio",

  s1: "El receptor y su corriente de empleo IB", s2: "La protección del circuito", s3: "El cable (elección comercial)",
  s4: "El modo de instalación: letra de selección", s5: "Los factores de corrección K1, K2, K3", s6: "La corriente I'z y la sección (calentamiento)",
  s7: "La verificación de la caída de tensión", s8: "El resultado: sección elegida y cable a pedir",
  sB: "Balance de potencia: método de Boucherot", schema: "Esquema unifilar de la instalación",

  name: "Nombre del circuito", supply: "Alimentación",
  sup_mono: "Monofásica (fase + neutro)", sup_tri: "Trifásica sin neutro (3 fases)", sup_triN: "Trifásica con neutro (3 fases + N)", sup_dc: "Corriente continua",
  voltage: "Tensión U (V)", voltage_tip_mono: "tensión simple, normalmente 230 V", voltage_tip_tri: "tensión compuesta, normalmente 400 V",
  phase: "Fase de conexión",
  load: "Tipo de receptor", load_resistif: "Resistivo (horno, calefacción)", load_moteur: "Motor", load_eclairage: "Alumbrado", load_autre: "Otro uso",
  pmode: "Dato conocido", pm_P: "Potencia P", pm_S: "Potencia aparente S (kVA)", pm_IB: "Corriente de la placa",
  power: "Potencia", unit_ch: "CV = 736 W", useful: "Potencia útil (en el eje del motor): tener en cuenta el rendimiento",
  eta: "Rendimiento η (%)", cosphi: "Factor de potencia cos φ", ib_value: "Corriente (A)",

  prot: "Aparato de protección", prot_disj: "Interruptor automático (calibre normalizado)", prot_fus: "Fusible gG", prot_reg: "Automático regulable / guardamotor (ajuste Ir)",
  dev_disj: "Interruptor automático", dev_fus: "Fusible gG", dev_reg: "Automático regulable",
  ir: "Ajuste Ir (A)", ir_tip: "vacío = ajustado a IB", rule: "Regla: IB ≤ In ≤ Iz",
  k3fus_note: "Con un fusible gG, In se multiplica por k3 (1,31 si In < 16 A; 1,10 si In ≥ 16 A).", ratings: "Calibres normalizados",

  cable_word: "Cable", cable_table: "Tabla de elección de cables comerciales", col_cable: "Cable", col_ame: "Conductor", col_isol: "Aislamiento", col_type: "Constitución", col_usage: "Uso", col_sections: "Secciones",
  generic: "Cable no especificado (elijo conductor y aislamiento)",
  ame: "Conductor", ame_Cu: "Cobre", ame_Al: "Aluminio", isol: "Aislamiento", isol_PVC: "PVC (policloruro de vinilo)", isol_PR: "XLPE (polietileno reticulado) / EPR", isol_PR_short: "XLPE", isol_ELAST: "Elastómero (goma)",
  pe: "Conductor de protección PE en el cable (verde/amarillo)",
  loaded: "Conductores cargados", loaded_note: "Monofásica y continua: 2 conductores cargados. Trifásica: 3 (el neutro no cuenta).",
  t_multi: "multiconductor", t_both: "multi o unipolar", t_mono_conduit: "conductores aislados (bajo tubo)",
  u_r2v: "El más habitual en instalación fija: en superficie, bandeja, tubo, enterrado bajo tubo",
  u_ar2v: "Grandes secciones (acometidas, columnas): más barato y ligero que el cobre",
  u_h07v: "Hilos de cableado bajo tubo o canaleta (U = rígido hasta 6 mm², R = cableado desde 10 mm²)",
  u_h07rnf: "Cable flexible para aparatos móviles, obras, conexión de máquinas",
  u_frn05: "Secciones pequeñas en instalación fija (instalaciones antiguas, terciario)",

  letter_table: "Tabla de la letra de selección", col_elem: "Tipo de conductores", col_pose: "Modo de instalación", col_letter: "Letra",
  el_cond_multi: "Conductores aislados y cables multiconductores", el_multi: "Cables multiconductores", el_mono: "Cables unipolares",
  b_conduit: "bajo tubo, perfil o canaleta, en superficie o empotrado", b_vide: "en huecos de construcción, falso techo", b_caniveau: "en canal, molduras, zócalos, marcos",
  c_apparent: "en superficie sobre pared o techo", c_chemin_np: "sobre bandeja o estante no perforado",
  e_echelle: "sobre escaleras, ménsulas, bandeja perforada", e_espace: "fijados en superficie, separados de la pared", e_suspendu: "cables suspendidos",
  f_echelle: "sobre escaleras, ménsulas, bandeja perforada", f_espace: "fijados en superficie, separados de la pared", f_suspendu: "cables suspendidos",
  click_row: "Haga clic en la fila que corresponde a la instalación.", letter_res: "Letra de selección",

  k1_title: "Factor K1 (modo de instalación)", col_case: "Caso de instalación",
  k1_isol_direct: "cables empotrados directamente en materiales térmicamente aislantes",
  k1_isol_conduit: "tubos empotrados en materiales térmicamente aislantes", k1_multi: "cables multiconductores",
  k1_vide: "huecos de construcción y canales", k1_plafond: "instalación bajo techo", k1_autres: "otros casos",
  k2_title: "Factor K2 (agrupamiento de circuitos en contacto)", col_disp: "Disposición de los cables en contacto", k2_ncirc: "Número de circuitos o de cables multiconductores",
  k2_noyes: "empotrados o embutidos en las paredes", k2_c_mur: "una capa sobre paredes, suelos o bandejas no perforadas", k2_c_plafond: "una capa en el techo",
  k2_ef_tablette: "una capa sobre bandejas horizontales perforadas o verticales", k2_ef_echelle: "una capa sobre escaleras de cables, ménsulas, etc.",
  ncirc: "Número de circuitos en contacto (incluido este)", layers: "Número de capas", layers_note: "Varias capas: × 0,80 (2 capas), × 0,73 (3), × 0,70 (4 o 5).",
  k2_no_more: "Más de 9 cables: sin reducción adicional.",
  k3_title: "Factor K3 (temperatura ambiente)", temp: "Temperatura ambiente θ (°C)", col_temp: "θ ambiente (°C)",
  k3_note: "Temperatura que no está en la tabla: se toma el valor inmediatamente superior.",
  neutral: "Neutro cargado (armónicos de orden 3): Kn = 0,84",

  ipz_formula: "Corriente admisible ficticia", iz_table: "Tabla de corrientes admisibles Iz (A)", iz_isol_head: "aislamiento y número de conductores cargados (3 o 2)",
  iz_pvc: "goma o PVC", iz_pr: "butilo, XLPE o EPR", iz_section: "sección", iz_cu: "cobre (mm²)", iz_al: "aluminio (mm²)", iz_letter: "letra de selección",
  th_res: "Sección provisional (calentamiento)", iz_read: "Iz leída en la tabla", colkey: "Columna",

  L: "Longitud del cable L (m)", upstream: "Caída de tensión aguas arriba (%)", network: "Alimentación de la instalación",
  duUpMode: "Origen de la caída de tensión aguas arriba", dup_general: "Del cable de alimentación general", dup_manual: "Valor introducido", dup_general_val: "ΔU en el cuadro general (fin del cable general)",
  net_public: "Red pública de baja tensión (3 % / 5 %)", net_prive: "Centro de transformación privado (6 % / 8 %)",
  usage: "Uso del circuito", us_eclairage: "Alumbrado", us_autres: "Otros usos (fuerza, calefacción…)",
  basis: "Corriente usada para el cálculo", basis_IB: "IB (corriente de empleo)", basis_In: "In (calibre, más seguro)",
  limit: "ΔU máxima admisible", limit_custom: "Otro límite (%)", limit_custom_ph: "vacío = según la norma",
  du_formula: "Fórmula", du_b: "b = 1 en trifásica, b = 2 en monofásica y en continua",
  du_rho: "ρ = 0,0225 Ω·mm²/m (cobre); 0,036 Ω·mm²/m (aluminio)", du_lambda: "λ = 0,08 mΩ/m (reactancia lineal, despreciada en continua)",
  du_tries: "Pruebas de secciones", du_total_eq: "ΔU total = ΔU aguas arriba + ΔU cable", col_s: "Sección (mm²)", col_ducable: "ΔU cable", col_dutotal: "ΔU total", col_verdict: "Veredicto",
  ok: "conforme", nok: "no conforme",
  start: "Comprobar también la caída de tensión en el arranque del motor", id_ratio: "Ia / In", cos_start: "cos φ en el arranque", start_limit: "Límite en el arranque (%)",
  start_res: "En el arranque", start_note: "Valor orientativo: la caída aguas arriba también aumenta en el arranque.",
  du_note: "Valores calculados con la fórmula: las tablas de la guía pueden diferir en algunas décimas de %.",

  final_s: "Sección elegida", reason_thermal: "impuesta por el calentamiento (I'z)", reason_du: "impuesta por la caída de tensión", reason_start: "impuesta por el arranque del motor",
  check_iz: "Comprobación", to_order: "Cable a pedir", pe_note: "Conductor PE: misma sección que las fases hasta 16 mm² en cobre.",
  colours: "Colores: fases marrón / negro / gris, neutro azul, PE verde-amarillo.",
  not_checked: "No verificado por CÂBLE DUO: corrientes de cortocircuito, longitud máxima protegida, selectividad (ver Ecodial).",
  gen_drop_note: "La caída de tensión en el cuadro general (fin de este cable) se traslada a las salidas configuradas en «Del cable de alimentación general».",

  b_intro: "Se suman por separado las potencias activas P y las potencias reactivas Q (Q = P × tan φ) de todos los receptores y luego se calcula la potencia aparente S = √(P² + Q²). Nunca se suman directamente las potencias aparentes.",
  col_rec: "Receptor", col_type: "Tipo", col_phase: "Fase", col_P: "P (W)", col_Q: "Q = P × tan φ (var)", total: "Total",
  ks: "Coeficiente de simultaneidad Ks", ku_note: "Ku = coeficiente de utilización de cada receptor (1 = plena potencia); Ks = coeficiente de simultaneidad del conjunto.",
  dc_excluded: "Circuitos de corriente continua no incluidos en el balance:",
  phase_title: "Corriente por fase (receptores monofásicos repartidos)", phase_note: "Se toma la corriente de la fase más cargada.",
  unbalanced: "Las fases están desequilibradas: el cable general se dimensiona con la corriente de la fase más cargada. Conviene repartir mejor los receptores monofásicos.",
  warn_noN: "Hay receptores monofásicos conectados: la alimentación general debe incluir el neutro (3 fases + N).",
  warn_tri_on_mono: "Un receptor trifásico no puede alimentarse desde una alimentación general monofásica.",
  b_res_I: "Intensidad total a transportar", no_circuits: "Añada circuitos para hacer el balance de potencia.",
  schema_net_public: "Red pública BT", schema_net_prive: "Centro de transformación", busbar: "CGBT",

  answer: "Su respuesta", check: "Comprobar", reveal: "Ver la corrección",
  student_hint: "Modo alumno: lea los datos, haga clic en las tablas para «rodear» sus elecciones e introduzca sus respuestas.",
  your_letter: "Letra", your_k1: "K1", your_k2: "K2", your_k3: "K3", your_k: "K", your_ib: "IB (A)", your_in: "In (A)", your_ipz: "I'z (A)", your_s: "Sección (mm²)", your_du: "ΔU cable (%)", your_dut: "ΔU total (%)", your_sf: "Sección final (mm²)",
  your_P: "P total (W)", your_Q: "Q total (var)", your_S: "S (VA)", your_I: "IB (A)",

  err_ib: "No se ha podido calcular IB: compruebe la potencia y la tensión.",
  err_letter: "Elija un modo de instalación en la tabla de la letra de selección.",
  err_k3: "No hay valor de K3 para esta temperatura y este aislamiento.",
  err_section: "Ninguna sección de la tabla es válida: corriente demasiado alta para este modo de instalación (prever cables en paralelo).",
  err_du: "Ninguna sección cumple la caída de tensión: longitud demasiado grande o límite demasiado bajo.",

  colors_title: "Colores de la interfaz", c_presets: "Temas listos para usar", c_primary: "Color principal", c_accent: "Color de acento", c_dark: "Tema oscuro", c_reset: "Colores originales",
  pr_cuivre: "Azul y cobre", pr_vert: "Verde energía", pr_rouge: "Gris y rojo", pr_violet: "Violeta", pr_anthracite: "Antracita y amarillo", pr_ocean: "Océano",

  dossier_title: "Informe de estudio para el cliente", dossier_intro: "Estos datos aparecen en la portada. El informe incluye el esquema, el balance de potencia, todas las notas de cálculo, el resumen y la lista de materiales.",
  client: "Cliente", address: "Dirección de la obra", company: "Empresa", author: "Redactado por", reference: "Referencia", date: "Fecha", remarks: "Observaciones",
  logo: "Logotipo de la empresa", logo_remove: "Quitar", exp_pdf: "Exportar en PDF", exp_html: "Exportar en HTML", exp_print: "Imprimir el informe",
  pdf_desktop_only: "La exportación directa a PDF está disponible en la versión de escritorio. Aquí, exporte en HTML, abra el archivo e imprímalo en PDF.",
  d_file: "Informe", d_title: "Informe de dimensionamiento de canalizaciones eléctricas", d_toc: "Índice",
  d_s1: "Presentación e hipótesis", d_s2: "Esquema unifilar", d_s3: "Balance de potencia (método de Boucherot)", d_s4: "Cable de alimentación general",
  d_s5: "Notas de cálculo de los circuitos", d_s6: "Tabla resumen", d_s7: "Lista de materiales", d_s8: "Límites del estudio",
  d_std: "Norma de referencia: norma francesa NF C 15-100 (IEC 60364) — método de la guía técnica (letra de selección, factores K1, K2, K3, corrientes admisibles Iz).",
  d_rule: "Protección contra sobrecargas: IB ≤ In ≤ Iz (con k3 para los fusibles gG).", d_supply: "Alimentación", d_du: "Caída de tensión máxima admisible",
  d_count: "Número de circuitos estudiados", d_rep: "Ref.", d_prot: "Protección", d_desig: "Designación del cable", d_cables: "Cables", d_total_len: "Longitud total",
  d_note_margin: "Longitudes de cálculo: prever un margen para las conexiones y los recortes.", d_protections: "Aparatos de protección", d_qty: "Cantidad",
  d_generated: "Documento generado por CÂBLE DUO",

  help_title: "Manual de CÂBLE DUO",
  update_available: "Nueva versión disponible:", update_dl: "Descargar",
  saved: "Archivo guardado", opened: "Proyecto abierto", bad_file: "Este archivo no es un proyecto CÂBLE DUO.",
  print_sujet: "Hoja del alumno", print_corrige: "Corrección",
  credit: "Software educativo libre creado por Jacques Branas",
  ex_petrin: "Amasadora (motor monofásico)", ex_four24: "Horno de pizza trifásico 24 kW", ex_moteur: "Motor 7,5 CV", ex_fourmono: "Horno monofásico 4,5 kW",
  rt_motor3: "Motor trifásico",
  rt_motor1: "Motor monofásico",
  rt_heat3: "Calefacción / horno trifásico",
  rt_heat1: "Calefacción / horno monofásico",
  rt_light: "Alumbrado",
  rt_socket: "Tomas de corriente",
  rt_other: "Otro receptor",
  study_kind: "Tipo de estudio",
  kind_install: "Instalación completa",
  kind_single: "Un solo receptor",
  kind_install_tip: "Esquema unifilar, alimentación general (balance de Boucherot) y varios receptores en derivación",
  kind_single_tip: "Estudio de un solo circuito, sin alimentación general aguas arriba",
  view_schema: "Esquema unifilar",
  schema_sub: "Punto de partida del estudio",
  add_receiver: "+ Añadir un receptor",
  schema_hint: "Añada los receptores en derivación con el botón + y luego haga clic en una salida (o en Q0 / W0) para abrir su estudio.",
  schema_hint_single: "Estudio de un solo receptor: haga clic en la salida para abrir su estudio.",
  k2_extra: "Casos particulares del factor K2 (marcar)",
  col_coef: "Coeficiente",
  k2_multi: "Cables instalados en varias capas",
  k2_l2: "2 capas",
  k2_l3: "3 capas",
  k2_l45: "4 o 5 capas",
  k2_over9: "Más de 9 circuitos o cables multiconductores en contacto",
  k2_over9_note: "Más de 9: sin reducción adicional (se mantiene el valor de la columna 9), salvo para cables empotrados o embutidos (columnas 12, 16, 20).",
  layers_word: "capas",
  k2_col_more: "columna 12, 16 o 20 de la tabla",
  k2_col9: "se mantiene el valor de la columna 9",
  del_receiver: "Eliminar este receptor",
  pick_title: "Añadir un receptor en derivación",
  pick_intro: "Elija el tipo de receptor: se añade al embarrado con valores habituales, que podrá modificar en su estudio.",
  rec_added: "Receptor añadido",
  set_wire: "Color de las líneas del esquema",
  new_title: "Nuevo proyecto",
  confirm_single: "Un estudio de un solo receptor solo conserva el circuito seleccionado (o el primero). ¿Continuar?",
  help_new: "<h3>Empezar un estudio</h3><p>«Nuevo» propone dos tipos de estudio. <b>Instalación completa</b>: se parte del <b>esquema unifilar</b>; el botón <b>+</b> añade un receptor en derivación en el embarrado (motor, calefacción, alumbrado, tomas…) sin dibujar nada. Un clic en una salida abre su estudio y un clic en Q0 / W0 abre la alimentación general. <b>Un solo receptor</b>: estudio de un circuito aislado, sin alimentación general. El tipo de estudio también se cambia en la barra izquierda.</p><h3>Casos particulares de K2</h3><p>Bajo la tabla K2, marque «varias capas» (× 0,80, 0,73 o 0,70) o «más de 9 cables»: el cálculo lo tiene en cuenta automáticamente y la fórmula detalla K2.</p><h3>Ajustes</h3><p>Como en LUX DUO: idioma (12 idiomas), tema, tamaño del texto, esquinas, colores de los botones y del esquema, fondo, paneles, banda superior, papel y botones en relieve.</p>",
  ex_project: "Pizzería — ejercicio de dimensionamiento de cables",
  ex_client: "Pizzería (ejercicio de clase)",
  ex_general_st: "El cuadro general de la pizzería se alimenta a 3 fases + neutro 400 V desde el cuadro de contadores con un cable U-1000 R2V en bandeja perforada (solo), L = 30 m, θ = 30 °C.",
  ex_four24_st: "Horno de pizza trifásico: 24 kW | 400 V | 50 Hz, conexión 3N AC. Cable XLPE en bandeja perforada con otros 4 cables (5 en total), θ = 45 °C.",
  ex_petrin_st: "Motor monofásico de la amasadora: placa 4 kW, 230 V, 22,41 A, cos φ = 0,97. Cable PVC con 2 conductores cargados, bajo tubo empotrado en la pared, solo, θ = 30 °C. Conectado a la fase L2.",
  ex_moteur_st: "Motor asíncrono trifásico 7,5 CV, η = 80 %, cos φ = 0,85, Ia = 7 × In. Cable PVC en bandeja perforada, 5 cables en contacto, θ = 40 °C, L = 70 m. Caída de tensión aguas arriba: 2,1 %.",
  ex_fourmono_st: "Horno monofásico 4,5 kW conectado a la fase L1. Cable XLPE empotrado solo (directamente en un material aislante), θ = 40 °C, L = 85 m. Caída de tensión aguas arriba: 2,1 %.",
  notice_online: "Manual completo ilustrado (en línea, con versión PDF)",
  help_html: `
    <h3>El método (norma francesa NF C 15-100, IEC 60364)</h3>
    <ol>
      <li><b>Corriente de empleo IB</b>: P = U·I·cos φ en monofásica, P = √3·U·I·cos φ en trifásica. En un motor, la placa da la potencia útil: P<sub>a</sub> = P<sub>u</sub> / η.</li>
      <li><b>Protección</b>: calibre normalizado In ≥ IB (o ajuste Ir). Regla: <b>IB ≤ In ≤ Iz</b>.</li>
      <li><b>Cable</b>: conductor (cobre / aluminio), aislamiento (PVC / XLPE), conductores cargados (2 en monofásica, 3 en trifásica).</li>
      <li><b>Letra de selección</b> (B, C, E, F) según el modo de instalación.</li>
      <li><b>Factores K1</b> (instalación), <b>K2</b> (agrupamiento), <b>K3</b> (temperatura); K = K1 × K2 × K3.</li>
      <li><b>I'z = In / K</b> (× k3 para fusibles gG) y después la primera sección con Iz ≥ I'z.</li>
      <li><b>Caída de tensión</b>: ΔU = b (ρ L / S cos φ + λ L sin φ) I, más la caída aguas arriba. Límites: 3 % alumbrado, 5 % otros usos (red pública); 6 % y 8 % (centro de transformación privado).</li>
      <li><b>Cable a pedir</b>: por ejemplo U-1000 R2V 5G10 = 5 conductores, uno verde/amarillo (G), de 10 mm².</li>
    </ol>
    <h3>La alimentación general</h3>
    <p>En la barra izquierda, «Alimentación general» hace el <b>balance de potencia con el método de Boucherot</b>: se suman las potencias activas P y reactivas Q de todas las salidas (con Ku y Ks) y luego S = √(P² + Q²) e I = S / (√3 U). Los receptores monofásicos se reparten en L1, L2, L3: el cable general se dimensiona con la fase más cargada. El esquema unifilar se dibuja solo y la caída de tensión al final del cable general puede trasladarse a cada salida.</p>
    <h3>Los dos modos</h3>
    <p><b>Modo cálculo</b>: se muestran todos los resultados y las tablas resaltadas. <b>Modo alumno</b>: los datos están bloqueados; el alumno hace clic en las tablas para «rodear» sus elecciones, introduce sus respuestas, pulsa «Comprobar» y puede ver la corrección paso a paso.</p>
    <h3>Informe cliente e impresión</h3>
    <p>«Informe cliente» genera un informe completo: portada con su logotipo, hipótesis, esquema, balance de potencia, notas de cálculo, resumen y lista de materiales (PDF en la versión de escritorio, HTML en todas). «Imprimir» da una corrección en modo cálculo y una hoja de ejercicio en modo alumno.</p>
    <h3>Colores e idiomas</h3>
    <p>«Colores» ofrece temas, dos colores a elegir y un tema oscuro. Siete idiomas: francés, inglés, español, portugués, italiano, alemán y griego.</p>
    <h3>Límites</h3>
    <p>Tablas de la guía técnica usada en clase. No incluye instalación enterrada (letra D), ni cálculo de cortocircuitos, longitud máxima protegida o selectividad: use Ecodial (Schneider Electric).</p>`
};
