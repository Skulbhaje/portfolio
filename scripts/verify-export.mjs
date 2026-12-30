import fs from 'node:fs';
import path from 'node:path';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const routes=['','work','about','lab','writing','learning','hire','resume','engineering','blog/microfrontends','blog/design-tokens','blog/api-contracts','blog/testing-journeys','blog/spec-driven-development'];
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
 if(route==='' || route==='writing'){
  const noteClass=route===''?'article-card':'article-row';
  const noteHref=base+'/blog/spec-driven-development/';
  const links=[...html.matchAll(/<a\b[^>]*>/g)].map(m=>m[0])
   .filter(tag=>tag.includes('class="'+noteClass+'"'))
   .map(tag=>tag.match(/href="([^"]+)"/)?.[1]);
  if(links[0]!==noteHref)errors.push(route+': SDD note must be listed first');
  if(route===''&&links.slice(0,3).join('|')!==[
   base+'/blog/spec-driven-development/',
   base+'/blog/microfrontends/',
   base+'/blog/design-tokens/'
  ].join('|'))errors.push('Home: existing featured note order must remain SDD, Microfrontends, Design tokens');
  if(route==='writing'){
   for(const slug of ['microfrontends','design-tokens','api-contracts','testing-journeys']){
    if(!links.includes(base+'/blog/'+slug+'/'))errors.push(route+': missing existing note '+slug);
   }
  }
 }
 if(route==='blog/microfrontends'){
  const sections=[
   'Start with the boundary, not the bundle',
   'Prove team and release autonomy',
   'Choose a composition point deliberately',
   'Treat shared dependencies as policy',
   'Make contracts survive independent change',
   'Design for partial failure and diagnosis',
   'Do / don’t decision checklist',
   'Illustrative worked boundary',
   'When a modular frontend is better'
  ];
  for(const section of sections)if(!html.includes(section))errors.push('Microfrontends article: missing section '+section);
  const anchors=[...html.matchAll(/href="#(section-\d+)"/g)].map(m=>m[1]);
  if(anchors.length!==sections.length||new Set(anchors).size!==anchors.length||anchors.some(id=>!html.includes('id="'+id+'"')))errors.push('Microfrontends article contents anchors missing/invalid');
  for(const source of ['https://martinfowler.com/articles/micro-frontends.html','https://webpack.js.org/concepts/module-federation/']){
   if(!html.includes(source))errors.push('Microfrontends article: missing source '+source);
  }
 }
 if(route==='blog/spec-driven-development'){
  if(!html.includes('Spec-Driven Development: From Requirements to Production'))errors.push('SDD article title missing');
  const anchors=[...html.matchAll(/href="#(section-\d+)"/g)].map(m=>m[1]);
  if(anchors.length<11||new Set(anchors).size!==anchors.length||anchors.some(id=>!html.includes('id="'+id+'"')))errors.push('SDD article contents anchors missing/invalid');
  if(!html.includes('class="article-code"')||!html.includes('class="article-flow"'))errors.push('SDD article commands or workflow diagram missing');
 }
 if(route==='engineering'){
  for(const section of ['Technology choices','Project structure','Spec-Driven Development','Harness Engineering','From change to deployment']){
   if(!html.includes(section))errors.push('Engineering guide: missing '+section);
  }
 }
 if(!html.includes('Shailendra'))errors.push(route+': branding missing');
 if(route==='' && html.includes('id="technical-skills"'))errors.push('Unexpected homepage skills wall');
 if(!html.includes('aria-label="Change language"'))errors.push(route+': language control missing');
 if(/<script[^>]+src="https:\/\/cdn\.gtranslate\.net/i.test(html))errors.push(route+': translation script must be opt-in');
}
if(errors.length){console.error([...new Set(errors)].join('\n'));process.exit(1)}
console.log('Verified '+routes.length+' exported pages, internal links and local assets'+(base?' at '+base:' at root')+'.');
