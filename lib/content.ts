import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { siteConfig } from "../config/site";
import type { Post, PostMeta, Project, SiteInfo } from "../types";

const CONTENT_DIR = path.join(process.cwd(), "content");
const POSTS_DIR = path.join(CONTENT_DIR, "posts");

interface ParsedPost extends Post {
  draft: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readJson(filePath: string): unknown {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function validatePostFrontmatter(
  data: Record<string, unknown>,
  slug: string
): void {
  if (typeof data.title !== "string" || !data.title) {
    throw new Error(`Post "${slug}" is missing a required string "title".`);
  }

  if (data.date !== undefined && data.date !== null && data.date !== "") {
    const parsedDate =
      data.date instanceof Date ||
      typeof data.date === "string" ||
      typeof data.date === "number"
        ? new Date(data.date)
        : new Date(NaN);

    if (Number.isNaN(parsedDate.getTime())) {
      throw new Error(
        `Post "${slug}" has an invalid "date": ${String(data.date)}`
      );
    }
  }

  if (data.categories !== undefined && !Array.isArray(data.categories)) {
    throw new Error(`Post "${slug}" must have "categories" as an array.`);
  }
}

function parsePostFile(filename: string): ParsedPost {
  const slug = filename.replace(/\.md$/, "");
  const fullPath = path.join(POSTS_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  if (!isRecord(data)) {
    throw new Error(`Post "${slug}" has invalid frontmatter.`);
  }

  validatePostFrontmatter(data, slug);

  const dateValue =
    data.date instanceof Date ||
    typeof data.date === "string" ||
    typeof data.date === "number"
      ? new Date(data.date).toISOString()
      : "";

  const categories = Array.isArray(data.categories)
    ? data.categories.filter(
        (category): category is string =>
          typeof category === "string" && category.length > 0
      )
    : [];

  return {
    slug,
    title: data.title as string,
    description: typeof data.description === "string" ? data.description : "",
    date: dateValue,
    author:
      typeof data.author === "string" && data.author
        ? data.author
        : siteConfig.author,
    categories,
    draft: Boolean(data.draft),
    body: content.trim(),
  };
}

function toPostMeta(post: ParsedPost): PostMeta {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    author: post.author,
    categories: post.categories,
  };
}

function toPublicPost(post: ParsedPost): Post {
  return {
    ...toPostMeta(post),
    body: post.body,
  };
}

export function getSiteInfo(): SiteInfo {
  const site = readJson(path.join(CONTENT_DIR, "site.json"));
  if (
    !isRecord(site) ||
    typeof site.firstname !== "string" ||
    !site.firstname ||
    typeof site.lastname !== "string" ||
    !site.lastname
  ) {
    throw new Error("content/site.json must include firstname and lastname.");
  }
  return site as unknown as SiteInfo;
}

export function getFeaturedProjects(): Project[] {
  const projects = readJson(path.join(CONTENT_DIR, "projects.json"));
  if (!Array.isArray(projects)) {
    throw new Error("content/projects.json must be a JSON array.");
  }

  const seenNames = new Set<string>();

  return projects.filter((project): project is Project => {
    if (
      !isRecord(project) ||
      typeof project.name !== "string" ||
      !project.name
    ) {
      throw new Error("Every project in content/projects.json needs a name.");
    }

    if (seenNames.has(project.name)) {
      throw new Error(
        `Duplicate project name "${project.name}" in content/projects.json.`
      );
    }
    seenNames.add(project.name);

    return project.featured !== false;
  });
}

export function getAllPosts(): PostMeta[] {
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
    .map(toPostMeta);
}

export function getPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}

export function getPostBySlug(slug: string): Post | null {
  const filename = `${slug}.md`;
  const fullPath = path.join(POSTS_DIR, filename);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const post = parsePostFile(filename);
  if (post.draft) {
    return null;
  }

  return toPublicPost(post);
}
