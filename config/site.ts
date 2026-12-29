import type { SiteConfig } from "../types";

const GITHUB_URL = "https://github.com/mmkrty";

export const siteConfig: SiteConfig = {
  name: "Hao Chen",
  title: "Hao Chen Liu | Software Developer (.NET, Angular & Kotlin)",
  author: "Hao Chen Liu",
  description:
    "Hao Chen Liu — Software Developer in Berlin with nearly 4 years of commercial experience in .NET/C#, TypeScript/Angular, and Kotlin Android.",
  cvUrl:
    "https://drive.google.com/file/d/1iMJzZM6w9iVe0ukuEdX4SGJB2upADkWm/view?usp=sharing",
  githubUrl: GITHUB_URL,
  aboutPostHref: "/blogs/this-is-my-first-blog-post",
  navItems: [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
    { label: "Blog", href: "/blogs" },
  ],
  socialLinks: [
    {
      name: "GitHub",
      href: GITHUB_URL,
      icon: "/icons/github_icon.svg",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/liu-hao-chen/",
      icon: "/icons/linkedin_icon.svg",
    },
    {
      name: "Twitter",
      href: "https://twitter.com/mmkrty",
      icon: "/icons/twitter_icon.svg",
    },
    {
      name: "Medium",
      href: "https://medium.com/@mmkrty",
      icon: "/icons/medium_icon.svg",
    },
  ],
  blog: {
    title: "My Blog",
    paragraphs: [
      "Hey there! My name is Hao Chen, and I'm a historian and self-taught web developer. Before entering the tech world, I spent my days buried in books and academic papers, earning my BA and MA in history. But these days, you'll find me more often buried in lines of code instead.",
      "Don't worry, though, I haven't completely left my history roots behind. I still love diving into a topic of interest, reading about it, and telling its stories. And now, as a web developer, I get to combine my love of history with my love of building things on the internet.",
      "So what can you expect from my blog? A mix of interesting historical stories, thoughts on the latest web technologies, and updates on my journey as both a historian and developer. It's going to be a fun ride, so join me!",
    ],
  },
  skillGroups: [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", icon: "/icons/html5_icon.svg" },
        { name: "CSS3", icon: "/icons/css3_icon.svg", width: 52, height: 52 },
        { name: "Javascript", icon: "/icons/javascript_icon.svg" },
      ],
    },
    {
      title: "Frameworks/Libraries",
      skills: [
        { name: "React", icon: "/icons/reactjs_icon.svg" },
        { name: "NextJS", icon: "/icons/nextjs_icon.svg" },
        { name: "Tailwind", icon: "/icons/tailwind_css_icon.svg" },
      ],
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Rails", icon: "/icons/on_ruby_rails_icon.svg" },
        { name: "PostgreSQL", icon: "/icons/postgresql_icon.svg" },
        { name: "Firebase", icon: "/icons/logo_firebase_icon.svg" },
      ],
    },
    {
      title: "Other tools",
      skills: [
        { name: "Git", icon: "/icons/git_icon.svg" },
        { name: "Github", icon: "/icons/github_icon.svg" },
        { name: "Figma", icon: "/icons/figma_icon.svg" },
      ],
    },
  ],
};
