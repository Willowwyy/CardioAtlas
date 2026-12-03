# 数据来源、口径与去重

整理日期：2026-12-03。目录共 57 项：36 项心脏影像、14 项心电、7 项含心脏的多器官/胸部资源。每项的“数据源链接”与“查询网址”保存在 `docs/datasets.js`，页面详情与导出文件中均可查看。

本目录基于官方挑战赛、机构数据页、PhysioNet、Zenodo、Figshare、Hugging Face、UK Biobank 与作者仓库的公开页面整理；未下载患者数据，未逐包验证全部文件。资源入口、规模和许可可能随版本变化，使用前请以来源方最新说明为准。

## 主要来源平台

- **CREATIS / Human Heart**：ACDC、CAMUS。  
  https://www.creatis.insa-lyon.fr/Challenge/acdc/databases.html  
  https://www.creatis.insa-lyon.fr/Challenge/camus/
- **University of Barcelona**：M&Ms、M&Ms-2。  
  https://www.ub.edu/mnms/download.php  
  https://www.ub.edu/mnms-2/download.php
- **ZMIC / CARE**：MM-WHS、MyoPS、MS-CMRSeg、LAScarQS、CARE MyoPS++ / WHS++ / LAScarQS++。  
  https://zmiclab.github.io/zxh/0/mmwhs/  
  https://zmiclab.github.io/zxh/0/myops20/  
  https://zmiclab.github.io/zxh/0/mscmrseg19/data.html  
  https://zmiclab.github.io/projects/lascarqs22/data.html  
  https://zmic.org.cn/care_2024/
- **Cardiac Atlas Project**：LA 2018、Sunnybrook。  
  https://www.cardiacatlas.org/atriaseg2018-challenge/  
  https://www.cardiacatlas.org/sunnybrook-cardiac-data/
- **MIT CSAIL / HVSMR**：HVSMR 2016、HVSMR-2.0。  
  https://segchd.csail.mit.edu/  
  https://api.figshare.com/v2/collections/7074755
- **Stanford AIMI / EchoNet**：EchoNet-Dynamic、EchoNet-Pediatric、EchoNet-LVH。  
  https://echonet.github.io/dynamic/  
  https://echonet.github.io/pediatric/  
  https://echonet.github.io/lvh/
- **PhysioNet**：PTB-XL、PTB Diagnostic、MIT-BIH Arrhythmia、AFDB、NSRDB、INCART、LUDB、BIDMC CHF、BUT QDB、European ST-T、CPSC 2018、Chapman-Shaoxing、Ningbo、Georgia、CheXchoNet、Regional Wall Motion。  
  https://physionet.org/
- **Medical Segmentation Decathlon**：Task02 Heart（即 Left Atrium）。  
  http://medicaldecathlon.com/
- **Synapse**：CMRxMotion、CMRxRecon2025、MVSeg-3DTEE。  
  https://www.synapse.org/
- **UK Data Service**：ASOCA。  
  https://reshare.ukdataservice.ac.uk/855916/
- **Zenodo**：ARCADE。  
  https://zenodo.org/records/8386059
- **Hugging Face**：CT-RATE。  
  https://huggingface.co/datasets/ibrahimhamamci/CT-RATE
- **UK Biobank**：心血管影像、ECG 与人群队列。  
  https://www.ukbiobank.ac.uk/use-our-data
- **作者仓库**：CardiacUDA、CardiacNet、EchoCP、ImageCAS、CHD68/ImageCHD/HOCMvalvesSeg、OCMR、TotalSegmentator。  
  具体入口见每条的“数据源链接”。

## 重点口径与去重

1. **MSD Task02 = Left Atrium。**  
   Medical Segmentation Decathlon 的 Task02 就是左心房分割。部分目录把 “MSD-task2 (Heart)” 和 “MSD-LeftAtrium” 分别列项，本目录只保留一条，避免重复计数。

2. **CMRxMotion 采用官方 320 体积 / 40 人。**  
   官方挑战总结为 40 名志愿者、320 个三维体积，训练 160 / 验证 40 / 测试 120。部分目录写 360，本目录不采用。

3. **EchoNet-Pediatric 规模存在官方冲突。**  
   官网概述写 7,643 段，细分为 3,176 + 4,424 = 7,600 段。本目录不填确定数量，避免把冲突数字当成事实。

4. **HMC-QU 按 322 段视频 / 162 名患者。**  
   162 段 A4C + 160 段 A2C，93 例 MI + 69 例正常；109 段 A4C 提供逐帧左室壁掩膜。作者指定 Kaggle 渠道；部分旧链接（如 Mendeley 条目）与数据集不对应，本目录改用作者 Kaggle 入口。

5. **M&Ms 的 375 与 345 不是同一口径。**  
   挑战队列 375 人；常规表单可申请 345 例，加拿大中心另 30 例需合作。本目录按 375 列规模，并在备注说明常规申请范围。

6. **HVSMR 2016 原版不可用。**  
   官方数据页明确原挑战系统与数据已不可用；Kaggle 上的 19 例为社区镜像，不是官方发布。本目录将其列为“待核实”，并单独收录官方 HVSMR-2.0（60 个体积）。HVSMR-2.0 前 20 个影像来自旧版，但标签重新定义，跨版本实验需防止泄漏。

7. **PTB-XL 使用 v1.0.3 口径。**  
   21,799 条记录 / 18,869 名患者；旧版 21,837 条与两种采样率版本不能混用。

8. **AFDB 只按 23 条可用波形计。**  
   全库 25 条长程记录，但 00735、03665 仅提供标注，没有 ECG 波形。

9. **Chapman-Shaoxing 与 Ningbo 是挑战赛子库。**  
   分别 10,247 与 34,905 条记录，不另列 45,152 条的合并库，也不把原始 Figshare 患者数替代挑战子库规模。

10. **ASOCA 按现行 40 例计。**  
    当前发布为 20 例正常 + 20 例患病；历史挑战设计的 60 例不是当前可下载规模。

11. **ARCADE 两个任务各 1,500 张图像。**  
    训练 1,000 + 验证 200 + 测试 300；两个任务可能存在重叠，不能推断为 3,000 名患者。

12. **CT-RATE 与 CheXchoNet 不是专门的心脏数据集。**  
    二者分别以胸部 CT 报告和胸片 + 超声标签为核心，本目录放入“含心脏多器官”范围，并在详情中说明。

13. **UK Biobank 的 50 万是总队列。**  
    心脏 MRI 与 ECG 来自不同子人群，配对人数未确认；访问需要申请、审批、协议，可能涉及费用。

## 未重复收录

- 旧版 HVSMR 不另计；以 HVSMR-2.0 为现行来源。
- Challenge 2020 / 2021 的整合集与已有来源子库重叠，不另计。
- EchoNet-Frames-Masks 等派生包不单列，避免与 EchoNet-Dynamic 重复。
- CAT08 原站失效，派生全心标签不能冒充原始冠脉中心线数据。
- 仅把心脏作为普通胸部器官、且没有明确心脏标注/任务的通用胸片或 VQA 数据集，不纳入核心目录。

## 许可提示

“免费商用”列仅做快速提示：CC0、CC BY、CC BY-SA、ODC-BY 通常允许商用并需遵守署名/相同方式共享；CC BY-NC-*、研究使用协议、受限访问协议通常不允许免费商用。许可证未明确确认的条目填“待确认”，不推测。目录本身不授予任何数据使用许可。