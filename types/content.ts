export interface SiteInfo {
  firstname: string;
  lastname: string;
  headerline?: string;
  abouttext?: string;
  contacttext?: string;
  email?: string;
  mainImage?: string;
}

export interface Project {
  name: string;
  description?: string;
  link?: string;
  github?: string;
  image?: string;
  technologies?: string[];
  featured?: boolean;
}

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  categories: string[];
}

export interface Post extends PostMeta {
  body: string;
}
