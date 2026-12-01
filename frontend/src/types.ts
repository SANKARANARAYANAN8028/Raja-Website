export type SocialLink = {
  id: number;
  platform: string;
  url: string;
  display_order: number;
  profile: number;
};

export type Profile = {
  id: number;
  full_name: string;
  greeting: string;
  designation: string;
  tagline: string;
  short_intro: string;
  biography: string;
  career_objectives: string;
  location: string;
  years_of_experience: string;
  achievements: string;
  interests: string;
  email: string;
  phone: string;
  photograph: string | null;
  resume: string | null;
  social_links: SocialLink[];
};

export type Skill = {
  id: number;
  name: string;
  icon: string;
  description: string;
  proficiency: number;
  display_order: number;
  category: number;
  category_name?: string;
};

export type SkillCategory = {
  id: number;
  name: string;
  display_order: number;
  skills: Skill[];
};

export type Project = {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  detailed_description?: string;
  objective?: string;
  client_name?: string;
  challenges?: string;
  strategy?: string;
  results?: string;
  category: string;
  tools: string;
  completed_on: string | null;
  cover_image: string | null;
  is_featured: boolean;
  is_published: boolean;
  display_order: number;
  media?: ProjectMedia[];
  links?: ProjectLink[];
};

export type ProjectMedia = {
  id: number;
  project: number;
  kind: "image" | "video" | "document";
  file: string;
  caption: string;
  display_order: number;
};

export type ProjectLink = {
  id: number;
  project: number;
  label: string;
  url: string;
  display_order: number;
};

export type Service = {
  id: number;
  title: string;
  icon: string;
  description: string;
  deliverables: string;
  starting_price: string;
  is_enabled: boolean;
  display_order: number;
};

export type Experience = {
  id: number;
  company_name: string;
  company_logo: string | null;
  designation: string;
  employment_type: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  responsibilities: string;
  achievements: string;
  skills_used: string;
  display_order: number;
};

export type Education = {
  id: number;
  institution_name: string;
  institution_logo: string | null;
  qualification: string;
  department: string;
  start_year: string;
  graduation_year: string;
  grade: string;
  achievements: string;
  document: string | null;
  display_order: number;
};

export type Certification = {
  id: number;
  title: string;
  issuer: string;
  year: string;
  document: string | null;
  display_order: number;
};

export type CustomSectionItem = {
  id: number;
  section: number;
  title: string;
  content: string;
  image: string | null;
  video_url: string;
  link_url: string;
  display_order: number;
};

export type CustomSection = {
  id: number;
  title: string;
  slug: string;
  description: string;
  is_enabled: boolean;
  display_order: number;
  items: CustomSectionItem[];
};

export type SiteSettings = {
  id: number;
  site_name: string;
  logo_text: string;
  accent_color: string;
  theme: string;
  footer_note: string;
  whatsapp_number: string;
  seo_title: string;
  seo_description: string;
};

export type Enquiry = {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type MediaAsset = {
  id: number;
  title: string;
  file: string;
  kind: string;
  alt_text: string;
  created_at: string;
};

export type DashboardStats = {
  projects: number;
  skills: number;
  services: number;
  experience: number;
  education: number;
  certifications: number;
  enquiries: number;
  unread_enquiries: number;
};

export type PublicSite = {
  settings: SiteSettings;
  profile: Profile | null;
  skill_categories: SkillCategory[];
  projects: Project[];
  services: Service[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  custom_sections: CustomSection[];
};
