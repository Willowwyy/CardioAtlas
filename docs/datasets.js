/* CardioAtlas dataset catalog — curated 2026-12-03.
 * Counts keep the source's own unit. A blank count means "not confirmed".
 * Access is not a licence grant; verify the source page before use.
 */
window.CARDIO_DATASETS = (() => {
  const rows = [];
  const add = (o) => rows.push({
    scope: "imaging",
    bodyPart: "胸部",
    organs: ["心脏"],
    imageCount: null,
    imageUnit: "",
    caseCount: null,
    caseUnit: "",
    format: "NIfTI",
    access: "直接获取",
    license: "以来源条款为准",
    commercial: "待确认",
    query: "",
    keywords: [],
    ...o,
  });

  /* ── Cardiac MRI ───────────────────────────────────────────── */
  add({
    id: "acdc", name: "ACDC", fullName: "Automated Cardiac Diagnosis Challenge",
    modalities: ["MRI"], tasks: ["分割", "分类", "功能评估"],
    imageCount: null, caseCount: 150, caseUnit: "例检查", year: 2017,
    access: "直接获取", license: "仅学术研究", commercial: "否",
    source: "https://www.creatis.insa-lyon.fr/Challenge/acdc/databases.html",
    description: "短轴 cine MRI 经典基准，标注左右心室与左室心肌，并按正常、梗死、扩张型及肥厚型心肌病等分组。",
    notes: "150 次检查来自 150 名不同患者，训练 100、测试 50；影像与金标准仍公开。门户可能要求注册，引用要求见官网。",
    keywords: ["心脏磁共振", "cine", "心室分割", "心肌病"],
  });
  add({
    id: "mnms", name: "M&Ms", fullName: "Multi-Centre, Multi-Vendor and Multi-Disease Cardiac Segmentation",
    modalities: ["MRI"], tasks: ["分割"], year: 2020,
    imageCount: null, caseCount: 375, caseUnit: "名患者",
    access: "注册 / 申请", license: "数据使用协议", commercial: "否",
    source: "https://www.ub.edu/mnms/download.php",
    description: "多中心、多厂商心脏 MRI，覆盖多种心肌病，重点评估心室与心肌分割的跨域泛化。",
    notes: "挑战队列 375 人；常规表单可申请 345 例，加拿大中心另 30 例需合作。不能把 375 全部标成直接开放。",
    keywords: ["域泛化", "多中心", "心室分割"],
  });
  add({
    id: "mnms2", name: "M&Ms-2", fullName: "Multi-Disease, Multi-View & Multi-Center Right Ventricular Segmentation",
    modalities: ["MRI"], tasks: ["分割"], year: 2021,
    imageCount: null, caseCount: 360, caseUnit: "名患者",
    access: "注册 / 申请", license: "数据使用协议", commercial: "否",
    source: "https://www.ub.edu/mnms-2/download.php",
    description: "短轴与四腔长轴 MRI，面向复杂右心室形态的多视图分割，覆盖法洛四联症、心室扩张等人群。",
    notes: "训练 160、验证 40、测试 160；完整数据集已发布，需填表并接受协议后邮件获取。",
    keywords: ["右心室", "法洛四联症", "多视图"],
  });
  add({
    id: "mmwhs", name: "MM-WHS", fullName: "Multi-Modality Whole Heart Segmentation",
    modalities: ["MRI", "CT"], tasks: ["分割"], year: 2017,
    imageCount: 120, imageUnit: "个三维体积",
    access: "注册 / 申请", license: "数据使用协议", commercial: "否",
    source: "https://zmiclab.github.io/zxh/0/mmwhs/",
    description: "CT 与 MRI 全心七结构分割基准，适合跨模态、配准与全心解剖建模。",
    notes: "60 个 CT/CTA + 60 个 MRI，训练各 20、测试各 40；CT 与 MRI 不保证同一患者配对。需签表申请，禁止转发。",
    keywords: ["全心分割", "跨模态", "CT"],
  });
  add({
    id: "myops", name: "MyoPS 2020", fullName: "Myocardial Pathology Segmentation",
    modalities: ["MRI"], tasks: ["分割"], year: 2020,
    imageCount: null, caseCount: 45, caseUnit: "名患者",
    access: "注册 / 申请", license: "数据使用协议", commercial: "否",
    source: "https://zmiclab.github.io/zxh/0/myops20/",
    description: "LGE、T2 与 bSSFP 三序列 MRI，标注正常心肌、梗死和水肿区域，面向多序列病灶分割。",
    notes: "45 名患者各有三序列，不是 135 人；需签署注册协议，原项目已停止维护，下载链路请复核。",
    keywords: ["心肌梗死", "水肿", "多序列"],
  });
  add({
    id: "emidec", name: "EMIDEC", fullName: "Evaluation of Myocardial Infarction from Delayed-Enhancement CMR",
    modalities: ["MRI"], tasks: ["分割", "分类"], year: 2020,
    imageCount: null, caseCount: 150, caseUnit: "例检查",
    access: "注册 / 申请", license: "CC BY-NC-SA 4.0", commercial: "否",
    source: "https://emidec.com/dataset",
    description: "延迟增强心脏 MRI，包含心肌、心腔、梗死与无复流区标注，以及部分临床变量。",
    notes: "训练 100 例（正常 33、病理 67），测试 50 例（正常 17、病理 33）；测试标签是否公开需在页面确认。",
    keywords: ["延迟增强", "梗死", "无复流"],
  });
  add({
    id: "la2018", name: "LA 2018", fullName: "2018 Atria Segmentation Challenge (LASC)",
    modalities: ["MRI"], tasks: ["分割"], year: 2018,
    imageCount: null, caseCount: 154, caseUnit: "名患者",
    access: "待核实", license: "以来源条款为准", commercial: "待确认",
    source: "https://www.cardiacatlas.org/atriaseg2018-challenge/",
    description: "房颤患者三维 LGE MRI，标注左心房腔，包含消融前后影像。",
    notes: "训练 100 例影像加左房标签，测试 54 例影像；官网对测试标签是否公开表述不一致，下载链路需核实。",
    keywords: ["左心房", "房颤", "LGE"],
  });
  add({
    id: "lascarqs", name: "LAScarQS 2022", fullName: "Left Atrial and Scar Quantification & Segmentation",
    modalities: ["MRI"], tasks: ["分割"], year: 2022,
    imageCount: 194, imageUnit: "个三维体积",
    access: "注册 / 申请", license: "CC BY-NC-ND 4.0", commercial: "否",
    source: "https://zmiclab.github.io/projects/lascarqs22/data.html",
    description: "多中心 LGE MRI，提供左心房腔与房壁瘢痕分割，服务房颤消融评估。",
    notes: "194 个体积为挑战规模，当前可申请下载的具体数量与任务划分未确认；需签协议并邮件联系。",
    keywords: ["左房瘢痕", "房颤", "消融"],
  });
  add({
    id: "hvsmr2016", name: "HVSMR 2016", fullName: "Whole-Heart Segmentation in Congenital Heart Disease",
    modalities: ["MRI"], tasks: ["分割"], year: 2016,
    imageCount: 19, imageUnit: "个三维体积",
    access: "待核实", license: "以来源条款为准", commercial: "待确认",
    source: "https://segchd.csail.mit.edu/data.html",
    query: "https://www.kaggle.com/datasets/sachinkojrada/hvsmr",
    description: "复杂先天性心脏病三维心血管 MRI，标注心肌与血池，是早期全心分割基准。",
    notes: "官方原挑战数据已不可用；Kaggle 上的 19 例为社区镜像，非官方发布。新项目优先使用 HVSMR-2.0。",
    keywords: ["先心病", "全心分割", "历史数据"],
  });
  add({
    id: "hvsmr2", name: "HVSMR-2.0", fullName: "Whole-heart segmentation in congenital heart disease",
    modalities: ["MRI"], tasks: ["分割"], year: 2024,
    imageCount: 60, imageUnit: "个三维体积",
    access: "直接获取", license: "以 Figshare 记录为准", commercial: "待确认",
    source: "https://segchd.csail.mit.edu/",
    query: "https://api.figshare.com/v2/collections/7074755",
    description: "先心病三维 MRI，八结构全心分割（四心腔与四大血管），是 HVSMR 的现行扩展。",
    notes: "60 个扫描；原始、裁剪与归一化版本不是 180 个独立样本。前 20 个影像来自旧版但标签重新定义，跨版本实验注意泄漏。",
    keywords: ["先心病", "八结构", "全心分割"],
  });
  add({
    id: "mscmrseg", name: "MS-CMRSeg 2019", fullName: "Multi-Sequence Cardiac MR Segmentation",
    modalities: ["MRI"], tasks: ["分割"], year: 2019,
    imageCount: null, caseCount: 45, caseUnit: "名患者",
    access: "注册 / 申请", license: "数据使用协议", commercial: "否",
    source: "https://zmiclab.github.io/zxh/0/mscmrseg19/data.html",
    description: "LGE、T2、bSSFP 三序列 MRI，利用辅助序列分割心室与心肌，面向心肌病结构分析。",
    notes: "45 名患者、每人三序列；原挑战 LGE 仅 5 例开发标注、40 例测试影像。不是默认的瘢痕病灶数据集。",
    keywords: ["心肌病", "多序列", "结构分割"],
  });
  add({
    id: "sunnybrook", name: "Sunnybrook", fullName: "Sunnybrook Cardiac Data",
    modalities: ["MRI"], tasks: ["分割", "功能评估"], year: 2009,
    imageCount: null, caseCount: 45, caseUnit: "例检查",
    access: "直接获取", license: "CC0 1.0", commercial: "是",
    source: "https://www.cardiacatlas.org/sunnybrook-cardiac-data/",
    description: "经典 cine MRI 左室分割资源，包含正常、左室肥厚及有/无梗死的心衰病例。",
    notes: "45 例检查，五批 DICOM 为 9+10+10+10+6；提供人工轮廓、患者信息和模型。CAP 政策不要求申请授权。",
    keywords: ["左室分割", "心衰", "Cine"],
  });
  add({
    id: "ocmr", name: "OCMR", fullName: "Open-Access Multi-Coil k-Space Dataset for Cardiac MRI",
    modalities: ["MRI"], tasks: ["重建"], year: 2020,
    imageCount: 265, imageUnit: "个扫描序列", format: "HDF5 / ISMRMRD",
    access: "直接获取", license: "研究 / 教育用途条款", commercial: "否",
    source: "https://github.com/MRIOSU/OCMR",
    query: "https://www.ocmr.info/download/",
    description: "多线圈心脏 cine MRI 原始 k-space，面向加速采集与欠采样重建。",
    notes: "53 个全采样序列（81 切片）与 212 个前瞻性欠采样序列（842 切片）；不是 265 名患者，也不默认带解剖分割标签。",
    keywords: ["k-space", "加速重建", "多线圈"],
  });
  add({
    id: "cmrxmotion", name: "CMRxMotion", fullName: "Extreme Cardiac MRI Analysis under Respiratory Motion",
    modalities: ["MRI"], tasks: ["分割", "分类"], year: 2022,
    imageCount: 320, imageUnit: "个三维体积", caseCount: 40, caseUnit: "名志愿者",
    access: "注册 / 申请", license: "挑战赛数据协议", commercial: "否",
    source: "https://www.synapse.org/#!Synapse:syn28503327/files/",
    description: "健康志愿者在四种屏气行为下采集的 cine MRI，含可控呼吸运动伪影与图像质量分级。",
    notes: "官方总结为 320 个体积、40 名志愿者，训练 160 / 验证 40 / 测试 120；部分目录写 360，本表采用官方口径。",
    keywords: ["呼吸运动", "伪影", "图像质量"],
  });
  add({
    id: "care-myops", name: "CARE MyoPS++ 2024", fullName: "MICCAI 2024 CARE Track 4 — MyoPS++",
    modalities: ["MRI"], tasks: ["分割"], year: 2024,
    imageCount: 225200, imageUnit: "张影像", caseCount: 2741, caseUnit: "例",
    access: "注册 / 申请", license: "挑战赛数据协议", commercial: "否",
    source: "https://zmic.org.cn/care_2024/track4/#data",
    description: "多中心多序列心脏 MRI 病变分割，联合 bSSFP 解剖、LGE 瘢痕与 T2 水肿信息。",
    notes: "真实数据存在序列缺失、空间错位与质量差异；重点考察不完整多模态下的心肌病变分割。规模按官方目录口径。",
    keywords: ["心肌病变", "多序列", "缺失模态"],
  });
  add({
    id: "care-whs", name: "CARE WHS++ 2024", fullName: "MICCAI 2024 CARE Track 5 — Whole Heart Segmentation++",
    modalities: ["CT", "MRI"], tasks: ["分割"], year: 2024,
    imageCount: null, caseCount: 206, caseUnit: "例",
    access: "注册 / 申请", license: "挑战赛数据协议", commercial: "否",
    source: "https://zmic.org.cn/care_2024/track5/",
    description: "多中心 CT 与 MRI 全心分割，覆盖不同扫描协议和模态形成的显著域差异。",
    notes: "206 例为挑战规模；训练、验证与测试划分及实际可下载范围以官网为准。",
    keywords: ["全心分割", "跨中心", "域差异"],
  });
  add({
    id: "care-lascarqs", name: "CARE LAScarQS++ 2024", fullName: "MICCAI 2024 CARE Track 2 — LAScarQS++",
    modalities: ["MRI"], tasks: ["分割"], year: 2024,
    imageCount: null, caseCount: 194, caseUnit: "例",
    access: "注册 / 申请", license: "挑战赛数据协议", commercial: "否",
    source: "https://zmic.org.cn/care_2024/track2/",
    description: "低质量 LGE MRI 的左心房与房壁瘢痕分割，面向房颤消融规划和心脏数字孪生。",
    notes: "194 例为挑战规模；薄房壁、组织增强和复杂瘢痕形态是主要难点。与 LAScarQS 2022 有延续关系，但任务与数据划分不同。",
    keywords: ["左房瘢痕", "低质量 LGE", "房颤"],
  });
  add({
    id: "msd-heart", name: "MSD Task02 Heart", fullName: "Medical Segmentation Decathlon — Left Atrium",
    modalities: ["MRI"], tasks: ["分割"], year: 2018,
    imageCount: 30, imageUnit: "个三维体积", caseCount: 30, caseUnit: "例",
    access: "直接获取", license: "CC BY-SA 4.0", commercial: "是",
    source: "http://medicaldecathlon.com/",
    description: "医学分割十项全能中的左心房 MRI 分割任务，含 30 例标注数据与标准划分。",
    notes: "Task02 即 Left Atrium；部分目录把“MSD-LeftAtrium”另列一项，实为同一任务，本表只保留一条以避免重复计数。",
    keywords: ["左心房", "十项全能", "MRI"],
  });
  add({
    id: "cmrxrecon2025", name: "CMRxRecon2025", fullName: "Cardiac MRI Reconstruction Challenge 2025",
    modalities: ["MRI"], tasks: ["重建"], year: 2025,
    imageCount: null, caseCount: 600, caseUnit: "名志愿者",
    access: "注册 / 申请", license: "挑战赛数据协议", commercial: "否",
    source: "https://www.synapse.org/Synapse:syn64952554/datasets",
    query: "https://cmrxrecon.github.io/2025/Home.html",
    description: "多中心、多厂商、多协议心脏 MRI 原始 k-space，覆盖 cine、Mapping、LGE、灌注等模态。",
    notes: "约 600 名志愿者，训练 200 / 验证 100 / 测试 300；面向重建基础模型与跨域泛化。",
    keywords: ["k-space", "重建", "多模态"],
  });

  /* ── Cardiac ultrasound ────────────────────────────────────── */
  add({
    id: "camus", name: "CAMUS", fullName: "Cardiac Acquisitions for Multi-structure Ultrasound Segmentation",
    modalities: ["超声"], tasks: ["分割", "功能评估"], year: 2019,
    imageCount: 1000, imageUnit: "段视频", caseCount: 500, caseUnit: "名患者", format: "NIfTI / AVI",
    access: "直接获取", license: "仅学术研究", commercial: "否",
    source: "https://www.creatis.insa-lyon.fr/Challenge/camus/",
    description: "心尖二腔与四腔超声，标注左心室、心肌和左心房，支持分割与射血分数评估。",
    notes: "500 名患者、约 1000 段视频；训练 450、测试 50。保留真实临床图像质量差异，低 EF 不等同于疾病标签。",
    keywords: ["超声心动图", "射血分数", "左心房"],
  });
  add({
    id: "echonet-dynamic", name: "EchoNet-Dynamic", fullName: "Video-based AI for beat-to-beat cardiac function",
    modalities: ["超声"], tasks: ["分割", "功能评估"], year: 2020,
    imageCount: 10030, imageUnit: "段视频", format: "AVI",
    access: "注册 / 申请", license: "研究使用协议", commercial: "否",
    source: "https://echonet.github.io/dynamic/",
    description: "心尖四腔超声视频，关联射血分数、心室容积及舒张末/收缩末左室轮廓。",
    notes: "10,030 段有标注视频，不是逐帧全量人工分割；需经 Stanford AIMI / Redivis 注册，禁止再分发。",
    keywords: ["超声", "EF", "视频"],
  });
  add({
    id: "echonet-pediatric", name: "EchoNet-Pediatric", fullName: "Pediatric echocardiography for ventricular function",
    modalities: ["超声"], tasks: ["分割", "功能评估"], year: 2023,
    imageCount: null, caseCount: null, format: "AVI",
    access: "注册 / 申请", license: "研究使用协议", commercial: "否",
    source: "https://echonet.github.io/pediatric/",
    description: "儿童心尖四腔与短轴超声视频，研究儿童左室容积与射血分数。",
    notes: "官网概述 7,643 段、细分 3,176+4,424=7,600 段，数字存在冲突；精确发布规模未确认，因此不填数量。",
    keywords: ["儿童", "超声", "心室功能"],
  });
  add({
    id: "echonet-lvh", name: "EchoNet-LVH", fullName: "Echocardiographic assessment of left ventricular hypertrophy",
    modalities: ["超声"], tasks: ["功能评估"], year: 2023,
    imageCount: 12000, imageUnit: "段视频", format: "AVI",
    access: "注册 / 申请", license: "研究使用协议", commercial: "否",
    source: "https://echonet.github.io/lvh/",
    description: "胸骨旁长轴超声视频，标注室间隔、左室内径与后壁厚度，用于左室肥厚量化。",
    notes: "12,000 段有标注视频；论文中的病因分类额外队列是否全部随包发布未确认。",
    keywords: ["左室肥厚", "壁厚", "超声"],
  });
  add({
    id: "hmc-qu", name: "HMC-QU", fullName: "Hamad Medical Corporation — Qatar University Echocardiography",
    modalities: ["超声"], tasks: ["检测", "分割", "分类"], year: 2020,
    imageCount: 322, imageUnit: "段视频", caseCount: 162, caseUnit: "名患者", format: "AVI / MAT",
    access: "直接获取", license: "以来源条款为准", commercial: "待确认",
    source: "https://www.kaggle.com/datasets/aysendegerli/hmc-qu-dataset",
    query: "https://github.com/degerliaysen/MultiEchoAI",
    description: "心尖四腔与二腔超声，面向心肌梗死检测和左室壁分割，含 93 例 MI 与 69 例正常对照。",
    notes: "162 段 A4C + 160 段 A2C；109 段 A4C 提供逐帧左室壁掩膜（224×224）。作者指定 Kaggle 渠道，也可邮件申请。",
    keywords: ["心肌梗死", "室壁运动", "超声"],
  });
  add({
    id: "cardiacuda", name: "CardiacUDA / CardiacUDC", fullName: "Cardiac Ultrasound Domain Adaptation Dataset",
    modalities: ["超声"], tasks: ["分割", "分类"], year: 2022,
    imageCount: 992, imageUnit: "段视频", caseCount: 100, caseUnit: "名患者", format: "AVI / NIfTI",
    access: "直接获取", license: "以仓库条款为准", commercial: "待确认",
    source: "https://github.com/zhuyun1029/CardiacUDA",
    description: "两家医院的多中心超声视频，每名患者四种标准视图，标注左/右心室、肺动脉及四腔结构。",
    notes: "G 医院 516 段、R 医院 476 段，共约 100 名患者；每段至少一个心动周期。目录中的 CardiacUDC 为同一数据集的另一写法。",
    keywords: ["域适应", "多中心", "心室分割"],
  });
  add({
    id: "cardiacnet", name: "CardiacNet-PAH & ASD", fullName: "CardiacNet Dataset for Pulmonary Arterial Hypertension and Atrial Septal Defect",
    modalities: ["超声"], tasks: ["分类", "分割"], year: 2021,
    imageCount: null, caseCount: 751, caseUnit: "例", format: "AVI",
    access: "直接获取", license: "仅学术研究", commercial: "否",
    source: "https://github.com/helloyangyuhao/CardiacNet-Dataset",
    description: "面向肺动脉高压与房间隔缺损的超声数据集，包含分类标签及部分结构分割。",
    notes: "751 例为两个子集合计；PAH 与 ASD 的分别规模、视图和划分需在仓库确认。",
    keywords: ["肺动脉高压", "房间隔缺损", "右心"],
  });
  add({
    id: "echocp", name: "EchoCP", fullName: "Contrast Transthoracic Echocardiography for Patent Foramen Ovale",
    modalities: ["超声"], tasks: ["分割", "分类"], year: 2021,
    imageCount: null, caseCount: 30, caseUnit: "例", format: "AVI",
    access: "直接获取", license: "以仓库条款为准", commercial: "待确认",
    source: "https://github.com/laiyu1/EchoCP",
    description: "对比经胸超声心动图（cTTE）数据，包含静息与 Valsalva 动作视频及卵圆孔未闭分级。",
    notes: "30 例；作者定位为首个针对 PFO 的公开 cTTE 数据集。具体视频数与许可请以仓库为准。",
    keywords: ["卵圆孔未闭", "cTTE", "Valsalva"],
  });
  add({
    id: "rwma", name: "Regional Wall Motion", fullName: "Regional Wall Motion Abnormality Echocardiography",
    modalities: ["超声"], tasks: ["分割", "检测"], year: 2020,
    imageCount: 198, imageUnit: "段视频", format: "AVI / WFDB",
    access: "直接获取", license: "PhysioNet 页面条款", commercial: "待确认",
    source: "https://physionet.org/content/regional-wall-motion-abnormality-echo/1.0.0/",
    description: "保留完整心动周期时间信息的超声视频，用于自动识别局部室壁运动异常。",
    notes: "198 段视频；任务强调无需人工选取收缩/舒张帧的 RWMA 检测。许可与商用条件以 PhysioNet 页面为准。",
    keywords: ["室壁运动", "RWMA", "超声"],
  });
  add({
    id: "mvseg", name: "MVSeg-3DTEE 2023", fullName: "3D Transesophageal Echocardiography Mitral Valve Segmentation",
    modalities: ["超声"], tasks: ["分割"], year: 2023,
    imageCount: 175, imageUnit: "个三维容积", format: "NIfTI",
    access: "注册 / 申请", license: "挑战赛数据协议", commercial: "否",
    source: "https://www.synapse.org/Synapse:syn52383425.1/datasets/",
    description: "三维经食管超声心动图，标注舒张末期二尖瓣叶，面向瓣膜介入规划。",
    notes: "175 个 3D TEE 容积；超声散斑、薄叶片和边界不清是主要难点。需 Synapse 账号并遵守挑战赛条款。",
    keywords: ["二尖瓣", "3D TEE", "瓣膜"],
  });
  add({
    id: "bing-echo", name: "Bing Echo View", fullName: "Bing Echo View Classification Dataset",
    modalities: ["超声"], tasks: ["分类"], year: 2020,
    imageCount: null, caseCount: null, format: "AVI",
    access: "待核实", license: "以来源条款为准", commercial: "待确认",
    source: "https://www.kaggle.com/datasets/jeremyrowen/bing-echo-view-classification-dataset",
    description: "从公开网络筛选的少样本超声心动图视图集，覆盖二腔、四腔、五腔、短轴、长轴、M 型与连续波多普勒。",
    notes: "来源为网络图像而非临床连续队列；图像与病例数量未确认，适合视图分类的少样本实验，不宜作为临床基准。",
    keywords: ["视图分类", "少样本", "网络数据"],
  });

  /* ── Cardiac CT / X-ray ────────────────────────────────────── */
  add({
    id: "asoca", name: "ASOCA", fullName: "Automated Segmentation of Coronary Arteries",
    modalities: ["CT"], tasks: ["分割"], year: 2020,
    imageCount: null, caseCount: 40, caseUnit: "例检查",
    access: "注册 / 申请", license: "受限访问协议", commercial: "否",
    source: "https://reshare.ukdataservice.ac.uk/855916/",
    query: "https://asoca.grand-challenge.org/",
    description: "冠状动脉 CTA，提供正常与患病病例的管腔分割，以及中心线、网格等几何资源。",
    notes: "现行发布 20 例正常 + 20 例患病；历史挑战设计为 60 例，不能写成当前可下载规模。需 UK Data Service 注册并获所有者许可。",
    keywords: ["冠状动脉", "CCTA", "管腔分割"],
  });
  add({
    id: "imagecas", name: "ImageCAS", fullName: "Large-scale Coronary Artery Segmentation from CT Angiography",
    modalities: ["CT"], tasks: ["分割"], year: 2022,
    imageCount: 1000, imageUnit: "个三维体积（约）",
    access: "注册 / 申请", license: "仅学术研究", commercial: "否",
    source: "https://github.com/XiaoweiXu/ImageCAS-A-Large-Scale-Dataset-and-Benchmark-for-Coronary-Artery-Segmentation-based-on-CT",
    description: "大规模三维 CTA 冠状动脉分割资源，面向细小、分支复杂的冠脉树建模。",
    notes: "作者写明约 1,000 个三维 CTA；2023 年更新曾修正重复病例，精确独立病例数未确认。使用前记录版本并检查重复。",
    keywords: ["冠状动脉", "CTA", "分割"],
  });
  add({
    id: "arcade", name: "ARCADE", fullName: "Automatic Region-based Coronary Artery Disease Diagnostics using X-ray Angiography",
    modalities: ["X线"], tasks: ["分割", "检测"], year: 2023,
    imageCount: 1500, imageUnit: "张图像 / 任务", format: "PNG / JSON",
    access: "直接获取", license: "以 Zenodo 记录为准", commercial: "待确认",
    source: "https://zenodo.org/records/8386059",
    query: "https://github.com/cmctec/ARCADE",
    description: "X 线冠状动脉造影帧，支持冠脉节段实例分割与狭窄区域检测。",
    notes: "两个任务各 1,500 张：训练 1,000、验证 200、测试 300；不是 3,000 名患者或独立检查。",
    keywords: ["冠脉造影", "狭窄", "XCA"],
  });
  add({
    id: "chd68", name: "CHD68", fullName: "Congenital Heart Disease CT Dataset",
    modalities: ["CT"], tasks: ["分割"], year: 2022,
    imageCount: 68, imageUnit: "个三维体积",
    access: "待核实", license: "仅学术研究", commercial: "否",
    source: "https://www.sciencedirect.com/science/article/pii/S1361841520300122",
    query: "https://github.com/wululude/DiffusionCardio",
    description: "68 例不同先天性心脏病病例的三维心脏 CT，面向复杂心脏与大血管畸形的分割研究。",
    notes: "数据可用性与下载入口需向作者或论文补充材料确认；仓库主要提供方法代码。",
    keywords: ["先心病", "CT", "大血管"],
  });
  add({
    id: "imagechd", name: "ImageCHD", fullName: "Image-based Congenital Heart Disease Classification",
    modalities: ["CT"], tasks: ["分类"], year: 2022,
    imageCount: 100, imageUnit: "个三维体积",
    access: "待核实", license: "仅学术研究", commercial: "否",
    source: "https://github.com/wululude/DiffusionCardio",
    description: "公开的先心病三维 CT 分类数据，覆盖多种 CHD 类型，难点在整体结构与血管连接。",
    notes: "100 个三维体积；下载入口与许可需在仓库/论文确认。",
    keywords: ["先心病", "CT", "分类"],
  });
  add({
    id: "hocmvalves", name: "HOCMvalvesSeg", fullName: "HOCM Valve and Myectomy Segmentation",
    modalities: ["CT"], tasks: ["分割"], year: 2023,
    imageCount: 27, imageUnit: "个三维体积",
    access: "待核实", license: "仅学术研究", commercial: "否",
    source: "https://github.com/wululude/DiffusionCardio",
    description: "肥厚型梗阻性心肌病手术规划 CT，标注主动脉瓣、二尖瓣、心腔、心肌及拟切除心肌等七类结构。",
    notes: "27 个三维 CT；由两名放射科医师标注。下载入口与许可需在仓库确认。",
    keywords: ["HOCM", "瓣膜", "手术规划"],
  });
  add({
    id: "chexchonet", name: "CheXchoNet", fullName: "Chest Radiographs with Gold Standard Echocardiography Labels", scope: "multi",
    modalities: ["X线"], tasks: ["分类"], year: 2024,
    imageCount: 71589, imageUnit: "张胸片", caseCount: 24689, caseUnit: "名患者", format: "DICOM / PNG / CSV",
    access: "注册 / 申请", license: "PhysioNet Restricted License 1.5.0", commercial: "否",
    source: "https://physionet.org/content/chexchonet/1.0.0/",
    description: "胸片与同一患者的超声心动图测量配对，用于从胸片识别左室肥厚和左室扩大等结构异常。",
    notes: "71,589 张胸片、24,689 名患者；需接受 PhysioNet 数据使用协议。不是心脏影像本身，但提供心脏结构金标准标签。",
    keywords: ["胸片", "超声标签", "左室肥厚"],
  });
  add({
    id: "ct-rate", name: "CT-RATE", fullName: "Chest CT with Radiology Reports and Multi-Abnormality Labels", scope: "multi",
    modalities: ["CT"], tasks: ["报告生成", "分类"], year: 2024,
    imageCount: 25692, imageUnit: "个CT体积", caseCount: 25692, caseUnit: "次检查", format: "NIfTI / CSV",
    access: "注册 / 申请", license: "CC BY-NC-SA 4.0", commercial: "否",
    source: "https://huggingface.co/datasets/ibrahimhamamci/CT-RATE",
    description: "大规模非增强胸部 3D CT，与放射学报告、多异常标签和元数据对齐，可用于胸部及心脏结构研究。",
    notes: "25,692 个 CT 体积来自 25,692 次检查；同一检查的多个重建不重复计数。需接受 Hugging Face 门控条件。",
    keywords: ["胸部CT", "报告", "多异常"],
  });

  /* ── ECG ───────────────────────────────────────────────────── */
  add({
    id: "ptb-xl", name: "PTB-XL", fullName: "A Large Publicly Available Electrocardiography Dataset",
    scope: "ecg", modalities: ["ECG"], tasks: ["分类"], year: 2020,
    imageCount: 21799, imageUnit: "条记录", caseCount: 18869, caseUnit: "名患者", format: "WFDB / CSV",
    access: "直接获取", license: "CC BY 4.0", commercial: "是",
    source: "https://physionet.org/content/ptb-xl/1.0.3/",
    description: "大规模 12 导联临床心电图，含多标签诊断，适合临床分类与患者级验证。",
    notes: "v1.0.3：21,799 条记录、18,869 名患者、每条 10 秒；500 Hz 与 100 Hz 版本不是独立样本。",
    keywords: ["12导联", "心电图", "诊断分类"],
  });
  add({
    id: "ptbdb", name: "PTB Diagnostic", fullName: "PTB Diagnostic ECG Database",
    scope: "ecg", modalities: ["ECG"], tasks: ["分类"], year: 2004,
    imageCount: 549, imageUnit: "条记录", caseCount: 290, caseUnit: "名受试者", format: "WFDB",
    access: "直接获取", license: "ODC-BY 1.0", commercial: "是",
    source: "https://physionet.org/content/ptbdb/1.0.0/",
    description: "含标准 12 导联与 3 路 Frank 导联的诊断心电图，覆盖心肌梗死、心肌病及健康对照。",
    notes: "549 条记录、290 人、15 路同步信号；268 人附临床摘要。临床摘要不是配对影像。",
    keywords: ["15导联", "Frank导联", "心肌梗死"],
  });
  add({
    id: "mitdb", name: "MIT-BIH Arrhythmia", fullName: "MIT-BIH Arrhythmia Database",
    scope: "ecg", modalities: ["ECG"], tasks: ["分类", "检测"], year: 1980,
    imageCount: 48, imageUnit: "条记录", caseCount: 47, caseUnit: "名受试者", format: "WFDB",
    access: "直接获取", license: "ODC-BY 1.0", commercial: "是",
    source: "https://physionet.org/content/mitdb/1.0.0/",
    description: "经典双通道动态心电基准，提供专家复核的心搏与节律标注。",
    notes: "48 条记录来自 47 人，每条约半小时，约 110,000 个心搏标注；既有随机片段，也有覆盖少见异常的筛选片段。",
    keywords: ["心律失常", "心搏标注", "Holter"],
  });
  add({
    id: "afdb", name: "MIT-BIH AFDB", fullName: "MIT-BIH Atrial Fibrillation Database",
    scope: "ecg", modalities: ["ECG"], tasks: ["分类", "检测"], year: 1983,
    imageCount: 23, imageUnit: "条波形记录", format: "WFDB",
    access: "直接获取", license: "ODC-BY 1.0", commercial: "是",
    source: "https://physionet.org/content/afdb/1.0.0/",
    description: "面向阵发性房颤的长程动态心电，包含人工节律标注与心搏标注。",
    notes: "全库 25 条记录，但仅 23 条有 ECG 波形；00735、03665 仅提供标注，因此按 23 条可用波形计。",
    keywords: ["房颤", "房扑", "节律"],
  });
  add({
    id: "nsrdb", name: "MIT-BIH NSRDB", fullName: "MIT-BIH Normal Sinus Rhythm Database",
    scope: "ecg", modalities: ["ECG"], tasks: ["波形分析"], year: 1990,
    imageCount: 18, imageUnit: "条记录", caseCount: 18, caseUnit: "名受试者", format: "WFDB",
    access: "直接获取", license: "ODC-BY 1.0", commercial: "是",
    source: "https://physionet.org/content/nsrdb/1.0.0/",
    description: "无显著心律失常人群的长程心电，适用于正常节律与心率变异性研究。",
    notes: "18 名受试者，双通道 128 Hz；不将所有记录统一表述为整 24 小时。",
    keywords: ["正常节律", "HRV", "长程"],
  });
  add({
    id: "incart", name: "INCART", fullName: "St Petersburg INCART 12-lead Arrhythmia Database",
    scope: "ecg", modalities: ["ECG"], tasks: ["分类", "检测"], year: 2008,
    imageCount: 75, imageUnit: "条记录", caseCount: 32, caseUnit: "名患者", format: "WFDB",
    access: "直接获取", license: "ODC-BY 1.0", commercial: "是",
    source: "https://physionet.org/content/incartdb/1.0.0/",
    description: "12 导联动态心电，提供超过 175,000 个心搏标注，来源患者接受冠心病相关检查。",
    notes: "原库 75 条记录来自 32 份 Holter / 32 人；挑战赛 74 条是另一子集口径。",
    keywords: ["12导联", "冠心病", "异位搏动"],
  });
  add({
    id: "chapman", name: "Chapman-Shaoxing", fullName: "Chapman-Shaoxing 12-lead ECG · CinC 2021 Public Training Subset",
    scope: "ecg", modalities: ["ECG"], tasks: ["分类"], year: 2021,
    imageCount: 10247, imageUnit: "条记录", format: "WFDB / CSV",
    access: "直接获取", license: "以挑战赛页面为准", commercial: "待确认",
    source: "https://physionet.org/content/challenge-2021/1.0.3/training/chapman_shaoxing/",
    description: "来自绍兴的 12 导联临床心电训练子库，可用于心律与心血管异常分类。",
    notes: "采用 CinC 2021 发布子库口径：10,247 条、每条 10 秒；不采用原始 Figshare 的 10,646 名患者口径。",
    keywords: ["12导联", "挑战赛", "临床心电"],
  });
  add({
    id: "ningbo", name: "Ningbo", fullName: "Ningbo First Hospital 12-lead ECG · CinC 2021 Public Training Subset",
    scope: "ecg", modalities: ["ECG"], tasks: ["分类"], year: 2021,
    imageCount: 34905, imageUnit: "条记录", format: "WFDB / CSV",
    access: "直接获取", license: "以挑战赛页面为准", commercial: "待确认",
    source: "https://physionet.org/content/challenge-2021/1.0.3/training/ningbo/",
    description: "宁波第一医院的 12 导联心电公开训练子库，适合多来源诊断模型研究。",
    notes: "34,905 条公开训练记录，独立患者数未确认；与 Chapman-Shaoxing 是分别列出的来源子库。",
    keywords: ["12导联", "挑战赛", "多中心"],
  });
  add({
    id: "cpsc2018", name: "CPSC 2018", fullName: "China Physiological Signal Challenge 2018 · Public Training Set",
    scope: "ecg", modalities: ["ECG"], tasks: ["分类"], year: 2018,
    imageCount: 6877, imageUnit: "条记录", format: "WFDB / CSV",
    access: "待核实", license: "以官方页面为准", commercial: "待确认",
    source: "https://physionet.org/content/challenge-2020/1.0.2/",
    description: "12 导联心电异常分类训练集，包含正常及心律、传导、ST 段异常。",
    notes: "6,877 条公开训练记录，每条 6–60 秒；官方确认公开，但当前完整下载链路未核实。不含隐藏测试集。",
    keywords: ["12导联", "ST段", "传导异常"],
  });
  add({
    id: "georgia", name: "Georgia 12-Lead", fullName: "Georgia 12-Lead ECG Challenge Database · Public Subset",
    scope: "ecg", modalities: ["ECG"], tasks: ["分类"], year: 2020,
    imageCount: 10344, imageUnit: "条记录", format: "WFDB / CSV",
    access: "直接获取", license: "以挑战赛页面为准", commercial: "待确认",
    source: "https://physionet.org/content/challenge-2021/1.0.3/training/georgia/",
    description: "美国东南部人群的临床 12 导联心电，可用于跨地区与跨来源验证。",
    notes: "仅列公开训练部分 10,344 条；2021 文档的 20,672 条包含未公开验证/测试部分。",
    keywords: ["12导联", "跨地区", "验证"],
  });
  add({
    id: "ludb", name: "LUDB", fullName: "Lobachevsky University Electrocardiography Database",
    scope: "ecg", modalities: ["ECG"], tasks: ["分割", "波形分析"], year: 2018,
    imageCount: 200, imageUnit: "条记录", format: "WFDB",
    access: "直接获取", license: "ODC-BY 1.0", commercial: "是",
    source: "https://physionet.org/content/ludb/1.0.1/",
    description: "逐导联标注 P、QRS、T 波边界的心电基准，适合波形定位与边界分割。",
    notes: "200 条记录、每条 10 秒；医生标注共 58,429 个波形（P 16,797、QRS 21,966、T 19,666）。",
    keywords: ["波形边界", "PQRST", "分割"],
  });
  add({
    id: "chfdb", name: "BIDMC CHF", fullName: "BIDMC Congestive Heart Failure Database",
    scope: "ecg", modalities: ["ECG"], tasks: ["波形分析"], year: 1996,
    imageCount: 15, imageUnit: "条记录", caseCount: 15, caseUnit: "名患者", format: "WFDB",
    access: "直接获取", license: "ODC-BY 1.0", commercial: "是",
    source: "https://physionet.org/content/chfdb/1.0.0/",
    description: "严重充血性心衰患者的长程心电，用于心率动力学与 HRV 研究。",
    notes: "15 名患者，NYHA III–IV 级，双通道 250 Hz；不覆盖全部心衰严重程度。",
    keywords: ["心衰", "HRV", "长程"],
  });
  add({
    id: "butqdb", name: "BUT QDB", fullName: "Brno University of Technology ECG Quality Database",
    scope: "ecg", modalities: ["ECG", "多模态"], tasks: ["分类", "波形分析"], year: 2020,
    imageCount: 18, imageUnit: "条记录", caseCount: 15, caseUnit: "名受试者", format: "WFDB",
    access: "直接获取", license: "CC BY 4.0", commercial: "是",
    source: "https://physionet.org/content/butqdb/1.0.0/",
    description: "单导联 ECG 与三轴加速度同步记录，研究日常活动下的信号质量与运动伪迹。",
    notes: "18 条长程记录、15 人；3 条全程标注，其余主要为两个 20 分钟片段。任务是信号质量而非心脏病诊断。",
    keywords: ["信号质量", "加速度", "可穿戴"],
  });
  add({
    id: "edb", name: "European ST-T", fullName: "European ST-T Database",
    scope: "ecg", modalities: ["ECG"], tasks: ["波形分析", "检测"], year: 1991,
    imageCount: 90, imageUnit: "条记录", caseCount: 79, caseUnit: "名受试者", format: "WFDB",
    access: "直接获取", license: "ODC-BY 1.0", commercial: "是",
    source: "https://physionet.org/content/edb/1.0.0/",
    description: "长程双通道心电，专家标注 ST 段与 T 波改变，面向缺血事件检测算法评估。",
    notes: "90 条标注片段来自 79 名受试者；每条约 2 小时，250 Hz。适合 ST/T 改变检测，不是诊断分类大全。",
    keywords: ["ST段", "T波", "缺血"],
  });

  /* ── Whole-body / chest datasets that include the heart ───── */
  add({
    id: "totalsegmentator-ct", name: "TotalSegmentator v2", fullName: "Whole-Body CT Organ Segmentation",
    scope: "multi", modalities: ["CT"], tasks: ["分割"], bodyPart: "全身",
    organs: ["心脏", "大血管", "肺", "肝", "肾", "骨"],
    imageCount: 1204, imageUnit: "个CT体积", caseCount: 1204, caseUnit: "例", year: 2023,
    access: "直接获取", license: "CC BY 4.0", commercial: "是",
    source: "https://github.com/wasserth/TotalSegmentator",
    description: "全身 CT 多器官分割资源，覆盖 100 余类结构，其中心脏与大血管可作为胸部分析的一部分。",
    notes: "1,204 个 CT 体积；不是专门的心脏数据集，但提供心脏结构标签，适合预训练或多器官流程。",
    keywords: ["全身CT", "多器官", "预训练"],
  });
  add({
    id: "totalsegmentator-mri", name: "TotalSegmentator MRI", fullName: "Whole-Body MRI Organ Segmentation",
    scope: "multi", modalities: ["MRI"], tasks: ["分割"], bodyPart: "全身",
    organs: ["心脏", "大血管", "肺", "肝", "肾", "骨"],
    imageCount: 298, imageUnit: "个MRI体积", year: 2023,
    access: "直接获取", license: "以来源条款为准（部分可商用）", commercial: "待确认",
    source: "https://github.com/wasserth/TotalSegmentator",
    description: "序列无关的全身 MRI 解剖分割数据，汇集多中心、多厂商与不同场强，包含心脏结构。",
    notes: "298 个 MRI 体积；不同子集/模型的许可可能不同，商用前需逐项确认。",
    keywords: ["全身MRI", "多器官", "跨序列"],
  });
  add({
    id: "segthor", name: "SegTHOR", fullName: "Segmentation of THoracic Organs at Risk",
    scope: "multi", modalities: ["CT"], tasks: ["分割"], organs: ["心脏", "主动脉", "气管", "食管"],
    imageCount: 60, imageUnit: "个CT体积", year: 2019,
    access: "注册 / 申请", license: "挑战赛数据协议", commercial: "否",
    source: "https://competitions.codalab.org/competitions/21145",
    description: "胸部放疗危及器官分割 CT，专家勾画心脏、主动脉、气管和食管。",
    notes: "60 个三维 CT，来自非小细胞肺癌放疗场景；重点在低对比、细长的食管等结构。需 CodaLab 注册。",
    keywords: ["放疗", "危及器官", "胸部CT"],
  });
  add({
    id: "crass12", name: "CRASS12", fullName: "Chest Radiograph Anatomy Segmentation 2012",
    scope: "multi", modalities: ["X线"], tasks: ["分割"], organs: ["心脏", "肺", "锁骨", "肋骨"],
    imageCount: 284, imageUnit: "张胸片", year: 2021, format: "PNG",
    access: "直接获取", license: "仅学术研究", commercial: "否",
    source: "https://crass.grand-challenge.org/Download/",
    description: "胸片解剖结构分割数据，标注心脏、肺与骨性结构，可用于胸片多结构基线。",
    notes: "284 张胸片；不是专门的心脏分割集，但心脏是标注结构之一。下载与许可以挑战赛页面为准。",
    keywords: ["胸片", "解剖分割", "心脏轮廓"],
  });
  add({
    id: "uk-biobank", name: "UK Biobank", fullName: "UK Biobank Cardiovascular Imaging and ECG Resources",
    scope: "multi", modalities: ["多模态"], tasks: ["分类", "功能评估"], bodyPart: "全身",
    organs: ["心脏", "大血管", "脑", "肝", "肾"],
    imageCount: null, caseCount: 500000, caseUnit: "名参与者", year: 2006, format: "DICOM / NIfTI / CSV",
    access: "注册 / 申请", license: "UK Biobank 数据使用协议", commercial: "否",
    source: "https://www.ukbiobank.ac.uk/use-our-data",
    query: "https://biobank.ndph.ox.ac.uk/showcase/label.cgi?id=102",
    description: "大型人群队列，提供心脏 MRI、静息/运动 ECG、遗传、生物标志物与随访，适合心血管关联研究。",
    notes: "约 50 万总队列；心脏 MRI 与 ECG 来自不同子人群，配对人数未确认。需申请、审批、协议，可能涉及费用，通过受限平台使用。",
    keywords: ["人群队列", "心脏MRI", "ECG", "遗传"],
  });

  return rows.map((d, i) => ({ ...d, rank: i }));
})();