// Update personal information here. No UI changes are required.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const profile = {
  name: 'Shailendra Kulbhaje',
  initials: 'SK',
  role: 'Senior Software Engineer',
  specialization: 'Frontend engineering & microfrontend architecture',
  location: 'Pune, India',
  email: 'shailendra.kulbhaje@gmail.com',
  phone: '+91 8625837412',
  linkedin: 'https://www.linkedin.com/in/shailendra-kulbhaje-24bb22106/',
  github: 'https://github.com/Skulbhaje',
  portrait: basePath + '/headshot.webp',
  experience: '9+',
  banking: '5+',
  companies: '6',
  availability: 'Open to senior engineering opportunities across India',
  summary: 'Senior Software Engineer with 9+ years of experience building scalable enterprise products, including 5+ years in banking and financial services. I lead frontend engineering from requirement analysis and technical design through implementation, automated testing and production deployment.',
  approach: 'I design reusable components, integrate typed APIs, collaborate across teams and simplify complex financial journeys. I use AI-assisted, spec-driven development with GitHub Copilot and Devin to accelerate delivery while keeping engineering quality front and center.',
  roles: ['SDE II / III', 'Technical Lead', 'Senior Software Engineer', 'Frontend Architect'],
  languages: ['English', 'Hindi', 'Marathi'],
  education: { degree: 'B.E. Information Technology', institution: 'RTM Nagpur University', period: '2012 – 2016', result: '7.29 CGPA' }
};
export const experience = [
 {company:'Citi',logo:basePath+'/assets/logos/Citi.svg.webp', role:'Officer II / Senior Software Developer', period:'Jul 2023 – Present', location:'Pune', details:['Lead front-end delivery using Angular 21 and the Odyssey UI Framework in a microfrontend architecture.','Manage team delivery, analyze BA requirements, propose solutions and coordinate across functional teams.','Build reusable components, integrate REST APIs, write unit tests and manage builds, releases and production monitoring.','Use GitHub Copilot and Devin for spec-driven analysis, planning and implementation.'],tags:['Angular 21','Microfrontends','TypeScript','CI/CD']},
 {company:'FIS Global',logo:basePath+'/assets/logos/FIS_logo.svg.webp',role:'Lead Engineer (Development)',period:'Jun 2021 – Jul 2023',location:'Bangalore',details:['Developed core banking interfaces with Angular and JavaScript in a Java/J2EE and SQL environment.','Supported clients, resolved defects and created Jenkins builds deployed through OpenShift.'],tags:['Angular','JavaScript','Java/J2EE','OpenShift']},
 {company:'LeftRightMind Solutions',logo:basePath+'/assets/logos/LRM.jpeg',role:'Software Developer',period:'May 2020 – May 2021',location:'Pune',details:['Built data-driven Angular interfaces and REST integrations.','Implemented dynamic charts and tables for enterprise performance monitoring.'],tags:['Angular','Highcharts','REST']},
 {company:'Techspawn Solutions',logo:basePath+'/assets/logos/techspawn_logo.jpeg',role:'Software Developer',period:'Sep 2018 – Dec 2019',location:'Pune',details:['Built rich interfaces for the Utiliko ERP platform in Angular 8.','Worked directly with onshore clients to clarify requirements.'],tags:['Angular 8','ERP']},
 {company:'Geeglobia India',logo:basePath+'/assets/logos/geeglobia_india_pvt_ltd_logo.jpeg',role:'UI Developer',period:'Mar 2018 – Aug 2018',location:'Pune',details:['Developed reusable, optimized cross-browser UI components and collaborated with backend developers.'],tags:['UI components','Responsive design']},
 {company:'IT-Networkz Infosystem',logo:basePath+'/assets/logos/it-networkz.png',role:'Web Developer',period:'Jun 2016 – Jan 2018',location:'Nagpur',details:['Analyzed client requirements and built responsive websites from PSD designs.','Contributed to mobile application design.'],tags:['HTML','CSS','JavaScript']}
];
export const skills = [
 {title:'Frontend engineering', icon:'code',items:['Angular 21 / 15+','React 18+','TypeScript','JavaScript ES6+','HTML5 & CSS3','Material UI']},
 {title:'Architecture & UI',icon:'layers',items:['Microfrontend architecture','Monolithic architecture','Reusable components','Highcharts','PDF generation','Design systems']},
 {title:'Backend & APIs',icon:'server',items:['Node.js (foundational)','REST APIs','OAuth & JWT','OpenAPI / Swagger','API Gateway','SQL','Core Java (OOP)']},
 {title:'Cloud & DevOps',icon:'cloud',items:['AWS EC2, S3, RDS','ELB & Auto Scaling','Jenkins / CI/CD','Docker','NGINX','OpenShift','Git']},
 {title:'Quality & delivery',icon:'check',items:['Vitest','Playwright','SonarQube','BlackDuck','Code reviews','Agile / Scrum','Jira / Confluence']},
 {title:'AI-assisted development',icon:'spark',items:['GitHub Copilot','Devin','Spec-driven development','Prompt engineering']}
];
export const learning = [
 {title:'Advanced React & Next.js',desc:'App Router, rendering strategies, state patterns and reusable UI architecture.',tags:['React','Next.js','TypeScript']},
 {title:'Node.js & backend engineering',desc:'Build on foundational Node.js knowledge with Express, APIs, databases and system design.',tags:['Node.js','Express','MongoDB']},
 {title:'Cloud & delivery',desc:'Deepen AWS architecture, automated deployment and operational patterns.',tags:['AWS','Docker','CI/CD']},
 {title:'Testing & scalable frontends',desc:'Explore modern testing, microfrontends, monorepos and design system governance.',tags:['Vitest','Playwright','Nx']}
];
