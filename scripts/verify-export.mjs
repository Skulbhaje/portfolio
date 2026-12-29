import fs from 'node:fs';
import path from 'node:path';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const routes=['','work','about','lab','writing','learning','hire','resume','blog/microfrontends','blog/design-tokens','blog/api-contracts','blog/testing-journeys'];
const errors=[];
const libraryRoute='learning/resources';
routes.push(libraryRoute);
const libraryFile=path.join('out',libraryRoute,'index.html');
if(fs.existsSync(libraryFile)){
 const libraryHtml=fs.readFileSync(libraryFile,'utf8');
 const prefix=base+'/'+libraryRoute+'/';
 const readerRoutes=[...new Set([...libraryHtml.matchAll(/href="([^"]+)"/g)]
  .map(match=>match[1]).filter(href=>href.startsWith(prefix)&&href.slice(prefix.length).match(/^[a-z0-9-]+\/$/))
  .map(href=>href.slice(base.length+1,-1)))];
 routes.push(...readerRoutes);
 const pdfs=fs.readdirSync('public/learning-pdfs').filter(file=>file.endsWith('.pdf'));
 if(readerRoutes.length!==pdfs.length)errors.push('Learning library: each PDF must have a reader route');
 for(const pdf of pdfs){
  const relative='learning-pdfs/'+pdf;
  const file=path.join('out',relative);
  if(!libraryHtml.includes('href="'+base+'/'+relative+'"'))errors.push('Learning library: missing download '+pdf);
  if(!fs.existsSync(file)||!fs.readFileSync(file).equals(fs.readFileSync(path.join('public',relative))))errors.push('Missing or changed PDF '+pdf);
 }
 for(const required of ['pdfjs/pdf.worker.min.mjs','pdfjs/LICENSE','pdfjs/cmaps','pdfjs/standard_fonts','pdfjs/wasm','pdfjs/iccs']){
  if(!fs.existsSync(path.join('out',required)))errors.push('Missing PDF.js asset '+required);
 }
}

for(const route of routes){
 const file=path.join('out',route,'index.html');
 if(!fs.existsSync(file)){errors.push('Missing route '+route);continue}
 const html=fs.readFileSync(file,'utf8');
 for(const m of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)){
  const href=m[1];
  if(href==="/" && html.slice(Math.max(0,m.index-25),m.index).includes("preconnect"))continue;
  if(!href.startsWith('/')||href.startsWith('//'))continue;
  if(base&&!href.startsWith(base+'/')){errors.push(route+': unprefixed '+href);continue}
  const relative=decodeURIComponent(href.slice(base.length).split(/[?#]/)[0]).replace(/^\//,'');
  const target=path.join('out',relative);
  if(!fs.existsSync(target)&&!fs.existsSync(path.join(target,'index.html')))errors.push(route+': missing '+href);
 }
 if(!html.includes('Shailendra'))errors.push(route+': branding missing');
 if(route==='' && (!html.includes('id="technical-skills"') || !html.includes(base+'/assets/skills/')))errors.push('Homepage skills wall or logo assets missing');
 if(!html.includes('aria-label="Change language"'))errors.push(route+': language control missing');
 if(/<script[^>]+src="https:\/\/cdn\.gtranslate\.net/i.test(html))errors.push(route+': translation script must be opt-in');
}
if(errors.length){console.error([...new Set(errors)].join('\n'));process.exit(1)}
console.log('Verified '+routes.length+' exported pages, internal links and local assets'+(base?' at '+base:' at root')+'.');
