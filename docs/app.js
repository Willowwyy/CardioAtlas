/* CardioAtlas — table-first cardiac dataset index. No build step, no backend. */
(() => {
  "use strict";

  const DATA = window.CARDIO_DATASETS || [];
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  const COLUMNS = [
    { key: "name", label: "数据集", sort: "name", locked: true },
    { key: "modalities", label: "模态" },
    { key: "tasks", label: "任务" },
    { key: "image", label: "影像数量", sort: "images" },
    { key: "cases", label: "病例数量", sort: "cases" },
    { key: "year", label: "年份", sort: "year" },
    { key: "access", label: "获取" },
    { key: "commercial", label: "商用" },
    { key: "fullName", label: "子数据集", optional: true },
    { key: "bodyPart", label: "部位", optional: true },
    { key: "organs", label: "器官", optional: true },
    { key: "format", label: "格式", optional: true },
    { key: "license", label: "开源协议", optional: true },
    { key: "description", label: "数据集说明", optional: true },
    { key: "notes", label: "备注", optional: true },
    { key: "source", label: "数据源", optional: true },
    { key: "query", label: "查询网址", optional: true },
  ];
  const DEFAULT_COLUMNS = ["name", "modalities", "tasks", "image", "cases", "year", "format", "license", "access", "commercial"];
  const FACETS = [
    { key: "modality", label: "模态", values: ["MRI", "CT", "超声", "X线", "ECG", "多模态"] },
    { key: "task", label: "研究任务", values: ["分割", "分类", "功能评估", "检测", "波形分析", "重建", "报告生成"] },
    { key: "access", label: "获取方式", values: ["直接获取", "注册 / 申请", "待核实"] },
    { key: "commercial", label: "免费商用", values: ["是", "否", "待确认"] },
  ];
  const SCOPES = {
    all: "全部",
    imaging: "心脏影像",
    ecg: "心电信号",
    multi: "含心脏多器官",
  };
  const ALIASES = {
    "心脏磁共振": "mri", "磁共振": "mri", "核磁共振": "mri", "核磁": "mri",
    "心电图": "ecg", "心电": "ecg", "超声心动图": "超声", "心脏超声": "超声",
    "冠脉": "冠状动脉", "心梗": "心肌梗死", "先心病": "先天性心脏病", "先心": "先天性心脏病",
    "射血分数": "功能评估", "心房颤动": "房颤", "心肌分割": "心肌 分割", "心脏分割": "心脏 分割",
    "segmentation": "分割", "classification": "分类", "ultrasound": "超声", "echo": "超声",
    "coronary": "冠状动脉", "myocardial infarction": "心肌梗死", "atrial fibrillation": "房颤",
    "congenital heart disease": "先天性心脏病", "cta": "ct", "ccta": "ct",
    "mr": "mri", "us": "超声",
  };
  const ALIAS_LIST = Object.entries(ALIASES).sort((a, b) => b[0].length - a[0].length);

  const state = {
    query: "",
    scope: "all",
    modality: new Set(),
    task: new Set(),
    access: new Set(),
    commercial: new Set(),
    sort: "rank",
    sortDir: "asc",
    view: "table",
    columns: new Set(DEFAULT_COLUMNS),
  };

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

  const escapeAttr = escapeHTML;

  function normalize(value) {
    let text = String(value ?? "").toLowerCase().normalize("NFKC");
    for (const [key, replacement] of ALIAS_LIST) {
      if (/^[a-z0-9 ]+$/.test(key)) {
        text = text.replace(new RegExp(`\\b${key.replace(/\s+/g, "\\s+")}\\b`, "g"), replacement);
      } else {
        text = text.split(key).join(replacement);
      }
    }
    return text.replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  }

  const searchIndex = new Map(DATA.map((d) => [d.id, normalize([
    d.name, d.fullName, d.description, d.notes, d.modalities, d.tasks,
    d.organs, d.bodyPart, d.keywords, d.license, d.access, d.year, d.format,
  ].join(" "))]));

  const facetValues = (d, key) => {
    if (key === "modality") return d.modalities;
    if (key === "task") return d.tasks;
    return [d[key]];
  };

  function matches(d, skipFacet = null, skipScope = false) {
    if (!skipScope && state.scope !== "all" && d.scope !== state.scope) return false;
    const tokens = normalize(state.query).split(" ").filter(Boolean);
    if (tokens.length) {
      const haystack = searchIndex.get(d.id) || "";
      if (!tokens.every((token) => haystack.includes(token))) return false;
    }
    for (const facet of FACETS) {
      if (facet.key === skipFacet) continue;
      const selected = state[facet.key];
      if (!selected.size) continue;
      if (![...selected].some((value) => facetValues(d, facet.key).includes(value))) return false;
    }
    return true;
  }

  const filteredData = () => DATA.filter((d) => matches(d));

  function compareNullable(a, b) {
    if (a == null && b == null) return 0;
    if (a == null) return 1;
    if (b == null) return -1;
    return a - b;
  }

  function sortedFiltered() {
    const rows = filteredData();
    const dir = state.sortDir === "desc" ? -1 : 1;
    return rows.sort((a, b) => {
      if (state.sort === "name") return a.name.localeCompare(b.name, "zh-CN") * dir;
      if (state.sort === "year") return compareNullable(a.year, b.year) * dir;
      if (state.sort === "cases") return compareNullable(a.caseCount, b.caseCount) * dir;
      if (state.sort === "images") return compareNullable(a.imageCount, b.imageCount) * dir;
      return a.rank - b.rank;
    });
  }

  const formatCount = (n, unit) => {
    if (n == null) return "—";
    return `${Number(n).toLocaleString("en-US")}${unit ? ` <small>${escapeHTML(unit)}</small>` : ""}`;
  };
  const formatCountText = (n, unit) => n == null ? "—" : `${Number(n).toLocaleString("en-US")}${unit ? ` ${unit}` : ""}`;

  const accessClass = (access) => access === "直接获取" ? "good" : access === "注册 / 申请" ? "warn" : "bad";
  const commercialClass = (value) => value === "是" ? "good" : value === "否" ? "bad" : "warn";

  function licenseShort(text) {
    return String(text)
      .replace(/^PhysioNet Restricted.*$/i, "PhysioNet 受限")
      .replace(/^PhysioNet Credentialed.*$/i, "PhysioNet 受限")
      .replace(/CC BY-NC-SA 4\.0/i, "CC BY-NC-SA")
      .replace(/CC BY-NC-ND 4\.0/i, "CC BY-NC-ND")
      .replace(/CC BY-SA 4\.0/i, "CC BY-SA")
      .replace(/CC BY 4\.0/i, "CC BY 4.0")
      .replace(/ODC-BY 1\.0/i, "ODC-BY")
      .replace(/以来源条款为准（部分可商用）/g, "部分可商用")
      .replace(/仅学术研究/g, "学术研究")
      .replace(/数据使用协议/g, "使用协议")
      .replace(/挑战赛数据协议/g, "挑战协议")
      .replace(/研究使用协议/g, "研究协议")
      .replace(/研究 \/ 教育用途条款/g, "研究/教育")
      .replace(/以来源条款为准/g, "见来源")
      .replace(/以 Figshare 记录为准/g, "Figshare")
      .replace(/以仓库条款为准/g, "见仓库")
      .replace(/以挑战赛页面为准/g, "见挑战页")
      .replace(/UK Biobank 数据使用协议/g, "UKB 协议")
      .replace(/受限访问协议/g, "受限访问")
      .replace(/PhysioNet 页面条款/g, "PhysioNet");
  }

  function formatShort(text) {
    const parts = String(text).split(/\s*\/\s*/).filter(Boolean);
    return parts.length > 1 ? `${parts[0]} +${parts.length - 1}` : text;
  }

  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return url || "—"; }
  }

  function syncURL() {
    const p = new URLSearchParams();
    if (state.query) p.set("q", state.query);
    if (state.scope !== "all") p.set("scope", state.scope);
    for (const facet of FACETS) {
      if (state[facet.key].size) p.set(facet.key, [...state[facet.key]].join(","));
    }
    if (state.sort !== "rank") p.set("sort", state.sort);
    if (state.view !== "table") p.set("view", state.view);
    const query = p.toString();
    const next = `${location.pathname}${query ? `?${query}` : ""}${location.hash}`;
    try { history.replaceState(null, "", next); } catch (e) { /* file:// may restrict history */ }
  }

  function restoreURL() {
    const p = new URLSearchParams(location.search);
    state.query = p.get("q") || "";
    state.scope = Object.prototype.hasOwnProperty.call(SCOPES, p.get("scope")) ? p.get("scope") : "all";
    for (const facet of FACETS) {
      const raw = (p.get(facet.key) || "").split(",").filter(Boolean);
      state[facet.key] = new Set(raw.filter((value) => facet.values.includes(value)));
    }
    state.sort = ["rank", "name", "year", "cases", "images"].includes(p.get("sort")) ? p.get("sort") : "rank";
    state.sortDir = state.sort === "rank" || state.sort === "name" ? "asc" : "desc";
    state.view = ["table", "cards", "stats"].includes(p.get("view")) ? p.get("view") : "table";
    try {
      const saved = JSON.parse(localStorage.getItem("cardio-columns") || "null");
      if (Array.isArray(saved) && saved.length) {
        const valid = new Set(COLUMNS.map((c) => c.key));
        state.columns = new Set(["name", ...saved.filter((key) => valid.has(key) && key !== "name")]);
      }
    } catch (e) {}
    syncInputs();
  }

  function syncInputs() {
    $("#search-main").value = state.query;
    $("#search-inline").value = state.query;
  }

  function scopeCounts() {
    const counts = { all: 0, imaging: 0, ecg: 0, multi: 0 };
    for (const d of DATA) {
      if (!matches(d, null, true)) continue;
      counts.all += 1;
      counts[d.scope] += 1;
    }
    return counts;
  }

  function renderChrome() {
    const counts = scopeCounts();
    $("#stat-total").textContent = DATA.length;
    $("#stat-modalities").textContent = new Set(DATA.flatMap((d) => d.modalities)).size;
    $("#stat-direct").textContent = DATA.filter((d) => d.access === "直接获取").length;
    $("#index-count").textContent = `${DATA.length} DATASETS`;
    $("#index-imaging").textContent = DATA.filter((d) => d.scope === "imaging").length;
    $("#index-ecg").textContent = DATA.filter((d) => d.scope === "ecg").length;
    $("#index-multi").textContent = DATA.filter((d) => d.scope === "multi").length;
    $("#index-direct").textContent = DATA.filter((d) => d.access === "直接获取").length;
    $("#scope-all-count").textContent = counts.all;
    $("#scope-imaging-count").textContent = counts.imaging;
    $("#scope-ecg-count").textContent = counts.ecg;
    $("#scope-multi-count").textContent = counts.multi;
  }

  function renderFacets() {
    const active = document.activeElement;
    const focusKey = active && active.dataset && active.dataset.facet
      ? `${active.dataset.facet}\u0000${active.value}`
      : null;
    $("#facet-groups").innerHTML = FACETS.map((facet) => `
      <fieldset class="facet-group">
        <legend>${escapeHTML(facet.label)}</legend>
        ${facet.values.map((value) => {
          const count = DATA.filter((d) => matches(d, facet.key) && facetValues(d, facet.key).includes(value)).length;
          return `<label class="facet-option">
            <input type="checkbox" data-facet="${facet.key}" value="${escapeAttr(value)}" ${state[facet.key].has(value) ? "checked" : ""}>
            <span>${escapeHTML(value)}</span>
            <span class="facet-count">${count}</span>
          </label>`;
        }).join("")}
      </fieldset>`).join("");
    if (focusKey) {
      const [key, value] = focusKey.split("\u0000");
      const target = $$("input[data-facet]").find((el) => el.dataset.facet === key && el.value === value);
      if (target) target.focus({ preventScroll: true });
    }
  }

  function renderActiveFilters() {
    const chips = [];
    if (state.query) chips.push({ key: "query", value: state.query, label: `检索：${state.query}` });
    if (state.scope !== "all") chips.push({ key: "scope", value: state.scope, label: SCOPES[state.scope] });
    for (const facet of FACETS) {
      for (const value of state[facet.key]) chips.push({ key: facet.key, value, label: value });
    }
    $("#active-filters").innerHTML = chips.map((chip) => `
      <button type="button" class="filter-chip" data-remove="${chip.key}" data-value="${escapeAttr(chip.value)}" aria-label="移除${escapeAttr(chip.label)}">
        ${escapeHTML(chip.label)}<span aria-hidden="true">×</span>
      </button>`).join("");
  }

  function renderColumnOptions() {
    $("#column-options").innerHTML = COLUMNS.filter((c) => c.optional).map((c) => `
      <label class="column-option">
        <input type="checkbox" data-column="${c.key}" ${state.columns.has(c.key) ? "checked" : ""}>
        <span>${escapeHTML(c.label)}</span>
      </label>`).join("");
  }

  function cellHTML(column, d) {
    switch (column.key) {
      case "name":
        return `<td class="cell-name">
          <button type="button" class="name-button" data-detail="${d.id}" title="${escapeAttr(d.description)}">${escapeHTML(d.name)}</button>
          <span class="name-sub">${escapeHTML(d.fullName)}</span>
        </td>`;
      case "modalities":
        return `<td><div class="modality-list">${d.modalities.map((m) => `<span class="modality">${escapeHTML(m)}</span>`).join("")}</div></td>`;
      case "tasks":
        return `<td><span class="task-text">${d.tasks.map(escapeHTML).join(" · ")}</span></td>`;
      case "image":
        return `<td class="num">${formatCount(d.imageCount, d.imageUnit)}</td>`;
      case "cases":
        return `<td class="num">${formatCount(d.caseCount, d.caseUnit)}</td>`;
      case "year":
        return `<td class="num">${d.year || "—"}</td>`;
      case "access":
        return `<td><span class="badge ${accessClass(d.access)}">${escapeHTML(d.access)}</span></td>`;
      case "commercial":
        return `<td><span class="badge ${commercialClass(d.commercial)}">${escapeHTML(d.commercial)}</span></td>`;
      case "fullName":
        return `<td class="optional-cell">${escapeHTML(d.fullName)}</td>`;
      case "bodyPart":
        return `<td class="optional-cell">${escapeHTML(d.bodyPart)}</td>`;
      case "organs":
        return `<td class="optional-cell">${d.organs.map(escapeHTML).join("、")}</td>`;
      case "format":
        return `<td class="optional-cell" title="${escapeAttr(d.format)}">${escapeHTML(formatShort(d.format))}</td>`;
      case "license":
        return `<td class="optional-cell" title="${escapeAttr(d.license)}">${escapeHTML(licenseShort(d.license))}</td>`;
      case "description":
        return `<td class="optional-cell notes-cell"><p>${escapeHTML(d.description)}</p></td>`;
      case "notes":
        return `<td class="optional-cell notes-cell"><p>${escapeHTML(d.notes)}</p></td>`;
      case "source":
        return `<td class="optional-cell link"><a href="${escapeAttr(d.source)}" target="_blank" rel="noopener noreferrer">${escapeHTML(hostOf(d.source))} ↗</a></td>`;
      case "query":
        return `<td class="optional-cell link"><a href="${escapeAttr(d.query || d.source)}" target="_blank" rel="noopener noreferrer">${escapeHTML(hostOf(d.query || d.source))} ↗</a></td>`;
      default:
        return "<td>—</td>";
    }
  }

  function renderTable(rows) {
    const columns = COLUMNS.filter((c) => state.columns.has(c.key));
    $("#table-head").innerHTML = `<tr>${columns.map((c) => {
      const active = c.sort && state.sort === c.sort;
      const aria = active ? (state.sortDir === "asc" ? "ascending" : "descending") : "none";
      if (!c.sort) return `<th scope="col">${escapeHTML(c.label)}</th>`;
      return `<th scope="col" aria-sort="${aria}"><button type="button" data-sort="${c.sort}">${escapeHTML(c.label)}${active ? `<span class="sort-arrow" aria-hidden="true">${state.sortDir === "asc" ? "↑" : "↓"}</span>` : ""}</button></th>`;
    }).join("")}</tr>`;
    $("#table-body").innerHTML = rows.map((d) => `<tr data-id="${d.id}">${columns.map((c) => cellHTML(c, d)).join("")}</tr>`).join("");
  }

  function renderCards(rows) {
    $("#cards-grid").innerHTML = rows.map((d) => `
      <article class="dataset-card">
        <div class="card-top">
          <div class="modality-list">${d.modalities.map((m) => `<span class="modality">${escapeHTML(m)}</span>`).join("")}</div>
          <span class="card-year">${d.year || "—"}</span>
        </div>
        <h3 class="card-title"><button type="button" data-detail="${d.id}">${escapeHTML(d.name)}</button></h3>
        <p class="card-full">${escapeHTML(d.fullName)}</p>
        <p class="card-desc">${escapeHTML(d.description)}</p>
        <div class="card-metrics">
          <div class="card-metric"><span>影像</span><strong>${formatCountText(d.imageCount, d.imageUnit)}</strong></div>
          <div class="card-metric"><span>病例</span><strong>${formatCountText(d.caseCount, d.caseUnit)}</strong></div>
        </div>
        <div class="card-foot">
          <span class="badge ${accessClass(d.access)}">${escapeHTML(d.access)}</span>
          <button type="button" class="card-open" data-detail="${d.id}">查看详情 ↗</button>
        </div>
      </article>`).join("");
  }

  function countValues(rows, getter) {
    const map = new Map();
    for (const d of rows) {
      for (const value of getter(d)) map.set(value, (map.get(value) || 0) + 1);
    }
    return map;
  }

  function yearBucket(year) {
    if (!year) return "未标注";
    if (year <= 2010) return "≤ 2010";
    if (year <= 2015) return "2011–2015";
    if (year <= 2019) return "2016–2019";
    if (year <= 2022) return "2020–2022";
    return "2023–2026";
  }

  function barPanel(title, entries, note) {
    const max = Math.max(1, ...entries.map(([, count]) => count));
    return `<section class="stats-card">
      <h3>${escapeHTML(title)}</h3>
      ${entries.map(([label, count]) => `<div class="bar-row">
        <span class="bar-label" title="${escapeAttr(label)}">${escapeHTML(label)}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${Math.round((count / max) * 100)}%"></span></span>
        <span class="bar-count">${count}</span>
      </div>`).join("")}
      ${note ? `<p class="stats-note">${escapeHTML(note)}</p>` : ""}
    </section>`;
  }

  function renderStats(rows) {
    const modality = countValues(rows, (d) => d.modalities);
    const tasks = countValues(rows, (d) => d.tasks);
    const access = countValues(rows, (d) => [d.access]);
    const years = new Map([["≤ 2010", 0], ["2011–2015", 0], ["2016–2019", 0], ["2020–2022", 0], ["2023–2026", 0], ["未标注", 0]]);
    for (const d of rows) years.set(yearBucket(d.year), years.get(yearBucket(d.year)) + 1);
    $("#stats-grid").innerHTML = [
      barPanel("模态分布", [...modality.entries()].sort((a, b) => b[1] - a[1]), "一个数据集可属于多个模态。"),
      barPanel("研究任务", [...tasks.entries()].sort((a, b) => b[1] - a[1]), "任务按目录标注统计，可多选。"),
      barPanel("发布年份", [...years.entries()].filter(([, count]) => count > 0), "首发年份，不代表最近更新。"),
      barPanel("获取方式", ["直接获取", "注册 / 申请", "待核实"].map((key) => [key, access.get(key) || 0]), "直接获取仍需遵守来源许可。"),
    ].join("");
  }

  function renderAll() {
    const rows = sortedFiltered();
    renderChrome();
    renderFacets();
    renderActiveFilters();
    $("#result-count").textContent = `${rows.length} / ${DATA.length} 项`;
    $("#table-panel").hidden = state.view !== "table" || rows.length === 0;
    $("#cards-panel").hidden = state.view !== "cards" || rows.length === 0;
    $("#stats-panel").hidden = state.view !== "stats" || rows.length === 0;
    $("#empty-state").hidden = rows.length !== 0;
    if (state.view === "table") renderTable(rows);
    if (state.view === "cards") renderCards(rows);
    if (state.view === "stats") renderStats(rows);
    $$("[data-scope]").forEach((btn) => {
      const active = btn.dataset.scope === state.scope;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active);
    });
    $$("[data-view]").forEach((btn) => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active);
    });
    const navLink = $('.main-nav a[href="#catalog"]');
    const navStats = $('.main-nav [data-nav-view="stats"]');
    if (navLink && navStats) {
      const statsActive = state.view === "stats";
      navLink.classList.toggle("is-active", !statsActive);
      navStats.classList.toggle("is-active", statsActive);
    }
    $("#sort-select").value = state.sort;
    syncURL();
  }

  function setQuery(value, scroll = false) {
    state.query = value.trim();
    syncInputs();
    renderAll();
    if (scroll) $("#catalog").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetAll() {
    state.query = "";
    state.scope = "all";
    for (const facet of FACETS) state[facet.key].clear();
    state.sort = "rank";
    state.sortDir = "asc";
    syncInputs();
    renderAll();
  }

  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => { el.hidden = true; }, 2800);
  }

  function closeMenus() {
    $$("details.menu[open]").forEach((el) => { el.open = false; });
  }

  function openFilters() {
    $("#filters").classList.add("is-open");
    $("#filter-scrim").hidden = false;
    document.body.classList.add("filters-open");
    $("#filter-toggle").setAttribute("aria-expanded", "true");
  }

  function closeFilters() {
    $("#filters").classList.remove("is-open");
    $("#filter-scrim").hidden = true;
    document.body.classList.remove("filters-open");
    $("#filter-toggle").setAttribute("aria-expanded", "false");
  }

  function openDialog(html, eyebrow) {
    $("#detail-eyebrow").textContent = eyebrow;
    $("#detail-body").innerHTML = html;
    const dialog = $("#detail-dialog");
    if (!dialog.open) dialog.showModal();
    $("#detail-body").scrollTop = 0;
  }

  function detailHTML(d) {
    const index = String(d.rank + 1).padStart(2, "0");
    const facts = [
      ["模态", d.modalities.join(" / ")],
      ["研究任务", d.tasks.join(" / ")],
      ["影像数量", formatCountText(d.imageCount, d.imageUnit)],
      ["病例数量", formatCountText(d.caseCount, d.caseUnit)],
      ["发布年份", d.year || "未确认"],
      ["数据格式", d.format],
      ["获取方式", d.access],
      ["免费商用", d.commercial],
      ["开源协议", d.license],
      ["部位 / 器官", `${d.bodyPart} / ${d.organs.join("、")}`],
    ];
    return `<h2 id="detail-title">${escapeHTML(d.name)}</h2>
      <p class="detail-full">${escapeHTML(d.fullName)}</p>
      <div class="detail-badges">
        ${d.modalities.map((m) => `<span class="modality">${escapeHTML(m)}</span>`).join("")}
        <span class="badge ${accessClass(d.access)}">${escapeHTML(d.access)}</span>
        <span class="badge ${commercialClass(d.commercial)}">商用：${escapeHTML(d.commercial)}</span>
        <span class="badge">${escapeHTML(d.year || "年份未确认")}</span>
      </div>
      <p class="detail-desc">${escapeHTML(d.description)}</p>
      <dl class="fact-grid">${facts.map(([key, value]) => `<div class="fact"><dt>${escapeHTML(key)}</dt><dd>${escapeHTML(value)}</dd></div>`).join("")}</dl>
      <div class="detail-section">
        <h3>规模与口径</h3>
        <p class="detail-notes">${escapeHTML(d.notes)}</p>
      </div>
      <div class="detail-section">
        <h3>来源与获取</h3>
        <div class="source-list">
          <a class="source-link" href="${escapeAttr(d.source)}" target="_blank" rel="noopener noreferrer"><span>${escapeHTML(d.source)}</span><span aria-hidden="true">↗</span></a>
          ${d.query ? `<a class="source-link" href="${escapeAttr(d.query)}" target="_blank" rel="noopener noreferrer"><span>${escapeHTML(d.query)}</span><span aria-hidden="true">↗</span></a>` : ""}
        </div>
      </div>
      <div class="detail-actions">
        <button type="button" class="btn btn-quiet" data-copy="${d.id}">复制引用</button>
        <a class="btn btn-dark" href="${escapeAttr(d.source)}" target="_blank" rel="noopener noreferrer">打开数据源 ↗</a>
      </div>
      <p class="detail-disclaimer">目录编号 ${index} · 规模、许可与访问条件来自公开页面，可能随版本变化。下载或使用前请以来源方最新说明为准；本目录不授予数据使用许可。</p>`;
  }

  function openDetail(id) {
    const d = DATA.find((item) => item.id === id);
    if (!d) return;
    openDialog(detailHTML(d), `DATASET PROFILE / ${String(d.rank + 1).padStart(2, "0")}`);
  }

  function openAbout() {
    const imaging = DATA.filter((d) => d.scope === "imaging").length;
    const ecg = DATA.filter((d) => d.scope === "ecg").length;
    const multi = DATA.filter((d) => d.scope === "multi").length;
    openDialog(`<h2 id="detail-title">一张为心脏研究整理的目录。</h2>
      <p class="detail-full">CardioAtlas · curated cardiac data index · 2026-12-03</p>
      <div class="detail-badges">
        <span class="badge accent">${DATA.length} 项资源</span>
        <span class="badge">${imaging} 项心脏影像</span>
        <span class="badge">${ecg} 项心电</span>
        <span class="badge">${multi} 项含心脏多器官</span>
      </div>
      <p class="detail-desc">CardioAtlas 是心脏医学研究资源导航，不是下载站，也不托管患者数据。目录覆盖心脏 MRI、CT、超声、冠脉造影、心电与含心脏的多器官资源。</p>
      <div class="detail-section">
        <h3>收录与去重</h3>
        <p class="detail-notes">优先采用官方挑战赛、机构、PhysioNet、Zenodo、Figshare、Hugging Face 与作者仓库。不同镜像不重复收录；同一任务的不同名称只保留一条，例如 MSD Task02 与 MSD-LeftAtrium 视为同一左心房任务。HVSMR 2016 原版已不可用，HVSMR-2.0 单列并在备注中说明继承关系。</p>
      </div>
      <div class="detail-section">
        <h3>数量口径</h3>
        <p class="detail-notes">“影像数量”和“病例数量”分开记录，单位可能是患者、检查、三维体积、视频、记录或图像。空白表示来源未确认，不推测、不补齐。不同单位不可直接相加或比较。</p>
      </div>
      <div class="detail-section">
        <h3>获取与许可</h3>
        <p class="detail-notes">“直接获取”指来源公开提供入口，不代表无许可或用途限制；“注册 / 申请”包括账号、协议、审批或费用；“待核实”表示入口或范围尚未充分确认。免费商用列只做快速提示，最终以来源许可证和数据使用协议为准。</p>
      </div>
      <div class="detail-section">
        <h3>维护边界</h3>
        <p class="detail-notes">本版为人工整理的静态目录，不自动同步外部平台。入口可达不等于全部文件可下载；测试集标签、开放子集和数据版本可能变化。使用前请核对来源方最新说明，并引用原始论文与数据提供方。</p>
      </div>`,"ABOUT THE INDEX");
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      try { document.execCommand("copy"); resolve(); } catch (e) { reject(e); }
      area.remove();
    });
  }

  function copyCitation(id, button) {
    const d = DATA.find((item) => item.id === id);
    if (!d) return;
    const text = `${d.name} (${d.year || "n.d."}). ${d.fullName}. ${d.source}. 访问日期：2026-12-03.`;
    copyText(text).then(() => {
      const original = button.textContent;
      button.textContent = "已复制";
      button.disabled = true;
      setTimeout(() => { button.textContent = original; button.disabled = false; }, 1600);
    }).catch(() => toast("复制失败，请手动选择来源链接。"));
  }

  const EXPORT_HEADERS = [
    "数据集名称", "子数据集", "模态", "部位", "器官", "任务", "图像数量", "病例数量",
    "数量口径", "数据集说明", "数据格式", "发布年份", "获取方式", "备注", "开源协议",
    "免费商用", "数据源链接", "查询网址",
  ];
  const exportRow = (d) => [
    d.name, d.fullName, d.modalities.join("；"), d.bodyPart, d.organs.join("；"),
    d.tasks.join("；"), d.imageCount ?? "", d.caseCount ?? "",
    `影像：${d.imageUnit || "—"}；病例：${d.caseUnit || "—"}`,
    d.description, d.format, d.year, d.access, d.notes, d.license, d.commercial,
    d.source, d.query || d.source,
  ];

  function csvCell(value) {
    const text = String(value ?? "").replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""');
    return `"${text}"`;
  }

  function downloadCSV(rows) {
    const lines = [EXPORT_HEADERS, ...rows.map(exportRow)].map((row) => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([`\uFEFF${lines}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `CardioAtlas-心脏数据集-2026-12-03.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadXLSX(rows, label) {
    if (!window.XLSX) {
      toast("导出组件未加载，已改为 CSV。");
      downloadCSV(rows);
      return;
    }
    const aoa = [EXPORT_HEADERS, ...rows.map(exportRow)];
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws["!cols"] = [22, 30, 10, 8, 16, 18, 10, 10, 20, 46, 14, 8, 12, 44, 24, 8, 48, 48].map((wch) => ({ wch }));
    const notes = [
      ["字段", "说明"],
      ["整理日期", "2026-12-03"],
      ["数量口径", "图像数量 / 病例数量按来源单位记录；空白表示未确认。不同单位不可相加。"],
      ["获取方式", "直接获取 / 注册申请 / 待核实；不代表已获得授权。"],
      ["免费商用", "是 / 否 / 待确认；最终以来源许可和数据使用协议为准。"],
      ["去重说明", "MSD Task02 与 MSD-LeftAtrium 为同一左心房任务，仅保留一条；HVSMR2016 原版不可用，HVSMR-2.0 单列。"],
      ["规模冲突", "EchoNet-Pediatric 官网数字存在 7,643 / 7,600 冲突，未填数量；CMRxMotion 采用官方 320 体积 / 40 人。"],
      ["来源", "每行的“数据源链接”为优先入口；查询网址为补充页面。"],
      ["免责声明", "本目录不托管患者数据，不授予数据使用许可，不构成医疗建议。"],
    ];
    const wsNotes = XLSX.utils.aoa_to_sheet(notes);
    wsNotes["!cols"] = [{ wch: 16 }, { wch: 100 }];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "心脏数据集");
    XLSX.utils.book_append_sheet(wb, wsNotes, "字段说明");
    XLSX.writeFile(wb, `CardioAtlas-心脏数据集-${label}-2026-12-03.xlsx`, { compression: true });
  }

  function exportData(kind) {
    const rows = kind === "all" ? [...DATA].sort((a, b) => a.rank - b.rank) : sortedFiltered();
    if (!rows.length) { toast("没有可导出的结果。"); return; }
    if (kind === "csv") downloadCSV(rows);
    else downloadXLSX(rows, kind === "all" ? "全部" : "筛选");
    toast(`已导出 ${rows.length} 项资源。`);
    closeMenus();
  }

  function updateThemeButton() {
    const dark = document.documentElement.dataset.theme === "dark";
    const button = $("#theme-toggle");
    button.setAttribute("aria-label", dark ? "切换浅色模式" : "切换深色模式");
    button.title = dark ? "切换浅色模式" : "切换深色模式";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0a0a0a" : "#fafafa");
  }

  /* ── Events ─────────────────────────────────────────────── */
  let searchTimer;
  const onSearchInput = (event) => {
    const value = event.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = value.trim();
      $("#search-main").value = state.query;
      $("#search-inline").value = state.query;
      renderAll();
    }, 160);
  };
  $("#search-main").addEventListener("input", onSearchInput);
  $("#search-inline").addEventListener("input", onSearchInput);
  $("#hero-search").addEventListener("submit", (event) => {
    event.preventDefault();
    setQuery($("#search-main").value, true);
  });

  $$("[data-scope]").forEach((btn) => btn.addEventListener("click", () => {
    state.scope = btn.dataset.scope;
    renderAll();
  }));
  $$("[data-view]").forEach((btn) => btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    renderAll();
  }));
  $("#sort-select").addEventListener("change", (event) => {
    state.sort = event.target.value;
    state.sortDir = state.sort === "rank" || state.sort === "name" ? "asc" : "desc";
    renderAll();
  });

  $("#facet-groups").addEventListener("change", (event) => {
    const input = event.target.closest("input[data-facet]");
    if (!input) return;
    const set = state[input.dataset.facet];
    if (input.checked) set.add(input.value);
    else set.delete(input.value);
    renderAll();
  });

  $("#column-options").addEventListener("change", (event) => {
    const input = event.target.closest("input[data-column]");
    if (!input) return;
    if (input.checked) state.columns.add(input.dataset.column);
    else state.columns.delete(input.dataset.column);
    state.columns.add("name");
    try { localStorage.setItem("cardio-columns", JSON.stringify([...state.columns].filter((key) => key !== "name"))); } catch (e) {}
    renderAll();
  });

  $("#reset-filters").addEventListener("click", resetAll);
  $("#empty-reset").addEventListener("click", resetAll);
  $("#filter-toggle").addEventListener("click", openFilters);
  $("#close-filters").addEventListener("click", closeFilters);
  $("#apply-filters").addEventListener("click", closeFilters);
  $("#filter-scrim").addEventListener("click", closeFilters);

  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("cardio-theme", next); } catch (e) {}
    updateThemeButton();
  });

  $("#close-detail").addEventListener("click", () => $("#detail-dialog").close());
  $("#detail-dialog").addEventListener("click", (event) => {
    if (event.target !== $("#detail-dialog")) return;
    const rect = event.target.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      event.target.close();
    }
  });

  document.addEventListener("click", (event) => {
    const exportBtn = event.target.closest("[data-export]");
    if (exportBtn) { event.preventDefault(); exportData(exportBtn.dataset.export); return; }

    const about = event.target.closest("[data-open-about]");
    if (about) { event.preventDefault(); openAbout(); return; }

    const navStats = event.target.closest('[data-nav-view="stats"]');
    if (navStats) {
      state.view = "stats";
      renderAll();
      $("#catalog").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const quick = event.target.closest("[data-quick]");
    if (quick) { setQuery(quick.dataset.quick, true); return; }

    const detail = event.target.closest("[data-detail]");
    if (detail) { openDetail(detail.dataset.detail); return; }

    const copy = event.target.closest("[data-copy]");
    if (copy) { copyCitation(copy.dataset.copy, copy); return; }

    const remove = event.target.closest("[data-remove]");
    if (remove) {
      const key = remove.dataset.remove;
      if (key === "query") state.query = "";
      else if (key === "scope") state.scope = "all";
      else state[key].delete(remove.dataset.value);
      syncInputs();
      renderAll();
      return;
    }

    const sortBtn = event.target.closest("#table-head [data-sort]");
    if (sortBtn) {
      const key = sortBtn.dataset.sort;
      if (state.sort === key) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      else { state.sort = key; state.sortDir = key === "name" ? "asc" : "desc"; }
      renderAll();
      return;
    }

    const row = event.target.closest("#table-body tr[data-id]");
    if (row && !event.target.closest("a, button, input, summary")) {
      openDetail(row.dataset.id);
      return;
    }

    if (!event.target.closest("details.menu")) closeMenus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !$("#detail-dialog").open && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      event.preventDefault();
      $("#search-main").focus();
    }
    if (event.key === "Escape") {
      closeFilters();
      closeMenus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) closeFilters();
  });

  /* ── Init ───────────────────────────────────────────────── */
  restoreURL();
  renderColumnOptions();
  updateThemeButton();
  renderAll();
})();