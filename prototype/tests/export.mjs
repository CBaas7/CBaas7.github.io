import { existsSync, readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";

const files = readdirSync("out", { recursive: true }).filter(file=>file.endsWith(".html"));
let checked = 0;
for (const file of files) {
  const html = readFileSync(join("out",file),"utf8");
  for (const [,value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(value, "https://cbaas7.github.io/"+file.replaceAll("\\","/"));
    if (url.origin !== "https://cbaas7.github.io") continue;
    const target = join("out",url.pathname,url.pathname.endsWith("/") ? "index.html" : "");
    assert.ok(existsSync(target),file+" → "+target);
    if(url.hash) assert.ok(readFileSync(target,"utf8").includes('id="'+url.hash.slice(1)+'"'),value);
    checked++;
  }
}
console.log(files.length+" HTML files, "+checked+" internal references");
