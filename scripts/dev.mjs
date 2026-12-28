// Accept common host/port flags used by local preview hosts, forwarding to Next.
import { spawn } from 'node:child_process';
const args=process.argv.slice(2);
const nextArgs=['dev'];
let hasHost=false;
for(let i=0;i<args.length;i++){
  if(args[i]==='--strictPort')continue;
  if(args[i]==='--host'||args[i]==='--hostname'){nextArgs.push('--hostname',args[++i]||'0.0.0.0');hasHost=true;continue}
  nextArgs.push(args[i]);
}
if(!hasHost)nextArgs.push('--hostname','0.0.0.0');
const cli=process.platform==='win32'?'node_modules/.bin/next.cmd':'node_modules/.bin/next';
const child=spawn(cli,nextArgs,{stdio:'inherit',shell:process.platform==='win32'});
child.on('exit',code=>process.exit(code||0));
for(const sig of ['SIGINT','SIGTERM'])process.on(sig,()=>child.kill(sig));
