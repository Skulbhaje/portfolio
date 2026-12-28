// Professional highlights. Keep recommendation excerpts faithful to the supplied source.
export const introductionVideo = {
  title: 'Introduction video — Shailendra Kulbhaje',
  src: (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/media/story.mp4',
  poster: (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/media/story-poster.webp',
  durationLabel: '40 seconds',
};

export type Recommendation = {
  name: string;
  initials: string;
  role: string;
  date: string;
  dateLabel: string;
  relationship: string;
  excerpt: string;
};

// Both excerpts come from the received LinkedIn recommendations provided by Shailendra.
export const recommendations: Recommendation[] = [
  {
    name: 'Andrew Ice',
    initials: 'AI',
    role: 'Software & AI Engineer',
    date: '2023-08-10',
    dateLabel: 'August 10, 2023',
    relationship: 'Worked together on the same team',
    excerpt: 'I really enjoyed working with Shailendra and watching him grow at FIS. He not only had the state of mind to help others when required, he was also relentless in finding solutions to many of the problems that would arise in the Production Environment.',
  },
  {
    name: 'Marilyn Breaux',
    initials: 'MB',
    role: 'Business Solutions Analyst Specialist at FIS',
    date: '2023-08-01',
    dateLabel: 'August 1, 2023',
    relationship: 'Senior colleague, not direct manager',
    excerpt: 'I had the extreme pleasure of working with Shailendra at FIS and I cannot say enough good things. Shailendra is a highly talented, diligent and personable employee with a wonderful work ethic.',
  },
];
