import Link from 'next/link';
import { ArrowUpRight, BookOpen, Check, Code2, Layers3, Server, Cloud, ShieldCheck, Sparkles, Mail, FileText, ChevronRight, Github } from 'lucide-react';
import type { ReactNode } from 'react';
import { profile } from '@/content/profile';
export const icons = {code:Code2,layers:Layers3,server:Server,cloud:Cloud,check:ShieldCheck,spark:Sparkles};
export function SectionTitle({eyebrow,title,description,action}:{eyebrow?:string;title:string;description?:string;action?:ReactNode}) {
  return <div className="section-heading"><div>{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2>{description&&<p className="muted section-description">{description}</p>}</div>{action}</div>;
}
export function PageHeading({title,description,eyebrow,children}:{title:string;description:string;eyebrow?:string;children?:ReactNode}) {
  return <section className="page-heading"><div className="container"><div className="breadcrumb"><Link href="/">Home</Link><ChevronRight size={14}/><span>{title}</span></div>{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1><p>{description}</p>{children}</div></section>;
}
export function Tags({items}:{items:string[]}) {return <div className="tags">{items.map(item=><span key={item}>{item}</span>)}</div>;}
export function ButtonLink({href,children,primary=false,className=''}:{href:string;children:ReactNode;primary?:boolean;className?:string}) {
  const cls='button '+(primary?'primary ':'secondary ')+className;
  return href.startsWith('mailto:')||href.startsWith('tel:')||href.endsWith('.pdf')?<a className={cls} href={href}>{children}</a>:<Link className={cls} href={href}>{children}</Link>;
}
export function ContactBand(){return <section className="contact-band"><div><p className="eyebrow">LET’S CONNECT</p><h2>Better software starts with a conversation.</h2><p>Open to senior frontend and technical leadership roles across India.</p></div><div className="actions"><ButtonLink href={'mailto:'+profile.email} primary><Mail size={18}/> Email me</ButtonLink><ButtonLink href="/resume/"><FileText size={18}/> View résumé</ButtonLink></div></section>}
export function ArticleIcon(){return <BookOpen size={20}/>}
