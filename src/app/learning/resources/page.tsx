import { PageHeading } from '@/components/ui';
import { LearningLibrary } from '@/components/learning-resources';
import { learningResources } from '@/content/resources';

export const metadata={title:'Learning resources',description:'Engineering study guides, interview question PDFs and practical examples. Read online or download.'};

export default function Page(){
  return <>
    <PageHeading title="Learning resources" eyebrow="LEARNING LIBRARY" description="Explore frontend, backend and DevOps study materials. Read the original PDF here on the website, or save it for offline learning."/>
    <section className="container section resource-library-section" aria-label="PDF library">
      <div className="resource-library-meta"><strong>{learningResources.length} PDF resources</strong><span>{learningResources.reduce((total,resource)=>total+resource.pages,0)} pages of learning material</span></div>
      <LearningLibrary/>
    </section>
  </>;
}
