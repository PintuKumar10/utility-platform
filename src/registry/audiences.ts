export type AudienceId =
  | 'school' | 'highschool' | 'college' | 'developer' | 'commerce'
  | 'designer' | 'marketing' | 'finance' | 'health' | 'teacher' | 'everyday';

export interface Audience {
  id: AudienceId;
  name: string;
  tagline: string;
  description: string;
  emoji: string;
  accent: string;  // tailwind color name
}

export const AUDIENCES: Audience[] = [
  { id: 'school',     name: 'For School Students',        tagline: 'Class 1–10',        description: 'Simple tools for homework, projects and learning.',                    emoji: '🎒', accent: 'sky' },
  { id: 'highschool', name: 'For High School',            tagline: 'Class 10–12',       description: 'Exam prep, science, math, and career-starter tools.',                 emoji: '📚', accent: 'indigo' },
  { id: 'college',    name: 'For College Students',       tagline: 'Undergrad & above', description: 'Assignments, projects, resumes and technical utilities.',            emoji: '🎓', accent: 'violet' },
  { id: 'developer',  name: 'For Developers',             tagline: 'Programmers & CS',  description: 'JSON, YAML, regex, hashing, encoders, API tooling and more.',         emoji: '💻', accent: 'slate' },
  { id: 'commerce',   name: 'For Commerce & CA',          tagline: 'CA, CS, accounts',  description: 'GST, EMI, spreadsheets, CSV cleanup and accounting math.',           emoji: '📊', accent: 'emerald' },
  { id: 'designer',   name: 'For Designers',              tagline: 'Graphic & UI/UX',   description: 'Image editing, color tools, favicons, gradients and SVG.',           emoji: '🎨', accent: 'pink' },
  { id: 'marketing',  name: 'For Creators & Marketing',   tagline: 'YouTube, social',   description: 'Thumbnails, resizes, watermarks, subtitles and SEO helpers.',        emoji: '📢', accent: 'orange' },
  { id: 'finance',    name: 'For Personal Finance',       tagline: 'Loans, tax, savings', description: 'EMI, tax, retirement, savings goal, and investment calculators.', emoji: '💰', accent: 'green' },
  { id: 'health',     name: 'For Health & Fitness',       tagline: 'BMI, calories',     description: 'Body metrics, calories, pregnancy and blood-type helpers.',          emoji: '❤️', accent: 'red' },
  { id: 'teacher',    name: 'For Teachers',               tagline: 'Educators & tutors', description: 'Classroom aids, presentation prep, OCR and document tools.',       emoji: '👨‍🏫', accent: 'amber' },
  { id: 'everyday',   name: 'Everyday Essentials',        tagline: 'General use',       description: 'Quick, simple tools anyone can use for daily tasks.',                emoji: '⭐', accent: 'blue' },
];

export const getAudience = (id: string) => AUDIENCES.find(a => a.id === id);
