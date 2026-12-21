/* CÂBLE DUO — 界面文字：中文 */
window.I18N = window.I18N || {};
window.I18N.zh = {
  subtitle: "电缆截面选择与电压降校验",
  btn_new: "新建", btn_open: "打开", btn_save: "保存", btn_print: "打印", btn_dossier: "客户报告",
  btn_examples: "示例：披萨店", btn_help: "说明", cancel: "取消",
  mode_calc: "计算模式", mode_student: "学生模式",
  mode_calc_tip: "显示全部结果（答案）", mode_student_tip: "学生输入答案并自行检查",
  project_name: "项目名称", my_project: "我的项目", circuits: "回路（出线）",
  general: "总进线", general_sub: "功率平衡与进线电缆",
  dup: "复制", del: "删除", confirm_del: "删除此回路？",
  confirm_new: "替换当前项目？未保存的内容将丢失。", new_circuit: "新回路",
  summary: "项目汇总", sum_circuit: "回路", sum_s: "截面", sum_du: "总 ΔU", sum_cable: "电缆",
  statement: "题目说明（给学生的自由文本）", statement_ph: "例如：烤炉由总配电柜经穿孔电缆桥架上的电缆供电……",
  auto_statement: "题目数据",

  s1: "用电设备及其工作电流 IB", s2: "回路保护", s3: "电缆（市售选型）",
  s4: "敷设方式：选择字母", s5: "校正系数 K1、K2、K3", s6: "电流 I'z 与截面（发热）",
  s7: "电压降校验", s8: "结果：选定截面及订购电缆",
  sB: "功率平衡：布舍罗（Boucherot）法", schema: "装置单线图",

  name: "回路名称", supply: "供电方式",
  sup_mono: "单相（相线 + 中性线）", sup_tri: "三相无中性线（3 相）", sup_triN: "三相带中性线（3 相 + N）", sup_dc: "直流",
  voltage: "电压 U (V)", voltage_tip_mono: "相电压，通常 230 V", voltage_tip_tri: "线电压，通常 400 V",
  phase: "接入相",
  load: "用电设备类型", load_resistif: "阻性（烤炉、加热）", load_moteur: "电动机", load_eclairage: "照明", load_autre: "其他用途",
  pmode: "已知量", pm_P: "功率 P", pm_S: "视在功率 S (kVA)", pm_IB: "铭牌电流",
  power: "功率", unit_ch: "马力 (ch) = 736 W", useful: "输出功率（电机轴上）：考虑效率",
  eta: "效率 η (%)", cosphi: "功率因数 cos φ", ib_value: "电流 (A)",

  prot: "保护电器", prot_disj: "断路器（标准额定值）", prot_fus: "gG 熔断器", prot_reg: "可调断路器 / 电机保护断路器（整定 Ir）",
  dev_disj: "断路器", dev_fus: "gG 熔断器", dev_reg: "可调断路器",
  ir: "整定值 Ir (A)", ir_tip: "留空 = 整定为 IB", rule: "规则：IB ≤ In ≤ Iz",
  k3fus_note: "使用 gG 熔断器时，In 乘以 k3（In < 16 A 时为 1.31；In ≥ 16 A 时为 1.10）。", ratings: "标准额定值",

  cable_word: "电缆", cable_table: "市售电缆选型表", col_cable: "电缆", col_ame: "导体", col_isol: "绝缘", col_type: "结构", col_usage: "用途", col_sections: "截面",
  generic: "未指定电缆（自行选择导体和绝缘）",
  ame: "导体", ame_Cu: "铜", ame_Al: "铝", isol: "绝缘", isol_PVC: "PVC（聚氯乙烯）", isol_PR: "XLPE（交联聚乙烯）/ EPR", isol_PR_short: "XLPE", isol_ELAST: "弹性体（橡胶）",
  pe: "电缆内含保护导体 PE（黄绿）",
  loaded: "载流导体", loaded_note: "单相和直流：2 根载流导体。三相：3 根（中性线不计）。",
  t_multi: "多芯", t_both: "多芯或单芯", t_mono_conduit: "绝缘导线（穿管）",
  u_r2v: "固定安装中最常用：明敷、电缆桥架、穿管、穿管埋地",
  u_ar2v: "大截面（进线、竖井干线）：比铜更便宜、更轻",
  u_h07v: "穿管或线槽内的布线导线（U = 6 mm² 以下单股，R = 10 mm² 起多股）",
  u_h07rnf: "软电缆，用于移动设备、工地、机器接线",
  u_frn05: "固定安装中的小截面（旧装置、商业建筑）",

  letter_table: "选择字母表", col_elem: "导体类型", col_pose: "敷设方式", col_letter: "字母",
  el_cond_multi: "绝缘导线和多芯电缆", el_multi: "多芯电缆", el_mono: "单芯电缆",
  b_conduit: "穿管、型材或线槽内，明敷或暗敷", b_vide: "建筑空腔、吊顶内", b_caniveau: "电缆沟、线条、踢脚线、门框内",
  c_apparent: "沿墙或天花板明敷", c_chemin_np: "在无孔电缆桥架或托架上",
  e_echelle: "在梯架、支架、穿孔电缆桥架上", e_espace: "明敷固定，与墙面保持距离", e_suspendu: "悬挂电缆",
  f_echelle: "在梯架、支架、穿孔电缆桥架上", f_espace: "明敷固定，与墙面保持距离", f_suspendu: "悬挂电缆",
  click_row: "点击与敷设方式对应的行。", letter_res: "选择字母",

  k1_title: "系数 K1（敷设方式）", col_case: "安装情况",
  k1_isol_direct: "电缆直接埋设于隔热材料中",
  k1_isol_conduit: "导管埋设于隔热材料中", k1_multi: "多芯电缆",
  k1_vide: "建筑空腔和电缆沟", k1_plafond: "天花板下敷设", k1_autres: "其他情况",
  k2_title: "系数 K2（相互接触回路的成组）", col_disp: "相互接触电缆的排列", k2_ncirc: "回路数或多芯电缆数",
  k2_noyes: "嵌入或埋设于墙内", k2_c_mur: "单层敷设于墙面、地面或无孔托架", k2_c_plafond: "单层敷设于天花板",
  k2_ef_tablette: "单层敷设于水平穿孔托架或垂直托架", k2_ef_echelle: "单层敷设于电缆梯架、支架等",
  ncirc: "相互接触的回路数（含本回路）", layers: "层数",
  k3_title: "系数 K3（环境温度）", temp: "环境温度 θ (°C)", col_temp: "环境 θ (°C)",
  k3_note: "表中没有该温度时，取紧邻的较高值。",
  neutral: "中性线载流（3 次谐波）：Kn = 0.84",

  ipz_formula: "等效载流量", iz_table: "载流量表 Iz (A)", iz_isol_head: "绝缘及载流导体数（3 或 2）",
  iz_pvc: "橡胶或 PVC", iz_pr: "丁基、XLPE 或 EPR", iz_section: "截面", iz_cu: "铜 (mm²)", iz_al: "铝 (mm²)", iz_letter: "选择字母",
  th_res: "暂定截面（发热）", iz_read: "表中查得 Iz", colkey: "列",

  L: "电缆长度 L (m)", upstream: "上游电压降 (%)", network: "装置供电",
  duUpMode: "上游电压降来源", dup_general: "来自总进线电缆", dup_manual: "手动输入", dup_general_val: "总配电柜处 ΔU（总电缆末端）",
  net_public: "公共低压电网（3 % / 5 %）", net_prive: "自有中压/低压变电站（6 % / 8 %）",
  usage: "回路用途", us_eclairage: "照明", us_autres: "其他用途（动力、加热……）",
  basis: "计算所用电流", basis_IB: "IB（工作电流）", basis_In: "In（额定值，更安全）",
  limit: "允许最大 ΔU", limit_custom: "其他限值 (%)", limit_custom_ph: "留空 = 按标准",
  du_formula: "公式", du_b: "三相 b = 1，单相和直流 b = 2",
  du_rho: "ρ = 0.0225 Ω·mm²/m（铜）；0.036 Ω·mm²/m（铝）", du_lambda: "λ = 0.08 mΩ/m（线路电抗，直流时忽略）",
  du_tries: "截面试算", du_total_eq: "总 ΔU = 上游 ΔU + 电缆 ΔU", col_s: "截面 (mm²)", col_ducable: "电缆 ΔU", col_dutotal: "总 ΔU", col_verdict: "结论",
  ok: "合格", nok: "不合格",
  start: "同时校验电动机启动时的电压降", id_ratio: "Ist / In", cos_start: "启动时 cos φ", start_limit: "启动限值 (%)",
  start_res: "启动时", start_note: "参考值：启动时上游电压降也会增大。",
  du_note: "数值由公式计算：与手册表格可能相差零点几个百分点。",

  final_s: "选定截面", reason_thermal: "由发热决定 (I'z)", reason_du: "由电压降决定", reason_start: "由电动机启动决定",
  check_iz: "校核", to_order: "订购电缆", pe_note: "PE 导体：铜导体 16 mm² 以下与相线截面相同。",
  colours: "颜色：相线 棕 / 黑 / 灰，中性线 蓝，PE 黄绿。",
  not_checked: "CÂBLE DUO 未校验：短路电流、最大保护长度、选择性（参见 Ecodial）。",
  gen_drop_note: "总配电柜处（本电缆末端）的电压降会传递给设为“来自总进线电缆”的出线。",

  b_intro: "分别累加所有设备的有功功率 P 和无功功率 Q（Q = P × tan φ），再计算视在功率 S = √(P² + Q²)。视在功率绝不能直接相加。",
  col_rec: "用电设备", col_type: "类型", col_phase: "相", col_P: "P (W)", col_Q: "Q = P × tan φ (var)", total: "合计",
  ks: "同时系数 Ks", ku_note: "Ku = 各设备的利用系数（1 = 满功率）；Ks = 整体的同时系数。",
  dc_excluded: "未计入平衡的直流回路：",
  phase_title: "各相电流（单相设备分配）", phase_note: "取负荷最大相的电流。",
  unbalanced: "三相不平衡：总电缆按负荷最大相的电流选择。建议更均匀地分配单相设备。",
  warn_noN: "接有单相设备：总进线必须带中性线（3 相 + N）。",
  warn_tri_on_mono: "三相设备不能由单相总进线供电。",
  b_res_I: "需输送的总电流", no_circuits: "请添加回路以进行功率平衡。",
  schema_net_public: "公共低压电网", schema_net_prive: "中压/低压变电站", busbar: "总配电柜",

  answer: "你的答案", check: "检查", reveal: "查看答案",
  student_hint: "学生模式：阅读数据，在表格中点击“圈出”你的选择，然后输入答案。",
  your_letter: "字母", your_k1: "K1", your_k2: "K2", your_k3: "K3", your_k: "K", your_ib: "IB (A)", your_in: "In (A)", your_ipz: "I'z (A)", your_s: "截面 (mm²)", your_du: "电缆 ΔU (%)", your_dut: "总 ΔU (%)", your_sf: "最终截面 (mm²)",
  your_P: "总 P (W)", your_Q: "总 Q (var)", your_S: "S (VA)", your_I: "IB (A)",

  err_ib: "无法计算 IB：请检查功率和电压。",
  err_letter: "请在选择字母表中选择敷设方式。",
  err_k3: "该温度和绝缘下没有 K3 值。",
  err_section: "表中没有合适的截面：该敷设方式下电流过大（考虑并联电缆）。",
  err_du: "没有截面满足电压降要求：长度过长或限值过低。",

  dossier_title: "给客户的设计报告", dossier_intro: "这些信息显示在封面上。报告包含单线图、功率平衡、全部计算书、汇总表和材料清单。",
  client: "客户", address: "工地地址", company: "公司", author: "编制人", reference: "编号", date: "日期", remarks: "备注",
  logo: "公司标志", logo_remove: "移除", exp_pdf: "导出 PDF", exp_html: "导出 HTML", exp_print: "打印报告",
  pdf_desktop_only: "桌面版可直接导出 PDF。这里请导出 HTML，打开文件后打印为 PDF。",
  d_file: "Baogao", d_title: "电气线路选型报告", d_toc: "目录",
  d_s1: "概述与假设", d_s2: "单线图", d_s3: "功率平衡（布舍罗法）", d_s4: "总进线电缆",
  d_s5: "各回路计算书", d_s6: "汇总表", d_s7: "材料清单", d_s8: "研究范围的限制",
  d_std: "参考标准：法国标准 NF C 15-100（IEC 60364）——技术手册方法（选择字母、系数 K1、K2、K3、载流量 Iz）。",
  d_rule: "过载保护：IB ≤ In ≤ Iz（gG 熔断器需乘 k3）。", d_supply: "供电", d_du: "允许最大电压降",
  d_count: "研究的回路数", d_rep: "编号", d_prot: "保护", d_desig: "电缆型号", d_cables: "电缆", d_total_len: "总长度",
  d_note_margin: "计算长度：接线和余量需另行预留。", d_protections: "保护电器", d_qty: "数量",
  d_generated: "由 CÂBLE DUO 生成的文件",

  help_title: "CÂBLE DUO 使用说明",
  update_available: "有新版本：", update_dl: "下载",
  saved: "文件已保存", opened: "项目已打开", bad_file: "该文件不是 CÂBLE DUO 项目。",
  print_sujet: "学生练习", print_corrige: "答案",
  credit: "Jacques Branas 开发的免费教学软件",
  ex_petrin: "和面机（单相电机）", ex_four24: "三相披萨烤炉 24 kW", ex_moteur: "7.5 马力电机", ex_fourmono: "单相烤炉 4.5 kW",
  rt_motor3: "三相电动机", rt_motor1: "单相电动机", rt_heat3: "三相加热器 / 烤炉", rt_heat1: "单相加热器 / 烤炉", rt_light: "照明", rt_socket: "插座", rt_other: "其他设备",
  study_kind: "研究类型", kind_install: "完整装置", kind_single: "单个用电设备",
  kind_install_tip: "单线图、总进线（布舍罗平衡）和多个并联出线设备",
  kind_single_tip: "只研究一个回路，上游没有总进线",
  view_schema: "单线图", schema_sub: "研究的起点", add_receiver: "+ 添加用电设备",
  schema_hint: "用 + 按钮添加并联用电设备，然后点击某条出线（或 Q0 / W0）打开其计算。",
  schema_hint_single: "单个用电设备：点击出线打开其计算。",
  k2_extra: "系数 K2 的特殊情况（勾选）", col_coef: "系数",
  k2_multi: "电缆多层敷设", k2_l2: "2 层", k2_l3: "3 层", k2_l45: "4 或 5 层",
  k2_over9: "超过 9 个相互接触的回路或多芯电缆",
  k2_over9_note: "超过 9 个时不再进一步降低（保持第 9 列的值），嵌入或埋设电缆除外（第 12、16、20 列）。",
  layers_word: "层", k2_col_more: "表中第 12、16 或 20 列", k2_col9: "保持第 9 列的值",
  del_receiver: "删除此用电设备", pick_title: "添加并联用电设备",
  pick_intro: "选择用电设备类型：它会以常用参数接到母线上，你可以在其计算中修改。",
  rec_added: "已添加用电设备", set_wire: "单线图线条颜色", new_title: "新建项目",
  confirm_single: "单个用电设备研究只保留所选回路（或第一个回路）。继续吗？",
  help_new: "<h3>开始研究</h3><p>“新建”提供两种研究类型。<b>完整装置</b>：从<b>单线图</b>开始；<b>+</b> 按钮可在母线上添加并联用电设备（电动机、加热、照明、插座……），无需绘图。点击出线打开其计算，点击 Q0 / W0 打开总进线。<b>单个用电设备</b>：只研究一个回路，没有总进线。研究类型也可在左侧栏更改。</p><h3>K2 的特殊情况</h3><p>在 K2 表下方勾选“多层敷设”（× 0.80、0.73 或 0.70）或“超过 9 根电缆”：计算会自动考虑，公式会详细列出 K2。</p><h3>设置</h3><p>与 LUX DUO 相同：语言（12 种）、主题、字号、圆角、按钮和单线图颜色、背景、面板、顶栏、图纸底色和立体按钮。</p>",
  ex_project: "披萨店——电缆选型练习",
  ex_client: "披萨店（课堂练习）",
  ex_general_st: "披萨店总配电柜由电表柜以 3 相 + 中性线 400 V 供电，电缆 U-1000 R2V 单独敷设于穿孔电缆桥架，L = 30 m，θ = 30 °C。",
  ex_four24_st: "三相披萨烤炉：24 kW | 400 V | 50 Hz，3N AC 接线。XLPE 电缆与另外 4 根电缆（共 5 根）敷设于穿孔电缆桥架，θ = 45 °C。",
  ex_petrin_st: "和面机单相电机：铭牌 4 kW、230 V、22.41 A、cos φ = 0.97。PVC 电缆 2 根载流导体，穿管暗敷于墙内，单独敷设，θ = 30 °C。接于 L2 相。",
  ex_moteur_st: "三相异步电动机 7.5 马力，η = 80 %，cos φ = 0.85，Ist = 7 × In。PVC 电缆敷设于穿孔电缆桥架，5 根电缆相互接触，θ = 40 °C，L = 70 m。上游电压降：2.1 %。",
  ex_fourmono_st: "单相烤炉 4.5 kW 接于 L1 相。XLPE 电缆单独直接埋设于隔热材料中，θ = 40 °C，L = 85 m。上游电压降：2.1 %。",
  notice_online: "完整图文说明（在线，含 PDF 版）",
  help_html: `
    <h3>方法（法国标准 NF C 15-100，IEC 60364）</h3>
    <ol>
      <li><b>工作电流 IB</b>：单相 P = U·I·cos φ，三相 P = √3·U·I·cos φ。电动机铭牌给出输出功率：P<sub>输入</sub> = P<sub>输出</sub> / η。</li>
      <li><b>保护</b>：标准额定值 In ≥ IB（或整定值 Ir）。规则：<b>IB ≤ In ≤ Iz</b>。</li>
      <li><b>电缆</b>：导体（铜 / 铝）、绝缘（PVC / XLPE）、载流导体数（单相 2，三相 3）。</li>
      <li>根据敷设方式确定<b>选择字母</b>（B、C、E、F）。</li>
      <li><b>系数 K1</b>（敷设）、<b>K2</b>（成组）、<b>K3</b>（温度）；K = K1 × K2 × K3。</li>
      <li><b>I'z = In / K</b>（gG 熔断器乘 k3），然后取 Iz ≥ I'z 的第一个截面。</li>
      <li><b>电压降</b>：ΔU = b (ρ L / S cos φ + λ L sin φ) I，再加上游电压降。限值：照明 3 %，其他用途 5 %（公共电网）；自有变电站 6 % 和 8 %。</li>
      <li><b>订购电缆</b>：例如 U-1000 R2V 5G10 = 5 芯，其中一根黄绿线 (G)，截面 10 mm²。</li>
    </ol>
    <h3>两种模式</h3>
    <p><b>计算模式</b>：显示全部结果和高亮表格。<b>学生模式</b>：数据锁定；学生在表格中点击“圈出”选择，输入答案，点击“检查”，并可逐步查看答案。</p>
    <h3>客户报告与打印</h3>
    <p>“客户报告”生成完整报告：带公司标志的封面、假设、单线图、功率平衡、计算书、汇总表和材料清单（桌面版为 PDF，其他情况为 HTML）。“打印”在计算模式下得到答案，在学生模式下得到练习。</p>
    <h3>限制</h3>
    <p>表格来自课堂使用的技术手册。不包括埋地敷设（字母 D）、短路电流计算、最大保护长度和选择性：请使用 Ecodial（施耐德电气）。</p>`
};
