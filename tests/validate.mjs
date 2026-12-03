import fs from "node:fs";
import vm from "node:vm";

const source = fs.readFileSync(new URL("../docs/datasets.js", import.meta.url), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(source, sandbox, { filename: "docs/datasets.js" });

const data = sandbox.window.CARDIO_DATASETS;
const errors = [];
const expectedCount = 57;

if (!Array.isArray(data)) {
  console.error("CARDIO_DATASETS is not an array");
  process.exit(1);
}
if (data.length !== expectedCount) {
  errors.push(`expected ${expectedCount} datasets, found ${data.length}`);
}

const ids = new Set();
const names = new Set();
const requiredStrings = ["id", "name", "fullName", "description", "notes", "source", "license", "format", "access", "commercial", "bodyPart"];
const scopes = new Set(["imaging", "ecg", "multi"]);
const accesses = new Set(["直接获取", "注册 / 申请", "待核实"]);
const commercials = new Set(["是", "否", "待确认"]);

for (const d of data) {
  for (const key of requiredStrings) {
    if (typeof d[key] !== "string" || !d[key].trim()) errors.push(`${d.id || "?"}: missing ${key}`);
  }
  if (ids.has(d.id)) errors.push(`duplicate id: ${d.id}`);
  ids.add(d.id);
  if (names.has(d.name)) errors.push(`duplicate name: ${d.name}`);
  names.add(d.name);
  if (!scopes.has(d.scope)) errors.push(`${d.id}: bad scope ${d.scope}`);
  if (!accesses.has(d.access)) errors.push(`${d.id}: bad access ${d.access}`);
  if (!commercials.has(d.commercial)) errors.push(`${d.id}: bad commercial ${d.commercial}`);
  for (const key of ["modalities", "tasks", "organs"]) {
    if (!Array.isArray(d[key]) || !d[key].length) errors.push(`${d.id}: empty ${key}`);
  }
  if (!/^https?:\/\//.test(d.source)) errors.push(`${d.id}: source is not http(s)`);
  if (d.query && !/^https?:\/\//.test(d.query)) errors.push(`${d.id}: query is not http(s)`);
  for (const key of ["imageCount", "caseCount"]) {
    if (d[key] !== null && (!Number.isInteger(d[key]) || d[key] <= 0)) errors.push(`${d.id}: bad ${key}`);
  }
  if (!Number.isInteger(d.year) || d.year < 1900 || d.year > 2100) errors.push(`${d.id}: bad year`);
}

if (errors.length) {
  console.error(`Catalog validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

const counts = data.reduce((acc, d) => {
  acc[d.scope] = (acc[d.scope] || 0) + 1;
  return acc;
}, {});
console.log(`Validated ${data.length} datasets: ${counts.imaging || 0} imaging, ${counts.ecg || 0} ECG, ${counts.multi || 0} multi-organ.`);
console.log(`Unique ids: ${ids.size}; unique names: ${names.size}.`);