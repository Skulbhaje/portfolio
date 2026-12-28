import { Activity, ArrowRight, BarChart3, Blocks, Check, ChevronDown, CircleCheck, Cloud, Code2, Database, Dumbbell, Leaf, FileCheck2, FileText, GitBranch, Layers3, LockKeyhole, MonitorSmartphone, Server, ShieldCheck, Terminal, Wallet } from 'lucide-react';
import type { Project } from '@/content/projects';
export function HeroVisual(){return <div className="hero-visual" aria-label="Illustrative frontend architecture diagram">
  <div className="visual-grid"/><div className="dev-window"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span><Terminal size={13}/> front-end / architecture</span><span className="window-status"><i/> connected</span></div>
  <div className="arch-content"><div className="arch-title"><span className="arch-kicker">SYSTEM OVERVIEW</span><span className="arch-version">v1.0</span></div>
    <div className="arch-shell"><div className="arch-icon"><MonitorSmartphone size={23}/></div><div><strong>Application shell</strong><small>Routing · authentication · navigation</small></div><span className="arch-badge">HOST</span></div>
    <div className="connect-lines"><i/><i/><i/></div>
    <div className="arch-modules">{[{icon:Wallet,name:'Origination',sub:'Domain A'},{icon:FileCheck2,name:'Credit review',sub:'Domain B'},{icon:BarChart3,name:'Monitoring',sub:'Domain C'}].map(({icon:Icon,name,sub})=><div key={name}><Icon size={20}/><strong>{name}</strong><small>{sub}</small></div>)}</div>
    <div className="connect-lines reverse"><i/><i/><i/></div><div className="arch-shared"><Blocks size={19}/><div><strong>Shared design system</strong><small>Tokens · components · API contracts</small></div></div>
    <div className="arch-footer"><span><Database size={14}/> REST APIs</span><span><ShieldCheck size={14}/> Quality checks</span><span><Cloud size={14}/> CI/CD</span></div>
  </div></div>
  <div className="float-card float-top"><span className="float-icon"><GitBranch size={19}/></span><div><strong>Build pipeline</strong><small>Reusable by design</small></div><CircleCheck size={18} className="success"/></div>
  <div className="float-card float-bottom"><Code2 size={19}/><div><strong>Type-safe interfaces</strong><small>Scalable frontend architecture</small></div></div>
  <div className="visual-label">Architecture illustration · not a production screenshot</div>
</div>}
function WebsiteVisual({type}:{type:'nirvana'|'fitness'}){
  const wellness=type==='nirvana';
  const Icon=wellness?Leaf:Dumbbell;
  return <div className={'project-visual website-visual '+type} aria-label={wellness?'Illustrative Ayurveda website preview':'Illustrative gym website preview'}>
    <div className="website-preview"><div className="mock-top"><div className="window-dots"><i/><i/><i/></div><span>Website concept</span></div>
      <div className="website-preview-body"><div className="website-preview-copy"><small>{wellness?'NIRVANA AYURVED':'FORGE FITNESS'}</small><strong>{wellness?'Ayurveda, with care.':'Build your strength.'}</strong><span>{wellness?'Discover wellness':'Explore training'}</span></div><div className="website-preview-icon"><Icon size={40} strokeWidth={1.6}/></div></div>
    </div><span className="illustration-label">ILLUSTRATION</span>
  </div>;
}
export function ProjectVisual({type}:{type:Project['type']}){
 if(type==='nirvana'||type==='fitness')return <WebsiteVisual type={type}/>;
 const t={wealth:{headline:'Credit request',sub:'Origination overview',metric:'In review',items:['Client details','Documents','Assessment'],icon:FileText},credit:{headline:'Quality checklist',sub:'Credit review',metric:'3 / 4',items:['Data verified','Compliance check','Approval pending'],icon:ShieldCheck},bank:{headline:'Banking workspace',sub:'Account management',metric:'Active',items:['Account opening','Client profile','Transactions'],icon:Wallet},chart:{headline:'System performance',sub:'Monitoring overview',metric:'Stable',items:['Response time','Throughput','Errors'],icon:Activity},erp:{headline:'Operations dashboard',sub:'Inventory & reports',metric:'Overview',items:['Customers','Inventory','Reports'],icon:Layers3},pay:{headline:'Merchant payments',sub:'Digital transaction',metric:'Ready',items:['Payment method','QR payment','Confirmation'],icon:Wallet}}[type]; const Icon=t.icon;
 return <div className={'project-visual '+type} aria-label="Illustrative project interface"><div className="mock-window"><div className="mock-top"><div className="window-dots"><i/><i/><i/></div><span>Interface concept</span></div><div className="mock-body"><aside><Icon size={19}/><i/><i/><i/><i/></aside><div className="mock-main"><small>{t.sub}</small><strong>{t.headline}</strong><div className="mock-metrics"><div><span>Status</span><b>{t.metric}</b></div><div><span>Workflow</span><div className="mini-bars"><i/><i/><i/><i/><i/></div></div></div><div className="mock-list">{t.items.map((item,i)=><div key={item}><span className={i===2?'mock-dot pending':'mock-dot'}/>{item}<ChevronDown size={11}/></div>)}</div></div></div></div><span className="illustration-label">ILLUSTRATION</span></div>
}
