// Usage : node fix-images.mjs https://TON-SITE-LOVABLE.lovable.app
// À lancer à la racine du dépôt al-hakim-center.
// 1) télécharge chaque image depuis le site Lovable (où /__l5e/... fonctionne)
// 2) les enregistre dans public/images/
// 3) change "url" dans chaque src/assets/*.asset.json vers /images/<fichier>
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const base = (process.argv[2] || "").replace(/\/$/, "");
if (!base) {
  console.error("Donne l'URL du site Lovable : node fix-images.mjs https://xxx.lovable.app");
  process.exit(1);
}

const dir = "src/assets";
const out = "public/images";
mkdirSync(out, { recursive: true });

let ok = 0;
let ko = 0;
for (const f of readdirSync(dir).filter((n) => n.endsWith(".asset.json"))) {
  const p = join(dir, f);
  const meta = JSON.parse(readFileSync(p, "utf8"));
  const name = meta.original_filename;
  // si déjà corrigé, on saute
  const source = meta.url.startsWith("/__l5e/") ? meta.url : `/__l5e/assets-v1/${meta.asset_id}/${name}`;
  const res = await fetch(base + source);
  const type = res.headers.get("content-type") || "";
  if (!res.ok || !type.startsWith("image/")) {
    console.error(`ÉCHEC ${name} (${res.status} ${type})`);
    ko++;
    continue;
  }
  writeFileSync(join(out, name), Buffer.from(await res.arrayBuffer()));
  meta.url = `/images/${name}`;
  writeFileSync(p, JSON.stringify(meta, null, 2) + "\n");
  console.log(`OK    ${name}`);
  ok++;
}
console.log(`\n${ok} image(s) récupérée(s), ${ko} échec(s).`);
