// Copy version-matched PDF.js assets for the static export. No CDN is required.
import fs from 'node:fs';
import path from 'node:path';
const source=path.join('node_modules','pdfjs-dist');
const destination=path.join('public','pdfjs');
fs.rmSync(destination,{recursive:true,force:true});
fs.mkdirSync(destination,{recursive:true});
for(const dir of ['cmaps','standard_fonts','wasm','iccs']){
  fs.cpSync(path.join(source,dir),path.join(destination,dir),{recursive:true});
}
fs.copyFileSync(path.join(source,'build','pdf.worker.min.mjs'),path.join(destination,'pdf.worker.min.mjs'));
fs.copyFileSync(path.join(source,'LICENSE'),path.join(destination,'LICENSE'));
console.log('Prepared self-hosted PDF.js assets.');
