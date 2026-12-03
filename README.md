# CardioAtlas · 心脏医学数据集目录

[![Live site](https://img.shields.io/badge/live-CardioAtlas-e63946?style=flat-square)](https://willowwyy.github.io/CardioAtlas/)
[![Datasets](https://img.shields.io/badge/datasets-57-0a0a0a?style=flat-square)](https://willowwyy.github.io/CardioAtlas/)
[![Code: MIT](https://img.shields.io/badge/code-MIT-0a0a0a?style=flat-square)](LICENSE)
[![Catalog: CC BY 4.0](https://img.shields.io/badge/catalog-CC%20BY%204.0-e63946?style=flat-square)](DATA_LICENSE.md)

一个表格优先、可检索、可导出的心脏研究数据目录。收录 **57 项资源**：36 项心脏影像、14 项心电、7 项含心脏的多器官/胸部资源。

**在线访问：** https://willowwyy.github.io/CardioAtlas/

目录人工整理，不自动同步外部平台，不托管患者数据。线上页面只读：访问者可以检索、筛选和导出，不能修改站点内容。

## 功能

- **表格优先**：数据集、模态、任务、影像数量、病例数量、年份、格式、开源协议、获取方式、免费商用。
- **完整字段**：字段菜单可展开子数据集、部位、器官、数据集说明、备注、数据源、查询网址。
- **检索与筛选**：名称、疾病、任务、中英文别名；模态、任务、获取方式、商用许可分面筛选；同组取并集，不同组取交集。
- **三种视图**：目录表格、卡片浏览、统计概览。
- **详情抽屉**：完整说明、规模口径、备注、来源入口，支持复制引用。
- **导出**：当前筛选结果导出 CSV 或 Excel；全部目录导出 Excel（含“字段说明”工作表）。
- **可分享状态**：检索词、筛选、排序和视图写入地址栏，刷新或复制链接可复现。
- **阅读体验**：深浅色主题、手机端折叠筛选、键盘 `/` 聚焦检索、Escape 关闭弹层。
- 无远程字体、图片或统计脚本；只有主动点击来源链接时才访问外站。

## 仓库结构

```text
.
├── docs/                       # GitHub Pages 发布目录
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── datasets.js             # 57 项目录数据
│   ├── 404.html
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── .nojekyll
│   └── assets/
│       ├── xlsx.full.min.js    # 本地 SheetJS，导出 xlsx
│       ├── LICENSE.sheetjs.txt
│       ├── favicon.svg
│       └── og-card.png
├── tests/
│   ├── validate.mjs            # 无依赖数据结构校验
│   └── test_page.py            # Playwright 端到端测试
├── .github/
│   ├── workflows/validate.yml  # 数据校验（push / PR）
│   └── ISSUE_TEMPLATE/dataset-suggestion.yml
├── README.md
├── SOURCES.md                  # 主要来源、口径与去重说明
├── CONTRIBUTING.md
├── CITATION.cff
├── LICENSE                     # MIT（代码）
├── DATA_LICENSE.md             # CC BY 4.0（目录元数据）
└── requirements-dev.txt
```

## 本地运行

页面是纯静态文件，不需要构建：

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory docs
```

访问 http://127.0.0.1:8765 。也可以直接用浏览器打开 `docs/index.html`。

## 测试

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-dev.txt
.venv/bin/python -m playwright install chromium

# 先启动 docs 静态服务，再运行
.venv/bin/python tests/test_page.py

# 不依赖浏览器的数据校验
node tests/validate.mjs
```

端到端测试覆盖：57 条数据完整性、中文别名检索、分面交集、URL 状态恢复、三种视图、字段开关、深浅色、CSV/XLSX 导出、弹窗、键盘快捷键、390/768/1024/1440 四种宽度，以及直接以 `file://` 打开。

## 发布方式

仓库使用 GitHub Pages 的 **分支发布**，这是最稳定、无需额外 API 权限的方式：

1. 打开 **Settings → Pages → Build and deployment**；
2. **Source** 选择 **Deploy from a branch**；
3. **Branch** 选择 `main`，**Folder** 选择 `/docs`；
4. 点击 **Save**。GitHub Pages 会发布 `docs/`，之后每次 push 到 `main` 自动更新。

`.github/workflows/validate.yml` 会在 push / PR 时运行 `node tests/validate.mjs`，校验数据结构和 57 条目录完整性；它不负责部署。首次启用 Pages 必须由仓库所有者在网页上完成，因为 GitHub 的默认 Actions token 没有创建 Pages 站点的权限。

## 数据边界

- “影像数量”和“病例数量”按来源单位分别记录，可能是患者、检查、三维体积、视频、记录或图像。空白表示未确认，不推测、不补齐；不同单位不可相加。
- “直接获取”只表示来源公开提供入口，不代表没有许可或用途限制；“注册 / 申请”包括账号、协议、审批或费用；“待核实”表示入口或范围尚未充分确认。
- “免费商用”是快速提示，最终以来源许可证和数据使用协议为准。
- 部分规模采用挑战赛总量或公开训练子集口径，详情中单独注明；测试集标签可获取不等于公开。
- 目录不授予数据使用许可，不构成医疗建议。

## 参与

线上页面只读。发现遗漏或错误，请通过仓库的 **Dataset suggestion** Issue 模板提交；维护者审核后更新 `docs/datasets.js` 并发布。详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可与引用

- **代码**：MIT，见 [LICENSE](LICENSE)。
- **目录元数据**：CC BY 4.0，见 [DATA_LICENSE.md](DATA_LICENSE.md)。建议署名：CardioAtlas, Willowwyy。
- **原始数据集**：仍归各来源方所有，受其各自许可证与访问条件约束。目录只做索引，不授予原始数据使用许可。
- **第三方库**：[SheetJS Community Edition](https://sheetjs.com/)（Apache-2.0），许可文本见 `docs/assets/LICENSE.sheetjs.txt`。

如使用本目录，建议引用 [CITATION.cff](CITATION.cff) 以及所使用数据集的原始论文/提供方。