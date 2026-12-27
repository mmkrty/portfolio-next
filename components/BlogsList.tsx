import Link from "next/link";
import { formatDate } from "../lib/formatDate";
import ArrowLink from "./ArrowLink";
import CategoryTags from "./CategoryTags";
import type { PostMeta } from "../types";

interface BlogsListProps {
  posts?: PostMeta[];
}

function BlogsList({ posts = [] }: BlogsListProps) {
  return (
    <section className="max-w-5xl mx-auto">
      <div className="gap-10 pb-24 flex flex-col mx-6 xs:mx-14">
        {posts.map((post) => {
          const href = `/blogs/${post.slug}`;
          const formattedDate = formatDate(post.date);

          return (
            <article key={post.slug} className="flex flex-col md:w-3/4">
              <Link href={href}>
                <h2 className="text-4xl font-semibold hover:text-primary_yellow transition-colors ease-in-out duration-300">
                  {post.title}
                </h2>
              </Link>
              {formattedDate && (
                <time dateTime={post.date} className="italic">
                  {formattedDate}
                </time>
              )}

              {post.description && (
                <p className="my-2 text-justify">{post.description}</p>
              )}

              <CategoryTags categories={post.categories} className="mt-2" />

              <ArrowLink
                href={href}
                aria-label={post.title ? `Read ${post.title}` : "Read post"}
              >
                Read post
              </ArrowLink>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default BlogsList;
