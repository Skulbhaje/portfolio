import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { learningResources, resourcePdfUrl, resourceSize } from '@/content/resources';
import { ResourceDownload } from '@/components/learning-resources';
import PdfReader from '@/components/pdf-reader';

export function generateStaticParams(){return learningResources.map(resource=>({slug:resource.slug}));}
export const dynamicParams=false;

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const resource=learningResources.find(item=>item.slug===slug);
  if(!resource)return {title:'Learning resources'};
  return {title:resource.title,description:resource.description};
}

export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const resource=learningResources.find(item=>item.slug===slug);
  if(!resource)notFound();
  return <section className="container section resource-reader-page">
    <Link className="text-link" href="/learning/resources/"><ArrowLeft size={17}/> All learning resources</Link>
    <div className="resource-reader-heading">
      <div><p className="eyebrow">{resource.category} · PDF</p><h1>{resource.title}</h1><p className="muted">{resource.description}</p><p className="resource-meta">{resource.pages} pages · {resourceSize(resource.bytes)}</p></div>
      <ResourceDownload resource={resource} primary/>
    </div>
    <PdfReader key={resource.slug} url={resourcePdfUrl(resource)} title={resource.title} expectedPages={resource.pages}/>
  </section>;
}
