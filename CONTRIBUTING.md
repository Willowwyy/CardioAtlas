# 参与与补充数据

CardioAtlas 的线上页面是只读的：访问者可以检索、筛选和导出，但不能直接修改站点内容。数据更新由维护者审核后合并。

## 推荐方式：提交 Dataset Suggestion

请使用仓库的 Issue 模板 **Dataset suggestion**，提供：

- 数据集名称与官方来源 URL
- 模态（MRI / CT / 超声 / X线 / ECG / 多模态）
- 研究任务（分割 / 分类 / 功能评估 / 检测 / 波形分析 / 重建 / 报告生成）
- 规模数字与单位（患者、检查、三维体积、视频、记录或图像）
- 获取方式（直接获取 / 注册申请 / 待核实）
- 许可证或数据使用协议
- 需要特别说明的版本、子集或冲突

请不要只提供一个二手镜像链接。优先官方挑战赛、机构、PhysioNet、Zenodo、Figshare、Hugging Face 或作者仓库。

## 数据质量规则

1. 数量必须带单位；患者数不等于视频数、三维体积数或图像数。
2. 不把训练子集、测试集和挑战总量混成一个数字；冲突时写清楚口径。
3. 镜像、派生包和同一任务的不同名称不重复计数。
4. 许可证不确定时写“待确认”，不要推测免费商用。
5. “直接获取”不等于没有许可限制；需要注册、协议、审批或费用的，标为“注册 / 申请”。

## 本地开发

```sh
# 从仓库根目录启动静态站点
python3 -m http.server 8765 --bind 127.0.0.1 --directory docs

# 另一个终端
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-dev.txt
.venv/bin/python -m playwright install chromium
.venv/bin/python tests/test_page.py
```

页面只依赖 `docs/` 中的静态文件。数据在 `docs/datasets.js`，交互在 `docs/app.js`，样式在 `docs/styles.css`。

## Pull Request

欢迎提交数据修正或样式改进。请说明改动依据的官方链接，并确保：

- `node tests/validate.mjs` 通过；
- 本地页面能正常检索、筛选与导出；
- 不提交 `.venv/`、测试截图或导出的临时文件。

合并权限由维护者保留。线上站点通过 GitHub Pages 从 `main` 分支的 `docs/` 目录发布。