export type ResourceCategory = 'Frontend' | 'Backend' | 'DevOps';
export type LearningResource = {
  slug: string;
  title: string;
  category: ResourceCategory;
  description: string;
  filename: string;
  pages: number;
  bytes: number;
  tags: string[];
};

export const learningResources: LearningResource[] = [
  {slug:'react-nextjs',title:'React.js & Next.js — Complete Course',category:'Frontend',description:'A practical basic-to-advanced guide to React, routing, Redux Toolkit, microfrontends, Next.js and scenario-based engineering interviews.',filename:'react-nextjs-complete-course.pdf',pages:59,bytes:311853,tags:['React','Next.js','SDE-2 / SDE-3']},
  {slug:'angular-sde3',title:'Angular — SDE-2 / SDE-3 Complete Course',category:'Frontend',description:'A hands-on Angular guide covering foundations, Signals, RxJS, routing, NgRx, microfrontends, SSR, production engineering and senior-level interview scenarios.',filename:'Angular_SDE3_Complete_Course.pdf',pages:91,bytes:416754,tags:['Angular','RxJS / NgRx','SDE-2 / SDE-3']},
  {slug:'nodejs-backend',title:'Node.js & Backend Engineering — SDE-3 Course',category:'Backend',description:'Backend fundamentals through advanced Node.js, Express, data layers, microservices and interview preparation, with code and diagrams.',filename:'nodejs-backend-sde3-course.pdf',pages:56,bytes:324896,tags:['Node.js','Backend','SDE-3']},
  {slug:'devops',title:'DevOps Interview Questions & Answers',category:'DevOps',description:'Review DevOps principles, automation, continuous integration and delivery, and common interview questions.',filename:'devops-interview-questions.pdf',pages:12,bytes:146517,tags:['DevOps','CI/CD','Interview']},
  {slug:'docker',title:'Docker Interview Questions & Answers',category:'DevOps',description:'Practice interview questions on Docker, containers, images and container-based application delivery.',filename:'docker-interview-questions.pdf',pages:25,bytes:274848,tags:['Docker','Containers','Interview']},
  {slug:'git',title:'Git Interview Questions & Answers',category:'DevOps',description:'Review version control and collaboration concepts, including repositories, branches, merging and everyday Git workflows.',filename:'git-interview-questions.pdf',pages:19,bytes:224255,tags:['Git','Version control','Interview']},
  {slug:'jenkins',title:'Jenkins Interview Questions & Answers',category:'DevOps',description:'Prepare for Jenkins and CI/CD interview topics, including build jobs, automated testing and delivery pipelines.',filename:'jenkins-interview-questions.pdf',pages:11,bytes:153659,tags:['Jenkins','Automation','Interview']},
  {slug:'shell-scripting',title:'100 Shell Script Examples',category:'DevOps',description:'Explore shell scripting fundamentals and 100 practical Bash examples for Linux command-line workflows and automation.',filename:'100-shell-script-examples.pdf',pages:65,bytes:1438256,tags:['Bash','Linux','Examples']},
];

export const resourceCategories: ResourceCategory[] =
  [...new Set(learningResources.map(resource=>resource.category))];
export const resourceRoute=(resource:LearningResource)=>'/learning/resources/'+resource.slug+'/';
export const resourcePdfUrl=(resource:LearningResource)=>(process.env.NEXT_PUBLIC_BASE_PATH||'')+'/learning-pdfs/'+resource.filename;
export const resourceSize=(bytes:number)=>bytes>=1024*1024
  ? (bytes/(1024*1024)).toFixed(1)+' MB'
  : Math.round(bytes/1024)+' KB';
