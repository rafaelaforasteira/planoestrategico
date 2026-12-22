import * as esbuild from "esbuild";
import fs from "fs";
// Caminho do clone do repositório tracking-comercial (com npm ci já rodado).
const R=process.env.TRACKER_REPO||"../../../tracking-comercial";
const res = await esbuild.build({
  entryPoints:["entry.tsx"], bundle:true, minify:true, write:false, outdir:"out", format:"iife",
  jsx:"automatic", target:"es2020", define:{"process.env.NODE_ENV":'"production"'},
  loader:{".module.css":"local-css",".css":"css"},
  alias:{"next/link":"./shim/link.tsx","next/navigation":"./shim/navigation.ts"},
  tsconfig:R+"/tsconfig.json", nodePaths:[R+"/node_modules"], absWorkingDir:process.cwd(),
  plugins:[{name:"at",setup(b){b.onResolve({filter:/^@\//},a=>({path:R+"/src/"+a.path.slice(2)+(fs.existsSync(R+"/src/"+a.path.slice(2)+".tsx")?".tsx":fs.existsSync(R+"/src/"+a.path.slice(2)+".ts")?".ts":"")}))}}],
});
let js="",css="";
for(const f of res.outputFiles){ if(f.path.endsWith(".js")) js=f.text; else if(f.path.endsWith(".css")) css=f.text; }
const font=[300,400,500,600].map(w=>`@font-face{font-family:Inter;font-weight:${w};font-style:normal;font-display:block;src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff2`).toString("base64")}) format("woff2")}`).join("");
const html=`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pedidos · Tracking comercial</title><style>${font}:root{--fonte:Inter}${css}</style></head><body><div id="raiz"></div><script>${js.replace(/<\/script/gi,"<\\/script")}</script></body></html>`;
fs.writeFileSync("tracker.html",html);
console.log("ok",(html.length/1024|0)+"KB", res.warnings.length+" warnings");
