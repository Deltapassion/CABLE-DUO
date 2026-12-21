/* CÂBLE DUO — textos da interface: português */
window.I18N = window.I18N || {};
window.I18N.pt = {
  subtitle: "Dimensionamento de cabos e verificação da queda de tensão",
  btn_new: "Novo", btn_open: "Abrir", btn_save: "Guardar", btn_print: "Imprimir", btn_dossier: "Relatório cliente", btn_colors: "Cores",
  btn_examples: "Exemplo: pizzaria", btn_help: "Manual", cancel: "Cancelar",
  mode_calc: "Modo cálculo", mode_student: "Modo aluno",
  mode_calc_tip: "Todos os resultados são mostrados (correção)", mode_student_tip: "O aluno introduz as respostas e verifica-as",
  project_name: "Nome do projeto", my_project: "O meu projeto", circuits: "Circuitos (saídas)",
  general: "Alimentação geral", general_sub: "Balanço de potência e cabo de entrada",
  add_circuit: "+ Novo circuito", dup: "Duplicar", del: "Eliminar", confirm_del: "Eliminar este circuito?",
  confirm_new: "Substituir o projeto atual? Se não estiver guardado, será perdido.", new_circuit: "Novo circuito",
  summary: "Resumo do projeto", sum_circuit: "Circuito", sum_s: "Secção", sum_du: "ΔU total", sum_cable: "Cabo",
  statement: "Enunciado (texto livre para os alunos)", statement_ph: "Ex.: o forno é alimentado a partir do quadro geral por um cabo em caminho de cabos perfurado…",
  auto_statement: "Dados do exercício",

  s1: "O recetor e a sua corrente de serviço IB", s2: "A proteção do circuito", s3: "O cabo (escolha comercial)",
  s4: "O modo de instalação: letra de seleção", s5: "Os fatores de correção K1, K2, K3", s6: "A corrente I'z e a secção (aquecimento)",
  s7: "A verificação da queda de tensão", s8: "O resultado: secção escolhida e cabo a encomendar",
  sB: "Balanço de potência: método de Boucherot", schema: "Esquema unifilar da instalação",

  name: "Nome do circuito", supply: "Alimentação",
  sup_mono: "Monofásica (fase + neutro)", sup_tri: "Trifásica sem neutro (3 fases)", sup_triN: "Trifásica com neutro (3 fases + N)", sup_dc: "Corrente contínua",
  voltage: "Tensão U (V)", voltage_tip_mono: "tensão simples, normalmente 230 V", voltage_tip_tri: "tensão composta, normalmente 400 V",
  phase: "Fase de ligação",
  load: "Tipo de recetor", load_resistif: "Resistivo (forno, aquecimento)", load_moteur: "Motor", load_eclairage: "Iluminação", load_autre: "Outro uso",
  pmode: "Dado conhecido", pm_P: "Potência P", pm_S: "Potência aparente S (kVA)", pm_IB: "Corrente da chapa",
  power: "Potência", unit_ch: "cv = 736 W", useful: "Potência útil (no veio do motor): ter em conta o rendimento",
  eta: "Rendimento η (%)", cosphi: "Fator de potência cos φ", ib_value: "Corrente (A)",

  prot: "Aparelho de proteção", prot_disj: "Disjuntor (calibre normalizado)", prot_fus: "Fusível gG", prot_reg: "Disjuntor regulável / disjuntor-motor (regulação Ir)",
  dev_disj: "Disjuntor", dev_fus: "Fusível gG", dev_reg: "Disjuntor regulável",
  ir: "Regulação Ir (A)", ir_tip: "vazio = regulado em IB", rule: "Regra: IB ≤ In ≤ Iz",
  k3fus_note: "Com um fusível gG, In é multiplicado por k3 (1,31 se In < 16 A; 1,10 se In ≥ 16 A).", ratings: "Calibres normalizados",

  cable_word: "Cabo", cable_table: "Tabela de escolha de cabos comerciais", col_cable: "Cabo", col_ame: "Alma", col_isol: "Isolamento", col_type: "Constituição", col_usage: "Utilização", col_sections: "Secções",
  generic: "Cabo não especificado (escolho a alma e o isolamento)",
  ame: "Alma", ame_Cu: "Cobre", ame_Al: "Alumínio", isol: "Isolamento", isol_PVC: "PVC (policloreto de vinilo)", isol_PR: "XLPE (polietileno reticulado) / EPR", isol_PR_short: "XLPE", isol_ELAST: "Elastómero (borracha)",
  pe: "Condutor de proteção PE no cabo (verde/amarelo)",
  loaded: "Condutores carregados", loaded_note: "Monofásica e contínua: 2 condutores carregados. Trifásica: 3 (o neutro não conta).",
  t_multi: "multicondutor", t_both: "multi ou monocondutor", t_mono_conduit: "condutores isolados (em tubo)",
  u_r2v: "O mais comum em instalação fixa: à vista, caminho de cabos, tubo, enterrado em tubo",
  u_ar2v: "Grandes secções (alimentações, colunas): mais barato e leve do que o cobre",
  u_h07v: "Fios de cablagem em tubo ou calha (U = rígido até 6 mm², R = multifilar a partir de 10 mm²)",
  u_h07rnf: "Cabo flexível para aparelhos móveis, estaleiros, ligação de máquinas",
  u_frn05: "Pequenas secções em instalação fixa (instalações antigas, terciário)",

  letter_table: "Tabela da letra de seleção", col_elem: "Tipo de condutores", col_pose: "Modo de instalação", col_letter: "Letra",
  el_cond_multi: "Condutores isolados e cabos multicondutores", el_multi: "Cabos multicondutores", el_mono: "Cabos monocondutores",
  b_conduit: "em tubo, perfil ou calha, à vista ou embebido", b_vide: "em vazios de construção, teto falso", b_caniveau: "em caleira, molduras, rodapés, aros",
  c_apparent: "à vista contra parede ou teto", c_chemin_np: "em caminho de cabos ou prateleiras não perfurados",
  e_echelle: "em escadas, consolas, caminho de cabos perfurado", e_espace: "fixados à vista, afastados da parede", e_suspendu: "cabos suspensos",
  f_echelle: "em escadas, consolas, caminho de cabos perfurado", f_espace: "fixados à vista, afastados da parede", f_suspendu: "cabos suspensos",
  click_row: "Clique na linha que corresponde à instalação.", letter_res: "Letra de seleção",

  k1_title: "Fator K1 (modo de instalação)", col_case: "Caso de instalação",
  k1_isol_direct: "cabos embebidos diretamente em materiais termicamente isolantes",
  k1_isol_conduit: "tubos embebidos em materiais termicamente isolantes", k1_multi: "cabos multicondutores",
  k1_vide: "vazios de construção e caleiras", k1_plafond: "instalação sob o teto", k1_autres: "outros casos",
  k2_title: "Fator K2 (agrupamento de circuitos justapostos)", col_disp: "Disposição dos cabos justapostos", k2_ncirc: "Número de circuitos ou de cabos multicondutores",
  k2_noyes: "embebidos ou incorporados nas paredes", k2_c_mur: "camada simples em paredes, pavimentos ou prateleiras não perfuradas", k2_c_plafond: "camada simples no teto",
  k2_ef_tablette: "camada simples em prateleiras horizontais perfuradas ou verticais", k2_ef_echelle: "camada simples em escadas de cabos, consolas, etc.",
  ncirc: "Número de circuitos justapostos (incluindo este)", layers: "Número de camadas", layers_note: "Várias camadas: × 0,80 (2 camadas), × 0,73 (3), × 0,70 (4 ou 5).",
  k2_no_more: "Acima de 9 cabos: sem redução adicional.",
  k3_title: "Fator K3 (temperatura ambiente)", temp: "Temperatura ambiente θ (°C)", col_temp: "θ ambiente (°C)",
  k3_note: "Temperatura que não está na tabela: toma-se o valor imediatamente superior.",
  neutral: "Neutro carregado (harmónicos de ordem 3): Kn = 0,84",

  ipz_formula: "Corrente admissível fictícia", iz_table: "Tabela das correntes admissíveis Iz (A)", iz_isol_head: "isolamento e número de condutores carregados (3 ou 2)",
  iz_pvc: "borracha ou PVC", iz_pr: "butilo, XLPE ou EPR", iz_section: "secção", iz_cu: "cobre (mm²)", iz_al: "alumínio (mm²)", iz_letter: "letra de seleção",
  th_res: "Secção provisória (aquecimento)", iz_read: "Iz lida na tabela", colkey: "Coluna",

  L: "Comprimento do cabo L (m)", upstream: "Queda de tensão a montante (%)", network: "Alimentação da instalação",
  duUpMode: "Origem da queda de tensão a montante", dup_general: "Do cabo de alimentação geral", dup_manual: "Valor introduzido", dup_general_val: "ΔU no quadro geral (fim do cabo geral)",
  net_public: "Rede pública de baixa tensão (3 % / 5 %)", net_prive: "Posto de transformação privado (6 % / 8 %)",
  usage: "Utilização do circuito", us_eclairage: "Iluminação", us_autres: "Outros usos (força motriz, aquecimento…)",
  basis: "Corrente usada no cálculo", basis_IB: "IB (corrente de serviço)", basis_In: "In (calibre, mais seguro)",
  limit: "ΔU máxima admissível", limit_custom: "Outro limite (%)", limit_custom_ph: "vazio = segundo a norma",
  du_formula: "Fórmula", du_b: "b = 1 em trifásica, b = 2 em monofásica e em contínua",
  du_rho: "ρ = 0,0225 Ω·mm²/m (cobre); 0,036 Ω·mm²/m (alumínio)", du_lambda: "λ = 0,08 mΩ/m (reatância linear, desprezada em contínua)",
  du_tries: "Ensaios de secções", du_total_eq: "ΔU total = ΔU a montante + ΔU cabo", col_s: "Secção (mm²)", col_ducable: "ΔU cabo", col_dutotal: "ΔU total", col_verdict: "Veredicto",
  ok: "conforme", nok: "não conforme",
  start: "Verificar também a queda de tensão no arranque do motor", id_ratio: "Ia / In", cos_start: "cos φ no arranque", start_limit: "Limite no arranque (%)",
  start_res: "No arranque", start_note: "Valor indicativo: a queda a montante também aumenta no arranque.",
  du_note: "Valores calculados pela fórmula: as tabelas do guia podem diferir em algumas décimas de %.",

  final_s: "Secção escolhida", reason_thermal: "imposta pelo aquecimento (I'z)", reason_du: "imposta pela queda de tensão", reason_start: "imposta pelo arranque do motor",
  check_iz: "Verificação", to_order: "Cabo a encomendar", pe_note: "Condutor PE: mesma secção que as fases até 16 mm² em cobre.",
  colours: "Cores: fases castanho / preto / cinzento, neutro azul, PE verde-amarelo.",
  not_checked: "Não verificado pelo CÂBLE DUO: correntes de curto-circuito, comprimento máximo protegido, seletividade (ver Ecodial).",
  gen_drop_note: "A queda de tensão no quadro geral (fim deste cabo) é transferida para as saídas configuradas em «Do cabo de alimentação geral».",

  b_intro: "Somam-se separadamente as potências ativas P e as potências reativas Q (Q = P × tan φ) de todos os recetores e depois calcula-se a potência aparente S = √(P² + Q²). Nunca se somam diretamente as potências aparentes.",
  col_rec: "Recetor", col_type: "Tipo", col_phase: "Fase", col_P: "P (W)", col_Q: "Q = P × tan φ (var)", total: "Total",
  ks: "Coeficiente de simultaneidade Ks", ku_note: "Ku = coeficiente de utilização de cada recetor (1 = plena potência); Ks = coeficiente de simultaneidade do conjunto.",
  dc_excluded: "Circuitos de corrente contínua não incluídos no balanço:",
  phase_title: "Corrente por fase (recetores monofásicos distribuídos)", phase_note: "Toma-se a corrente da fase mais carregada.",
  unbalanced: "As fases estão desequilibradas: o cabo geral é dimensionado com a corrente da fase mais carregada. Convém distribuir melhor os recetores monofásicos.",
  warn_noN: "Há recetores monofásicos ligados: a alimentação geral deve incluir o neutro (3 fases + N).",
  warn_tri_on_mono: "Um recetor trifásico não pode ser alimentado por uma alimentação geral monofásica.",
  b_res_I: "Intensidade total a transportar", no_circuits: "Adicione circuitos para fazer o balanço de potência.",
  schema_net_public: "Rede pública BT", schema_net_prive: "Posto de transformação", busbar: "QGBT",

  answer: "A sua resposta", check: "Verificar", reveal: "Ver a correção",
  student_hint: "Modo aluno: leia os dados, clique nas tabelas para «assinalar» as suas escolhas e introduza as respostas.",
  your_letter: "Letra", your_k1: "K1", your_k2: "K2", your_k3: "K3", your_k: "K", your_ib: "IB (A)", your_in: "In (A)", your_ipz: "I'z (A)", your_s: "Secção (mm²)", your_du: "ΔU cabo (%)", your_dut: "ΔU total (%)", your_sf: "Secção final (mm²)",
  your_P: "P total (W)", your_Q: "Q total (var)", your_S: "S (VA)", your_I: "IB (A)",

  err_ib: "Não foi possível calcular IB: verifique a potência e a tensão.",
  err_letter: "Escolha um modo de instalação na tabela da letra de seleção.",
  err_k3: "Não há valor de K3 para esta temperatura e este isolamento.",
  err_section: "Nenhuma secção da tabela serve: corrente demasiado elevada para este modo de instalação (prever cabos em paralelo).",
  err_du: "Nenhuma secção respeita a queda de tensão: comprimento demasiado grande ou limite demasiado baixo.",

  colors_title: "Cores da interface", c_presets: "Temas prontos a usar", c_primary: "Cor principal", c_accent: "Cor de destaque", c_dark: "Tema escuro", c_reset: "Cores originais",
  pr_cuivre: "Azul e cobre", pr_vert: "Verde energia", pr_rouge: "Cinzento e vermelho", pr_violet: "Violeta", pr_anthracite: "Antracite e amarelo", pr_ocean: "Oceano",

  dossier_title: "Relatório de estudo para o cliente", dossier_intro: "Estas informações aparecem na capa. O relatório inclui o esquema, o balanço de potência, todas as notas de cálculo, o resumo e a lista de material.",
  client: "Cliente", address: "Morada da obra", company: "Empresa", author: "Elaborado por", reference: "Referência", date: "Data", remarks: "Observações",
  logo: "Logótipo da empresa", logo_remove: "Retirar", exp_pdf: "Exportar em PDF", exp_html: "Exportar em HTML", exp_print: "Imprimir o relatório",
  pdf_desktop_only: "A exportação direta para PDF está disponível na versão de computador. Aqui, exporte em HTML, abra o ficheiro e imprima-o em PDF.",
  d_file: "Relatorio", d_title: "Relatório de dimensionamento de canalizações elétricas", d_toc: "Índice",
  d_s1: "Apresentação e hipóteses", d_s2: "Esquema unifilar", d_s3: "Balanço de potência (método de Boucherot)", d_s4: "Cabo de alimentação geral",
  d_s5: "Notas de cálculo dos circuitos", d_s6: "Quadro resumo", d_s7: "Lista de material", d_s8: "Limites do estudo",
  d_std: "Norma de referência: norma francesa NF C 15-100 (IEC 60364) — método do guia técnico (letra de seleção, fatores K1, K2, K3, correntes admissíveis Iz).",
  d_rule: "Proteção contra sobrecargas: IB ≤ In ≤ Iz (com k3 para os fusíveis gG).", d_supply: "Alimentação", d_du: "Queda de tensão máxima admissível",
  d_count: "Número de circuitos estudados", d_rep: "Ref.", d_prot: "Proteção", d_desig: "Designação do cabo", d_cables: "Cabos", d_total_len: "Comprimento total",
  d_note_margin: "Comprimentos de cálculo: prever uma margem para as ligações e as sobras.", d_protections: "Aparelhos de proteção", d_qty: "Quantidade",
  d_generated: "Documento gerado pelo CÂBLE DUO",

  help_title: "Manual do CÂBLE DUO",
  update_available: "Nova versão disponível:", update_dl: "Descarregar",
  saved: "Ficheiro guardado", opened: "Projeto aberto", bad_file: "Este ficheiro não é um projeto CÂBLE DUO.",
  print_sujet: "Folha do aluno", print_corrige: "Correção",
  credit: "Software educativo livre criado por Jacques Branas",
  ex_petrin: "Amassadeira (motor monofásico)", ex_four24: "Forno de pizza trifásico 24 kW", ex_moteur: "Motor 7,5 cv", ex_fourmono: "Forno monofásico 4,5 kW",
  rt_motor3: "Motor trifásico",
  rt_motor1: "Motor monofásico",
  rt_heat3: "Aquecimento / forno trifásico",
  rt_heat1: "Aquecimento / forno monofásico",
  rt_light: "Iluminação",
  rt_socket: "Tomadas",
  rt_other: "Outro recetor",
  study_kind: "Tipo de estudo",
  kind_install: "Instalação completa",
  kind_single: "Um só recetor",
  kind_install_tip: "Esquema unifilar, alimentação geral (balanço de Boucherot) e vários recetores em derivação",
  kind_single_tip: "Estudo de um só circuito, sem alimentação geral a montante",
  view_schema: "Esquema unifilar",
  schema_sub: "Ponto de partida do estudo",
  add_receiver: "+ Adicionar um recetor",
  schema_hint: "Adicione os recetores em derivação com o botão + e depois clique numa saída (ou em Q0 / W0) para abrir o seu estudo.",
  schema_hint_single: "Estudo de um só recetor: clique na saída para abrir o seu estudo.",
  k2_extra: "Casos particulares do fator K2 (assinalar)",
  col_coef: "Coeficiente",
  k2_multi: "Cabos instalados em várias camadas",
  k2_l2: "2 camadas",
  k2_l3: "3 camadas",
  k2_l45: "4 ou 5 camadas",
  k2_over9: "Mais de 9 circuitos ou cabos multicondutores justapostos",
  k2_over9_note: "Acima de 9: sem redução adicional (mantém-se o valor da coluna 9), exceto para cabos embebidos ou incorporados (colunas 12, 16, 20).",
  layers_word: "camadas",
  k2_col_more: "coluna 12, 16 ou 20 da tabela",
  k2_col9: "mantém-se o valor da coluna 9",
  del_receiver: "Eliminar este recetor",
  pick_title: "Adicionar um recetor em derivação",
  pick_intro: "Escolha o tipo de recetor: é adicionado ao barramento com valores habituais, que poderá alterar no seu estudo.",
  rec_added: "Recetor adicionado",
  set_wire: "Cor das linhas do esquema",
  new_title: "Novo projeto",
  confirm_single: "Um estudo de um só recetor mantém apenas o circuito selecionado (ou o primeiro). Continuar?",
  help_new: "<h3>Começar um estudo</h3><p>«Novo» propõe dois tipos de estudo. <b>Instalação completa</b>: parte-se do <b>esquema unifilar</b>; o botão <b>+</b> adiciona um recetor em derivação no barramento (motor, aquecimento, iluminação, tomadas…) sem desenhar nada. Um clique numa saída abre o seu estudo e um clique em Q0 / W0 abre a alimentação geral. <b>Um só recetor</b>: estudo de um circuito isolado, sem alimentação geral. O tipo de estudo também se muda na barra esquerda.</p><h3>Casos particulares de K2</h3><p>Sob a tabela K2, assinale «várias camadas» (× 0,80, 0,73 ou 0,70) ou «mais de 9 cabos»: o cálculo tem isso em conta automaticamente e a fórmula detalha K2.</p><h3>Definições</h3><p>Como no LUX DUO: idioma (12 idiomas), tema, tamanho do texto, cantos, cores dos botões e do esquema, fundo, painéis, faixa superior, papel e botões em relevo.</p>",
  ex_project: "Pizzaria — exercício de dimensionamento de cabos",
  ex_client: "Pizzaria (exercício de aula)",
  ex_general_st: "O quadro geral da pizzaria é alimentado a 3 fases + neutro 400 V a partir do quadro de contagem por um cabo U-1000 R2V em caminho de cabos perfurado (sozinho), L = 30 m, θ = 30 °C.",
  ex_four24_st: "Forno de pizza trifásico: 24 kW | 400 V | 50 Hz, ligação 3N AC. Cabo XLPE em caminho de cabos perfurado com outros 4 cabos (5 no total), θ = 45 °C.",
  ex_petrin_st: "Motor monofásico da amassadeira: chapa 4 kW, 230 V, 22,41 A, cos φ = 0,97. Cabo PVC com 2 condutores carregados, em tubo embebido na parede, sozinho, θ = 30 °C. Ligado à fase L2.",
  ex_moteur_st: "Motor assíncrono trifásico 7,5 cv, η = 80 %, cos φ = 0,85, Ia = 7 × In. Cabo PVC em caminho de cabos perfurado, 5 cabos justapostos, θ = 40 °C, L = 70 m. Queda de tensão a montante: 2,1 %.",
  ex_fourmono_st: "Forno monofásico 4,5 kW ligado à fase L1. Cabo XLPE embebido sozinho (diretamente num material isolante), θ = 40 °C, L = 85 m. Queda de tensão a montante: 2,1 %.",
  notice_online: "Manual completo ilustrado (online, com versão PDF)",
  help_html: `
    <h3>O método (norma francesa NF C 15-100, IEC 60364)</h3>
    <ol>
      <li><b>Corrente de serviço IB</b>: P = U·I·cos φ em monofásica, P = √3·U·I·cos φ em trifásica. Num motor, a chapa indica a potência útil: P<sub>a</sub> = P<sub>u</sub> / η.</li>
      <li><b>Proteção</b>: calibre normalizado In ≥ IB (ou regulação Ir). Regra: <b>IB ≤ In ≤ Iz</b>.</li>
      <li><b>Cabo</b>: alma (cobre / alumínio), isolamento (PVC / XLPE), condutores carregados (2 em monofásica, 3 em trifásica).</li>
      <li><b>Letra de seleção</b> (B, C, E, F) conforme o modo de instalação.</li>
      <li><b>Fatores K1</b> (instalação), <b>K2</b> (agrupamento), <b>K3</b> (temperatura); K = K1 × K2 × K3.</li>
      <li><b>I'z = In / K</b> (× k3 para fusíveis gG) e depois a primeira secção com Iz ≥ I'z.</li>
      <li><b>Queda de tensão</b>: ΔU = b (ρ L / S cos φ + λ L sin φ) I, mais a queda a montante. Limites: 3 % iluminação, 5 % outros usos (rede pública); 6 % e 8 % (posto privado).</li>
      <li><b>Cabo a encomendar</b>: por exemplo U-1000 R2V 5G10 = 5 condutores, um verde/amarelo (G), de 10 mm².</li>
    </ol>
    <h3>A alimentação geral</h3>
    <p>Na barra esquerda, «Alimentação geral» faz o <b>balanço de potência pelo método de Boucherot</b>: somam-se as potências ativas P e reativas Q de todas as saídas (com Ku e Ks) e depois S = √(P² + Q²) e I = S / (√3 U). Os recetores monofásicos são distribuídos por L1, L2, L3: o cabo geral é dimensionado com a fase mais carregada. O esquema unifilar desenha-se sozinho e a queda de tensão no fim do cabo geral pode ser transferida para cada saída.</p>
    <h3>Os dois modos</h3>
    <p><b>Modo cálculo</b>: todos os resultados e as tabelas destacadas são mostrados. <b>Modo aluno</b>: os dados ficam bloqueados; o aluno clica nas tabelas para «assinalar» as escolhas, introduz as respostas, clica em «Verificar» e pode ver a correção passo a passo.</p>
    <h3>Relatório cliente e impressão</h3>
    <p>«Relatório cliente» gera um relatório completo: capa com o seu logótipo, hipóteses, esquema, balanço de potência, notas de cálculo, resumo e lista de material (PDF na versão de computador, HTML em todas). «Imprimir» dá uma correção no modo cálculo e uma folha de exercício no modo aluno.</p>
    <h3>Cores e idiomas</h3>
    <p>«Cores» propõe temas, duas cores à escolha e um tema escuro. Sete idiomas: francês, inglês, espanhol, português, italiano, alemão e grego.</p>
    <h3>Limites</h3>
    <p>Tabelas do guia técnico usado nas aulas. Não inclui instalação enterrada (letra D), nem cálculo de curto-circuitos, comprimento máximo protegido ou seletividade: use o Ecodial (Schneider Electric).</p>`
};
