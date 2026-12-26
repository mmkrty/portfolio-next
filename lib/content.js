import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { siteConfig } from "../config/site";

const CONTENT_DIR = path.join(process.cwd(), "content");
const POSTS_DIR = path.join(CONTENT_DIR, "posts");

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function validatePostFrontmatter(data, slug) {
  if (!data.title || typeof data.title !== "string") {
    throw new Error(`Post "${slug}" is missing a required string "title".`);
  }

  if (data.date && Number.isNaN(new Date(data.date).getTime())) {
    throw new Error(`Post "${slug}" has an invalid "date": ${data.date}`);
  }

  if (data.categories !== undefined && !Array.isArray(data.categories)) {
    throw new Error(`Post "${slug}" must have "categories" as an array.`);
  }
}

function parsePostFile(filename) {
  const slug = filename.replace(/\.md$/, "");
  const fullPath = path.join(POSTS_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  validatePostFrontmatter(data, slug);

  return {
    slug,
    title: data.title,
    description: data.description || "",
    date: data.date ? new Date(data.date).toISOString() : "",
    author: data.author || siteConfig.author,
    categories: (data.categories || []).filter(Boolean),
    draft: Boolean(data.draft),
    body: content.trim(),
  };
}

export function getSiteInfo() {
  const site = readJson(path.join(CONTENT_DIR, "site.json"));
  if (!site.firstname || !site.lastname) {
    throw new Error("content/site.json must include firstname and lastname.");
  }
  return site;
}

export function getFeaturedProjects() {
  const projects = readJson(path.join(CONTENT_DIR, "projects.json"));
  if (!Array.isArray(projects)) {
    throw new Error("content/projects.json must be a JSON array.");
  }

  return projects.filter((project) => {
    if (!project.name || typeof project.name !== "string") {
      throw new Error("Every project in content/projects.json needs a name.");
    }
    return project.featured !== false;
  });
}

export function getAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(parsePostFile)
    .filter((post) => !post.draft)
    .sort((a, b) => {
      const timeA = a.date ? new Date(a.date).getTime() : 0;
      const timeB = b.date ? new Date(b.date).getTime() : 0;
      return timeB - timeA;
    })
    .map(({ body: _body, draft: _draft, ...meta }) => meta);
}

export function getPostSlugs() {
  return getAllPosts().map((post) => post.slug);
}

export function getPostBySlug(slug) {
  const filename = `${slug}.md`;
  const fullPath = path.join(POSTS_DIR, filename);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const post = parsePostFile(filename);
  if (post.draft) {
    return null;
  }

  const { draft: _draft, ...publicPost } = post;
  return publicPost;
}
