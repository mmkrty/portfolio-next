export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export interface Skill {
  name: string;
  icon: string;
  width?: number;
  height?: number;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export interface BlogIntroConfig {
  title: string;
  paragraphs: string[];
}

export interface SiteConfig {
  name: string;
  title: string;
  author: string;
  description: string;
  cvUrl: string;
  githubUrl: string;
  aboutPostHref: string;
  navItems: NavItem[];
  socialLinks: SocialLink[];
  blog: BlogIntroConfig;
  skillGroups: SkillGroup[];
}
