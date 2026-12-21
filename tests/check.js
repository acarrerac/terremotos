// Comprobaciones básicas de index.html: sintaxis del script y elementos que la lógica necesita.
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const m = html.match(/<script>([\s\S]*)<\/script>/);
if (!m) { console.error("No se encontró el <script>"); process.exit(1); }

const tmp = path.join(require("os").tmpdir(), "terremotos-script.js");
fs.writeFileSync(tmp, m[1]);
execFileSync(process.execPath, ["--check", tmp], { stdio: "inherit" });

// Todo id usado con $("...") debe existir en el HTML.
const used = [...m[1].matchAll(/\$\("([A-Za-z0-9_]+)"\)/g)].map(x => x[1]);
const missing = [...new Set(used)].filter(id => !html.includes(`id="${id}"`));
if (missing.length) { console.error("Ids que el script usa y no existen:", missing.join(", ")); process.exit(1); }

for (const must of ["earthquake.usgs.gov/fdsnws/event/1/query", "summary/4.5_day.geojson", "<title>", 'name="description"']) {
  if (!html.includes(must)) { console.error("Falta:", must); process.exit(1); }
}
console.log("OK: sintaxis, ids y endpoints del USGS presentes.");
