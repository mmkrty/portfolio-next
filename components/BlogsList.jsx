import Link from "next/link";
import { formatDate } from "../lib/formatDate";
import ArrowLink from "./ArrowLink";

function BlogsList({ posts }) {
  const validPosts = (posts || []).filter((post) => post?.slug?.current);

  return (
    <section className="max-w-5xl mx-auto">
      <div className="gap-10 pb-24 flex flex-col mx-6 xs:mx-14">
        {validPosts.map((post) => {
          const href = `/blogs/${post.slug.current}`;
          const rawDate = post.publishedAt || post._createdAt;
          const formattedDate = formatDate(rawDate);
          const categories = (post.categories || []).filter(Boolean);

          return (
            <article key={post._id} className="flex flex-col md:w-3/4">
              <Link href={href}>
                <h2 className="text-4xl font-semibold hover:text-primary_yellow transition-colors ease-in-out duration-300">
                  {post.title}
                </h2>
              </Link>
              {formattedDate && (
                <time dateTime={rawDate} className="italic">
                  {formattedDate}
                </time>
              )}

              {post.description && (
                <p className="my-2 text-justify">{post.description}</p>
              )}

              {categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {categories.map((category) => (
                    <span
                      key={category._id || category.title}
                      className="bg-primary_blue text-white px-2 py-1 rounded-md text-sm"
                    >
                      {category.title}
                    </span>
                  ))}
                </div>
              )}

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
