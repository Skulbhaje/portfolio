import fs from 'node:fs';
import path from 'node:path';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const routes=['','work','about','lab','writing','learning','hire','resume','blog/microfrontends','blog/design-tokens','blog/api-contracts','blog/testing-journeys'];
const errors=[];
for(const route of routes){
 const file=path.join('out',route,'index.html');
 if(!fs.existsSync(file)){errors.push('Missing route '+route);continue}
 const html=fs.readFileSync(file,'utf8');
 for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const href=m[1];
  if(href==="/" && html.slice(Math.max(0,m.index-25),m.index).includes("preconnect"))continue;
  if(!href.startsWith('/')||href.startsWith('//'))continue;
  if(base&&!href.startsWith(base+'/')){errors.push(route+': unprefixed '+href);continue}
  const relative=decodeURIComponent(href.slice(base.length).split(/[?#]/)[0]).replace(/^\//,'');
  const target=path.join('out',relative);
  if(!fs.existsSync(target)&&!fs.existsSync(path.join(target,'index.html')))errors.push(route+': missing '+href);
 }
 if(!html.includes('Shailendra'))errors.push(route+': branding missing');
}
if(errors.length){console.error([...new Set(errors)].join('\n'));process.exit(1)}
console.log('Verified '+routes.length+' exported pages, internal links and local assets'+(base?' at '+base:' at root')+'.');
